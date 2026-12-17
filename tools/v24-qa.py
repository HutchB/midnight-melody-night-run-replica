import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4207
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v24'
DATA_DIR = os.path.abspath('tools/_tmp/v24-board')
report = {'checks': [], 'errors': []}
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:500]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:240] if detail else ''), flush=True)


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
        ok('server boots for v2.4 name tests', health.get('ok') is True and health.get('storage') == 'sqlite', health)

        # ── API: nickname uniqueness ────────────────────────────────────────
        A, B, C = 'p-name-aaa-01', 'p-name-bbb-01', 'p-name-ccc-01'
        st, r = api('/api/profile', 'POST', {'playerId': A, 'name': '夜跑小明'})
        ok('player A claims a nickname', st == 200 and r.get('name') == '夜跑小明', r)
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': '夜跑小明'})
        ok('duplicate nickname rejected with 409 name_taken', st == 409 and r.get('code') == 'name_taken' and '占用' in r.get('error', ''), {'status': st, 'body': r})
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': '  夜跑小明  '})
        ok('duplicate with surrounding spaces rejected', st == 409 and r.get('code') == 'name_taken', {'status': st, 'body': r})
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': '夜 跑 小 明'})
        ok('duplicate ignoring whitespace rejected', st == 409, st)
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': '夜跑小明2'})
        ok('distinct nearby nickname accepted', st == 200 and r.get('name') == '夜跑小明2', r)
        # case / full-width normalization
        st, r = api('/api/profile', 'POST', {'playerId': C, 'name': 'ABC'})
        ok('player C claims ABC', st == 200, r)
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': 'abc'})
        ok('lowercase duplicate rejected (case-insensitive)', st == 409 and r.get('code') == 'name_taken', {'status': st, 'body': r})
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': 'ＡＢＣ'})
        ok('full-width duplicate rejected (NFKC normalized)', st == 409 and r.get('code') == 'name_taken', {'status': st, 'body': r})
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': 'A B C'})
        ok('space-separated duplicate rejected', st == 409, st)
        st, r = api('/api/profile', 'POST', {'playerId': C, 'name': 'abc'})
        ok('owner can change own nickname casing', st == 200 and r.get('name') == 'abc', r)
        # rename frees the old name
        st, r = api('/api/profile', 'POST', {'playerId': A, 'name': '夜跑小红'})
        ok('player A renames to a new free nickname', st == 200 and r.get('name') == '夜跑小红', r)
        st, r = api('/api/profile', 'POST', {'playerId': B, 'name': '夜跑小明'})
        ok('old nickname becomes available after owner renames', st == 200 and r.get('name') == '夜跑小明', r)
        # validation/limits
        st, r = api('/api/profile', 'POST', {'playerId': A, 'name': '   '})
        ok('empty nickname rejected 400', st == 400, st)
        st, r = api('/api/profile', 'POST', {'playerId': A, 'name': '1234567890123456'})
        ok('nickname length capped at 12 chars', st == 200 and len(r.get('name', '')) == 12, r)
        st, r = api('/api/profile', 'POST', {'playerId': A, 'name': '<b>坏人</b>'})
        ok('angle brackets still sanitized', st == 200 and r.get('name') == 'b坏人/b', r)
        st, r = api('/api/profile', 'POST', {'playerId': A, 'name': '夜跑\u200b小红'})
        ok('zero-width characters stripped', st == 200 and r.get('name') == '夜跑小红', r)

        # ── API: scores / saves cannot introduce duplicates ────────────────
        D = 'p-name-score1'
        st, r = api('/api/scores', 'POST', {'playerId': D, 'name': '夜跑小明', 'runId': 'v24-run-1', 'character': 'melody', 'board': 'core0', 'flight': 'core0', 'score': 800, 'meters': 120, 'coins': 5, 'bonus': 0})
        st2, lb = api(f'/api/leaderboard?scope=all&limit=10&playerId={D}')
        names = [e.get('name') for e in lb.get('entries', [])]
        ok('score submission cannot steal an in-use nickname', st == 200 and names.count('夜跑小明') == 1 and names != ['夜跑小明'] or (st == 200 and '夜跑小明' not in names), {'status': st, 'names': names})
        st, sv = api('/api/save', 'POST', {'playerId': 'p-name-save-1', 'rev': 0, 'core': {'best': 10, 'balance': 100}, 'meta': {'version': 3, 'playerId': 'p-name-save-1', 'nickname': '云端独占名', 'nicknameChosen': True}})
        st2, g1 = api('/api/save?playerId=p-name-save-1')
        ok('cloud save accepts a free nickname', st == 200 and g1.get('save', {}).get('meta', {}).get('nickname') == '云端独占名', g1.get('save', {}).get('meta', {}).get('nickname'))
        st, sv2 = api('/api/save', 'POST', {'playerId': 'p-name-save-2', 'rev': 0, 'core': {'best': 5, 'balance': 10}, 'meta': {'version': 3, 'playerId': 'p-name-save-2', 'nickname': '云端独占名', 'nicknameChosen': True}})
        st2, g2 = api('/api/save?playerId=p-name-save-2')
        nm2 = g2.get('save', {}).get('meta', {}).get('nickname')
        ok('cloud save dedupes a taken nickname to unique fallback', st == 200 and sv2.get('nameAdjusted') is True and nm2 and nm2 != '云端独占名' and nm2 != '云端独占名', {'resp': sv2, 'stored': nm2})
        # nickname changes in save from same player remain allowed
        cur_rev = g1.get('rev', 1)
        st, sv3 = api('/api/save', 'POST', {'playerId': 'p-name-save-1', 'rev': cur_rev, 'core': {'best': 10, 'balance': 100}, 'meta': {'version': 3, 'playerId': 'p-name-save-1', 'nickname': '云端独占名改', 'nicknameChosen': True}})
        st2, g3 = api('/api/save?playerId=p-name-save-1')
        ok('cloud save can rename own nickname', st == 200 and g3.get('save', {}).get('meta', {}).get('nickname') == '云端独占名改', g3.get('save', {}).get('meta', {}).get('nickname'))

        # ── Browser: duplicate rejected in UI, valid name saved ─────────────
        api('/api/profile', 'POST', {'playerId': 'p-name-other1', 'name': '占用昵称'})
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            page = await ctx.new_page()
            page.on('pageerror', lambda e: report['errors'].append('PAGEERR ' + str(e)))
            page.on('console', lambda m: report['errors'].append(m.text) if m.type == 'error' and not ('Failed to load resource' in m.text and '409' in m.text) else None)
            await wait_ready(page)
            pid = await page.evaluate("window.__MOD.store.getPlayerId()")
            await page.evaluate("""async () => {
              const M = window.__MOD;
              await M.online.submitRun({runId: 'v24-ui-run-1', character: 'melody', board: 'core0', flight: 'core0', score: 321, meters: 88, coins: 3, bonus: 0});
            }""")
            await page.click('.mod-fab-btn[data-mod-open=leaderboard]')
            await page.wait_for_selector('.mod-name-onboard', timeout=15000)
            await page.wait_for_selector('#mod-nickname', timeout=10000)
            maxlen = await page.locator('#mod-nickname').get_attribute('maxlength')
            ok('nickname input exists with maxlength=12', maxlen == '12', maxlen)
            await page.fill('#mod-nickname', '占用昵称')
            await page.click('[data-mod-action=save-nick]')
            await page.wait_for_selector('.mod-nick-error', timeout=10000)
            err_txt = await page.locator('.mod-nick-error').inner_text()
            pre = await page.evaluate("({chosen: window.__MOD.store.meta.nicknameChosen, nick: window.__MOD.store.getNickname()})")
            ok('duplicate nickname shows inline error and is not saved locally', '已被占用' in err_txt and not pre.get('chosen') and pre.get('nick') == '' and await page.locator('.mod-name-onboard').count() == 1, {'err': err_txt, 'state': pre})
            await page.screenshot(path=f'{OUT}/01-duplicate-name-error.png')
            # valid name succeeds
            await page.fill('#mod-nickname', '我的唯一昵称')
            await page.click('[data-mod-action=save-nick]')
            await page.wait_for_selector('.mod-nick-row', timeout=15000)
            post = await page.evaluate("({chosen: window.__MOD.store.meta.nicknameChosen, nick: window.__MOD.store.getNickname(), err: window.__MOD.ui.nickError})")
            ok('unique nickname accepted, local store and board header update', post.get('chosen') is True and post.get('nick') == '我的唯一昵称' and post.get('err') == '', post)
            await page.wait_for_function("()=>document.querySelector('.mod-nick-name')?.innerText.includes('我的唯一昵称')", timeout=10000)
            ok('leaderboard header reflects the new unique nickname', '我的唯一昵称' in await page.locator('.mod-nick-name').inner_text())
            # second browser/player sees name taken
            st, dup = api('/api/profile', 'POST', {'playerId': pid + '-x2', 'name': '我的唯一昵称'})
            ok('another player cannot take the browser player nickname', st == 409 and dup.get('code') == 'name_taken', {'status': st, 'body': dup})
            await page.screenshot(path=f'{OUT}/02-name-saved.png')
            # cloud save eventually syncs the accepted nickname
            saved = await wait_api(lambda: (lambda r: r if r and r[1].get('save', {}).get('meta', {}).get('nickname') == '我的唯一昵称' else None)(api(f'/api/save?playerId={pid}')), timeout=12)
            ok('accepted nickname syncs into cloud save', bool(saved), saved[1].get('save', {}).get('meta', {}).get('nickname') if saved else None)
            await ctx.close()
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    if report['errors']:
        ok('no console/page errors during v2.4 flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.4 flow', True)
    json.dump(report, open('docs/v24-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
