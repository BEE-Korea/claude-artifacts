#!/usr/bin/env bash
# rom-n2.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + n2/scenes.js + n2/build.js
cd "$(dirname "$0")/../.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e 's#<title>갈라디아서 — 질문 7</title>#<title>로마서 — 복음의 진수 2</title>#' -e 's#<meta name="description" content="[^"]*">#<meta name="description" content="로마서 — 복음의 진수 2편 「하나님의 용서, 정말 공짜일까?」 — 화면 글 rom-shorts/n2/scenes.js · 장면 n2/build.js · 기획 rom-shorts/round5/추천안.md (bee-intro 엔진)">#' -e 's#gal-q7#rom-n2#g'
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat rom-shorts/n2/scenes.js
sed -n '97,141p' $G; cat rom-shorts/n2/build.js; echo
sed -n '219,$p' $G | sed 's#gal-q7#rom-n2#g'; } > rom-n2.html && echo "→ motion/rom-n2.html"
