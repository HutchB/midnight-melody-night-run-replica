import asyncio, json, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True,args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':1440,'height':900})
        pg=await ctx.new_page()
        logs=[]; errs=[]
        pg.on('console', lambda m: logs.append(f'[{m.type}] {m.text}'))
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('requestfailed', lambda r: errs.append(f'REQFAIL {r.url}'))
        await pg.goto('http://127.0.0.1:4173/', wait_until='networkidle', timeout=120000)
        await pg.wait_for_function("!document.getElementById('boot')", timeout=90000)
        try:
            await pg.wait_for_function("document.documentElement.dataset.modReady", timeout=30000)
        except Exception as e:
            errs.append('modReady timeout '+str(e))
        await pg.wait_for_timeout(800)
        info=await pg.evaluate("""() => {
          const M=window.__MOD; const F=window.__MM;
          return {
            ready:document.documentElement.dataset.modReady, hasMod:!!M,
            char:M?.gameplay?.activeId, rigs:F.view.hero.rigs.length, selection:F.view.hero.selection,
            rigMap:M?.gameplay?.rigIndexById, eggs:M?.gameplay?.eggs?.length,
            fab: getComputedStyle(document.getElementById('mod-fab')).display,
            page: document.getElementById('mod-root').dataset.page,
            theme:F.view.scene.fog.color.getHexString(), density:F.view.scene.fog.density, exp:F.view.renderer.toneMappingExposure,
            meta: localStorage.getItem('hk.midnight-melody.meta.v2')
          };
        }""")
        print(json.dumps(info,ensure_ascii=False,indent=1))
        await pg.screenshot(path='screenshots/v2-menu.png')
        # open characters
        await pg.click('[data-mod-open=characters]')
        await pg.wait_for_timeout(700)
        await pg.screenshot(path='screenshots/v2-characters.png')
        print('overlay view:', await pg.locator('#mod-overlay').get_attribute('data-view'))
        print('char cards:', await pg.locator('.mod-char-card').count())
        # select moonwing
        await pg.click('.mod-char-card[data-id=moonwing]')
        await pg.wait_for_timeout(1200)
        await pg.screenshot(path='screenshots/v2-characters-moonwing.png')
        st=await pg.evaluate("() => { const F=window.__MM; return {sel:F.view.hero.selection, rigs:F.view.hero.rigs.length, active: window.__MOD.gameplay.activeId, visible:F.view.hero.rigs.map(r=>r.model.visible)} }")
        print('after moonwing:', st)
        print('ERRS', errs[:10])
        print('LOGS', '\n'.join(logs[-12:]))
        await b.close()
asyncio.run(main())
