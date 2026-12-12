#!/usr/bin/env python3
"""복음과 365일 — 하루치 데이터(days/NNN.json) → 영상 소스 두 개 (2026-12-08)
    python3 gal365/build.py 1        (motion 폴더에서, 또는 어디서든)
결과 (motion/):
    g365-NNN.html          화면(갈라디아서 7편 엔진 + template/scenes.js + 그날 글)
    g365-NNN.script.json   소리 글 → tools/narrate.py 가 읽는다
그다음: narrate.py → tools/make-motion.sh g365-NNN ko short <출력>
"""
import quote_check
import step_check
import json, pathlib, sys, re
HERE = pathlib.Path(__file__).resolve().parent
MOTION = HERE.parent
ENGINE = MOTION / "gal-q7.html"   # 엔진 조각: 1-65 머리 · 97-141 도우미 · 219-끝 타임라인·재생 (rom-n5 와 같은 조립)
SCENES = ["hook", "verse", "book", "reflect", "step", "end"]
TEMPO = {"verse": 1.02}            # 나머지 1.1 — 묵상이라 과목 소개(1.16)보다 천천히
def main(n, imgdir="paint/", suffix=""):
    d = json.loads((HERE / f"days/{n:03d}.json").read_text())
    name = f"g365-{n:03d}{suffix}"
    # 말씀 글자 대조 — 개역개정 구절 파일(공개 저장소 밖 material/)에 화면 글이 그대로 있어야 한다. 없으면 멈춘다
    src = HERE / "material/개역개정-구절.txt"
    if src.exists():
        flat = re.sub(r"\[[^\]]*\]|\s\d+(?=\S)", " ", src.read_text()); flat = re.sub(r"\s+", " ", flat)
        v = re.sub(r"\s+", " ", d["verse"].replace("<br>", " ")).strip()
        if v not in flat: sys.exit(f"⛔ 말씀이 개역개정 원문과 다르다: {d['ref']} — {v[:40]}…")
    else:
        print("⚠️ 개역개정 구절 파일이 없어 말씀 대조를 못 했다 (material/)")
    quote_check.check_day(d, f"{n:03d}")
    step_check.check_day(d, f"{n:03d}")   # 오늘 한 걸음 모양 — 오늘 할 수 있는 한 동작 · 막연한 말 · 장절 없는 찾기(step_check.py · 12/12 관리자)   # 학습서 인용 대조 — _check.book 의 「」가 학습서 원문에 그대로 (quote_check.py)
    say = {"hook": d["title_say"], "verse": f'{d["ref_say"]}. {d["verse_say"]}', "book": d["book_say"],
           "reflect": d["reflect_say"], "step": d["step_say"], "end": d["end_say"] + (" " + d["group_say"] if d.get("group_say") else "")}
    for k, v in say.items():
        if re.search(r"[<>]", v): sys.exit(f"소리 글에 태그: {k}")
    script = {"ko": {k: {"text": say[k], "tempo": TEMPO.get(k, 1.1)} for k in SCENES}}
    (MOTION / f"{name}.script.json").write_text(json.dumps(script, ensure_ascii=False, indent=1) + "\n")
    s = {k: d[k] for k in ("title", "ref", "verse", "key", "points", "book_src", "reflect", "reflect_src", "reflect_at",
                          "step", "step_src", "step_at", "img", "next")}
    for k in ("reflect_label", "group", "sep"):   # 없어도 되는 칸
        if d.get(k): s[k] = d[k]
    s["day"] = d["day"]
    s["imgdir"] = imgdir
    s["chip"] = f'복음과 365일 · <b style="color:var(--honey2)">{d["day"]}일</b>'
    s["book_line"] = f'{d["book"]} · {d["book_day"]} / {d["book_days"]}'
    L = ENGINE.read_text().split("\n")
    title = f'복음과 365일 · {d["day"]}일 — {d["ref"]}'
    head = "\n".join(L[0:65])
    head = re.sub(r"<title>[^<]*</title>", f"<title>{title}</title>", head)
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  f'<meta name="description" content="{title} — 데이터 gal365/days/{n:03d}.json · 틀 gal365/template/scenes.js · 생성 gal365/build.py">', head)
    head = head.replace("gal-q7", name)
    html = "\n".join([head,
        "/* ═════════ 화면 글 (STR) — gal365/build.py 가 days/%03d.json 에서 만든다. 여기서 고치지 않는다 ═════════ */" % n,
        "const STR = { ko: " + json.dumps(s, ensure_ascii=False, indent=1) + " };",
        "\n".join(L[96:141]),
        (HERE / "template/scenes.js").read_text(),
        "\n".join(L[218:]).replace("gal-q7", name)])
    (MOTION / f"{name}.html").write_text(html)
    print(f"→ motion/{name}.html · motion/{name}.script.json")
if __name__ == "__main__":
    import argparse
    ap = argparse.ArgumentParser(); ap.add_argument("day", type=int)
    ap.add_argument("--img", default="paint/", help="그림 묶음 폴더 (12/9~ paint/ = 그삶과 같은 유화 화풍 · 옛 agy/ 수채화)")
    ap.add_argument("--suffix", default="", help="시험판 이름 꼬리 (예: b → g365-001b)")
    a = ap.parse_args(); main(a.day, a.img, a.suffix)
