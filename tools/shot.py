import asyncio, sys, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv)>1 else 'https://midnight-melody-night-run.jaoz9657.chatgpt.site/'
OUT = sys.argv[2] if len(sys.argv)>2 else 'screenshots/live.png'

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', headless=True, args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        page = await browser.new_page(viewport={'width':1440,'height':900}, device_scale_factor=1)
        logs=[]
        page.on('console', lambda m: logs.append(f'[{m.type}] {m.text}'))
        page.on('pageerror', lambda e: logs.append(f'[pageerror] {e}'))
        page.on('requestfailed', lambda r: logs.append(f'[reqfail] {r.url} {r.failure}'))
        await page.goto(URL, wait_until='networkidle', timeout=120000)
        try:
            await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        except Exception as e:
            logs.append('[boot] '+str(e))
        await page.wait_for_timeout(1500)
        await page.screenshot(path=OUT)
        print('TITLE', await page.title())
        print('UI', (await page.locator('#ui').inner_text())[:1000])
        print('HTML', (await page.locator('#ui').inner_html())[:2500])
        print('LOGS', '\n'.join(logs[:30]))
        await browser.close()

asyncio.run(main())
