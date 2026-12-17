import asyncio, json
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(
            executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
            headless=True,
            args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
        )
        ctx = await b.new_context(viewport={'width': 1440, 'height': 900})
        pg = await ctx.new_page()
        logs = []
        errs = []
        pg.on('console', lambda m: logs.append(f'[{m.type}] {m.text}') if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://127.0.0.1:4173/', wait_until='networkidle', timeout=120000)
        await pg.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=90000)
        await pg.wait_for_timeout(500)
        print('fab buttons:', await pg.locator('.mod-fab-btn').count())
        await pg.screenshot(path='screenshots/v21-menu.png')
        # characters
        await pg.click('[data-mod-open=characters]')
        await pg.wait_for_selector('.mod-char-card')
        print('char cards:', await pg.locator('.mod-char-card').count())
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='screenshots/v21-characters.png')
        await pg.click('.mod-char-card[data-id=redvan]')
        await pg.wait_for_function("window.__MOD.gameplay.rigIndexFor('redvan') !== null", timeout=60000)
        await pg.wait_for_timeout(500)
        info = await pg.evaluate("({sel:window.__MM.view.hero.selection, active:window.__MOD.gameplay.activeId, rigs:window.__MM.view.hero.rigs.length})")
        print('redvan selected:', info)
        await pg.screenshot(path='screenshots/v21-character-redvan.png')
        await pg.click('[data-mod-close]')
        await pg.wait_for_timeout(400)
        # equipment
        await pg.click('[data-mod-open=equipment]')
        await pg.wait_for_selector('.mod-gear-card')
        print('boards:', await pg.locator('.mod-gear-card').count())
        await pg.wait_for_timeout(600)
        await pg.screenshot(path='screenshots/v21-equipment-boards.png')
        await pg.click('[data-mod-action=equip-tab][data-tab=flights]')
        await pg.wait_for_timeout(400)
        print('flights:', await pg.locator('.mod-gear-card').count())
        await pg.screenshot(path='screenshots/v21-equipment-flights.png')
        await pg.click('[data-mod-action=equip-tab][data-tab=items]')
        await pg.wait_for_timeout(400)
        print('items:', await pg.locator('.mod-item-card').count())
        await pg.screenshot(path='screenshots/v21-equipment-items.png')
        await pg.click('[data-mod-close]')
        await pg.wait_for_timeout(300)
        # leaderboard
        await pg.click('[data-mod-open=leaderboard]')
        await pg.wait_for_selector('.mod-name-onboard', timeout=15000)
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='screenshots/v21-leaderboard-onboard.png')
        print('onboard text:', (await pg.locator('.mod-name-onboard').inner_text()).replace('\n', ' | ')[:160])
        await pg.fill('#mod-nickname', '阿明')
        await pg.click('[data-mod-action=save-nick]')
        await pg.wait_for_selector('.mod-nick-row', timeout=15000)
        await pg.wait_for_timeout(700)
        print('nick:', await pg.evaluate("window.__MOD.store.getNickname()"))
        await pg.screenshot(path='screenshots/v21-leaderboard-empty.png')
        print('ERRS', errs[:8])
        print('LOGS', '\n'.join([x for x in logs if 'GPU stall' not in x and 'KHR_parallel' not in x][:12]))
        await b.close()


asyncio.run(main())
