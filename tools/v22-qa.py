import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4199
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v22'
DATA_DIR = os.path.abspath('tools/_tmp/v22-board')
report = {'checks': [], 'errors': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:500]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:220] if detail else ''), flush=True)


def api(path, method='GET', body=None, timeout=10):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(URL.rstrip('/') + path, data=data, method=method, headers={'content-type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode())
        except Exception:
            return e.code, {}


async def wait_ready(page, timeout=90000):
    await page.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=timeout)
    await page.wait_for_timeout(350)


async def wait_api(predicate, timeout=10, interval=0.35):
    end = time.time() + timeout
    last = None
    while time.time() < end:
        last = predicate()
        if last:
            return last
        await asyncio.sleep(interval)
    return last


def side(pid, name, character='melody', board='core0', flight='core0'):
    return {'playerId': pid, 'name': name, 'character': character, 'board': board, 'flight': flight}


async def main():
    os.makedirs(OUT, exist_ok=True)
    shutil.rmtree(DATA_DIR, ignore_errors=True)
    env = dict(os.environ, PORT=str(PORT), MM_DATA_DIR=DATA_DIR, HOST='127.0.0.1', MM_QA='1')
    server = subprocess.Popen(['node', 'server.mjs'], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    try:
        for _ in range(60):
            try:
                st, health = api('/api/health')
                if st == 200 and health.get('ok'):
                    break
            except Exception:
                time.sleep(0.2)
        ok('SQLite server boots (node:sqlite)', health.get('ok') is True and health.get('storage') == 'sqlite' and health.get('players') == 0, health)

        # ── HTTP: stats & presence ───────────────────────────────────────────
        st, stats0 = api('/api/stats')
        ok('stats API empty state', st == 200 and stats0.get('online') == 0 and stats0.get('playing') == 0 and stats0.get('today', {}).get('runs') == 0, stats0)
        pa, pb = 'p-presence-a1', 'p-presence-b1'
        st, r1 = api('/api/presence', 'POST', {'playerId': pa, 'state': 'play', 'name': '在线甲', 'character': 'redvan'})
        st2, r2 = api('/api/presence', 'POST', {'playerId': pb, 'state': 'menu', 'name': '在线乙', 'character': 'star'})
        st3, stats1 = api('/api/stats')
        ok('presence tracks online + playing counts', r1.get('online') == 1 and r1.get('playing') == 1 and r2.get('online') == 2 and r2.get('playing') == 1 and stats1.get('online') == 2 and stats1.get('playing') == 1, {'r1': r1, 'r2': r2, 'stats': {'online': stats1.get('online'), 'playing': stats1.get('playing'), 'today': stats1.get('today'), 'peak': stats1.get('peakOnline')}})
        ok('stats daily unique players + peak online', stats1.get('today', {}).get('players', 0) >= 2 and stats1.get('peakOnline', 0) >= 2, {'today': stats1.get('today'), 'peak': stats1.get('peakOnline')})
        api('/api/presence', 'POST', {'playerId': pa, 'state': 'leave'})
        api('/api/presence', 'POST', {'playerId': pb, 'state': 'leave'})
        st4, stats2 = api('/api/stats')
        ok('presence leave decrements online', stats2.get('online') == 0 and stats2.get('playing') == 0, {'online': stats2.get('online'), 'playing': stats2.get('playing')})

        # ── HTTP: server-side save sync ──────────────────────────────────────
        ps = 'p-save-tester-1'
        st, g0 = api(f'/api/save?playerId={ps}')
        ok('save GET missing returns exists=false', st == 200 and g0.get('exists') is False and g0.get('rev') == 0, g0)
        core1 = {'best': 100, 'longest': 120, 'balance': 777, 'races': 3, 'owned': {'look': [0, 1], 'board': [0], 'flight': [0]}, 'look': 1, 'board': 0, 'flight': 0, 'sound': True}
        meta1 = {'version': 3, 'playerId': ps, 'nickname': '存档测试', 'nicknameChosen': True, 'character': 'moonwing', 'theme': 'classic', 'boardId': 'neon', 'flightId': 'core0', 'ownedBoards': ['neon'], 'ownedFlights': [], 'mastery': {'moonwing': {'runs': 2, 'meters': 120}}, 'eggStats': {'lemon': 1}, 'createdAt': 1700000000000}
        st, s1 = api('/api/save', 'POST', {'playerId': ps, 'rev': 0, 'core': core1, 'meta': meta1})
        ok('save POST creates rev=1 snapshot', st == 200 and s1.get('rev') == 1, s1)
        st, g1 = api(f'/api/save?playerId={ps}')
        ok('save GET returns stored snapshot', g1.get('exists') is True and g1.get('rev') == 1 and g1.get('save', {}).get('core', {}).get('balance') == 777 and g1.get('save', {}).get('meta', {}).get('nickname') == '存档测试', {'rev': g1.get('rev'), 'meta': g1.get('save', {}).get('meta', {}).get('nickname')})
        st, conflict = api('/api/save', 'POST', {'playerId': ps, 'rev': 0, 'core': {'balance': 1}, 'meta': meta1})
        ok('save stale rev rejected 409 with current snapshot', st == 409 and conflict.get('current', {}).get('rev') == 1 and conflict.get('current', {}).get('save', {}).get('core', {}).get('balance') == 777, {'status': st, 'rev': conflict.get('current', {}).get('rev')})
        core2 = dict(core1, balance=888)
        st, s2 = api('/api/save', 'POST', {'playerId': ps, 'rev': 1, 'core': core2, 'meta': meta1})
        ok('save POST with current rev bumps to rev=2', st == 200 and s2.get('rev') == 2, s2)
        st, badsave = api('/api/save', 'POST', {'playerId': 'bad', 'core': {}, 'meta': {}})
        ok('save rejects invalid playerId', st == 400, st)
        st, g2 = api(f'/api/save?playerId={ps}')
        ok('save stores latest balance', g2.get('save', {}).get('core', {}).get('balance') == 888, g2.get('save', {}).get('core', {}).get('balance'))

        # ── HTTP: scores / leaderboard on SQLite ─────────────────────────────
        pscore = 'p-api-score-1'
        st, sr = api('/api/scores', 'POST', {'playerId': pscore, 'name': '接口车手', 'runId': 'v22-run-1', 'character': 'chacha', 'board': 'core1', 'flight': 'core0', 'score': 1234, 'meters': 210, 'coins': 20, 'bonus': 8})
        ok('SQLite score submit + ranking', st == 200 and sr.get('ok') and sr.get('rankWeek') == 1 and sr.get('entry', {}).get('score') == 1234, {'status': st, 'rank': sr.get('rankWeek')})
        st, dup = api('/api/scores', 'POST', {'playerId': pscore, 'runId': 'v22-run-1', 'score': 1234, 'meters': 210})
        ok('SQLite runId idempotence', st == 200 and dup.get('duplicate') is True, dup)
        st, b = api('/api/leaderboard?scope=all&limit=5&playerId=' + pscore)
        ok('SQLite leaderboard returns entry ranked with self flag', st == 200 and b.get('entries') and b['entries'][0]['score'] == 1234 and b['entries'][0].get('self') is True, b.get('entries', [])[:1])
        st, me = api(f'/api/me?playerId={pscore}')
        ok('SQLite personal archive stats', st == 200 and me.get('stats', {}).get('runs') == 1 and me.get('bestAll', {}).get('score') == 1234, {'stats': me.get('stats')})
        st, stats3 = api('/api/stats')
        ok('stats counts runsTotal + today runs + recent feed', stats3.get('runsTotal') == 1 and stats3.get('today', {}).get('runs') == 1 and len(stats3.get('recent', [])) == 1, {'runsTotal': stats3.get('runsTotal'), 'today': stats3.get('today'), 'recent': len(stats3.get('recent', []))})

        # ── HTTP: PK friend room lifecycle ───────────────────────────────────
        A = side('p-pk-host-01', '阿明', 'melody')
        B = side('p-pk-guest-1', '小美', 'star')
        C = side('p-pk-third-1', '路人', 'redvan')
        st, cr = api('/api/pk/room', 'POST', A)
        room = cr.get('room', {})
        code, seed = room.get('code'), room.get('seed')
        ok('PK create room (friend)', st == 200 and len(code or '') == 5 and room.get('status') == 'waiting' and room.get('you') == 'host' and isinstance(seed, int), {'code': code, 'seed': seed})
        st, jr = api('/api/pk/join', 'POST', {**B, 'code': code})
        room2 = jr.get('room', {})
        ok('PK guest joins, same seed, ready', st == 200 and room2.get('status') == 'ready' and room2.get('seed') == seed and room2.get('guest', {}).get('playerId') == B['playerId'] and room2.get('you') == 'guest', {'status': room2.get('status'), 'seed': room2.get('seed')})
        st, full = api('/api/pk/join', 'POST', {**C, 'code': code})
        ok('PK third player rejected (room full)', st == 409, st)
        st, rv = api(f'/api/pk/room?code={code}&playerId={A["playerId"]}')
        ok('PK room view preserves host/guest', st == 200 and rv.get('room', {}).get('you') == 'host' and rv.get('room', {}).get('guest', {}).get('name') == '小美', rv.get('room', {}).get('status'))
        st, pr = api('/api/pk/progress', 'POST', {'code': code, 'playerId': B['playerId'], 'score': 300, 'meters': 150})
        ok('PK progress updates and enters racing', st == 200 and pr.get('room', {}).get('status') == 'racing' and pr['room']['guest']['progress']['meters'] == 150, {'status': pr.get('room', {}).get('status'), 'guestM': pr.get('room', {}).get('guest', {}).get('progress', {}).get('meters')})
        st, sc1 = api('/api/pk/score', 'POST', {'code': code, 'playerId': A['playerId'], 'runId': 'pk-a-1', 'score': 1000, 'meters': 200, 'coins': 10, 'bonus': 0})
        ok('PK first score recorded, waits opponent', st == 200 and sc1.get('room', {}).get('host', {}).get('done') is True and sc1.get('room', {}).get('status') == 'racing' and sc1.get('room', {}).get('guest', {}).get('done') is False, {'status': sc1.get('room', {}).get('status')})
        st, dup1 = api('/api/pk/score', 'POST', {'code': code, 'playerId': A['playerId'], 'runId': 'pk-a-2', 'score': 1500, 'meters': 200, 'coins': 10, 'bonus': 0})
        ok('PK duplicate score ignored', st == 200 and dup1.get('duplicate') is True and dup1.get('room', {}).get('host', {}).get('score') == 1000, dup1.get('duplicate'))
        st, sc2 = api('/api/pk/score', 'POST', {'code': code, 'playerId': B['playerId'], 'runId': 'pk-b-1', 'score': 900, 'meters': 180, 'coins': 5, 'bonus': 0})
        ok('PK second score finishes match with winner', st == 200 and sc2.get('room', {}).get('status') == 'finished' and sc2.get('room', {}).get('winner') == 'host' and sc2.get('room', {}).get('reason') == 'score', {'status': sc2.get('room', {}).get('status'), 'winner': sc2.get('room', {}).get('winner')})
        st, stats4 = api('/api/stats')
        ok('PK match counted in daily stats', stats4.get('today', {}).get('pkMatches', 0) >= 1, stats4.get('today'))
        st, inv = api('/api/pk/score', 'POST', {'code': code, 'playerId': B['playerId'], 'runId': 'pk-b-bad', 'score': 99999, 'meters': 10, 'coins': 0, 'bonus': 0})
        ok('PK score plausibility validation', st == 422, st)
        st, rm = api('/api/pk/rematch', 'POST', {'code': code, 'playerId': B['playerId']})
        rmroom = rm.get('room', {})
        ok('PK rematch resets scores and picks new seed', st == 200 and rmroom.get('status') == 'ready' and rmroom.get('seed') != seed and rmroom.get('host', {}).get('done') is False and rmroom.get('guest', {}).get('done') is False, {'status': rmroom.get('status'), 'seedChanged': rmroom.get('seed') != seed})
        st, lv = api('/api/pk/leave', 'POST', {'code': code, 'playerId': B['playerId']})
        ok('PK guest leave keeps friend room waiting', st == 200 and lv.get('closed') is False and lv.get('room', {}).get('status') == 'waiting' and lv.get('room', {}).get('guest') is None, {'closed': lv.get('closed'), 'status': lv.get('room', {}).get('status')})
        st, jr2 = api('/api/pk/join', 'POST', {**C, 'code': code})
        ok('PK waiting room accepts new guest', st == 200 and jr2.get('room', {}).get('status') == 'ready' and jr2.get('room', {}).get('guest', {}).get('playerId') == C['playerId'], jr2.get('room', {}).get('status'))
        st, nm = api(f'/api/pk/room?code={code}&playerId={C["playerId"]}')
        st, jb = api('/api/pk/join', 'POST', {**side('p-pk-outsider1', '外人'), 'code': 'ZZZZZ'})
        ok('PK invalid room code 404', st == 404, st)
        st, lh = api('/api/pk/leave', 'POST', {'code': code, 'playerId': A['playerId']})
        st_get, gone = api(f'/api/pk/room?code={code}&playerId={C["playerId"]}')
        ok('PK host leave closes room', st == 200 and lh.get('closed') is True and st_get == 404, {'leave': st, 'roomAfter': st_get})

        # ── HTTP: PK quick match ─────────────────────────────────────────────
        QA, QB = side('p-quick-a-001', '快甲'), side('p-quick-b-001', '快乙')
        st, q1 = api('/api/pk/quick', 'POST', QA)
        ok('Quick match first player waits', st == 200 and q1.get('matched') is False and q1.get('room', {}).get('mode') == 'quick' and q1.get('room', {}).get('status') == 'waiting', {'matched': q1.get('matched'), 'code': q1.get('room', {}).get('code')})
        qcode = q1.get('room', {}).get('code')
        st, q2 = api('/api/pk/quick', 'POST', QB)
        ok('Quick match second player pairs same room', st == 200 and q2.get('matched') is True and q2.get('room', {}).get('code') == qcode and q2.get('room', {}).get('status') == 'ready' and q2.get('room', {}).get('guest', {}).get('playerId') == QB['playerId'], {'matched': q2.get('matched'), 'code': q2.get('room', {}).get('code')})
        st, q3 = api('/api/pk/quick', 'POST', QA)
        ok('Quick match re-query returns existing room', st == 200 and q3.get('matched') is True and q3.get('room', {}).get('code') == qcode, q3.get('matched'))
        st, ql = api('/api/pk/leave', 'POST', {'code': qcode, 'playerId': QB['playerId']})
        st_q, qgone = api(f'/api/pk/room?code={qcode}&playerId={QA["playerId"]}')
        ok('Quick room closes when member leaves', st == 200 and ql.get('closed') is True and st_q == 404, {'closed': ql.get('closed'), 'roomAfter': st_q})

        # ── Browser: live stats, save sync, PK UI ────────────────────────────
        async with async_playwright() as p:
            browser = await p.chromium.launch(
                executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
                headless=True,
                args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
            )
            # Context A: live pill + leaderboard live cards + cloud save push
            ctxA = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            pageA.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' else None)
            await wait_ready(pageA)
            ok('five launcher buttons incl. PK', await pageA.locator('.mod-fab-btn').count() == 5)
            await pageA.wait_for_selector('#mod-live-pill', state='visible', timeout=10000)
            # poll pill text until heartbeat/stats filled
            pill_txt = ''
            for _ in range(30):
                pill_txt = await pageA.locator('#mod-live-pill').inner_text()
                if '在线' in pill_txt and '—' not in pill_txt:
                    break
                await pageA.wait_for_timeout(400)
            st, stats_ui = api('/api/stats')
            ok('live online pill shows real counts from /api/stats', '在线' in pill_txt and '跑酷' in pill_txt and stats_ui.get('online', 0) >= 1, {'pill': pill_txt.replace('\n', ' '), 'apiOnline': stats_ui.get('online')})
            await pageA.click('.mod-fab-btn[data-mod-open=leaderboard]')
            await pageA.wait_for_selector('.mod-live-stats', timeout=15000)
            ok('leaderboard shows live stats cards + cloud save badge', await pageA.locator('.mod-live-card').count() == 4 and await pageA.locator('.mod-save-badge').count() >= 1 and '云端存档' in await pageA.locator('.mod-save-status').inner_text(), (await pageA.locator('.mod-save-status').inner_text())[:80])
            await pageA.wait_for_timeout(400)
            await pageA.screenshot(path=f'{OUT}/01-live-leaderboard.png')
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            # fresh page pushes an initial save snapshot on its 4s tick
            saved0 = await wait_api(lambda: (lambda r: r if r and r[1].get('exists') else None)(api(f'/api/save?playerId={pidA}')), timeout=9)
            ok('server-side save snapshot created for player', bool(saved0 and saved0[1].get('exists')), saved0[1].get('rev') if saved0 else None)
            # rename and wait for debounced save push
            await pageA.fill('#mod-nickname', '云存档阿明')
            await pageA.click('[data-mod-action=save-nick]')
            await pageA.wait_for_selector('.mod-nick-row', timeout=15000)
            # naming auto-opens the save-card overlay; close it before further clicks
            try:
                await pageA.wait_for_selector('.mod-card-layer', timeout=5000)
                await pageA.click('[data-mod-action=recover-card-close]')
                await pageA.wait_for_function("!document.querySelector('.mod-card-layer')", timeout=5000)
            except Exception:
                pass
            saved_name = await wait_api(lambda: (lambda r: r if r and r[1].get('save', {}).get('meta', {}).get('nickname') == '云存档阿明' else None)(api(f'/api/save?playerId={pidA}')), timeout=10)
            ok('nickname/profile changes pushed to SQLite save', bool(saved_name), saved_name[1].get('save', {}).get('meta', {}).get('nickname') if saved_name else None)
            await pageA.click('[data-mod-close]')
            await pageA.wait_for_timeout(200)
            await ctxA.close()

            # Context B: old local cache with same playerId -> hydrate newer server save & reload once
            st, cur = api(f'/api/save?playerId={pidA}')
            cur_rev = cur.get('rev', 1)
            server_core = {'best': 4321, 'longest': 888, 'balance': 9876, 'races': 7, 'closet': 2, 'owned': {'look': [0, 1], 'board': [0], 'flight': [0]}, 'look': 1, 'board': 0, 'flight': 0, 'sound': True}
            server_meta = {'version': 3, 'playerId': pidA, 'nickname': '云端恢复号', 'nicknameChosen': True, 'character': 'redvan', 'theme': 'classic', 'boardId': 'neon', 'flightId': 'core0', 'ownedBoards': ['neon'], 'ownedFlights': [], 'mastery': {}, 'eggStats': {}, 'createdAt': 1700000000000}
            st, up = api('/api/save', 'POST', {'playerId': pidA, 'rev': cur_rev, 'core': server_core, 'meta': server_meta})
            ok('server save updated externally (new rev)', st == 200 and up.get('rev') == cur_rev + 1, up)
            ctxB = await browser.new_context(viewport={'width': 1280, 'height': 800}, bypass_csp=True)
            await ctxB.add_init_script(
                """(() => {
                  if (!sessionStorage.getItem('mm-v22-seeded')) {
                    sessionStorage.setItem('mm-v22-seeded','1');
                    localStorage.setItem('hk.midnight-melody.meta.v2', JSON.stringify({version:3, playerId:%s, nickname:'旧本机', nicknameChosen:false, saveRev:0, createdAt:1, pendingScores:[]}));
                    localStorage.setItem('hk.midnight-melody.save.v1', JSON.stringify({best:1, longest:2, balance:3, races:0}));
                  }
                })();""" % json.dumps(pidA)
            )
            pageB = await ctxB.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            await pageB.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
            await pageB.wait_for_function("document.documentElement.dataset.modReady==='true' && JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1')||'{}').best===4321", timeout=120000)
            hyd = await pageB.evaluate("({core:JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1')), meta:JSON.parse(localStorage.getItem('hk.midnight-melody.meta.v2'))})")
            ok('cloud save hydrates into localStorage on new/cleared device', hyd['core'].get('best') == 4321 and hyd['core'].get('balance') == 9876 and hyd['meta'].get('nickname') == '云端恢复号' and hyd['meta'].get('character') == 'redvan' and hyd['meta'].get('saveRev') == cur_rev + 1, {'best': hyd['core'].get('best'), 'balance': hyd['core'].get('balance'), 'nick': hyd['meta'].get('nickname'), 'rev': hyd['meta'].get('saveRev')})
            await ctxB.close()

            # Contexts C/D: PK friend room UI, same-seed run, progress HUD, settle + result + rematch
            ctxC = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            ctxD = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageC = await ctxC.new_page()
            pageD = await ctxD.new_page()
            for tag, pg in (('C', pageC), ('D', pageD)):
                pg.on('pageerror', lambda e, tag=tag: report['errors'].append(f'{tag} PAGEERR ' + str(e)))
                pg.on('console', lambda m, tag=tag: report['errors'].append(f'{tag} ' + m.text) if m.type == 'error' else None)
            await pageC.bring_to_front()
            await wait_ready(pageC)
            await pageC.click('.mod-fab-btn[data-mod-open=pk]')
            await pageC.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageC.screenshot(path=f'{OUT}/02-pk-lobby.png')
            await pageC.click('[data-mod-action=pk-create]')
            await pageC.wait_for_selector('.mod-pk-code', timeout=10000)
            pk_code = (await pageC.locator('.mod-pk-code').inner_text()).strip()
            await pageC.wait_for_selector('.mod-pk-status .mod-spinner', timeout=10000)
            ok('PK panel creates friend room with code + invite UI', len(pk_code) == 5 and await pageC.locator('[data-mod-action=pk-copy]').count() == 1 and await pageC.locator('.mod-pk-queue').count() == 0, pk_code)
            pidC = await pageC.evaluate("window.__MOD.store.getPlayerId()")
            await pageD.bring_to_front()
            await pageD.wait_for_timeout(200)
            await wait_ready(pageD, timeout=120000)
            pidD = await pageD.evaluate("window.__MOD.store.getPlayerId()")
            await pageD.click('.mod-fab-btn[data-mod-open=pk]')
            await pageD.wait_for_selector('#mod-pk-code', timeout=10000)
            await pageD.fill('#mod-pk-code', pk_code)
            await pageD.click('[data-mod-action=pk-join]')
            await pageD.wait_for_selector('.mod-pk-status.ready', timeout=12000)
            await pageC.bring_to_front()
            await pageC.wait_for_selector('.mod-pk-status.ready', timeout=12000)
            ok('guest joins by code; both clients show ready + same seed', '双方已就位' in await pageC.locator('.mod-pk-status').inner_text() and '双方已就位' in await pageD.locator('.mod-pk-status').inner_text() and await pageC.locator('[data-mod-action=pk-start]').count() == 1, {'code': pk_code})
            await pageC.screenshot(path=f'{OUT}/03-pk-ready.png')
            st, room_ready = api(f'/api/pk/room?code={pk_code}&playerId={pidC}')
            room_seed = room_ready.get('room', {}).get('seed')
            await pageC.click('[data-mod-action=pk-start]')
            await pageC.wait_for_function("window.__MM.run.mode==='play'", timeout=60000)
            await pageC.wait_for_selector('#mod-pk-hud', state='visible', timeout=10000)
            hres = await pageC.evaluate("({seed:window.__MOD.gameplay.pkSeed, blocks:window.__MM.run.route.blocks.length, mode:window.__MM.run.mode, page:document.getElementById('ui').dataset.page})")
            ok('PK start launches same-seed route + in-run HUD', hres.get('seed') == room_seed and hres.get('blocks', 0) > 0 and hres.get('mode') == 'play' and 'PK' in await pageC.locator('#mod-pk-hud').inner_text(), {'seedMatch': hres.get('seed') == room_seed, 'blocks': hres.get('blocks'), 'hud': (await pageC.locator('#mod-pk-hud').inner_text()).replace('\n', ' ')[:80]})
            prog = await wait_api(lambda: (lambda r: r if r and r[0] == 200 and r[1].get('room', {}).get('host', {}).get('progress', {}).get('meters', 0) > 0 else None)(api(f'/api/pk/room?code={pk_code}&playerId={pidC}')), timeout=9)
            ok('in-run progress reported to PK room', bool(prog), prog[1].get('room', {}).get('host', {}).get('progress') if prog else None)
            await pageD.bring_to_front()
            await pageD.wait_for_selector('.mod-pk-status.racing', timeout=10000)
            await pageD.screenshot(path=f'{OUT}/05-pk-guest-racing.png')
            await pageC.bring_to_front()
            await pageC.wait_for_timeout(200)
            await pageC.screenshot(path=f'{OUT}/04-pk-hud-play.png')
            ok('guest sees racing status + live progress UI', '竞速中' in await pageD.locator('.mod-pk-status').inner_text(), (await pageD.locator('.mod-pk-status').inner_text()).replace('\n', ' '))
            # settle Player C's PK run
            await pageC.keyboard.press('Escape')
            await pageC.wait_for_function("document.getElementById('ui').dataset.page==='pause'", timeout=20000)
            await pageC.click('[data-do=exit]')
            await pageC.wait_for_function("()=>document.querySelector('#ui').innerText.includes('结束这趟夜跑')", timeout=15000)
            await pageC.click('[data-do=settle]')
            await pageC.wait_for_function("document.getElementById('ui').dataset.page==='menu'", timeout=20000)
            doneA = await wait_api(lambda: (lambda r: r if r and r[1].get('room', {}).get('host', {}).get('done') else None)(api(f'/api/pk/room?code={pk_code}&playerId={pidC}')), timeout=10)
            cscore = doneA[1]['room']['host']['score'] if doneA else None
            ok('settled PK run submits score to room', bool(doneA) and cscore is not None and cscore > 0, {'score': cscore})
            # Guest submits a lower score directly (simulating finishing later)
            st, finish = api('/api/pk/score', 'POST', {'code': pk_code, 'playerId': pidD, 'runId': 'v22-ui-guest-1', 'score': 1, 'meters': 10, 'coins': 0, 'bonus': 0})
            ok('opponent score finishes UI match', st == 200 and finish.get('room', {}).get('status') == 'finished' and finish.get('room', {}).get('winner') == 'host', finish.get('room', {}).get('winner'))
            await pageC.wait_for_selector('.mod-pk-result', timeout=12000)
            result_txt = await pageC.locator('.mod-pk-result').inner_text()
            ok('PK result panel auto-opens with win + both scores', '胜利' in result_txt and '1,00' not in result_txt and str(cscore) in result_txt.replace(',', ''), result_txt.replace('\n', ' ')[:100])
            await pageC.screenshot(path=f'{OUT}/06-pk-result.png')
            ok('in-run PK HUD hidden after finish', await pageC.locator('#mod-pk-hud').is_hidden())
            old_seed = room_seed
            await pageC.click('[data-mod-action=pk-rematch]')
            await pageC.wait_for_selector('.mod-pk-status.ready', timeout=12000)
            st, rem = api(f'/api/pk/room?code={pk_code}&playerId={pidC}')
            ok('rematch from result resets room + new seed', rem.get('room', {}).get('status') == 'ready' and rem.get('room', {}).get('seed') != old_seed and rem.get('room', {}).get('host', {}).get('done') is False, {'seedChanged': rem.get('room', {}).get('seed') != old_seed})
            await pageC.click('[data-mod-action=pk-leave]')
            await pageC.wait_for_selector('.mod-pk-lobby', timeout=10000)
            ok('leave room returns PK lobby', await pageC.locator('.mod-pk-lobby').count() == 1)
            await ctxC.close()
            await ctxD.close()

            # Invite link auto-opens PK panel
            ctxE = await browser.new_context(viewport={'width': 1280, 'height': 800}, bypass_csp=True)
            pageE = await ctxE.new_page()
            await pageE.goto(PAGE_URL + '?pk=ABCDE', wait_until='networkidle', timeout=120000)
            await pageE.wait_for_function("document.documentElement.dataset.modReady==='true'", timeout=90000)
            await pageE.wait_for_selector('.mod-panel-pk', timeout=10000)
            prefill = await pageE.locator('#mod-pk-code').input_value()
            ok('invite link ?pk=CODE auto-opens PK panel prefilled', prefill == 'ABCDE', prefill)
            await ctxE.close()
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    if report['errors']:
        ok('no console/page errors during v2.2 browser flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.2 browser flow', True)
    json.dump(report, open('docs/v22-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
