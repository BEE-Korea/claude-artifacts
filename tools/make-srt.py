#!/usr/bin/env python3
"""모션 영상 자막(SRT) 만들기 — 언어마다 한 파일.

    python3 tools/make-srt.py <렌더 meta.json> <자막 json> <출력 폴더>
    예) python3 tools/make-srt.py /tmp/motion-out/bee-intro-en-short.silent.mp4.json \
            motion/subtitles/bee-intro-short.json motion/subtitles/bee-intro-en-short

- 시각 = 영어 소리 기준. 장면의 내레이션 구간(meta.scenes[].narr · ndur)을 영어 문장 글자 수 비율로 나눈다
  (다른 언어도 같은 시각 — 소리가 영어이므로).
- 장면 → 문장 번호는 SCENE_SENTS. 자막 json 은 언어마다 문장 배열(영어와 같은 개수).
"""
import json
import os
import sys

SCENE_SENTS = {"title": [0, 1], "need": [2, 3], "ext": [4, 5, 6], "local": [7, 8, 9], "end": [10, 11]}


def ts(t):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def main():
    meta_p, subs_p, out = sys.argv[1:4]
    meta = json.load(open(meta_p))
    subs = {k: v for k, v in json.load(open(subs_p)).items() if not k.startswith("_")}
    en = subs["en"]
    cues = []  # (start, end, 문장 번호)
    for s in meta["scenes"]:
        ids = SCENE_SENTS.get(s["id"], [])
        if not ids:
            continue
        total = sum(len(en[i]) for i in ids)
        t = s["narr"]
        for i in ids:
            d = s["ndur"] * len(en[i]) / total
            cues.append((t, t + max(d, 1.0), i))
            t += d
    # 겹침 없애기 (최소 1초 때문에 늘어난 것)
    for k in range(len(cues) - 1):
        a, b, i = cues[k]
        cues[k] = (a, min(b, cues[k + 1][0] - .05), i)
    os.makedirs(out, exist_ok=True)
    for lang, sents in subs.items():
        if len(sents) != len(en):
            sys.exit(f"{lang}: 문장 {len(sents)}개 ≠ 영어 {len(en)}개")
        with open(os.path.join(out, f"{lang}.srt"), "w", encoding="utf-8") as f:
            for n, (a, b, i) in enumerate(cues, 1):
                f.write(f"{n}\n{ts(a)} --> {ts(b)}\n{sents[i]}\n\n")
    print(f"→ {out} · {len(subs)}개 언어 · 자막 {len(cues)}줄")


if __name__ == "__main__":
    main()
