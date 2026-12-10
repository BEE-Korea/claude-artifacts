#!/usr/bin/env python3
"""결혼 쇼츠 3~8편 유튜브 예약 — 12시간 간격(06:00 · 18:00 KST) (2026-12-10 관리자 「다 좋다고 하네 예약 걸어줘」 · 「12시간 마다 … 18시 6시」)

멱등: 올린 편은 yt-ids.json 에 적고 다시 돌리면 건너뛴다. 유튜브 하루 할당량(10,000 · 올리기 1편 ≈ 2,150)에 걸리면
멈추고 🟡 알림 — 할당량이 풀리는 17:00 KST 뒤에 다시 돌리면(타이머 cm-yt-schedule) 이어서 올린다.
편마다: 비공개 + publishAt 으로 올림 → 두 재생목록 → 한국어 자막 → 앞 편 설명란에 「▶ 다음 편」 줄(바꾸기 전 백업).
"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.expanduser("~/scripts/youtube"))
import yt

C = os.path.dirname(os.path.abspath(__file__)); IDS = f"{C}/yt-ids.json"
PL = ["PLevF8Ib0Lg-w", "PLnI1AjqHRCgfH9UdJzPsr_FNNaC0tU8MR"]  # 결혼 시리즈 · 과목 소개
SLOT = {3: "2026-12-11T06:00:00+09:00", 4: "2026-12-11T18:00:00+09:00", 5: "2026-12-12T06:00:00+09:00",
        6: "2026-12-12T18:00:00+09:00", 7: "2026-12-13T06:00:00+09:00", 8: "2026-12-13T18:00:00+09:00"}
SEND = os.path.expanduser("~/scripts/telegram-send.py")
BK = os.path.expanduser("~/scripts/docs/backup")


def title(n):
    return open(f"{C}/c{n}/youtube.txt", encoding="utf-8").read().split("제목:\n")[1].split(" | ")[0].strip()


def add_next(prev_id, n, vid, when):
    v = yt.call("GET", f"{yt.API}/videos?part=snippet&id={prev_id}")["items"][0]
    if vid in v["snippet"]["description"]: return
    json.dump(v, open(f"{BK}/youtube-cm{n-1}-snippet-before-20261210.json", "w"), ensure_ascii=False, indent=1)
    sn = v["snippet"]; line = f"▶ 다음 편: {n}편 「{title(n)}」 {when} https://youtube.com/shorts/{vid}"
    d = sn["description"].replace("학습서로 먼저 → 소그룹에서 함께", line + "\n\n학습서로 먼저 → 소그룹에서 함께", 1)
    body = {"id": prev_id, "snippet": {k: sn[k] for k in ("title", "categoryId", "defaultLanguage", "defaultAudioLanguage", "tags") if k in sn}}
    body["snippet"]["description"] = d
    yt.call_json("PUT", f"{yt.API}/videos?part=snippet", body)
    print(f"  {n-1}편 설명에 다음 편 줄", flush=True)


def main():
    ids = json.load(open(IDS)) if os.path.exists(IDS) else {"1": "fxT23mapOac", "2": "gCkjvu1g6m0"}
    done = []
    try:
        for n in range(3, 9):
            if str(n) in ids: continue
            prev = ids[str(n - 1)]
            src = open(f"{C}/c{n}/youtube.txt", encoding="utf-8").read()
            txt = f"/tmp/claude-1000/cm-yt-c{n}.txt"
            open(txt, "w", encoding="utf-8").write(src.replace("{PREV}", f"◀ 이전 편: {n-1}편 「{title(n-1)}」 https://youtube.com/shorts/{prev}"))
            vid = yt.video_upload(os.path.expanduser(f"~/claude-artifacts/motion/cm-shorts/out/cm-c{n}-ko-short.mp4"), txt, PL, SLOT[n])
            ids[str(n)] = vid; json.dump(ids, open(IDS, "w"), indent=1); done.append(f"{n}편 {SLOT[n][5:16].replace('T', ' ')} {vid}")
            d = f"/tmp/claude-1000/cm-srt-{n}"; os.makedirs(d, exist_ok=True)
            subprocess.run(["cp", os.path.expanduser(f"~/claude-artifacts/motion/subtitles/cm-c{n}-ko-short.srt"), f"{d}/ko.srt"], check=True)
            yt.upload(vid, "ko", f"{d}/ko.srt")
            when = SLOT[n][5:10].replace("-", "/") + (" 아침 6시" if "T06" in SLOT[n] else " 저녁 6시") + " 공개"
            add_next(prev, n, vid, f"({when})")
    except (SystemExit, Exception) as e:
        left = [n for n in range(3, 9) if str(n) not in ids]
        msg = str(e)
        try: msg += " " + e.read().decode(errors="replace")[:400]
        except Exception: pass
        quota = "quota" in msg.lower()
        subprocess.run(["python3", SEND, "--alert", "yellow" if quota else "red", "결혼쇼츠",
                        f"유튜브 예약 {'할당량' if quota else '오류'} — 남은 편 {left}",
                        "--todo", "17:00 뒤 타이머가 이어서 올림" if quota else "Claude 에게 「결혼 쇼츠 예약 봐줘」",
                        "--detail", (" · ".join(done) or "이번엔 없음") + " | " + msg[:300]])
        print("멈춤:", msg[:300]); sys.exit(0 if quota else 1)
    left = [n for n in range(3, 9) if str(n) not in ids]
    if not left:
        subprocess.run(["python3", SEND, "--alert", "ok", "결혼쇼츠", "3~8편 유튜브 예약 끝",
                        "--detail", " · ".join(f"{k}편 https://youtube.com/shorts/{v}" for k, v in ids.items())])
    print("끝 · 남은 편", left)


main()
