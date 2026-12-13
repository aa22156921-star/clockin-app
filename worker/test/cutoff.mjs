// 補卡截止（rules_cfg.fixCut）、截止後每月 3 次、後台補缺勤要佐證、問題反映疑問給案場主管（陳軒朋 12/13「洪英出勤與後台規則」）
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799', sha = (s) => crypto.createHash('sha256').update(s).digest('hex'), tok = sha('cut-81');
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), D = (n) => day(now - n * 864e5);
const cut = D(3), cfg = JSON.stringify({ fixCut: cut, fixFrom: '2027-01-01', fixBack: D(6), fixLimit: 3 });
writeFileSync('.wrangler/cutoff.sql', `CREATE TABLE IF NOT EXISTS admin_notices (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER, title TEXT, body TEXT, to_emp_nos TEXT, source TEXT, read_json TEXT); DELETE FROM requests WHERE emp_id = 81; DELETE FROM devices WHERE emp_id = 81; DELETE FROM employees WHERE id = 81; INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (81,'截止測員','X981',1,'r','x'); INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (81,'${sha(tok)}','t','x'); INSERT OR REPLACE INTO settings (k,v) VALUES ('rules_cfg','${cfg}'); DELETE FROM requests WHERE id = 9001; INSERT INTO requests (id, emp_id, kind, date, io, time, reason, created_ms) VALUES (9001, 81, 'punch', '${D(6)}', 'out', '07:00', '【第 4 次起・附照片】忘記打卡', 1);`);
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/cutoff.sql', { stdio: 'ignore' });
const H = { 'Content-Type': 'application/json', 'X-Device': tok }, AH = { 'Content-Type': 'application/json', 'X-Admin-Key': 'testkey' };
const req = async (b) => { const r = await fetch(B + '/api/request', { method: 'POST', headers: H, body: JSON.stringify({ kind: 'punch', reason: '忘記打卡', ...b }) }); return [r.status, (await r.json()).error || 'ok']; };
const man = async (b) => { const r = await fetch(B + '/api/admin/requests/manual', { method: 'POST', headers: AH, body: JSON.stringify({ emp_id: 81, io: 'in', time: '08:00', ...b }) }); return [r.status, (await r.json()).error || 'ok']; };
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
let r;
const my = await (await fetch(B + '/api/my', { headers: H })).json();
c('App 補卡最早日期＝截止日、次數從隔天算', my.fix && my.fix.back === cut && my.fix.from === D(2), my.fix);
r = await req({ date: D(5), io: 'in', time: '08:00' }); c('截止後補截止日以前 → 拒絕（說明找主管簽名）', r[0] === 400 && /截止/.test(r[1]), r);
const sameMonth = cut.slice(0, 7) === D(1).slice(0, 7);
if (sameMonth) {
  r = await req({ date: cut, io: 'in', time: '08:00' }); c('截止日當天的卡還能補（不算次數，等核准）', r[0] === 200, r);
  for (const [d, io, tm] of [[D(2), 'in', '08:00'], [D(1), 'in', '08:00'], [D(2), 'out', '18:00']]) { r = await req({ date: d, io, time: tm }); c('前 3 次補卡 ' + d + ' ' + io + ' → 可以', r[0] === 200, r); }
  r = await req({ date: D(1), io: 'out', time: '18:00' }); c('第 4 次沒附照片 → 照收（等核准，要照片才能核准）', r[0] === 200, r);
} else console.log('SKIP 次數（跨月）');
r = await man({ date: D(5) }); c('後台補缺勤沒選佐證 → 拒絕', r[0] === 400, r);
r = await man({ date: D(5), ev: 'clock' }); c('後台補缺勤沒貼照片 → 拒絕', r[0] === 400 && /照片/.test(r[1]), r);
r = await man({ date: D(5), ev: 'sheet', photo: 'http://x/f/p1.jpg' }); c('勤務簽名表沒填主管 → 拒絕', r[0] === 400, r);
r = await man({ date: D(5), ev: 'sheet', signer: '截止測員', photo: 'http://x/f/p1.jpg' }); c('主管不能簽自己的 → 拒絕', r[0] === 400 && /自己/.test(r[1]), r);
r = await man({ date: D(5), ev: 'sheet', signer: '甲主管', photo: 'http://x/f/p1.jpg' }); c('勤務簽名表＋現場主管簽名 → 放行', r[0] === 200, r);
r = await man({ date: D(5), io: 'out', time: '20:00', ev: 'clock', photo: 'http://x/f/p2.jpg' }); c('打卡鐘卡紙照片 → 放行', r[0] === 200, r);
const dec = async (b) => { const x = await fetch(B + '/api/admin/requests/decide', { method: 'POST', headers: AH, body: JSON.stringify(b) }); return [x.status, (await x.json()).error || 'ok']; };
r = await dec({ id: 9001, ok: true, note: '' }); c('第 4 次起沒照片 → 不能核准', r[0] >= 400 && /附照片/.test(r[1]), r);
r = await dec({ id: 9001, ok: true, note: '照片：http://x/f/z9.jpg' }); c('核准備註貼上照片連結 → 可以核准', r[0] === 200, r);
const m = await (await fetch(B + '/api/msg', { method: 'POST', headers: H, body: JSON.stringify({ body: '我 12/3 的天數好像少算', cat: 'ask' }) })).json();
c('疑問沒有案場主管 → 轉管理處並留紀錄', m.ok && /管理處/.test(m.to), m);
const ib = await (await fetch(B + '/api/msg', { headers: H })).json();
await fetch(B + '/api/msg', { method: 'POST', headers: H, body: JSON.stringify({ body: '打卡紙 http://x/f/card77.jpg', cat: 'sys' }) });
const ph = await (await fetch(B + '/api/admin/req-photos?emp_id=81', { headers: AH })).json();
c('後台看得到本人從問題反映傳的照片', (ph.photos || []).some((x) => /card77\.jpg/.test(x.url) && x.src === '問題反映'), ph);
c('本人看得到這筆紀錄', (ib.items || []).some((x) => /少算/.test(x.body)), ib.items && ib.items[0]);
if (sameMonth) { const st = execSync(`npx wrangler@3 d1 execute testdb --local --json --command "SELECT status, decided_by FROM requests WHERE emp_id = 81 AND kind = 'punch' AND date >= '${cut}'"`).toString();
  c('前 3 次直接通過（系統自動），第 4 次等核准', (st.match(/"approved"/g) || []).length === 3 && (st.match(/"pending"/g) || []).length === 2 && /每月前 3 次/.test(st), st.slice(-300)); }
if (sameMonth) { const s4 = execSync(`npx wrangler@3 d1 execute testdb --local --json --command "SELECT reason FROM requests WHERE emp_id = 81 AND date = '${D(1)}' AND io = 'out'"`).toString(); c('第 4 次原因加上附照片標記', /第 4 次起・附照片/.test(s4), s4.slice(-200)); }
const rs = execSync(`npx wrangler@3 d1 execute testdb --local --json --command "SELECT reason FROM requests WHERE emp_id = 81 AND date = '${D(5)}'"`).toString();
c('補卡原因記下佐證', /佐證：勤務簽到表（現場主管 甲主管 簽名） http:\/\/x\/f\/p1\.jpg/.test(rs), rs.slice(0, 200));
for (const x of t) console.log(x.join(' | '));
