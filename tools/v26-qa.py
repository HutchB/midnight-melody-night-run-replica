import asyncio, base64, json, os, shutil, subprocess, threading, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4213
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v26'
DATA_DIR = os.path.abspath('tools/_tmp/v26-board')
report = {'checks': [], 'errors': []}
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:600]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:260] if detail else ''), flush=True)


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


def raw_post(path, data, ctype='image/png', timeout=10):
    req = urllib.request.Request(URL.rstrip('/') + path, data=data, method='POST', headers={'content-type': ctype})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode())
        except Exception:
            return e.code, {}


def raw_get(path, timeout=10):
    req = urllib.request.Request(URL.rstrip('/') + path, method='GET')
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


async def wait_ready(page, timeout=120000):
    await page.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=timeout)
    await page.wait_for_timeout(300)


async def wait_api(predicate, timeout=12, interval=0.35):
    end = time.time() + timeout
    last = None
    while time.time() < end:
        last = predicate()
        if last:
            return last
        await asyncio.sleep(interval)
    return last


def side(pid, name, character='melody'):
    return {'playerId': pid, 'name': name, 'character': character, 'board': 'core0', 'flight': 'core0'}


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
        ok('server boots for v2.6 live tests', health.get('ok') is True, health)

        # ── API: frames / live feed / watcher counting ──────────────────────
        H = side('p-v26-host-01', '主播甲', 'melody')
        B = side('p-v26-guest1', '观众乙', 'star')
        C = side('p-v26-third1', '选手丙', 'redvan')
        D = side('p-v26-fourth', '选手丁', 'nightingale')
        st, r = api('/api/pk/room', 'POST', {**H, 'maxPlayers': 4})
        code = r['room']['code']
        for p in (B, C, D):
            api('/api/pk/join', 'POST', {**p, 'code': code})
        api('/api/pk/progress', 'POST', {'code': code, 'playerId': H['playerId'], 'score': 30, 'meters': 40, 'state': 'run', 'lane': 0, 'y': 0})
        tiny = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z0J8AAAAASUVORK5CYII='
        st, fr = api('/api/pk/frame', 'POST', {'code': code, 'playerId': H['playerId'], 'image': tiny, 'w': 1, 'h': 1, 'meters': 66, 'score': 88, 'state': 'jump'})
        ok('frame upload accepted with viewer count', st == 200 and fr.get('ok') is True and fr.get('viewers') == 0, fr)
        st, badf = api('/api/pk/frame', 'POST', {'code': code, 'playerId': H['playerId'], 'image': 'not-an-image'})
        ok('invalid frame rejected 400', st == 400 and badf.get('ok') is False, {'status': st, 'body': badf})
        st, big = api('/api/pk/frame', 'POST', {'code': code, 'playerId': H['playerId'], 'image': 'data:image/jpeg;base64,' + 'A' * 170000})
        ok('oversized frame rejected (413/400)', st in (400, 413), {'status': st})
        st, nf = api('/api/pk/frame', 'POST', {'code': code, 'playerId': 'p-v26-outsider', 'image': tiny})
        ok('non-member frame rejected', st in (403, 404), st)

        st, lv1 = api(f'/api/pk/live?code={code}&playerId={B["playerId"]}')
        ok('live feed auto-selects active rival and returns frame+progress', st == 200 and lv1.get('target') == H['playerId'] and lv1.get('frame', {}).get('image') == tiny and lv1.get('viewers') == 1 and lv1.get('targetProgress', {}).get('meters') == 66 and lv1.get('targetProgress', {}).get('score') == 88, lv1.get('targetProgress'))
        st, fr2 = api('/api/pk/frame', 'POST', {'code': code, 'playerId': H['playerId'], 'image': tiny})
        ok('broadcaster sees 1 viewer after spectator joins', st == 200 and fr2.get('viewers') == 1, fr2)
        st, lv2 = api(f'/api/pk/live?code={code}&playerId={C["playerId"]}&target={H["playerId"]}')
        ok('second spectator target increments viewer count', st == 200 and lv2.get('viewers') == 2 and lv2.get('target') == H['playerId'], {'viewers': lv2.get('viewers')})
        st, lv3 = api(f'/api/pk/live?code={code}&playerId={B["playerId"]}&target={C["playerId"]}')
        ok('spectator can switch target player', st == 200 and lv3.get('target') == C['playerId'] and lv3.get('frame') is None and lv3.get('viewers') == 1, {'target': lv3.get('target'), 'frame': bool(lv3.get('frame')), 'viewers': lv3.get('viewers')})
        st, fr3 = api('/api/pk/frame', 'POST', {'code': code, 'playerId': H['playerId'], 'image': tiny})
        ok('switching away decrements old target viewer count', st == 200 and fr3.get('viewers') == 1, fr3)
        st, gv = api(f'/api/pk/room?code={code}&playerId={H["playerId"]}')
        hv = next((m for m in gv.get('room', {}).get('members', []) if m['playerId'] == H['playerId']), {})
        ok('room polling exposes per-member viewer count', hv.get('viewers') == 1 and gv.get('room', {}).get('viewers') == 1, {'member': hv.get('viewers'), 'room': gv.get('room', {}).get('viewers')})
        png_bytes = base64.b64decode(tiny.split(',', 1)[1])
        qs = f'code={code}&playerId={H["playerId"]}&w=1&h=1&score=99&meters=77&state=run&lane=1&y=0.2'
        st, bf = raw_post(f'/api/pk/frame-bin?{qs}', png_bytes, 'image/png')
        ok('binary frame upload accepted (path + query validation)', st == 200 and bf.get('ok') is True and bf.get('viewers') == 1, bf)
        st, hdr, body = raw_get(f'/api/pk/live/frame?code={code}&playerId={B["playerId"]}&target={H["playerId"]}&since=0')
        ok('long-poll stream returns binary jpeg/png + metadata headers', st == 200 and body == png_bytes and int(hdr.get('x-viewers', '0')) >= 1 and hdr.get('x-score') == '99' and hdr.get('x-meters') == '77' and hdr.get('x-target') == H['playerId'] and int(hdr.get('x-frame-at', '0')) > 0, {'status': st, 'bytes': len(body), 'viewers': hdr.get('x-viewers'), 'score': hdr.get('x-score')})
        st, lb = api(f'/api/pk/live?code={code}&playerId={B["playerId"]}&target={H["playerId"]}')
        ok('legacy live endpoint still exposes data-url frame from binary store', st == 200 and lb.get('frame', {}).get('image', '').startswith('data:image/png;base64,'), lb.get('frame', {}).get('image', '')[:32])
        st, badb = raw_post(f'/api/pk/frame-bin?{qs}', b'not-an-image' * 10, 'image/png')
        ok('binary frame rejects invalid image bytes', st == 400 and badb.get('ok') is False, {'status': st, 'body': badb})
        st, badt = raw_post(f'/api/pk/frame-bin?{qs}', png_bytes, 'application/json')
        ok('binary frame rejects invalid content type', st == 400, st)
        since_now = int(hdr.get('x-frame-at', '0'))
        result = {}
        def poller():
            result['r'] = raw_get(f'/api/pk/live/frame?code={code}&playerId={B["playerId"]}&target={H["playerId"]}&since={since_now}', timeout=5)
        th = threading.Thread(target=poller)
        th.start()
        await asyncio.sleep(0.35)
        st, bf2 = raw_post(f'/api/pk/frame-bin?{qs}', png_bytes + bytes([0]), 'image/png')
        th.join(timeout=4)
        r = result.get('r')
        ok('long-poll wakes immediately when new frame arrives', bool(r) and r[0] == 200 and r[2] == png_bytes + bytes([0]) and int(r[1].get('x-frame-at', '0')) > since_now, {'status': r[0] if r else None, 'woke': bool(r)})
        st, rm = api('/api/pk/rematch', 'POST', {'code': code, 'playerId': H['playerId']})
        st, lv4 = api(f'/api/pk/live?code={code}&playerId={B["playerId"]}&target={H["playerId"]}')
        ok('rematch clears stored frames', st == 200 and lv4.get('frame') is None, {'frame': bool(lv4.get('frame'))})
        for p in (H, B, C, D):
            api('/api/pk/leave', 'POST', {'code': code, 'playerId': p['playerId']})

        # ── Browser: real canvas frames + spectator UI + switching + viewers ─
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctxA = await browser.new_context(viewport={'width': 800, 'height': 520}, bypass_csp=True)
            ctxB = await browser.new_context(viewport={'width': 720, 'height': 480}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            pageA.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' else None)
            await wait_ready(pageA)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            nameA = await pageA.evaluate("window.__MOD.store.getDisplayName()")
            await pageA.click('.mod-fab-btn[data-mod-open=pk]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageA.click('[data-mod-action=pk-size][data-size="4"]')
            await pageA.click('[data-mod-action=pk-create]')
            await pageA.wait_for_selector('.mod-pk-code', timeout=10000)
            code2 = (await pageA.locator('.mod-pk-code').inner_text()).strip()
            C2 = side('p-v26-api-c1', '选手丙', 'redvan')
            D2 = side('p-v26-api-d1', '选手丁', 'nightingale')
            api('/api/pk/join', 'POST', {**C2, 'code': code2})
            api('/api/pk/join', 'POST', {**D2, 'code': code2})

            pageB = await ctxB.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            pageB.on('console', lambda m: report['errors'].append('B ' + m.text) if m.type == 'error' else None)
            await wait_ready(pageB)
            pidB = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            await pageB.click('.mod-fab-btn[data-mod-open=pk]')
            await pageB.wait_for_selector('#mod-pk-code', timeout=10000)
            await pageB.fill('#mod-pk-code', code2)
            await pageB.click('[data-mod-action=pk-join]')
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=15000)
            await pageA.bring_to_front()
            await pageA.wait_for_function("document.querySelectorAll('.mod-pk-arena .mod-pk-player:not(.waiting)').length===4", timeout=15000)
            await pageA.wait_for_selector('[data-mod-action=pk-start]', timeout=15000)
            await pageA.click('[data-mod-action=pk-start]')
            await pageA.wait_for_function("window.__MM.run.mode==='play'", timeout=90000)
            await pageA.wait_for_selector('#mod-pk-hud', state='visible', timeout=10000)
            await pageA.evaluate("(() => { const r = window.__MM.run; r.invincible = 1e9; r.stumble = 0; })()")
            ok('2 browser pages + 2 API players enter a 4p race', await pageA.evaluate("window.__MOD.pk.room.members.length") == 4)

            # API racers progress so spectator default/target switching has data
            api('/api/pk/progress', 'POST', {'code': code2, 'playerId': C2['playerId'], 'score': 1200, 'meters': 520, 'state': 'run', 'lane': 0, 'y': 0})
            api('/api/pk/progress', 'POST', {'code': code2, 'playerId': D2['playerId'], 'score': 300, 'meters': 150, 'state': 'jump', 'lane': 1, 'y': 1.2})

            # real frame upload from page A
            got_frame = await wait_api(lambda: (lambda r: r if r and r[0] == 200 and r[1].get('target') == pidA and (r[1].get('frame') or {}).get('image', '').startswith('data:image/jpeg;base64,') else None)(api(f'/api/pk/live?code={code2}&playerId={pidB}&target={pidA}')), timeout=25)
            img_len = len(got_frame[1]['frame']['image']) if got_frame else 0
            ok('active racer uploads real canvas frames (jpeg) to server', bool(got_frame) and img_len > 3500, {'frameChars': img_len, 'viewers': got_frame[1].get('viewers') if got_frame else None})

            # Spectator UI (page B, kept in background so page A keeps rendering):
            await pageB.evaluate("window.__MOD.ui.open('pk')")
            await pageB.wait_for_selector('.mod-pk-live', timeout=15000)
            tab_count = await pageB.locator('[data-pk-live-tab]').count()
            ok('spectator panel shows live stage with switchable player tabs', tab_count == 3 and await pageB.locator('[data-pk-live-stage]').count() == 1, tab_count)
            await pageB.locator(f'[data-pk-live-tab][data-target="{pidA}"]').click(force=True)

            await pageB.wait_for_function("() => { const c=document.querySelector('[data-pk-live-frame]'); const i=document.querySelector('[data-pk-live-name]'); return c && !c.hidden && c.width>100 && c.height>60 && c.dataset.hasFrame==='1' && i && i.textContent.includes(%s); }" % json.dumps(nameA), timeout=30000)
            fb = await pageB.evaluate("""() => {
              const cv = document.querySelector('[data-pk-live-frame]');
              const c = document.createElement('canvas'); c.width = 160; c.height = 90;
              const ctx = c.getContext('2d'); ctx.drawImage(cv, 0, 0, c.width, c.height);
              const d = ctx.getImageData(0, 0, c.width, c.height).data; let sum = 0, nonblack = 0;
              for (let i = 0; i < d.length; i += 4) { const v = (d[i] + d[i+1] + d[i+2]) / 3; sum += v; if (v > 8) nonblack++; }
              return { cw: cv.width, ch: cv.height, avg: sum / (d.length / 4), nonblack: nonblack / (d.length / 4) };
            }""")
            ok('live canvas renders real non-blank gameplay pixels', fb['cw'] > 100 and fb['ch'] > 60 and fb['avg'] > 8 and fb['nonblack'] > 0.25, fb)
            live_txt = await pageB.locator('.mod-pk-live').inner_text()
            ok('spectator view shows target name, progress and viewer count', nameA in live_txt and '1 人正在观战' in live_txt, live_txt.replace(chr(10), ' ')[:140])
            await pageB.screenshot(path=f'{OUT}/01-spectator-live.png')

            # Switch to API player C (no frame yet) then feed synthetic frames at ~20 fps
            c_tab = pageB.locator(f'[data-pk-live-tab][data-target="{C2["playerId"]}"]')
            await c_tab.click()
            await pageB.wait_for_function(f"document.querySelector('[data-pk-live-tab].active')?.dataset.target==='{C2['playerId']}' && document.querySelector('[data-pk-live-placeholder]') && !document.querySelector('[data-pk-live-placeholder]').hidden && document.querySelector('[data-pk-live-placeholder]').innerText.includes('选手丙')", timeout=10000)
            c_active = await pageB.locator('[data-pk-live-tab].active').get_attribute('data-target')
            ok('spectator can switch to another racer (placeholder while awaiting frame)', c_active == C2['playerId'] and '选手丙' in await pageB.locator('[data-pk-live-placeholder]').inner_text(), {'active': c_active, 'ph': await pageB.locator('[data-pk-live-placeholder]').inner_text()})

            await pageA.bring_to_front()
            try:
                await pageA.wait_for_function("window.__MOD.pk.viewers === 0", timeout=10000)
                viewers_zero = True
            except Exception:
                viewers_zero = False
            ok('watcher count drops when spectator switches away', viewers_zero)

            frame_bytes = base64.b64decode(got_frame[1]['frame']['image'].split(',', 1)[1])
            stop_flag = {'stop': False}
            sent = {'n': 0}
            def feeder():
                while not stop_flag['stop']:
                    raw_post(f'/api/pk/frame-bin?code={code2}&playerId={C2["playerId"]}&w=415&h=270&score=1500&meters=600&state=run&lane=0&y=0', frame_bytes, 'image/jpeg', timeout=5)
                    sent['n'] += 1
                    time.sleep(0.045)
            th = threading.Thread(target=feeder)
            th.start()
            await pageB.wait_for_function("() => { const c=document.querySelector('[data-pk-live-frame]'); const n=document.querySelector('[data-pk-live-name]'); return c && !c.hidden && c.dataset.hasFrame==='1' && c.width>100 && n && n.textContent.includes('选手丙'); }", timeout=12000)
            f0 = await pageB.evaluate("window.__MOD.pk.liveFramesReceived")
            await asyncio.sleep(2.0)
            f1 = await pageB.evaluate("window.__MOD.pk.liveFramesReceived")
            stop_flag['stop'] = True
            th.join(timeout=4)
            ok('live stream sustains smooth frame cadence (long-poll + binary frames)', (f1 - f0) >= 6, {'framesIn2s': f1 - f0, 'fps': round((f1 - f0) / 2.0, 1), 'sent': sent['n']})

            await pageB.click(f'[data-pk-live-tab][data-target="{pidA}"]')
            await pageB.wait_for_function(f"() => {{ const t=document.querySelector('[data-pk-live-tab].active'); const c=document.querySelector('[data-pk-live-frame]'); return t && t.dataset.target==='{pidA}' && c && !c.hidden && c.dataset.hasFrame==='1' && c.width>100; }}", timeout=20000)
            ok('switching back restores live frame of original player', True)
            await pageB.screenshot(path=f'{OUT}/02-spectator-live-switch.png')

            # watched racer (page A) sees count rise 0 -> 1 with HUD chip + toast
            await pageA.bring_to_front()
            try:
                await pageA.wait_for_function("() => window.__MOD.pk.viewers >= 1 && document.querySelector('#mod-pk-hud')?.innerText.includes('观战') && document.querySelector('#mod-toasts')?.innerText.includes('人正在观战你')", timeout=12000)
                host_seen = True
                toast_seen = True
            except Exception:
                host_seen = False
                toast_seen = False
            hud_txt = await pageA.locator('#mod-pk-hud').inner_text()
            viewers_state = await pageA.evaluate("window.__MOD.pk.viewers")
            ok('watched racer is told how many people watch them', host_seen and viewers_state >= 1 and '观战' in hud_txt, {'hud': hud_txt.replace(chr(10), ' '), 'viewers': viewers_state})
            ok('watched racer receives a spectator toast', bool(toast_seen))

            # server watcher count reflects pageB watching A only
            api_live = api(f'/api/pk/live?code={code2}&playerId={pidB}&target={pidA}')[1]
            ok('live API reports 1 viewer for watched racer', api_live.get('viewers') == 1, {'viewers': api_live.get('viewers')})

            await ctxA.close()
            await ctxB.close()
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    if report['errors']:
        ok('no console/page errors during v2.6 flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.6 flow', True)
    json.dump(report, open('docs/v26-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
