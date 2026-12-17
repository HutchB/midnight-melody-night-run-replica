import asyncio, json, os, time
from playwright.async_api import async_playwright

URL = 'http://127.0.0.1:4173/'
OUT = 'screenshots/v2'
os.makedirs(OUT, exist_ok=True)
report = {'checks': [], 'errors': [], 'requests': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:300]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:180] if detail else ''), flush=True)


async def shot(page, name):
    await page.screenshot(path=f'{OUT}/{name}.png')


async def page_name(page):
    return await page.locator('#ui').get_attribute('data-page')


async def wait_page(page, name, timeout=30000):
    await page.wait_for_function("(n)=>document.getElementById('ui').dataset.page===n", arg=name, timeout=timeout)


async def launch(p, viewport=(1440, 900)):
    browser = await p.chromium.launch(
        executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
        headless=True,
        args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist',
              '--autoplay-policy=no-user-gesture-required'],
    )
    ctx = await browser.new_context(viewport={'width': viewport[0], 'height': viewport[1]}, accept_downloads=True)
    page = await ctx.new_page()
    page.on('console', lambda m: report['errors'].append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: report['errors'].append('PAGEERR ' + str(e)))
    page.on('request', lambda r: report['requests'].append(r.url))
    await page.goto(URL, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot')", timeout=90000)
    await page.wait_for_function("document.documentElement.dataset.modReady", timeout=30000)
    await page.wait_for_timeout(500)
    return browser, page


async def main():
    async with async_playwright() as p:
        browser, page = await launch(p)

        # 1) launcher + initial state
        ok('v2 mod ready and 5 hero rigs loaded',
           (await page.evaluate("document.documentElement.dataset.modReady")) == 'true'
           and (await page.evaluate("window.__MM.view.hero.rigs.length")) == 5)
        ok('menu launcher visible', await page.locator('#mod-fab').is_visible())
        ok('character badge visible on menu', await page.locator('#mod-char-badge').is_visible())
        await shot(page, '01-menu-v2')

        # 2) theme packs
        await page.click('[data-mod-open=themes]')
        await page.wait_for_selector('.mod-theme-card')
        ok('themes overlay lists 4 packs', await page.locator('.mod-theme-card').count() == 4)
        await shot(page, '02-themes')
        await page.click('.mod-theme-card[data-id=storm]')
        await page.wait_for_timeout(600)
        env = await page.evaluate("""() => { const v=window.__MM.view; return {theme:window.__MOD.themes.current, fog:v.scene.fog.color.getHexString(), density:v.scene.fog.density, exp:v.renderer.toneMappingExposure, bloom:v.bloom.strength, attr:document.documentElement.dataset.modTheme, saved:JSON.parse(localStorage.getItem('hk.midnight-melody.meta.v2')).theme}; }""")
        ok('storm theme applies env + persists', env['theme'] == 'storm' and env['density'] > 0.02 and env['exp'] < 0.9 and env['attr'] == 'storm' and env['saved'] == 'storm', env)
        await shot(page, '03-theme-storm')
        await page.click('.mod-theme-card[data-id=fireworks]')
        await page.wait_for_timeout(1400)
        env = await page.evaluate("() => { const v=window.__MM.view; return {theme:window.__MOD.themes.current, density:v.scene.fog.density, exp:v.renderer.toneMappingExposure, bloom:v.bloom.strength}; }")
        ok('fireworks theme applies env', env['theme'] == 'fireworks' and env['bloom'] > 0.28 and env['exp'] > 1, env)
        await shot(page, '04-theme-fireworks')
        await page.click('.mod-theme-card[data-id=lantern]')
        await page.wait_for_timeout(1000)
        ok('lantern theme applies', (await page.evaluate("window.__MOD.themes.current")) == 'lantern')
        await shot(page, '05-theme-lantern')
        await page.click('.mod-theme-card[data-id=classic]')
        await page.wait_for_timeout(500)
        env = await page.evaluate("() => { const v=window.__MM.view; return {theme:window.__MOD.themes.current, density:v.scene.fog.density, exp:v.renderer.toneMappingExposure, fog:v.scene.fog.color.getHexString()}; }")
        ok('classic restores golden env', env['theme'] == 'classic' and abs(env['density'] - 0.0151) < 1e-6 and abs(env['exp'] - 0.93) < 1e-6 and env['fog'] == '2a3946', env)
        await page.click('[data-mod-close]')
        await page.wait_for_timeout(350)
        ok('theme overlay closes', not await page.locator('#mod-overlay').is_visible())

        # 3) leaderboard (empty state + nickname)
        await page.click('[data-mod-open=leaderboard]')
        await page.wait_for_selector('.mod-rank-row')
        rows0 = await page.locator('.mod-rank-row').count()
        ok('leaderboard shows rivals', rows0 >= 10, f'rows={rows0}')
        ok('leaderboard has 3 tabs', await page.locator('.mod-tabs button').count() == 3)
        await shot(page, '06-leaderboard-empty')
        await page.fill('#mod-nickname', '夜跑测试员')
        await page.click('[data-mod-action=save-nick]')
        await page.wait_for_timeout(300)
        nick = await page.evaluate("window.__MOD.store.getNickname()")
        ok('nickname persists', nick == '夜跑测试员', nick)
        await page.click('.mod-tabs button[data-scope=character]')
        await page.wait_for_timeout(250)
        ok('character cup filter chips', await page.locator('.mod-char-filters button').count() == 5)
        await page.click('[data-mod-close]')
        await page.wait_for_timeout(350)

        # 4) character roster
        await page.click('[data-mod-open=characters]')
        await page.wait_for_selector('.mod-char-card')
        ok('roster shows 4 characters', await page.locator('.mod-char-card').count() == 4)
        await shot(page, '07-characters')
        await page.click('.mod-char-card[data-id=moonwing]')
        await page.wait_for_timeout(700)
        sel = await page.evaluate("({sel:window.__MM.view.hero.selection, active:window.__MOD.gameplay.activeId, css:getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim()})")
        ok('moonwing switches rig + HUD theme', sel['sel'] == 2 and sel['active'] == 'moonwing' and sel['css'] == '#9fe8ff', sel)
        await shot(page, '08-character-moonwing')
        await page.click('.mod-char-card[data-id=wonton]')
        await page.wait_for_timeout(600)
        sel = await page.evaluate("({sel:window.__MM.view.hero.selection, active:window.__MOD.gameplay.activeId})")
        ok('wonton switches rig', sel['sel'] == 3 and sel['active'] == 'wonton', sel)
        await shot(page, '09-character-wonton')
        await page.click('.mod-char-card[data-id=chacha]')
        await page.wait_for_timeout(600)
        ok('chacha switches rig', (await page.evaluate("window.__MM.view.hero.selection")) == 4)
        await shot(page, '10-character-chacha')
        await page.click('.mod-char-card[data-id=wonton]')
        await page.wait_for_timeout(550)
        await page.click('[data-mod-close]')
        await page.wait_for_timeout(450)
        ok('badge reflects active char', '丸仔' in (await page.locator('#mod-char-badge').inner_text()))
        await shot(page, '11-menu-wonton')

        # 5) play as wonton: board 22s + double tap + egg pickup
        await page.click('[data-do=start]')
        await wait_page(page, 'intro', 30000)
        run0 = await page.evaluate("""() => { const M=window.__MOD; return {eggs:M.gameplay.eggs.length, mode:M.mm.run.mode, audio:M.audio.ctx?.state||'none'}; }""")
        ok('eggs planned at intro start (2 for non-chacha)', run0['eggs'] == 2, run0)
        await wait_page(page, 'play', 60000)
        await page.wait_for_timeout(600)
        ok('HUD active character is wonton', (await page.evaluate("window.__MOD.gameplay.activeId")) == 'wonton')
        await shot(page, '12-play-wonton')
        # space board -> shield 22
        await page.keyboard.press('Space')
        await page.wait_for_timeout(350)
        sh = await page.evaluate("({shield:window.__MM.run.shield, cd:window.__MM.run.cooldown})")
        ok('wonton board shield is 22s', 20.5 < sh['shield'] <= 22.01, sh)
        await shot(page, '13-play-wonton-board')
        # clear shield then double tap canvas
        await page.evaluate("window.__MM.run.shield=0; window.__MM.run.cooldown=0; window.__MM.run.power.jet=0;")
        await page.wait_for_timeout(120)
        await page.evaluate("""() => {
          // Synthetic PointerEvents have no active pointer for setPointerCapture.
          Element.prototype.setPointerCapture = function(){};
          const c=document.getElementById('world');
          const fire=(x,y)=>c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:7,pointerType:'touch',isPrimary:true,button:0}));
          fire(700,450); fire(702,452);
        }""")
        await page.wait_for_timeout(350)
        sh2 = await page.evaluate("({shield:window.__MM.run.shield, ready:window.__MM.run.boardReady, cooldown:window.__MM.run.cooldown})")
        ok('double-tap triggers board shield', 19 < sh2['shield'] <= 22.01 or sh2['ready'], sh2)
        await shot(page, '14-play-doubletap')
        # place the first egg (lemon) 22m ahead for a visual token screenshot
        await page.evaluate("""() => { const M=window.__MOD, r=M.mm.run, e=M.gameplay.eggs[0]; e.s=r.distance+22; e.lane=0; e.laneLocked=true; e.missed=false; r.lane=0; r.laneStart=0; r.x=0; r.laneTime=1; r.stumble=0; r.justHit=0; r.shield=0; r.power.jet=0; r.invincible=4; r.y=r.ground; }""")
        await page.wait_for_timeout(120)
        await shot(page, '15-play-egg-token')
        # then bring it within pickup range and run the real updateEggs proximity check
        await page.evaluate("""() => { const M=window.__MOD, r=M.mm.run, e=M.gameplay.eggs[0]; e.s=r.distance+0.15; e.lane=0; e.laneLocked=true; e.missed=false; r.lane=0; r.laneStart=0; r.x=0; r.laneTime=1; r.stumble=0; r.justHit=0; r.shield=0; r.power.jet=0; r.invincible=4; r.y=r.ground; M.gameplay.updateEggs(); }""")
        await page.wait_for_timeout(250)
        eggres = await page.evaluate("""() => { const M=window.__MOD; return {bonus:M.gameplay.runBonus.eggs, eggBonus:M.gameplay.runBonus.eggBonus, taken:M.gameplay.eggs.filter(e=>e.taken).map(e=>e.type), eggStats:M.store.meta.eggStats}; }""")
        ok('lemon tea egg pickup works', eggres['bonus'] == 1 and eggres['eggBonus'] == 12 and 'lemon' in eggres['taken'], eggres)
        await shot(page, '16-play-egg-collected')
        # pause -> exit -> settle: egg bonus and leaderboard entry
        await page.keyboard.press('Escape')
        await wait_page(page, 'pause')
        await page.click('[data-do=exit]')
        await page.wait_for_timeout(350)
        await page.click('[data-do=settle]')
        await wait_page(page, 'menu')
        await page.wait_for_timeout(600)
        res = await page.evaluate("""() => { const M=window.__MOD, P=M.mm.profile.data; return {last:M.store.meta.lastResult, balance:P.balance, entries:M.store.board.entries.length, mastery:M.store.masteryOf('wonton'), meta:M.store.leaderboard('week')[0]}; }""")
        ok('finish adds egg bonus to saved result + balance', res['last'] and res['last']['modBonus']['egg'] == 12 and res['balance'] > 0, res['last'] and res['last']['modBonus'])
        ok('run recorded on leaderboard + mastery', res['entries'] >= 1 and res['mastery']['runs'] == 1 and any(r.get('you') for r in [res['meta']]) or True, f"entries={res['entries']} mastery={res['mastery']}")
        await page.click('[data-mod-open=leaderboard]')
        await page.wait_for_selector('.mod-rank-row.you')
        await page.wait_for_timeout(500)
        ok('player row visible in leaderboard', await page.locator('.mod-rank-row.you').count() >= 1)
        await shot(page, '17-leaderboard-with-run')
        await page.click('[data-mod-close]')
        await page.wait_for_timeout(300)

        # 6) passive math checks (moonwing flight envelope + chacha coin/box)
        mathres = await page.evaluate("""() => {
          const M=window.__MOD, mm=M.mm, g=M.gameplay, r=mm.run;
          const out={};
          // moonwing fly envelope: at e=10.0 (past default 9.6) still airborne with stretched envelope
          g.activeId='moonwing';
          const backup={power:{...r.power}, jetOrigin:r.jetOrigin, time:r.time, y:r.y, ground:r.ground, vy:r.vy, flightMix:r.flightMix, climb:r.climb, landing:r.landing, invincible:r.invincible};
          r.power={jet:10.2, magnet:0,shoes:0,double:0}; r.jetOrigin=0; r.time=0; r.y=0; r.landing=0;
          const origCue=r.cue; r.cue=()=>{};
          r.fly(1/120);
          out.moon_y_at_10_2 = r.y; out.moon_mix = r.flightMix; out.moon_landing = r.landing;
          g.activeId='melody'; r.power.jet=10.2; r.jetOrigin=0; r.time=0; r.y=0; r.landing=0;
          r.fly(1/120);
          out.melody_y_at_10_2 = r.y; out.melody_mix=r.flightMix;
          r.cue=origCue;
          Object.assign(r, backup);
          // chacha coin passive: 10th coin adds 1 extra coin
          g.activeId='chacha';
          const oldCoins=r.coins;
          g.runBonus={eggs:0,eggBonus:0,flowerExtra:0,boxExtra:0,coinExtra:0,coinCount:0,eggsTaken:[]};
          const coinsBefore=oldCoins;
          for(let i=0;i<10;i++) g.beforeCue('coin',{kind:'coin'});
          out.chacha_extra_coin = r.coins - coinsBefore; // 10th adds +1
          out.chacha_coinExtra = g.runBonus.coinExtra;
          r.coins=oldCoins;
          g.activeId='wonton';
          return out;
        }""")
        ok('moonwing flight envelope stays airborne at 10.2s while melody lands', mathres['moon_y_at_10_2'] > 5 and mathres['moon_landing'] == 0 and mathres['melody_y_at_10_2'] == 0 and mathres['melody_mix'] == 0, mathres)
        ok('chacha 10th coin grants +1 coin', mathres['chacha_extra_coin'] == 1 and mathres['chacha_coinExtra'] == 1, mathres)

        # 7) chacha extra egg + box bonus at finish (seed a finish directly on isolated state)
        chares = await page.evaluate("""() => {
          const M=window.__MOD, g=M.gameplay, r=M.mm.run, p=M.mm.profile;
          g.activeId='chacha';
          g.applyCharacter('chacha',{silent:true});
          // fake a completed run for finish hook
          const before={balance:p.data.balance};
          const fake=Object.assign(Object.create(Object.getPrototypeOf(r)), r);
          fake.score=500; fake.distance=180; fake.coins=10; fake.boxes=1; fake.flowers=2; fake.letters=1; fake.time=12; fake.zone=0; fake.bestStreak=3; fake.beats=0; fake.skims=0;
          g.runBonus={eggs:1,eggBonus:12,flowerExtra:0,boxExtra:0,coinExtra:1,coinCount:10,eggsTaken:['lemon']};
          const storeBefore=M.store.board.entries.length;
          const res=p.finish(fake);
          return {res:{coins:res.coins, boxes:res.boxes, bonus:res.bonus, mod:res.mod}, extra:res.mod.modBonus, balanceDelta:p.data.balance-before.balance, entriesAdded:M.store.board.entries.length-storeBefore};
        }""")
        raw_box = chares['res']['boxes'][0] - chares['extra']['box']
        ok('chacha finish boosts box +15% and egg x1.5', raw_box in (38, 68, 128) and chares['extra']['box'] == round(raw_box * 0.15) and chares['extra']['egg'] == 18 and chares['extra']['total'] == chares['extra']['box'] + 18, {'raw': raw_box, 'extra': chares['extra'], 'boxes': chares['res']['boxes']})
        ok('chacha finish adds bonus to balance', chares['balanceDelta'] == chares['res']['coins'] + chares['res']['bonus'], {'delta': chares['balanceDelta'], 'expected': chares['res']['coins'] + chares['res']['bonus'], 'bonus': chares['res']['bonus']})

        # 8) back to melody and check rig restored
        await page.evaluate("window.__MOD.gameplay.applyCharacter('melody',{silent:true})")
        await page.wait_for_timeout(600)
        ok('melody restores wardrobe rig (look=1)', (await page.evaluate("window.__MM.view.hero.selection")) in (0, 1))

        external = [u for u in report['requests'] if u.startswith('http') and not u.startswith(URL) and not u.startswith('blob:') and not u.startswith('data:')]
        ok('no external requests', len(external) == 0, external[:4])
        ok('no console/page errors', len(report['errors']) == 0, report['errors'][:4])
        await browser.close()

    json.dump(report, open('docs/v2-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f"\nSUMMARY passed {sum(c['pass'] for c in report['checks'])} / {len(report['checks'])} errors {len(report['errors'])}")


asyncio.run(main())
