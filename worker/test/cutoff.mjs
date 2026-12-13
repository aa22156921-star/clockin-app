// 補卡截止（rules_cfg.fixCut）、截止後每月 3 次、後台補缺勤要佐證、問題反映疑問給案場主管（陳軒朋 12/13「洪英出勤與後台規則」）
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799', sha = (s) => crypto.createHash('sha256').update(s).digest('hex'), tok = sha('cut-81');
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), D = (n) => day(now - n * 864e5);
const cut = D(3), cfg = JSON.stringify({ fixCut: cut, fixFrom: '2027-01-01', fixBack: D(6), fixLimit: 3 });
writeFileSync('.wrangler/cutoff.sql', `CREATE TABLE IF NOT EXISTS admin_notices (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER, title TEXT, body TEXT, to_emp_nos TEXT, source TEXT, read_json TEXT); DELETE FROM requests WHERE emp_id = 81; DELETE FROM devices WHERE emp_id = 81; DELETE FROM employees WHERE id = 81; INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (81,'截止測員','X981',1,'r','x'); INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (81,'${sha(tok)}','t','x'); INSERT OR REPLACE INTO settings (k,v) VALUES ('rules_cfg','${cfg}');`);
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/cutoff.sql', { stdio: 'ignore' });
const H = { 'Content-Type': 'application/json', 'X-Device': tok }, AH = { 'Content-Type': 'application/json', 'X-Admin-Key': 'testkey' };
const req = async (b) => { const r = await fetch(B + '/api/request', { method: 'POST', headers: H, body: JSON.stringify({ kind: 'punch', reason: '忘記打卡', ...b }) }); return [r.status, (await r.json()).error || 'ok']; };
const man = async (b) => { const r = await fetch(B + '/api/admin/requests/manual', { method: 'POST', headers: AH, body: JSON.stringify({ emp_id: 81, io: 'in', time: '08:00', ...b }) }); return [r.status, (await r.json()).error || 'ok']; };
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
let r;
const my = await (await fetch(B + '/api/my', { headers: H })).json();
c('App 補卡最早日期＝截止日', my.fix && my.fix.back === cut && my.fix.from === cut, my.fix);
r = await req({ date: D(5), io: 'in', time: '08:00' }); c('截止後補截止日以前 → 拒絕（說明找主管簽名）', r[0] === 400 && /截止/.test(r[1]), r);
const sameMonth = D(2).slice(0, 7) === D(0).slice(0, 7) && cut.slice(0, 7) === D(0).slice(0, 7);
if (sameMonth) {
  for (const d of [D(2), D(1), cut]) { r = await req({ date: d, io: 'in', time: '08:00' }); c('截止日以後補卡 ' + d + ' → 可以', r[0] === 200, r); }
  r = await req({ date: D(1), io: 'out', time: '18:00' }); c('第 4 次 → 擋下', r[0] === 409 && /最多 3 次/.test(r[1]), r);
} else console.log('SKIP 次數（跨月）');
r = await man({ date: D(5) }); c('後台補缺勤沒選佐證 → 拒絕', r[0] === 400, r);
r = await man({ date: D(5), ev: 'sheet' }); c('勤務簽名表沒填主管 → 拒絕', r[0] === 400, r);
r = await man({ date: D(5), ev: 'sheet', signer: '截止測員' }); c('主管不能簽自己的 → 拒絕', r[0] === 400 && /自己/.test(r[1]), r);
r = await man({ date: D(5), ev: 'sheet', signer: '甲主管' }); c('勤務簽名表＋現場主管簽名 → 放行', r[0] === 200, r);
r = await man({ date: D(5), io: 'out', time: '20:00', ev: 'clock' }); c('打卡鐘有紀錄 → 直接採認', r[0] === 200, r);
const m = await (await fetch(B + '/api/msg', { method: 'POST', headers: H, body: JSON.stringify({ body: '我 12/3 的天數好像少算', cat: 'ask' }) })).json();
c('疑問沒有案場主管 → 轉管理處並留紀錄', m.ok && /管理處/.test(m.to), m);
const ib = await (await fetch(B + '/api/msg', { headers: H })).json();
c('本人看得到這筆紀錄', (ib.items || []).some((x) => /少算/.test(x.body)), ib.items && ib.items[0]);
const rs = execSync(`npx wrangler@3 d1 execute testdb --local --json --command "SELECT reason FROM requests WHERE emp_id = 81 AND date = '${D(5)}'"`).toString();
c('補卡原因記下佐證', /佐證：勤務簽名表（現場主管 甲主管 簽名）/.test(rs), rs.slice(0, 200));
for (const x of t) console.log(x.join(' | '));
