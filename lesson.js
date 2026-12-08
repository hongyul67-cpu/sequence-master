/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — 📽️ 수업 슬라이드 원고  (상자 G 가 채운다)
   화면은 links 의 공용 board-pro.js (사본 두지 않음). index.html 의 「📽️ 수업 슬라이드」가
   window.LESSON(슬라이드 전부) · window.UNITS(메뉴: 단원별 묶음)를 읽어 BoardPro.open 에 넘긴다.

   ▸ 모양
     window.LESSON = [ 슬라이드, … ];          // board-pro.js 슬라이드 형식 그대로
     window.UNITS  = [ { name:'Ⅰ. 시퀀스 제어란', idx:[0,1,2,…] }, … ];  // idx = LESSON 안의 번호
     · 슬라이드 형식은 links/board-pro.js 머리말 · 본보기 「오토캐드 마스터/lesson.js」 · 「CNC 마스터/lesson.js」.
     · 그림은 배우기와 같은 그림을 FIG.svgOf('l1_…') 로 (fig.js · sym.js · figs1/2.js 가 이 파일보다 먼저 붙어 있다).
       빈칸 답이 그림 글자에 보이면 FIG.svgOf(key, {labels:false}) — SEQ 의 label 은 안 가려지니 그런 그림은 빼거나 다시 그린다.
     · 원칙: 단일 덱 · 슬라이드당 1클릭 · 한 슬라이드 = 한 화면 · 요점 → 발문 → 퀴즈 → 정답.
     · 이름은 LESSON · UNITS 만. FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것.
   ══════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';
  global.LESSON = global.LESSON || [];
  global.UNITS  = global.UNITS  || [];
})(window);
