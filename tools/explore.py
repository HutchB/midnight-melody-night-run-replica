import asyncio, sys, json, os
from playwright.async_api import async_playwright
URL = 'https://midnight-melody-night-run.jaoz9657.chatgpt.site/'
OUT = 'screenshots'

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', headless=True, args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        page = await browser.new_page(viewport={'width':1440,'height':900}, device_scale_factor=1)
        reqs=set(); logs=[]
        page.on('request', lambda r: reqs.add(r.url))
        page.on('console', lambda m: logs.append(f'[{m.type}] {m.text}') if m.type in ('error',) else None)
        page.on('pageerror', lambda e: logs.append(f'[pageerror] {e}'))
        await page.goto(URL, wait_until='networkidle', timeout=120000)
        await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await page.wait_for_timeout(800)
        # settings
        await page.click('[data-do=settings]')
        await page.wait_for_timeout(500)
        await page.screenshot(path=f'{OUT}/live-settings.png')
        print('SETTINGS TEXT:\n', (await page.locator('#ui').inner_text())[:2000])
        print('SETTINGS HTML:\n', (await page.locator('#ui').inner_html())[:3500])
        await page.click('[data-do=close]')
        await page.wait_for_timeout(200)

        # start
        await page.click('[data-do=start]')
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f'{OUT}/live-play1.png')
        print('PLAY PAGE:', await page.locator('#ui').get_attribute('data-page'))
        print('PLAY TEXT:\n', (await page.locator('#ui').inner_text())[:1600])
        print('PLAY HTML:\n', (await page.locator('#ui').inner_html())[:4000])
        await page.wait_for_timeout(2500)
        await page.screenshot(path=f'{OUT}/live-play2.png')
        print('after 2.5s:', (await page.locator('#ui').inner_text())[:1000])
        print('REQS:', '\n'.join(sorted(reqs)))
        print('LOGS:', '\n'.join(logs[:20]))
        await browser.close()
asyncio.run(main())
