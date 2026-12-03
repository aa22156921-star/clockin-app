"""產生示範資料 seed.sql（全部虛構）。用法：python3 demo/make_seed.py"""
import random, datetime as dt, pathlib, secrets
random.seed(7)
TZ = dt.timezone(dt.timedelta(hours=8))
today = dt.datetime.now(TZ).date()
start = today - dt.timedelta(days=34)
now_ms = int(dt.datetime.now(TZ).timestamp() * 1000)
iso = dt.datetime.now(dt.timezone.utc).isoformat()
q = lambda v: 'NULL' if v is None else str(v) if isinstance(v, (int, float)) else "'" + str(v).replace("'", "''") + "'"
out = []
ins = lambda t, row: out.append(f"INSERT INTO {t} ({','.join(row)}) VALUES ({','.join(q(v) for v in row.values())});")

SITES = [(1, '松濤苑', 25.0418, 121.5650, 200), (2, '晴光大廈', 25.0632, 121.5243, 200), (3, '河岸花園', 25.0701, 121.5119, 200),
         (4, '文華商辦', 25.0335, 121.5645, 200), (5, '示範案場（全台都算範圍內）', 23.70, 120.96, 400000)]
for i, n, la, ln, r in SITES:
    ins('sites', dict(id=i, name=n, lat=la, lng=ln, radius=r, active=1, created_at=iso))
for c, n, a, b in [('D', '日班', '08:00', '20:00'), ('N', '夜班', '20:00', '08:00'), ('A', '行政班', '09:00', '18:00')]:
    ins('shifts', dict(code=c, name=n, start=a, end=b))
DEPTS = {1: ('T01', '松濤苑'), 2: ('T02', '晴光大廈'), 3: ('T03', '河岸花園'), 4: ('T04', '文華商辦'), 0: ('T00', '總管理處')}
for sid, (did, dn) in DEPTS.items():
    ins('dept_map', dict(dept_id=did, dept_name=dn, code=did, site_id=sid or None, mode='site' if sid else 'roam'))
P = [('王志明', 0, 'A', '督導'), ('林志豪', 1, 'D', '保全員'), ('陳怡君', 1, 'D', '保全員'), ('張家瑋', 1, 'N', '保全員'),
     ('黃柏翰', 2, 'D', '保全員'), ('李淑芬', 2, 'N', '保全員'), ('劉雅婷', 3, 'D', '保全員'), ('蔡明哲', 3, 'D', '保全員'),
     ('吳冠廷', 3, 'N', '保全員'), ('鄭宇軒', 4, 'D', '保全員'), ('許美玲', 4, 'D', '保全員'), ('周俊傑', 4, 'N', '保全員')]
for k, (n, sid, sh, title) in enumerate(P, 1):
    no, uid = 'D%03d' % k, 'U%04d' % k
    did, dn = DEPTS[sid]
    ins('staff', dict(uid=uid, emp_no=no, name=n, dept_id=did, dept_name=dn, title=title, arrive=str(today - dt.timedelta(days=200 + k * 37)), active=1, synced_ms=now_ms, status='在職'))
    ins('employees', dict(id=k, name=n, site_id=sid or None, active=1, reg_code=secrets.token_hex(4), created_at=iso, emp_no=no, nueip_uid=uid,
                          nueip_dept=did, bound_at=iso, supervisor=1 if sid == 0 else None, viewer=1 if sid == 0 else 0, roam=1 if sid == 0 else 0))
SITE = {s[0]: s for s in SITES}
def tw_ms(d, hm, add_min=0):
    h, m = map(int, hm.split(':'))
    return int(dt.datetime(d.year, d.month, d.day, h, m, tzinfo=TZ).timestamp() * 1000) + add_min * 60000 + random.randint(0, 59) * 1000
def jitter(sid, far=False):
    s = SITE[sid or 1]; r = random.uniform(0.0035, 0.005) if far else random.uniform(0, 0.0012)
    return round(s[2] + random.uniform(-r, r), 6), round(s[3] + random.uniform(-r, r), 6)
d = start
while d <= today:
    for k, (n, sid, sh, _) in enumerate(P, 1):
        off = (d.toordinal() + k) % 7 in (0, 4) if sh != 'A' else d.weekday() >= 5
        if off: continue
        ins('schedule', dict(emp_id=k, date=str(d), shift_code=sh, site_id=sid or None))
        st, en = {'D': ('08:00', '20:00'), 'N': ('20:00', '08:00'), 'A': ('09:00', '18:00')}[sh]
        tin = tw_ms(d, st, random.randint(-18, 3) + (random.choice([0] * 12 + [14]) ))
        tout = tw_ms(d + dt.timedelta(days=1 if sh == 'N' else 0), en, random.randint(0, 12))
        miss = random.random() < 0.04
        far = random.random() < 0.06
        if tin < now_ms and not miss:
            la, ln = jitter(sid, far); ins('pings', dict(emp_id=k, ms=tin, lat=la, lng=ln, acc=random.randint(8, 40), ua='demo', kind='in'))
        if tout < now_ms and not miss:
            la, ln = jitter(sid); ins('pings', dict(emp_id=k, ms=tout, lat=la, lng=ln, acc=random.randint(8, 40), ua='demo', kind='out'))
    d += dt.timedelta(days=1)
y = today - dt.timedelta(days=1)
reqs = [dict(emp_id=3, kind='punch', status='pending', date=str(y), io='out', time='20:05', reason='手機沒電：下班時忘記打卡'),
        dict(emp_id=7, kind='leave', status='pending', date=str(today + dt.timedelta(days=5)), date_to=str(today + dt.timedelta(days=5)), leave_type='特休', time='08:00', time_to='20:00', reason='家裡有事'),
        dict(emp_id=10, kind='out', status='pending', date=str(today), time='14:00', time_to='15:00', reason='到總公司送文件'),
        dict(emp_id=5, kind='leave', status='approved', date=str(today - dt.timedelta(days=8)), date_to=str(today - dt.timedelta(days=8)), leave_type='病假', time='08:00', time_to='20:00', reason='看醫生', decided_by='王志明')]
for i, r in enumerate(reqs):
    r['created_ms'] = now_ms - (i + 1) * 3600000
    if r['status'] == 'approved': r['decided_ms'] = now_ms - 86400000 * 7
    ins('requests', r)
ins('settings', dict(k='demo', v='1'))
p = pathlib.Path(__file__).with_name('seed.sql'); p.write_text('\n'.join(out) + '\n', encoding='utf-8')
print(p, len(out), 'rows')
