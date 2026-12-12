#!/usr/bin/env python3
"""복음과 365일 — 「오늘 한 걸음」 검사 (2026-12-12 관리자 「적용하기 힘든 적용점은 만들지 않도록」)

규칙(쓰는 사람 · agy 부탁서 공통):
  오늘 한 걸음 = 성경을 잘 모르는 사람도 **오늘 안에** 할 수 있는 **한 가지 동작**, 끝은 「~하기」.
  ⛔ 성경 전체에서 알아서 찾기(펼 곳은 오늘 본문 장·절로 짚거나 「믿음의 선배와 함께」)
  ⛔ 큰 결정을 오늘 내리라고 하기 · ⛔ 「하루 살기 / 머물기 / 말씀 속·말씀의 빛 / 한 걸음」 같은 막연한 그릇 말
  ⛔ 동사 없이 끝나기(「…예수님」「…기쁨으로」「…한 걸음」)
  은혜에 대한 응답으로 쓴다(행위 구원으로 들리면 안 됨 — 이것은 검사기가 아니라 사람이 본다)

이 검사기가 보는 것은 **모양**뿐이다(끝 동사 · 막연한 말 · 장절 없는 찾기 · 오늘 결정). 「할 만한가」의 판단은 쓰는 사람이 한다 —
0 이 「문제없음」은 아니다(홈 CLAUDE.md #15).

반증(2026-12-12): 관리자 지적 뒤 고친 11편의 **옛 글** 11/11 을 잡는다(--selftest). 고친 1~100편은 0.
  오탐 판정: 74편 「작은 교만 하나를 찾아」(마음속을 찾음)가 「찾아보기」에 걸림 → 「성경·말씀」이 함께 있을 때만 보게 좁힘 · 좁힌 뒤 반증 다시 11/11
  python3 gal365/step_check.py --selftest
  python3 gal365/step_check.py            # days/ 전부 + plan/outline/season*-agy.jsonl 의 step
"""
import json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
VAGUE = ["하루 살기", "하루를 살아", "머물기", "머물러 보", "말씀 속", "말씀의 빛", "결정 하나 내리", "결정을 내려", "결정 하나를 내리"]


def plain(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s)).strip()


def problems(step):
    t = plain(step)
    bad = []
    end = re.sub(r"[\s“”\"'.,!?…]+$", "", t)
    if not end.endswith("기"):
        bad.append("끝에 할 일(~하기)이 없다")
    for w in VAGUE:
        if w in t:
            bad.append(f"막연한 말 「{w}」")
    if "찾아" in t and re.search(r"성경|말씀", t) and not re.search(r"\d+\s*장|\d+\s*절|함께", t):
        bad.append("펼 곳 없이 「찾아보기」(장·절을 짚거나 함께)")
    return bad


def check_day(d, tag):
    """build.py 가 부른다 — 걸리면 멈춘다"""
    bad = problems(d["step"])
    if bad:
        sys.exit(f"⛔ {tag} 오늘 한 걸음: {' · '.join(bad)} — 「{plain(d['step'])}」 (gal365/step_check.py 머리글 규칙)")


OLD = {  # 12/12 고치기 전 글 — 모두 잡혀야 한다
    13: "궁금했던 신앙 질문 하나를 성경을 펴서 직접 찾아보기",
    15: "오늘 읽은 말씀과 믿음의 선배의 조언으로 미루던 결정 하나 내리기",
    26: "잘한 일에 우쭐할 때도 못한 일에 절망할 때도 나를 의롭다 하신 예수님",
    41: "감정이 아니라 변치 않는 언약을 붙들고 평안히 하루 살기",
    46: "두려움을 내려놓고 오늘 하루 주님의 돌보심 아래 머물기",
    55: "정성으로 달래려던 두려움을 내려놓고 말씀 속 하나님 바라보기",
    56: "하나님이 나를 먼저 아신다는 사실에 감사하며 하루 살기",
    65: "세상의 조건이 흔들려도 하늘 시민임을 기억하며 소망의 한 걸음",
    74: "작은 교만이나 왜곡이 자라기 전에 말씀의 빛에 비추어 보기",
    98: "나는 새로 지으심 받은 새 피조물임을 기억하며 기쁨으로 한 걸음",
    99: "주님께 속한 자임을 감사하며 복음 때문의 작은 수고도 기쁨으로",
}

if __name__ == "__main__":
    if "--selftest" in sys.argv:
        miss = [n for n, s in OLD.items() if not problems(s)]
        print(f"옛 글 잡힘 {len(OLD) - len(miss)} / {len(OLD)}" + (f" · 못 잡음 {miss}" if miss else ""))
        sys.exit(1 if miss else 0)
    days = sorted((HERE / "days").glob("[0-9][0-9][0-9].json"))
    n_bad = 0
    for p in days:
        b = problems(json.loads(p.read_text())["step"])
        if b:
            n_bad += 1
            print(f"days/{p.name}: {' · '.join(b)}")
    print(f"대본 days: 걸림 {n_bad} / {len(days)}")
    for p in sorted((HERE / "plan/outline").glob("season*-agy.jsonl")):
        rows = [json.loads(l) for l in p.read_text().splitlines() if l.strip()]
        hits = [(r.get("day"), problems(r.get("step", ""))) for r in rows if r.get("step")]
        hits = [(d, b) for d, b in hits if b]
        print(f"목차 {p.name}: 걸림 {len(hits)} / {sum(1 for r in rows if r.get('step'))}")
        for d, b in hits[:200]:
            print(f"   {d}: {' · '.join(b)}")
