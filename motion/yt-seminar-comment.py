#!/usr/bin/env python3
"""과목 소개 쇼츠마다 「세미나 신청 방법 + 링크」 댓글 (2026-12-10 관리자 「모든 과목소개 쇼츠마다 고정 댓글로 세미나 신청 방법과
세미나 신청 링크」 · 「지금까지 올린 모든 쇼츠에 다 달아야 할 듯」).

⚠️ 유튜브 API 에는 댓글 「고정」 기능이 없다 — 이 도구는 채널 이름으로 댓글을 달기만 하고, 고정은 사람이 앱·스튜디오에서 한다.
멱등: 채널이 이미 단 댓글 중 MARK 가 든 것이 있으면 건너뛴다. 아직 공개 전(예약)인 영상은 건너뛰고, 공개된 뒤 다시 돌리면 단다
(타이머 yt-seminar-comment — 예약 공개 시각 06:10·18:10).

    python3 yt-seminar-comment.py --dry        무엇을 할지만
    python3 yt-seminar-comment.py              단다
"""
import json, os, sys
sys.path.insert(0, os.path.expanduser("~/scripts/youtube"))
import yt

MARK = "lms.beekorea.org"
TEXT = """📚 이 과목, 세미나에서 함께 공부해 보세요!

[세미나 신청 방법]
① lms.beekorea.org 에 들어가면 첫 화면에 「수강 신청 가능한 세미나」가 보입니다
② 로그인합니다 (처음이면 회원가입)
③ 메뉴 「세미나 신청」 → 원하는 세미나 → 「수강 신청」

👉 세미나 신청: https://lms.beekorea.org

학습서로 먼저 공부하고, 소그룹에서 함께 나눕니다. — BEE Korea"""
TEXT_BEE = TEXT.replace("📚 이 과목, 세미나에서 함께 공부해 보세요!", "📚 BEE Korea 세미나에서 함께 공부해 보세요!")

# 2026-12 부터 올린 과목 소개 쇼츠 (BEE 소개 한국어 · 갈라디아서 7 · 로마서 시작하며+1~5 · 그리스도인의 삶 7 · 그리스도인의 결혼 8)
BEE = ["REQa3tL3RiE"]
GAL = ["g4tWxvm1ThQ", "RYaY67XoHk8", "uSZmI8tGIlE", "OhHtpfhFWUc", "W08iTfvuB5s", "zt2uB_Ir9Ys", "zUQSd-E4nOo"]
ROM = ["hQn7NQZSGBE", "nUN1uU_AxKY", "d9mZzWjZczo", "yXy5UusHUiU", "Ee-Sp9E6_aI", "sfrnlU0-cbA"]
CL = ["vyyM5faMJhc", "CgBIz4fmBmo", "q2jQFo6Vrrk", "DMtg31DTH0A", "98mp-w9qNHk", "GtV5RvE-iRc", "WNk06NWul6E"]
CM_IDS = os.path.expanduser("~/claude-artifacts/motion/cm-shorts/yt-ids.json")


def targets():
    cm = list(json.load(open(CM_IDS)).values()) if os.path.exists(CM_IDS) else ["fxT23mapOac", "gCkjvu1g6m0"]
    return BEE + GAL + ROM + CL + cm


def mine(vid, me):
    r = yt.call("GET", f"{yt.API}/commentThreads?part=snippet&videoId={vid}&maxResults=100&textFormat=plainText")
    return [t for t in r.get("items", []) if t["snippet"]["topLevelComment"]["snippet"].get("authorChannelId", {}).get("value") == me
            and MARK in t["snippet"]["topLevelComment"]["snippet"]["textDisplay"]]


def main():
    dry = "--dry" in sys.argv
    me = yt.call("GET", f"{yt.API}/channels?part=id&mine=true")["items"][0]["id"]
    ids = targets(); stat = {"달았음": [], "이미 있음": [], "공개 전": []}
    for k in range(0, len(ids), 50):
        for v in yt.call("GET", f"{yt.API}/videos?part=status,snippet&id={','.join(ids[k:k+50])}")["items"]:
            vid, t = v["id"], v["snippet"]["title"][:40]
            if v["status"]["privacyStatus"] != "public":
                stat["공개 전"].append(vid); continue
            if mine(vid, me):
                stat["이미 있음"].append(vid); continue
            if not dry:
                yt.call_json("POST", f"{yt.API}/commentThreads?part=snippet",
                             {"snippet": {"videoId": vid, "topLevelComment": {"snippet": {"textOriginal": TEXT_BEE if vid in BEE else TEXT}}}})
            stat["달았음"].append(vid); print(("(할 일) " if dry else "✅ ") + vid, t, flush=True)
    print(" · ".join(f"{k} {len(v)}" for k, v in stat.items()), f"/ 대상 {len(ids)}")
    if stat["공개 전"]: print("공개 전:", " ".join(stat["공개 전"]))
    if "--timer" in sys.argv and not dry:  # 타이머로 돌 때: 새로 단 것은 「고정해 주세요」 알림 · 다 끝나면 타이머를 멈춘다
        import subprocess
        send = os.path.expanduser("~/scripts/telegram-send.py")
        if stat["달았음"]:
            subprocess.run(["python3", send, "--alert", "yellow", "유튜브", f"세미나 신청 댓글 {len(stat['달았음'])}편 달았음 — 고정해 주세요",
                            "--todo", "유튜브 앱에서 영상 → 댓글 ⋮ → 고정",
                            "--detail", "\n".join(f"https://youtube.com/shorts/{v}" for v in stat["달았음"])])
        if not stat["공개 전"]:
            subprocess.run(["systemctl", "--user", "stop", "yt-seminar-comment.timer"])
            print("공개 전 0 — 타이머 멈춤")


main()
