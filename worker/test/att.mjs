// 出勤月結：遲到／曠職判定與扣款（本機測試庫）
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00');
const now = new Date(Date.now() + 8 * 3600e3), pm = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
const month = pm.toISOString().slice(0, 7), D = (n) => month + '-' + String(n).padStart(2, '0');
const sql = [`INSERT OR IGNORE INTO shifts (code,name,start,end) VALUES ('AT9','九點','09:00','18:00');`,
  `INSERT INTO employees (id,name,emp_no,active,reg_code,created_at,supervisor) VALUES (31,'月結測試','E31',1,'r','x',1),(32,'保全測試','E32',1,'r','x',0); INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (32,'${sha('d32')}','t','x');`,
  `INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (31,'${sha('d31')}','t','x');`,
  `INSERT INTO pay_profile (emp_no,name,pay_type,base) VALUES ('E31','月結測試','月薪',48000);`];
for (const i of [2, 3, 4, 5, 6, 9, 10]) sql.push(`INSERT INTO schedule (emp_id,date,shift_code) VALUES (31,'${D(i)}','AT9');`);
sql.push(`INSERT INTO schedule (emp_id,date,shift_code) VALUES (32,'${D(4)}','AT9');`);
const ping = (d, t) => sql.push(`INSERT INTO pings (emp_id,ms,lat,lng,kind) VALUES (31,${tw(d, t)},25,121,'in');`);
const rep = (d, t) => sql.push(`INSERT INTO reports (emp_id,ms,type,place) VALUES (31,${tw(d, t)},'報班','x');`);
for (const i of [2, 3, 4, 5]) sql.push(`INSERT INTO pings (emp_id,ms,lat,lng,kind) VALUES (31,${tw(D(i), '18:05')},25,121,'out');`);
ping(D(9), '08:55'); rep(D(9), '16:40'); ping(D(10), '08:55'); rep(D(10), '15:00');
sql.push(`INSERT INTO pings (emp_id,ms,lat,lng,kind) VALUES (32,${tw(D(4), '09:55')},25,121,'in'); INSERT INTO reports (emp_id,ms,type,place) VALUES (32,${tw(D(4), '09:40')},'報班','x');`);
ping(D(2), '09:20'); ping(D(3), '09:40'); rep(D(4), '09:40'); ping(D(4), '09:55'); rep(D(5), '09:40'); ping(D(5), '10:10');
execSync(`npx --yes wrangler@3 d1 execute testdb --local --command "${sql.join(' ')}"`, { stdio: 'ignore' });
const adm = (p, b) => fetch(B + '/api/admin' + p, b ? { method: 'POST', headers: { 'X-Admin-Key': 'testkey', 'Content-Type': 'application/json' }, body: JSON.stringify(b) } : { headers: { 'X-Admin-Key': 'testkey' } }).then((r) => r.json());
const res = []; const check = (n, c, g) => res.push([c ? 'PASS' : 'FAIL', n, String(JSON.stringify(g)).slice(0, 400)]);
let m = await adm('/att-month?month=' + month + '&scope=all');
const r = (d) => m.rows.filter((x) => x.emp_id === 31 && x.date === d);
check('09:20 打卡 → 正常（不列）', !r(D(2)).length, r(D(2)));
check('09:40 打卡沒報班 → 遲到 40 分 應扣 133 元', r(D(3))[0]?.kind === 'late' && r(D(3))[0].minutes === 40 && r(D(3))[0].mark === '應扣' && r(D(3))[0].amount === 133, r(D(3)));
check('09:40 報班＋09:55 打卡 → 正常', !r(D(4)).length, r(D(4)));
check('09:40 報班＋10:10 打卡 → 遲到 70 分 應扣｜待確認', r(D(5))[0]?.minutes === 70 && r(D(5))[0].mark === '應扣｜待確認', r(D(5)));
check('整天沒卡沒報班 → 曠職 1600 元', r(D(6))[0]?.kind === 'absent' && r(D(6))[0].amount === 1600, r(D(6)));
await adm('/att-review', { emp_id: 31, date: D(3), kind: 'late', status: 'confirmed', note: '' });
await adm('/att-review', { emp_id: 31, date: D(6), kind: 'absent', status: 'confirmed', note: '' });
await adm('/att-review', { emp_id: 31, date: D(5), kind: 'late', status: 'waived', note: '拜會客戶' });
m = await adm('/att-month?month=' + month + '&scope=all');
const s = m.people.find((x) => x.emp_id === 31);
check('只算確認的：133 + 1600 = 1733（剩 1 筆缺下班卡待確認，不扣）', s && s.confAmt === 1733 && s.pending === 1 && s.confLateMin === 40, s);
check('幹部沒下班卡但 16:40 報班 → 不算缺卡', !r(D(9)).length, r(D(9)));
check('幹部沒下班卡、15:00 才報班 → 缺下班卡（不扣）', r(D(10))[0]?.kind === 'noout' && r(D(10))[0].amount == null, r(D(10)));
const g = m.rows.filter((x) => x.emp_id === 32);
check('保全報班不採計：09:55 打卡 → 遲到 55 分；沒下班卡 → 缺下班卡', g.some((x) => x.kind === 'late' && x.minutes === 55) && g.some((x) => x.kind === 'noout'), g);
const w = await adm('/att-to-payroll', { month, scope: 'all' });
check('寫入薪資試算', w.ok && w.done >= 1, w);
for (const x of res) console.log(x.join(' | '));
console.log('PASS ' + res.filter((x) => x[0] === 'PASS').length + ' / ' + res.length);
