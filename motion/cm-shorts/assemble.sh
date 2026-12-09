#!/usr/bin/env bash
# cm-c<N>.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + cN/scenes.js + common.js + cN/build.js
#   사용: cm-shorts/assemble.sh 1 「결혼에도, 설계도가 있을까요?」
N=$1; Q=$2
cd "$(dirname "$0")/.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e "s#<title>갈라디아서 — 질문 7</title>#<title>그리스도인의 결혼 — 하나님의 설계도대로 $N</title>#" -e "s#<meta name=\"description\" content=\"[^\"]*\">#<meta name=\"description\" content=\"그리스도인의 결혼 — 하나님의 설계도대로 ${N}편 $Q — 화면 글 cm-shorts/c$N/scenes.js · 장면 c$N/build.js + common.js · 기획 cm-shorts/round1/추천안-2차.md (bee-intro 엔진)\">#" -e "s#gal-q7#cm-c$N#g"
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat cm-shorts/c$N/scenes.js
sed -n '97,141p' $G; cat cm-shorts/common.js cm-shorts/c$N/build.js; echo
sed -n '219,$p' $G | sed "s#gal-q7#cm-c$N#g"; } > cm-c$N.html && echo "→ motion/cm-c$N.html"
