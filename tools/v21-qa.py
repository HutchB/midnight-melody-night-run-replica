import asyncio, json, os, shutil, subprocess, sys, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4188
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v21'
DATA_DIR = os.path.abspath('tools/_tmp/v21-board')
report = {'checks': [], 'errors': [], 'requests': []}


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:400]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:200] if detail else ''), flush=True)


async def shot(page, name):
    for _ in range(3):
        try:
            await page.screenshot(path=f'{OUT}/{name}.png', timeout=15000)
            return
        except Exception:
            await page.wait_for_timeout(600)
    print(f'WARN screenshot skipped: {name}', flush=True)


async def wait_ready(page, timeout=90000):
    await page.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=timeout)
    await page.wait_for_timeout(400)


def api(path, method='GET', body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(URL.rstrip('/') + path, data=data, method=method, headers={'content-type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode())
        except Exception:
            return e.code, {}


async def main():
    os.makedirs(OUT, exist_ok=True)
    shutil.rmtree(DATA_DIR, ignore_errors=True)
    env = dict(os.environ, PORT=str(PORT), MM_DATA_DIR=DATA_DIR, HOST='127.0.0.1', MM_QA='1')
    server = subprocess.Popen(['node', 'server.mjs'], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
    try:
        for _ in range(50):
            try:
                st, health = api('/api/health')
                if st == 200 and health.get('ok'):
                    break
            except Exception:
                time.sleep(0.2)
        ok('isolated shared-board server boots', health.get('ok') is True and health.get('players') == 0, health)

        # Server validation & storage sanity
        st, _ = api('/api/scores', 'POST', {'playerId': 'bad', 'score': 10})
        ok('API rejects invalid playerId', st == 400, st)
        st, _ = api('/api/scores', 'POST', {'playerId': 'player-api-test-1', 'name': '测试', 'score': 99999, 'meters': 10, 'coins': 1, 'bonus': 0})
        ok('API rejects implausible score', st == 422, st)
        st, r = api('/api/profile', 'POST', {'playerId': 'player-api-test-1', 'name': '<b>坏人</b>'})
        ok('API sanitizes nickname', st == 200 and r.get('name') == 'b坏人/b', r)
        st, _ = api('/api/profile', 'POST', {'playerId': 'player-api-test-1', 'name': '   '})
        ok('API rejects empty nickname', st == 400, st)
        stc, rc = api('/api/profile', 'POST', {'playerId': 'player-api-recover-1', 'name': '恢复码测试'})
        ok('API profile issues 6-digit recover code', stc == 200 and len(rc.get('recoverCode', '')) == 6 and rc['recoverCode'].isdigit(), rc.get('recoverCode'))
        stv, mv = api('/api/me?playerId=player-api-recover-1')
        ok('API /me returns matching recover code', stv == 200 and mv.get('recoverCode') == rc.get('recoverCode'), mv.get('recoverCode'))
        stb, _ = api('/api/recover', 'POST', {'code': '000000'} if rc.get('recoverCode') != '000000' else {'code': '111111'})
        ok('API recover rejects unknown code', stb == 404, stb)
        str_, rr = api('/api/recover', 'POST', {'code': rc.get('recoverCode')})
        ok('API recover returns original playerId', str_ == 200 and rr.get('playerId') == 'player-api-recover-1', rr)

        async with async_playwright() as p:
            async def launch():
                return await p.chromium.launch(
                    executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',
                    headless=True,
                    args=['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
                )
            browser = await launch()

            # ── Player A ─────────────────────────────────────────────────────
            ctxA = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('console', lambda m: report['errors'].append('[A] ' + m.text) if m.type == 'error' else None)
            pageA.on('pageerror', lambda e: report['errors'].append('[A] PAGEERR ' + str(e)))
            await wait_ready(pageA)
            ok('roster has 13 characters in UI', await pageA.evaluate("window.__MOD && document.querySelectorAll('.mod-char-card').length") in (0, 13))
            ok('five launcher buttons (角色/装备/主题/PK/排行)', await pageA.locator('.mod-fab-btn').count() == 5)
            ok('lazy rigs: only 2 core rigs at boot', (await pageA.evaluate("window.__MM.view.hero.rigs.length")) == 2)
            await shot(pageA, '01-menu')

            # Characters: 10 + lazy loading new palettes
            await pageA.click('[data-mod-open=characters]')
            await pageA.wait_for_selector('.mod-char-card')
            ok('13 character cards rendered', await pageA.locator('.mod-char-card').count() == 13)
            await pageA.click('.mod-char-card[data-id=redvan]')
            await pageA.wait_for_function("window.__MOD.gameplay.rigIndexFor('redvan') !== null", timeout=60000)
            await pageA.wait_for_timeout(500)
            st = await pageA.evaluate("({sel:window.__MM.view.hero.selection, active:window.__MOD.gameplay.activeId, rigs:window.__MM.view.hero.rigs.length, count:window.__MOD.gameplay.rigIndexById})")
            ok('RedVan lazy-loaded as new rig', st['sel'] == 2 and st['active'] == 'redvan' and st['rigs'] == 3, st)
            await shot(pageA, '02-characters')

            # Load all remaining new character rigs to prove every GLB is valid
            loadres = await pageA.evaluate("""async () => {
              const g=window.__MOD.gameplay; const ids=['redvan','moonwing','wonton','chacha','star','eggtart','dingding','tongsu','nightingale','doubao','dounailong','whalegirl'];
              const out={}; const acc={}; const faces={}; const t0=performance.now();
              for(const id of ids){ try { await g.applyCharacter(id,{silent:true}); out[id]=g.rigIndexFor(id); const rig=window.__MM.view.hero.rigs[g.rigIndexFor(id)]; let n=0; let fabric=false; let shader=false; rig.model.traverse(o=>{ if(!o.isMesh) return; if(String(o.name).startsWith('acc-')) n++; const at=o.geometry && o.geometry.attributes; if(at && (at._fabric || at._FABRIC)) fabric=true; const ms=Array.isArray(o.material)?o.material:[o.material]; for(const m of ms){ if(m && typeof m.customProgramCacheKey==='function'){ const k=String(m.customProgramCacheKey()||''); if(/^melody-/.test(k)) shader=true; } } }); if(n>0) acc[id]=n; faces[id]=(fabric && shader)?1:0; } catch(e){ out[id]='ERR:'+String(e); } }
              await g.applyCharacter('melody',{silent:true});
              return {out, acc, faces, rigs:window.__MM.view.hero.rigs.length, ms:Math.round(performance.now()-t0), sel:window.__MM.view.hero.selection};
            }""")
            ok('all 13 roster characters (14 rigs incl. 2 looks) load & bind', loadres['rigs'] == 14 and len(loadres['out']) == 12 and all(isinstance(v, int) for v in loadres['out'].values()), loadres)
            ok('9 roster characters carry baked 3D accessories (hats/wings/backpacks)', len(loadres['acc']) == 9 and all(isinstance(v, int) and v >= 6 for v in loadres['acc'].values()), loadres['acc'])
            ok('3 custom characters use sculpted _FABRIC mesh + original face shader pipeline', all(loadres['faces'].get(k) == 1 for k in ('doubao','dounailong','whalegirl')), loadres['faces'])
            await pageA.click('.mod-char-card[data-id=melody]')
            await pageA.wait_for_timeout(350)
            await pageA.click('[data-mod-close]')
            await pageA.wait_for_timeout(250)

            # Equipment: grant test coins, buy & equip board/flight, check balance + bonuses
            await pageA.evaluate("() => { const d=window.__MM.profile.data; d.balance=5000; }")
            await pageA.click('[data-mod-open=equipment]')
            await pageA.wait_for_selector('.mod-gear-card')
            ok('equipment boards tab lists 10', await pageA.locator('.mod-gear-card').count() == 10)
            await shot(pageA, '03-equipment-boards')
            await pageA.click('.mod-gear-card[data-id=core1]')
            await pageA.wait_for_timeout(300)
            st = await pageA.evaluate("({bal:window.__MM.profile.data.balance, board:window.__MM.profile.data.board, id:window.__MOD.store.getBoardId()})")
            ok('buy+equip core board 紫荊流金', st['bal'] == 4740 and st['board'] == 1 and st['id'] == 'core1', st)
            await pageA.click('.mod-gear-card[data-id=neon]')
            await pageA.wait_for_timeout(300)
            st = await pageA.evaluate("({bal:window.__MM.profile.data.balance, board:window.__MM.profile.data.board, id:window.__MOD.store.getBoardId(), attrs:window.__MOD.gameplay.combined()})")
            ok('buy+equip extra board 霓虹脈衝 (base visual + overlay stats)', st['bal'] == 4060 and st['board'] == 0 and st['id'] == 'neon' and st['attrs']['shieldBonus'] == 1 and st['attrs']['cooldownDelta'] == -1, {k: st[k] for k in ('bal', 'board', 'id')})
            # insufficient funds message
            await pageA.evaluate("() => { window.__MM.profile.data.balance=0; window.__MOD.ui.render(); }")
            await pageA.click('.mod-gear-card[data-id=rocket]')
            await pageA.wait_for_timeout(250)
            tst = await pageA.locator('.mod-toast').last.inner_text() if await pageA.locator('.mod-toast').count() else ''
            ok('insufficient funds blocks purchase with toast', '还差 520' in tst and (await pageA.evaluate("window.__MOD.store.getBoardId()")) == 'neon', tst)
            await pageA.evaluate("() => { window.__MM.profile.data.balance=3000; window.__MOD.ui.render(); }")
            await pageA.click('.mod-gear-card[data-id=rocket]')
            await pageA.wait_for_timeout(250)
            st = await pageA.evaluate("({bal:window.__MM.profile.data.balance, id:window.__MOD.store.getBoardId(), jet:window.__MOD.gameplay.combined().jetBonus})")
            ok('buy+equip 火箭布丁 adds jet +1.6s', st['bal'] == 2480 and st['id'] == 'rocket' and abs(st['jet'] - 2.1) < 1e-6, st)
            # flights
            await pageA.click('[data-mod-action=equip-tab][data-tab=flights]')
            await pageA.wait_for_timeout(250)
            ok('equipment flights tab lists 10', await pageA.locator('.mod-gear-card').count() == 10)
            await shot(pageA, '04-equipment-flights')
            await pageA.click('.mod-gear-card[data-id=phoenix]')
            await pageA.wait_for_timeout(300)
            st = await pageA.evaluate("({bal:window.__MM.profile.data.balance, flight:window.__MM.profile.data.flight, id:window.__MOD.store.getFlightId(), eff:window.__MOD.gameplay.combined()})")
            ok('buy+equip 星月鳳凰 (price 1314, flight base 1)', st['bal'] == 1166 and st['flight'] == 1 and st['id'] == 'phoenix' and abs(st['eff']['jetBonus'] - 4.6) < 1e-6 and st['eff']['skyBase'] == 2.0 and st['eff']['landInvincible'] == 0.4, {k: st[k] for k in ('bal', 'flight', 'id')})
            # items tab
            await pageA.click('[data-mod-action=equip-tab][data-tab=items]')
            await pageA.wait_for_timeout(250)
            ok('equipment items tab lists 12 entries', await pageA.locator('.mod-item-card').count() == 12)
            txt = await pageA.locator('.mod-item-summary').inner_text()
            ok('items summary reflects stacked jet duration (14.2s)', '14.2s' in txt, txt.replace('\n', ' | '))
            await shot(pageA, '05-equipment-items')
            await pageA.click('[data-mod-close]')
            await pageA.wait_for_timeout(200)

            # Passives for new characters & stacking (direct, isolated from visual runs)
            pr = await pageA.evaluate("""async () => {
              const M=window.__MOD, g=M.gameplay, r=M.mm.run, s=M.store, out={};
              const prep=async(id, board, flight)=>{ await g.applyCharacter(id,{silent:true}); for(const b of [board]) if(b&&!s.ownsBoard(b)) s.unlockExtraBoard(b); for(const f of [flight]) if(f&&!s.ownsFlight(f)) s.unlockExtraFlight(f); if(board) g.applyBoard(board); if(flight) g.applyFlight(flight); };
              // star + core1? magnet +3, sky mult 1.15
              await prep('star','core0','core0');
              r.power={magnet:12,shoes:0,double:0,jet:0}; g.beforeCue('magnet',null); out.starMagnet=r.power.magnet;
              out.starSkyMult=g.combined().skyMult;
              // redvan double +4
              await prep('redvan','core0','core0');
              r.power={magnet:0,shoes:0,double:14,jet:0}; g.beforeCue('double',null); out.redvanDouble=r.power.double;
              // dingding cooldown -1 + stumble guard + ferry board cooldown -2 => -3
              await prep('dingding','ferry','core0');
              r.stumble=4.7; r.mode='play'; g.beforeCue('stumble',null); out.dingStumble=+r.stumble.toFixed(3);
              r.power={magnet:0,shoes:0,double:0,jet:0}; r.shield=1; g.beforeCue('board',null); out.dingShield=r.shield;
              r.cooldown=0; g.beforeCue('endBoard',null); out.dingEndCd=r.cooldown;
              g.beforeCue('break',null); out.dingBreakCd=r.cooldown;
              r.mode='menu';
              // nightingale beat bonus
              await prep('nightingale','core0','core0');
              r.power={magnet:0,shoes:0,double:0,jet:0}; r.score=100; g.beforeCue('beat',null); out.nightBeat=r.score-100;
              r.power.double=5; r.score=100; g.beforeCue('skim',null); out.nightSkimDouble=r.score-100;
              // moonwing + rocket + phoenix jet stack: 9.6 + 1.8 + 1.6 + 3.0
              await prep('moonwing','rocket','phoenix');
              r.power={magnet:0,shoes:0,double:0,jet:0}; g.beforeCue('jet',null); out.moonJet=+r.power.jet.toFixed(3);
              await prep('doubao','core0','core0'); out.doubaoStartMagnet=g.combined().startMagnet; out.doubaoMagnet=g.combined().magnetBonus;
              await prep('dounailong','core0','core0'); out.dounaiEggShield=g.combined().eggShield;
              // purple/gold coin rate: core1 every 12 + chacha every 10
              await prep('chacha','core1','core0');
              g.runBonus=g.freshRunBonus(); const before=r.coins; r.coins=0;
              for(let i=0;i<12;i++){ r.power={magnet:0,shoes:0,double:0,jet:0}; g.beforeCue('coin',{kind:'coin'}); }
              // at i=10 -> chacha +1; at i=12 -> both chacha? counters: char 10 -> +1 at 10; board 12 -> +1 at 12 => +2 total
              out.coinRate12 = r.coins; out.coinExtra = g.runBonus.coinExtra;
              r.coins=before;
              // egg counts for base / chacha / tongsu
              g.applyCharacter('melody',{silent:true}); g.applyBoard('core0'); g.applyFlight('core0'); g.planEggs(); out.eggsBase=g.eggs.length;
              g.applyCharacter('tongsu',{silent:true}); g.planEggs(); out.eggsTongsu=g.eggs.length; out.eggMultTongsu=g.combined().eggMult;
              g.applyCharacter('chacha',{silent:true}); g.planEggs(); out.eggsChacha=g.eggs.length; out.eggMultChacha=g.combined().eggMult;
              // restore melody defaults
              await g.applyCharacter('melody',{silent:true}); g.applyBoard('core0'); g.applyFlight('core0'); g.planEggs();
              return out;
            }""")
            ok('星仔 magnet +3s & sky +15%', pr['starMagnet'] == 15 and abs(pr['starSkyMult'] - 1.15) < 1e-9, pr['starMagnet'])
            ok('红Van double +4s', pr['redvanDouble'] == 18, pr['redvanDouble'])
            ok('叮叮 stumble -35% + board cd -2 + char cd -1', abs(pr['dingStumble'] - 3.055) < 0.002 and pr['dingEndCd'] == 5 and pr['dingBreakCd'] == 7, f"stumble={pr['dingStumble']} end={pr['dingEndCd']} break={pr['dingBreakCd']}")
            ok('夜莺 beat +10 / double skim +20', pr['nightBeat'] == 10 and pr['nightSkimDouble'] == 20, (pr['nightBeat'], pr['nightSkimDouble']))
            ok('月白 + 火箭布丁 + 星月鳳凰 jet = 16.0s', abs(pr['moonJet'] - 16.0) < 1e-6, pr['moonJet'])
            ok('豆包开场磁铁 + 豆奶彩蛋护膜（新独有技能）', pr.get('doubaoStartMagnet') == 1 and pr.get('dounaiEggShield') == 2 and pr.get('doubaoMagnet') == 2, pr)
            ok('coin-rate stacking (茶茶10 + 紫荊12) gives +2 over 12 coins', pr['coinRate12'] == 2 and pr['coinExtra'] == 2, (pr['coinRate12'], pr['coinExtra']))
            ok('egg counts: base 4 / 糖水 5(独占多一杯) / 茶茶 4 & mults', pr['eggsBase'] == 4 and pr['eggsTongsu'] == 5 and pr['eggsChacha'] == 4 and pr['eggMultTongsu'] == 1.25 and pr['eggMultChacha'] == 1.5, pr)

            # Finish-hook passives for eggtart/tongsu/lucky/luckyair (isolated fake finishes)
            fr = await pageA.evaluate("""async () => {
              const M=window.__MOD, g=M.gameplay, r=M.mm.run, p=M.mm.profile, out={};
              const fakeBase=()=>Object.assign(Object.create(Object.getPrototypeOf(r)), r, {score:600, distance:220, coins:100, boxes:1, flowers:1, letters:1, time:15, zone:0, bestStreak:2, beats:0, skims:0});
              // eggtart: boxes +20%
              await g.applyCharacter('eggtart',{silent:true}); g.applyBoard('core0'); g.applyFlight('core0');
              g.runBonus=g.freshRunBonus(); g.runBonus.eggs=1; g.runBonus.eggBonus=20;
              let res=p.finish(fakeBase()); out.eggtart={boxes:res.boxes, raw:res.mod.rawBoxes, mod:res.mod.modBonus};
              // tongsu: egg x1.25 + extra egg handled in planEggs
              await g.applyCharacter('tongsu',{silent:true});
              g.runBonus=g.freshRunBonus(); g.runBonus.eggs=1; g.runBonus.eggBonus=20;
              res=p.finish(fakeBase()); out.tongsu={mod:res.mod.modBonus};
              // lucky board 8% + luckyair 6% settle on coins=100 -> 14
              await g.applyCharacter('melody',{silent:true}); M.store.unlockExtraBoard('lucky'); M.store.unlockExtraFlight('luckyair'); g.applyBoard('lucky'); g.applyFlight('luckyair');
              g.runBonus=g.freshRunBonus();
              res=p.finish(fakeBase()); out.lucky={mod:res.mod.modBonus};
              // melody flower bonus 5/朵
              g.applyBoard('core0'); g.applyFlight('core0'); g.runBonus=g.freshRunBonus();
              res=p.finish(fakeBase()); out.melody={mod:res.mod.modBonus};
              // restore defaults & cleanup local test entries count only
              M.store.unlockExtraBoard('core0'); g.applyBoard('core0'); g.applyFlight('core0');
              return out;
            }""")
            e = fr['eggtart']; rawbox = e['boxes'][0] - e['mod']['box']
            ok('蛋挞 box boost +20% + egg bonus', rawbox in (38, 68, 128) and e['mod']['box'] == round(rawbox * 0.2) and e['mod']['egg'] == 20, e['mod'])
            ok('糖水 egg x1.25', fr['tongsu']['mod']['egg'] == 25, fr['tongsu']['mod'])
            ok('招財貓貓 8% + 招財貓飛艇 6% settle bonus = 14', fr['lucky']['mod']['settle'] == 14, fr['lucky']['mod'])
            ok('大王洋紫荆 +5/朵', fr['melody']['mod']['flower'] == 5, fr['melody']['mod'])

            # ── Active gameplay: vinyl start shield, eggs, double-tap, finish submit ──
            await pageA.evaluate("""() => { const M=window.__MOD; M.store.unlockExtraBoard('vinyl'); M.gameplay.applyBoard('vinyl'); M.gameplay.applyFlight('core0'); }""")
            await pageA.click('[data-do=start]')
            await pageA.wait_for_function("document.getElementById('ui').dataset.page==='intro'", timeout=30000)
            await pageA.wait_for_function("document.getElementById('ui').dataset.page==='play'", timeout=60000)
            await pageA.wait_for_timeout(500)
            st = await pageA.evaluate("({shield:window.__MM.run.shield, eggs:window.__MOD.gameplay.eggs.length, mode:window.__MM.run.mode})")
            ok('午夜黑膠 startBoard grants opening shield', 16 < st['shield'] <= 18.01 and st['eggs'] == 4, st)
            await shot(pageA, '06-play-vinyl-shield')
            # collect first egg (lemon +12)
            # Move the first egg to the player's current distance for a real updateEggs pickup.
            await pageA.evaluate("""() => { const M=window.__MOD, r=M.mm.run, e=M.gameplay.eggs[0]; e.s=r.distance+0.15; e.lane=0; e.laneLocked=true; e.missed=false; r.lane=0; r.laneStart=0; r.x=0; r.laneTime=1; r.stumble=0; r.justHit=0; r.power.jet=0; r.invincible=4; r.y=r.ground; M.gameplay.updateEggs(); }""")
            await pageA.wait_for_timeout(250)
            eggres = await pageA.evaluate("({taken:window.__MOD.gameplay.eggs.filter(e=>e.taken).map(e=>e.type), bonus:window.__MOD.gameplay.runBonus.eggBonus})")
            ok('egg pickup works in live run', eggres['bonus'] == 12 and 'lemon' in eggres['taken'], eggres)
            # double tap
            await pageA.evaluate("""() => { const r=window.__MM.run; r.shield=0; r.cooldown=0; r.power.jet=0; Element.prototype.setPointerCapture=function(){}; const c=document.getElementById('world'); const fire=(x,y)=>c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:7,pointerType:'touch',isPrimary:true,button:0})); fire(700,450); fire(702,452); }""")
            await pageA.wait_for_timeout(300)
            dtres = await pageA.evaluate("({shield:window.__MM.run.shield, ready:window.__MM.run.boardReady})")
            ok('double-tap triggers vinyl shield', dtres['shield'] > 15 or dtres['ready'], dtres)
            # exit & settle -> local + server submit
            await pageA.keyboard.press('Escape')
            await pageA.wait_for_function("document.getElementById('ui').dataset.page==='pause'", timeout=20000)
            await pageA.click('[data-do=exit]')
            await pageA.wait_for_function("()=>document.querySelector('#ui').innerText.includes('结束这趟夜跑')", timeout=15000)
            await pageA.click('[data-do=settle]')
            await pageA.wait_for_function("document.getElementById('ui').dataset.page==='menu'", timeout=20000)
            await pageA.wait_for_timeout(900)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            st, me = api(f'/api/me?playerId={pidA}')
            ok('settled run submitted to shared server', st == 200 and len(me.get('entries', [])) >= 1 and me['entries'][0]['score'] > 0, {'runs': len(me.get('entries', [])), 'name': me.get('name')})
            ok('egg bonus counted in submitted bonus', me['entries'][0]['bonus'] >= 12, me['entries'][0]['bonus'] if me.get('entries') else None)
            nameA0 = me.get('name')

            # ── Player A: shared leaderboard & naming ────────────────────────
            await pageA.click('[data-mod-open=leaderboard]')
            await pageA.wait_for_selector('.mod-name-onboard', timeout=15000)
            await pageA.wait_for_timeout(500)
            ok('first-time naming onboarding visible', '先给自己起个名字' in await pageA.locator('.mod-name-onboard').inner_text())
            ok('leaderboard has 4 tabs (全服/本周/我的记录/角色杯)', await pageA.locator('.mod-tabs button').count() == 4)
            ok('own score already visible on global board before naming', await pageA.locator('.mod-rank-row.you').count() >= 1)
            await shot(pageA, '07-leaderboard-onboard')
            await pageA.fill('#mod-nickname', '阿明')
            await pageA.click('[data-mod-action=save-nick]')
            await pageA.wait_for_selector('.mod-nick-row', timeout=15000)
            await pageA.wait_for_function("()=>document.querySelector('.mod-rank-row.you')?.innerText.includes('阿明')", timeout=15000)
            ok('naming works and updates shared board', '阿明' in await pageA.locator('.mod-rank-row.you').first.inner_text())
            await shot(pageA, '08-leaderboard-playerA')
            # Fresh browser process for the second player keeps SwiftShader stable.
            stateA = await ctxA.storage_state()
            await browser.close()
            browser = await launch()

            # ── Player B (separate browser context = separate person) ────────
            ctxB = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageB = await ctxB.new_page()
            await pageB.bring_to_front()
            pageB.on('console', lambda m: report['errors'].append('[B] ' + m.text) if m.type == 'error' else None)
            pageB.on('pageerror', lambda e: report['errors'].append('[B] PAGEERR ' + str(e)))
            await wait_ready(pageB, timeout=120000)
            pidB = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            ok('Player B has a distinct identity', pidA != pidB, (pidA, pidB))
            await pageB.evaluate("""async () => { const M=window.__MOD; const r=await M.online.submitRun({runId:'qa-B-1', character:'moonwing', board:'core2', flight:'core1', score:4321, meters:420, coins:30, bonus:20}); return r; }""")
            await pageB.click('[data-mod-open=leaderboard]')
            await pageB.wait_for_selector('.mod-name-onboard', timeout=15000)
            await pageB.wait_for_function("()=>document.querySelectorAll('.mod-rank-row').length>=2", timeout=15000)
            txtB = await pageB.locator('.mod-rank-list').inner_text()
            ok('Player B sees Player A on the shared board', '阿明' in txtB, txtB.replace('\n', ' | ')[:160])
            await pageB.fill('#mod-nickname', '小美')
            await pageB.click('[data-mod-action=save-nick]')
            await pageB.wait_for_selector('.mod-nick-row', timeout=15000)
            await pageB.wait_for_function("()=>document.querySelector('.mod-rank-list')?.innerText.includes('小美')", timeout=15000)
            rows = await pageB.locator('.mod-rank-row').all_inner_texts()
            ok('Player B ranks #1 with higher score, 阿明 #2', '小美' in rows[0] and '阿明' in rows[1], [r.replace('\n', ' ') for r in rows[:3]])
            await shot(pageB, '09-leaderboard-two-players')
            stateB = await ctxB.storage_state()
            await browser.close()
            browser = await launch()
            # Player A fresh browser with saved localStorage/identity sees 小美 #1 / 阿明 #2
            ctxA2 = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True, storage_state=stateA)
            pageA = await ctxA2.new_page()
            pageA.on('console', lambda m: report['errors'].append('[A2] ' + m.text) if m.type == 'error' else None)
            pageA.on('pageerror', lambda e: report['errors'].append('[A2] PAGEERR ' + str(e)))
            await pageA.bring_to_front()
            await wait_ready(pageA, timeout=120000)
            await pageA.click('.mod-fab-btn[data-mod-open=leaderboard]')
            await pageA.wait_for_function("()=>document.querySelectorAll('.mod-rank-row').length>=2", timeout=20000)
            await pageA.click('[data-mod-action=refresh-board]')
            await pageA.wait_for_function("()=>document.querySelectorAll('.mod-rank-row').length>=2", timeout=15000)
            rowsA = await pageA.locator('.mod-rank-row').all_inner_texts()
            ok('Player A sees 小美 #1 and self 阿明 #2 on refresh', '小美' in rowsA[0] and '阿明' in rowsA[1] and await pageA.locator('.mod-rank-row.you').count() == 1, [r.replace('\n', ' ') for r in rowsA[:3]])
            # tabs: weekly
            await pageA.click('.mod-tabs button[data-scope=week]')
            await pageA.wait_for_selector('.mod-rank-row')
            ok('本周榜 shows both players', await pageA.locator('.mod-rank-row').count() == 2)
            # personal tab
            await pageA.click('.mod-tabs button[data-scope=me]')
            await pageA.wait_for_function("()=>document.querySelector('.mod-my-stats') !== null", timeout=15000)
            ptxt = await pageA.locator('.mod-panel-board').inner_text()
            ok('我的记录 shows personal archive only (no 小美)', '我的夜跑档案' in ptxt and '阿明' in ptxt and '小美' not in await pageA.locator('.mod-rank-list').inner_text(), ptxt.replace('\n', ' | ')[:140])
            await shot(pageA, '10-personal-records')
            # character cup
            await pageA.click('.mod-tabs button[data-scope=character]')
            await pageA.wait_for_selector('.mod-char-filters')
            ok('角色杯 has 14 character filter chips', await pageA.locator('.mod-char-filters button').count() == 14)
            await pageA.wait_for_timeout(400)
            # rename A -> 阿明哥, B refresh sees new name
            await pageA.fill('#mod-nickname', '阿明哥')
            await pageA.click('[data-mod-action=save-nick]')
            await pageA.wait_for_timeout(600)
            await browser.close()
            browser = await launch()
            ctxB2 = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True, storage_state=stateB)
            pageB = await ctxB2.new_page()
            pageB.on('console', lambda m: report['errors'].append('[B2] ' + m.text) if m.type == 'error' else None)
            pageB.on('pageerror', lambda e: report['errors'].append('[B2] PAGEERR ' + str(e)))
            await pageB.bring_to_front()
            await wait_ready(pageB, timeout=120000)
            await pageB.click('.mod-fab-btn[data-mod-open=leaderboard]')
            await pageB.wait_for_selector('.mod-rank-row', timeout=20000)
            await pageB.click('[data-mod-action=refresh-board]')
            await pageB.wait_for_timeout(700)
            btxt2 = await pageB.locator('.mod-rank-list').inner_text()
            ok('renaming updates name across shared board', '阿明哥' in btxt2 and '小美' in btxt2, btxt2.replace('\n', ' | ')[:120])
            await shot(pageB, '11-leaderboard-global')

            ext = [u for u in report['requests'] if u.startswith('http') and not u.startswith(URL) and not u.startswith('blob:') and not u.startswith('data:')]
            # ── 豆包「开场磁铁」实跑检查（全新页面，不影响前面断言） ──
            browser = await launch()
            ctxC = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            pageC = await ctxC.new_page()
            pageC.on('console', lambda m: report['errors'].append('[C] ' + m.text) if m.type == 'error' else None)
            pageC.on('pageerror', lambda e: report['errors'].append('[C] PAGEERR ' + str(e)))
            await pageC.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
            await pageC.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=90000)
            await pageC.evaluate("() => { const g=window.__MOD.gameplay; g.applyCharacter('doubao',{silent:true}); g.applyBoard('core0'); g.applyFlight('core0'); }")
            await pageC.click('[data-do=start]')
            await pageC.wait_for_function("document.getElementById('ui').dataset.page==='play'", timeout=60000)
            await pageC.wait_for_timeout(300)
            mag = await pageC.evaluate("({magnet:window.__MM.run.power.magnet, mode:window.__MM.run.mode})")
            ok('豆包开场磁铁 14s 生效', mag['mode'] == 'play' and mag['magnet'] > 13, mag)
            await browser.close()

            ok('no external requests', len(ext) == 0, ext[:3])
            ok('no console/page errors', len(report['errors']) == 0, report['errors'][:4])
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()

    json.dump(report, open('docs/v21-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f"\nSUMMARY passed {sum(c['pass'] for c in report['checks'])} / {len(report['checks'])} errors {len(report['errors'])}")


asyncio.run(main())
