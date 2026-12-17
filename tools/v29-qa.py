import asyncio, json, os, shutil, subprocess, threading, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4215
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v29'
DATA_DIR = os.path.abspath('tools/_tmp/v29-board')
report = {'checks': [], 'errors': []}
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:600]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:280] if detail else ''), flush=True)


def api(path, method='GET', body=None, timeout=8):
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


def side(pid, name, character='melody'):
    return {'playerId': pid, 'name': name, 'character': character, 'board': 'core0', 'flight': 'core0'}


async def wait_ready(page, url=PAGE_URL, timeout=120000):
    await page.goto(url, wait_until='networkidle', timeout=120000)
    await page.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=timeout)
    await page.wait_for_timeout(250)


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
        ok('server boots for v2.9 match/restore tests', health.get('ok') is True, health)

        # ── API: broadcast invites, accept/decline, current-room restore ─────
        A = side('p-v29-host-01', '广播甲', 'melody')
        B = side('p-v29-view-01', '在线乙', 'star')
        C = side('p-v29-view-02', '在线丙', 'redvan')
        for x in (A, B, C):
            api('/api/presence', 'POST', {**x, 'state': 'menu'})

        # long-poll wake test: B waits with no invite, then A starts quick match
        result = {}
        def poll_b():
            t0 = time.time()
            result['b'] = api(f'/api/pk/invites?playerId={B["playerId"]}&long=1', timeout=6)
            result['dt'] = time.time() - t0
        th = threading.Thread(target=poll_b)
        th.start()
        await asyncio.sleep(0.35)
        st, q1 = api('/api/pk/quick', 'POST', A)
        th.join(timeout=4)
        inv_id = (q1.get('invite') or {}).get('id')
        q_code = q1.get('room', {}).get('code')
        r_b = result.get('b')
        ok('first random match waits and creates broadcast invite', st == 200 and q1.get('matched') is False and q1.get('room', {}).get('mode') == 'quick' and q1.get('room', {}).get('status') == 'waiting' and bool(inv_id) and q1.get('online') == 3, {'matched': q1.get('matched'), 'online': q1.get('online'), 'invite': inv_id, 'code': q_code})
        ok('online player long-poll wakes immediately with broadcast invite', bool(r_b) and r_b[0] == 200 and len(r_b[1].get('invites', [])) == 1 and r_b[1]['invites'][0].get('id') == inv_id and r_b[1]['invites'][0].get('fromName') == A['name'] and r_b[1]['invites'][0].get('fromPlayerId') == A['playerId'] and result.get('dt', 9) < 1.2, {'dt': round(result.get('dt', 9), 2), 'invites': r_b[1].get('invites') if r_b else None})
        st, inv_c = api(f'/api/pk/invites?playerId={C["playerId"]}')
        ok('broadcast invite reaches all online players', st == 200 and len(inv_c.get('invites', [])) == 1 and inv_c['invites'][0].get('id') == inv_id, inv_c.get('invites'))
        st, inv_a = api(f'/api/pk/invites?playerId={A["playerId"]}')
        ok('initiator sees outgoing invite with online count and zero incoming', st == 200 and len(inv_a.get('invites', [])) == 0 and (inv_a.get('outgoing') or {}).get('id') == inv_id and inv_a.get('outgoing', {}).get('online') == 2, inv_a.get('outgoing'))
        st, baddec = api('/api/pk/invite/decline', 'POST', {'id': 'bad', 'playerId': B['playerId']})
        ok('invalid invite id rejected', st == 400 and baddec.get('ok') is False, {'status': st})
        st, dec = api('/api/pk/invite/decline', 'POST', {'id': inv_id, 'playerId': B['playerId']})
        ok('player can decline broadcast invite', st == 200 and dec.get('ok') is True, dec)
        st, inv_b2 = api(f'/api/pk/invites?playerId={B["playerId"]}')
        ok('declined invite disappears for that player', st == 200 and len(inv_b2.get('invites', [])) == 0, inv_b2.get('invites'))
        st, inv_c2 = api(f'/api/pk/invites?playerId={C["playerId"]}')
        ok('decline does not remove invite for other online players', st == 200 and len(inv_c2.get('invites', [])) == 1, inv_c2.get('invites'))
        st, inv_a2 = api(f'/api/pk/invites?playerId={A["playerId"]}')
        ok('initiator sees declined count', st == 200 and inv_a2.get('outgoing', {}).get('declined') == 1, inv_a2.get('outgoing'))
        st, acc = api('/api/pk/invite/accept', 'POST', {**C, 'id': inv_id})
        ok('accepting invite creates ready 2-player quick room', st == 200 and acc.get('matched') is True and acc.get('room', {}).get('code') == q_code and acc.get('room', {}).get('status') == 'ready' and acc.get('room', {}).get('guest', {}).get('playerId') == C['playerId'], {'status': st, 'code': acc.get('room', {}).get('code')})
        st, cur_a = api(f'/api/pk/current?playerId={A["playerId"]}')
        st2, cur_c = api(f'/api/pk/current?playerId={C["playerId"]}')
        ok('both matched players can restore current room', st == 200 and cur_a.get('inRoom') is True and cur_a.get('code') == q_code and st2 == 200 and cur_c.get('inRoom') is True and cur_c.get('code') == q_code, {'a': cur_a.get('code'), 'c': cur_c.get('code')})
        st, inv_c3 = api(f'/api/pk/invites?playerId={C["playerId"]}')
        st_dup = api('/api/pk/invite/accept', 'POST', {**B, 'id': inv_id})
        ok('matched invite cannot be accepted twice', st_dup[0] == 409 and st_dup[1].get('code') == 'invite_closed', st_dup)
        st_bad = api('/api/pk/invite/accept', 'POST', {**B, 'id': 'nope'})
        ok('accept rejects invalid invite id', st_bad[0] == 400, st_bad)
        st, qa2 = api('/api/pk/quick', 'POST', A)
        stc, qc2 = api('/api/pk/quick', 'POST', C)
        ok('quick-match re-query keeps existing ready room', st == 200 and qa2.get('matched') is True and qa2.get('room', {}).get('code') == q_code and stc == 200 and qc2.get('room', {}).get('code') == q_code, qa2.get('matched'))

        # refresh keeps invite id, declined persists
        st, qb = api('/api/pk/quick', 'POST', B)
        b_inv = (qb.get('invite') or {}).get('id')
        b_code = qb.get('room', {}).get('code')
        st, ref1 = api('/api/pk/quick', 'POST', B)
        ok('quick refresh keeps same invite id and extends broadcast', st == 200 and ref1.get('matched') is False and (ref1.get('invite') or {}).get('id') == b_inv, {'id': b_inv, 'refresh': (ref1.get('invite') or {}).get('id')})
        api('/api/pk/invite/decline', 'POST', {'id': b_inv, 'playerId': C['playerId']})
        st, ref2 = api('/api/pk/quick', 'POST', B)
        ok('refresh preserves declined list', st == 200 and (ref2.get('invite') or {}).get('declined') == 1 and (ref2.get('invite') or {}).get('id') == b_inv, ref2.get('invite'))
        # already in another room: accept returns code + room
        st, room_a = api('/api/pk/room', 'POST', {**A, 'maxPlayers': 2})
        ok('create room rejected for player already in a room with room data', st == 409 and room_a.get('code') == 'already_in_room' and room_a.get('room', {}).get('code') == q_code, {'status': st, 'code': room_a.get('code')})
        st, acc_busy = api('/api/pk/invite/accept', 'POST', {**A, 'id': b_inv})
        ok('accept while already in another room returns 409 with current room', st == 409 and acc_busy.get('code') == 'already_in_room' and acc_busy.get('room', {}).get('code') == q_code, {'status': st, 'code': acc_busy.get('code'), 'room': acc_busy.get('room', {}).get('code')})
        st_leave = api('/api/pk/leave', 'POST', {'code': q_code, 'playerId': C['playerId']})
        st_bgone = api(f'/api/pk/current?playerId={A["playerId"]}')
        ok('leaving quick room releases player and clears restore state', st_leave[0] == 200 and st_leave[1].get('closed') is True and st_bgone[0] == 200 and st_bgone[1].get('inRoom') is False, {'leave': st_leave, 'current': st_bgone[1].get('inRoom')})
        st, inv_c4 = api(f'/api/pk/invites?playerId={A["playerId"]}')
        ok('leaving matched quick room keeps other player broadcast visible to online players', st == 200 and len(inv_c4.get('invites', [])) == 1 and inv_c4['invites'][0].get('id') == b_inv, inv_c4.get('invites'))
        api('/api/pk/leave', 'POST', {'code': b_code, 'playerId': B['playerId']})
        st, inv_c5 = api(f'/api/pk/invites?playerId={C["playerId"]}')
        ok('leaving/cancelling waiting quick room clears invite for others', st == 200 and len(inv_c5.get('invites', [])) == 0, inv_c5.get('invites'))
        st, cur_none = api('/api/pk/current?playerId=p-v29-nobody-1')
        ok('current endpoint returns inRoom=false for unknown player', st == 200 and cur_none.get('inRoom') is False and cur_none.get('room') is None, cur_none)

        # ── Browser: invite notification UI + accept/decline + reload restore ─
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctxA = await browser.new_context(viewport={'width': 900, 'height': 620}, bypass_csp=True)
            ctxB = await browser.new_context(viewport={'width': 420, 'height': 820}, bypass_csp=True)
            pageA = await ctxA.new_page()
            pageA.on('pageerror', lambda e: report['errors'].append('A PAGEERR ' + str(e)))
            pageA.on('console', lambda m: report['errors'].append('A ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageA)
            pidA = await pageA.evaluate("window.__MOD.store.getPlayerId()")
            nameA = await pageA.evaluate("window.__MOD.store.getDisplayName()")
            await pageA.click('.mod-fab-btn[data-mod-open=pk]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)

            pageB = await ctxB.new_page()
            pageB.on('pageerror', lambda e: report['errors'].append('B PAGEERR ' + str(e)))
            pageB.on('console', lambda m: report['errors'].append('B ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            await wait_ready(pageB)
            pidB = await pageB.evaluate("window.__MOD.store.getPlayerId()")
            nameB = await pageB.evaluate("window.__MOD.store.getDisplayName()")

            # A clicks quick match -> B receives banner notification with accept/decline
            await pageA.click('[data-mod-action=pk-quick]')
            await pageA.wait_for_selector('.mod-pk-roomtop', timeout=10000)
            await pageA.wait_for_function("() => document.querySelector('[data-pk-wait-info]')?.textContent.includes('广播')", timeout=8000)
            wait_txt = await pageA.locator('[data-pk-wait-info]').inner_text()
            ok('random match waiting UI shows broadcast status + cancel entry', '广播' in wait_txt and await pageA.locator('[data-mod-action=pk-leave]').count() == 1, wait_txt)
            await pageB.wait_for_selector('#mod-pk-invite:not([hidden])', timeout=15000)
            banner_txt = await pageB.locator('#mod-pk-invite').inner_text()
            ok('online player receives invite notification with inviter name and actions', nameA in banner_txt and '接受' in banner_txt and '拒绝' in banner_txt and await pageB.locator('[data-mod-action=pk-invite-accept]').count() == 1 and await pageB.locator('[data-mod-action=pk-invite-decline]').count() == 1, banner_txt.replace('\n', ' ')[:180])
            await pageB.wait_for_timeout(450)
            await pageB.screenshot(path=f'{OUT}/01-invite-banner-mobile.png')

            # B declines -> banner hides; A sees declined count
            await pageB.click('[data-mod-action=pk-invite-decline]')
            await pageB.wait_for_function("document.getElementById('mod-pk-invite')?.hidden === true", timeout=8000)
            ok('decline hides notification locally', True)
            try:
                await pageA.wait_for_function("() => document.querySelector('[data-pk-wait-info]')?.textContent.includes('1 人拒绝')", timeout=12000)
                declined_txt = await pageA.locator('[data-pk-wait-info]').inner_text()
                declined_ok = '1 人拒绝' in declined_txt
            except Exception as e:
                declined_txt = await pageA.locator('[data-pk-wait-info]').inner_text()
                declined_ok = False
            ok('initiator waiting status reflects declined player', declined_ok, declined_txt)

            # A cancels waiting quick room -> lobby; starts again -> B accepts -> both in room
            await pageA.click('[data-mod-action=pk-leave]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            ok('cancel waiting quick room returns to PK lobby', True)
            await pageB.wait_for_function("document.getElementById('mod-pk-invite')?.hidden === true", timeout=10000)
            await pageA.click('[data-mod-action=pk-quick]')
            await pageA.wait_for_selector('.mod-pk-roomtop', timeout=10000)
            code_quick = (await pageA.locator('.mod-pk-code').inner_text()).strip()
            await pageB.wait_for_selector('#mod-pk-invite:not([hidden])', timeout=15000)
            await pageB.click('[data-mod-action=pk-invite-accept]')
            await pageB.wait_for_selector('.mod-pk-roomtop', timeout=15000)
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=15000)
            code_b = (await pageB.locator('.mod-pk-code').inner_text()).strip()
            await pageA.wait_for_selector('[data-mod-action=pk-start]', timeout=15000)
            ok('accepting invite opens PK room on invitee and readies inviter', code_b == code_quick and await pageB.locator('#mod-pk-invite').evaluate("el => el.hidden") is True, {'quick': code_quick, 'b': code_b})
            ok('invitee PK panel auto-opens and shows leave-room entry', await pageB.locator('[data-mod-action=pk-leave]').is_visible() and await pageB.locator('.mod-pk-arena .mod-pk-player:not(.waiting)').count() == 2)
            await pageA.screenshot(path=f'{OUT}/02-quick-accepted.png')

            # A leaves quick room -> closes; B returns to lobby, then B can quick-match without 409
            await pageA.click('[data-mod-action=pk-leave]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageB.wait_for_selector('.mod-pk-lobby', timeout=15000)
            await pageB.click('[data-mod-action=pk-quick]')
            await pageB.wait_for_selector('.mod-pk-roomtop', timeout=10000)
            await pageB.wait_for_function("() => document.querySelector('[data-pk-wait-info]')?.textContent.includes('广播')", timeout=8000)
            ok('after leaving room player can random-match again without being stuck', await pageB.locator('.mod-pk-error').count() == 0 and await pageB.locator('.mod-pk-code').count() == 1)
            await pageB.click('[data-mod-action=pk-leave]')
            await pageB.wait_for_selector('.mod-pk-lobby', timeout=10000)

            # Host creates friend room; B joins via invite link; reload without query restores room + leave entry
            await pageA.click('[data-mod-action=pk-create]')
            await pageA.wait_for_selector('.mod-pk-roomtop', timeout=10000)
            code_friend = (await pageA.locator('.mod-pk-code').inner_text()).strip()
            await pageB.goto(f'{PAGE_URL}?pk={code_friend}', wait_until='networkidle', timeout=120000)
            await pageB.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=120000)
            await pageB.wait_for_selector('#mod-pk-code', timeout=15000)
            prefill = await pageB.locator('#mod-pk-code').input_value()
            await pageB.click('[data-mod-action=pk-join]')
            await pageB.wait_for_selector('.mod-pk-status.ready', timeout=15000)
            ok('invite link joins existing friend room', prefill == code_friend and (await pageB.locator('.mod-pk-code').inner_text()).strip() == code_friend, {'prefill': prefill, 'code': code_friend})

            # reload page B at base URL (without ?pk=) -> server/local restore shows room itself + leave
            await pageB.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
            await pageB.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=120000)
            await pageB.wait_for_selector('.mod-pk-roomtop', timeout=20000)
            restored_code = (await pageB.locator('.mod-pk-code').inner_text()).strip()
            restored_btn = (await pageB.locator('[data-mod-action=pk-leave]').inner_text()).strip()
            ok('reopening app restores joined room automatically with leave-room entry', restored_code == code_friend and '离开房间' in restored_btn and await pageB.locator('.mod-pk-lobby').count() == 0, {'code': restored_code, 'btn': restored_btn})
            await pageB.screenshot(path=f'{OUT}/03-restored-room-mobile.png')

            # leave restored room -> lobby -> quick match works
            await pageB.click('[data-mod-action=pk-leave]')
            await pageB.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageB.click('[data-mod-action=pk-quick]')
            await pageB.wait_for_selector('.mod-pk-roomtop', timeout=10000)
            ok('leaving restored room re-enables random match', await pageB.locator('.mod-pk-error').count() == 0 and await pageB.locator('.mod-pk-code').count() == 1)
            await pageB.click('[data-mod-action=pk-leave]')
            await pageB.wait_for_selector('.mod-pk-lobby', timeout=10000)

            # host reload also restores its own room, then leave
            await pageA.goto(PAGE_URL, wait_until='networkidle', timeout=120000)
            await pageA.wait_for_function("!document.getElementById('boot') && document.documentElement.dataset.modReady==='true'", timeout=120000)
            await pageA.wait_for_selector('.mod-pk-roomtop', timeout=20000)
            host_restored = (await pageA.locator('.mod-pk-code').inner_text()).strip()
            ok('room creator also sees restored room after reload', host_restored == code_friend and await pageA.locator('[data-mod-action=pk-leave]').is_visible(), host_restored)
            await pageA.click('[data-mod-action=pk-leave]')
            await pageA.wait_for_selector('.mod-pk-lobby', timeout=10000)
            await pageB.wait_for_selector('.mod-pk-lobby', timeout=15000)
            ok('leaving restored host room closes room and returns guest to lobby', True)

            await ctxA.close()
            await ctxB.close()
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    if report['errors']:
        ok('no console/page errors during v2.9 flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.9 flow', True)
    json.dump(report, open('docs/v29-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
