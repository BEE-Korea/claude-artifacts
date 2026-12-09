#!/usr/bin/env python3
"""대본(json) → 장면마다 음성 파일 + 길이표(js).

    python3 tools/narrate.py motion/bee-intro.script.json ko edge ko-KR-SunHiNeural
    GEMINI_BUDGET_WON=<상한> python3 tools/narrate.py motion/bee-intro.script.json ko gemini Kore

결과 (대본 파일 옆):
    audio/<이름>/<lang>/<장면>.wav       장면별 음성 (48kHz 모노, 앞뒤 무음 잘라 냄)
    <이름>.narr-<lang>.js                window.NARR = {장면: {dur, text}, _voice}
HTML 이 이 길이표를 읽어 장면 길이를 목소리에 맞춘다(목소리가 바뀌면 영상 길이가 저절로 바뀐다).
이미 있는 파일은 같은 글·같은 목소리면 다시 만들지 않는다(돈 드는 엔진 때문에).
"""
import json
import time
import urllib.error
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(__file__))
import tts  # noqa: E402


def dur(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                capture_output=True, text=True).stdout)


def trim(p):
    """앞뒤 무음 제거 — 장면 박자를 우리가 정한다."""
    t = p + ".t.wav"
    f = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", p, "-af", f, t], check=True)
    os.replace(t, p)


TEMPO0 = float(os.environ.get("NARR_TEMPO", "1"))  # 예: NARR_TEMPO=1.1 → 1.1배 빠르게(대본 표지에 @1.1 이 붙는다) · 장면만 다르게: 대본 값을 {"text":…, "tempo":1.08}


def main():
    src, lang, engine, voice = sys.argv[1:5]
    script = json.load(open(src))[lang]
    base = os.path.dirname(os.path.abspath(src))
    name = os.path.basename(src).split(".")[0]
    out_dir = os.path.join(base, "audio", name, lang)
    os.makedirs(out_dir, exist_ok=True)
    stamp_p = os.path.join(out_dir, "_made.json")
    stamp = json.load(open(stamp_p)) if os.path.exists(stamp_p) else {}
    narr = {"_voice": f"{engine}:{voice}"}
    for sid, val in script.items():
        text, TEMPO = (val["text"], float(val.get("tempo", TEMPO0))) if isinstance(val, dict) else (val, TEMPO0)
        wav = os.path.join(out_dir, f"{sid}.wav")
        key = f"{engine}:{voice}:{text}" + (f"@{TEMPO}" if TEMPO != 1 else "")
        if not (os.path.exists(wav) and stamp.get(sid) == key):
            if engine == "gemini":
                for n in range(6):  # 429 = 사용량 제한 — 운영 기능과 같은 키라 몰아 부르지 않고 기다린다 (12/2)
                    try:
                        tts.gemini(voice, text, wav, "")
                        break
                    except urllib.error.HTTPError as e:
                        body = e.read()[:400].decode("utf-8", "replace") if hasattr(e, "read") else ""
                        if e.code != 429 or n == 5:
                            print(f"  {sid}: {e.code} {body}", flush=True)  # 하루 한도(PerDay)인지 분당 한도인지 알게 (12/9)
                            raise
                        print(f"  {sid}: 429 — 45초 뒤 다시 ({n + 1}/5) {body[:160]}", flush=True)
                        time.sleep(45)
            else:
                tts.edge(voice, text, wav, "+0%")
            trim(wav)
            if TEMPO != 1:  # 빠른 판(12/2 갈라디아서 쇼츠 — 젊은 사람 템포) · 음높이는 그대로
                t = wav + ".f.wav"
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", f"atempo={TEMPO}", "-ar", "48000", "-ac", "1", t], check=True)
                os.replace(t, wav)
            stamp[sid] = key
            json.dump(stamp, open(stamp_p, "w"), ensure_ascii=False, indent=1)
        narr[sid] = {"dur": round(dur(wav), 3), "text": text}
        print(f"  {sid:9s} {narr[sid]['dur']:5.2f}초  {text[:40]}")
    js = os.path.join(base, f"{name}.narr-{lang}.js")
    open(js, "w").write("window.NARR=" + json.dumps(narr, ensure_ascii=False, indent=1) + ";\n")
    print(f"→ {js} · 합계 {sum(v['dur'] for k, v in narr.items() if k != '_voice'):.1f}초")


if __name__ == "__main__":
    main()
