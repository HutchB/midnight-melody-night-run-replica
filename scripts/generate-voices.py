#!/usr/bin/env python3
"""Generate character voice lines with the Kitta Audio (Fish Audio) Open API.

The API key is read ONLY from the server-side environment variable
FISHAUDIO_API_KEY and is never written into the repository or shipped to the
browser. Generated MP3 clips are committed as static game assets.

Usage:
    export FISHAUDIO_API_KEY="..."
    python scripts/generate-voices.py [--force] [--only <character>]
"""
import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
ENDPOINT = "https://fishaudio.org/api/open/v1/speech/tts"

# Voice IDs are from the account's Kitta Audio voice library; every voice was
# verified via GET /api/open/v1/voices/{id} before being locked in here.
VOICE_CAST = {
    "melody": {
        "voiceId": "1c903023-b2aa-49a6-a508-f7274e41b0db",
        "title": "粤语-主持人",
        "lang": "yue",
        "start": "我係大王 Melody，今晚同你一齊夜跑！",
        "finish": "今晚跑得够痛快，听日再嚟过！",
    },
    "moonwing": {
        "voiceId": "ac59f737-f667-4135-8047-a572e93e7f32",
        "title": "温柔",
        "lang": "zh",
        "start": "月白，出发。今晚的风，刚刚好。",
        "finish": "今晚就到这里，月光会记得你。",
    },
    "wonton": {
        "voiceId": "109831df-6eea-4d73-9f67-96658acc85bf",
        "title": "百里胖胖（粤语）",
        "lang": "yue",
        "start": "丸仔出動！今晚食飽，跑得更快！",
        "finish": "跑完啦，是时候去食碗鱼蛋粉！",
    },
    "chacha": {
        "voiceId": "f9a342e5-3418-4e88-9603-e86a8ef13f91",
        "title": "甜妹子-夹子",
        "lang": "zh",
        "start": "茶茶报到！一杯奶茶，冲线不累！",
        "finish": "收工啦，这杯奶茶算我的！",
    },
    "redvan": {
        "voiceId": "66e948cf-74f0-4a61-a94e-c4f8d71e9e32",
        "title": "沉稳粤语男声",
        "lang": "yue",
        "start": "红Van埋站，坐稳，今晚飙到尽！",
        "finish": "到站啦，落车记得饮冻柠茶。",
    },
    "star": {
        "voiceId": "75580460-d8a3-4725-a74d-ee7637064fae",
        "title": "四点男粤语版本",
        "lang": "yue",
        "start": "星仔上線！今晚同你追住啲星跑！",
        "finish": "今晚啲星，全部為你閃！",
    },
    "eggtart": {
        "voiceId": "b329fb9a-e566-579a-ac67-d79c774a8b30",
        "title": "咏琳·可爱女声",
        "lang": "yue",
        "start": "蛋挞出炉，热辣辣，今晚跑第一！",
        "finish": "跑完啦，奖励自己一件热蛋挞！",
    },
    "dingding": {
        "voiceId": "c58e6298-bf7a-58b9-913f-5c705c3e8353",
        "title": "咏琳·温柔女士",
        "lang": "yue",
        "start": "叮叮，下一站，旺角。坐稳，出发。",
        "finish": "叮叮，终点站到啦，请落车。",
    },
    "tongsu": {
        "voiceId": "3d0705d0-e8cb-44c7-a240-2c5b6d8dee0a",
        "title": "甜美女声",
        "lang": "zh",
        "start": "糖水煮好啦，慢慢跑，甜甜过今晚。",
        "finish": "跑完啦，来一碗糖水润润喉。",
    },
    "nightingale": {
        "voiceId": "67744ee9-c026-41c1-9b1d-f0a823b5bb70",
        "title": "御姐",
        "lang": "zh",
        "start": "夜莺开口，整条街都得安静听我唱歌。",
        "finish": "曲终，但今晚的夜还很长。",
    },
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true", help="regenerate existing clips")
    ap.add_argument("--only", default="", help="only one character id")
    args = ap.parse_args()

    key = os.environ.get("FISHAUDIO_API_KEY", "").strip()
    if not key:
        print("FISHAUDIO_API_KEY is not set; refusing to generate.", file=sys.stderr)
        return 2

    made = 0
    skipped = 0
    for cid, cfg in VOICE_CAST.items():
        if args.only and cid != args.only:
            continue
        for event in ("start", "finish"):
            out = OUT / f"voice-{cid}-{event}.mp3"
            if out.exists() and not args.force:
                skipped += 1
                continue
            body = json.dumps({"text": cfg[event], "voiceId": cfg["voiceId"]}).encode("utf-8")
            req = urllib.request.Request(
                ENDPOINT,
                data=body,
                method="POST",
                headers={
                    "Authorization": f"Bearer {key}",
                    "Content-Type": "application/json",
                    "Idempotency-Key": f"mm-voice-{cid}-{event}",
                },
            )
            remaining = None
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    ctype = resp.headers.get("Content-Type", "")
                    remaining = resp.headers.get("X-Openapi-Quota-Remaining")
                    audio = resp.read()
                    if resp.status != 200 or not ctype.startswith("audio/") or len(audio) < 1000:
                        raise RuntimeError(f"unexpected response {resp.status} {ctype} {len(audio)}B")
                    out.write_bytes(audio)
                    made += 1
                    print(f"OK  {out.name:28s} {len(audio):7d}B  quota-left={remaining}")
            except urllib.error.HTTPError as e:
                detail = e.read().decode("utf-8", "replace")[:300]
                print(f"ERR {cid}/{event}: HTTP {e.code} {detail}", file=sys.stderr)
                if e.code == 402:
                    print("Quota exhausted; stopping.", file=sys.stderr)
                    return 3
                return 1
            except Exception as e:
                print(f"ERR {cid}/{event}: {e}", file=sys.stderr)
                return 1
            # Be gentle with the API; short clips synthesize fast.
            time.sleep(0.4)
    print(f"done: generated {made}, skipped {skipped}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
