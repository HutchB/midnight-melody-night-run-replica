import asyncio, json, os
from playwright.async_api import async_playwright

URL = 'http://127.0.0.1:4173/'
OUT = 'screenshots/qa'
os.makedirs(OUT, exist_ok=True)
os.makedirs('docs', exist_ok=True)
report = {'checks': [], 'errors': [], 'requests': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:300]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:200] if detail else ''), flush=True)


async def shot(page, name):
    await page.screenshot(path=f'{OUT}/{name}.png')


async def page_name(page):
    return await page.locator('#ui').get_attribute('data-page')


async def wait_page(page, name, timeout=20000):
    await page.wait_for_function("(n)=>document.getElementById('ui').dataset.page===n", arg=name, timeout=timeout)


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
            headless=True,
            args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist',
                  '--autoplay-policy=no-user-gesture-required'],
        )
        # bypass_csp only lets Playwright's own wait_for_function evaluate in-page;
        # the production CSP itself is asserted separately in tools/prod-qa.py.
        ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}, accept_downloads=True, bypass_csp=True)
        page = await ctx.new_page()
        page.on('console', lambda m: report['errors'].append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: report['errors'].append('PAGEERR ' + str(e)))
        page.on('request', lambda r: report['requests'].append(r.url))

        await page.goto(URL, wait_until='networkidle', timeout=120000)
        await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await page.wait_for_timeout(600)
        await shot(page, '01-menu')
        ok('boot removed + menu rendered', await page.locator('[data-do=start]').count() == 1)
        ok('audio bank decoded (sound ready)', (await page.locator('[data-do=mute]').first.get_attribute('aria-label')) == '静音'
           and not await page.locator('[data-do=mute]').first.is_disabled())

        # settings + help
        await page.click('[data-do=settings]')
        await wait_page(page, 'settings')
        await page.wait_for_selector('.settings', timeout=15000)
        ok('settings page', await page_name(page) == 'settings')
        await shot(page, '02-settings')
        await page.click('[data-do=quality][data-quality=medium]')
        await page.wait_for_function("()=>document.querySelector('[data-do=quality][data-quality=medium]')?.getAttribute('aria-pressed')==='true'", timeout=15000)
        saved = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1'))")
        ok('quality switch to medium', saved.get('quality') == 'medium', saved.get('quality'))
        await page.click('[data-do=quality][data-quality=high]')
        await page.wait_for_function("()=>document.querySelector('[data-do=quality][data-quality=high]')?.getAttribute('aria-pressed')==='true'", timeout=15000)
        saved = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1'))")
        ok('quality switch to high', saved.get('quality') == 'high', saved.get('quality'))
        await page.click('[data-do=fps]')
        await page.wait_for_selector('output.meter:not([hidden])', timeout=15000)
        await page.wait_for_function("()=>document.querySelector('output.meter')?.textContent.includes('FPS')", timeout=15000)
        ok('fps meter visible', await page.locator('output.meter').is_visible(), await page.locator('output.meter').inner_text())
        await page.click('[data-do=fps]')
        await page.click('[data-do=quality][data-quality=auto]')
        await page.wait_for_function("()=>document.querySelector('.settings small')?.textContent.includes('自动调整')", timeout=15000)
        await page.click('.settings [data-do=help]')
        await wait_page(page, 'help')
        ok('help page from settings', await page_name(page) == 'help')
        await shot(page, '03-help')
        t = await page.locator('#ui').inner_text()
        ok('help lists controls + items', '怎么玩' in t and ('守宫坐骑' in t or '喷气背包' in t))
        await page.click('[data-do=close]')
        await wait_page(page, 'settings')
        ok('back to settings', await page_name(page) == 'settings')
        await page.click('[data-do=close]')
        await wait_page(page, 'menu')
        ok('back to menu', await page_name(page) == 'menu')

        # daily
        await page.wait_for_selector('[data-do=daily]', timeout=15000)
        await page.click('[data-do=daily]')
        await wait_page(page, 'daily')
        await page.wait_for_selector('.letters', timeout=15000)
        ok('daily page', await page_name(page) == 'daily' and '每日集字' in await page.locator('#ui').inner_text())
        await shot(page, '04-daily')
        await page.click('[data-do=close]')
        await wait_page(page, 'menu')

        # look + photo
        await page.wait_for_selector('[data-do=look]', timeout=15000)
        await page.click('[data-do=look]')
        await wait_page(page, 'look')
        await page.wait_for_timeout(600)
        ok('look page', await page_name(page) == 'look')
        await shot(page, '05-look')
        await page.click('[data-do=photo]')
        await wait_page(page, 'photo')
        await page.wait_for_timeout(500)
        ok('photo page', await page_name(page) == 'photo')
        await shot(page, '06-photo')
        await page.click('[data-do=street]')
        await page.click('[data-do=pose]')
        await page.wait_for_timeout(250)
        ok('photo pose toggles', (await page.locator('[data-do=pose]').get_attribute('aria-pressed')) == 'true')
        try:
            async with page.expect_download(timeout=90000) as dl:
                await page.click('[data-do=snap]')
            d = await dl.value
            ok('photo download generated', bool(d.suggested_filename), d.suggested_filename)
        except Exception as e:
            ok('photo download generated', False, e)
        await page.click('header.finder-top [data-do=close]')
        await wait_page(page, 'look')
        ok('back from photo to look', await page_name(page) == 'look')
        await page.click('[data-do=sample][data-id="0"]')
        await page.wait_for_timeout(300)
        await shot(page, '07-look-alt')
        await page.click('.showcase [data-do=buy]')
        await page.wait_for_timeout(500)
        saved = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1'))")
        ok('localStorage persisted look=0', saved and saved.get('look') == 0, saved.get('look') if saved else None)
        await page.click('[data-do=sample][data-id="1"]')
        await page.wait_for_timeout(250)
        await page.click('.showcase [data-do=buy]')
        await page.wait_for_timeout(300)
        saved = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1'))")
        ok('localStorage restored look=1', saved and saved.get('look') == 1, saved.get('look') if saved else None)
        await page.click('header [data-do=close]')
        await wait_page(page, 'menu')

        # board (locked purchase fail)
        await page.wait_for_selector('[data-do=board]', timeout=15000)
        await page.click('[data-do=board]')
        await wait_page(page, 'board')
        await page.wait_for_timeout(500)
        ok('board page', await page_name(page) == 'board')
        await shot(page, '08-board')
        await page.click('[data-do=sample][data-id="1"]')
        await page.wait_for_timeout(300)
        await page.click('.showcase [data-do=buy]')
        await page.wait_for_timeout(300)
        t = await page.locator('.showcase').inner_text()
        ok('insufficient funds message', '还差' in t, t[:120])
        await page.click('[data-do=sample][data-id="0"]')
        await page.wait_for_timeout(200)
        await page.click('[data-do=trial]')
        await page.wait_for_timeout(500)
        await shot(page, '09-board-trial')
        ok('board trial active', (await page.locator('[data-do=trial]').get_attribute('aria-pressed')) == 'true')
        await page.click('[data-do=trial]')
        await page.wait_for_timeout(300)
        await page.click('header [data-do=close]')
        await wait_page(page, 'menu')

        # flight
        await page.wait_for_selector('[data-do=flight]', timeout=15000)
        await page.click('[data-do=flight]')
        await wait_page(page, 'flight')
        await page.wait_for_timeout(500)
        ok('flight page', await page_name(page) == 'flight')
        await shot(page, '10-flight')
        await page.click('[data-do=sample][data-id="1"]')
        await page.wait_for_timeout(400)
        await page.click('.showcase [data-do=buy]')
        await page.wait_for_timeout(400)
        saved = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1'))")
        ok('equip flight partner 1', saved and saved.get('flight') == 1, saved.get('flight') if saved else None)
        await page.click('[data-do=sample][data-id="0"]')
        await page.wait_for_timeout(250)
        await page.click('.showcase [data-do=buy]')
        await page.wait_for_timeout(300)
        await page.click('header [data-do=close]')
        await wait_page(page, 'menu')

        # gameplay + pause + exit + settle
        await page.wait_for_selector('[data-do=start]', timeout=15000)
        await page.click('[data-do=start]')
        await wait_page(page, 'intro', 30000)
        ok('intro state entered', True)
        await shot(page, '11-intro')
        await wait_page(page, 'play', 60000)
        ok('play state entered', True)
        await page.wait_for_timeout(500)
        await shot(page, '12-play')
        hud = await page.locator('#ui').inner_text()
        ok('HUD shows zone/meters/score', '旺角' in hud and ' m' in hud, hud[:80].replace('\n', ' | '))
        await page.keyboard.press('ArrowUp')
        await page.wait_for_timeout(220)
        await page.keyboard.press('ArrowLeft')
        await page.wait_for_timeout(250)
        await shot(page, '13-play-actions')
        await page.keyboard.press('Escape')
        await wait_page(page, 'pause')
        ok('pause page on Escape', await page_name(page) == 'pause')
        await shot(page, '14-pause')
        await page.click('.rest-tools [data-do=help]')
        await wait_page(page, 'help')
        ok('help reachable from pause', await page_name(page) == 'help')
        await page.click('[data-do=close]')
        await wait_page(page, 'pause')
        await page.click('[data-do=exit]')
        await page.wait_for_function("()=>document.querySelector('#ui').innerText.includes('结束这趟夜跑')", timeout=15000)
        ok('exit confirm dialog', '结束这趟夜跑' in await page.locator('#ui').inner_text())
        await shot(page, '15-exit')
        await page.click('[data-do=settle]')
        await wait_page(page, 'menu')
        await page.wait_for_timeout(500)
        ok('settle returns to menu', await page_name(page) == 'menu')
        saved = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.save.v1'))")
        ok('run saved races>=1 and balance>0', saved and saved.get('races', 0) >= 1 and saved.get('balance', 0) > 0,
           f"races={saved.get('races')} balance={saved.get('balance')}")

        # stats + ticket
        await page.wait_for_selector('[data-do=stats]', timeout=15000)
        await page.click('[data-do=stats]')
        await wait_page(page, 'stats')
        await page.wait_for_selector('.lifetime', timeout=15000)
        ok('stats page', await page_name(page) == 'stats' and '累计夜跑' in await page.locator('#ui').inner_text())
        await shot(page, '16-stats')
        if await page.locator('[data-do=trip]').count():
            await page.click('[data-do=trip]')
            await wait_page(page, 'ticket')
            await page.wait_for_timeout(2200)
            ok('ticket page', await page_name(page) == 'ticket')
            await shot(page, '17-ticket')
            await page.click('[data-do=close]')
            await wait_page(page, 'stats')
        else:
            ok('ticket page', False, 'no trip button')
        await page.click('[data-do=close]')
        await wait_page(page, 'menu')

        external = [u for u in report['requests']
                    if u.startswith('http') and not u.startswith(URL)
                    and not u.startswith('blob:') and not u.startswith('data:')]
        ok('no external requests', len(external) == 0, external[:5])
        ok('no console/page errors', len(report['errors']) == 0, report['errors'][:3])
        report['requests'] = sorted(set(u.replace(URL, '/') for u in report['requests'] if u.startswith(URL)))
        await browser.close()
    json.dump(report, open('docs/qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('\nSUMMARY passed', sum(c['pass'] for c in report['checks']), '/', len(report['checks']), 'errors', len(report['errors']))


asyncio.run(main())
