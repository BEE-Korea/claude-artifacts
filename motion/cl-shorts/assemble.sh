#!/usr/bin/env bash
# cl-c<N>.html 조립 (4편~) = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + cN/scenes.js + common.js + cN/build.js
#   사용: cl-shorts/assemble.sh 4 「오래 기도했는데, 응답이 없습니다」   (1~3편은 각 폴더의 assemble.sh)
N=$1; Q=$2
cd "$(dirname "$0")/.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e "s#<title>갈라디아서 — 질문 7</title>#<title>그리스도인의 삶 — 영적 성숙을 향한 여행 $N</title>#" -e "s#<meta name=\"description\" content=\"[^\"]*\">#<meta name=\"description\" content=\"그리스도인의 삶 — 영적 성숙을 향한 여행 ${N}편 $Q — 화면 글 cl-shorts/c$N/scenes.js · 장면 c$N/build.js + common.js · 대본 cl-shorts/round3 (bee-intro 엔진)\">#" -e "s#gal-q7#cl-c$N#g"
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat cl-shorts/c$N/scenes.js
sed -n '97,141p' $G; cat cl-shorts/common.js cl-shorts/c$N/build.js; echo
sed -n '219,$p' $G | sed "s#gal-q7#cl-c$N#g"; } > cl-c$N.html && echo "→ motion/cl-c$N.html"
