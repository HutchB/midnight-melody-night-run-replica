#!/usr/bin/env python3
"""Generate character voice lines with standard Mandarin neural voices.

Uses Microsoft Edge's online neural TTS through the `edge-tts` package
(free, no API key, nothing secret stored in the repo). Every line is standard
Mandarin — no dialect voices or dialect wording — and every character has her
or his own voice persona (base voice + rate/pitch tuning).

5 events per character x 10 characters = 50 MP3 clips:
    start  — 起跑
    finish — 冲线
    board  — 开启悬浮滑板 / 护盾
    egg    — 拾到彩蛋
    poke   — 角色互动

Usage:
    python -m pip install -U edge-tts
    python scripts/generate-voices.py [--force] [--only <character>]
"""
import argparse
import asyncio
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
EVENTS = ("start", "finish", "board", "egg", "poke")

# Voice persona per character. Base voices are all standard zh-CN neural
# voices; rate/pitch make each rider recognisable without regional accents.
VOICE_CAST = {
    "melody": {
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "+2%",
        "pitch": "+3Hz",
        "title": "温暖主持女声",
        "start": "我是今晚的领跑，大王 Melody，跟我一起出发吧！",
        "finish": "今晚跑得真痛快，下一场，我们继续发光！",
        "board": "滑板护盾开启，放心往前冲！",
        "egg": "哇，彩蛋被你发现了，运气真好！",
        "poke": "别眨眼，今晚的星光都为你亮着。",
    },
    "moonwing": {
        "voice": "zh-CN-XiaoyiNeural",
        "rate": "-12%",
        "pitch": "-2Hz",
        "title": "清柔月光女声",
        "start": "月白，出发。今晚的风，刚刚好。",
        "finish": "今晚就到这里，月光会记得你。",
        "board": "月光护盾，为你挡下所有风雨。",
        "egg": "小彩蛋，是月亮送给你的礼物。",
        "poke": "抬头看看，今晚的月色真美。",
    },
    "wonton": {
        "voice": "zh-CN-YunxiaNeural",
        "rate": "+2%",
        "pitch": "+2Hz",
        "title": "元气少年音",
        "start": "丸仔出发！吃饱喝足，今晚跑得更快！",
        "finish": "跑完啦，走，请你吃一碗鱼蛋粉！",
        "board": "铁壁护盾上线，稳稳冲过去！",
        "egg": "哈哈，加餐彩蛋到手！",
        "poke": "要不要来一碗热腾腾的鱼蛋粉？",
    },
    "chacha": {
        "voice": "zh-CN-XiaoyiNeural",
        "rate": "+7%",
        "pitch": "+9Hz",
        "title": "元气少女音",
        "start": "茶茶报到！一杯奶茶，冲线不累！",
        "finish": "收工啦，这杯奶茶算我的！",
        "board": "护盾加满，就像奶茶加满料！",
        "egg": "彩蛋到手，今天甜度超标啦！",
        "poke": "三分糖还是全糖？我请客！",
    },
    "redvan": {
        "voice": "zh-CN-YunjianNeural",
        "rate": "-2%",
        "pitch": "-8Hz",
        "title": "沉稳活力男声",
        "start": "红Van到站，坐稳扶好，今晚一路狂飙！",
        "finish": "到站啦，下车记得来杯冰柠檬茶。",
        "board": "老司机开护盾，稳稳带你飞！",
        "egg": "哟，路上还捡到宝了！",
        "poke": "上车吧，系好安全带，我带你飞！",
    },
    "star": {
        "voice": "zh-CN-YunxiNeural",
        "rate": "+5%",
        "pitch": "+4Hz",
        "title": "清爽少年音",
        "start": "星仔上线！今晚和我一起追着星星跑！",
        "finish": "今晚的星星，全都为你闪烁！",
        "board": "星环护盾启动，冲进星河！",
        "egg": "发现一颗隐藏彩蛋，收进我的星图！",
        "poke": "透过我的眼镜，能看到你身上的星光哦。",
    },
    "eggtart": {
        "voice": "zh-CN-XiaoyiNeural",
        "rate": "+10%",
        "pitch": "+14Hz",
        "title": "甜脆可爱女声",
        "start": "蛋挞出炉啦，热乎乎的，今晚我要跑第一！",
        "finish": "跑完啦，奖励自己一个香喷喷的蛋挞！",
        "board": "护盾像蛋挞皮一样酥脆又可靠！",
        "egg": "甜甜的彩蛋，和蛋挞最配啦！",
        "poke": "刚出炉的蛋挞，要不要来一个？",
    },
    "dingding": {
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "-1%",
        "pitch": "-4Hz",
        "title": "温柔电铃女声",
        "start": "叮叮，下一站，旺角。请坐稳，出发。",
        "finish": "叮叮，终点站到了，请慢走。",
        "board": "叮叮护盾已挂挡，一路平安。",
        "egg": "叮咚，彩蛋到站，请查收。",
        "poke": "欢迎乘坐今晚的叮叮夜班车。",
    },
    "tongsu": {
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "-6%",
        "pitch": "+6Hz",
        "title": "清甜糖水女声",
        "start": "糖水煮好啦，慢慢地跑，甜甜蜜蜜过今晚。",
        "finish": "跑完啦，来一碗糖水润润喉。",
        "board": "甜甜的护盾，帮你挡住疲惫。",
        "egg": "哎呀，捡到一颗甜滋滋的彩蛋。",
        "poke": "今天的糖水是芒果西米露，要尝尝吗？",
    },
    "nightingale": {
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "-8%",
        "pitch": "-12Hz",
        "title": "优雅御姐女声",
        "start": "夜莺开嗓，整条街都安静下来听我唱歌。",
        "finish": "曲终，但今晚的夜色还很长。",
        "board": "华彩护盾，为我的舞台亮灯。",
        "egg": "这颗彩蛋，是今晚最特别的掌声。",
        "poke": "想听我为你唱一首只属于夜晚的歌吗？",
    },
    "doubao": {
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "+1%",
        "pitch": "+2Hz",
        "title": "温柔知性女声",
        "start": "豆包来啦，今晚让我陪你一起出发吧！",
        "finish": "今晚辛苦啦，回家记得好好休息。",
        "board": "小助手护盾已就位，放心往前冲！",
        "egg": "发现惊喜彩蛋，今天的运气真不错！",
        "poke": "有什么想对我说的吗？我一直在听哦。",
    },
    "dounailong": {
        "voice": "zh-CN-YunxiaNeural",
        "rate": "+5%",
        "pitch": "+4Hz",
        "title": "元气吃货少年音",
        "start": "豆奶出动！吃饱白饭，跑得飞快！",
        "finish": "跑完啦，再来一碗大米饭！",
        "board": "圆滚滚护盾，弹走所有障碍！",
        "egg": "嘿嘿，彩蛋加餐，太香啦！",
        "poke": "白饭管够吗？我还能再吃三碗！",
    },
    "whalegirl": {
        "voice": "zh-CN-XiaoyiNeural",
        "rate": "+2%",
        "pitch": "+9Hz",
        "title": "元气鲸鱼少女",
        "start": "鲸鱼娘登场，今晚一起游向终点吧！",
        "finish": "到终点啦，奖励自己一碗白米饭！",
        "board": "鲸尾护盾展开，水花四溅！",
        "egg": "咕噜咕噜，捡到一颗小彩蛋！",
        "poke": "主人，今天的白饭准备好了吗？",
    },
}


async def synth(cid, event, cfg, sem, force, stats):
    out = OUT / f"voice-{cid}-{event}.mp3"
    if out.exists() and out.stat().st_size > 2000 and not force:
        stats["skipped"] += 1
        return
    text = cfg[event]
    async with sem:
        for attempt in range(1, 5):
            try:
                comm = edge_tts.Communicate(
                    text,
                    cfg["voice"],
                    rate=cfg["rate"],
                    pitch=cfg["pitch"],
                )
                tmp = out.with_suffix(".mp3.part")
                await comm.save(str(tmp))
                if tmp.stat().st_size < 1500:
                    raise RuntimeError(f"clip too small ({tmp.stat().st_size} bytes)")
                tmp.replace(out)
                stats["made"] += 1
                print(f"  ok  {out.name:34s} {out.stat().st_size:6d} B  {text}", flush=True)
                return
            except Exception as err:  # noqa: BLE001 - retry network/tts hiccups
                if attempt == 4:
                    stats["failed"].append(f"{cid}:{event}: {err}")
                    print(f"  FAIL {cid}:{event}: {err}", file=sys.stderr, flush=True)
                else:
                    await asyncio.sleep(1.5 * attempt)


async def main_async(args):
    stats = {"made": 0, "skipped": 0, "failed": []}
    sem = asyncio.Semaphore(4)
    jobs = []
    for cid, cfg in VOICE_CAST.items():
        if args.only and cid != args.only:
            continue
        for event in EVENTS:
            jobs.append(synth(cid, event, cfg, sem, args.force, stats))
    await asyncio.gather(*jobs)
    print(f"voices: {stats['made']} generated, {stats['skipped']} skipped, {len(stats['failed'])} failed")
    if stats["failed"]:
        for item in stats["failed"]:
            print(" -", item, file=sys.stderr)
        return 1
    return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true", help="regenerate existing clips")
    ap.add_argument("--only", default="", help="only one character id")
    args = ap.parse_args()
    raise SystemExit(asyncio.run(main_async(args)))


if __name__ == "__main__":
    main()
