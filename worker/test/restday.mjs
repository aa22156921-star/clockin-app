// 例休彈性（陳軒朋 12/17）：物業每月應出勤＝週一到五扣國定假日，例休自己挪；月底出勤＋請假不到才算曠職
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const B = 'http://127.0.0.1:8799', AH = { 'X-Admin-Key': 'testkey' };
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), today = day(now), mo = today.slice(0, 7);
if (today < '2026-12-12' || mo !== '2026-12') { console.log('SKIP 例休（只在 2026-12 中下旬測）'); process.exit(0); }
const tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00');
const wd = []; for (let d = '2026-12-08'; d < today; d = day(tw(d, '12:00') + 864e5)) { const w = new Date(d + 'T00:00:00Z').getUTCDay(); if (w && w !== 6 && d !== '2026-12-25') wd.push(d); }
const pings = wd.map((d) => `(91,${tw(d, '08:00')},'in'),(91,${tw(d, '17:00')},'out')`).concat([`(92,${tw(wd[0], '08:00')},'in'),(92,${tw(wd[0], '17:00')},'out')`]).join(',');
const sql = [`DELETE FROM employees WHERE id IN (91, 92); DELETE FROM pings WHERE emp_id IN (91, 92); CREATE TABLE IF NOT EXISTS rest_day (emp_id INTEGER NOT NULL, date TEXT NOT NULL, ms INTEGER NOT NULL, ua TEXT, PRIMARY KEY (emp_id, date)); DELETE FROM rest_day WHERE emp_id IN (91, 92);`,
  `INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (91,'例休物業','CCX991',1,'r','x'),(92,'缺很多物業','CCX992',1,'r','x');`,
  `INSERT INTO pings (emp_id,ms,kind) VALUES ${pings};`, `INSERT INTO rest_day (emp_id,date,ms) VALUES (91,'${today}',1);`];
writeFileSync('.wrangler/restday.sql', sql.join('\n'));
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/restday.sql', { stdio: 'ignore' });
let rows = [], off = 0;
while (off != null) { const d = await (await fetch(B + '/api/admin/duty-sum?month=' + mo + '&limit=40&offset=' + off, { headers: AH })).json(); rows = rows.concat(d.rows || []); off = d.next; }
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
const a = rows.find((r) => r.id === 91), b = rows.find((r) => r.id === 92);
c('平日都有來：不算曠職', a && a.absent === 0, a);
c('只來一天、剩下的日子補不回來：照少的天數算曠職', b && b.absent > 0, b && [b.absent, b.flags]);
for (const x of t) console.log(x.join(' | '));
