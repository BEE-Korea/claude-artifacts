# claude-artifacts

BEE Korea 자료 모음 정적 사이트. Claude로 만든 HTML 아티팩트를 한곳에서 보고 공유합니다.

- **허브**: `index.html` — 전체 목록
- **자료**: 주제별 폴더(예: `thm/`)에 독립 실행형 HTML
- **배포**: GitHub `main` push → Vercel 자동 배포
- **접근**: 기본 공개. 민감 자료는 클라이언트 암호화 페이지(비밀번호) 또는 향후 Google 로그인.

## 새 자료 추가
1. `<주제>/이름.html` 추가 (독립 실행형 HTML)
2. `index.html`에 카드 한 개 추가
3. commit & push → 1분 내 반영

## 보관 (`archive/`) — 2026-11-23 관리자 「지워도 될 것은 지우고, 보관할 것은 보관 폴더로」
- 끝난 행사·지난 발표·기록은 **같은 경로 그대로** `archive/<옛 경로>` 로 옮긴다(`git mv`) · 허브 목록(`artifacts.json`)은 `path` 를 바꾸고 `status: "archived"`(숨김)
- ⛔ 옮기면 주소가 바뀐다 → **`vercel.json` 의 `redirects` 에 옛 주소 → 새 주소를 함께 넣는다**(`.html` 있는 꼴·없는 꼴 둘 다). 왓츠앱·카톡·인쇄 QR 로 나간 링크가 끊기지 않게
- 쓸모가 끝나고 밖으로 나간 링크가 없는 시안은 지운다(git 기록에 남음). 그 시안만 쓰던 그림도 같이
- ⛔ 옮기지 않는 것: `help/final-test*.html`(홈 CLAUDE.md #22 본보기 주소) · `bmtc/2026/c/*`(학생 개인 링크)
- ⚠️ 이 저장소는 GitHub **공개** — 개인 자료(기도편지 등)는 넣지 않는다(기도편지 = `~/bee-letters`, 비공개)

## 모션 영상 (`motion/` · 2026-11-29~)
박스·글자가 움직이는 소개·기능 설명 영상. **AI 가 영상을 그리지 않는다** — 장면을 HTML 로 짜고 VM 이 한 장씩 찍어 MP4 로 잇는다(토큰은 코드 쓸 때만).
- 한 소스 → 4판: `motion/<이름>.html?lang=ko|en&fmt=wide|short` · 장면 길이 = 내레이션 길이 + 여유 · 장면 안 움직임은 `T.p('낱말')`
- 대본(소리 글) `motion/<이름>.script.json` → `python3 tools/narrate.py motion/<이름>.script.json ko gemini Kore` (Gemini 는 지출 상한 `GEMINI_BUDGET_WON` 을 그 자리에서 줘야 돈다 · 무료 대안 `edge ko-KR-SunHiNeural`)
- 영상: `tools/make-motion.sh <이름> ko wide|short <출력 폴더>` = 렌더(`render-motion.cjs`) + 소리(`soundtrack.py` 직접 합성 음악·효과음·더킹·-16 LUFS) + 합치기 + 웹용 `motion/audio/<이름>/mix-*.mp3`
- ⚠️ Gemini TTS 는 「차분하게」 같은 지시문도 소리 내어 읽는다 → 대본만 넣고, 받아쓰기(Groq whisper)로 확인한다
- 장면별 wav 는 git 에 안 올린다(.gitignore) · 다 만든 MP4·대본 문서 = 구글 `_BEE Korea › 공동 › 연도별 › <해>` (`<해>_<이름>_…`)
- 화면 글은 Noto · 숫자·문구 출처는 `~/scripts/docs/BEE-IDENTITY.md` · 허브(`artifacts.json`)에는 완성 뒤에 올린다
