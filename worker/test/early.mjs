// 早退只算差到最低時數的部分（陳軒朋 12/14）：保全最少 11 小時 20 分、物業最少 8 小時 30 分
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const B = 'http://127.0.0.1:8799', AH = { 'X-Admin-Key': 'testkey' };
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), D = (n) => day(now - n * 864e5);
const tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00'), mo = D(1).slice(0, 7);
if (D(3).slice(0, 7) !== mo || D(3) < '2026-12-08') { console.log('SKIP 早退（測試日期跨月或早於工時規則生效日）'); process.exit(0); }
const sql = [`DELETE FROM employees WHERE id IN (89, 90); DELETE FROM pings WHERE emp_id IN (89, 90);`,
  `INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (89,'早退保全','X989',1,'r','x'),(90,'早退物業','CCX990',1,'r','x');`,
  `INSERT INTO pings (emp_id,ms,kind) VALUES (89,${tw(D(3), '07:00')},'in'),(89,${tw(D(3), '18:18')},'out'),(89,${tw(D(2), '07:00')},'in'),(89,${tw(D(2), '18:25')},'out'),(90,${tw(D(3), '08:00')},'in'),(90,${tw(D(3), '16:25')},'out');`];
writeFileSync('.wrangler/early.sql', sql.join('\n'));
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/early.sql', { stdio: 'ignore' });
let rows = [], off = 0;
while (off != null) { const d = await (await fetch(B + '/api/admin/duty-sum?month=' + mo + '&limit=40&offset=' + off, { headers: AH })).json(); rows = rows.concat(d.rows || []); off = d.next; }
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
const g = rows.find((r) => r.id === 89), p = rows.find((r) => r.id === 90);
c('保全做了 11 小時 18 分：早退 2 分（不是 42 分）', g && /^早退 2 分：做了 11 小時 18 分，未達最少 11 小時 20 分/.test((g.flags || {})[D(3)] || ''), g && g.flags);
c('保全做了 11 小時 25 分：在緩衝內，不標', g && !/早退/.test((g.flags || {})[D(2)] || ''), g && g.flags);
c('保全早退合計 1 次 2 分', g && g.early === 1 && g.earlyMin === 2, g && [g.early, g.earlyMin]);
c('物業做了 8 小時 25 分：早退 5 分（不是 35 分）', p && /^早退 5 分：做了 8 小時 25 分，未達最少 8 小時 30 分/.test((p.flags || {})[D(3)] || '') && p.earlyMin === 5, p && [p.flags, p.earlyMin]);
for (const x of t) console.log(x.join(' | '));
