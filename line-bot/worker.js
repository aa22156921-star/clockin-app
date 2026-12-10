// 洪英打卡通知 LINE 機器人（獨立 Worker，共用 clockin-db）
// 綁定：D1 → DB（clockin-db）
// 加密變數：LINE_SECRET、LINE_TOKEN
// 功能：
//  1. 收戰鬥群組訊息：幹部傳「位置」或「報班文字」→ 寫入 reports（type='LINE報班'，AI自動上傳／暫採信）
//  2. 被拉進群組：第一個群組＝戰鬥群組（主群組，出勤提醒發這裡）；第二個＝退保群組；再之後的群組不處理。主群組不會被換掉
//     也可以在群組裡打「#設為主群組」或「#設為退保群組」指定（只認後台登記過的幹部）
//  3. 加退保群組的訊息全部記到 line_log（kind='quit_msg'，身分證遮掉）；有身分證字號的人轉進 hr_line_queue，由打卡系統每 10 分鐘預先建檔（加保）或停用（退保）；機器人不在該群組發任何訊息
//  4. 每分鐘檢查 line_outbox，有待發訊息就推播到主群組（排程報表會把通知寫進 outbox）

const CADRES = [
  ['Q109', ['陳心慧']], ['Q094', ['周奕庭', '周亦庭']], ['Q052', ['涂白龍']], ['Q116', ['陳治平']],
  ['ccx576', ['藍瑞君']], ['Q117', ['高明東']], ['T140', ['羅振瑋', '羅政瑋']], ['Q056', ['池仁貴']],
  ['Q070', ['陳虹村', 'Harry']], ['Q103', ['陳軒朋']], ['Q051', ['邵麗萍']], ['q600', ['吳亞宸']],
  ['Q035', ['楊寰宇']], ['ccx099', ['劉語蘋']], ['Q258', ['康恩維', '康維恩']], ['Q122', ['陳家原', '陳嘉原']],
  ['Q010', ['金國豪']], ['Q079', ['林國棟']], ['w108', ['童鴻力']], ['Q255', ['吳恆均']], ['w555', ['蔡鼎台']],
];
// 文字報班關鍵字（相信為主：有提到地點或行程就收）
const KW = /(報班|報告|回報|到場|蒞場|抵達|到達|前往|出發|巡場|巡點|巡查|外出|交接|監交|拜訪|開會|會議|簡報|在.{1,12}(社區|大樓|大廈|案場|公司|總部)|社區|大樓|大廈|案場)/;
const NOT_REPORT = /^【出勤提醒】/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'GET') return new Response('洪英打卡通知 bot OK');
    if (req.method !== 'POST' || url.pathname !== '/') return new Response('not found', { status: 404 });
    const raw = await req.text();
    if (!(await verify(raw, req.headers.get('x-line-signature'), env.LINE_SECRET)))
      return new Response('bad signature', { status: 401 });
    await ensure(env.DB);
    const body = JSON.parse(raw || '{}');
    for (const ev of body.events || []) {
      try { await handle(ev, env); } catch (e) { await log(env.DB, 'error', String(e && e.stack || e).slice(0, 500)); }
    }
    return new Response('ok');
  },
  async scheduled(_ctl, env, ctx) {
    ctx.waitUntil(flushOutbox(env));
  },
};

async function handle(ev, env) {
  const DB = env.DB, src = ev.source || {};
  const mainGroup = await getCfg(DB, 'group_id'), quitGroup = await getCfg(DB, 'quit_group_id');
  if (ev.type === 'join' && src.groupId) {
    if (!mainGroup) { await setCfg(DB, 'group_id', src.groupId); await log(DB, 'join', '主群組 ' + src.groupId); }
    else if (src.groupId !== mainGroup && !quitGroup) { await setCfg(DB, 'quit_group_id', src.groupId); await log(DB, 'join_quit', '退保群組 ' + src.groupId); }
    else if (src.groupId !== mainGroup && src.groupId !== quitGroup) await log(DB, 'join_other', '其他群組（不處理，要指定請打 #設為退保群組）' + src.groupId);
    return;
  }
  if (ev.type === 'leave' && src.groupId) { await log(DB, 'leave', src.groupId); return; }
  if (ev.type !== 'message' || !src.userId) return;
  const gid = src.groupId || null;
  const m = ev.message || {}, ms = ev.timestamp || Date.now();

  // 指定群組：只認後台登記過的幹部
  if (gid && m.type === 'text' && /^#設為(主|退保)群組$/.test((m.text || '').trim())) {
    const who = await member(env, gid, src.userId);
    if (!who.emp_no) { await log(DB, 'cmd_denied', who.name + '｜' + m.text); return; }
    const toMain = m.text.includes('主');
    if (toMain) { await setCfg(DB, 'group_id', gid); if (quitGroup === gid) await setCfg(DB, 'quit_group_id', ''); }
    else { if (mainGroup === gid) { await log(DB, 'cmd_denied', who.name + '｜主群組不能設成退保群組'); return; } await setCfg(DB, 'quit_group_id', gid); }
    await log(DB, toMain ? 'set_main' : 'set_quit', who.name + ' ' + gid);
    return;
  }

  // 退保群組：全部記下來（文字原文、圖片／檔案只記種類），不寫報班、不回話
  if (gid && quitGroup && gid === quitGroup) {
    let name = '';
    try { const r = await fetch(`https://api.line.me/v2/bot/group/${gid}/member/${src.userId}`, { headers: { Authorization: 'Bearer ' + env.LINE_TOKEN } }); if (r.ok) name = (await r.json()).displayName || ''; } catch (e) {}
    const text = m.type === 'text' ? (m.text || '') : '［' + (m.type || '訊息') + (m.fileName ? '：' + m.fileName : '') + '］';
    const people = m.type === 'text' ? parseHr(text) : [];
    // 紀錄裡的身分證一律遮掉，原號碼只暫放 hr_line_queue，打卡系統處理完（雜湊後）就清掉
    const masked = text.replace(ID_RE, (s) => s.slice(0, 2) + '*****' + s.slice(7));
    const r = await DB.prepare("INSERT INTO line_log (ms, kind, detail) VALUES (?,?,?)").bind(ms, 'quit_msg', (name + '｜' + (people.length ? '［含身分證 ' + people.length + ' 人，已轉打卡系統建檔］' : '') + masked).slice(0, 2000)).run();
    for (const p of people)
      await DB.prepare("INSERT INTO hr_line_queue (ms, kind, name, id_no, emp_no, line_log_id, sender, raw, status) VALUES (?,?,?,?,?,?,?,?, 'pending')")
        .bind(ms, p.kind, p.name, p.id, p.empNo, r.meta.last_row_id, name, p.line.replace(ID_RE, (s) => s.slice(0, 2) + '*****' + s.slice(7)).slice(0, 200)).run();
    return;
  }

  if (gid && mainGroup && gid !== mainGroup) return;   // 其他群組不處理
  const who = await member(env, gid, src.userId);
  let place = null, note = null, lat = null, lng = null;
  if (m.type === 'location') {
    lat = m.latitude; lng = m.longitude;
    place = [m.title, m.address].filter(Boolean).join(' ').slice(0, 60) || '位置訊息';
    note = '位置：' + place;
  } else if (m.type === 'text') {
    const t = (m.text || '').trim();
    if (!t || NOT_REPORT.test(t) || !KW.test(t)) return;
    // 長篇公告（5 行以上，例：盤點、提醒）不是報班（陳軒朋 12/10：自己的群組訊息被當成報班）
    if (t.split(/\n/).filter((x) => x.trim()).length >= 5) { await log(DB, 'skip_long', who.name + '｜' + t.slice(0, 60)); return; }
    place = (t.match(/(?:到|至|在|前往|抵達)([^，,。\s]{2,20})/) || [])[1] || '未說明';
    note = t;
  } else return;
  if (!who.emp_no) { await log(DB, 'unmapped', who.name + '｜' + (note || '').slice(0, 80)); return; }
  // 內勤（打卡系統後台「其他規則 → 內勤是哪幾位」rules_cfg.officeNos）在群組講的話是交辦、公告，不收成報班（陳軒朋 12/10）
  if (m.type === 'text') { let off = 'Q052,Q094,Q109,Q103'; try { const r = await DB.prepare("SELECT v FROM settings WHERE k = 'rules_cfg'").first(); const c = r && r.v ? JSON.parse(r.v) : {}; if (c.officeNos != null) off = String(c.officeNos); } catch (e) {}
    if (off.toUpperCase().split(/[,，\s]+/).filter(Boolean).includes(String(who.emp_no).toUpperCase())) { await log(DB, 'skip_office', who.name + '｜' + (note || '').slice(0, 60)); return; } }
  const emp = await DB.prepare("SELECT id FROM employees WHERE active=1 AND emp_no=? ORDER BY (bound_at IS NULL), id LIMIT 1").bind(who.emp_no).first();
  if (!emp) { await log(DB, 'no_employee', who.emp_no + ' ' + who.name); return; }
  const dup = await DB.prepare("SELECT 1 FROM reports WHERE emp_id=? AND type='LINE報班' AND ms/60000=?/60000").bind(emp.id, ms).first();
  if (dup) return;
  await DB.prepare("INSERT INTO reports (emp_id, ms, type, place, note, lat, lng, verdict, verdict_text) VALUES (?,?,?,?,?,?,?,?,?)")
    .bind(emp.id, ms, 'LINE報班', place, ('［AI自動上傳｜來源：LINE機器人］' + note).slice(0, 200), lat, lng, 'ok', '未驗證定位，暫採信（LINE群組報班，AI自動上傳）').run();
  await DB.prepare("INSERT INTO audit (ms, actor, action, detail) VALUES (?,?,?,?)")
    .bind(Date.now(), 'AI自動上傳', '收集LINE群組報班（機器人）', who.name + ' ' + fmt(ms) + ' ' + place).run();
}

// 加退保訊息：逐行找身分證字號，判斷加保／退保，抓旁邊的姓名、員編
const ID_RE = /[A-Z][12890ABCD]\d{8}/g;
const ADD_RE = /加保|到職|新進|報到|入職/, QUIT_RE = /退保|離職|退出|辭職/;
const NOT_NAME = /加保|退保|到職|離職|新進|報到|入職|保全|社區|大樓|大廈|案場|管理|委員|總幹事|幹事|身分證|字號|姓名|員編|日期|生日|電話|手機|地址|物業|公司|部門|職稱|勞保|健保|勞退|薪資|月薪|日薪|本人|以下|名單|人員/;
function parseHr(text) {
  const out = []; let mode = null;
  const lines = String(text).toUpperCase() === String(text) ? text.split(/\n/) : text.split(/\n/);
  for (const line0 of lines) {
    const line = line0.trim(); if (!line) continue;
    const ids = line.toUpperCase().match(ID_RE) || [];
    const lk = QUIT_RE.test(line) ? 'quit' : ADD_RE.test(line) ? 'add' : null;
    if (!ids.length) { if (lk) mode = lk; continue; }
    for (const id of ids) {
      const up = line.toUpperCase(), at = up.indexOf(id);
      const strip = (s) => s.replace(ID_RE, ' ').replace(/[A-Za-z]{1,4}\d{2,5}/g, ' ').replace(/\d+/g, ' ');
      const cands = (s) => (strip(s).match(/[\u4e00-\u9fff]{2,4}/g) || []).filter((w) => !NOT_NAME.test(w));
      const before = cands(line.slice(0, at)), after = cands(line.slice(at + 10));
      const name = before.length ? before[before.length - 1] : after[0] || null;
      const emp = (line.match(/\b([A-Za-z]{1,4}\d{2,5})\b/) || [])[1] || null;
      out.push({ id, name, empNo: emp, kind: lk || mode || 'unknown', line });
    }
  }
  return out;
}

// 取得群組成員顯示名稱並對應員編（記在 line_users，後台可手動改 emp_no）
async function member(env, gid, uid) {
  const DB = env.DB;
  const row = await DB.prepare("SELECT name, emp_no FROM line_users WHERE user_id=?").bind(uid).first();
  if (row && row.emp_no) return row;
  let name = row ? row.name : '';
  try {
    const u = gid ? `https://api.line.me/v2/bot/group/${gid}/member/${uid}` : `https://api.line.me/v2/bot/profile/${uid}`;
    const r = await fetch(u, { headers: { Authorization: 'Bearer ' + env.LINE_TOKEN } });
    if (r.ok) name = (await r.json()).displayName || name;
  } catch (e) {}
  let emp_no = null;
  for (const [no, names] of CADRES) if (names.some(n => name.includes(n))) { emp_no = no; break; }
  await DB.prepare("INSERT INTO line_users (user_id, name, emp_no, updated_ms) VALUES (?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET name=excluded.name, emp_no=COALESCE(line_users.emp_no, excluded.emp_no), updated_ms=excluded.updated_ms")
    .bind(uid, name, emp_no, Date.now()).run();
  return { name, emp_no };
}

const AI_NOTE = '※ 本通知由系統 AI 自行判斷，如有誤請儘快聯繫。';
const MGMT_EMP_NOS = 'Q113,Q252,Q251,Q114,Q070'; // 管理處：匡得輿、廖淑貞、洪瑞桂、孫紹嘉；陳虹村也看所有出勤問題（陳軒朋 12/01 定）
// 推播 outbox（排程報表把要發的通知寫進 line_outbox，status='pending'）——只發主群組
async function flushOutbox(env) {
  const DB = env.DB; await ensure(DB);
  const gid = await getCfg(DB, 'group_id');
  if (!gid) return;
  const rows = (await DB.prepare("SELECT id, text, source FROM line_outbox WHERE status='pending' AND (send_after_ms IS NULL OR send_after_ms<=?) ORDER BY id LIMIT 5").bind(Date.now()).all()).results || [];
  for (const r of rows) {
    const roll = /出勤提醒/.test(r.source || ''); // 出勤點名：文末固定加 AI 聲明，發出後同一份寫進管理處通知
    let text = String(r.text);
    if (roll && text.indexOf(AI_NOTE) < 0) text = text + '\n' + AI_NOTE;
    const res = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env.LINE_TOKEN },
      body: JSON.stringify({ to: gid, messages: [{ type: 'text', text: text.slice(0, 4900) }] }),
    });
    const ok = res.ok, info = ok ? '' : (await res.text()).slice(0, 300);
    await DB.prepare("UPDATE line_outbox SET status=?, sent_ms=?, error=? WHERE id=?").bind(ok ? 'sent' : 'error', Date.now(), info, r.id).run();
    if (ok && roll) {
      try {
        const src = r.source || ('LINE點名｜outbox#' + r.id), when = (/(\d{4}-\d{2}-\d{2} \d{2}:\d{2})/.exec(src) || [])[1] || '';
        await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) SELECT ?, ?, ?, ?, ?, '{}' WHERE NOT EXISTS (SELECT 1 FROM admin_notices WHERE source = ?)")
          .bind(Date.now(), '【出勤點名】' + when, text, MGMT_EMP_NOS, src, src).run();
      } catch (e) { /* 通知表寫入失敗不影響 LINE 發送 */ }
    }
  }
}

async function ensure(DB) {
  await DB.batch([
    DB.prepare("CREATE TABLE IF NOT EXISTS line_cfg (k TEXT PRIMARY KEY, v TEXT)"),
    DB.prepare("CREATE TABLE IF NOT EXISTS line_users (user_id TEXT PRIMARY KEY, name TEXT, emp_no TEXT, updated_ms INTEGER)"),
    DB.prepare("CREATE TABLE IF NOT EXISTS line_outbox (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_ms INTEGER, send_after_ms INTEGER, sent_ms INTEGER, error TEXT, source TEXT)"),
    DB.prepare("CREATE TABLE IF NOT EXISTS line_log (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER, kind TEXT, detail TEXT)"),
    DB.prepare("CREATE TABLE IF NOT EXISTS hr_line_queue (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER NOT NULL, kind TEXT NOT NULL, name TEXT, id_no TEXT, emp_no TEXT, line_log_id INTEGER, sender TEXT, raw TEXT, status TEXT NOT NULL DEFAULT 'pending', result TEXT, emp_id INTEGER, done_ms INTEGER)"),
  ]);
}
const getCfg = async (DB, k) => ((await DB.prepare("SELECT v FROM line_cfg WHERE k=?").bind(k).first()) || {}).v || null;
const setCfg = (DB, k, v) => DB.prepare("INSERT INTO line_cfg (k, v) VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(k, v).run();
const log = (DB, kind, detail) => DB.prepare("INSERT INTO line_log (ms, kind, detail) VALUES (?,?,?)").bind(Date.now(), kind, detail).run();
const fmt = ms => new Date(ms + 8 * 3600e3).toISOString().slice(5, 16).replace('T', ' ');

async function verify(body, sig, secret) {
  if (!sig || !secret) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  const b64 = btoa(String.fromCharCode(...new Uint8Array(mac)));
  return b64 === sig;
}
