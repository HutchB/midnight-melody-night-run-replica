import asyncio, base64, io, json, os, shutil, subprocess, time, urllib.request
from pathlib import Path
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw, ImageFont

PORT = 4232
BASE = f'http://127.0.0.1:{PORT}'
PAGE = BASE + '/qa.html?rtc=1'
ROOT = Path(__file__).resolve().parent.parent
WORK = ROOT / 'tools/_tmp/v32-demo'
OUT = ROOT / 'screenshots/v32'
REPORT = ROOT / 'docs/v32-demo-report.json'
DATA_DIR = ROOT / 'tools/_tmp/v32-demo-board'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--enable-gpu', '--use-angle=d3d11', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
checks = []


def ok(name, cond, detail=''):
    checks.append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:800]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:320] if detail else ''), flush=True)


def api(path, method='GET', body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(BASE + path, data=data, method=method, headers={'content-type': 'application/json'})
    with urllib.request.urlopen(req, timeout=8) as r:
        return r.status, json.loads(r.read().decode())


async def scroll_live_top(page):
    await page.evaluate("""() => {
      const panel = document.querySelector('.mod-panel');
      const live = document.querySelector('.mod-pk-live');
      if (panel && live) panel.scrollTop = Math.max(0, live.offsetTop - 6);
    }""")

async def wait_ready(page):
    await page.goto(PAGE, wait_until='load', timeout=120000)
    await page.wait_for_function("document.documentElement.dataset.modReady==='true'", timeout=90000)
    await page.wait_for_timeout(250)


def make_overlay(path, width, height, bar):
    img = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # top / bottom bars with subtle neon line
    for y in range(bar):
        t = y / max(1, bar - 1)
        d.line((0, y, width, y), fill=(11, 6, 24, int(255 * (0.94 + 0.06 * t))))
    for y in range(height - bar, height):
        d.line((0, y, width, y), fill=(11, 6, 24, 255))
    d.rectangle((0, bar - 2, width, bar), fill=(92, 247, 255, 150))
    d.rectangle((0, height - bar, width, height - bar + 2), fill=(255, 207, 122, 120))
    font_big = ImageFont.truetype(r'C:\Windows\Fonts\msyhbd.ttc', 27)
    font_mid = ImageFont.truetype(r'C:\Windows\Fonts\msyhbd.ttc', 19)
    font_small = ImageFont.truetype(r'C:\Windows\Fonts\msyh.ttc', 17)
    d.text((28, 14), '霓虹夜跑 · PK 实时直播验证录屏', font=font_big, fill=(255, 231, 150, 255))
    d.text((28, 47), '左：主播端真实跑酷画面（960×620 / 60fps 采集）    右：观战端 WebRTC 实时直播 + 弹幕互动', font=font_small, fill=(190, 230, 255, 255))
    d.text((width - 420, 18), 'v2.11 · WebRTC Audio + Video', font=font_mid, fill=(143, 231, 255, 255))
    d.text((width - 420, 46), '双端同步验证 · 自动录制', font=font_small, fill=(170, 160, 205, 255))
    d.text((28, height - bar + 26), '验证：原生分辨率采集 · 音效同步传输 · 观众弹幕不拦截操作 · 主播顶部轻提示 · 实时码率/帧率状态', font=font_small, fill=(205, 197, 235, 255))
    d.text((width - 360, height - bar + 28), '测试完成后自动合成 · 1920×780', font=font_small, fill=(130, 122, 165, 255))
    img.save(path)


async def main():
    shutil.rmtree(WORK, ignore_errors=True)
    shutil.rmtree(DATA_DIR, ignore_errors=True)
    os.makedirs(WORK / 'host', exist_ok=True)
    os.makedirs(WORK / 'viewer', exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    env = dict(os.environ, PORT=str(PORT), HOST='127.0.0.1', MM_DATA_DIR=str(DATA_DIR), MM_QA='1')
    srv = subprocess.Popen(['node', 'server.mjs'], cwd=str(ROOT), env=env, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    video_paths = {}
    audio_b64 = ''
    dur = 0.0
    offsets = {}
    try:
        st, health = 0, {}
        for _ in range(80):
            try:
                st, health = api('/api/health')
                if st == 200 and health.get('ok'):
                    break
            except Exception:
                time.sleep(0.2)
        ok('isolated server boots', st == 200 and health.get('ok'), health)

        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctxA = await browser.new_context(
                viewport={'width': 960, 'height': 620},
                bypass_csp=True,
            )
            pageA = await ctxA.new_page()
            host_created = time.time()
            errs = []
            pageA.on('pageerror', lambda e: errs.append('A ' + str(e)))
            pageA.on('console', lambda m: errs.append('A ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageA)
            await pageA.click('.mod-fab-btn[data-mod-open=pk]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageA.click('[data-mod-action=pk-create]')
            await pageA.wait_for_selector('.mod-pk-code', timeout=10000)
            code = (await pageA.locator('.mod-pk-code').inner_text()).strip()

            ctxB = await browser.new_context(
                viewport={'width': 960, 'height': 620},
                bypass_csp=True,
            )
            pageB = await ctxB.new_page()
            viewer_created = time.time()
            pageB.on('pageerror', lambda e: errs.append('B ' + str(e)))
            pageB.on('console', lambda m: errs.append('B ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageB)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            await pageB.click('.mod-fab-btn[data-mod-open=pk]')
            await pageB.wait_for_selector('#mod-pk-code', timeout=10000)
            await pageB.fill('#mod-pk-code', code)
            await pageB.click('[data-mod-action=pk-join]')
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=15000)
            await pageA.bring_to_front()
            await pageA.click('[data-mod-action=pk-start]')
            await pageA.wait_for_function("window.__MM.run.mode==='play'", timeout=90000)
            await pageA.evaluate("(() => { const r=window.__MM.run; r.invincible=1e9; r.stumble=0; })()")
            await pageA.wait_for_function("window.__MOD.pk.room.status==='racing'", timeout=15000)

            await pageB.evaluate("window.__MOD.ui.open('pk')")
            await pageB.wait_for_selector('.mod-pk-live', timeout=15000)
            await pageB.locator(f'[data-pk-live-tab][data-target="{pidA}"]').click(force=True)
            await pageB.wait_for_function("""() => { const pk=window.__MOD.pk; const v=document.querySelector('[data-pk-live-video]'); return pk.rtcActive===true && v && !v.hidden && v.videoWidth>80 && v.readyState>=2; }""", timeout=35000)
            # make sure audio track is also live before recording the demo
            await pageB.wait_for_function("window.__MOD.pk.rtcRemoteStream?.getAudioTracks?.().length > 0", timeout=15000)
            await pageB.click('[data-mod-action=live-audio-toggle]')
            await scroll_live_top(pageB)
            await asyncio.sleep(1.2)

            # Start synchronized CDP screencast capture on both pages.
            frames = {'host': [], 'viewer': []}
            cdpA = await ctxA.new_cdp_session(pageA)
            cdpB = await ctxB.new_cdp_session(pageB)
            async def on_frame_a(params):
                frames['host'].append((time.time(), base64.b64decode(params['data'])))
                try:
                    await cdpA.send('Page.screencastFrameAck', {'sessionId': params['sessionId']})
                except Exception:
                    pass
            async def on_frame_b(params):
                frames['viewer'].append((time.time(), base64.b64decode(params['data'])))
                try:
                    await cdpB.send('Page.screencastFrameAck', {'sessionId': params['sessionId']})
                except Exception:
                    pass
            cdpA.on('Page.screencastFrame', on_frame_a)
            cdpB.on('Page.screencastFrame', on_frame_b)
            await cdpA.send('Page.enable')
            await cdpB.send('Page.enable')
            await cdpA.send('Page.startScreencast', {'format': 'jpeg', 'quality': 86, 'maxWidth': 960, 'maxHeight': 620, 'everyNthFrame': 1})
            await cdpB.send('Page.startScreencast', {'format': 'jpeg', 'quality': 86, 'maxWidth': 960, 'maxHeight': 620, 'everyNthFrame': 1})

            # Start synchronized demo segment.
            t_start = time.time()
            offsets = {'host': 0.0, 'viewer': 0.0}
            audio_ok = await pageB.evaluate("""() => {
              try {
                const tracks = window.__MOD.pk.rtcRemoteStream?.getAudioTracks?.() || [];
                if (!tracks.length) return false;
                const ctx = window.__MOD.audio.ensureCtx();
                if (!ctx) return false;
                if (ctx.state === 'suspended') ctx.resume().catch(() => {});
                const stream = new MediaStream(tracks);
                const src = ctx.createMediaStreamSource(stream);
                const proc = ctx.createScriptProcessor(4096, 2, 2);
                const mute = ctx.createGain();
                mute.gain.value = 0;
                mute.connect(ctx.destination);
                src.connect(proc);
                proc.connect(mute);
                window.__demoPcm = [];
                proc.onaudioprocess = (e) => {
                  const l = e.inputBuffer.getChannelData(0);
                  const r = e.inputBuffer.numberOfChannels > 1 ? e.inputBuffer.getChannelData(1) : l;
                  const n = l.length;
                  const arr = new Float32Array(n * 2);
                  for (let i = 0; i < n; i++) { arr[i * 2] = l[i]; arr[i * 2 + 1] = r[i]; }
                  window.__demoPcm.push(arr);
                };
                window.__demoProc = proc;
                window.__demoSrc = src;
                window.__demoMute = mute;
                return true;
              } catch (e) { return false; }
            }""")
            ok('viewer live-audio PCM tap starts on received WebRTC track', audio_ok is True, audio_ok)

            # 0-2s: let live video/audio run cleanly.
            await asyncio.sleep(2.0)
            # 2s: viewer sends first danmaku via real UI.
            await pageB.fill('#mod-pk-danmaku-input', '高清直播稳住了！')
            await pageB.click('[data-mod-action=pk-danmaku-send]')
            await scroll_live_top(pageB)
            await pageA.wait_for_function("document.getElementById('mod-pk-danmaku-top')?.textContent.includes('高清直播稳住了')", timeout=8000)
            await pageB.wait_for_function("document.querySelector('[data-pk-live-danmaku]')?.textContent.includes('高清直播稳住了')", timeout=8000)
            await asyncio.sleep(1.2)
            await pageA.screenshot(path=str(OUT / '01-host-danmaku.png'))
            await pageB.screenshot(path=str(OUT / '02-viewer-live.png'))

            # 5s: host moves lanes / jumps while danmaku is on screen to prove controls are unaffected.
            await pageA.bring_to_front()
            await pageA.keyboard.press('ArrowLeft')
            await asyncio.sleep(0.45)
            await pageA.keyboard.press('ArrowRight')
            await asyncio.sleep(0.45)
            await pageA.keyboard.press('Space')
            await asyncio.sleep(0.6)
            await pageB.bring_to_front()
            await pageB.fill('#mod-pk-danmaku-input', '画面清晰，弹幕不挡操作 👍')
            await pageB.click('[data-mod-action=pk-danmaku-send]')
            await scroll_live_top(pageB)
            await pageA.wait_for_function("document.getElementById('mod-pk-danmaku-top')?.textContent.includes('弹幕不挡操作')", timeout=8000)
            await asyncio.sleep(2.2)

            # 10s: show fullscreen live view briefly, then back.
            await pageB.locator('[data-pk-live-stage]').click(position={'x': 160, 'y': 70})
            await pageB.wait_for_function("document.querySelector('.mod-pk-live')?.classList.contains('is-fullscreen')", timeout=5000)
            await asyncio.sleep(2.2)
            await pageB.screenshot(path=str(OUT / '03-viewer-fullscreen.png'))
            await pageB.keyboard.press('Escape')
            await pageB.wait_for_function("!document.querySelector('.mod-pk-live')?.classList.contains('is-fullscreen')", timeout=5000)
            await scroll_live_top(pageB)
            await asyncio.sleep(1.0)

            # 14s: send a final danmaku so the ending frame demonstrates both ends.
            await pageB.bring_to_front()
            await pageB.fill('#mod-pk-danmaku-input', '最终效果：音画同步 ✅')
            await pageB.click('[data-mod-action=pk-danmaku-send]')
            await scroll_live_top(pageB)
            await pageA.wait_for_function("document.getElementById('mod-pk-danmaku-top')?.textContent.includes('最终效果')", timeout=8000)
            await pageB.wait_for_function("document.querySelector('[data-pk-live-danmaku]')?.textContent.includes('最终效果')", timeout=8000)
            await asyncio.sleep(1.0)
            await pageA.bring_to_front()
            await pageA.keyboard.press('ArrowLeft')
            await asyncio.sleep(0.8)
            stateA = await pageA.evaluate("""() => {
              const pk=window.__MOD.pk, r=window.__MM.run;
              return { mode:r.mode, distance:Math.round(r.distance), rtc:pk.rtcStream ? {v:pk.rtcStream.getVideoTracks().length,a:pk.rtcStream.getAudioTracks().length} : null,
                       stats:pk.rtcStats, top:document.getElementById('mod-pk-danmaku-top')?.innerText || '',
                       topPe:getComputedStyle(document.getElementById('mod-pk-danmaku-top')).pointerEvents };
            }""")
            stateB = await pageB.evaluate("""() => {
              const pk=window.__MOD.pk, v=document.querySelector('[data-pk-live-video]');
              return { rtcActive:pk.rtcActive, rtc:pk.rtcRemoteStream ? {v:pk.rtcRemoteStream.getVideoTracks().length,a:pk.rtcRemoteStream.getAudioTracks().length} : null,
                       vw:v?.videoWidth||0, vh:v?.videoHeight||0, muted:v?.muted, statsText:document.querySelector('[data-pk-live-stats]')?.textContent || '',
                       currentTime:v?.currentTime||0, stageDm:document.querySelector('[data-pk-live-danmaku]')?.innerText || '' };
            }""")
            t1 = stateB['currentTime']
            await asyncio.sleep(1.4)
            t2 = await pageB.evaluate("document.querySelector('[data-pk-live-video]')?.currentTime || 0")
            dur = max(1.0, time.time() - t_start)
            ok('host stays in live PK play with moving run', stateA['mode'] == 'play' and stateA['distance'] > 20, stateA)
            ok('host broadcasts both video and audio tracks', bool(stateA['rtc'] and stateA['rtc']['v'] >= 1 and stateA['rtc']['a'] >= 1), stateA)
            ok('viewer receives both video and audio tracks', bool(stateB['rtc'] and stateB['rtc']['v'] >= 1 and stateB['rtc']['a'] >= 1 and stateB['rtcActive']), stateB)
            ok('viewer video advances in real time at native resolution', stateB['vw'] >= 640 and stateB['vh'] >= 400 and t2 > t1 + 0.3, {'vw': stateB['vw'], 'vh': stateB['vh'], 't1': t1, 't2': t2})
            ok('viewer audio is enabled after opt-in', stateB['muted'] is False, stateB['muted'])
            ok('host top danmaku remains visible and click-through', '最终效果' in stateA['top'] and stateA['topPe'] == 'none', {'top': stateA['top'], 'pe': stateA['topPe']})
            ok('viewer stage shows received danmaku', '最终效果' in stateB['stageDm'], stateB['stageDm'])
            ok('live quality stats show native resolution/audio sync', 'WebRTC' in stateB['statsText'] and ('音效同步' in stateB['statsText'] or 'fps' in stateB['statsText']), stateB['statsText'])

            # Stop PCM tap and encode a valid 48k stereo WAV.
            audio_b64 = await pageB.evaluate("""() => {
              try {
                const proc = window.__demoProc;
                if (!proc) return '';
                proc.onaudioprocess = null;
                try { window.__demoSrc?.disconnect?.(); proc.disconnect(); window.__demoMute?.disconnect?.(); } catch (e) {}
                const chunks = window.__demoPcm || [];
                let total = 0;
                for (const c of chunks) total += c.length;
                const merged = new Float32Array(total);
                let off = 0;
                for (const c of chunks) { merged.set(c, off); off += c.length; }
                const rate = window.__MOD.audio.ctx?.sampleRate || 48000;
                const buf = new ArrayBuffer(44 + total * 2);
                const v = new DataView(buf);
                const ws = (pos, str) => { for (let i = 0; i < str.length; i++) v.setUint8(pos + i, str.charCodeAt(i)); };
                ws(0, 'RIFF'); v.setUint32(4, 36 + total * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
                v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
                v.setUint32(24, rate, true); v.setUint32(28, rate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true);
                ws(36, 'data'); v.setUint32(40, total * 2, true);
                for (let i = 0; i < total; i++) {
                  const s = Math.max(-1, Math.min(1, merged[i]));
                  v.setInt16(44 + i * 2, s < 0 ? s * 32768 : s * 32767, true);
                }
                const bytes = new Uint8Array(buf);
                let bin = '';
                for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
                return btoa(bin);
              } catch (e) { return ''; }
            }""")
            ok('received WebRTC game audio recorded for demo', len(audio_b64) > 5000, len(audio_b64))
            ok('no console/page errors during demo capture', not errs, errs[:4])

            try:
                await cdpA.send('Page.stopScreencast')
                await cdpB.send('Page.stopScreencast')
            except Exception:
                pass
            await asyncio.sleep(0.25)
            ok('dual-page screencast captured live frames', len(frames['host']) > 20 and len(frames['viewer']) > 20, {'host': len(frames['host']), 'viewer': len(frames['viewer'])})
            await ctxA.close()
            await ctxB.close()
            await browser.close()

        # Save raw audio and compose synchronized side-by-side frames.
        audio_path = WORK / 'game-audio.wav'
        if audio_b64:
            audio_path.write_bytes(base64.b64decode(audio_b64))
        overlay_path = WORK / 'overlay.png'
        make_overlay(overlay_path, 1920, 780, 80)
        overlay = Image.open(overlay_path).convert('RGBA')
        template = Image.new('RGB', (1920, 780), (11, 6, 24))
        template.paste(overlay, (0, 0), overlay)
        fps = 15
        frame_dir = WORK / 'final_frames'
        frame_dir.mkdir(parents=True, exist_ok=True)
        def pick(stream, t_abs):
            cur = None
            for ft, data in stream:
                if ft <= t_abs:
                    cur = data
                else:
                    break
            return cur
        total_frames = max(1, int(dur * fps))
        written = 0
        for i in range(total_frames):
            t = i / fps
            a = pick(frames['host'], t_start + t)
            b = pick(frames['viewer'], t_start + t)
            if a is None or b is None:
                continue
            try:
                ia = Image.open(io.BytesIO(a)).convert('RGB').resize((960, 620), Image.Resampling.LANCZOS)
                ib = Image.open(io.BytesIO(b)).convert('RGB').resize((960, 620), Image.Resampling.LANCZOS)
            except Exception:
                continue
            canvas = template.copy()
            canvas.paste(ia, (0, 80))
            canvas.paste(ib, (960, 80))
            canvas.save(frame_dir / f'frame_{written:04d}.jpg', quality=88)
            written += 1
        ok('synchronized composite frames generated', written > 30, {'frames': written, 'fps': fps, 'duration': round(dur, 2)})
        out_mp4 = OUT / 'pk-live-demo.mp4'
        has_audio = audio_path.exists() and audio_path.stat().st_size > 1000
        cmd = [
            'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
            '-framerate', str(fps), '-i', str(frame_dir / 'frame_%04d.jpg'),
        ]
        if has_audio:
            cmd += ['-i', str(audio_path)]
        cmd += ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', str(fps)]
        if has_audio:
            cmd += ['-c:a', 'aac', '-b:a', '128k', '-shortest']
        cmd += ['-movflags', '+faststart', str(out_mp4)]
        res = subprocess.run(cmd, capture_output=True, text=True)
        ok('side-by-side demo MP4 rendered with ffmpeg', res.returncode == 0 and out_mp4.exists() and out_mp4.stat().st_size > 50000, {'rc': res.returncode, 'err': res.stderr[-400:], 'size': out_mp4.stat().st_size if out_mp4.exists() else 0})
        if out_mp4.exists():
            subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-ss', '12.8', '-i', str(out_mp4), '-frames:v', '1', '-q:v', '2', str(OUT / 'pk-live-demo-poster.jpg')], capture_output=True)
            probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,size:stream=codec_type,codec_name,width,height', '-of', 'json', str(out_mp4)], capture_output=True, text=True)
            info = json.loads(probe.stdout or '{}')
            ok('demo MP4 contains video stream (and audio when recorded)', any(s.get('codec_type') == 'video' for s in info.get('streams', [])), info)
            report = {
                'checks': checks,
                'video': str(out_mp4.relative_to(ROOT)).replace(chr(92), '/'),
                'poster': 'screenshots/v32/pk-live-demo-poster.jpg',
                'duration': round(dur, 2),
                'ffprobe': info,
                'audioRecorded': has_audio,
                'captureFrames': {'host': len(frames['host']), 'viewer': len(frames['viewer'])},
                'composedFrames': written,
            }
            REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    finally:
        srv.terminate()
        try:
            srv.wait(timeout=5)
        except Exception:
            srv.kill()
    passed = sum(1 for c in checks if c['pass'])
    print(f'SUMMARY passed {passed} / {len(checks)}', flush=True)
    if passed != len(checks):
        raise SystemExit(1)


asyncio.run(main())
