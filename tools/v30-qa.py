import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4225
BASE = f'http://127.0.0.1:{PORT}'
PAGE = BASE + '/qa.html'
DATA_DIR = os.path.abspath('tools/_tmp/v30-board')
OUT = 'screenshots/v30'
REPORT = 'docs/v30-qa-report.json'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
report = {'checks': [], 'errors': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:800]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:300] if detail else ''), flush=True)


def api(path, method='GET', body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(BASE + path, data=data, method=method, headers={'content-type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=8) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode())
        except Exception:
            return e.code, {}


async def wait_ready(page):
    await page.goto(PAGE, wait_until='load', timeout=120000)
    await page.wait_for_function("document.documentElement.dataset.modReady==='true'", timeout=90000)
    await page.wait_for_timeout(300)


async def main():
    os.makedirs(OUT, exist_ok=True)
    shutil.rmtree(DATA_DIR, ignore_errors=True)
    env = dict(os.environ, PORT=str(PORT), HOST='127.0.0.1', MM_DATA_DIR=DATA_DIR, MM_QA='1')
    srv = subprocess.Popen(['node', 'server.mjs'], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    try:
        st, health = 0, {}
        for _ in range(80):
            try:
                st, health = api('/api/health')
                if st == 200 and health.get('ok'):
                    break
            except Exception:
                time.sleep(0.2)
        ok('server boots for network-flap tests', st == 200 and health.get('ok'), health)

        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctxA = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            pageA.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageA)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            nameA = await pageA.evaluate("window.__MOD.store.getDisplayName()")

            ctxB = await browser.new_context(viewport={'width': 900, 'height': 650}, bypass_csp=True)
            pageB = await ctxB.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            await wait_ready(pageB)
            pidB = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            nameB = await pageB.evaluate("window.__MOD.store.getDisplayName()")

            sideA = {'playerId': pidA, 'name': nameA, 'character': 'melody', 'board': 'core0', 'flight': 'core0'}
            sideB = {'playerId': pidB, 'name': nameB, 'character': 'star', 'board': 'core0', 'flight': 'core0'}
            st, created = api('/api/pk/room', 'POST', {**sideA, 'maxPlayers': 2})
            code = created.get('room', {}).get('code', '')
            st2, joined = api('/api/pk/join', 'POST', {**sideB, 'code': code})
            ok('ready 2-player room is created for fluctuation tests', st == 200 and st2 == 200 and joined.get('room', {}).get('status') == 'ready', {'st': st, 'st2': st2, 'code': code})

            await pageA.evaluate("""(room) => { const pk=window.__MOD.pk; pk._applyRoom(room); pk.ensurePolling(); window.__MOD.ui.open('pk'); }""", joined['room'])
            await pageA.wait_for_selector('.mod-pk-roomtop', timeout=10000)
            net0 = await pageA.evaluate("({net:window.__MOD.pk.net, chip:document.querySelector('[data-pk-net]')?.textContent})")
            ok('PK room shows normal realtime connection chip', net0['net'] == 'ok' and '正常' in net0['chip'], net0)

            # Room polling: drop requests, verify weak/offline chip, then recovery.
            poll_blocked = {'v': True}

            async def room_route(route):
                if poll_blocked['v']:
                    await route.abort('failed')
                else:
                    await route.continue_()

            await pageA.route('**/api/pk/room*', room_route)
            await pageA.wait_for_function("window.__MOD.pk.net !== 'ok'", timeout=8000)
            await pageA.wait_for_timeout(250)
            await pageA.screenshot(path=f'{OUT}/01-network-weak.png')
            weak = await pageA.evaluate("({net:window.__MOD.pk.net, chip:document.querySelector('[data-pk-net]')?.dataset.state, text:document.querySelector('[data-pk-net]')?.textContent})")
            ok('dropped room polling enters weak/offline state with visible chip', weak['net'] in ('weak', 'offline') and weak['chip'] == weak['net'] and '重' in weak['text'], weak)
            poll_blocked['v'] = False
            await pageA.wait_for_function("window.__MOD.pk.net === 'ok'", timeout=9000)
            recovered = await pageA.evaluate("({net:window.__MOD.pk.net, chip:document.querySelector('[data-pk-net]')?.dataset.state})")
            ok('room polling auto-recovers after the network returns', recovered['net'] == 'ok' and recovered['chip'] == 'ok', recovered)

            # Progress: dropped upload keeps the latest frame and flushes it later.
            progress_blocked = {'v': True}

            async def progress_route(route):
                if progress_blocked['v']:
                    await route.abort('failed')
                else:
                    await route.continue_()

            await pageA.route('**/api/pk/progress*', progress_route)
            await pageA.evaluate("""() => { const pk=window.__MOD.pk;
              pk.activeRun = { code:pk.room.code, seed:pk.room.seed, submitted:false, finishedRun:false };
              pk.queueProgress({ code:pk.room.code, playerId:window.__MOD.store.getPlayerId(), score:123, meters:88, state:'run', lane:0, y:0 });
            }""")
            await pageA.wait_for_function("window.__MOD.pk.net !== 'ok' && !!window.__MOD.pk._progressLatest", timeout=6000)
            prog_hold = await pageA.evaluate("({net:window.__MOD.pk.net, latest:window.__MOD.pk._progressLatest?.meters})")
            ok('dropped progress upload keeps the latest frame in retry queue', prog_hold['net'] in ('weak', 'offline') and prog_hold['latest'] == 88, prog_hold)
            progress_blocked['v'] = False
            await pageA.wait_for_function("!window.__MOD.pk._progressLatest && window.__MOD.pk.net === 'ok'", timeout=8000)
            st, room_after = api(f'/api/pk/room?code={code}&playerId={pidA}')
            own_a = next((m for m in room_after.get('room', {}).get('members', []) if m.get('playerId') == pidA), {})
            ok('queued progress flushes to server and clears the retry queue', own_a.get('progress', {}).get('meters') == 88 and own_a.get('progress', {}).get('score') == 123, own_a.get('progress'))

            # Score: dropped finish is persisted locally, survives reload, then auto-submits.
            score_blocked = {'v': True}

            async def score_route(route):
                if score_blocked['v']:
                    await route.abort('failed')
                else:
                    await route.continue_()

            await pageA.route('**/api/pk/score*', score_route)
            await pageA.evaluate("""() => { const pk=window.__MOD.pk;
              pk.activeRun = { code:pk.room.code, seed:pk.room.seed, submitted:false, finishedRun:true };
              return pk.onRunFinished({ runId:'v30-network-run-1', score:999, meters:333, character:'melody', board:'core0', flight:'core0', coins:12, rawBonus:0 });
            }""")
            await pageA.wait_for_function("!!window.__MOD.pk.pendingPkScore", timeout=6000)
            await pageA.wait_for_function("() => (document.querySelector('.mod-pk-primary')?.textContent || '').includes('补交')", timeout=5000)
            await pageA.screenshot(path=f'{OUT}/02-score-pending.png')
            held = await pageA.evaluate("({pend:window.__MOD.pk.pendingPkScore, ls:localStorage.getItem('mm_pk_pending_score_v1')})")
            ok('dropped PK score is queued locally and blocks accidental restart', (held['pend'] or {}).get('score') == 999 and (held['pend'] or {}).get('code') == code and bool(held['ls']), held)
            btn = await pageA.evaluate("document.querySelector('.mod-pk-primary')?.textContent || ''")
            ok('PK start action is replaced by score-retry state', '补交' in btn, btn)

            await pageA.reload(wait_until='load', timeout=120000)
            await pageA.wait_for_function("document.documentElement.dataset.modReady==='true'", timeout=90000)
            await pageA.wait_for_function(f"window.__MOD.pk.room?.code === '{code}'", timeout=20000)
            await pageA.wait_for_function("!!window.__MOD.pk.pendingPkScore", timeout=8000)
            ok('room and pending score are both restored after page reload', True, code)
            score_blocked['v'] = False
            await pageA.wait_for_function("!window.__MOD.pk.pendingPkScore", timeout=10000)
            st, room_scored = api(f'/api/pk/room?code={code}&playerId={pidA}')
            own_a = next((m for m in room_scored.get('room', {}).get('members', []) if m.get('playerId') == pidA), {})
            ok('reloaded client auto-submits the pending PK score', own_a.get('done') is True and own_a.get('score') == 999 and own_a.get('meters') == 333, own_a)
            ls = await pageA.evaluate("localStorage.getItem('mm_pk_pending_score_v1')")
            ok('pending score storage is cleared after successful submission', ls is None, ls)

            # Finished room: late progress is rejected; duplicate score stays idempotent.
            st, fin = api('/api/pk/score', 'POST', {'code': code, 'playerId': pidB, 'runId': 'v30-b-run', 'score': 500, 'meters': 200, 'character': 'star', 'board': 'core0', 'flight': 'core0', 'coins': 2, 'bonus': 0})
            ok('second finish finalizes the PK room', st == 200 and fin.get('room', {}).get('status') == 'finished', fin.get('room', {}).get('status'))
            st_late, late = api('/api/pk/progress', 'POST', {'code': code, 'playerId': pidA, 'score': 2, 'meters': 2, 'state': 'run'})
            st_dup, dup = api('/api/pk/score', 'POST', {'code': code, 'playerId': pidA, 'runId': 'v30-network-run-1', 'score': 999, 'meters': 333, 'coins': 12, 'bonus': 0})
            ok('finished room rejects late progress and accepts duplicate score idempotently', st_late == 409 and late.get('code') == 'room_closed' and st_dup == 200 and dup.get('duplicate') is True, {'late': late, 'dup': dup})
            await pageA.wait_for_function("window.__MOD.pk.net === 'ok'", timeout=8000)
            await pageA.screenshot(path=f'{OUT}/03-network-recovered.png')
            ok('no console/page errors during network flap flow', not report['errors'], report['errors'][:4])

            await ctxA.close()
            await ctxB.close()
            await browser.close()
    finally:
        srv.terminate()
        try:
            srv.wait(timeout=5)
        except Exception:
            srv.kill()
    passed = sum(1 for c in report['checks'] if c['pass'])
    report['summary'] = {'passed': passed, 'total': len(report['checks']), 'errors': len(report['errors'])}
    with open(REPORT, 'w', encoding='utf-8') as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(f"SUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)
    if report['errors'] or passed != len(report['checks']):
        raise SystemExit(1)


asyncio.run(main())