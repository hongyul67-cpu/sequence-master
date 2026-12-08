/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — 🎮 게임  (상자 F 가 채운다)
   index.html 의 「🎮 게임」 화면이 GAMES 를 카드로 늘어놓고, 누르면 start(box, api) 를 부른다.
   위쪽 「🏠 처음으로 / ← 뒤로」 줄은 index.html 이 그린다 — 게임은 box 안에만 그린다.

   ▸ 게임 한 개의 모양
     GAMES.push({
       id   : 'symbol',                    // 주소에 쓰는 영문 id (#game/symbol)
       icon : '🔎',
       name : '기호 판별',                  // 결과 제출 mode = 「게임 — 기호 판별」
       desc : '기호 그림이 뜨면 이름을 고릅니다(거꾸로도).',
       start: function (box, api) {
         // box : 이 게임이 그릴 <div>
         // api.el(html) · api.esc(s) · api.shuffle(arr, r) · api.rnd(key)  — 화면·난수 도우미
         //     api.rnd(key) 는 수업용 ?fix= 링크면 모두 같은 난수, 아니면 Math.random
         // api.fx        — 공용 fx.js (FX.burst · punch · shake · flash · banner …). 없을 수 있으니 확인 후 사용
         // api.pushWrong({unit, q, mine, right, ex})  — 오답노트에 한 개 넣기(글자로)
         // api.done({ score:0~100, correct, total, wrong:['틀린 것 글자'…], wrongCards:[{unit,q,mine,right,ex}…], sec })
         //     → 결과 화면(점수·계급·클리어 배너·📤 결과 제출·다시 하기)을 index.html 이 그린다. 한 번만 불림.
         // api.back()    — 게임 목록으로
         // 기호 그림은 window.SEQ(sym.js) — 문제 그림엔 이름표(label)를 넣지 않는다.
       }
     });
     · 제안 3종(작업지시 2-3): 🔎 기호 판별 · ⏱️ 타임차트 예측 · 🛠️ 고장 찾기(채점 1회).
     · 시퀀스·PLC 기초 1단계(기호 MCQ)와 겹치는 것은 「두 방향(기호→이름 · 이름→기호)」 · 원형 단자 표기까지로 넓혀 차이를 둔다.
     · 반응·콤보·진행 막대는 게임 안에서(api.fx). 클리어 배너·계급·제출은 api.done 이 맡는다.
     · 폰 390 에서 넘치지 않게. 진행도 잠금 금지.
   ══════════════════════════════════════════════════════════════ */
var GAMES = [];
