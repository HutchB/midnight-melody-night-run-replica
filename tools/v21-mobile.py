import asyncio
from playwright.async_api import async_playwright

URL = 'http://127.0.0.1:4173/'


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(
            executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
            headless=True,
            args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until='networkidle', timeout=120000)
        await pg.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=90000)
        await pg.wait_for_timeout(600)
        print('fab count:', await pg.locator('.mod-fab-btn').count(), 'visible:', await pg.locator('#mod-fab').is_visible())
        await pg.screenshot(path='screenshots/v21-mobile-menu.png')
        await pg.tap('[data-mod-open=characters]')
        await pg.wait_for_selector('.mod-char-card')
        await pg.wait_for_timeout(400)
        await pg.screenshot(path='screenshots/v21-mobile-characters.png')
        await pg.tap('.mod-char-card[data-id=star]')
        await pg.wait_for_function("window.__MOD.gameplay.rigIndexFor('star') !== null", timeout=60000)
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='screenshots/v21-mobile-star.png')
        await pg.tap('[data-mod-close]')
        await pg.wait_for_timeout(350)
        await pg.tap('[data-mod-open=equipment]')
        await pg.wait_for_selector('.mod-gear-card')
        await pg.wait_for_timeout(400)
        print('mobile boards:', await pg.locator('.mod-gear-card').count())
        await pg.screenshot(path='screenshots/v21-mobile-equipment.png')
        await pg.tap('[data-mod-action=equip-tab][data-tab=items]')
        await pg.wait_for_timeout(350)
        await pg.screenshot(path='screenshots/v21-mobile-items.png')
        await pg.tap('[data-mod-close]')
        await pg.wait_for_timeout(300)
        await pg.tap('[data-mod-open=leaderboard]')
        await pg.wait_for_selector('.mod-name-onboard', timeout=15000)
        await pg.wait_for_timeout(400)
        await pg.screenshot(path='screenshots/v21-mobile-leaderboard.png')
        await pg.tap('[data-mod-close]')
        await pg.wait_for_timeout(300)
        print('errors:', errs[:5])
        await b.close()


asyncio.run(main())
