import asyncio, json
from playwright.async_api import async_playwright
URL='http://127.0.0.1:4173/'
async def main():
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True,args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        page=await browser.new_page(viewport={'width':1440,'height':900})
        await page.goto(URL, wait_until='networkidle', timeout=120000)
        await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await page.wait_for_timeout(800)
        btns=await page.locator('#ui button').evaluate_all("els=>els.map(e=>({do:e.dataset.do,text:e.innerText.trim(),cls:e.className,aria:e.getAttribute('aria-label')}))")
        print(json.dumps(btns,ensure_ascii=False,indent=1))
        for key in ['look','board','flight']:
            await page.click(f'[data-do={key}]')
            await page.wait_for_timeout(1400)
            pg=await page.locator('#ui').get_attribute('data-page')
            await page.screenshot(path=f'screenshots/page-{key}.png')
            print('\n###',key,'page=',pg)
            print((await page.locator('#ui').inner_text())[:1200])
            # dump buttons/do inside
            ib=await page.locator('#ui button').evaluate_all("els=>els.map(e=>({do:e.dataset.do,id:e.dataset.id,q:e.dataset.quality,text:e.innerText.trim().slice(0,40),pressed:e.getAttribute('aria-pressed')}))")
            print('BTNS',json.dumps(ib,ensure_ascii=False)[:2000])
            # close
            b=page.locator('#ui [data-do=close]')
            if await b.count(): await b.first.click()
            else: await page.keyboard.press('Escape')
            await page.wait_for_timeout(600)
        await browser.close()
asyncio.run(main())
