#!/usr/bin/env bash
# rom-n3.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + n3/scenes.js + n3/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>로마서 — 복음의 진수 3</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="로마서 — 복음의 진수 3편 「넌 이제 끝이야 — 이 판결, 누가 내린 걸까?」 — 화면 글 rom-shorts/n3/scenes.js · 장면 n3/build.js · 기획 rom-shorts/round5/추천안.md (bee-intro 엔진)">#' -e 's#gal-q7#rom-n3#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat rom-shorts/n3/scenes.js
sed -n '97,141p' $G; cat rom-shorts/n3/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#rom-n3#g'; } > rom-n3.html && echo "→ motion/rom-n3.html"
