import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4203
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v23'
DATA_DIR = os.path.abspath('tools/_tmp/v23-board')
report = {'checks': [], 'errors': []}
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:500]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:240] if detail else ''), flush=True)


def api(path, method='GET', body=None, timeout=10):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(URL.rstrip('/') + path, data=data, method=method, headers={'content-type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode())
        except Exception:
            return e.code, {}


async def wait_ready(page, timeout=120000):
    await page.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=timeout)
    await page.wait_for_timeout(350)


async def wait_api(predicate, timeout=10, interval=0.35):
    end = time.time() + timeout
    last = None
    while time.time() < end:
        last = predicate()
        if last:
            return last
        await asyncio.sleep(interval)
    return last


def side(pid, name, character='melody', board='core0', flight='core0'):
    return {'playerId': pid, 'name': name, 'character': character, 'board': board, 'flight': flight}


async def main():
    os.makedirs(OUT, exist_ok=True)
    shutil.rmtree(DATA_DIR, ignore_errors=True)
    env = dict(os.environ, PORT=str(PORT), MM_DATA_DIR=DATA_DIR, HOST='127.0.0.1', MM_QA='1')
    server = subprocess.Popen(['node', 'server.mjs'], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    try:
        for _ in range(60):
            try:
                st, health = api('/api/health')
                if st == 200 and health.get('ok'):
                    break
            except Exception:
                time.sleep(0.2)
        ok('SQLite server boots for v2.3', health.get('ok') is True and health.get('storage') == 'sqlite', health)

        # ── HTTP: 4-player PK room ──────────────────────────────────────────
        H = side('p-v23-host-01', '房主甲', 'melody')
        B = side('p-v23-guest-1', '小美', 'star')
        C = side('p-v23-third-1', '阿强', 'redvan')
        D = side('p-v23-fourth1', '夜莺', 'nightingale')
        E = side('p-v23-fifth-1', '路人戊', 'chacha')
        st, r = api('/api/pk/room', 'POST', {**H, 'maxPlayers': 4})
        code = r.get('room', {}).get('code')
        seed = r.get('room', {}).get('seed')
        ok('4-player room created with maxPlayers=4', st == 200 and len(code or '') == 5 and r['room'].get('maxPlayers') == 4 and r['room'].get('status') == 'waiting' and isinstance(seed, int), {'code': code, 'max': r.get('room', {}).get('maxPlayers')})
        st, j1 = api('/api/pk/join', 'POST', {**B, 'code': code})
        ok('2nd player joins 4p room -> ready (2 min)', st == 200 and j1.get('room', {}).get('status') == 'ready' and len(j1.get('room', {}).get('members', [])) == 2, j1.get('room', {}).get('status'))
        st, j2 = api('/api/pk/join', 'POST', {**C, 'code': code})
        st3, j3 = api('/api/pk/join', 'POST', {**D, 'code': code})
        room = j3.get('room', {})
        ok('4 players can share one 4p room', st == 200 and st3 == 200 and len(room.get('members', [])) == 4 and room.get('seed') == seed and [m['slot'] for m in room.get('members', [])] == ['host', 'guest', 'third', 'fourth'], [m.get('slot') for m in room.get('members', [])])
        st, full = api('/api/pk/join', 'POST', {**E, 'code': code})
        ok('5th player rejected (room full)', st == 409 and full.get('error') == 'room full', {'status': st, 'error': full.get('error')})
        # rich progress: state / lane / y stored
        st, pr1 = api('/api/pk/progress', 'POST', {'code': code, 'playerId': B['playerId'], 'score': 120, 'meters': 130, 'state': 'roll', 'lane': 1, 'y': 0.2})
        st2, pr2 = api('/api/pk/progress', 'POST', {'code': code, 'playerId': C['playerId'], 'score': 260, 'meters': 220, 'state': 'jet', 'lane': -1, 'y': 3.4})
        pg = next((m for m in pr2.get('room', {}).get('members', []) if m['slot'] == 'guest'), {})
        pt = next((m for m in pr2.get('room', {}).get('members', []) if m['slot'] == 'third'), {})
        ok('progress stores run state / lane / y for spectator sync', st == 200 and pg.get('progress', {}).get('state') == 'roll' and pg.get('progress', {}).get('lane') == 1 and pt.get('progress', {}).get('state') == 'jet' and pt.get('progress', {}).get('y') == 3.4 and pr2.get('room', {}).get('status') == 'racing', {'guest': pg.get('progress'), 'third': pt.get('progress')})
        st, bad = api('/api/pk/progress', 'POST', {'code': code, 'playerId': D['playerId'], 'score': 1, 'meters': 1, 'state': 'fly', 'lane': 9, 'y': 999})
        dm = next((m for m in bad.get('room', {}).get('members', []) if m['slot'] == 'fourth'), {})
        ok('invalid state/lane/y sanitized on progress', st == 200 and dm.get('progress', {}).get('state') == 'run' and dm.get('progress', {}).get('lane') == 0 and dm.get('progress', {}).get('y') == 60, dm.get('progress'))
        # finish all four in order; ranking & winner
        st, s1 = api('/api/pk/score', 'POST', {'code': code, 'playerId': H['playerId'], 'runId': 'v23-h1', 'score': 1000, 'meters': 300, 'coins': 10, 'bonus': 0})
        st, s2 = api('/api/pk/score', 'POST', {'code': code, 'playerId': B['playerId'], 'runId': 'v23-b1', 'score': 1600, 'meters': 350, 'coins': 10, 'bonus': 0})
        st, s3 = api('/api/pk/score', 'POST', {'code': code, 'playerId': C['playerId'], 'runId': 'v23-c1', 'score': 1200, 'meters': 260, 'coins': 5, 'bonus': 0})
        s3m = {m['slot']: m for m in s3.get('room', {}).get('members', [])}
        ok('multi PK waits until every member finishes', st == 200 and s3.get('room', {}).get('status') == 'racing' and s3m.get('host', {}).get('done') is True and s3m.get('fourth', {}).get('done') is False, {'status': s3.get('room', {}).get('status'), 'done': [s3m.get(k, {}).get('done') for k in ('host', 'guest', 'third', 'fourth')]})
        st, s4 = api('/api/pk/score', 'POST', {'code': code, 'playerId': D['playerId'], 'runId': 'v23-d1', 'score': 900, 'meters': 240, 'coins': 5, 'bonus': 0})
        fr = s4.get('room', {})
        rank = fr.get('ranking') or []
        ok('4-player finalize ranking + winner', st == 200 and fr.get('status') == 'finished' and fr.get('winner') == 'guest' and fr.get('reason') == 'score' and [x['name'] for x in rank] == ['小美', '阿强', '房主甲', '夜莺'] and [x['rank'] for x in rank] == [1, 2, 3, 4], [(x['rank'], x['name'], x['score']) for x in rank])
        st, rm = api('/api/pk/rematch', 'POST', {'code': code, 'playerId': D['playerId']})
        rr = rm.get('room', {})
        ok('4-player rematch resets all members + new seed', st == 200 and rr.get('status') == 'ready' and rr.get('seed') != seed and len(rr.get('members', [])) == 4 and all(not m.get('done') and m.get('progress', {}).get('state') == 'idle' and m.get('progress', {}).get('meters') == 0 for m in rr.get('members', [])), {'status': rr.get('status'), 'seedChanged': rr.get('seed') != seed})
        # host leaves 4p room -> remaining promoted, room survives
        st, lv = api('/api/pk/leave', 'POST', {'code': code, 'playerId': H['playerId']})
        ok('host leaving 4p room promotes next player (room kept)', st == 200 and lv.get('closed') is False and lv.get('room', {}).get('members', [{}])[0].get('slot') == 'host' and lv['room']['host']['playerId'] == B['playerId'] and lv.get('room', {}).get('status') == 'ready', {'closed': lv.get('closed'), 'host': lv.get('room', {}).get('host', {}).get('playerId')})
        st, lv2 = api('/api/pk/leave', 'POST', {'code': code, 'playerId': B['playerId']})
        ok('4p room keeps others after more leaves', st == 200 and lv2.get('closed') is False and len(lv2.get('room', {}).get('members', [])) == 2, len(lv2.get('room', {}).get('members', [])))
        # cleanup room members
        for pid in (C['playerId'], D['playerId']):
            api('/api/pk/leave', 'POST', {'code': code, 'playerId': pid})

        # ── HTTP: meta save upgrades whitelist ───────────────────────────────
        ps = 'p-v23-save-1'
        meta = {
            'version': 3, 'playerId': ps, 'nickname': '升级存档', 'nicknameChosen': True, 'character': 'melody',
            'upgrades': {'magnet': 3, 'jet': 10, 'shoes': 1, 'double': 11, 'shield': 0, 'hack': 4},
        }
        st, sv = api('/api/save', 'POST', {'playerId': ps, 'rev': 0, 'core': {'best': 10, 'balance': 500}, 'meta': meta})
        st2, gs = api(f'/api/save?playerId={ps}')
        upg = gs.get('save', {}).get('meta', {}).get('upgrades')
        ok('server save sanitizes upgrade levels (1..10 whitelist)', st == 200 and upg == {'magnet': 3, 'jet': 10, 'shoes': 1}, upg)

        async with async_playwright() as p:
            # ── Browser A: upgrade UI + gameplay effect + cloud push ─────────
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            page = await ctx.new_page()
            page.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            page.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' else None)
            await wait_ready(page)
            pidA = await page.evaluate("(() => { const M = window.__MOD; M.mm.profile.data.balance = 50000; M.mm.profile.save(); const ui = M.ui; ui.equipTab = 'items'; ui.open('equipment'); return M.store.getPlayerId(); })()")
            await page.wait_for_selector('.mod-upgrade-grid', timeout=10000)
            cards = await page.locator('.mod-upgrade-card').count()
            pre = await page.evaluate("window.__MOD.gameplay.combined().magnetBonus")
            ok('equipment items tab shows 5 upgrade cards', cards == 5 and await page.locator('.mod-upgrade-btn').count() == 5, cards)
            await page.screenshot(path=f'{OUT}/01-upgrades.png')
            await page.click('[data-mod-action=upgrade-item][data-id=magnet]')
            await page.wait_for_function("window.__MOD.store.getUpgradeLevel('magnet')===2", timeout=5000)
            post = await page.evaluate("window.__MOD.gameplay.combined().magnetBonus")
            bal = await page.evaluate("window.__MOD.mm.profile.data.balance")
            mag_txt = await page.locator('.mod-upgrade-card', has_text='磁铁').inner_text()
            ok('buying magnet upgrade raises level, deducts coins and boosts magnet effect', abs((post - pre) - 0.75) < 1e-6 and bal == 49820 and 'Lv.2 / 10' in mag_txt and '12.75s' in mag_txt and '13.5s' in mag_txt, {'delta': round(post - pre, 3), 'balance': bal, 'card': mag_txt.replace('\n', ' ')[:90]})
            # upgrade shoes to max (9 clicks -> Lv.10)
            pre_shoes = await page.evaluate("window.__MOD.gameplay.combined().shoesBonus")
            costs = [160, 280, 490, 800, 1280, 1950, 2950, 4450, 6800]
            for lvl in range(2, 11):
                bal_before = await page.evaluate("window.__MOD.mm.profile.data.balance")
                await page.click('[data-mod-action=upgrade-item][data-id=shoes]')
                await page.wait_for_function(f"window.__MOD.store.getUpgradeLevel('shoes')==={lvl}", timeout=5000)
                bal_after = await page.evaluate("window.__MOD.mm.profile.data.balance")
                if bal_before - bal_after != costs[lvl - 2]:
                    break
            post_shoes = await page.evaluate("window.__MOD.gameplay.combined().shoesBonus")
            bal_final = await page.evaluate("window.__MOD.mm.profile.data.balance")
            shoes_btn = page.locator('.mod-upgrade-card', has_text='超级跑鞋').locator('.mod-upgrade-btn')
            shoes_txt = await page.locator('.mod-upgrade-card', has_text='超级跑鞋').inner_text()
            ok('max level upgrade (Lv.10) costs steep curve, disables button and stacks +5.4s shoes effect', abs((post_shoes - pre_shoes) - 5.4) < 1e-6 and bal_final == 50000 - 180 - sum(costs) and await shoes_btn.is_disabled() and '已满级' in await shoes_btn.inner_text() and 'Lv.10 / 10' in shoes_txt, {'delta': round(post_shoes - pre_shoes, 3), 'balance': bal_final, 'btn': await shoes_btn.inner_text(), 'card': shoes_txt.replace(chr(10), ' ')[:100]})
            # insufficient funds
            await page.evaluate("(() => { const M = window.__MOD; M.mm.profile.data.balance = 0; M.mm.profile.save(); M.ui.render(); })()")
            await page.click('[data-mod-action=upgrade-item][data-id=double]')
            await page.wait_for_selector('.mod-toast', timeout=4000)
            toast_txt = await page.locator('.mod-toast').last.inner_text()
            lv_double = await page.evaluate("window.__MOD.store.getUpgradeLevel('double')")
            ok('insufficient funds keeps level and shows shortfall toast', lv_double == 1 and '还差 220 枚星币' in toast_txt, toast_txt)
            # cloud sync of upgrades + localStorage persistence
            synced = await wait_api(lambda: (lambda r: r if r and r[1].get('save', {}).get('meta', {}).get('upgrades', {}).get('magnet') == 2 else None)(api(f'/api/save?playerId={pidA}')), timeout=12)
            ups = synced[1].get('save', {}).get('meta', {}).get('upgrades') if synced else None
            local_up = await page.evaluate("JSON.parse(localStorage.getItem('hk.midnight-melody.meta.v2')||'{}').upgrades")
            ok('upgrades persist locally and sync to cloud save', bool(synced) and ups.get('magnet') == 2 and ups.get('shoes') == 10 and local_up.get('magnet') == 2 and local_up.get('shoes') == 10, {'cloud': ups, 'local': local_up})
            await ctx.close()

            # ── Browser B: 4-player PK UI, compact HUD, spectator, ranking ───
            ctx2 = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageB = await ctx2.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            pageB.on('console', lambda m: report['errors'].append('B ' + m.text) if m.type == 'error' else None)
            await wait_ready(pageB)
            pidH = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            await pageB.click('.mod-fab-btn[data-mod-open=pk]')
            await pageB.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageB.click('[data-mod-action=pk-size][data-size="4"]')
            create_txt = await pageB.locator('[data-mod-action=pk-create]').inner_text()
            await pageB.screenshot(path=f'{OUT}/00-pk-lobby-4p.png')
            ok('PK lobby offers 2/4 player room selector', create_txt.strip() == '创建 4 人房' and await pageB.locator('.mod-pk-size button.active').get_attribute('data-size') == '4', create_txt)
            await pageB.click('[data-mod-action=pk-create]')
            await pageB.wait_for_selector('.mod-pk-code', timeout=10000)
            code2 = (await pageB.locator('.mod-pk-code').inner_text()).strip()
            for player in (B, C):
                st, jr = api('/api/pk/join', 'POST', {**player, 'code': code2})
            await pageB.wait_for_function("document.querySelectorAll('.mod-pk-arena .mod-pk-player:not(.waiting)').length===3", timeout=12000)
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=12000)
            txt3 = await pageB.locator('.mod-pk-status').inner_text()
            ok('UI shows 3/4 players joined with placeholders + 4p ready status', '3/4' in txt3 and await pageB.locator('.mod-pk-player.waiting').count() == 1, txt3.replace('\n', ' ')[:90])
            st, jr = api('/api/pk/join', 'POST', {**D, 'code': code2})
            await pageB.wait_for_function("document.querySelectorAll('.mod-pk-arena .mod-pk-player:not(.waiting)').length===4", timeout=12000)
            ready_txt = await pageB.locator('.mod-pk-status').inner_text()
            ok('UI ready shows 4 players + same seed', '4 人已就位' in ready_txt and '路线种子' in ready_txt and await pageB.locator('.mod-pk-player.waiting').count() == 0, ready_txt.replace('\n', ' ')[:100])
            await pageB.screenshot(path=f'{OUT}/02-pk-4p-ready.png')
            await pageB.click('[data-mod-action=pk-start]')
            await pageB.wait_for_function("window.__MM.run.mode==='play'", timeout=60000)
            await pageB.wait_for_selector('#mod-pk-hud', state='visible', timeout=10000)
            hud = pageB.locator('#mod-pk-hud')
            hud_txt = await hud.inner_text()
            hb = await hud.bounding_box()
            ok('4p HUD lists rivals, stays slim at top', hud_txt.count('VS') >= 1 and await hud.locator('.mod-pk-hud-rival').count() == 3 and hb['height'] <= 36 and hb['y'] <= 30, {'box': {k: round(v, 1) for k, v in hb.items()}, 'text': hud_txt.replace('\n', ' ')[:90]})
            await pageB.screenshot(path=f'{OUT}/03-pk-4p-hud.png')
            # rival rich progress states
            api('/api/pk/progress', 'POST', {'code': code2, 'playerId': B['playerId'], 'score': 90, 'meters': 140, 'state': 'roll', 'lane': 1, 'y': 0})
            api('/api/pk/progress', 'POST', {'code': code2, 'playerId': C['playerId'], 'score': 180, 'meters': 230, 'state': 'jet', 'lane': -1, 'y': 3.2})
            api('/api/pk/progress', 'POST', {'code': code2, 'playerId': D['playerId'], 'score': 60, 'meters': 90, 'state': 'jump', 'lane': 0, 'y': 1.4})
            # settle host run -> should auto-open spectator view
            await pageB.keyboard.press('Escape')
            await pageB.wait_for_function("document.getElementById('ui').dataset.page==='pause'", timeout=20000)
            await pageB.click('[data-do=exit]')
            await pageB.wait_for_function("()=>document.querySelector('#ui').innerText.includes('结束这趟夜跑')", timeout=15000)
            await pageB.click('[data-do=settle]')
            await pageB.wait_for_function("document.getElementById('ui').dataset.page==='menu'", timeout=20000)
            await pageB.wait_for_selector('.mod-pk-track.watching', timeout=12000)
            lanes = pageB.locator('.mod-pk-lane')
            lane_count = await lanes.count()
            g_state = await pageB.locator('.mod-pk-lane[data-pk-lane="guest"]').get_attribute('data-state')
            t_state = await pageB.locator('.mod-pk-lane[data-pk-lane="third"]').get_attribute('data-state')
            f_state = await pageB.locator('.mod-pk-lane[data-pk-lane="fourth"]').get_attribute('data-state')
            watch_txt = await pageB.locator('.mod-pk-track').inner_text()
            ok('after finishing early, spectator view auto-opens and syncs rivals run states', lane_count == 4 and g_state == 'roll' and t_state == 'jet' and f_state == 'jump' and '观战' in watch_txt and '已完成' in watch_txt, {'lanes': lane_count, 'states': [g_state, t_state, f_state]})
            await pageB.screenshot(path=f'{OUT}/04-pk-spectate.png')
            # finish rivals -> ranking result
            api('/api/pk/score', 'POST', {'code': code2, 'playerId': B['playerId'], 'runId': 'v23-ui-b1', 'score': 900, 'meters': 300, 'coins': 8, 'bonus': 0})
            api('/api/pk/score', 'POST', {'code': code2, 'playerId': C['playerId'], 'runId': 'v23-ui-c1', 'score': 800, 'meters': 280, 'coins': 8, 'bonus': 0})
            api('/api/pk/score', 'POST', {'code': code2, 'playerId': D['playerId'], 'runId': 'v23-ui-d1', 'score': 700, 'meters': 260, 'coins': 8, 'bonus': 0})
            await pageB.wait_for_selector('.mod-pk-result .mod-pk-rank', timeout=12000)
            ranks = pageB.locator('.mod-pk-result .mod-pk-rank')
            rcount = await ranks.count()
            res_txt = await pageB.locator('.mod-pk-result').inner_text()
            ok('4-player result shows full ranking, my row and placement', rcount == 4 and await pageB.locator('.mod-pk-rank.is-me').count() == 1 and '小美' in res_txt and '900' in res_txt and '第 4 名' in res_txt, res_txt.replace('\n', ' ')[:120])
            await pageB.screenshot(path=f'{OUT}/05-pk-4p-result.png')
            ok('in-run HUD hidden during spectator/result', await pageB.locator('#mod-pk-hud').is_hidden())
            await ctx2.close()
            await browser.close()

            # ── Mobile phase (fresh browser): overlay occlusion check ────────
            browser2 = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctxM = await browser2.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, bypass_csp=True)
            pageM = await ctxM.new_page()
            pageM.on('pageerror', lambda e: report['errors'].append('M PAGEERR ' + str(e)))
            pageM.on('console', lambda m: report['errors'].append('M ' + m.text) if m.type == 'error' else None)
            await wait_ready(pageM)
            pidM = await pageM.evaluate("window.__MOD.store.getPlayerId()")
            await pageM.click('.mod-fab-btn[data-mod-open=pk]')
            await pageM.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageM.click('[data-mod-action=pk-create]')
            await pageM.wait_for_selector('.mod-pk-code', timeout=10000)
            codeM = (await pageM.locator('.mod-pk-code').inner_text()).strip()
            api('/api/pk/join', 'POST', {**side('p-v23-mobile1', '手机对手', 'star'), 'code': codeM})
            await pageM.wait_for_selector('.mod-pk-status.ready', timeout=12000)
            await pageM.screenshot(path=f'{OUT}/06-mobile-pk-ready.png')
            ok('mobile ready panel fits viewport', (await pageM.locator('.mod-panel-pk').bounding_box())['width'] <= 390, round((await pageM.locator('.mod-panel-pk').bounding_box())['width']))
            await pageM.click('[data-mod-action=pk-start]')
            await pageM.wait_for_function("window.__MM.run.mode==='play'", timeout=60000)
            await pageM.wait_for_selector('#mod-pk-hud', state='visible', timeout=10000)
            # force representative toast + voice caption to measure in-run placement
            await pageM.evaluate("(() => { const M = window.__MOD; M.ui.toast('多人 PK 开始 · 同图竞速','gold'); const ui = M.ui; ui.speak('start', {force:true, characterId: M.gameplay.activeId}); if (ui.voiceEl.hidden) { ui.voiceEl.hidden = false; ui.voiceEl.innerHTML = '<span class=\"mod-voice-who\">丸仔</span><span class=\"mod-voice-text\">「今晚一起跑过维港！」</span>'; ui.voiceEl.classList.add('show'); } })()")
            await pageM.wait_for_timeout(350)
            await pageM.locator('#mod-pk-hud').wait_for(state='visible', timeout=5000)
            mh = await pageM.locator('#mod-pk-hud').bounding_box()
            mt = await pageM.locator('#mod-toasts .mod-toast').last.bounding_box()
            mv = await pageM.locator('#mod-voice-caption').bounding_box()
            ok('mobile PK HUD is compact sky strip, not covering horizon/road', mh['height'] <= 34 and mh['width'] <= 250 and mh['y'] <= 90 and mh['y'] + mh['height'] < 844 * 0.25, {k: round(v, 1) for k, v in mh.items()})
            ok('mobile toasts moved to bottom-left above ability button', mt is not None and mt['x'] <= 24 and mt['y'] > 844 * 0.7 and mt['x'] + mt['width'] < 390 * 0.72, {k: round(v, 1) for k, v in (mt or {}).items()})
            ok('mobile voice caption moved off center road', mv is not None and 6 <= mv['x'] <= 24 and mv['y'] > 844 * 0.7 and mv['x'] + mv['width'] < 390 * 0.72 and mv['y'] >= mh['y'] + mh['height'], {k: round(v, 1) for k, v in (mv or {}).items()})
            ok('mobile toast and voice caption do not overlap', mt is not None and mv is not None and mt['y'] + mt['height'] <= mv['y'] + 0.5, {'toastBottom': round(mt['y'] + mt['height'], 1) if mt else None, 'voiceTop': round(mv['y'], 1) if mv else None})
            await pageM.screenshot(path=f'{OUT}/07-mobile-pk-hud.png')
            await ctxM.close()
            await browser2.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    if report['errors']:
        ok('no console/page errors during v2.3 flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.3 flow', True)
    json.dump(report, open('docs/v23-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
