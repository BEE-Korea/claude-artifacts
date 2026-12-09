"""학습서 인용 대조 — days/NNN.json 의 `_check` 에 적은 「인용」이 학습서 원문에 그대로 있나.

모양: `_check.book` = "3162 질문 26 해답 「그리스도의 복음」 · 「… 앞 … 뒤 …」"
  - 네 자리 숫자 = 학습서 파일 번호(material/3162-*.txt). 그 뒤의 「…」 는 그 파일에서 찾는다
  - 「」 안의 … 는 생략 — 조각마다(4글자 이상) 순서대로 있어야 한다
  - 공백·따옴표(‘’“”'")는 비교에서 뺀다 (학습서 줄바꿈·따옴표 모양 차이)
  - book 칸에는 번호와 인용이 적어도 하나씩 있어야 한다 (근거 없는 학습서 장면 금지)
  - 대조는 book 칸만 한다 — 다른 칸(reflect·review 등)의 「」는 우리 대본 낱말·이름표도 섞여 있다
  - 바로 앞 번호 파일에 없으면 같은 칸에 적힌 다른 번호 파일에서도 찾는다

학습서 원문은 공개 저장소 밖(material/ · gitignore)이다. 원문이 없으면 경고만 하고 넘어간다.

반증(2026-12-09): 001~008 은 통과. 008 의 인용 한 글자를 바꾸면(「두려움」→「두러움」) 멈춤,
book 칸에서 번호를 지우면 멈춤, 「」를 다 지우면 멈춤 — `python3 quote_check.py --selftest`.
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).parent
DIRS = [HERE / "material", HERE.parent / "rom-shorts/material"]
_SQUASH = re.compile(r"[\s‘’“”'\"]+")


def _squash(s):
    return _SQUASH.sub("", s)


def _file(num):
    for d in DIRS:
        hit = sorted(d.glob(f"{num}-*.txt")) if d.is_dir() else []
        if hit:
            return hit[0]
    return None


def _found(src, quote):
    """생략(…) 조각이 차례대로 다 있나"""
    if src is None:
        return False
    pos = 0
    for piece in quote.split("…"):
        p = _squash(piece)
        if len(p) < 4:
            continue
        at = src.find(p, pos)
        if at < 0:
            return False
        pos = at + len(p)
    return True


def problems(check):
    """`_check` dict → 문제 글 목록 (빈 목록 = 통과). 원문 폴더가 없으면 None."""
    if not any(d.is_dir() for d in DIRS):
        return None
    out, cache = [], {}
    book = check.get("book", "")
    first = re.search(r"\b(3\d{3})\b", book)
    if not first:
        out.append("book: 학습서 파일 번호(네 자리)가 없다")
    if "「" not in book:
        out.append("book: 「인용」이 하나도 없다")
    nums = re.findall(r"\b(3\d{3})\b", book)
    for key, text in [("book", book)]:
        num = first.group(1) if first else None
        # 번호와 「」 를 나오는 차례대로 읽는다 — 번호가 나오면 그 뒤 인용은 그 파일
        for m in re.finditer(r"\b(3\d{3})\b|「([^」]*)」", text):
            if m.group(1):
                num = m.group(1)
                continue
            if not num:
                out.append(f"{key}: 번호 없이 인용 「{m.group(2)[:20]}…」")
                continue
            for n in nums:
                if n not in cache:
                    f = _file(n)
                    cache[n] = _squash(f.read_text(encoding="utf-8")) if f else None
            if cache.get(num) is None:
                out.append(f"{key}: 학습서 파일 {num} 이 없다")
                continue
            tried = [num] + [n for n in dict.fromkeys(nums) if n != num]
            if not any(_found(cache.get(n), m.group(2)) for n in tried):
                out.append(f"{key}: {'·'.join(tried)} 에 없다 「{m.group(2).strip()[:30]}」")
    return out


def check_day(d, label=""):
    """build.py 에서 부른다. 문제가 있으면 멈춘다."""
    r = problems(d.get("_check", {}))
    if r is None:
        print("⚠️ 학습서 원문(material/)이 없어 인용 대조를 못 했다")
    elif r:
        sys.exit("⛔ 학습서 인용이 원문과 다르다 " + label + "\n  " + "\n  ".join(r))


def _selftest():
    days = sorted((HERE / "days").glob("[0-9][0-9][0-9].json"))
    for p in days:
        r = problems(json.loads(p.read_text())["_check"])
        assert r == [], (p.name, r)
    base = json.loads((HERE / "days/008.json").read_text())["_check"]
    bad = [
        ("한 글자", {**base, "book": base["book"].replace("두려움", "두러움", 1)}),
        ("번호 없음", {**base, "book": re.sub(r"\b3\d{3}\b", "", base["book"])}),
        ("인용 없음", {**base, "book": base["book"].replace("「", "").replace("」", "")}),
        ("생략 뒤 조각", {**base, "book": "3164 「예루살렘 교회에서 … 없는 문장입니다」"}),
    ]
    for name, c in bad:
        assert problems(c), f"반증 실패: {name} 을 못 잡음"
    print(f"selftest 통과 — {len(days)}편 통과 · 반증 {len(bad)}가지 모두 잡힘")


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        _selftest()
    else:
        for a in sys.argv[1:]:
            print(a, problems(json.loads(Path(a).read_text())["_check"]) or "통과")
