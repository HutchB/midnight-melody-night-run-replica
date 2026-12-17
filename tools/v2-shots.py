import asyncio, json
from playwright.async_api import async_playwright

INIT = """
(() => {
  const d=new Date(); const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
  const day=t.getUTCDay()||7; t.setUTCDate(t.getUTCDate()+4-day);
  const ys=new Date(Date.UTC(t.getUTCFullYear(),0,1));
  const week=t.getUTCFullYear()+'-W'+String(Math.ceil(((t-ys)/86400000+1)/7)).padStart(2,'0');
  const entries=[
    {id:'you-demo-1',name:'夜跑大王',you:true,week,day:'20261217',ts:Date.now(),date:'12-17',character:'moonwing',board:1,flight:0,score:18420,meters:792,coins:112,bonus:152},
    {id:'you-demo-2',name:'夜跑大王',you:true,week,day:'20261215',ts:Date.now()-86400000,date:'12-15',character:'chacha',board:2,flight:0,score:9360,meters:431,coins:64,bonus:84}
  ];
  localStorage.setItem('hk.midnight-melody.leaderboard.v2', JSON.stringify({version:2,weekKey:week,entries,allTimeBest:18420,updatedAt:Date.now()}));
})();
"""

async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True,args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        ctx=await b.new_context(viewport={'width':1440,'height':900})
        await ctx.add_init_script(INIT)
        pg=await ctx.new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:4173/', wait_until='networkidle', timeout=120000)
        await pg.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=90000)
        await pg.wait_for_timeout(600)
        await pg.click('[data-mod-open=leaderboard]')
        await pg.wait_for_selector('.mod-rank-row.you')
        await pg.wait_for_timeout(1200)
        await pg.screenshot(path='screenshots/v2/06-leaderboard.png')
        print('you rows:', await pg.locator('.mod-rank-row.you').count())
        await pg.click('.mod-tabs button[data-scope=character]')
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='screenshots/v2/06b-leaderboard-character-cup.png')
        await pg.click('[data-mod-close]')
        # mobile: menu + character overlay
        ctx2=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
        pg2=await ctx2.new_page(); errs2=[]
        pg2.on('pageerror', lambda e: errs2.append(str(e)))
        await pg2.goto('http://127.0.0.1:4173/', wait_until='networkidle', timeout=120000)
        await pg2.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=90000)
        await pg2.wait_for_timeout(700)
        await pg2.screenshot(path='screenshots/v2-mobile-menu.png')
        await pg2.tap('[data-mod-open=characters]')
        await pg2.wait_for_selector('.mod-char-card')
        await pg2.wait_for_timeout(900)
        await pg2.screenshot(path='screenshots/v2-mobile-characters.png')
        await pg2.tap('.mod-char-card[data-id=moonwing]')
        await pg2.wait_for_timeout(700)
        await pg2.tap('[data-mod-close]')
        await pg2.wait_for_timeout(500)
        await pg2.screenshot(path='screenshots/v2-mobile-moonwing.png')
        print('mobile ok, errs:', errs+errs2)
        await b.close()
asyncio.run(main())
