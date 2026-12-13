// 夜班跨日配對（rules_cfg.shiftPair，陳軒朋 12/13）：/night-diff 前後差異
// T982：只有人易紀錄（每晚 18:5x 上班，只有一天早上有下班）；T983：App 打卡，夜班早上多按到「上班」
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const B = 'http://127.0.0.1:8799', AH = { 'X-Admin-Key': 'testkey' };
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), D = (n) => day(now - n * 864e5);
const tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00'), mo = D(1).slice(0, 7);
if (D(5).slice(0, 7) !== mo || D(4) < '2026-12-08') { console.log('SKIP 夜班配對（測試日期跨月或早於工時規則生效日）'); process.exit(0); }
const sql = [`DELETE FROM employees WHERE id IN (82, 83); DELETE FROM pings WHERE emp_id IN (82, 83); DELETE FROM nueip_punch_log WHERE emp_no IN ('T982', 'T983');`,
  `INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (82,'夜班人易','T982',1,'r','x'),(83,'夜班App','T983',1,'r','x');`,
  `INSERT INTO nueip_punch_log (date,emp_no,kind,t) VALUES ('${D(4)}','T982','in','18:54'),('${D(3)}','T982','out','06:54'),('${D(3)}','T982','in','18:56'),('${D(2)}','T982','in','18:55');`,
  `INSERT INTO pings (emp_id,ms,kind) VALUES (83,${tw(D(4), '18:10')},'in'),(83,${tw(D(3), '07:01')},'out'),(83,${tw(D(3), '18:15')},'in'),(83,${tw(D(2), '06:50')},'in'),(83,${tw(D(2), '18:20')},'in'),(83,${tw(D(1), '07:00')},'out');`];
writeFileSync('.wrangler/shift-pair.sql', sql.join('\n'));
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/shift-pair.sql', { stdio: 'ignore' });
let rows = [], off = 0;
while (off != null) { const d = await (await fetch(B + '/api/admin/night-diff?month=' + mo + '&limit=40&offset=' + off, { headers: AH })).json(); rows = rows.concat(d.rows || []); off = d.next; }
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
const a = rows.find((r) => r.id === 82), b = rows.find((r) => r.id === 83);
c('人易夜班：天數不變（3 天），隔天早上的下班掛回前一晚', a && a.b.worked === 3 && a.a.worked === 3 && !/算出勤 → 沒算|沒算 → 算出勤/.test(JSON.stringify(a.diff)), a);
c('人易夜班：沒有早上下班卡的兩晚標缺下班卡', a && a.b.noout === 2 && a.diff[D(3)] && a.diff[D(2)] && !a.diff[D(4)], a);
c('App 夜班：早上多按的「上班」當下班，不再缺下班卡', b && b.a.noout === 2 && b.b.noout === 0 && b.b.worked === b.a.worked, b);
for (const x of t) console.log(x.join(' | '));
