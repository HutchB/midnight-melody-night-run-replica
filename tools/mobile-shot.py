import asyncio
from playwright.async_api import async_playwright

URL = 'http://127.0.0.1:4173/'


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
            headless=True,
            args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist',
                  '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = await browser.new_context(
            viewport={'width': 390, 'height': 844}, device_scale_factor=2,
            is_mobile=True, has_touch=True, user_agent=(
                'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 '
                '(KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
            ),
        )
        page = await ctx.new_page()
        errs = []
        page.on('pageerror', lambda e: errs.append(str(e)))
        await page.goto(URL, wait_until='networkidle', timeout=120000)
        await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await page.wait_for_timeout(700)
        await page.screenshot(path='screenshots/mobile-menu.png')
        print('menu controls attr:', await page.locator('#ui').get_attribute('data-controls'))
        await page.tap('[data-do=start]')
        await page.wait_for_function("document.getElementById('ui').dataset.page==='play'", timeout=60000)
        await page.wait_for_timeout(500)
        await page.screenshot(path='screenshots/mobile-play.png')
        print('hud:', (await page.locator('#ui').inner_text()).replace('\n', ' | ')[:120])
        print('errors:', errs)
        await browser.close()


asyncio.run(main())
