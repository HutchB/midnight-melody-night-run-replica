import asyncio, sys, os, time
from playwright.async_api import async_playwright
URL='http://127.0.0.1:4173/'
OUT='screenshots'
async def main():
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True,args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        page=await browser.new_page(viewport={'width':1440,'height':900})
        errs=[]
        page.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        page.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
        await page.goto(URL, wait_until='networkidle', timeout=120000)
        await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await page.wait_for_timeout(500)
        await page.click('[data-do=start]')
        t0=time.time(); seen={}
        while time.time()-t0<26:
            pg=await page.locator('#ui').get_attribute('data-page')
            if pg not in seen:
                seen[pg]=time.time()-t0
                await page.screenshot(path=f'{OUT}/seq-{pg}.png')
                print(f'{time.time()-t0:5.1f}s page={pg} text={((await page.locator("#ui").inner_text())[:300]).replace(chr(10)," | ")}')
            # play simple safe strategy: stay center, jump when hud says?
            await page.wait_for_timeout(150)
            if pg=='play':
                # press right/left/jump occasionally to see action
                pass
            if pg=='result':
                break
        await page.screenshot(path=f'{OUT}/seq-final.png')
        print('HTML_RESULT', (await page.locator('#ui').inner_html())[:3000] if seen.get('result') else 'no result')
        print('ERRS', errs[:10])
        await browser.close()
asyncio.run(main())
