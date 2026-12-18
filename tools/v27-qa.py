import asyncio, json, os, shutil, subprocess, threading, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4214
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html?rtc=1'
OUT = 'screenshots/v27'
DATA_DIR = os.path.abspath('tools/_tmp/v27-board')
report = {'checks': [], 'errors': []}
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = [
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--autoplay-policy=no-user-gesture-required',
    '--disable-features=WebRtcHideLocalIpsWithMdns',
]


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


async def wait_ready(page, timeout=120000):
    await page.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=timeout)
    await page.wait_for_timeout(300)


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
        ok('server boots for v2.7 RTC tests', health.get('ok') is True, health)

        # ── API: RTC signaling relay + watcher modes ────────────────────────
        H = {'playerId': 'p-v27-host-01', 'name': '主播甲', 'character': 'melody', 'board': 'core0', 'flight': 'core0'}
        B = {'playerId': 'p-v27-guest1', 'name': '观众乙', 'character': 'star', 'board': 'core0', 'flight': 'core0'}
        X = {'playerId': 'p-v27-outsider', 'name': '路人', 'character': 'star', 'board': 'core0', 'flight': 'core0'}
        st, r = api('/api/pk/room', 'POST', H)
        code = r['room']['code']
        api('/api/pk/join', 'POST', {**B, 'code': code})
        api('/api/pk/progress', 'POST', {'code': code, 'playerId': H['playerId'], 'score': 10, 'meters': 20, 'state': 'run', 'lane': 0, 'y': 0})
        st, badk = api('/api/pk/rtc', 'POST', {'code': code, 'playerId': B['playerId'], 'to': H['playerId'], 'kind': 'bogus', 'data': {}})
        ok('RTC signaling rejects invalid kind', st == 400 and badk.get('ok') is False, {'status': st, 'body': badk})
        st, out = api('/api/pk/rtc', 'POST', {'code': code, 'playerId': X['playerId'], 'to': H['playerId'], 'kind': 'request', 'data': {}})
        ok('RTC signaling rejects non-member', st in (403, 404), st)
        st, req = api('/api/pk/rtc', 'POST', {'code': code, 'playerId': B['playerId'], 'to': H['playerId'], 'kind': 'request', 'data': {}})
        ok('RTC request relayed', st == 200 and req.get('ok') is True and req.get('id', 0) > 0, req)
        st, room = api(f'/api/pk/room?code={code}&playerId={H["playerId"]}')
        ok('RTC request marks pure WebRTC viewer in room view (viewers=1)', st == 200 and room.get('room', {}).get('viewers') == 1, {'viewers': room.get('room', {}).get('viewers')})
        hv = next((m for m in room.get('room', {}).get('members', []) if m['playerId'] == H['playerId']), {})
        ok('room view separates total viewers from JPEG frame viewers', hv.get('viewers') == 1 and hv.get('frameViewers') == 0 and room.get('room', {}).get('frameViewers') == 0, {'member': hv.get('viewers'), 'frameViewers': hv.get('frameViewers')})
        st, got = api(f'/api/pk/rtc?code={code}&playerId={H["playerId"]}&since=0')
        ok('long-poll delivers RTC request to broadcaster', st == 200 and len(got.get('messages', [])) == 1 and got['messages'][0].get('kind') == 'request' and got['messages'][0].get('from') == B['playerId'], got.get('messages'))
        since = req['id']
        result = {}
        def poller():
            result['r'] = api(f'/api/pk/rtc?code={code}&playerId={H["playerId"]}&since={since}', timeout=5)
        th = threading.Thread(target=poller)
        th.start()
        await asyncio.sleep(0.35)
        st, ans = api('/api/pk/rtc', 'POST', {'code': code, 'playerId': B['playerId'], 'to': H['playerId'], 'kind': 'answer', 'data': {'type': 'answer', 'sdp': 'v=0-test'}})
        th.join(timeout=4)
        r2 = result.get('r')
        ok('RTC long-poll wakes immediately on new signaling message', bool(r2) and r2[0] == 200 and any(m.get('kind') == 'answer' for m in r2[1].get('messages', [])), {'status': r2[0] if r2 else None, 'msg': r2[1].get('messages') if r2 else None})
        # add frame viewer flag via /api/pk/watch mode frames
        st, wf = api('/api/pk/watch', 'POST', {'code': code, 'playerId': B['playerId'], 'target': H['playerId'], 'mode': 'frames'})
        ok('watch heartbeat adds JPEG fallback viewer flag', st == 200 and wf.get('viewers') == 1 and wf.get('frameViewers') == 1, wf)
        st, wd = api('/api/pk/watch', 'POST', {'code': code, 'playerId': B['playerId'], 'target': H['playerId'], 'mode': 'rtc', 'dropFrames': True})
        ok('RTC-connected viewer can drop JPEG frames while staying counted', st == 200 and wd.get('viewers') == 1 and wd.get('frameViewers') == 0, wd)
        for p in (H, B):
            api('/api/pk/leave', 'POST', {'code': code, 'playerId': p['playerId']})

        # ── Browser: WebRTC low-latency video + click-to-fullscreen + CSS ───
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            # CSS prompt positions on mobile (390x844) & desktop (1280x800)
            for label, vp2, limit_news, limit_extra in [('mobile portrait', {'width': 390, 'height': 844}, 120, 130), ('desktop', {'width': 1280, 'height': 800}, 120, 170)]:
                ctxC = await browser.new_context(viewport=vp2, bypass_csp=True)
                pageC = await ctxC.new_page()
                await pageC.goto(f'http://127.0.0.1:{PORT}/qa.html', wait_until='domcontentloaded', timeout=60000)
                await pageC.wait_for_function("document.getElementById('ui') && document.documentElement.dataset.modReady==='true'", timeout=90000)
                tops = await pageC.evaluate("""() => {
                  const ui = document.getElementById('ui');
                  const n = document.createElement('div'); n.className = 'news'; n.innerHTML = '<section class="pickup"><div>获得 磁铁</div></section>';
                  const e = document.createElement('div'); e.className = 'extra'; e.textContent = '擦身 +12';
                  n.style.cssText = 'height:24px;'; e.style.cssText = 'height:16px;';
                  ui.appendChild(n); ui.appendChild(e);
                  const nr = n.getBoundingClientRect(); const er = e.getBoundingClientRect();
                  return { newsTop: nr.top, extraTop: er.top, vh: innerHeight, vw: innerWidth, newsTransform: getComputedStyle(n).top, extraTransform: getComputedStyle(e).top };
                }""")
                ok(f'effect/pickup prompts moved above road horizon ({label})', tops['newsTop'] <= limit_news and tops['extraTop'] <= limit_extra and tops['newsTop'] < tops['vh'] * 0.15, tops)
                await pageC.screenshot(path=f'{OUT}/03-prompts-{label.split()[0]}.png')
                await ctxC.close()

            ctxA = await browser.new_context(viewport={'width': 900, 'height': 560}, bypass_csp=True)
            ctxB = await browser.new_context(viewport={'width': 844, 'height': 390}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            pageA.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageA)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            nameA = await pageA.evaluate("window.__MOD.store.getDisplayName()")
            ok('WebRTC capability detected when explicitly enabled (?rtc=1)', await pageA.evaluate("window.__MOD.pk.rtcAvailable()") is True)
            await pageA.click('.mod-fab-btn[data-mod-open=pk]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageA.click('[data-mod-action=pk-create]')
            await pageA.wait_for_selector('.mod-pk-code', timeout=10000)
            code2 = (await pageA.locator('.mod-pk-code').inner_text()).strip()

            pageB = await ctxB.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            pageB.on('console', lambda m: report['errors'].append('B ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageB)
            pidB = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            await pageB.click('.mod-fab-btn[data-mod-open=pk]')
            await pageB.wait_for_selector('#mod-pk-code', timeout=10000)
            await pageB.fill('#mod-pk-code', code2)
            await pageB.click('[data-mod-action=pk-join]')
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=15000)
            await pageA.bring_to_front()
            await pageA.wait_for_selector('[data-mod-action=pk-start]', timeout=15000)
            await pageA.click('[data-mod-action=pk-start]')
            await pageA.wait_for_function("window.__MM.run.mode==='play'", timeout=90000)
            await pageA.evaluate("(() => { const r = window.__MM.run; r.invincible = 1e9; r.stumble = 0; })()")
            # ensure room status becomes racing (host progress uploads every 2.4s)
            await pageA.wait_for_function("window.__MOD.pk.room && window.__MOD.pk.room.status==='racing'", timeout=15000)
            ok('2 browser pages enter a 2p race with RTC enabled', await pageA.evaluate("window.__MOD.pk.room.members.length") == 2)

            # Guest opens spectator panel; WebRTC should establish P2P video
            await pageB.evaluate("window.__MOD.ui.open('pk')")
            await pageB.wait_for_selector('.mod-pk-live', timeout=15000)
            await pageB.locator(f'[data-pk-live-tab][data-target="{pidA}"]').click(force=True)
            try:
                await pageB.wait_for_function(
                    "() => { const pk=window.__MOD.pk; const v=document.querySelector('[data-pk-live-video]'); return pk.rtcActive === true && v && !v.hidden && v.videoWidth > 80 && v.videoHeight > 40 && v.readyState >= 2; }",
                    timeout=35000,
                )
                rtc_ok = True
            except Exception as e:
                rtc_ok = False
            rtc_state = await pageB.evaluate("""() => {
              const pk = window.__MOD.pk;
              const v = document.querySelector('[data-pk-live-video]');
              const c = document.querySelector('[data-pk-live-frame]');
              return {
                available: pk.rtcAvailable(), rtcActive: pk.rtcActive, rtcWatchRunning: pk.rtcWatchRunning,
                frameStreaming: pk.liveStreaming, liveFrames: pk.liveFramesReceived,
                videoHidden: v ? v.hidden : null, vw: v ? v.videoWidth : 0, vh: v ? v.videoHeight : 0,
                ready: v ? v.readyState : -1, paused: v ? v.paused : null,
                hasSrc: !!(v && v.srcObject), canvasHidden: c ? c.hidden : null,
                boxRtc: document.querySelector('[data-pk-live]')?.classList.contains('is-rtc'),
                peerState: pk.rtcPc ? pk.rtcPc.connectionState : '',
                iceState: pk.rtcPc ? pk.rtcPc.iceConnectionState : '',
                hostPeers: null,
              };
            }""")
            ok('WebRTC P2P live video connects and renders real frames', rtc_ok and rtc_state['rtcActive'] and rtc_state['vw'] > 80 and rtc_state['hasSrc'] and rtc_state['boxRtc'], rtc_state)
            ok('RTC mode hides JPEG canvas and stops fallback frame polling', rtc_state['canvasHidden'] is True and rtc_state['frameStreaming'] is False and rtc_state['rtcWatchRunning'] is True, rtc_state)
            t0 = await pageB.evaluate("document.querySelector('[data-pk-live-video]').currentTime")
            await asyncio.sleep(1.6)
            t1 = await pageB.evaluate("document.querySelector('[data-pk-live-video]').currentTime")
            ok('WebRTC video timeline advances continuously (media stream, not still images)', t1 > t0 + 0.3, {'t0': t0, 't1': t1})
            mode_txt = await pageB.locator('[data-pk-live-mode]').inner_text()
            ok('live UI labels WebRTC high quality video mode', 'WebRTC' in mode_txt and '直连' in mode_txt, mode_txt)
            await pageB.screenshot(path=f'{OUT}/01-rtc-live.png')

            # Host should count pure RTC viewer while doing zero JPEG frame encoding
            await pageA.bring_to_front()
            try:
                await pageA.wait_for_function("() => { const pk=window.__MOD.pk; return pk.viewers >= 1 && pk.frameViewers === 0 && pk.rtcPeers.size >= 1; }", timeout=15000)
                host_rtc = True
            except Exception:
                host_rtc = False
            host_state = await pageA.evaluate("() => { const pk=window.__MOD.pk; return { viewers: pk.viewers, frameViewers: pk.frameViewers, peers: pk.rtcPeers.size, broadcastRunning: pk.rtcBroadcastRunning, hasStream: !!pk.rtcStream }; }")
            ok('watched racer knows viewer count on RTC path and skips JPEG encoding', host_rtc and host_state['peers'] >= 1 and host_state['hasStream'], host_state)
            hud_txt = await pageA.locator('#mod-pk-hud').inner_text()
            ok('watched racer HUD shows spectator count for RTC viewer', '观战' in hud_txt, hud_txt.replace(chr(10), ' '))

            # Fullscreen: click stage -> covers entire viewport; video large; exit button + Esc
            await pageB.bring_to_front()
            vp = pageB.viewport_size
            await pageB.locator('[data-pk-live-stage]').click(position={'x': 120, 'y': 60})
            await pageB.wait_for_function("() => document.querySelector('.mod-pk-live')?.classList.contains('is-fullscreen') && document.body.classList.contains('pk-live-fs-open')", timeout=5000)
            fs_box = await pageB.evaluate("""() => {
              const box = document.querySelector('.mod-pk-live');
              const st = document.querySelector('[data-pk-live-stage]');
              const v = document.querySelector('[data-pk-live-video]');
              const r = box.getBoundingClientRect(); const sr = st.getBoundingClientRect(); const vr = v.getBoundingClientRect();
              const btn = document.querySelector('[data-pk-live-fs-btn]');
              return { x: r.x, y: r.y, w: r.width, h: r.height, stageW: sr.width, stageH: sr.height, videoW: vr.width, videoH: vr.height,
                btn: btn ? btn.textContent.trim() : '', native: !!document.fullscreenElement, bodyClass: document.body.classList.contains('pk-live-fs-open'),
                pos: getComputedStyle(box).position, vw: window.innerWidth, vh: window.innerHeight };
            }""")
            ok('clicking the live view shows fullscreen live feed across the whole screen', fs_box['x'] == 0 and fs_box['y'] == 0 and abs(fs_box['w'] - vp['width']) <= 2 and abs(fs_box['h'] - vp['height']) <= 2 and fs_box['stageH'] > vp['height'] * 0.5 and fs_box['videoH'] > vp['height'] * 0.5 and '退出全屏' in fs_box['btn'], fs_box)
            await pageB.screenshot(path=f'{OUT}/02-fullscreen-live.png')
            # Tabs still work in fullscreen (only 1 rival here -> tab active remains)
            ok('fullscreen layout keeps stream header/tabs/footer controls visible', await pageB.locator('.mod-pk-live-head').is_visible() and await pageB.locator('.mod-pk-live-tabs').is_visible() and await pageB.locator('[data-pk-live-fs-btn]').is_visible())
            # exit via fullscreen button
            await pageB.locator('[data-pk-live-fs-btn]').click()
            await pageB.wait_for_function("() => !document.querySelector('.mod-pk-live')?.classList.contains('is-fullscreen') && !document.body.classList.contains('pk-live-fs-open')", timeout=5000)
            exited = await pageB.locator('.mod-pk-live').evaluate("el => { const r = el.getBoundingClientRect(); return { w: r.width, h: r.height, vw: innerWidth, vh: innerHeight, fs: el.classList.contains('is-fullscreen'), btn: document.querySelector('[data-pk-live-fs-btn]')?.textContent || '' }; }")
            ok('exit button leaves fullscreen and restores in-panel live view', not exited['fs'] and (exited['h'] < exited['vh'] - 10 or exited['w'] < exited['vw'] - 10) and '全屏直播' in exited['btn'], exited)
            # enter again via header button, exit with Escape without closing overlay
            await pageB.locator('[data-pk-live-fs-btn]').click()
            await pageB.wait_for_function("document.querySelector('.mod-pk-live')?.classList.contains('is-fullscreen')", timeout=5000)
            await pageB.keyboard.press('Escape')
            await pageB.wait_for_function("() => !document.querySelector('.mod-pk-live')?.classList.contains('is-fullscreen')", timeout=5000)
            overlay_open = await pageB.evaluate("() => !!window.__MOD.ui.view && !document.getElementById('mod-overlay').hidden")
            ok('Escape exits live fullscreen first without closing the PK overlay', overlay_open)
            await pageB.keyboard.press('Escape')
            await pageB.wait_for_function("() => !window.__MOD.ui.view", timeout=5000)
            ok('second Escape closes the PK overlay', True)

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
        ok('no console/page errors during v2.7 flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.7 flow', True)
    json.dump(report, open('docs/v27-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
