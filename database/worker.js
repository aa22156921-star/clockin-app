// 人事資料後台（資料庫版）
// 需要：D1 綁定，變數名稱 DB。
// 密碼（陳軒朋 12/08 交給 clockin repo 管）：伺服器端驗證，所有 /api/* 都要帶 x-pass；
// 密碼只存雜湊在 D1 的 hr_auth 表（k='pass'，v='鹽:sha256(鹽+密碼)'），沒設定就全部擋下。

const F = ['no','name','idno','birth','phone','email','addr','start','site','salary','ins','bank','status','memo'];
const CHUNK = 900000; // 每段 base64 字元數（D1 單列上限約 2MB）
let ready = false;

async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS emps (id TEXT PRIMARY KEY, no TEXT, name TEXT, idno TEXT, birth TEXT, phone TEXT, email TEXT, addr TEXT, start TEXT, site TEXT, salary TEXT, ins TEXT, bank TEXT, status TEXT, memo TEXT, updated_at TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS files (id TEXT PRIMARY KEY, emp TEXT, type TEXT, name TEXT, size INTEGER, mime TEXT, at TEXT, chunks INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS file_chunks (file_id TEXT, idx INTEGER, data TEXT, PRIMARY KEY (file_id, idx))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS no_seq (prefix TEXT PRIMARY KEY, last INTEGER, updated_at TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS hr_auth (k TEXT PRIMARY KEY, v TEXT)`)
  ]);
  /* 自訂欄位（陳軒朋 12/09「讓我自己新增、修改、增加」）：每人的值存在 emps.extra（JSON），欄位定義存在 hr_auth（k='fields'） */
  try { await db.prepare('ALTER TABLE emps ADD COLUMN extra TEXT').run(); } catch (x) { }
  ready = true;
}
function exObj(v) { try { const o = typeof v === 'string' ? JSON.parse(v || '{}') : (v || {}); const r = {}; for (const k in o) if (/^c[a-z0-9]{2,20}$/.test(k) && o[k] != null && String(o[k]).trim() !== '') r[k] = String(o[k]).trim().slice(0, 2000); return r; } catch (x) { return {}; } }
async function getFields(db) { try { const r = await db.prepare("SELECT v FROM hr_auth WHERE k = 'fields'").first(); return r && r.v ? JSON.parse(r.v) : []; } catch (x) { return []; } }

/* 員編一律自動出編（陳軒朋 12/09「自動出編就好，跟系統一樣規則」）：不能手動打號。
   規則直接讀打卡系統後台「出勤月結 → 其他規則」的員編規則（clockin-db settings.rules_cfg.noRules），這裡不另存一份；
   號碼計數跟打卡系統共用 no_seq，並比對兩邊已用的號碼，不會重複。新號從 600 起、各字首各自往下編。 */
const NO_RULES_DEF = 'ccx=秘書|財秘|行秘\ncct=總幹事|社區經理\nw=機動\nt=夜班|安管\nq=總公司|內勤|協理|幹部|經理|副理|襄理|行政|督導|會計|人資|助理|專員|主任|處長|副總|課長|組長|主管\nx=日班|保全|管理員|特勤|警衛|門禁';
function parseRules(t) {
  return String(t || '').split(/\n+/).map((l) => l.split('=')).filter((a) => a.length === 2 && /^[a-z]{1,4}$/i.test(a[0].trim()) && a[1].trim()).map((a) => ({ p: a[0].trim().toLowerCase(), kw: a[1].trim() }));
}
async function noRules(env) {
  let t = '';
  if (env.CLOCK) { try { const r = await env.CLOCK.prepare("SELECT v FROM settings WHERE k = 'rules_cfg'").first(); t = r && r.v ? String(JSON.parse(r.v).noRules || '') : ''; } catch (x) { } }
  if (!parseRules(t).length) t = NO_RULES_DEF;
  return { text: t, list: parseRules(t) };
}
/* 不跟系統重複（陳軒朋 12/09）：除了人事後台自己的員編，也比對打卡系統（clockin-db，綁成 CLOCK）的員工帳號與人易名冊（staff）已用的號碼 */
async function usedNos(env, p) {
  const out = [];
  const qs = [[env.DB, 'SELECT no AS n, name FROM emps WHERE lower(no) LIKE ?', '人事後台']];
  if (env.CLOCK) qs.push([env.CLOCK, 'SELECT emp_no AS n, name FROM employees WHERE lower(emp_no) LIKE ?', '打卡系統'], [env.CLOCK, 'SELECT emp_no AS n, name FROM staff WHERE lower(emp_no) LIKE ?', '人易名冊']);
  for (const [d, q, src] of qs) {
    try { for (const r of (await d.prepare(q).bind(p.toLowerCase() + '%').all()).results) out.push({ n: String(r.n || '').trim().toLowerCase(), name: String(r.name || '').replace(/\(.*\)$/, '').trim(), src }); } catch (x) { }
  }
  return out;
}
async function nextNo(env, p) {
  let hi = 599;
  const s = await env.DB.prepare('SELECT last FROM no_seq WHERE prefix = ?').bind(p).first();
  if (s) hi = Math.max(hi, +s.last || 0);
  const used = await usedNos(env, p), set = new Set(used.map((u) => u.n));
  for (const u of used) { const m = u.n.match(/^([a-z]+)(\d+)$/); if (m && m[1] === p && +m[2] < 5000) hi = Math.max(hi, +m[2]); }
  let n = hi + 1;
  while (set.has(p + n)) n++;
  return n;
}
/* 搶號（原子）：計數一律「max(上次給的號＋1, 算出來的號)」，D1 寫入是一筆一筆排隊的，兩邊同時按也會拿到不同號；拿到的號若已被用就再搶下一個 */
async function takeNo(env, p, why) {
  const tag = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10) + ' ' + why;
  let cand = await nextNo(env, p);
  for (let i = 0; i < 50; i++) {
    const r = await env.DB.prepare('INSERT INTO no_seq (prefix, last, updated_at) VALUES (?, ?, ?) ON CONFLICT(prefix) DO UPDATE SET last = MAX(no_seq.last + 1, excluded.last), updated_at = excluded.updated_at RETURNING last').bind(p, cand, tag).first();
    const n = +r.last, set = new Set((await usedNos(env, p)).map((u) => u.n));
    if (!set.has(p + n)) return n;
    cand = n + 1;
  }
  throw new Error('取號失敗，請再按一次儲存');
}
async function bumpSeq(db, p, n, why) {
  await db.prepare('INSERT INTO no_seq (prefix, last, updated_at) VALUES (?, ?, ?) ON CONFLICT(prefix) DO UPDATE SET last = MAX(last, excluded.last), updated_at = excluded.updated_at').bind(p, n, new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10) + ' ' + why).run();
}

const j = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const now = () => new Date().toISOString();

function clean(e0) {
  const e = {};
  for (const k of F) { let v = e0[k]; if (v == null) v = ''; e[k] = String(v).trim(); }
  if (e.idno) e.idno = e.idno.toUpperCase();
  return e;
}
function put(db, r) {
  const cols = ['id', ...F, 'extra', 'updated_at'];
  if (typeof r.extra !== 'string') r.extra = JSON.stringify(exObj(r.extra));
  return db.prepare(`INSERT OR REPLACE INTO emps (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`).bind(...cols.map(c => r[c] ?? ''));
}
function putFile(db, f, data) {
  const parts = [];
  for (let i = 0; i < data.length; i += CHUNK) parts.push(data.slice(i, i + CHUNK));
  const s = [
    db.prepare('DELETE FROM file_chunks WHERE file_id=?').bind(f.id),
    db.prepare('INSERT OR REPLACE INTO files (id,emp,type,name,size,mime,at,chunks) VALUES (?,?,?,?,?,?,?,?)').bind(f.id, f.emp || '', f.type || '其他', f.name || '檔案', f.size || 0, f.mime || 'application/octet-stream', f.at || now(), parts.length)
  ];
  parts.forEach((p, i) => s.push(db.prepare('INSERT INTO file_chunks (file_id,idx,data) VALUES (?,?,?)').bind(f.id, i, p)));
  return s;
}
async function fileData(db, id) {
  const r = await db.prepare('SELECT data FROM file_chunks WHERE file_id=? ORDER BY idx').bind(id).all();
  return r.results.map(x => x.data).join('');
}

async function importAll(db, body) {
  const list = Array.isArray(body) ? body : (body.emps || []);
  const all = (await db.prepare('SELECT * FROM emps').all()).results;
  let added = 0, updated = 0, skipped = 0;
  const idMap = {};
  const stmts = [];
  for (const e0 of list) {
    const e = clean(e0);
    if (!e.name && !e.idno && !e.no) { skipped++; continue; }
    const hit = (e.idno && all.find(x => x.idno === e.idno)) || (e.no && all.find(x => x.no === e.no)) || (e.name && all.find(x => x.name === e.name));
    if (hit) {
      for (const k of F) if (e[k] !== '') hit[k] = e[k];
      hit.extra = JSON.stringify({ ...exObj(hit.extra), ...exObj(e0.extra) });
      hit.updated_at = now(); stmts.push(put(db, hit)); updated++;
      if (e0._id) idMap[e0._id] = hit.id;
    } else {
      const r = { id: e0._id || rid(), ...e, extra: JSON.stringify(exObj(e0.extra)), status: e.status || '在職', updated_at: now() };
      all.push(r); stmts.push(put(db, r)); added++;
      if (e0._id) idMap[e0._id] = r.id;
    }
  }
  if (stmts.length) await db.batch(stmts);
  let files = 0;
  for (const f of (body.files || [])) {
    let d = f.data || f.dataUrl || f.dataURL || f.content || f.b64 || '';
    if (typeof d === 'string' && d.startsWith('data:')) d = d.split(',')[1] || '';
    f.data = d;
    if (!f.data) continue;
    const exists = await db.prepare('SELECT id FROM files WHERE id=?').bind(f.id || '').first();
    if (exists) continue;
    const ff = { ...f, id: f.id || rid(), emp: idMap[f.emp] || f.emp };
    await db.batch(putFile(db, ff, f.data)); files++;
  }
  return { added, updated, skipped, files };
}

/* 舊名冊匯入（陳軒朋 12/11「這一份留底、編號不留、順便入 database」「原有資料以我們為主，有重複衝突留兩份，我比對」）：
   匯入檔是 { roster: { src, rows: [{ sheet, title, name, idno, birth, start, leave, raw }] } }（用原本的「匯入」按鈕或把 JSON 拖進來）。
   ①整份原樣留底在 roster_archive（不含員編）；②比對現有人員：身分證相同，或姓名相同且身分證沒有衝突 → 只補原本空白的身分證／生日／到職日，
   已有的一律不覆寫、不動員編、不動在離職；不一樣的把名冊的值寫進 roster_conflict（兩份並列）並在備註註明；③對不到的人新增一筆，不給員編，
   最近三個月薪資結構有名字的記「在職」，其餘記「離職」，要出編再照規則自動出編 */
async function rosterImport(db, body, env) {
  const R = body.roster || {}, src = String(R.src || '名冊').slice(0, 60), rows = Array.isArray(R.rows) ? R.rows : [], at = now();
  await db.prepare('CREATE TABLE IF NOT EXISTS roster_archive (id INTEGER PRIMARY KEY AUTOINCREMENT, src TEXT, sheet TEXT, title TEXT, name TEXT, idno TEXT, birth TEXT, start TEXT, leave TEXT, raw TEXT, at TEXT)').run();
  await db.prepare('CREATE TABLE IF NOT EXISTS roster_conflict (id INTEGER PRIMARY KEY AUTOINCREMENT, src TEXT, emp_id TEXT, name TEXT, field TEXT, db_val TEXT, in_val TEXT, at TEXT, resolved TEXT)').run();
  const done = await db.prepare('SELECT COUNT(*) AS n FROM roster_archive WHERE src = ?').bind(src).first();
  if (done && done.n) return { error: '「' + src + '」已經匯入過（留底 ' + done.n + ' 筆），不重複匯入' };
  const S = (v) => String(v == null ? '' : v).trim(), all = (await db.prepare('SELECT * FROM emps').all()).results;
  const st = [], conflicts = []; let added = 0, filled = 0, same = 0, skipped = 0, active = 0;
  /* 對不到的人在不在職（陳軒朋 12/11「不確定的應該沒有在職，因為有薪資 9、10、11」）：最近三個月薪資結構（打卡系統 pay_struct）有這個名字才算在職，其餘一律離職；不另外註明 */
  const paid = new Set(); try { for (const x of (await env.CLOCK.prepare("SELECT DISTINCT name FROM pay_struct WHERE period IN (SELECT DISTINCT period FROM pay_struct ORDER BY period DESC LIMIT 3)").all()).results) paid.add(S(x.name)); } catch (e) {}
  /* 同一個人在名冊出現多次（換案場、回任）合成一筆：到職日取最早、最後一段沒有離職日就當沒有離職日 */
  const groups = new Map();
  for (const r0 of rows) {
    const r = { sheet: S(r0.sheet), title: S(r0.title), name: S(r0.name), idno: S(r0.idno).toUpperCase(), birth: S(r0.birth), start: S(r0.start), leave: S(r0.leave), raw: S(r0.raw).slice(0, 300) };
    if (!r.name && !r.idno) { skipped++; continue; }
    st.push(db.prepare('INSERT INTO roster_archive (src, sheet, title, name, idno, birth, start, leave, raw, at) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(src, r.sheet, r.title, r.name, r.idno, r.birth, r.start, r.leave, r.raw, at));
    const k = r.idno || 'N:' + r.name; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r);
  }
  for (const list of groups.values()) {
    const srt = list.slice().sort((a, b) => (a.start || '9') < (b.start || '9') ? -1 : 1), first = srt[0], last = srt[srt.length - 1];
    const r = { name: first.name, idno: first.idno, birth: (list.find((x) => x.birth) || {}).birth || '', start: first.start, leave: last.leave };
    const note = src + '：' + srt.map((x) => [x.sheet, x.title, x.start ? '到職 ' + x.start : '', x.leave ? '離職 ' + x.leave : '', x.raw].filter(Boolean).join(' ')).join('；');
    const byId = r.idno ? all.filter((x) => S(x.idno).toUpperCase() === r.idno) : [], byName = r.name ? all.filter((x) => S(x.name) === r.name && (!S(x.idno) || !r.idno || S(x.idno).toUpperCase() === r.idno)) : [];
    const hit = byId[0] || (byName.length === 1 ? byName[0] : null);
    if (hit) {
      let ch = false; const diff = [];
      for (const k of ['idno', 'birth', 'start']) { const a = S(hit[k]), b = r[k]; if (!b) continue; if (!a) { hit[k] = b; ch = true; } else if (a.toUpperCase() !== b.toUpperCase()) { diff.push(k); conflicts.push({ emp_id: hit.id, name: hit.name, field: k, db: a, in: b }); } }
      if (S(hit.name) !== r.name && r.name) { conflicts.push({ emp_id: hit.id, name: hit.name, field: 'name', db: S(hit.name), in: r.name }); diff.push('name'); }
      if (r.leave && S(hit.status) === '在職') conflicts.push({ emp_id: hit.id, name: hit.name, field: 'leave', db: '在職', in: '名冊離職日 ' + r.leave });
      if (ch) { hit.updated_at = at; st.push(put(db, hit)); filled++; } else same++;
    } else {
      const n = { id: rid(), no: '', name: r.name, idno: r.idno, birth: r.birth, phone: '', email: '', addr: '', start: r.start, site: '', salary: '', ins: '', bank: '', status: !r.leave && paid.has(r.name) ? '在職' : '離職', memo: note, extra: '{}', updated_at: at };
      all.push(n); st.push(put(db, n)); added++; if (n.status === '在職') active++;
    }
  }
  for (const c of conflicts) st.push(db.prepare('INSERT INTO roster_conflict (src, emp_id, name, field, db_val, in_val, at) VALUES (?,?,?,?,?,?,?)').bind(src, c.emp_id, c.name, c.field, c.db, c.in, at));
  for (let i = 0; i < st.length; i += 100) await db.batch(st.slice(i, i + 100));
  return { roster: true, src, archived: rows.length - skipped, people: groups.size, added, active, filled, same, skipped, conflicts };
}

/* 依員編補空白（陳軒朋 12/11：人易匯出的員工資料 → 人事後台）：只用員編對人，只補原本空白的身分證／生日／手機／地址／到職日，不覆寫、不新增人、不動在離職；
   不一樣的兩份並列寫進 roster_conflict 給人工比對。匯入檔是 JSON { fill: { src, rows: [{ no, name, idno, birth, phone, addr, start }] } }，含個資，不放進 repo */
async function fillImport(db, body) {
  const F = body.fill || {}, src = String(F.src || '依員編補資料').slice(0, 60), rows = Array.isArray(F.rows) ? F.rows : [], at = now();
  await db.prepare('CREATE TABLE IF NOT EXISTS roster_conflict (id INTEGER PRIMARY KEY AUTOINCREMENT, src TEXT, emp_id TEXT, name TEXT, field TEXT, db_val TEXT, in_val TEXT, at TEXT, resolved TEXT)').run();
  const S = (v) => String(v == null ? '' : v).trim(), N = (v) => S(v).toUpperCase().replace(/[\/.]/g, '-').replace(/-0/g, '-'), all = (await db.prepare('SELECT * FROM emps').all()).results, byNo = new Map();
  for (const x of all) { const k = S(x.no).toUpperCase(); if (k) { if (!byNo.has(k)) byNo.set(k, []); byNo.get(k).push(x); } }
  const st = [], conflicts = [], miss = []; let filled = 0, same = 0, cells = 0;
  for (const r0 of rows.slice(0, 5000)) {
    const no = S(r0.no).toUpperCase(); if (!no) continue;
    const hits = byNo.get(no) || []; if (hits.length !== 1) { miss.push(no + ' ' + S(r0.name)); continue; }
    const hit = hits[0]; let ch = false;
    for (const k of ['idno', 'birth', 'phone', 'addr', 'start']) {
      let b = S(r0[k]).slice(0, 200); if (!b) continue; if (k === 'idno') b = b.toUpperCase();
      const a = S(hit[k]);
      if (!a) { hit[k] = b; ch = true; cells++; } else if (N(a) !== N(b)) conflicts.push({ emp_id: hit.id, name: hit.name, field: k, db: a, in: b });
    }
    if (S(r0.name) && S(hit.name) !== S(r0.name)) conflicts.push({ emp_id: hit.id, name: hit.name, field: 'name', db: S(hit.name), in: S(r0.name) });
    if (ch) { hit.updated_at = at; st.push(put(db, hit)); filled++; } else same++;
  }
  for (const c of conflicts) st.push(db.prepare('INSERT INTO roster_conflict (src, emp_id, name, field, db_val, in_val, at) VALUES (?,?,?,?,?,?,?)').bind(src, c.emp_id, c.name, c.field, c.db, c.in, at));
  for (let i = 0; i < st.length; i += 100) await db.batch(st.slice(i, i + 100));
  return { fill: true, src, rows: rows.length, filled, cells, same, miss, conflicts };
}

async function sha(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
async function passOk(db, given) {
  await db.prepare('CREATE TABLE IF NOT EXISTS hr_auth (k TEXT PRIMARY KEY, v TEXT)').run();
  const r = await db.prepare("SELECT v FROM hr_auth WHERE k = 'pass'").first();
  if (!r || !r.v || !given) return false;
  const [salt, h] = String(r.v).split(':');
  const g = await sha(salt + given);
  let d = g.length ^ h.length; for (let i = 0; i < Math.min(g.length, h.length); i++) d |= g.charCodeAt(i) ^ h.charCodeAt(i);
  return d === 0;
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    if (!p.startsWith('/api/')) return new Response(HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    if (!env.DB) return j({ error: '後台尚未綁定 D1 資料庫（變數名稱要叫 DB）' }, 500);
    const db = env.DB;
    await init(db);
    const m = req.method;
    /* 示範版（database-demo，env.DEMO=1）：資料全部虛構、只能瀏覽，不能新增、修改、刪除或改密碼 */
    if (env.DEMO === '1' && m !== 'GET' && p !== '/api/ping') return j({ error: '示範版僅供瀏覽，不能修改資料' }, 403);
    if (!(await passOk(db, req.headers.get('x-pass') || ''))) { await new Promise((r) => setTimeout(r, 400)); return j({ error: '密碼錯誤' }, 401); }
    try {
      if (p === '/api/ping') return j({ ok: true });
      if (p === '/api/pass' && m === 'POST') {
        const b = await req.json(); const np = String(b.new || '');
        if (np.length < 8) return j({ error: '新密碼至少 8 個字' }, 400);
        const salt = crypto.randomUUID().replace(/-/g, '');
        await db.prepare("INSERT OR REPLACE INTO hr_auth (k, v) VALUES ('pass', ?)").bind(salt + ':' + (await sha(salt + np))).run();
        return j({ ok: true });
      }

      if (p === '/api/emps' && m === 'GET') {
        const r = await db.prepare('SELECT * FROM emps ORDER BY updated_at DESC').all();
        const fc = await db.prepare('SELECT emp, COUNT(*) n FROM files GROUP BY emp').all();
        const cnt = {}; fc.results.forEach(x => cnt[x.emp] = x.n);
        return j(r.results.map(x => ({ ...x, files: cnt[x.id] || 0 })));
      }
      if (p === '/api/norules' && m === 'GET') {
        const R = await noRules(env); const next = {};
        for (const r of R.list) next[r.p] = r.p + (await nextNo(env, r.p));
        return j({ text: R.text, list: R.list, next });
      }
      if (p === '/api/fields' && m === 'GET') return j(await getFields(db));
      /* 文件範本（陳軒朋 12/09）：84-1 約定書、保全業法第十條同意書…，可自己新增、修改；存 hr_auth k='tpls'（[{id,name,text}]），空的就用預設 */
      if (p === '/api/tpls' && m === 'GET') { const r = await db.prepare("SELECT v FROM hr_auth WHERE k = 'tpls'").first(); let L = null; try { L = r && r.v ? JSON.parse(r.v) : null; } catch (x) { } return j({ list: L }); }
      if (p === '/api/tpls' && m === 'POST') {
        const b = await req.json(); const L = (Array.isArray(b) ? b : []).filter((t) => t && String(t.name || '').trim()).map((t) => ({ id: String(t.id || rid()).slice(0, 40), name: String(t.name).trim().slice(0, 60), text: String(t.text || '').slice(0, 60000) }));
        await db.prepare("INSERT OR REPLACE INTO hr_auth (k, v) VALUES ('tpls', ?)").bind(JSON.stringify(L)).run(); return j({ list: L });
      }
      if (p === '/api/fields' && m === 'POST') {
        const b = await req.json(); const seen = new Set(); const out = [];
        for (const f of (Array.isArray(b) ? b : [])) {
          const k = String(f.k || '').trim(), label = String(f.label || '').trim().slice(0, 40);
          if (!/^c[a-z0-9]{2,20}$/.test(k) || !label || seen.has(k)) continue; seen.add(k);
          out.push({ k, label, type: ['text', 'date', 'select', 'check', 'long'].includes(f.type) ? f.type : 'text', opts: String(f.opts || '').slice(0, 500), list: !!f.list });
        }
        await db.prepare("INSERT OR REPLACE INTO hr_auth (k, v) VALUES ('fields', ?)").bind(JSON.stringify(out)).run();
        return j(out);
      }
      if (p === '/api/emps' && m === 'POST') {
        const b = await req.json();
        const e = clean(b);
        if (!e.name) return j({ error: '姓名必填' }, 400);
        /* 員編只能自動出編：新帳號（或原本沒員編）一律照字首取下一號；已有員編的不能改 */
        const old = b.id ? await db.prepare('SELECT no FROM emps WHERE id=?').bind(b.id).first() : null;
        e.no = old && old.no ? old.no : '';
        const ap = String(b.autoNo || '').trim().toLowerCase();
        if (!e.no) {
          if (!ap) return j({ error: '請選職務類別，系統自動出編' }, 400);
          if (!(await noRules(env)).list.some((r) => r.p === ap)) return j({ error: '沒有這個字首的編號規則：' + ap }, 400);
          e.no = ap + (await takeNo(env, ap, '人事後台自動出編'));
        }
        if (e.no) {
          const d = await db.prepare('SELECT name FROM emps WHERE lower(no)=lower(?) AND id<>?').bind(e.no, b.id || '').first();
          if (d) return j({ error: '員編 ' + e.no + ' 已經是 ' + d.name + ' 在用' }, 409);
        }
        if (e.idno) {
          const d = await db.prepare('SELECT id,name FROM emps WHERE idno=? AND id<>?').bind(e.idno, b.id || '').first();
          if (d) return j({ error: '身分證已存在：' + d.name }, 409);
        }
        const r = { id: b.id || rid(), ...e, extra: JSON.stringify(exObj(b.extra)), status: e.status || '在職', updated_at: now() };
        await put(db, r).run();
        return j(r);
      }
      let mm;
      if ((mm = p.match(/^\/api\/emps\/([^/]+)$/)) && m === 'DELETE') {
        const id = decodeURIComponent(mm[1]);
        const fs = await db.prepare('SELECT id FROM files WHERE emp=?').bind(id).all();
        const s = [db.prepare('DELETE FROM emps WHERE id=?').bind(id), db.prepare('DELETE FROM files WHERE emp=?').bind(id)];
        fs.results.forEach(f => s.push(db.prepare('DELETE FROM file_chunks WHERE file_id=?').bind(f.id)));
        await db.batch(s);
        return j({ ok: true });
      }
      if (p === '/api/import' && m === 'POST') { const ib = await req.json(); if (ib && ib.roster) { const rr = await rosterImport(db, ib, env); return j(rr, rr.error ? 400 : 200); } if (ib && ib.fill) return j(await fillImport(db, ib)); return j(await importAll(db, ib)); }
      if (p === '/api/roster-conflicts' && m === 'GET') { await db.prepare('CREATE TABLE IF NOT EXISTS roster_conflict (id INTEGER PRIMARY KEY AUTOINCREMENT, src TEXT, emp_id TEXT, name TEXT, field TEXT, db_val TEXT, in_val TEXT, at TEXT, resolved TEXT)').run(); return j((await db.prepare('SELECT src, name, field, db_val, in_val, at FROM roster_conflict ORDER BY id').all()).results); }

      if (p === '/api/export' && m === 'GET') {
        const emps = (await db.prepare('SELECT * FROM emps ORDER BY no, name').all()).results.map(x => { const o = { _id: x.id }; F.forEach(k => o[k] = x[k] || ''); o.extra = exObj(x.extra); return o; });
        const files = (await db.prepare('SELECT * FROM files ORDER BY at').all()).results;
        if (url.searchParams.get('files') === '1') for (const f of files) f.data = await fileData(db, f.id);
        files.forEach(f => delete f.chunks);
        return j({ version: 3, exported: now(), fields: await getFields(db), emps, files });
      }

      if (p === '/api/files' && m === 'GET') {
        return j((await db.prepare('SELECT id,emp,type,name,size,mime,at FROM files ORDER BY at DESC').all()).results);
      }
      if (p === '/api/files' && m === 'POST') {
        const b = await req.json();
        if (!b.data) return j({ error: '沒有檔案內容' }, 400);
        const f = { id: rid(), emp: b.emp, type: b.type, name: b.name, size: b.size, mime: b.mime, at: now() };
        await db.batch(putFile(db, f, b.data));
        return j(f);
      }
      if ((mm = p.match(/^\/api\/files\/([^/]+)$/))) {
        const id = decodeURIComponent(mm[1]);
        if (m === 'DELETE') {
          await db.batch([db.prepare('DELETE FROM files WHERE id=?').bind(id), db.prepare('DELETE FROM file_chunks WHERE file_id=?').bind(id)]);
          return j({ ok: true });
        }
        const f = await db.prepare('SELECT * FROM files WHERE id=?').bind(id).first();
        if (!f) return j({ error: '找不到檔案' }, 404);
        const bin = atob(await fileData(db, id));
        const u8 = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        return new Response(u8, { headers: { 'content-type': f.mime || 'application/octet-stream', 'content-disposition': "inline; filename*=UTF-8''" + encodeURIComponent(f.name), 'cache-control': 'no-store' } });
      }
      return j({ error: '找不到' }, 404);
    } catch (err) {
      return j({ error: String(err && err.message || err) }, 500);
    }
  }
};

const HTML = String.raw`<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>人事資料後台</title>
<style>
*{box-sizing:border-box}
:root{--bg:#0e1014;--hd:#151820;--card:#161a21;--line:#2a2f3a;--in:#1c2029;--tx:#e6e8ec;--mu:#9aa1ad;--ac:#4f8cff;--bad:#ff6b6b;--ok:#3ecf8e;--warn:#f5b942}
body{margin:0;background:var(--bg);color:var(--tx);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}
header{background:var(--hd);border-bottom:1px solid var(--line);padding:0 24px;height:62px;display:flex;align-items:center;gap:24px}
header h1{font-size:18px;margin:0;white-space:nowrap;font-weight:700}
nav{display:flex;gap:4px}
nav a{white-space:nowrap;color:var(--mu);text-decoration:none;padding:6px 14px;font-weight:600;border-bottom:2px solid transparent}
nav a.on{color:var(--ac);background:rgba(79,140,255,.14);border-bottom-color:var(--ac)}
.tools{display:flex;gap:12px;margin-left:auto;align-items:center}
button,.btn{white-space:nowrap;background:var(--in);color:var(--tx);border:1px solid var(--line);border-radius:2px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block}
button:hover,.btn:hover{border-color:#3a4150}
button.pri,.btn.pri{background:var(--ac);border-color:var(--ac);color:#fff}
button.dan{color:var(--bad)}
.drop{border:1px dashed #4a5060;color:var(--mu);font-size:10px;font-weight:700;padding:10px 13px;cursor:pointer;white-space:nowrap}
.drop.over,.dz.over{border-color:var(--ac);color:var(--ac)}
main{padding:24px}
.card{background:var(--card);border:1px solid var(--line);padding:20px;margin-bottom:20px}
.card h2{font-size:17px;margin:0;font-weight:700}
.links{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.links a{display:block;background:#1d212a;border:1px solid var(--line);padding:18px;color:var(--tx);text-decoration:none;font-weight:700;font-size:16px}
.links a:hover{border-color:#3a4150}
.bar{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.bar .cnt{color:var(--mu);font-size:13px}
.bar .r{margin-left:auto;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.mu{color:var(--mu);font-size:13px}
input,select,textarea{background:var(--in);color:var(--tx);border:1px solid var(--line);border-radius:2px;padding:7px 10px;font:inherit;outline:none}
input:focus,select:focus,textarea:focus{border-color:var(--ac)}
input[type=checkbox]{padding:0;vertical-align:middle}
#q{width:242px}
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:var(--mu);font-weight:700;padding:10px 8px;border-bottom:1px solid var(--line);white-space:nowrap}
td{padding:10px 8px;border-bottom:1px solid #222733;vertical-align:top}
#tb tr{cursor:pointer}#tb tr:hover{background:#1b1f28}
.nw{white-space:nowrap}
td.memo{min-width:240px;max-width:360px;color:var(--mu);font-size:12px}
.mc{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
td.addr{min-width:200px}td.wide{min-width:150px}
.tag{display:inline-block;padding:1px 8px;font-size:12px;border:1px solid var(--line);white-space:nowrap}
.tag.在職{color:var(--ok);border-color:var(--ok)}.tag.離職{color:var(--bad);border-color:var(--bad)}.tag.未到職{color:var(--warn);border-color:var(--warn)}
.empty{text-align:center;color:var(--mu);padding:28px 0 14px}
.warn{color:var(--warn)}
.up{display:flex;gap:10px;align-items:center;margin:14px 0}
.up label{color:var(--mu);font-size:13px}
#uemp{width:212px}
.dz{border:1px dashed #4a5060;background:#12151b;padding:44px 0;text-align:center;font-size:18px;font-weight:700;cursor:pointer}
.form{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:14px}
.form label{display:block;font-size:13px;color:var(--mu);font-weight:600;margin-bottom:6px}
.form input,.form select{width:100%}
.form .s2{grid-column:span 2}.form .full{grid-column:1/-1}
.req{color:var(--bad)}
.acts{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}
.hide{display:none!important}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#000d;color:#fff;padding:10px 16px;z-index:20;max-width:90vw}
#login{max-width:360px;margin:15vh auto;padding:0 16px}
@media (max-width:760px){
  header{height:auto;flex-wrap:wrap;gap:8px 14px;padding:10px 12px}
  .tools{margin-left:0;width:100%;gap:8px}.tools button{flex:1;padding:8px 6px}
  main{padding:12px}.card{padding:14px}
  .links{grid-template-columns:1fr}
  .bar .r{margin-left:0;width:100%}#q{flex:1 1 100%;width:100%;order:-1}#st{flex:1}
  .up{flex-wrap:wrap}#uemp{width:100%}
  .form{grid-template-columns:1fr}.form .s2{grid-column:auto}
  #emptbl thead{display:none}
  #emptbl,#emptbl tbody,#emptbl tr,#emptbl td{display:block;width:100%}
  #tb tr{border:1px solid var(--line);margin-bottom:10px;padding:6px 10px;background:#171a21}
  #tb td{border:0;padding:3px 0;display:flex;gap:8px;min-width:0;max-width:none}
  #tb td::before{content:attr(data-l);color:var(--mu);min-width:64px;flex:none;font-size:12px}
  #tb td:empty{display:none}
  .drop{display:none}
}
</style></head><body>
<div id="login" class="hide"><div class="card"><h2 style="margin-bottom:12px">人事資料後台</h2>
  <input id="pw" type="password" placeholder="請輸入密碼" autocomplete="current-password" style="width:100%">
  <div style="margin-top:10px"><button class="pri" style="width:100%" onclick="doLogin()">登入</button></div>
  <p id="lerr" class="warn"></p></div></div>
<div id="app" class="hide">
<header>
  <h1>人事資料後台</h1>
  <nav><a href="#list" id="t-list">員工資料</a><a href="#upload" id="t-upload">檔案收件</a><a href="#new" id="t-new">建立帳號</a></nav>
  <div class="tools">
    <button onclick="exportFull()">匯出完整備份</button>
    <button onclick="exportCSV()">匯出 CSV</button>
    <button onclick="chPass()">改密碼</button>
    <button onclick="setPass('');showLogin()">登出</button>
    <button onclick="$('imp').click()">匯入</button>
    <div class="drop" id="jdrop" title="把 JSON / CSV 拖到這裡匯入">JSON</div>
  </div>
  <input type="file" id="imp" class="hide" onchange="importFile(this)">
</header>
<main>
  <section id="v-list">
    <div class="card links"><a href="https://cloud.nueip.com/hr_staff_management" target="_blank">NUEIP 員工資料 ↗</a><a href="https://cloud.nueip.com/account_management" target="_blank">NUEIP 帳號管理 ↗</a></div>
    <div class="card">
      <div class="bar">
        <h2>員工資料</h2><span class="cnt" id="cnt"></span>
        <div class="r">
          <label class="mu"><input type="checkbox" id="mask" onchange="render()"> 遮罩個資</label>
          <input id="q" placeholder="搜尋（姓名、身分證、電話、地址…）" oninput="render()">
          <select id="st" onchange="render()"><option value="">全部狀態</option><option>在職</option><option>未到職</option><option>離職</option></select>
          <button class="pri" onclick="newEmp()">＋ 建立帳號</button>
        </div>
      </div>
      <div class="tw"><table id="emptbl">
        <thead><tr id="thr"><th>員編</th><th>1. 姓名</th><th>2. 身分證</th><th>3. 生日</th><th>4. 電話</th><th>5. Email</th><th>6. 地址</th><th>7. 到職日</th><th>8. 案場</th><th>9. 薪資</th><th>10. 投保</th><th>11. 銀行</th><th>狀態</th><th>備註</th><th>檔案</th><th></th></tr></thead>
        <tbody id="tb"></tbody></table></div>
      <div id="empty" class="empty hide">無資料</div>
    </div>
  </section>

  <section id="v-upload" class="hide">
    <div class="card">
      <h2>檔案收件</h2>
      <div class="up">
        <label for="uemp">員工</label><input id="uq" type="search" placeholder="查姓名或員編" autocomplete="off" style="width:9em" oninput="empPick('uemp',this.value)"><select id="uemp"></select>
        <label for="utype">文件類型</label><select id="utype"><option>人事資料</option><option>身分證影本</option><option>存摺影本</option><option>加保</option><option>合約</option><option>同意書</option><option>離職</option><option>其他</option></select>
        <span class="mu" id="ustat"></span>
      </div>
      <div class="dz" id="dz" onclick="$('ufile').click()">拖放檔案</div>
      <input type="file" id="ufile" multiple class="hide" onchange="upload(this.files);this.value=''">
    </div>
    <div class="card">
      <div class="bar"><h2>已收檔案</h2><div class="r"><input id="fq" type="search" placeholder="查姓名或員編" autocomplete="off" style="width:9em" oninput="empPick('fflt',this.value);renderFiles()"> <select id="fflt" onchange="renderFiles()"></select></div></div>
      <div class="tw"><table><thead><tr><th>檔名</th><th>員工</th><th>類型</th><th>大小</th><th>收件時間</th><th></th></tr></thead><tbody id="ftb"></tbody></table></div>
      <div id="fempty" class="empty hide">無檔案</div>
    </div>
  </section>

  <section id="v-new" class="hide"><div class="card">
    <h2 id="ftitle">建立帳號</h2>
    <div class="form">
      <div class="s2"><label>員編（自動出編） <span class="req">*</span> <a href="javascript:void 0" onclick="toggleRules()" style="color:var(--ac);font-weight:400;margin-left:6px">編號規則</a></label>
        <div style="display:flex;gap:8px"><select id="f-nomode" onchange="noMode()" style="width:auto;flex:none;max-width:60%"><option value="">選職務類別</option></select><input id="f-no" disabled style="flex:1;min-width:0"></div></div>
      <div><label>姓名 <span class="req">*</span></label><input id="f-name"></div>
      <div><label>身分證</label><input id="f-idno"></div>
      <div><label>生日</label><input id="f-birth" type="date"></div>
      <div><label>電話</label><input id="f-phone"></div>
      <div><label>Email</label><input id="f-email"></div>
      <div class="s2"><label>地址</label><input id="f-addr"></div>
      <div><label>到職日</label><input id="f-start" type="date"></div>
      <div><label>案場</label><input id="f-site" list="sites"><datalist id="sites"></datalist></div>
      <div><label>薪資</label><input id="f-salary"></div>
      <div><label>投保</label><input id="f-ins"></div>
      <div><label>銀行</label><input id="f-bank"></div>
      <div><label>狀態</label><select id="f-status"><option>在職</option><option>未到職</option><option>離職</option></select></div>
      <div class="full"><label>備註</label><input id="f-memo"></div>
    </div>
    <div class="form" id="fx"></div>
    <div style="margin-top:12px"><a href="javascript:void 0" onclick="toggleFxm()" style="color:var(--ac)">＋ 新增／修改欄位</a></div>
    <div id="fxm" class="hide" style="margin-top:10px;border:1px solid var(--line);padding:12px">
      <div class="mu" style="margin-bottom:8px">自己新增的欄位（例：§84-1 同意書簽署日、約定工時…）。改名稱不會影響已填的資料；刪除欄位只是不顯示，已填的資料保留。勾「列表」會顯示在員工資料表。</div>
      <div id="fxrows"></div>
      <div class="acts" style="margin-top:8px"><button onclick="fxAdd()">＋ 新增欄位</button><button class="pri" onclick="fxSave()">儲存欄位</button></div>
    </div>
    <div id="tplbox" class="hide" style="margin-top:14px;border:1px solid var(--line);padding:12px">
      <div class="bar" style="margin-bottom:6px"><select id="tplsel2" onchange="tplPick()"></select><input id="tplname" placeholder="範本名稱" style="flex:1;min-width:160px"><button onclick="tplNew()">＋ 新增範本</button><button class="dan" onclick="tplDel()">刪除這個範本</button></div>
      <div class="mu" style="margin-bottom:6px">寫法：一行開頭「# 」大標題、「## 」粗體小標、「* 」小字註記；「|姓名|身分證|」一行是一列表格（連續幾行成一張表，第一行粗體）；「[框:正面][框:反面]」是證件黏貼框。大括號 {欄位名稱} 換成這個人的資料，沒填留空白線。</div>
      <div class="mu" id="tplkeys" style="margin-bottom:6px"></div>
      <textarea id="tpltext" rows="18" style="width:100%"></textarea>
      <div class="acts" style="margin-top:8px"><button class="pri" onclick="saveTpl()">儲存範本</button><button onclick="tplReset()">還原預設範本</button><button onclick="tplSync();dlDoc()">用目前資料下載</button></div>
    </div>
    <div id="rulebox" class="hide" style="margin-top:14px;border:1px solid var(--line);padding:12px">
      <div class="mu" style="margin-bottom:6px">跟打卡系統同一套規則（要改請到打卡系統後台「出勤月結 → 其他規則」的員編規則）。新號從 600 起、各字首各自往下編，不會跟打卡系統、人易名冊、人事後台已用的號碼重複。</div>
      <div id="rtext" style="font-size:13px;line-height:1.8"></div>
    </div>
    <div class="acts">
      <button class="pri" onclick="save(false)">儲存</button>
      <button onclick="save(true)">儲存並上傳</button>
      <button onclick="cancelEdit()">取消</button>
      <select id="tplsel" title="文件範本"></select><button onclick="dlDoc()">下載文件</button>
      <button onclick="toggleTpl()">編輯文件範本</button>
      <a class="btn pri" href="https://cloud.nueip.com/account_management" target="_blank">NUEIP 建帳號 ↗</a>
      <button class="dan hide" id="delbtn" onclick="del()" style="margin-left:auto">刪除</button>
    </div>
  </div></section>
</main>
</div>
<div id="toast" class="hide"></div>
<div style="text-align:center;font-size:11px;opacity:.5;margin:28px 0 14px;padding:0 16px">© 所有權屬於洪英特勤保全股份有限公司（HYS）</div>
<script>
var FL=[['no','員編'],['name','姓名'],['idno','身分證'],['birth','生日'],['phone','電話'],['email','Email'],['addr','地址'],['start','到職日'],['site','案場'],['salary','薪資'],['ins','投保'],['bank','銀行'],['status','狀態'],['memo','備註']];
var EMPS=[],FILES=[],EDIT=null,FX=[],FXE=null;
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(t,ms){var e=$('toast');e.textContent=t;e.classList.remove('hide');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.add('hide')},ms||2500)}
function pass(){try{return localStorage.getItem('hrpass')||''}catch(e){return window._p||''}}
function setPass(v){try{localStorage.setItem('hrpass',v)}catch(e){window._p=v}}
async function api(path,opt){
  opt=opt||{};opt.headers=Object.assign({'x-pass':pass()},opt.headers||{});
  if(opt.body&&typeof opt.body!=='string'){opt.body=JSON.stringify(opt.body);opt.headers['content-type']='application/json'}
  var r=await fetch(path,opt);var d=await r.json().catch(function(){return {error:'伺服器回應錯誤'}});
  if(r.status===401){showLogin('密碼錯誤，請重新輸入');throw new Error('401')}
  if(!r.ok)throw new Error(d.error||('錯誤 '+r.status));
  return d;
}
function showLogin(msg){$('app').classList.add('hide');$('login').classList.remove('hide');$('lerr').textContent=msg||''}
async function chPass(){var n=prompt('新密碼（至少 8 個字）');if(!n)return;try{await api('/api/pass',{method:'POST',body:{new:n}});setPass(n);toast('密碼已更改')}catch(x){if(x.message!=='401')toast(x.message,5000)}}
async function doLogin(){setPass($('pw').value);try{await api('/api/ping');$('login').classList.add('hide');$('app').classList.remove('hide');load()}catch(e){if(e.message!=='401')$('lerr').textContent=e.message}}
$('pw').addEventListener('keydown',function(e){if(e.key==='Enter')doLogin()});
async function load(){try{FX=await api('/api/fields');loadTpls();EMPS=await api('/api/emps');EMPS.forEach(function(e){try{e.ex=JSON.parse(e.extra||'{}')}catch(x){e.ex={}}});FILES=await api('/api/files');render();renderFiles();route()}catch(e){if(e.message!=='401')toast(e.message,5000)}}
function mask(k,v){if(!$('mask').checked||!v)return v;
  if(k==='idno')return v.slice(0,3)+'****'+v.slice(-3);
  if(k==='phone')return v.slice(0,4)+'***'+v.slice(-3);
  if(k==='birth')return v.slice(0,4)+'-**-**';
  if(k==='bank'||k==='addr')return v.slice(0,6)+'…';
  if(k==='email')return v.replace(/^(..).*(@.*)$/,'$1***$2');return v}
var CLS={no:'nw',name:'nw',idno:'nw',birth:'nw',phone:'nw',start:'nw',salary:'nw',status:'nw',addr:'addr',ins:'wide',bank:'wide',site:'wide',memo:'memo'};
function sortE(L){return L.sort(function(a,b){return String(a.no||'￿').localeCompare(String(b.no||'￿'))||String(a.name).localeCompare(String(b.name))})}
function render(){
  var q=$('q').value.trim().toLowerCase(),st=$('st').value;
  var L=sortE(EMPS.filter(function(e){if(st&&e.status!==st)return false;if(!q)return true;return FL.some(function(f){return String(e[f[0]]||'').toLowerCase().indexOf(q)>=0})||FX.some(function(f){return String((e.ex||{})[f.k]||'').toLowerCase().indexOf(q)>=0})}));
  var LF=FX.filter(function(f){return f.list});
  $('thr').innerHTML=FL.map(function(f,i){return '<th>'+(i&&i<12?i+'. ':'')+esc(f[1])+'</th>'}).join('')+LF.map(function(f){return '<th>'+esc(f.label)+'</th>'}).join('')+'<th>檔案</th><th></th>';
  $('cnt').textContent='共 '+L.length+' 人';
  $('tb').innerHTML=L.map(function(e){
    return '<tr data-id="'+esc(e.id)+'">'+FL.map(function(f){var k=f[0],v=esc(mask(k,e[k]||''));
      if(k==='status'&&v)v='<span class="tag '+v+'">'+v+'</span>';
      if(k==='memo'&&v)v='<div class="mc">'+(/待確認|⚠️/.test(e.memo||'')?'<span class="warn">⚠️ </span>':'')+v+'</div>';
      return '<td data-l="'+f[1]+'"'+(CLS[k]?' class="'+CLS[k]+'"':'')+'>'+v+'</td>'}).join('')+LF.map(function(f){return '<td data-l="'+esc(f.label)+'" class="nw">'+esc((e.ex||{})[f.k]||'')+'</td>'}).join('')+'<td data-l="檔案" class="nw">'+(e.files?e.files+' 個':'')+'</td><td></td></tr>'}).join('');
  $('empty').classList.toggle('hide',L.length>0);
  empPick('uemp',$('uq').value,1);empPick('fflt',$('fq').value,1);
  var sites={};EMPS.forEach(function(e){if(e.site)sites[e.site]=1});
  $('sites').innerHTML=Object.keys(sites).sort().map(function(s){return '<option value="'+esc(s)+'">'}).join('');
}
$('tb').addEventListener('click',function(ev){var tr=ev.target.closest('tr');if(tr)openEmp(tr.getAttribute('data-id'))});
/* 檔案收件：輸入姓名或員編篩選下拉選單（陳軒朋 12/16）；只剩一位就直接選好。keep=1 是重新載入資料時保留原本選的人 */
function empPick(id,q,keep){var sel=$(id),cur=sel.value,first=id==='uemp'?'選擇員工':'全部員工';q=String(q||'').trim().toLowerCase();
  var L=sortE(EMPS.slice()).filter(function(e){return !q||String(e.name||'').toLowerCase().indexOf(q)>=0||String(e.no||'').toLowerCase().indexOf(q)>=0});
  sel.innerHTML='<option value="">'+(q?(L.length?'符合 '+L.length+' 位，請選':'找不到「'+esc(q)+'」'):first)+'</option>'+L.map(function(e){return '<option value="'+esc(e.id)+'">'+esc((e.no?e.no+' ':'')+e.name)+'</option>'}).join('');
  if(q&&L.length===1&&!keep)sel.value=L[0].id;else if(L.some(function(e){return e.id===cur}))sel.value=cur}
function kb(n){n=n||0;return n<1024?n+' B':n<1048576?(n/1024).toFixed(0)+' KB':(n/1048576).toFixed(1)+' MB'}
function renderFiles(){
  var nm={};EMPS.forEach(function(e){nm[e.id]=(e.no?e.no+' ':'')+e.name});
  var fl=$('fflt').value,L=FILES.filter(function(f){return !fl||f.emp===fl});
  $('ftb').innerHTML=L.map(function(f){return '<tr><td><a style="color:var(--ac)" target="_blank" href="/api/files/'+encodeURIComponent(f.id)+'?k='+encodeURIComponent(pass())+'">'+esc(f.name)+'</a></td><td>'+esc(nm[f.emp]||'')+'</td><td>'+esc(f.type)+'</td><td class="nw">'+kb(f.size)+'</td><td class="nw">'+esc(new Date(f.at).toLocaleString('zh-TW',{hour12:false}))+'</td><td><button class="dan" data-del="'+esc(f.id)+'">刪除</button></td></tr>'}).join('');
  $('fempty').classList.toggle('hide',L.length>0);
}
$('ftb').addEventListener('click',function(ev){var b=ev.target.closest('[data-del]');if(b)delFile(b.getAttribute('data-del'))});
function route(){var h=(location.hash||'#list').slice(1);if(['list','new','upload'].indexOf(h)<0)h='list';
  if(h==='new'&&!EDIT)fillForm({});
  ['list','new','upload'].forEach(function(v){$('v-'+v).classList.toggle('hide',v!==h);$('t-'+v).classList.toggle('on',v===h)})}
window.addEventListener('hashchange',function(){if(location.hash!=='#new')EDIT=null;route()});
function fillForm(e){
  $('ftitle').textContent=e.id?'編輯帳號：'+(e.name||''):'建立帳號';
  FL.forEach(function(f){var k=f[0],el=$('f-'+k),v=e[k]||(k==='status'?'在職':'');
    if(k==='birth'||k==='start')el.type=(!v||/^\d{4}-\d{2}-\d{2}$/.test(v))?'date':'text';
    el.value=v});
  $('delbtn').classList.toggle('hide',!e.id);
  renderFx(e.ex||{});
  $('f-nomode').value='';$('f-nomode').classList.toggle('hide',!!(e.id&&e.no));noMode();
  if(!e.id||!e.no)loadNoRules();
}
/* 員編一律自動出編：選職務類別（字首），儲存時才真正給號；已有員編的不能改 */
var NORULE={text:'',list:[],next:{}};
async function loadNoRules(){try{NORULE=await api('/api/norules');var cur=$('f-nomode').value;
  $('f-nomode').innerHTML='<option value="">選職務類別</option>'+NORULE.list.map(function(r){var k=r.kw.split('|').slice(0,3).join('、')+(r.kw.split('|').length>3?'…':'');
    return '<option value="'+esc(r.p)+'">'+esc(r.p)+'（'+esc(k)+'）</option>'}).join('');
  $('f-nomode').value=cur;noMode();
  $('rtext').innerHTML=NORULE.list.map(function(r){return '<b>'+esc(r.p)+'</b>：'+esc(r.kw.split('|').join('、'))+'　<span class="mu">下一號 '+esc(NORULE.next[r.p]||'')+'</span>'}).join('<br>')}catch(x){}}
function noMode(){var p=$('f-nomode').value,el=$('f-no');el.disabled=true;
  if(EDIT&&EDIT.no){el.placeholder='';return}
  el.value='';el.placeholder=p?'預計 '+(NORULE.next[p]||p+'…')+'（儲存時給號）':'先選職務類別'}
function toggleRules(){$('rulebox').classList.toggle('hide');if(!NORULE.text)loadNoRules()}
/* 自訂欄位：表單顯示與欄位管理 */
var FXT={text:'文字',long:'長文字',date:'日期',select:'選單',check:'勾選'};
function renderFx(ex){$('fx').innerHTML=FX.map(function(f){var v=ex[f.k]||'',id='x-'+f.k,lb='<label>'+esc(f.label)+'</label>',w=f.type==='long'?' class="full"':'';
  if(f.type==='date')return '<div>'+lb+'<input id="'+id+'" type="date" value="'+esc(v)+'"></div>';
  if(f.type==='check')return '<div>'+lb+'<label style="color:var(--tx)"><input type="checkbox" id="'+id+'"'+(v?' checked':'')+'> 是</label></div>';
  if(f.type==='select'){var o=String(f.opts||'').split(/[、,，\n]/).map(function(s){return s.trim()}).filter(Boolean);if(v&&o.indexOf(v)<0)o.push(v);
    return '<div>'+lb+'<select id="'+id+'"><option value=""></option>'+o.map(function(s){return '<option'+(s===v?' selected':'')+'>'+esc(s)+'</option>'}).join('')+'</select></div>'}
  return '<div'+w+'>'+lb+'<input id="'+id+'" value="'+esc(v)+'"></div>'}).join('');
  $('fx').classList.toggle('hide',!FX.length);if(!FX.length)toggleFxm(true)}
function toggleFxm(force){var b=$('fxm');if(force)b.classList.remove('hide');else b.classList.toggle('hide');if(!b.classList.contains('hide')){FXE=JSON.parse(JSON.stringify(FX));if(!FXE.length)fxBlank();fxRows()}}
/* 預設留一列空白（陳軒朋 12/09）：還沒有自訂欄位時，欄位管理直接打開、留一列空白給你填名稱 */
function fxBlank(){FXE.push({k:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),label:'',type:'text',opts:'',list:false})}
function fxRows(){$('fxrows').innerHTML=FXE.length?FXE.map(function(f,i){
  return '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap"><input data-i="'+i+'" data-p="label" value="'+esc(f.label)+'" placeholder="欄位名稱" style="flex:1;min-width:140px">'+
    '<select data-i="'+i+'" data-p="type">'+Object.keys(FXT).map(function(t){return '<option value="'+t+'"'+(t===f.type?' selected':'')+'>'+FXT[t]+'</option>'}).join('')+'</select>'+
    (f.type==='select'?'<input data-i="'+i+'" data-p="opts" value="'+esc(f.opts||'')+'" placeholder="選項，用、分隔" style="flex:1;min-width:140px">':'')+
    '<label class="mu"><input type="checkbox" data-i="'+i+'" data-p="list"'+(f.list?' checked':'')+'> 列表</label>'+
    '<button onclick="fxMove('+i+',-1)">↑</button><button onclick="fxMove('+i+',1)">↓</button><button class="dan" onclick="fxDel('+i+')">刪除</button></div>'}).join(''):'<div class="mu">還沒有自訂欄位，按「＋ 新增欄位」。</div>'}
$('fxrows').addEventListener('input',fxSync);$('fxrows').addEventListener('change',function(ev){fxSync(ev);if(ev.target.getAttribute('data-p')==='type')fxRows()});
function fxSync(ev){var t=ev.target,i=t.getAttribute('data-i'),p=t.getAttribute('data-p');if(i==null)return;FXE[+i][p]=p==='list'?t.checked:t.value}
function fxAdd(){fxBlank();fxRows();var ins=$('fxrows').querySelectorAll('input[data-p=label]');if(ins.length)ins[ins.length-1].focus()}
function fxMove(i,d){var j=i+d;if(j<0||j>=FXE.length)return;var t=FXE[i];FXE[i]=FXE[j];FXE[j]=t;fxRows()}
function fxDel(i){if(!confirm('刪除欄位「'+(FXE[i].label||'未命名')+'」？已填的資料會保留，只是不顯示。'))return;FXE.splice(i,1);fxRows()}
async function fxSave(){FXE=FXE.filter(function(f){return String(f.label).trim()});
  try{FX=await api('/api/fields',{method:'POST',body:FXE});toast('欄位已儲存');var cur={};FX.forEach(function(f){var el=$('x-'+f.k);if(el)cur[f.k]=f.type==='check'?(el.checked?'是':''):el.value});
    renderFx(Object.assign({},(EDIT&&EDIT.ex)||{},cur));render();$('fxm').classList.add('hide')}catch(x){toast(x.message,4000)}}
/* 文件範本下載（陳軒朋 12/09）：預設兩份──84-1 約定書（勞動局 (民)勞勞資13-(民)附件一）、保全業法第十條同意書（查詢刑案紀錄）；
   可自己新增、修改，存 hr_auth k='tpls'。下載成 Word 檔，{欄位名稱} 帶入表單資料（內建＋自訂欄位），沒填留空白線。 */
var TPL_DEF=[{id:'t841',name:'84-1 約定書',text:"# 約定書\n立約定書人洪英特勤保全股份有限公司（以下稱甲方）與勞工{姓名}（以下稱乙方）經雙方同意就勞動基準法第84條之1規定事項排除同法第30條、第32條、第36條、第37條、第49條限制；約定下列條款以資共同遵循。\n一、職稱：保全人員\n　　行政院勞工委員會（現改制勞動部）87年7月27日勞動2字第032743號公告保全業：\n　　□保全人員　□電腦管制中心監控人員　□保全業經理級以上人員。\n二、工作項目：\n　　駐衛保全及其相關處所防盜、防火、防災等之安全防護。\n三、工作權責及工作性質：\n　　1. 應接受甲方之指揮監督與調度。\n　　2. 應遵守工作規則所定之規定。\n　　3. 應確實履行甲方所賦予之前述工作項目。\n四、工作時間：\n　　1. 乙方每日正常工時為{正常工時}小時（註：每日不得超過10小時），連同延長工時，1日不得超過12小時。\n　　2. 乙方繼續工作4小時，至少應有30分鐘休息，但實行輪班制或其工作有連續性或緊急性者，則另行調配休息時間。休息時間1小時由勞資雙方明定於勞動契約書中，不予計算工時。\n　　3. 每月正常工時不得超過240小時。\n　　4. 全月總工時（包含正常工時、延長工時、勞動基準法第37條國定假日、第38條特別休假出勤之時數）不得超過288小時。\n　　5. 乙方為配合甲方公務需要，同意於正常工時外延長工作時間。\n五、例假及休假：\n　　1. 乙方每7日中至少應有1日之休息，作為例假。經由彈性約定，得於2週內安排乙方2日之休息，作為例假（非因勞動基準法第40條所列天災、事變或突發事件等法定原因，縱經勞工同意，亦不得使其在該例假日工作），雇主不得使勞工連續工作超過12日；乙方同意甲方以排班方式將例假日及國定假日排訂於輪值表中。\n　　2. 乙方為配合甲方公務需要，在不影響個人健康及福祉之前提下，同意於輪值表排定之例假日以外之國定假日出勤。\n　　3. 乙方於輪值表排定之國定假日（含內政部所定應放假之紀念日、節日、勞動節及其他中央主管機關指定應放假之日）出勤者，工資加倍發給，惟不宜國定假日全部改採工作加發工資。\n六、女性夜間工作：\n　　乙方為配合甲方需要，願意於夜間午後10時至翌晨6時工作（妊娠及哺乳期間除外）。甲方應提供必要之安全衛生設施，如無大眾運輸工具可資運用時，應提供交通工具或安排女工宿舍。\n七、本案報核人員業經確認，無醫師建議須調整或縮短工作時間及更換工作內容，且無領取勞工保險職業病腦心血管疾病給付等情況。\n八、本約定書一式3份，由甲、乙雙方各收執1份，並送新北市政府核備。\n九、本約定書自新北市政府核備日起生效，但乙方經甲方改派其他工作項目後，本約定書自動失效。\n\n立約定書人\n　　甲　方：洪英特勤保全股份有限公司（蓋事業單位全銜章）\n　　代表人：鍾鼎昌（姓名蓋章）\n　　地　址：新北市汐止區新台五路1段75號18樓\n\n　　乙　方：{姓名}（簽名蓋章）\n　　地　址：{地址}\n　　身分證統一編號（外籍護照號碼）：{身分證}\n\n中華民國　　{年}　　年　　{月}　　月　　{日}　　日"},{id:'t10',name:'保全業法第十條同意書（查詢刑案紀錄）',text:"# 同　意　書\n本人{姓名}擬受僱洪英特勤保全股份有限公司之保全人員，依保全業法第十條規定：「保全業應置保全人員，執行保全業務，並於僱用前檢附名冊，送請當地主管機關審查合格後僱用之。必要時，得先行僱用之；但應立即報請當地主管機關查核。」須送請當地主管機關審查合格後方得僱用，茲同意警察機關查詢本人所有刑案紀錄資料，並願負一切法律責任。恐口說無憑，特立此同意書。\n## 同意人\n|姓名|出生年月日|身分證字號|聯絡電話|簽章|立書日期|\n|{姓名}|{生日民國}|{身分證}|{電話}| |{立書日期}|\n* ＊本表不敷使用者，請自行加印使用。　　＊同意人必須親自簽名或蓋章。\n# 證件影本黏貼處\n[框:身分證正面][框:身分證反面]\n[框:第二證件正面][框:第二證件反面]"}];
var TPLS=JSON.parse(JSON.stringify(TPL_DEF)),TPLE=null,TPLI=0;
function roc(d){var m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?(+m[1]-1911)+'/'+(+m[2])+'/'+(+m[3]):''}
function tplVals(){var g=function(k){var el=$('f-'+k);return el?el.value.trim():''};
  var v={'姓名':g('name'),'員編':$('f-no').value.trim(),'身分證':g('idno'),'地址':g('addr'),'電話':g('phone'),'案場':g('site'),'到職日':g('start'),'到職日民國':roc(g('start')),'生日':g('birth'),'生日民國':roc(g('birth')),'Email':g('email')};
  FX.forEach(function(f){var el=$('x-'+f.k);v[f.label]=el?(f.type==='check'?(el.checked?'是':''):el.value.trim()):''});return v}
function renderDoc(t,V){
  var fill=function(line){return esc(line).replace(/\{([^{}]{1,40})\}/g,function(m,k){var x=V[k];return x?'<u>&nbsp;'+esc(x)+'&nbsp;</u>':'<span style="display:inline-block;min-width:'+(/^[年月日]$/.test(k)?2:6)+'em;border-bottom:1px solid #000">&nbsp;</span>'})};
  var cell=function(c){return fill(c).replace(/<u>&nbsp;(.*?)&nbsp;<\/u>/g,'$1').replace(/<span style="display:inline-block[^>]*>&nbsp;<\/span>/g,'&nbsp;')};
  var out=[],rows=[];
  var flush=function(){if(!rows.length)return;out.push('<table class="t">'+rows.map(function(r,i){return '<tr>'+r.map(function(c){return '<td style="'+(i?'height:1.4cm':'font-weight:bold;text-align:center')+'">'+cell(c)+'</td>'}).join('')+'</tr>'}).join('')+'</table>');rows=[]};
  t.split('\n').forEach(function(l){
    if(/^\|.*\|\s*$/.test(l)){rows.push(l.trim().slice(1,-1).split('|'));return}flush();
    if(/^#\s/.test(l))return out.push('<h1>'+fill(l.replace(/^#\s+/,''))+'</h1>');
    if(/^##\s/.test(l))return out.push('<p><b>'+fill(l.replace(/^##\s+/,''))+'</b></p>');
    if(/^\*\s/.test(l))return out.push('<p style="font-size:10pt">'+fill(l.replace(/^\*\s+/,''))+'</p>');
    var bx=l.match(/\[框:[^\]]*\]/g);if(bx&&l.replace(/\[框:[^\]]*\]/g,'').trim()==='')return out.push('<table class="b"><tr>'+bx.map(function(b){return '<td>'+esc(b.slice(3,-1))+'</td>'}).join('')+'</tr></table>');
    out.push(l.trim()?'<p>'+fill(l)+'</p>':'<p>&nbsp;</p>')});flush();
  return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>文件</title>'+
  '<style>@page{size:A4;margin:2cm 2.2cm}body{font-family:"標楷體","DFKai-SB","Microsoft JhengHei",serif;font-size:12pt;line-height:1.8}h1{text-align:center;font-size:16pt;margin:10pt 0}p{margin:2pt 0}table.t{border-collapse:collapse;width:100%;margin:4pt 0}table.t td{border:1px solid #000;padding:4pt;vertical-align:middle;text-align:center}table.b{border-collapse:separate;border-spacing:10pt;width:100%}table.b td{border:1px dashed #000;height:5.2cm;width:50%;text-align:center;vertical-align:middle;color:#555}</style></head><body>'+out.join('')+'</body></html>'}
function tplOpts(){var h=TPLS.map(function(t,i){return '<option value="'+i+'">'+esc(t.name)+'</option>'}).join('');var a=$('tplsel'),cur=a.value;a.innerHTML=h;if(cur&&TPLS[+cur])a.value=cur}
async function loadTpls(){try{var r=await api('/api/tpls');if(r.list&&r.list.length)TPLS=r.list;else TPLS=JSON.parse(JSON.stringify(TPL_DEF))}catch(x){}tplOpts()}
function dlDoc(){var t=TPLS[+$('tplsel').value||0];if(!t)return toast('沒有文件範本');var V=tplVals();
  dl(t.name.replace(/[\\/:*?"<>|（）()]/g,'')+'_'+(V['姓名']||'空白')+(V['員編']?'_'+V['員編']:'')+'.doc','﻿'+renderDoc(t.text,V),'application/msword')}
function toggleTpl(){var b=$('tplbox');b.classList.toggle('hide');if(b.classList.contains('hide'))return;TPLE=JSON.parse(JSON.stringify(TPLS));TPLI=+$('tplsel').value||0;tplShow();
  $('tplkeys').textContent='可用欄位：{姓名} {員編} {身分證} {地址} {電話} {案場} {到職日} {到職日民國} {生日} {生日民國} {正常工時} {立書日期} {年} {月} {日}'+FX.map(function(f){return ' {'+f.label+'}'}).join('')+'（沒有對應資料的留空白線）'}
function tplShow(){$('tplsel2').innerHTML=TPLE.map(function(t,i){return '<option value="'+i+'">'+esc(t.name||'未命名')+'</option>'}).join('');$('tplsel2').value=TPLI;var t=TPLE[TPLI]||{name:'',text:''};$('tplname').value=t.name;$('tpltext').value=t.text}
function tplSync(){if(!TPLE)return;var t=TPLE[TPLI];if(t){t.name=$('tplname').value.trim();t.text=$('tpltext').value}}
function tplPick(){tplSync();TPLI=+$('tplsel2').value;tplShow()}
function tplNew(){tplSync();TPLE.push({id:'u'+Date.now().toString(36),name:'新範本',text:'# 標題\n本人{姓名}……'});TPLI=TPLE.length-1;tplShow();$('tplname').focus()}
function tplDel(){if(!TPLE.length||!confirm('刪除範本「'+(TPLE[TPLI].name||'')+'」？'))return;TPLE.splice(TPLI,1);TPLI=0;if(!TPLE.length)TPLE.push({id:'u'+Date.now().toString(36),name:'新範本',text:''});tplShow()}
function tplReset(){var t=TPLE[TPLI],d=TPL_DEF.find(function(x){return x.id===(t&&t.id)});if(!d){if(!confirm('這是你自己新增的範本，沒有預設內容。要把兩份預設範本加回來嗎？'))return;TPL_DEF.forEach(function(x){if(!TPLE.some(function(y){return y.id===x.id}))TPLE.push(JSON.parse(JSON.stringify(x)))});tplShow();return}
  $('tplname').value=d.name;$('tpltext').value=d.text}
async function saveTpl(){tplSync();if(TPLE.some(function(t){return !t.name}))return toast('範本名稱不能空白');
  try{var r=await api('/api/tpls',{method:'POST',body:TPLE});TPLS=r.list&&r.list.length?r.list:JSON.parse(JSON.stringify(TPL_DEF));tplOpts();$('tplsel').value=Math.min(TPLI,TPLS.length-1);toast('範本已儲存');$('tplbox').classList.add('hide')}catch(x){toast(x.message,4000)}}
function newEmp(){EDIT=null;fillForm({});location.hash='#new';route()}
function openEmp(id){EDIT=EMPS.find(function(e){return e.id===id});fillForm(EDIT);location.hash='#new';route()}
function cancelEdit(){EDIT=null;location.hash='#list'}
function idOk(s){var m='ABCDEFGHJKLMNPQRSTUVXYWZIO';s=String(s).toUpperCase();if(!/^[A-Z][12]\d{8}$/.test(s))return false;var n=m.indexOf(s[0])+10;var t=Math.floor(n/10)+(n%10)*9;var w=[8,7,6,5,4,3,2,1,1];for(var i=0;i<9;i++)t+=(+s[i+1])*w[i];return t%10===0}
async function save(thenUpload){var e={};FL.forEach(function(f){e[f[0]]=$('f-'+f[0]).value.trim()});if(EDIT)e.id=EDIT.id;
  var ex=Object.assign({},(EDIT&&EDIT.ex)||{});FX.forEach(function(f){var el=$('x-'+f.k);if(el)ex[f.k]=f.type==='check'?(el.checked?'是':''):el.value.trim()});e.extra=ex;
  if(!e.name)return toast('請填姓名');
  var ap=(EDIT&&EDIT.no)?'':$('f-nomode').value;if(ap)e.autoNo=ap;
  if(!(EDIT&&EDIT.no)&&!ap)return toast('請先選職務類別，系統自動出編');
  if(e.idno&&!idOk(e.idno)&&!confirm('身分證檢查碼不通過，仍要儲存嗎？'))return;
  try{var r=await api('/api/emps',{method:'POST',body:e});toast(ap&&r.no?'已儲存，員編 '+r.no:'已儲存',ap?5000:2500);EDIT=null;await load();
    if(thenUpload){location.hash='#upload';$('uemp').value=r.id}else location.hash='#list'}catch(x){toast(x.message,4000)}}
async function del(){if(!EDIT||!confirm('確定刪除「'+EDIT.name+'」？這個人的檔案也會一起刪除，無法復原。'))return;
  try{await api('/api/emps/'+encodeURIComponent(EDIT.id),{method:'DELETE'});toast('已刪除');EDIT=null;location.hash='#list';load()}catch(x){toast(x.message)}}
async function delFile(id){if(!confirm('確定刪除這個檔案？無法復原。'))return;try{await api('/api/files/'+encodeURIComponent(id),{method:'DELETE'});load()}catch(x){toast(x.message)}}
function parseCSV(t){var rows=[],r=[],c='',q=false;t=t.replace(/^﻿/,'');
  for(var i=0;i<t.length;i++){var ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
    else if(ch==='"')q=true;else if(ch===','){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);rows.push(r);r=[];c=''}else c+=ch}
  if(c||r.length){r.push(c);rows.push(r)}
  rows=rows.filter(function(x){return x.join('').trim()});
  var order=['no','name','idno','birth','phone','email','addr','start','site','salary','ins','bank','status'];
  var map={};FL.forEach(function(f){map[f[1]]=f[0];map[f[0]]=f[0]});FX.forEach(function(f){map[f.label]='x:'+f.k});
  var h=rows[0]||[],hasH=h.some(function(k){return map[String(k).replace(/^\d+\.\s*/,'').trim()]});
  var keys=hasH?h.map(function(k){return map[String(k).replace(/^\d+\.\s*/,'').trim()]}):order;
  if(hasH)rows.shift();
  return rows.map(function(x){var o={extra:{}};keys.forEach(function(k,i){if(!k)return;if(k.indexOf('x:')===0)o.extra[k.slice(2)]=x[i];else o[k]=x[i]});return o})}
async function importText(t){t=(t||'').trim();if(!t)return toast('沒有內容');var body;
  try{body=t[0]==='{'||t[0]==='['?JSON.parse(t):{emps:parseCSV(t)}}catch(e){return toast('格式看不懂：'+e.message,5000)}
  try{toast('匯入中…',30000);var r=await api('/api/import',{method:'POST',body:body});
    if(r.fill){var L2={idno:'身分證',birth:'生日',start:'到職日',name:'姓名',phone:'手機',addr:'地址'};toast('依員編補資料完成：檔案 '+r.rows+' 人｜補上空白 '+r.filled+' 人（'+r.cells+' 欄）｜沒有要補的 '+r.same+' 人｜人事後台找不到員編 '+r.miss.length+' 人｜不一致 '+r.conflicts.length+' 項（原有的保留，已下載對照表）',20000);
      var q2=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'};var csv2='\ufeff'+['姓名','欄位','原有資料（保留）','匯入的資料'].map(q2).join(',')+'\n'+r.conflicts.map(function(c){return [c.name,L2[c.field]||c.field,c.db,c.in].map(q2).join(',')}).join('\n')+(r.miss.length?'\n\n'+q2('人事後台找不到這些員編（沒有新增）')+'\n'+r.miss.map(q2).join('\n'):'');
      if(r.conflicts.length||r.miss.length){var a2=document.createElement('a');a2.href=URL.createObjectURL(new Blob([csv2],{type:'text/csv'}));a2.download='依員編補資料_對照_'+r.src+'.csv';a2.click()}
      load();return}
    if(r.roster){var L={idno:'身分證',birth:'生日',start:'到職日',name:'姓名',leave:'在離職'};toast('名冊匯入完成：留底 '+r.archived+' 筆（'+r.people+' 人）｜新增 '+r.added+'（其中在職 '+(r.active||0)+'）｜補空白 '+r.filled+'｜原本就有 '+r.same+'｜不一致 '+r.conflicts.length+' 項（兩份並列，已下載對照表）',15000);
      if(r.conflicts.length){var q=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'};var csv='\ufeff'+['姓名','欄位','原有資料（保留）','名冊的資料'].map(q).join(',')+'\n'+r.conflicts.map(function(c){return [c.name,L[c.field]||c.field,c.db,c.in].map(q).join(',')}).join('\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='名冊比對_不一致_'+r.src+'.csv';a.click()}
      load();return}
    toast('匯入完成：新增 '+r.added+'、更新 '+r.updated+(r.files?'、檔案 '+r.files:''),5000);load()}catch(x){toast(x.message,5000)}}
function readText(f){var rd=new FileReader();rd.onload=function(){importText(rd.result)};rd.readAsText(f,'utf-8')}
function importFile(inp){var f=inp.files[0];if(f)readText(f);inp.value=''}
function dropOn(el,fn){['dragenter','dragover'].forEach(function(t){el.addEventListener(t,function(e){e.preventDefault();el.classList.add('over')})});
  ['dragleave','drop'].forEach(function(t){el.addEventListener(t,function(e){e.preventDefault();el.classList.remove('over')})});
  el.addEventListener('drop',function(e){if(e.dataTransfer.files.length)fn(e.dataTransfer.files)})}
dropOn($('jdrop'),function(fs){readText(fs[0])});
dropOn($('dz'),function(fs){upload(fs)});
function dl(name,text,type){var b=new Blob([text],{type:type});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000)}
function today(){var d=new Date();return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')}
async function exportFull(){try{toast('匯出中…',20000);var d=await api('/api/export?files=1');dl('人事後台備份_'+today()+'.json',JSON.stringify(d,null,1),'application/json');toast('已匯出')}catch(x){toast(x.message)}}
function exportCSV(){var cols=FL.filter(function(f){return f[0]!=='memo'});
  var q=function(v){v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  var t='﻿'+cols.map(function(f){return f[1]}).concat(FX.map(function(f){return f.label})).join(',')+'\n'+sortE(EMPS.slice()).map(function(e){return cols.map(function(f){return q(e[f[0]])}).concat(FX.map(function(f){return q((e.ex||{})[f.k])})).join(',')}).join('\n');
  dl('人事資料_'+today()+'.csv',t,'text/csv')}
function readB64(file){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(',')[1]||'')};r.onerror=no;r.readAsDataURL(file)})}
async function upload(fs){if(!fs||!fs.length)return;var emp=$('uemp').value;if(!emp)return toast('請先選擇員工');
  var n=0;for(var i=0;i<fs.length;i++){var f=fs[i];$('ustat').textContent='上傳中 '+(i+1)+'/'+fs.length+'…';
    try{var data=await readB64(f);await api('/api/files',{method:'POST',body:{emp:emp,type:$('utype').value,name:f.name,size:f.size,mime:f.type||'application/octet-stream',data:data}});n++}
    catch(x){toast(f.name+' 失敗：'+x.message,5000)}}
  $('ustat').textContent='已上傳 '+n+' 個';load()}
if(location.hostname.indexOf('database-demo')===0){var dm=document.createElement('div');dm.textContent='示範版｜資料皆為虛構，僅供瀏覽｜示範密碼：demo2026';dm.style.cssText='background:#f59e0b;color:#111;text-align:center;font-size:13px;padding:6px;font-weight:700';document.body.insertBefore(dm,document.body.firstChild);}
if(pass()){$('app').classList.remove('hide');load()}else showLogin();
</script></body></html>`;
