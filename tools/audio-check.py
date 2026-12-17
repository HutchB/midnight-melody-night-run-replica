import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True,args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        pg=await b.new_page(viewport={'width':1440,'height':900})
        logs=[]; pg.on('console', lambda m: logs.append(f'[{m.type}] {m.text}'))
        await pg.goto('http://127.0.0.1:4173/', wait_until='networkidle', timeout=120000)
        await pg.wait_for_function("!document.getElementById('boot')", timeout=90000)
        await pg.wait_for_timeout(1200)
        btn=pg.locator('[data-do=mute]').first
        print('mute aria-label:', await btn.get_attribute('aria-label'), 'disabled:', await btn.is_disabled())
        print('wav resource:', await pg.evaluate("performance.getEntriesByType('resource').filter(e=>e.name.includes('night-foley')).map(e=>({name:e.name.split('/').pop(),bytes:e.transferSize,duration:Math.round(e.duration)}))"))
        await pg.click('[data-do=settings]'); await pg.wait_for_selector('.settings')
        print('settings sound row:', (await pg.locator('.settings [data-do=mute]').inner_text()).strip(), 'checked:', await pg.locator('.settings [data-do=mute]').get_attribute('aria-checked'))
        print('sound logs:', [x for x in logs if '声音' in x or 'audio' in x.lower() or 'Audio' in x][:5])
        await b.close()
asyncio.run(main())
