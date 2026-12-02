#!/usr/bin/env python3
"""내레이션 음성 만들기 — 모션 영상(motion/*.html)용.

    python3 tools/tts.py gemini Kore  "읽을 글" out.wav [--style "차분한 다큐 내레이션"]
    python3 tools/tts.py edge ko-KR-SunHiNeural "읽을 글" out.wav [--rate +0%]

엔진
- gemini : gemini-3.8-flash-tts. ⚠️ 키 하나를 운영 7기능이 같이 쓴다 → 반드시 지출 상한을 거친다
           (~/scripts/book-transfer/gemini_budget.py · 기본 상한 0원). 부를 때 그 자리에서
           GEMINI_BUDGET_WON=<이번 달 상한> 을 준다. 요율은 상한용 정가(출력 $9.00/1M, 2026-11-29
           ai.google.dev/gemini-api/docs/pricing 직접 읽음 · 2027-01-01 부터 $18.00) — 요율표에 없어서
           GEMINI_WON_PER_MTOK 로 명시한다(장부에 출처가 남는다).
- edge   : Microsoft Edge 낭독 음성(uvx edge-tts). 무료 · 키 없음. ⚠️ 공식 API 가 아니라 막힐 수 있다.

결과는 언제나 48kHz 모노 wav (ffmpeg 로 맞춘다) — 영상 합치기에서 그대로 쓴다.
"""
import base64
import json
import os
import subprocess
import sys
import tempfile
import urllib.request

GEMINI_MODEL = "gemini-3.8-flash-tts"
GEMINI_RATE_WON = 9.00 * 1500  # 상한 요율: 정가 출력 $9.00/1M × 1,500원 (2026-11-29 확인)


def to_wav48(src, out, fmt_args=()):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *fmt_args, "-i", src, "-ar", "48000", "-ac", "1", out], check=True)


def gemini(voice, text, out, style):
    sys.path.insert(0, os.path.expanduser("~/scripts/book-transfer"))
    os.environ.setdefault("GEMINI_WON_PER_MTOK", str(GEMINI_RATE_WON))
    import gemini_budget as gb
    gb.guard("motion-tts", GEMINI_MODEL, 어림토큰=3000)
    # ⚠️ 지시문을 본문 앞에 그냥 붙이면 그것까지 소리 내어 읽는다 · systemInstruction 은 400 (2026-11-29 받아쓰기로 확인)
    #    → 문서의 「연출 노트 / 대본」 형식으로 나눈다
    #    「연출 노트 / 대본」 형식도 노트를 읽었다(3번 시도, 약 2,400 토큰) → 지시 없이 대본만 넣는다. style 인자는 무시
    prompt = text
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    key = open(os.path.expanduser("~/.keys/gemini")).read().strip()
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
    d = json.load(urllib.request.urlopen(req, timeout=180))
    gb.add(d.get("usageMetadata"), "motion-tts", GEMINI_MODEL)  # 쓴 만큼 그대로 장부에
    part = d["candidates"][0]["content"]["parts"][0]["inlineData"]
    pcm = base64.b64decode(part["data"])
    rate = 24000
    for seg in part.get("mimeType", "").split(";"):
        if seg.strip().startswith("rate="):
            rate = int(seg.split("=")[1])
    # ⚠️ 2026-12-02: 응답이 raw PCM 이 아니라 mimeType audio/wav 로 온다 — 앞에 WAV 머리 44바이트,
    #    끝에 C2PA(AI 생성 표시) 덩어리 약 7.7KB. raw 로 읽으면 머리·C2PA 가 소리가 되어
    #    문장마다 앞뒤에 「치직」(끝 약 160ms). → RIFF 면 WAV 로 읽힌다(ffmpeg 는 data 덩어리만 읽는다)
    is_wav = pcm[:4] == b"RIFF"
    with tempfile.NamedTemporaryFile(suffix=".wav" if is_wav else ".pcm", delete=False) as f:
        f.write(pcm)
    to_wav48(f.name, out, () if is_wav else ("-f", "s16le", "-ar", str(rate), "-ac", "1"))
    os.unlink(f.name)
    return d.get("usageMetadata")


def edge(voice, text, out, rate):
    with tempfile.TemporaryDirectory() as td:
        mp3 = os.path.join(td, "a.mp3")
        subprocess.run(["uvx", "edge-tts", "--voice", voice, f"--rate={rate}", "--text", text, "--write-media", mp3],
                       check=True, capture_output=True)
        to_wav48(mp3, out)


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) < 4:
        print(__doc__); sys.exit(2)
    eng, voice, text, out = a[:4]
    opt = dict(zip(a[4::2], a[5::2]))
    if eng == "gemini":
        u = gemini(voice, text, out, opt.get("--style", ""))
        print("usage", u)
    elif eng == "edge":
        edge(voice, text, out, opt.get("--rate", "+0%"))
    else:
        sys.exit(f"모르는 엔진: {eng}")
    dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out],
                         capture_output=True, text=True).stdout.strip()
    print(f"{out}  {float(dur):.2f}초")
