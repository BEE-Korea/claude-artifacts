# 시리즈마다 「다시 만들기용 재료 전체」 zip — 경로는 claude-artifacts 저장소 맨 위 기준 (2026-12-09)
#   사용: python3 tools/backup-materials.py <출력 폴더> rom cl gal bee g365   → 드라이브 AI › Videos › <시리즈> 쇼츠 맨 위에 gdrive-put.py 로
#   왜: VM 이 망가지면 녹음(돈 든 TTS)·그림 원본·학습서 재료·기획 글이 사라진다 — 공개 저장소엔 일부러 안 넣는 것들
import glob, os, re, sys, zipfile
A = os.path.abspath(os.path.dirname(__file__) + "/.."); OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SKIP = re.compile(r"(__pycache__|node_modules|\.pid$|pids\.txt$|\.DS_Store$|/out/[^/]*\.mp4$)")
COMMON = ["tools/**", "motion/gal-q7.html", "motion/bee-logo.png"]
SERIES = {
 "rom": ("로마서 쇼츠", "motion/rom-shorts/assemble.sh 또는 각 편 폴더의 assemble.sh", ["motion/rom-shorts/**", "motion/rom-*.*", "motion/audio/rom-*/**", "motion/subtitles/rom-*"]),
 "cl":  ("그리스도인의 삶 쇼츠", "bash motion/cl-shorts/assemble.sh N 「질문」 (1~3편은 각 편 폴더)", ["motion/cl-shorts/**", "motion/cl-*.*", "motion/audio/cl-*/**", "motion/subtitles/cl-*"]),
 "cm":  ("그리스도인의 결혼 쇼츠", "bash motion/cm-shorts/assemble.sh N 「질문」 (한 편 통째로는 motion/cm-shorts/make.sh N 「질문」)", ["motion/cm-shorts/**", "motion/cm-*.*", "motion/audio/cm-*/**", "motion/subtitles/cm-*"]),
 "gal": ("갈라디아서 쇼츠", "motion/gal-qN.html 이 그대로 소스", ["motion/gal-shorts/**", "motion/gal-q*.*", "motion/audio/gal-*/**", "motion/subtitles/gal-*"]),
 "bee": ("BEE 소개 쇼츠", "motion/bee-intro.html 이 그대로 소스", ["motion/bee-intro.*", "motion/audio/bee-intro/**", "motion/subtitles/bee-intro*"]),
 "g365": ("복음과 365일 묵상 쇼츠", "motion/gal365 의 CLAUDE.md·plan 참고 (12/9 진행 중인 판)", ["motion/gal365/**", "motion/g365-*.*", "motion/audio/g365-*/**", "motion/subtitles/g365-*"]),
}
NOTE = """{t} — 다시 만들기용 재료 전체 (2026-12-09 VM 상태)

왜: VM 이 망가져도 이 영상을 다시 만들거나 고칠 수 있게. 완성 영상은 같은 드라이브 폴더에 따로 있다.

들어 있는 것: 편마다 대본(script.json)·내레이션 글(narr-ko.js)·화면 소스(html·scenes.js·build.js),
  녹음(motion/audio/<편>/ko/*.wav — 돈 들여 만든 TTS · 다시 녹음하지 않아도 된다), 그림 원본(img), 학습서 재료(material),
  기획·AI 라운드 글(plan·round*·review), 엔진(motion/gal-q7.html)·도구(tools/).
빠진 것: 완성 mp4 (드라이브에 따로 있음).

다시 만들기:
  1) git clone https://github.com/BEE-Korea/claude-artifacts  (공개 저장소 — 엔진·코드)
  2) 이 zip 을 저장소 맨 위에 푼다 (zip 안 경로가 저장소 기준)
  3) 조립: {asm}
  4) 렌더: bash tools/make-motion.sh <이름> ko short   → /tmp/motion-out/<이름>-ko-short.mp4
     (대본을 고쳤으면 먼저 python3 tools/narrate.py motion/<이름>.script.json ko … 로 그 장면만 다시 녹음)

⚠️ 학습서 본문·개역개정 구절·학습서 그림이 들어 있다 — 공개 저장소·외부에 올리지 않는다(내부 보관).
"""
for key in sys.argv[2:]:
    title, asm, pats = SERIES[key]; files = []
    for p in COMMON + pats:
        for f in glob.glob(os.path.join(A, p), recursive=True):
            if os.path.isfile(f) and not SKIP.search(f): files.append(f)
    files = sorted(set(files)); out = f"{OUT}/2026_{title}_재료 전체(다시 만들기용).zip"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=1) as z:
        z.writestr("다시 만들기.txt", NOTE.format(t=title, asm=asm))
        for f in files: z.write(f, os.path.relpath(f, A))
    print(key, len(files), "개", round(os.path.getsize(out)/1e6), "MB", out, flush=True)
