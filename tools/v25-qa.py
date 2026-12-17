import asyncio, json, os, shutil, subprocess, time, urllib.request, urllib.error
from playwright.async_api import async_playwright

PORT = 4209
URL = f'http://127.0.0.1:{PORT}/'
PAGE_URL = f'http://127.0.0.1:{PORT}/qa.html'
OUT = 'screenshots/v25'
DATA_DIR = os.path.abspath('tools/_tmp/v25-board')
report = {'checks': [], 'errors': []}
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
ARGS = ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']


def ok(name, cond, detail=''):
    report['checks'].append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:600]})
    print(('PASS ' if cond else 'FAIL ') + name + (' :: ' + str(detail)[:260] if detail else ''), flush=True)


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
    await page.wait_for_timeout(400)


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
        ok('server boots for v2.5 difficulty tests', health.get('ok') is True, health)

        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=CHROME, headless=True, args=ARGS)
            ctx = await browser.new_context(viewport={'width': 1440, 'height': 900}, bypass_csp=True)
            page = await ctx.new_page()
            page.on('pageerror', lambda e: report['errors'].append('PAGEERR ' + str(e)))
            page.on('console', lambda m: report['errors'].append(m.text) if m.type == 'error' else None)
            await wait_ready(page)
            ok('page boots with difficulty mod', await page.evaluate("typeof window.__MOD.gameplay.speedScaleAt === 'function' && typeof window.__MOD.gameplay.generatePattern === 'function'"))

            route_res = await page.evaluate("""() => {
              const M = window.__MOD, g = M.gameplay, route = M.mm.run.route;
              const adv = new Set(['junction', 'transfer', 'doublet', 'blossom']);
              const basic = new Set(['flank', 'roof', 'hop', 'duck', 'cross', 'express', 'hurdle', 'fork', 'breath']);
              route.reset(13579, 0);
              route.prolong(4300);
              const log = (route.mmPatternLog || []).slice();
              const sig1 = log.map(x => x.at.toFixed(1) + ':' + x.name).join(',');
              const blocks = route.blocks.length;
              const items = route.items.length;
              const early = log.filter(x => x.at < 200).map(x => x.name);
              const mid = log.filter(x => x.at >= 700 && x.at < 1600);
              const late = log.filter(x => x.at >= 2000);
              const avgGap = (arr) => {
                const gs = [];
                for (let i = 1; i < arr.length; i++) gs.push(arr[i].at - arr[i - 1].at);
                return gs.reduce((a, b) => a + b, 0) / Math.max(1, gs.length);
              };
              const gaps = log.slice(1).map((x, i) => x.at - log[i].at);
              const earlyLog = log.filter(x => x.at < 800 && x.gap);
              const lateLog = log.filter(x => x.at >= 2000 && x.gap);
              const avgBaseGap = (arr) => arr.reduce((a, x) => a + x.gap, 0) / Math.max(1, arr.length);
              const tierAt = (d) => { const t = g.difficultyInfoAt(d); return { idx: t.index, name: t.name, scoreMult: t.scoreMult, coinMult: t.coinMult, speed: g.speedScaleAt(d), gap: t.gapMult }; };
              route.reset(13579, 0);
              route.prolong(4300);
              const sig2 = (route.mmPatternLog || []).map(x => x.at.toFixed(1) + ':' + x.name).join(',');
              route.reset(24680, 0);
              route.prolong(4300);
              const sig3 = (route.mmPatternLog || []).map(x => x.at.toFixed(1) + ':' + x.name).join(',');
              return {
                blocks, items, logLen: log.length, det: sig1 === sig2, diffSeed: sig1 !== sig3,
                early, advEarly: early.filter(n => adv.has(n)).length, allEarlyBasic: early.every(n => basic.has(n)),
                midCount: mid.length, midAdv: mid.filter(x => adv.has(x.name)).length,
                lateCount: late.length, lateAdv: late.filter(x => adv.has(x.name)).length,
                earlyGap: avgBaseGap(earlyLog), lateGap: avgBaseGap(lateLog),
                minGap: Math.min(...gaps), maxGap: Math.max(...gaps),
                tiers: [0, 1800, 3600, 5400, 7200, 20000].map(d => ({ d, ...tierAt(d) })),
              };
            }""")
            ok('route generator produces blocks/items deterministically per seed', route_res['blocks'] > 5 and route_res['items'] > 20 and route_res['logLen'] > 80 and route_res['det'] is True and route_res['diffSeed'] is True, {'blocks': route_res['blocks'], 'items': route_res['items'], 'log': route_res['logLen'], 'det': route_res['det']})
            ok('advanced patterns fade in smoothly (none before 200m, present later)', route_res['advEarly'] == 0 and route_res['allEarlyBasic'] and route_res['midAdv'] >= 1 and route_res['lateAdv'] >= 1, {'advEarly': route_res['advEarly'], 'early': route_res['early'][:8], 'mid': [route_res['midAdv'], route_res['midCount']], 'late': [route_res['lateAdv'], route_res['lateCount']]})
            ok('spacing tightens in later cycles with safe bounds', route_res['lateGap'] < route_res['earlyGap'] and route_res['minGap'] >= 20 and route_res['maxGap'] <= 90, {'earlyGap': round(route_res['earlyGap'], 2), 'lateGap': round(route_res['lateGap'], 2), 'min': round(route_res['minGap'], 2), 'max': round(route_res['maxGap'], 2)})
            t = route_res['tiers']
            ok('difficulty tiers: 1800m cycle, speed +4%/cycle, score/coin multipliers', [x['idx'] for x in t] == [0, 1, 2, 3, 4, 4] and abs(t[0]['speed'] - 1.0) < 1e-9 and abs(t[1]['speed'] - 1.04) < 1e-9 and abs(t[2]['speed'] - 1.08) < 1e-9 and abs(t[4]['speed'] - 1.16) < 1e-9 and abs(t[1]['scoreMult'] - 1.05) < 1e-9 and abs(t[2]['scoreMult'] - 1.12) < 1e-9 and abs(t[4]['scoreMult'] - 1.35) < 1e-9 and abs(t[2]['coinMult'] - 0.16) < 1e-9 and t[4]['name'] == '第四轮回 · 夜魔', t)

            speed_res = await page.evaluate("""() => {
              const M = window.__MOD, run = M.mm.run;
              const desc = Object.getOwnPropertyDescriptor(run, 'speed');
              const oldMode = run.mode, oldDist = run.distance, oldSpeed = run.speed;
              run.mode = 'play';
              run.distance = 0;
              run.speed = 20;
              const s0 = run.speed;
              run.distance = 3600;
              const s3600 = run.speed;
              run.distance = 7200;
              const s7200 = run.speed;
              run.mode = oldMode;
              run.distance = oldDist;
              run.speed = oldSpeed;
              return { hasAccessor: !!(desc && desc.get && desc.set), s0, s3600, s7200 };
            }""")
            ok('run speed getter scales by cycle tier (1.0 / 1.08 / 1.16)', speed_res['hasAccessor'] and abs(speed_res['s0'] - 20) < 1e-9 and abs(speed_res['s3600'] - 21.6) < 1e-9 and abs(speed_res['s7200'] - 23.2) < 1e-9, speed_res)

            finish_res = await page.evaluate("""async () => {
              const M = window.__MOD, p = M.mm.profile;
              const before = { best: p.data.best, balance: p.data.balance };
              const fake = { score: 10000, distance: 4000, boxes: 0, letters: 0, flowers: 0, coins: 100 };
              const res = p.finish(fake);
              await new Promise(r => setTimeout(r, 200));
              const last = M.store.meta.lastResult;
              return {
                score: res.score, bonus: res.bonus, coins: res.coins,
                difficulty: res.mod && res.mod.difficulty, modBonus: res.mod && res.mod.modBonus,
                before, after: { best: p.data.best, balance: p.data.balance },
                last: last && { score: last.score, difficulty: last.difficulty, modBonus: last.modBonus },
              };
            }""")
            ok('cycle 2 finish multiplies score x1.12 and adds 16% settlement coins', finish_res['score'] == 11200 and finish_res['bonus'] == 16 and finish_res['difficulty']['tier'] == 2 and finish_res['difficulty']['scoreMult'] == 1.12 and finish_res['modBonus']['difficulty'] == 16 and finish_res['modBonus']['total'] == 16 and finish_res['after']['best'] == 11200 and finish_res['after']['balance'] - finish_res['before']['balance'] == 116 and finish_res['last']['difficulty']['tier'] == 2, finish_res)

            # tier 0 results must keep legacy score / no difficulty bonus
            low_res = await page.evaluate("""() => {
              const M = window.__MOD, p = M.mm.profile;
              const before = p.data.balance;
              const fake = { score: 5000, distance: 1000, boxes: 0, letters: 0, flowers: 0, coins: 50 };
              const res = p.finish(fake);
              return { score: res.score, bonus: res.bonus, coins: res.coins, modBonus: res.mod && res.mod.modBonus, delta: p.data.balance - before };
            }""")
            ok('tier 0 (under 1800m) keeps original score/rewards', low_res['score'] == 5000 and low_res['bonus'] == 0 and low_res['modBonus']['difficulty'] == 0 and low_res['delta'] == 50, low_res)

            # finish hook tier 4 (7200m+) sanity
            high_res = await page.evaluate("""() => {
              const M = window.__MOD, p = M.mm.profile;
              const fake = { score: 10000, distance: 7300, boxes: 0, letters: 0, flowers: 0, coins: 200 };
              const res = p.finish(fake);
              return { score: res.score, bonus: res.bonus, difficulty: res.mod && res.mod.difficulty, modBonus: res.mod && res.mod.modBonus };
            }""")
            ok('tier 4 finish: x1.35 score and 40% coin bonus', high_res['score'] == 13500 and high_res['bonus'] == 80 and high_res['difficulty']['tier'] == 4 and high_res['modBonus']['difficulty'] == 80, high_res)
            await page.screenshot(path=f'{OUT}/01-difficulty.png')
            await ctx.close()
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    if report['errors']:
        ok('no console/page errors during v2.5 flow', False, report['errors'][:4])
    else:
        ok('no console/page errors during v2.5 flow', True)
    json.dump(report, open('docs/v25-qa-report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    passed = sum(c['pass'] for c in report['checks'])
    print(f"\nSUMMARY passed {passed} / {len(report['checks'])} errors {len(report['errors'])}", flush=True)


asyncio.run(main())
