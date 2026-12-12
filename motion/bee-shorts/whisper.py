#!/usr/bin/env python3
"""받아쓰기 대조 — 사용: whisper.py motion/bee-sN.script.json <ko|en> motion/audio/bee-sN/<lang>
   장면마다 Groq whisper 로 받아써 대본과 비슷한 정도(0~1)를 낸다. 0.85 아래 = ⚠️ 다시 들어 볼 줄 → <폴더>/_whisper.txt"""
import json, sys, subprocess, difflib, re, os
sj, lang, adir = sys.argv[1:4]
s = json.load(open(sj))[lang]; key = open(os.path.expanduser("~/.keys/groq")).read().strip()
norm = lambda t: re.sub(r"[^가-힣0-9a-zA-Z]", "", t).lower()
rows = []
for k, v in s.items():
    t = v["text"] if isinstance(v, dict) else v
    r = subprocess.run(["curl", "-s", "https://api.groq.com/openai/v1/audio/transcriptions", "-H", f"Authorization: Bearer {key}",
                        "-F", f"file=@{adir}/{k}.wav", "-F", "model=whisper-large-v3", "-F", f"language={lang}"], capture_output=True, text=True)
    h = json.loads(r.stdout).get("text", "")
    q = difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
    rows.append(f"{'⚠️' if q < .85 else '✅'} {k} {q:.2f} | {h.strip()}")
open(os.path.join(adir, "_whisper.txt"), "w").write("\n".join(rows) + "\n"); print("\n".join(rows))
