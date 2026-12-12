#!/usr/bin/env bash
# bee-s<N>.html 조립 = 갈라디아서 7편 엔진(gal-q7.html 머리·엔진·재생) + sN/scenes.js(화면 글 STR ko·en) + common.js + sN/build.js(장면)
#   사용: bee-shorts/assemble.sh 1 「이틀을 걸어와 무엇을 부탁했을까?」   (결혼 쇼츠 cm-shorts/assemble.sh 를 본뜸)
N=$1; Q=$2
cd "$(dirname "$0")/.." && G=gal-q7.html && {
sed -n '1,65p' $G | sed -e "s#<title>갈라디아서 — 질문 7</title>#<title>BEE Korea — 학교가 찾아간 사람들 $N</title>#" -e "s#<meta name=\"description\" content=\"[^\"]*\">#<meta name=\"description\" content=\"BEE Korea 홍보 쇼츠 「학교가 찾아간 사람들」 ${N}편 $Q — 화면 글 bee-shorts/s$N/scenes.js · 장면 s$N/build.js + common.js · 기획 bee-shorts/plan/추천안-1차.md (bee-intro 엔진)\">#" -e "s#gal-q7#bee-s$N#g"
echo '/* ═════════ 화면 글 (STR) ═════════ */'; cat bee-shorts/s$N/scenes.js
sed -n '97,141p' $G; cat bee-shorts/common.js bee-shorts/s$N/build.js; echo
sed -n '219,$p' $G | sed -e "s#gal-q7#bee-s$N#g" -e "s#opt('ko','short','쇼츠')#opt('ko','short','한국어') + opt('en','short','English')#"; } > bee-s$N.html && echo "→ motion/bee-s$N.html"
