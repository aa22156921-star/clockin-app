// 只有簽到的日子（陳軒朋 12/14）：2 次以上、定位都在案場、間隔達最低時數才算出勤；1 次、不在案場、時數不夠都不算
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const B = 'http://127.0.0.1:8799', AH = { 'X-Admin-Key': 'testkey' };
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), D = (n) => day(now - n * 864e5);
const tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00'), mo = D(1).slice(0, 7);
if (D(4).slice(0, 7) !== mo || D(4) < '2026-12-08') { console.log('SKIP 簽到（測試日期跨月或早於工時規則生效日）'); process.exit(0); }
const S = (n, t, lat) => `(98,${tw(D(n), t)},'check',${lat},121.5)`;
writeFileSync('.wrangler/ck.sql', `DELETE FROM employees WHERE id = 98; DELETE FROM pings WHERE emp_id = 98; DELETE FROM sites WHERE id = 98;
INSERT INTO sites (id,name,lat,lng,radius,active,created_at) VALUES (98,'簽到案場',25.5,121.5,200,1,'x');
INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (98,'簽到保全','X998',1,'r','x');
INSERT INTO pings (emp_id,ms,kind,lat,lng) VALUES ${[S(4, '07:00', 25.5), S(4, '18:30', 25.5), S(3, '07:00', 25.5), S(2, '07:00', 25.5), S(2, '12:00', 25.5), S(1, '07:00', 25.5), S(1, '19:00', 26.5)].join(',')};`);
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/ck.sql', { stdio: 'ignore' });
const r = (await (await fetch(B + '/api/admin/emp-attendance?id=98&month=' + mo, { headers: AH })).json()).duty, wd = (r && r.wd) || [];
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
c('2 次簽到、都在案場、間隔 11 小時 30 分 → 算出勤', wd.includes(D(4)), wd);
c('只有 1 次簽到 → 不算', !wd.includes(D(3)), wd);
c('2 次簽到但只隔 5 小時 → 不算', !wd.includes(D(2)), wd);
c('2 次簽到但有一次不在案場 → 不算', !wd.includes(D(1)), wd);
c('出勤天數只有 1 天', r && r.worked === 1, r && r.worked);
for (const x of t) console.log(x.join(' | '));
