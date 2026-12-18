import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4190
BASE = f'http://127.0.0.1:{PORT}'
DATA_DIR = os.path.abspath('tools/_tmp/prod-board')
report = {'checks': [], 'errors': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:400]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:180] if detail else ''), flush=True)


def req(path, method='GET', body=None, headers=None):
    data = json.dumps(body).encode() if body is not None else None
    h = {'content-type': 'application/json', **(headers or {})}
    r = urllib.request.Request(BASE + path, data=data, method=method, headers=h)
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            return resp.status, dict(resp.headers), resp.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


async def main():
    shutil.rmtree(DATA_DIR, ignore_errors=True)
    env = dict(os.environ, PORT=str(PORT), HOST='127.0.0.1', MM_DATA_DIR=DATA_DIR)
    env.pop('MM_QA', None)
    server = subprocess.Popen(['node', 'server.mjs'], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    try:
        for _ in range(50):
            try:
                st, _, _ = req('/api/health')
                if st == 200:
                    break
            except Exception:
                time.sleep(0.2)
        # ── HTTP surface ──────────────────────────────────────────────────
        st, h, html_b = req('/')
        html = html_b.decode('utf-8', 'replace')
        ok('production index served with 200', st == 200 and 'MM-SECURE' in html or 'app.' in html)
        ok('CSP header present', "default-src 'self'" in (h.get('content-security-policy') or '') or "default-src 'self'" in (h.get('Content-Security-Policy') or ''), h.get('content-security-policy') or h.get('Content-Security-Policy'))
        hdr = {k.lower(): v for k, v in h.items()}
        ok('security headers present', hdr.get('x-content-type-options') == 'nosniff' and hdr.get('x-frame-options') == 'DENY' and hdr.get('referrer-policy') == 'no-referrer', {k: hdr.get(k) for k in ('x-content-type-options', 'x-frame-options', 'referrer-policy')})
        ok('production index has SRI + hashed bundle, no dev refs', 'integrity="sha384-' in html and './assets/app.' in html and 'index-Dee0T0XJ' not in html and './mod/' not in html)
        for path in ['/qa.html', '/mod/main.js', '/mod/app.js', '/mod/content.js', '/mod/main.css', '/analysis/app.pretty.js', '/docs/V2_EXTENSION.md', '/README.md', '/mirror/index.html', '/mirror/assets/index-Dee0T0XJ.js', '/server.mjs', '/package.json', '/package-lock.json', '/manifest.json', '/data/leaderboard.json', '/.git/config', '/.gitignore', '/tools/v21-qa.py', '/scripts/verify.mjs', '/assets/index-Dee0T0XJ.js', '/assets/index-Dee0T0XJ.v2.js']:
            st, _, _ = req(path)
            ok(f'blocked {path}', st == 404, st)
        # path traversal attempts
        for path in ['/assets/../docs/V2_EXTENSION.md', '/assets/%2e%2e/docs/V2_EXTENSION.md', '/mod/../docs/V2_EXTENSION.md']:
            st, _, _ = req(path)
            ok(f'blocked traversal {path}', st == 404, st)
        # API CORS closed by default
        st, h, _ = req('/api/health')
        hdr = {k.lower(): v for k, v in h.items()}
        ok('API health 200 & no wildcard CORS', st == 200 and hdr.get('access-control-allow-origin') is None, hdr.get('access-control-allow-origin'))
        st, h, _ = req('/api/health', method='OPTIONS')
        ok('API preflight rejected without MM_ALLOW_ORIGIN', st == 404, st)
        # Rate limit: 25 rapid invalid writes -> 429 after ~20
        codes = []
        for i in range(25):
            st, _, _ = req('/api/scores', 'POST', {'playerId': 'bad', 'score': 1})
            codes.append(st)
        ok('write rate limit returns 429', 429 in codes and codes.count(429) >= 3, {c: codes.count(c) for c in set(codes)})
        # health still allowed while rate-limited
        time.sleep(0.3)
        st, _, _ = req('/api/health')
        ok('health endpoint remains available', st == 200, st)

        # ── Browser: production bundle (no debug globals) ──────────────────
        async with async_playwright() as p:
            browser = await p.chromium.launch(
                executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
                headless=True,
                args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
            )
            # (a) real CSP, no bypass: verify production page boots and inline script is blocked.
            #     Playwright's own wait_for_function uses eval, so only locator/CDP calls here.
            strict = await browser.new_context(viewport={'width': 1280, 'height': 800})
            spage = await strict.new_page()
            serr = []
            spage.on('pageerror', lambda e: serr.append(str(e)))
            await spage.goto(BASE + '/', wait_until='networkidle', timeout=120000)
            await spage.wait_for_selector('.mod-fab-btn', timeout=120000)
            ready_attr = None
            for _ in range(180):
                ready_attr = await spage.locator('html').get_attribute('data-mod-ready')
                if ready_attr:
                    break
                await spage.wait_for_timeout(500)
            ok('real CSP (no bypass): production bundle boots fully', ready_attr == 'true' and await spage.locator('.mod-fab-btn').count() == 5, {'modReady': ready_attr, 'fab': await spage.locator('.mod-fab-btn').count(), 'errors': serr[:2]})
            inline_blocked = False
            try:
                await spage.add_script_tag(content='window.__inlineProbe = 1')
            except Exception:
                inline_blocked = True
            if not inline_blocked:
                await spage.wait_for_timeout(150)
                inline_blocked = (await spage.evaluate("typeof window.__inlineProbe")) == 'undefined'
            ok('real CSP blocks injected inline script', inline_blocked, 'inline script refused/not executed')
            await strict.close()

            ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            page = await ctx.new_page()
            logs = []
            errs = []
            reqs = []
            page.on('console', lambda m: (errs.append(m.text) if m.type == 'error' else logs.append(m.text)))
            page.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
            page.on('request', lambda r: reqs.append(r.url))
            await page.goto(BASE + '/', wait_until='networkidle', timeout=120000)
            await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=90000)
            await page.wait_for_timeout(500)
            globals_info = await page.evaluate("""() => ({
              mm: typeof window.__MM, mod: typeof window.__MOD,
              bridgeKeys: Object.getOwnPropertyNames(globalThis).filter(k => k.toLowerCase().includes('mmbridge') || k === '__mm' || k === '__mod'),
              appReady: document.documentElement.dataset.modReady,
              fab: document.querySelectorAll('.mod-fab-btn').length,
              scripts: [...document.scripts].map(s => s.src).filter(Boolean).map(s => s.split('/').pop()),
              sheets: [...document.styleSheets].map(s => (s.href || '').split('/').pop()).filter(Boolean),
            })""")
            ok('no window.__MM / window.__MOD debug globals in production', globals_info['mm'] == 'undefined' and globals_info['mod'] == 'undefined' and globals_info['bridgeKeys'] == [], globals_info)
            ok('production loads hashed secure js/css only', all(s.startswith('app.') for s in globals_info['scripts']) and all(not s.startswith('main.') for s in globals_info['sheets']), {'scripts': globals_info['scripts'], 'sheets': globals_info['sheets']})
            ok('no /mod/ or dev bundle requests from production page', not any('/mod/' in u or 'index-Dee0T0XJ' in u for u in reqs if u.startswith(BASE)), [u.replace(BASE, '') for u in reqs if ('/mod/' in u or 'index-Dee0T0XJ' in u)][:3])
            await page.screenshot(path='screenshots/prod-menu.png')

            # Character roster + lazy load via UI
            await page.click('[data-mod-open=characters]')
            await page.wait_for_selector('.mod-char-card')
            ok('production roster shows 13 characters', await page.locator('.mod-char-card').count() == 13)
            await page.click('.mod-char-card[data-id=redvan]')
            await page.wait_for_function("()=>[...document.querySelectorAll('.mod-toast')].some(e=>e.textContent.includes('红Van'))", timeout=60000)
            await page.wait_for_timeout(400)
            ok('production lazy character switch works (RedVan)', '红Van' in await page.locator('#mod-char-badge').inner_text())
            try:
                await page.wait_for_selector('.mod-voice-caption.show', timeout=8000)
                cap = await page.locator('#mod-voice-caption').inner_text()
                vreq = [u for u in reqs if u.endswith('/assets/voice-redvan-start.mp3')]
                ok('character voice plays on switch (MP3 + caption)', '红Van到站' in cap and len(vreq) >= 1, {'caption': cap[:100], 'requests': len(vreq)})
            except Exception as e:
                ok('character voice plays on switch (MP3 + caption)', False, str(e)[:160])
            await page.wait_for_timeout(300)
            await page.click('[data-mod-action=voice-preview][data-event=finish]')
            try:
                await page.wait_for_function("()=>document.querySelector('#mod-voice-caption')?.innerText.includes('冰柠檬茶')", timeout=8000)
                await page.wait_for_timeout(1200)
                vreq2 = [u for u in reqs if '/assets/voice-' in u]
                ok('character voice preview button plays finish line', any(u.endswith('/assets/voice-redvan-finish.mp3') for u in vreq2), {'voiceRequests': [u.split('/')[-1] for u in vreq2]})
            except Exception as e:
                ok('character voice preview button plays finish line', False, str(e)[:160])
            ok('character detail exposes voice line & preview controls', await page.locator('.mod-voice-line').count() == 1 and await page.locator('[data-mod-action=voice-preview]').count() == 5)
            await page.click('[data-mod-action=voice-preview][data-event=board]')
            try:
                await page.wait_for_function("()=>document.querySelector('#mod-voice-caption')?.innerText.includes('老司机开护盾')", timeout=8000)
                await page.wait_for_timeout(900)
                vreq3 = [u for u in reqs if '/assets/voice-' in u]
                ok('character board voice interaction plays', any(u.endswith('/assets/voice-redvan-board.mp3') for u in vreq3), {'voiceRequests': [u.split('/')[-1] for u in vreq3][-3:]})
            except Exception as e:
                ok('character board voice interaction plays', False, str(e)[:160])
            await page.click('[data-mod-action=voice-preview][data-event=poke]')
            try:
                await page.wait_for_function("()=>document.querySelector('#mod-voice-caption')?.innerText.includes('安全带')", timeout=8000)
                await page.wait_for_timeout(900)
                vreq4 = [u for u in reqs if '/assets/voice-' in u]
                poked = await page.locator('.mod-char-detail-like.poked').count()
                ok('character poke voice + portrait bounce interaction works', any(u.endswith('/assets/voice-redvan-poke.mp3') for u in vreq4) and poked >= 1, {'voiceRequests': [u.split('/')[-1] for u in vreq4][-3:], 'poked': poked})
            except Exception as e:
                ok('character poke voice + portrait bounce interaction works', False, str(e)[:160])
            await page.click('[data-mod-close]')
            await page.wait_for_timeout(250)

            # Equipment UI
            await page.click('[data-mod-open=equipment]')
            await page.wait_for_selector('.mod-gear-card')
            ok('production equipment shows 10 boards', await page.locator('.mod-gear-card').count() == 10)
            await page.click('[data-mod-action=equip-tab][data-tab=flights]')
            await page.wait_for_timeout(200)
            ok('production equipment shows 10 aircraft', await page.locator('.mod-gear-card').count() == 10)
            await page.click('[data-mod-action=equip-tab][data-tab=items]')
            await page.wait_for_timeout(200)
            ok('production items tab shows 12 entries', await page.locator('.mod-item-card').count() == 12)
            await page.click('[data-mod-close]')
            await page.wait_for_timeout(200)

            # Themes UI
            await page.click('[data-mod-open=themes]')
            await page.wait_for_selector('.mod-theme-card')
            await page.click('.mod-theme-card[data-id=storm]')
            await page.wait_for_timeout(250)
            ok('production theme switch works', (await page.evaluate("document.documentElement.dataset.modTheme")) == 'storm')
            await page.click('.mod-theme-card[data-id=classic]')
            await page.wait_for_timeout(200)
            await page.click('[data-mod-close]')
            await page.wait_for_timeout(200)

            # Shared leaderboard + naming in production
            time.sleep(10.2)  # let API write bucket reset
            await page.click('.mod-fab-btn[data-mod-open=leaderboard]')
            await page.wait_for_selector('.mod-name-onboard', timeout=15000)
            await page.wait_for_selector('.mod-rank-list', timeout=15000)  # wait for initial load re-render to settle
            await page.fill('#mod-nickname', '生产测试员')
            await page.click('[data-mod-action=save-nick]')
            await page.wait_for_selector('.mod-nick-row', timeout=15000)
            # v2.8 naming auto-opens the downloadable save-card; verify and close it
            # so later leaderboard clicks are not intercepted by the overlay.
            try:
                await page.wait_for_selector('.mod-card-layer', timeout=6000)
                card_png = await page.evaluate("document.querySelector('.mod-card-preview img')?.src.startsWith('data:image/png') || false")
                ok('production naming auto-opens downloadable save card', card_png is True, card_png)
                await page.click('[data-mod-action=recover-card-close]')
                await page.wait_for_function("!document.querySelector('.mod-card-layer')", timeout=5000)
            except Exception:
                ok('production naming auto-opens downloadable save card', False, 'card overlay missing')
            await page.wait_for_timeout(400)
            meta = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.meta.v2'))")
            pid = meta['playerId']
            # Submit a score through the browser's own API path, then refresh the board
            sub = await page.evaluate("""async () => {
              const meta = JSON.parse(localStorage.getItem('hk.midnight-melody.meta.v2'));
              const res = await fetch('/api/scores', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({playerId:meta.playerId, name:'生产测试员', runId:'prod-qa-1', character:'redvan', board:'neon', flight:'phoenix', score:2026, meters:260, coins:24, bonus:16})});
              return await res.json();
            }""")
            ok('production bundle can submit to shared API', sub.get('ok') is True and sub.get('rankWeek') == 1, sub)
            await page.click('[data-mod-action=refresh-board]')
            await page.wait_for_function("()=>document.querySelector('.mod-rank-list')?.innerText.includes('生产测试员')", timeout=15000)
            ok('production leaderboard shows shared player entry', '生产测试员' in await page.locator('.mod-rank-list').inner_text())
            await page.click('.mod-tabs button[data-scope=me]')
            await page.wait_for_selector('.mod-my-stats', timeout=15000)
            ok('production personal records tab works', '我的夜跑档案' in await page.locator('.mod-panel-board').inner_text())
            await page.screenshot(path='screenshots/prod-leaderboard.png')
            await page.click('[data-mod-close]')
            await page.wait_for_timeout(200)

            # Start a run to verify CSP doesn't block gameplay boot / audio
            await page.click('[data-do=start]')
            await page.wait_for_function("document.getElementById('ui').dataset.page==='intro'", timeout=30000)
            ok('production run reaches intro (CSP + secure bundle OK)', True)
            await page.screenshot(path='screenshots/prod-intro.png')

            ok('no console errors / page errors in production', len(errs) == 0, errs[:4])
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    json.dump(report, open('docs/prod-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f"\nSUMMARY passed {sum(c['pass'] for c in report['checks'])} / {len(report['checks'])} errors {len(report.get('errors', []))}")


asyncio.run(main())
