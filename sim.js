/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — ⚡ 회로 시뮬레이터 엔진 + 회로 1~3  (상자 E 가 채운다)
   화면은 sim.html. index.html 도 이 파일을 불러 **회로 수만** 센다(홈 카드 「회로 N개」).
   기호는 sym.js 의 SEQ 로 그린다(sim.html 이 sym.js 를 먼저 붙인다).

   ▸ 지킬 약속 (B 가 정한 틀 — 바꾸면 진행 기록에 적기)
     1) 회로는 전역 배열 window.SIM_CIRCUITS 에 push 한다. sim-circuits.js(E2)가 4번부터 이어서 push.
     1-1) 회로 번호는 A 확정 표(_작업/시퀀스분리/A/단원표.md): E 는 1 AND·OR · 2 자기 유지 · 3 인터록.
     2) 엔진은 window.SIM 하나에 담고, **SIM.boot(root) 를 부를 때만** 화면을 만든다.
        sim.html 이 마지막에 SIM.boot(document.getElementById('simApp')) 를 부른다.
        index.html 은 boot 를 부르지 않는다 → 이 파일을 불러도 홈 화면에 아무것도 생기지 않아야 한다.
        (불러올 때 DOM · 타이머를 만지는 코드 금지)
     3) sim.html?c=N 으로 열면 회로 N 을 바로 연다(배우기 카드의 「⚡ 회로 시뮬레이터 N번 회로」 단추).
        ?rc= · ?fix= 같은 다른 파라미터는 그대로 둔다(결과 제출 링크가 끊기지 않게).
     4) 결과 제출: ResultCollector.attach(…, { mode:'회로 시뮬레이터 — <회로 이름>' }) — tool 은 collector.js 의 data-tool 「시퀀스」.
        계급: Rank.award(점수, { mode:'회로 시뮬레이터 — <회로 이름>' }). 미션(목표 달성) · 고장 찾기만 점수, 자유 조작은 점수 없음.
     5) 이름은 SIM · SIM_CIRCUITS 만 전역으로. FIG · FIGS · SLIDEFIG · SEQ 를 새로 만들지 말 것.

   ▸ 엔진이 할 일 (작업지시 5절 E)
     · 회로를 데이터(접점 · 코일 · 선 연결)로 받아 버튼 누름/뗌 → 릴레이 · MC · 타이머 상태 계산
       → 그림에 전류 흐름 색(live) · 램프 켜짐(lit) · 모터 회전 → 아래에 타임차트가 실시간으로.
     · 타이머는 실제 초(설정값 바꾸기 가능), THR 트립 단추.
     · 모드: ① 자유 조작 ② 미션(목표 달성) ③ (E2) 고장 찾기 — 채점 1회.

   ▸ 회로 한 개의 모양 — E 가 엔진을 만들며 확정해 여기 적는다(E2 가 그대로 따른다)
     SIM_CIRCUITS.push({
       no    : 1,
       title : 'AND · OR — 직렬과 병렬',
       unit  : 'Ⅴ. 기본 논리 회로',       // 배우기 단원(되돌아가기 단추용)
       goal  : '…',                      // 무엇을 해 보나(한두 문장)
       // 소자 · 선 연결 · 미션 목표 · 힌트(무엇을 볼지까지만 — 정답 금지) … ← E 가 정함
     });
   ══════════════════════════════════════════════════════════════ */
window.SIM_CIRCUITS = window.SIM_CIRCUITS || [];

window.SIM = window.SIM || {
  /* E 가 엔진으로 바꾼다. 지금은 「준비 중」과 기호 본보기만 보여 준다. */
  boot: function (root) {
    if (!root) return;
    root.innerHTML = '<div class="sim-empty">🚧 회로 시뮬레이터를 준비하고 있습니다.</div>';
  }
};
