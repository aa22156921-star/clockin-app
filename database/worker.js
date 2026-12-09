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
  ready = true;
}

/* 員編規則（陳軒朋 12/09「建立帳號可選自動出編」）：跟打卡系統同一套字首規則、同一個號碼計數 no_seq（打卡系統綁成 NOS），兩邊不會撞號。
   規則存在 hr_auth（k='no_rules'），頁面上「編號規則」可改；一行一條「字首=職稱關鍵字（| 分隔）」。新號從 600 起、各字首各自往下編。 */
const NO_RULES_DEF = 'ccx=秘書|財秘|行秘\ncct=總幹事|社區經理\nw=機動\nt=夜班|安管\nq=總公司|內勤|協理|幹部|經理|副理|襄理|行政|督導|會計|人資|助理|專員|主任|處長|副總|課長|組長|主管\nx=日班|保全|管理員|特勤|警衛|門禁';
function parseRules(t) {
  return String(t || '').split(/\n+/).map((l) => l.split('=')).filter((a) => a.length === 2 && /^[a-z]{1,4}$/i.test(a[0].trim()) && a[1].trim()).map((a) => ({ p: a[0].trim().toLowerCase(), kw: a[1].trim() }));
}
async function noRules(db) {
  const r = await db.prepare("SELECT v FROM hr_auth WHERE k = 'no_rules'").first();
  const t = r && r.v ? r.v : NO_RULES_DEF;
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
  const cols = ['id', ...F, 'updated_at'];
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
      hit.updated_at = now(); stmts.push(put(db, hit)); updated++;
      if (e0._id) idMap[e0._id] = hit.id;
    } else {
      const r = { id: e0._id || rid(), ...e, status: e.status || '在職', updated_at: now() };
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
        const R = await noRules(db); const next = {};
        for (const r of R.list) next[r.p] = r.p + (await nextNo(env, r.p));
        return j({ text: R.text, def: NO_RULES_DEF, list: R.list, next });
      }
      if (p === '/api/norules' && m === 'POST') {
        const b = await req.json(); const t = String(b.text || '').trim();
        const L = parseRules(t);
        if (!L.length) return j({ error: '規則格式不對：一行一條，例如 q=總公司|內勤' }, 400);
        for (const r of L) { try { new RegExp(r.kw); } catch (x) { return j({ error: '關鍵字格式不對：' + r.p }, 400); } }
        await db.prepare("INSERT OR REPLACE INTO hr_auth (k, v) VALUES ('no_rules', ?)").bind(L.map((r) => r.p + '=' + r.kw).join('\n')).run();
        return j({ ok: true });
      }
      if (p === '/api/emps' && m === 'POST') {
        const b = await req.json();
        const e = clean(b);
        if (!e.name) return j({ error: '姓名必填' }, 400);
        /* 自動出編：照字首取下一號（no_seq 與已用號碼取最大＋1），寫回 no_seq */
        const ap = String(b.autoNo || '').trim().toLowerCase();
        if (!e.no && ap) {
          if (!(await noRules(db)).list.some((r) => r.p === ap)) return j({ error: '沒有這個字首的編號規則：' + ap }, 400);
          const n = await nextNo(env, ap);
          e.no = ap + n;
          await bumpSeq(db, ap, n, '人事後台自動出編');
        }
        if (e.no) {
          const d = await db.prepare('SELECT name FROM emps WHERE lower(no)=lower(?) AND id<>?').bind(e.no, b.id || '').first();
          if (d) return j({ error: '員編 ' + e.no + ' 已經是 ' + d.name + ' 在用' }, 409);
          /* 打卡系統、人易名冊已有這個號碼、但姓名不同 → 擋下（同一個人照收） */
          if (!ap) {
            const nm = e.name.replace(/\(.*\)$/, '').trim(), lo = e.no.toLowerCase();
            const hit = (await usedNos(env, lo)).find((u) => u.src !== '人事後台' && u.n === lo && u.name && u.name !== nm);
            if (hit) return j({ error: '員編 ' + e.no + ' 在' + hit.src + '已經是 ' + hit.name + ' 在用，請換一個或選自動出編' }, 409);
          }
          const mm2 = e.no.toLowerCase().match(/^([a-z]+)(\d+)$/);
          if (mm2 && +mm2[2] >= 600 && +mm2[2] < 5000) await bumpSeq(db, mm2[1], +mm2[2], '人事後台手動員編');
        }
        if (e.idno) {
          const d = await db.prepare('SELECT id,name FROM emps WHERE idno=? AND id<>?').bind(e.idno, b.id || '').first();
          if (d) return j({ error: '身分證已存在：' + d.name }, 409);
        }
        const r = { id: b.id || rid(), ...e, status: e.status || '在職', updated_at: now() };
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
      if (p === '/api/import' && m === 'POST') return j(await importAll(db, await req.json()));

      if (p === '/api/export' && m === 'GET') {
        const emps = (await db.prepare('SELECT * FROM emps ORDER BY no, name').all()).results.map(x => { const o = { _id: x.id }; F.forEach(k => o[k] = x[k] || ''); return o; });
        const files = (await db.prepare('SELECT * FROM files ORDER BY at').all()).results;
        if (url.searchParams.get('files') === '1') for (const f of files) f.data = await fileData(db, f.id);
        files.forEach(f => delete f.chunks);
        return j({ version: 2, exported: now(), emps, files });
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
        <thead><tr><th>員編</th><th>1. 姓名</th><th>2. 身分證</th><th>3. 生日</th><th>4. 電話</th><th>5. Email</th><th>6. 地址</th><th>7. 到職日</th><th>8. 案場</th><th>9. 薪資</th><th>10. 投保</th><th>11. 銀行</th><th>狀態</th><th>備註</th><th>檔案</th><th></th></tr></thead>
        <tbody id="tb"></tbody></table></div>
      <div id="empty" class="empty hide">無資料</div>
    </div>
  </section>

  <section id="v-upload" class="hide">
    <div class="card">
      <h2>檔案收件</h2>
      <div class="up">
        <label for="uemp">員工</label><select id="uemp"></select>
        <label for="utype">文件類型</label><select id="utype"><option>人事資料</option><option>身分證影本</option><option>存摺影本</option><option>加保</option><option>合約</option><option>同意書</option><option>離職</option><option>其他</option></select>
        <span class="mu" id="ustat"></span>
      </div>
      <div class="dz" id="dz" onclick="$('ufile').click()">拖放檔案</div>
      <input type="file" id="ufile" multiple class="hide" onchange="upload(this.files);this.value=''">
    </div>
    <div class="card">
      <div class="bar"><h2>已收檔案</h2><div class="r"><select id="fflt" onchange="renderFiles()"></select></div></div>
      <div class="tw"><table><thead><tr><th>檔名</th><th>員工</th><th>類型</th><th>大小</th><th>收件時間</th><th></th></tr></thead><tbody id="ftb"></tbody></table></div>
      <div id="fempty" class="empty hide">無檔案</div>
    </div>
  </section>

  <section id="v-new" class="hide"><div class="card">
    <h2 id="ftitle">建立帳號</h2>
    <div class="form">
      <div class="s2"><label>員編 <span class="req">*</span> <a href="javascript:void 0" onclick="toggleRules()" style="color:var(--ac);font-weight:400;margin-left:6px">編號規則</a></label>
        <div style="display:flex;gap:8px"><select id="f-nomode" onchange="noMode()" style="width:auto;flex:none;max-width:60%"><option value="">手動輸入</option></select><input id="f-no" style="flex:1;min-width:0"></div></div>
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
    <div id="rulebox" class="hide" style="margin-top:14px;border:1px solid var(--line);padding:12px">
      <div class="mu" style="margin-bottom:6px">編號規則：一行一條「字首=職稱關鍵字」，關鍵字用 | 分隔。新號從 600 起、各字首各自往下編；跟打卡系統共用號碼計數，不會撞號。</div>
      <textarea id="rtext" rows="7" style="width:100%;font-family:monospace"></textarea>
      <div class="acts" style="margin-top:8px"><button class="pri" onclick="saveRules()">儲存規則</button><button onclick="$('rtext').value=NORULE.def">還原預設</button><span class="mu" id="rnext"></span></div>
    </div>
    <div class="acts">
      <button class="pri" onclick="save(false)">儲存</button>
      <button onclick="save(true)">儲存並上傳</button>
      <button onclick="cancelEdit()">取消</button>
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
var EMPS=[],FILES=[],EDIT=null;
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
async function load(){try{EMPS=await api('/api/emps');FILES=await api('/api/files');render();renderFiles();route()}catch(e){if(e.message!=='401')toast(e.message,5000)}}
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
  var L=sortE(EMPS.filter(function(e){if(st&&e.status!==st)return false;if(!q)return true;return FL.some(function(f){return String(e[f[0]]||'').toLowerCase().indexOf(q)>=0})}));
  $('cnt').textContent='共 '+L.length+' 人';
  $('tb').innerHTML=L.map(function(e){
    return '<tr data-id="'+esc(e.id)+'">'+FL.map(function(f){var k=f[0],v=esc(mask(k,e[k]||''));
      if(k==='status'&&v)v='<span class="tag '+v+'">'+v+'</span>';
      if(k==='memo'&&v)v='<div class="mc">'+(/待確認|⚠️/.test(e.memo||'')?'<span class="warn">⚠️ </span>':'')+v+'</div>';
      return '<td data-l="'+f[1]+'"'+(CLS[k]?' class="'+CLS[k]+'"':'')+'>'+v+'</td>'}).join('')+'<td data-l="檔案" class="nw">'+(e.files?e.files+' 個':'')+'</td><td></td></tr>'}).join('');
  $('empty').classList.toggle('hide',L.length>0);
  var opts=sortE(EMPS.slice()).map(function(e){return '<option value="'+esc(e.id)+'">'+esc((e.no?e.no+' ':'')+e.name)+'</option>'}).join('');
  var cu=$('uemp').value,cf=$('fflt').value;
  $('uemp').innerHTML='<option value="">選擇員工</option>'+opts;$('uemp').value=cu;
  $('fflt').innerHTML='<option value="">全部員工</option>'+opts;$('fflt').value=cf;
  var sites={};EMPS.forEach(function(e){if(e.site)sites[e.site]=1});
  $('sites').innerHTML=Object.keys(sites).sort().map(function(s){return '<option value="'+esc(s)+'">'}).join('');
}
$('tb').addEventListener('click',function(ev){var tr=ev.target.closest('tr');if(tr)openEmp(tr.getAttribute('data-id'))});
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
  $('f-nomode').value='';$('f-nomode').disabled=!!(e.id&&e.no);noMode();
  if(!e.id||!e.no)loadNoRules();
}
/* 員編：可選手動輸入或自動出編（照字首取下一號，儲存時才真正給號） */
var NORULE={text:'',def:'',list:[],next:{}};
async function loadNoRules(){try{NORULE=await api('/api/norules');var cur=$('f-nomode').value;
  $('f-nomode').innerHTML='<option value="">手動輸入</option>'+NORULE.list.map(function(r){var k=r.kw.split('|').slice(0,3).join('、')+(r.kw.split('|').length>3?'…':'');
    return '<option value="'+esc(r.p)+'">自動出編 '+esc(r.p)+'（'+esc(k)+'）</option>'}).join('');
  $('f-nomode').value=cur;noMode();$('rtext').value=NORULE.text;
  $('rnext').textContent='下一號：'+Object.keys(NORULE.next).map(function(p){return NORULE.next[p]}).join('、')}catch(x){}}
function noMode(){var p=$('f-nomode').value,el=$('f-no');
  if(p){el.value='';el.disabled=true;el.placeholder='預計 '+(NORULE.next[p]||p+'…')+'（儲存時給號）'}
  else{el.disabled=false;el.placeholder=''}}
function toggleRules(){$('rulebox').classList.toggle('hide');if(!NORULE.text)loadNoRules()}
async function saveRules(){try{await api('/api/norules',{method:'POST',body:{text:$('rtext').value}});toast('編號規則已儲存');loadNoRules()}catch(x){toast(x.message,4000)}}
function newEmp(){EDIT=null;fillForm({});location.hash='#new';route()}
function openEmp(id){EDIT=EMPS.find(function(e){return e.id===id});fillForm(EDIT);location.hash='#new';route()}
function cancelEdit(){EDIT=null;location.hash='#list'}
function idOk(s){var m='ABCDEFGHJKLMNPQRSTUVXYWZIO';s=String(s).toUpperCase();if(!/^[A-Z][12]\d{8}$/.test(s))return false;var n=m.indexOf(s[0])+10;var t=Math.floor(n/10)+(n%10)*9;var w=[8,7,6,5,4,3,2,1,1];for(var i=0;i<9;i++)t+=(+s[i+1])*w[i];return t%10===0}
async function save(thenUpload){var e={};FL.forEach(function(f){e[f[0]]=$('f-'+f[0]).value.trim()});if(EDIT)e.id=EDIT.id;
  if(!e.name)return toast('請填姓名');
  var ap=$('f-nomode').value;if(ap&&!e.no)e.autoNo=ap;
  if(!EDIT&&!e.no&&!ap)return toast('請填員編，或選「自動出編」');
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
  var map={};FL.forEach(function(f){map[f[1]]=f[0];map[f[0]]=f[0]});
  var h=rows[0]||[],hasH=h.some(function(k){return map[String(k).replace(/^\d+\.\s*/,'').trim()]});
  var keys=hasH?h.map(function(k){return map[String(k).replace(/^\d+\.\s*/,'').trim()]}):order;
  if(hasH)rows.shift();
  return rows.map(function(x){var o={};keys.forEach(function(k,i){if(k)o[k]=x[i]});return o})}
async function importText(t){t=(t||'').trim();if(!t)return toast('沒有內容');var body;
  try{body=t[0]==='{'||t[0]==='['?JSON.parse(t):{emps:parseCSV(t)}}catch(e){return toast('格式看不懂：'+e.message,5000)}
  try{toast('匯入中…',20000);var r=await api('/api/import',{method:'POST',body:body});toast('匯入完成：新增 '+r.added+'、更新 '+r.updated+(r.files?'、檔案 '+r.files:''),5000);load()}catch(x){toast(x.message,5000)}}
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
  var t='﻿'+cols.map(function(f){return f[1]}).join(',')+'\n'+sortE(EMPS.slice()).map(function(e){return cols.map(function(f){return q(e[f[0]])}).join(',')}).join('\n');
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
