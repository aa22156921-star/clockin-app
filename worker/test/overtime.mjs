// 超時（陳軒朋 12/14「沒有理由都不允許超時 加班 因為要付錢」）：上下班卡間隔超過上限、當天沒有核准加班申請就標「超時」（只給後台看）
// X984 保全：上限 740 分；CCX985 物業：上限 555 分
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const B = 'http://127.0.0.1:8799', AH = { 'X-Admin-Key': 'testkey' };
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), D = (n) => day(now - n * 864e5);
const tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00'), mo = D(1).slice(0, 7);
if (D(5).slice(0, 7) !== mo || D(5) < '2026-12-08') { console.log('SKIP 超時（測試日期跨月或早於工時規則生效日）'); process.exit(0); }
const sql = [`DELETE FROM employees WHERE id IN (84, 85, 86); DELETE FROM pings WHERE emp_id IN (84, 85, 86); DELETE FROM requests WHERE emp_id IN (84, 85);`,
  `INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (84,'超時保全','X984',1,'r','x'),(86,'夜班進行中','T986',1,'r','x'),(85,'超時物業','CCX985',1,'r','x');`,
  `INSERT INTO pings (emp_id,ms,kind) VALUES (84,${tw(D(3), '07:00')},'in'),(84,${tw(D(3), '19:30')},'out'),(84,${tw(D(2), '07:00')},'in'),(84,${tw(D(2), '19:10')},'out'),(84,${tw(D(4), '07:00')},'in'),(84,${tw(D(4), '20:00')},'out'),(85,${tw(D(3), '08:00')},'in'),(85,${tw(D(3), '17:30')},'out'),(85,${tw(D(2), '08:00')},'in'),(85,${tw(D(2), '17:10')},'out'),(86,${tw(D(3), '18:30')},'in'),(86,${now - 10 * 3600e3},'in');`,
  `INSERT INTO requests (emp_id,kind,status,date,reason,created_ms) VALUES (84,'ot','approved','${D(4)}','測試加班',${now});`];
writeFileSync('.wrangler/overtime.sql', sql.join('\n'));
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/overtime.sql', { stdio: 'ignore' });
let rows = [], off = 0;
while (off != null) { const d = await (await fetch(B + '/api/admin/duty-sum?month=' + mo + '&limit=40&offset=' + off, { headers: AH })).json(); rows = rows.concat(d.rows || []); off = d.next; }
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
const g = rows.find((r) => r.id === 84), p = rows.find((r) => r.id === 85);
c('保全 12 小時 30 分、沒有加班申請：標超時 10 分', g && /^超時 10 分/.test((g.flags || {})[D(3)] || '') , g);
c('保全 12 小時 10 分：沒超過，不標', g && !/超時/.test((g.flags || {})[D(2)] || ''), g);
c('保全 13 小時但有核准加班：不標', g && !/超時/.test((g.flags || {})[D(4)] || ''), g);
c('保全超時次數／分鐘', g && g.over === 1 && g.overMin === 10, g && [g.over, g.overMin]);
c('物業 9 小時 30 分：標超時 15 分；9 小時 10 分不標', p && /^超時 15 分/.test((p.flags || {})[D(3)] || '') && !/超時/.test((p.flags || {})[D(2)] || '') && p.over === 1, p);
const n = rows.find((r) => r.id === 86), live = day(now - 10 * 3600e3);
c('上班卡沒打下班卡、超過 16 小時：照舊標缺下班卡', n && n.flags[D(3)] === '缺下班卡', n);
if (live === D(1)) c('昨天上班、還不到 16 小時（班還在進行中）：不標缺下班卡', n && !n.flags[live] && n.noout === 1, n); else console.log('SKIP 進行中的班（現在不是半夜，10 小時前不是昨天）');
const me = await (await fetch(B + '/api/admin/rules-cfg', { headers: AH })).json();
c('規則設定有預設上限 740／555／550', me.def && me.def.overGuard === 740 && me.def.overProp === 555 && me.def.overOffice === 550, me.def);
for (const x of t) console.log(x.join(' | '));
