import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4231
BASE = f'http://127.0.0.1:{PORT}'
PAGE = BASE + '/qa.html?rtc=1'
OUT = 'screenshots/v31'
REPORT = 'docs/v31-qa-report.json'
DATA_DIR = os.path.abspath('tools/_tmp/v31-board')
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
report = {'checks': [], 'errors': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:800]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:320] if detail else ''), flush=True)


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
    await page.wait_for_timeout(250)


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
        ok('server boots for HQ live/danmaku tests', st == 200 and health.get('ok'), health)

        # API guardrails for target-scoped danmaku.
        st, created = api('/api/pk/room', 'POST', {'playerId': 'p-v31-api-host', 'name': '直播甲', 'character': 'melody', 'board': 'core0', 'flight': 'core0'})
        code = created.get('room', {}).get('code', '')
        st2, joined = api('/api/pk/join', 'POST', {'playerId': 'p-v31-api-view', 'name': '观众乙', 'character': 'star', 'board': 'core0', 'flight': 'core0', 'code': code})
        ok('API room is ready for danmaku guards', st == 200 and st2 == 200 and joined.get('room', {}).get('status') == 'ready', {'st': st, 'st2': st2, 'code': code})
        st_prog, r_prog = api('/api/pk/progress', 'POST', {'code': code, 'playerId': 'p-v31-api-host', 'score': 1, 'meters': 1, 'state': 'run'})
        ok('API progress puts test room into racing status', st_prog == 200 and r_prog.get('room', {}).get('status') == 'racing', r_prog.get('room', {}).get('status'))
        st_self, r_self = api('/api/pk/danmaku', 'POST', {'code': code, 'playerId': 'p-v31-api-host', 'target': 'p-v31-api-host', 'text': '给自己'})
        st_empty, r_empty = api('/api/pk/danmaku', 'POST', {'code': code, 'playerId': 'p-v31-api-view', 'target': 'p-v31-api-host', 'text': '   '})
        st_bad, r_bad = api('/api/pk/danmaku', 'POST', {'code': code, 'playerId': 'p-nobody', 'target': 'p-v31-api-host', 'text': '外部'})
        ok('danmaku rejects self/empty/non-member sends', st_self == 400 and st_empty == 400 and st_bad == 403, {'self': r_self, 'empty': r_empty, 'bad': r_bad})

        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctxA = await browser.new_context(viewport={'width': 900, 'height': 560}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            pageA.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageA)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            nameA = await pageA.evaluate("window.__MOD.store.getDisplayName()")
            await pageA.click('.mod-fab-btn[data-mod-open=pk]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageA.click('[data-mod-action=pk-create]')
            await pageA.wait_for_selector('.mod-pk-code', timeout=10000)
            code2 = (await pageA.locator('.mod-pk-code').inner_text()).strip()

            ctxB = await browser.new_context(viewport={'width': 900, 'height': 620}, bypass_csp=True)
            pageB = await ctxB.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            pageB.on('console', lambda m: report['errors'].append('B ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageB)
            pidB = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            nameB = await pageB.evaluate("window.__MOD.store.getDisplayName()")
            await pageB.click('.mod-fab-btn[data-mod-open=pk]')
            await pageB.wait_for_selector('#mod-pk-code', timeout=10000)
            await pageB.fill('#mod-pk-code', code2)
            await pageB.click('[data-mod-action=pk-join]')
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=15000)
            await pageA.click('[data-mod-action=pk-start]')
            await pageA.wait_for_function("window.__MM.run.mode==='play'", timeout=90000)
            await pageA.evaluate("(() => { const r=window.__MM.run; r.invincible=1e9; r.stumble=0; })()")
            await pageA.wait_for_function("window.__MOD.pk.room.status==='racing'", timeout=15000)

            await pageB.evaluate("window.__MOD.ui.open('pk')")
            await pageB.wait_for_selector('.mod-pk-live', timeout=15000)
            await pageB.locator(f'[data-pk-live-tab][data-target="{pidA}"]').click(force=True)
            await pageB.wait_for_function("""() => { const pk=window.__MOD.pk; const v=document.querySelector('[data-pk-live-video]'); return pk.rtcActive===true && v && !v.hidden && v.videoWidth>80 && v.readyState>=2; }""", timeout=35000)
            host_media = await pageA.evaluate("""() => {
              const pk=window.__MOD.pk;
              const audio=window.__MOD.audio; let direct=0, err=''; let fn=typeof audio?.liveAudioStream;
              try { direct=audio?.liveAudioStream?.().getAudioTracks?.().length || 0; } catch(e) { err=String(e); }
              return { audio: pk.rtcStream?.getAudioTracks?.().length || 0, video: pk.rtcStream?.getVideoTracks?.().length || 0,
                       ctx: audio?.ctx?.state, dest: !!audio?._liveDest, peers: pk.rtcPeers.size, fn, direct, err };
            }""")
            media = await pageB.evaluate("""() => {
              const pk=window.__MOD.pk; const v=document.querySelector('[data-pk-live-video]');
              return {
                remoteAudio: pk.rtcRemoteStream?.getAudioTracks?.().length || 0,
                remoteVideo: pk.rtcRemoteStream?.getVideoTracks?.().length || 0,
                vw: v?.videoWidth || 0, vh: v?.videoHeight || 0,
                muted: v?.muted, statsText: document.querySelector('[data-pk-live-stats]')?.textContent || ''
              };
            }""")
            media.update(host=host_media)
            ok('broadcaster captures game mix audio + native canvas video', media['host']['video'] >= 1 and media['host']['audio'] >= 1, media)
            ok('viewer receives synchronized audio + video tracks', media['remoteVideo'] >= 1 and media['remoteAudio'] >= 1, media)
            ok('RTC stage renders native-resolution video', media['vw'] > 80 and media['vh'] > 40, media)
            ok('live header shows realtime quality state', 'WebRTC' in media['statsText'], media['statsText'])

            # Viewer audio is opt-in so autoplay stays reliable; toggle routes sound.
            before = await pageB.evaluate("document.querySelector('[data-pk-live-video]')?.muted")
            await pageB.click('[data-mod-action=live-audio-toggle]')
            after = await pageB.evaluate("({muted:document.querySelector('[data-pk-live-video]')?.muted, label:document.querySelector('[data-mod-action=live-audio-toggle]')?.textContent, pressed:document.querySelector('[data-mod-action=live-audio-toggle]')?.getAttribute('aria-pressed')})")
            ok('viewer can opt into synchronized live audio', before is True and after['muted'] is False and '直播声音' in after['label'] and after['pressed'] == 'true', {'before': before, 'after': after})

            # Spectator sends danmaku; watched racer gets a non-blocking top hint.
            await pageB.fill('#mod-pk-danmaku-input', '高清直播稳住了！')
            await pageB.click('[data-mod-action=pk-danmaku-send]')
            try:
                await pageB.wait_for_function("() => document.querySelector('[data-pk-live-danmaku]')?.textContent.includes('高清直播稳住了')", timeout=8000)
            except Exception:
                dbg = await pageB.evaluate("({draft:window.__MOD.pk._danmakuDraft, err:window.__MOD.pk._danmakuError, target:window.__MOD.pk.danmakuTarget(), watch:window.__MOD.pk.rtcWatchTarget, loop:!!window.__MOD.pk._danmakuLoopAbort, input:document.getElementById('mod-pk-danmaku-input')?.value, btn:!!document.querySelector('[data-mod-action=pk-danmaku-send]')})")
                print('DEBUG danmaku send:', dbg, flush=True)
                raise
            await pageB.wait_for_function("""() => document.querySelector('[data-pk-live-danmaku]')?.textContent.includes('高清直播稳住了')""", timeout=8000)
            await pageA.wait_for_function("""() => document.getElementById('mod-pk-danmaku-top')?.textContent.includes('高清直播稳住了')""", timeout=8000)
            danmaku = await pageA.evaluate("""() => { const el=document.getElementById('mod-pk-danmaku-top');
              const st=getComputedStyle(el); return { text: el?.innerText || '', hidden: el?.hidden, pe: st.pointerEvents, z: st.zIndex }; }""")
            ok('watched racer receives spectator danmaku at top', '高清直播稳住了' in danmaku['text'] and not danmaku['hidden'], danmaku)
            ok('watched player danmaku overlay never captures input', danmaku['pe'] == 'none' and int(danmaku['z']) < 90, danmaku)
            stage_dm = await pageB.evaluate("document.querySelector('[data-pk-live-danmaku]')?.innerText || ''")
            ok('spectator live view renders the same danmaku', '高清直播稳住了' in stage_dm, stage_dm)
            await pageA.screenshot(path=f'{OUT}/01-danmaku-top.png')
            await pageB.screenshot(path=f'{OUT}/02-live-danmaku.png')

            # Cooldown error and target switch clear stale live danmaku.
            cooldown = await pageB.evaluate("""async () => {
              const pk=window.__MOD.pk; pk._danmakuLastAt=Date.now();
              const sent=await pk.sendDanmaku('马上再发一条');
              return {sent, err:pk._danmakuError};
            }""")
            ok('danmaku send cooldown is surfaced inline', cooldown['sent'] is False and '发送太快' in cooldown['err'], cooldown)
            await pageB.evaluate("window.__MOD.pk.clearDanmakuUi()")
            cleared = await pageB.evaluate("!document.querySelector('[data-pk-live-danmaku]')?.textContent.trim()")
            ok('danmaku can be cleared with target/live transitions', cleared is True, cleared)
            await pageB.screenshot(path=f'{OUT}/03-live-quality.png')

            # Wait briefly for outbound stats to populate the header.
            await asyncio.sleep(2.2)
            stats = await pageB.evaluate("""() => ({text:document.querySelector('[data-pk-live-stats]')?.textContent || '', pk:window.__MOD.pk.rtcStats})""")
            ok('WebRTC stats are surfaced in live UI', 'WebRTC' in stats['text'], stats)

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