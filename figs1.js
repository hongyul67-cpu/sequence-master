/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — 배우기 Ⅰ~Ⅴ 그림 모음  (상자 C 가 채운다)
   공용 그리기 도우미 links/fig.js + 이 저장소의 sym.js(SEQ — KS 유접점 기호)를 쓴다. 둘 다 이 파일보다 먼저 붙는다.

   ▸ 이름 — 반드시 FIG1 (var). FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것(이름 겹침 사고).
     index.html 이 FIG1 + FIG2 를 합쳐 window.FIGS 로 만들고, fig.js 는 그것을 읽는다.
   ▸ 키는 l1_ 로 시작 (figs2.js 는 l2_) — 두 파일의 키가 겹치지 않게.

   ▸ 한 칸의 모양
     l1_selfhold: { cap:'자기 유지 회로 — PB1 과 나란한 Ry-a 가 손을 뗀 뒤에도 길을 이어 준다',   // 캡션 한 줄 필수
                    cards:['자기 유지 — 손을 떼도 계속 켜진다'],        // (선택) 붙일 배우기 카드 제목(t) 그대로
                    draw:function(){ var F = window.FIG, S = window.SEQ;
                      return F.svg(480, 330,
                        S.wire([[60,40],[400,40]]) +
                        S.contact(140, 80, { type:'b', op:'push', label:'PB0' }) + … ); } },
     · 회로 기호는 SEQ.contact / SEQ.coil / SEQ.wire / SEQ.dot 으로(sym.js 머리 주석). 본보기: SEQ.sample().
     · 폭 480, 글자 16(보조 13 이상), 이름표 8개 안팎, 강조색 3개 이하. 전류가 흐르는 길은 live:true(빨강).
     · 정답이 되는 글자는 ans:true (슬라이드 · 문항에서 {labels:false} 로 가린다).
       SEQ 의 label 은 가려지지 않는다 — 문제에 쓸 그림이면 이름표를 FIG.t(…,{ans:true}) 로 따로 단다.
     · 교과서 · 졸업고사 그림을 잘라 붙이거나 그대로 따라 그리지 않는다.
   ══════════════════════════════════════════════════════════════ */
var FIG1 = (function () {
  var F = window.FIG;
  if (!F) return {};
  return {
  };
})();
