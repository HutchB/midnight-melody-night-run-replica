import asyncio, time, sys
from playwright.async_api import async_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
OUT=sys.argv[2] if len(sys.argv)>2 else 'screenshots'
async def main():
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True,args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        page=await browser.new_page(viewport={'width':1440,'height':900})
        errs=[]
        page.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        page.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
        await page.goto(URL, wait_until='networkidle', timeout=120000)
        await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await page.wait_for_timeout(400)
        await page.click('[data-do=start]')
        t0=time.time(); seen={}; last=None
        while time.time()-t0<55:
            pg=await page.locator('#ui').get_attribute('data-page')
            if pg!=last:
                last=pg; seen[pg]=time.time()-t0
                await page.screenshot(path=f'{OUT}/run-{pg}.png')
                print(f'{time.time()-t0:5.1f}s page={pg} text={((await page.locator("#ui").inner_text())[:500]).replace(chr(10)," | ")}', flush=True)
                if pg=='play':
                    # basic safe lane demo: jump once, roll once, switch lane and back
                    await page.wait_for_timeout(300); await page.keyboard.press('ArrowUp')
                    await page.wait_for_timeout(700); await page.keyboard.press('ArrowLeft')
                    await page.wait_for_timeout(500); await page.keyboard.press('ArrowDown')
                    await page.wait_for_timeout(700); await page.keyboard.press('ArrowRight')
                if pg=='result':
                    await page.wait_for_timeout(1200)
                    await page.screenshot(path=f'{OUT}/run-result-settled.png')
                    print('RESULT_HTML', (await page.locator('#ui').inner_html())[:3500])
                    break
            await page.wait_for_timeout(120)
        print('SEEN', seen)
        print('ERRS', errs[:20])
        await browser.close()
asyncio.run(main())
