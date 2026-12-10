/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — ⚡ 회로 시뮬레이터 엔진 + 회로 1~3  (상자 E)
   화면은 sim.html. index.html 도 이 파일을 불러 **회로 수만** 센다(홈 카드 「회로 N개」).
   기호는 sym.js 의 SEQ 로 그린다(sim.html 이 sym.js 를 먼저 붙인다).

   ▸ 지킬 약속
     1) 회로는 전역 배열 window.SIM_CIRCUITS 에 push 한다. sim-circuits.js(E2)가 4번부터 이어서 push.
        번호는 A 확정 표(_작업/시퀀스분리/A/단원표.md): 1 AND·OR · 2 자기 유지 · 3 인터록 (E) / 4~14 (E2).
     2) 엔진은 window.SIM 하나. **SIM.boot(root) 를 부를 때만** 화면 · 타이머를 만든다(index.html 은 boot 를 안 부름).
     3) sim.html?c=N → 회로 N 을 바로 연다. 회로를 바꾸면 주소의 c 만 바뀌고 ?rc= · ?fix= 는 그대로.
     4) 결과 제출 mode = '회로 시뮬레이터 — <회로 이름>' (미션) · '고장 찾기 — <회로 이름>' (고장 찾기).
        tool 은 collector.js 의 data-tool 「시퀀스」. 계급 Rank.award(점수,{mode}). 자유 조작은 점수 없음.
     5) 전역 이름은 SIM · SIM_CIRCUITS 만. FIG · FIGS · SLIDEFIG · SEQ 를 새로 만들지 말 것.

   ════════════════ 회로 한 개의 모양 (E 확정 — E2 는 이대로 sim-circuits.js 에 push) ════════════════
   SIM_CIRCUITS.push({
     no    : 2,                                   // 회로 번호(sim.html?c=2) — 배우기 카드 sim:2 와 같게
     title : '자기 유지 — 컨베이어 운전',          // 회로 이름(고르기 칩 · 결과 제출 mode 에 들어감)
     unit  : 'Ⅵ. 자기 유지 회로',                  // 배우기 단원 이름(글자 그대로)
     goal  : '…',                                  // 무엇을 해 보나 — 한두 문장(정답 금지)
     try   : ['PB1 을 눌렀다 뗀다 → …', …],         // (선택) 🖱️ 자유 조작에서 살펴볼 것 — 무엇을 눌러 무엇을 볼지
     dev   : { 이름: { type:…, name:'설명', … }, … },   // 기기 — 아래 「기기 type」
     net   : { par:[ … ] },                        // 회로 — 아래 「회로(net) 쓰는 법」
     chart : ['PB1','PB0','MC','RL'],              // (선택) 타임차트 줄. 없으면 입력 → 코일 → 부하 차례로 8줄까지
     missions : [ … ],                             // (선택) ② 미션 — 아래 「미션」
     faults   : [ … ]                              // (선택) ③ 고장 찾기 — 아래 「고장」. 있으면 ③ 탭이 생긴다
   });

   ▸ 기기 type  (dev 의 키 = 회로도 이름. 접점 이름표는 자동: PB1 · Ry-a · MC1-b · T1-a · THR-b)
     조작(입력) — 조작반 단추가 생기고, 회로도의 그 접점을 눌러도 된다
       'push'   누름 버튼(누르는 동안만 ON).  color:'red'|'green'|'yellow'|'black' (없으면 이름에 「정지」 → red, 아니면 green)
       'switch' 유지형 스위치(누를 때마다 ON/OFF — 선택 스위치 SS · 토글).  on:true 면 처음부터 ON
       'limit'  리밋 스위치 · 근접 스위치 · 플로트 스위치처럼 「물체가 닿으면 ON」인 검출 스위치(누를 때마다 닿음/떨어짐).
                on:true 면 처음부터 닿아 있음.  op 를 주면 기호 조작부를 바꿈(기본 'limit', 플로트 · 근접이면 op:null 도 됨)
       'thr'    열동 계전기(THR · EOCR) — 조작반 「과부하 트립 / 복귀」. 접점은 트립되면 동작(b 가 열림)
     코일(여자되면 접점이 바뀜)
       'relay'  릴레이(Ry · X)            'mc'  전자 접촉기(MC)
       'timer'  타이머 — mode:'on'(한시 동작 · ON 딜레이, 기본) | 'off'(한시 복귀 · OFF 딜레이),  sec:3 (조작반에서 바꿀 수 있음)
                접점 { a:'T1' } 은 시간 접점(조작부 기호 자동). 순시 접점은 { a:'T1', inst:true }
     부하(여자되면 켜지기만 함 — 접점 없음)
       'lamp'   표시등 color:'red'(RL 운전)|'green'(GL 정지)|'yellow'(YL)|'white'(WL)
       'bz'     부저        'heater' 히터(전열)       'fan' 팬 · 송풍기       'sol' 솔레노이드 밸브(SOL)
     주회로 모양(회로도엔 안 그리고 오른쪽 「전동기」 칸에만)
       'motor'  { type:'motor', name:'컨베이어 모터', run:'MC' }   — run 의 MC 가 여자되면 돈다
                정역: { fwd:'MC1', rev:'MC2' } (둘 다 여자 → ⚠ 주회로 단락 경고)
                Y-Δ : { run:'MC', star:'MCY', delta:'MCD' } (Y 면 천천히 · Δ 면 빠르게 · 둘 다 → ⚠ 경고)
                run 에 배열도 됨: run:['MC1','MC2'] (어느 하나면 돈다)

   ▸ 회로(net) 쓰는 법 — 세로 그리기(위 P 모선 → 아래 N 모선). 직렬 · 병렬을 겹쳐 쓴다
       { ser:[ … ] }   직렬 — 위에서 아래로 차례대로
       { par:[ … ] }   병렬 — 왼쪽에서 오른쪽으로 나란히. **맨 바깥 par 의 위 · 아래 막대가 곧 P · N 모선**
       { a:'PB1' }     PB1 의 a접점      { b:'MC1' }  MC1 의 b접점      { a:'T1', inst:true } 타이머 순시 a접점
       { load:'MC1' }  코일 · 램프 등 부하(회로도에 원 · 램프 기호). 한 줄(세로줄)의 맨 아래에 둔다
       잎(접점 · 부하)에 덧붙일 수 있는 칸: id:'k_hold'(고장 찾기에서 가리킬 이름) · label:'MC-a'(이름표 바꾸기)
       맨 바깥 par 의 자식에 cap:'AND (직렬)' 을 주면 N 모선 아래에 줄 이름을 쓴다.
       · 같은 기기의 접점은 여러 군데 써도 된다(PB0 b접점을 두 줄 머리에 따로 두는 대신 { ser:[{b:'PB0'}, {par:[…]}] } 처럼 묶기 권장).
       · 부하가 든 병렬 줄은 짧으면 위쪽을 선으로 채워 부하가 맨 아래 줄에 나란히 선다.
       · 한 칸 폭 100px — 맨 바깥 par 의 세로줄 수가 6 을 넘으면 폰에서 글자가 작아진다(가로 스크롤은 됨).
       · 부하를 거치지 않고 P → N 이 이어지면 「⚠ 단락 — 차단기 떨어짐」으로 모두 꺼진다(조작반 「차단기 복귀」).
       · 코일이 자기 b접점으로 끊기는 회로처럼 끝없이 바뀌면 「⚠ 회로가 떨립니다」를 띄운다(플리커는 타이머 2개로 만들 것).

   ▸ 미션(② — 목표 달성, 미션마다 채점 1회)
       { t:'컨베이어를 돌리고 모든 버튼에서 손을 뗀 상태로 확인',    // 할 일(정답 금지 — 무엇을 이루는지만)
         want  :{ MC:1, RL:1 },        // 「✅ 확인」을 누른 순간 기기 상태(1 켜짐 · 0 꺼짐). 이름은 dev 키
                                       //   값 읽기: 조작 → 눌림/ON · 코일 → 여자 · 타이머 → 코일 여자('T1:out' 은 시간 접점 동작)
                                       //   · thr → 트립 · 부하 → 켜짐 · motor → 회전
         was   :['MC'],                // (선택) 미션 동안 한 번이라도 켜졌어야 하는 것(멈추기 미션 — 먼저 돌렸어야 함)
         used  :['PB2'],               // (선택) 미션 동안 꼭 눌러(바꿔) 봤어야 하는 조작 기기
         unused:['PB0'],               // (선택) 쓰면 안 되는 조작 기기
         hold  :true,                  // (선택) true 면 누름 버튼을 누른 채(📌 누름 고정)로 확인해도 됨. 기본은 손을 다 떼야 함
         hint  :'…',                   // (선택) 💡 힌트 — 어디를 볼지까지만(정답 금지)
         ex    :'…' }                  // 채점 뒤 해설 — 왜 그렇게 되는지
       · 미션을 고르면 회로가 처음 상태로 돌아가고 기록(was · used)도 새로 시작한다.

   ▸ 고장(③ — 고장 찾기, 한 고장마다 채점 1회. E 는 회로 2 에 본보기 4개만 넣음 — 나머지는 E2)
       { leaf:'k_hold', kind:'cut'|'swap', say:'자기 유지 접점(MC-a) 선이 끊어졌다', ex:'…' }
         leaf : net 의 잎에 붙인 id      kind : 'cut' 선 끊김(그 잎이 늘 끊김) · 'swap' a↔b 가 바뀌어 달림
         say  : 보기 문장(원인) — 한 회로의 faults 의 say 들이 곧 보기(3개 이상). 보기 차례는 화면에서 섞는다
         ex   : 채점 뒤 해설 — 그 고장이면 왜 그런 증상이 나는지
       · 고장 찾기 동안 회로도는 「원래 설계」대로 그리고 전류 색을 숨긴다(증상은 램프 · MC · 타임차트로만).
         답을 고른 뒤에만 전류 색과 고장 자리(✖ / a↔b)를 보여 준다.

   ▸ 다른 상자가 쓸 수 있는 것(게임 · 슬라이드)
       SIM.engine.{prep, state, settle, tick, val, motor, press, release} — 화면 없이 회로를 돌려 볼 수 있다.
       SIM.drawSVG(circuit, state, {style:'ks'|'ring', hideLive}) — 회로도 SVG 문자열.

   고친 이력
     v1 2026-12-08 (상자 E) 엔진 · 화면 ①자유 조작 ②미션 ③고장 찾기 · 회로 1~3
   ══════════════════════════════════════════════════════════════ */
window.SIM_CIRCUITS = window.SIM_CIRCUITS || [];

/* ───────────────────────── 회로 1~3 ───────────────────────── */
window.SIM_CIRCUITS.push({
  no: 1,
  title: 'AND · OR · NOT — 직렬 · 병렬 · b접점',
  unit: 'Ⅴ. 기본 논리 회로',
  goal: '프레스 양손 조작(직렬) · 작업대 호출(병렬) · 정상 표시(b접점) — 세 줄을 버튼으로 직접 눌러 보며 어떤 때 램프가 켜지는지 확인합니다.',
  try: [
    'PB1 만 누른다 → RL 은? 이번엔 「📌 누름 고정」을 켜고 PB1 · PB2 를 둘 다 누른다 → RL 은?',
    'PB3 만, PB4 만 각각 눌러 본다 → YL 은?',
    'PB5 를 누른다 → 평소 켜져 있던 GL 은?',
    '아래 타임차트에서 입력(PB)과 램프가 어떻게 같이 움직이는지 본다'
  ],
  dev: {
    PB1: { type: 'push', name: '왼손 버튼', color: 'green' },
    PB2: { type: 'push', name: '오른손 버튼', color: 'green' },
    PB3: { type: 'push', name: '1번 작업대 호출', color: 'yellow' },
    PB4: { type: 'push', name: '2번 작업대 호출', color: 'yellow' },
    PB5: { type: 'push', name: '점검 버튼', color: 'black' },
    RL:  { type: 'lamp', color: 'red',    name: '프레스 동작' },
    YL:  { type: 'lamp', color: 'yellow', name: '호출 경광등' },
    GL:  { type: 'lamp', color: 'green',  name: '정상 표시' }
  },
  net: { par: [
    { cap: 'AND(직렬)', ser: [ { a: 'PB1' }, { a: 'PB2' }, { load: 'RL' } ] },
    { cap: 'OR(병렬)',  ser: [ { par: [ { a: 'PB3' }, { a: 'PB4' } ] }, { load: 'YL' } ] },
    { cap: 'NOT(b접점)', ser: [ { b: 'PB5' }, { load: 'GL' } ] }
  ] },
  chart: ['PB1', 'PB2', 'RL', 'PB3', 'PB4', 'YL', 'PB5', 'GL'],
  missions: [
    { t: '프레스를 동작시키세요 — 프레스 동작 표시등 RL 이 켜진 상태로 「✅ 확인」.',
      want: { RL: 1 }, hold: true,
      hint: 'RL 이 있는 세로줄에 접점이 몇 개, 어떻게 이어져 있는지 보세요. 버튼 여러 개를 함께 누르려면 「📌 누름 고정」을 켭니다.',
      ex: 'PB1 과 PB2 가 직렬(AND)이라 둘 다 눌러야 전류가 RL 까지 갑니다. 프레스를 양손 버튼으로 조작하게 하면 손이 금형 안에 들어갈 수 없어 안전합니다.' },
    { t: 'PB3 은 쓰지 말고 호출 경광등 YL 을 켠 상태로 「✅ 확인」.',
      want: { YL: 1 }, unused: ['PB3'], hold: true,
      hint: 'YL 줄의 위쪽이 두 갈래로 나뉘는 곳을 보세요.',
      ex: 'PB3 과 PB4 는 병렬(OR)이라 어느 하나만 닫혀도 전류가 YL 로 갑니다. 라인 양쪽 어느 작업대에서든 호출할 수 있습니다.' },
    { t: '평소 켜져 있는 정상 표시등 GL 을 끈 상태로 「✅ 확인」.',
      want: { GL: 0 }, hold: true,
      hint: 'GL 줄의 접점 기호가 a접점인지 b접점인지 보세요.',
      ex: 'PB5 는 b접점 — 평소 닫혀 있다가 누르면 열립니다. 입력이 들어오면 출력이 꺼지니 NOT(부정) 회로입니다.' }
  ]
});

window.SIM_CIRCUITS.push({
  no: 2,
  title: '자기 유지 — 컨베이어 운전 · 정지',
  unit: 'Ⅵ. 자기 유지 회로',
  goal: '기동 버튼에서 손을 떼도 컨베이어가 계속 도는 까닭(자기 유지)과, 정지 버튼 · 과부하(열동 계전기)로 멈추는 길을 직접 확인합니다.',
  try: [
    'PB1 을 눌렀다 뗀다 → MC · RL · 모터는? 손을 뗀 뒤에도 MC-a 로 전류가 흐르는 길을 따라가 본다',
    'PB0 을 누른다 → 자기 유지가 풀리고 GL 이 켜진다',
    '운전 중 조작반 「⚡ 과부하 트립」 → 모터가 멈춘다. 「↺ 복귀」만 하면 다시 도는가?',
    '「📌 누름 고정」으로 PB0 · PB1 을 함께 누르면? (정지 우선)'
  ],
  dev: {
    PB0: { type: 'push', name: '정지', color: 'red' },
    PB1: { type: 'push', name: '기동', color: 'green' },
    THR: { type: 'thr', name: '열동 계전기' },
    MC:  { type: 'mc', name: '컨베이어 전자 접촉기' },
    RL:  { type: 'lamp', color: 'red', name: '운전 표시' },
    GL:  { type: 'lamp', color: 'green', name: '정지 표시' },
    M:   { type: 'motor', name: '컨베이어 모터', run: 'MC' }
  },
  net: { par: [
    { cap: '운전 회로', ser: [ { b: 'THR', id: 'k_thr' }, { b: 'PB0', id: 'k_stop' },
                             { par: [ { a: 'PB1', id: 'k_start' }, { a: 'MC', id: 'k_hold' } ] },
                             { load: 'MC' } ] },
    { cap: '운전 표시', ser: [ { a: 'MC', id: 'k_rl' }, { load: 'RL' } ] },
    { cap: '정지 표시', ser: [ { b: 'MC', id: 'k_gl' }, { load: 'GL' } ] }
  ] },
  chart: ['PB1', 'PB0', 'THR', 'MC', 'RL', 'GL'],
  missions: [
    { t: '컨베이어를 돌리고, 모든 버튼에서 손을 뗀 상태로 「✅ 확인」.',
      want: { MC: 1, M: 1 }, used: ['PB1'],
      hint: '버튼에서 손을 떼면 PB1 은 다시 열립니다. 그때 MC 코일까지 가는 다른 길이 있는지 보세요.',
      ex: 'PB1 을 누르면 MC 가 여자되고, PB1 과 병렬로 달린 MC-a 가 닫혀 손을 떼도 그 길로 전류가 계속 흐릅니다. 이것이 자기 유지입니다.' },
    { t: '돌고 있는 컨베이어를 멈추세요. 단, 정지 버튼 PB0 은 쓰지 않습니다. 멈춘 상태로 「✅ 확인」.',
      want: { MC: 0 }, was: ['MC'], unused: ['PB0'],
      hint: '조작반에서 PB0 말고도 운전 회로의 전류를 끊을 수 있는 기기를 찾아보세요.',
      ex: '열동 계전기(THR)가 트립되면 THR-b 가 열려 MC 가 소자됩니다. 과부하로 모터가 타는 것을 막는 보호 장치입니다.' },
    { t: '과부하로 멈춘 컨베이어를 다시 돌리세요. 손을 뗀 상태로, 모터가 도는 상태에서 「✅ 확인」.',
      want: { MC: 1, THR: 0 }, was: ['THR'],
      hint: '먼저 열동 계전기를 트립시켜 멈춘 다음 시작하세요. 복귀한 뒤 무엇이 바로 다시 켜지고 무엇이 그대로인지 보세요.',
      ex: '트립으로 MC 가 꺼지면 자기 유지도 풀립니다. 그래서 THR 을 복귀시켜도 저절로 돌지 않고, PB1 을 다시 눌러야 합니다 — 고장 원인을 살핀 뒤 사람이 다시 기동하게 하는 안전 장치입니다.' }
  ],
  faults: [
    { leaf: 'k_hold', kind: 'cut', say: '자기 유지 접점(MC-a)으로 가는 선이 끊어졌다',
      ex: '자기 유지 길이 끊겨 PB1 을 누르는 동안만 돌고, 손을 떼면 멈춥니다(촌동처럼 움직임).' },
    { leaf: 'k_stop', kind: 'swap', say: '정지 버튼(PB0)이 b접점 대신 a접점으로 달렸다',
      ex: 'PB0 이 평소에 열려 있으니 PB1 을 눌러도 MC 까지 전류가 못 갑니다. PB0 을 누른 채 PB1 을 눌러야만 돕니다.' },
    { leaf: 'k_gl', kind: 'swap', say: '정지 표시등(GL) 줄의 MC-b 가 a접점으로 달렸다',
      ex: 'GL 이 정지 때 꺼지고 운전 중에 켜집니다 — RL 과 함께 켜지는 것이 증상입니다.' },
    { leaf: 'k_rl', kind: 'cut', say: '운전 표시등(RL) 줄의 선이 끊어졌다',
      ex: '모터는 잘 돌고 GL 도 정상으로 꺼지는데 RL 만 켜지지 않습니다.' }
  ]
});

window.SIM_CIRCUITS.push({
  no: 3,
  title: '인터록 — 두 라인 중 하나만',
  unit: 'Ⅶ. 인터록 · 우선 회로',
  goal: 'A · B 두 컨베이어 라인이 동시에 돌면 안 되는 설비입니다. 상대 MC 의 b접점(인터록)이 어떻게 한쪽만 돌게 막는지 확인합니다.',
  try: [
    'PB1 으로 A 라인을 돌린 채 PB2 를 눌러 본다 → MC2 는?',
    'MC1 줄의 MC2-b, MC2 줄의 MC1-b 가 언제 열리는지 그림에서 본다',
    'A → B 로 바꾸려면 어떤 차례로 눌러야 하는지 찾아본다',
    '「📌 누름 고정」으로 PB1 · PB2 를 함께 누른 다음 하나씩 떼 보면? (먼저 들어간 쪽이 이긴다)'
  ],
  dev: {
    PB0: { type: 'push', name: '정지', color: 'red' },
    PB1: { type: 'push', name: 'A 라인 기동', color: 'green' },
    PB2: { type: 'push', name: 'B 라인 기동', color: 'green' },
    MC1: { type: 'mc', name: 'A 라인 전자 접촉기' },
    MC2: { type: 'mc', name: 'B 라인 전자 접촉기' },
    RL:  { type: 'lamp', color: 'red', name: 'A 라인 운전' },
    YL:  { type: 'lamp', color: 'yellow', name: 'B 라인 운전' },
    M1:  { type: 'motor', name: 'A 컨베이어', run: 'MC1' },
    M2:  { type: 'motor', name: 'B 컨베이어', run: 'MC2' }
  },
  net: { par: [
    { cap: '운전 회로(A · B)', ser: [ { b: 'PB0' }, { par: [
      { ser: [ { par: [ { a: 'PB1' }, { a: 'MC1' } ] }, { b: 'MC2', id: 'k_il1' }, { load: 'MC1' } ] },
      { ser: [ { par: [ { a: 'PB2' }, { a: 'MC2' } ] }, { b: 'MC1', id: 'k_il2' }, { load: 'MC2' } ] }
    ] } ] },
    { cap: 'A 표시', ser: [ { a: 'MC1' }, { load: 'RL' } ] },
    { cap: 'B 표시', ser: [ { a: 'MC2' }, { load: 'YL' } ] }
  ] },
  chart: ['PB1', 'PB2', 'PB0', 'MC1', 'MC2', 'RL', 'YL'],
  missions: [
    { t: 'A 라인만 돌리고, 손을 뗀 상태로 「✅ 확인」.',
      want: { MC1: 1, MC2: 0 },
      hint: 'A 라인 기동 버튼이 어느 것인지 조작반 이름을 보세요.',
      ex: 'PB1 → MC1 여자 → MC1-a 로 자기 유지. 동시에 MC2 줄의 MC1-b 가 열려 B 라인 쪽 길이 막힙니다.' },
    { t: 'A 라인이 도는 중에 B 라인 기동 버튼(PB2)을 눌렀다 떼어 보세요. 그 뒤 손을 뗀 상태로 「✅ 확인」.',
      want: { MC1: 1, MC2: 0 }, was: ['MC1'], used: ['PB2'],
      hint: 'PB2 를 누르는 동안 MC2 줄의 접점 중 어느 것이 열려 있는지 보세요.',
      ex: 'MC1 이 여자된 동안은 MC2 줄의 MC1-b 가 열려 있어 PB2 를 눌러도 MC2 가 여자되지 않습니다. 이것이 인터록(상대 동작 금지)입니다.' },
    { t: 'A 라인에서 B 라인으로 바꾸세요 — B 라인만 도는 상태로, 손을 뗀 채 「✅ 확인」.',
      want: { MC1: 0, MC2: 1 }, was: ['MC1'],
      hint: '먼저 A 라인을 돌린 다음 시작하세요. 인터록이 풀리려면 무엇이 먼저 꺼져야 할까요?',
      ex: 'PB0 으로 MC1 을 멈추면 MC1-b 가 다시 닫혀 그때서야 PB2 로 MC2 를 기동할 수 있습니다. 한쪽을 멈춘 뒤에야 다른 쪽이 들어갑니다.' }
  ]
});

/* ───────────────────────── 엔진 ───────────────────────── */
window.SIM = (function () {
  'use strict';
  var U = 100, LEAF = 60, PY = 54, LX = 66;            /* 한 칸 폭 · 잎 높이 · P 모선 y · 왼쪽 여백 */
  var CHART_SEC = 10, SAMPLE_MS = 100;
  var STYLE_KEY = 'sequence-master_simStyle';
  var INPUT = { push: 1, 'switch': 1, limit: 1 };
  var COIL = { relay: 1, mc: 1, timer: 1 };
  var HOLD_CONTACTS = { k_start: 'A', k_hold: 'B', k_rl: 'C' };
  var LOADK = { lamp: 'lamp', bz: 'bz', heater: 'thr', fan: 'motor', sol: 'coil', relay: 'coil', mc: 'coil', timer: 'coil', thr: 'thr' };

  function kids(n) { return n.ser || n.par || null; }
  function walk(n, f) { f(n); var k = kids(n); if (k) k.forEach(function (c) { walk(c, f); }); }
  function leaves(c) { var r = []; walk(c.net, function (x) { if (!kids(x)) r.push(x); }); return r; }
  function hasLoad(n) { var r = false; walk(n, function (x) { if (x.load != null) r = true; }); return r; }
  function devOf(c, k) { return (c.dev && c.dev[k]) || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ── 준비: 잎 이름 · 크기 재기 ── */
  function measure(n) {
    var k = kids(n);
    if (!k) { n._w = 1; n._h = LEAF; return; }
    k.forEach(measure);
    if (n.ser) { n._w = Math.max.apply(null, k.map(function (x) { return x._w; })); n._h = k.reduce(function (s, x) { return s + x._h; }, 0); }
    else { n._w = k.reduce(function (s, x) { return s + x._w; }, 0); n._h = Math.max.apply(null, k.map(function (x) { return x._h; })); }
  }
  function prep(c) {
    if (c._prep) return c;
    var i = 0;
    walk(c.net, function (x) { if (!kids(x)) x._id = x.id || ('L' + (i++)); });
    measure(c.net);
    c._prep = true;
    return c;
  }

  /* ── 상태 ── */
  function state(c) {
    prep(c);
    var S = { in: {}, coil: {}, out: {}, el: {}, trip: {}, sec: {}, load: {}, used: {}, was: {},
              mccb: false, chatter: false, fault: null };
    Object.keys(c.dev || {}).forEach(function (k) {
      var d = c.dev[k];
      if (d.type === 'timer') S.sec[k] = d.sec || 3;
      if ((d.type === 'switch' || d.type === 'limit') && d.on) S.in[k] = true;
    });
    settle(c, S);
    S.was = {};                                        /* 처음 켜져 있던 것(GL 등)은 「켜 봤다」로 치지 않는다 */
    return S;
  }

  function contactOn(c, S, L, name) {
    var d = devOf(c, name);
    if (INPUT[d.type]) return !!S.in[name];
    if (d.type === 'relay' || d.type === 'mc') return !!S.coil[name];
    if (d.type === 'timer') return L && L.inst ? !!S.coil[name] : !!S.out[name];
    if (d.type === 'thr') return !!S.trip[name];
    return false;
  }
  function faultOf(S, L) { return S.fault && S.fault.leaf === L._id ? S.fault.kind : null; }
  function cond(c, S, n, noLoad) {
    var k = kids(n);
    if (k) return n.ser ? k.every(function (x) { return cond(c, S, x, noLoad); })
                        : k.some(function (x) { return cond(c, S, x, noLoad); });
    var f = faultOf(S, n);
    if (f === 'cut') return false;
    if (n.load != null) return !noLoad;
    var t = n.a != null ? 'a' : 'b', nm = n.a != null ? n.a : n.b;
    if (f === 'swap') t = t === 'a' ? 'b' : 'a';
    var on = contactOn(c, S, n, nm);
    return t === 'a' ? on : !on;
  }
  /* fed = 이 마디의 위 · 아래가 각각 P · N 에 닫힌 길로 이어져 있는가. live = fed && 이 마디가 통함 */
  function feed(c, S, n, fed, out) {
    var me = fed && cond(c, S, n);
    n._live = me;
    var k = kids(n);
    if (!k) { if (me && n.load != null) out[n.load] = true; return; }
    if (n.par) k.forEach(function (x) { feed(c, S, x, fed, out); });
    else k.forEach(function (x) { feed(c, S, x, fed && k.every(function (o) { return o === x || cond(c, S, o); }), out); });
  }
  function clearLive(c) { walk(c.net, function (x) { x._live = false; }); }

  function settle(c, S) {
    for (var it = 0; it < 40; it++) {
      if (!S.mccb && cond(c, S, c.net, true)) S.mccb = true;          /* 부하 없이 P → N : 단락 → 차단기 떨어짐 */
      var live = {};
      if (S.mccb) clearLive(c); else feed(c, S, c.net, true, live);
      S.load = live;
      var changed = false;
      Object.keys(c.dev || {}).forEach(function (k) {
        var d = c.dev[k];
        if (!COIL[d.type]) return;
        var e = !!live[k];
        if (e === !!S.coil[k]) return;
        S.coil[k] = e; changed = true;
        if (d.type === 'timer') {
          S.el[k] = 0;
          if (d.mode === 'off') { if (e) S.out[k] = true; }
          else if (!e) S.out[k] = false;
        }
      });
      if (!changed) { S.chatter = false; markWas(c, S); return false; }
    }
    S.chatter = true; markWas(c, S);
    return true;
  }
  function markWas(c, S) { Object.keys(c.dev || {}).forEach(function (k) { if (val(c, S, k)) S.was[k] = 1; }); }

  /* 시간 흐름 — dt(ms) 만큼 타이머를 돌린다. 무엇이 바뀌었으면 true */
  function tick(c, S, dt) {
    var ch = false;
    Object.keys(c.dev || {}).forEach(function (k) {
      var d = c.dev[k];
      if (d.type !== 'timer') return;
      var lim = (S.sec[k] || 3) * 1000;
      if (d.mode === 'off') {
        if (!S.coil[k] && S.out[k]) { S.el[k] = (S.el[k] || 0) + dt; if (S.el[k] >= lim) { S.out[k] = false; S.el[k] = lim; ch = true; } }
      } else if (S.coil[k] && !S.out[k]) { S.el[k] = (S.el[k] || 0) + dt; if (S.el[k] >= lim) { S.out[k] = true; S.el[k] = lim; ch = true; } }
    });
    if (ch) settle(c, S);
    return ch;
  }
  function counting(c, S) {
    return Object.keys(c.dev || {}).some(function (k) {
      var d = c.dev[k]; if (d.type !== 'timer') return false;
      return d.mode === 'off' ? (!S.coil[k] && S.out[k]) : (S.coil[k] && !S.out[k]);
    });
  }

  function motor(c, S, k) {
    var d = devOf(c, k);
    function on(x) { if (!x) return false; return (Array.isArray(x) ? x : [x]).some(function (y) { return !!S.coil[y]; }); }
    var f = on(d.fwd), r = on(d.rev), y = on(d.star), D = on(d.delta);
    var run = on(d.run) || f || r;
    if (d.star || d.delta) run = (d.run || d.fwd || d.rev) ? run && (y || D) : (y || D);
    var warn = '';
    if (f && r) warn = '정 · 역 MC 가 함께 여자 — 주회로 단락!';
    if (y && D) warn = 'Y · Δ MC 가 함께 여자 — 주회로 단락!';
    return { run: run && !warn, dir: (r && !f) ? 'rev' : 'fwd', slow: y && !D, warn: warn };
  }

  function val(c, S, name) {
    var p = String(name).split(':'), k = p[0], d = devOf(c, k);
    if (p[1] === 'out') return !!S.out[k];
    if (INPUT[d.type]) return !!S.in[k];
    if (COIL[d.type]) return !!S.coil[k];
    if (d.type === 'thr') return !!S.trip[k];
    if (d.type === 'motor') return motor(c, S, k).run;
    return !!S.load[k];
  }

  function press(c, S, k) { S.in[k] = true; S.used[k] = 1; settle(c, S); }
  function release(c, S, k) { S.in[k] = false; settle(c, S); }
  function toggle(c, S, k) { S.in[k] = !S.in[k]; S.used[k] = 1; settle(c, S); }
  function setTrip(c, S, k, on) { S.trip[k] = !!on; if (on) S.used[k] = 1; settle(c, S); }

  /* ───────────────────────── 회로도 그리기 ───────────────────────── */
  function contactLabel(c, L) {
    if (L.label) return L.label;
    var nm = L.a != null ? L.a : L.b, t = L.a != null ? 'a' : 'b', d = devOf(c, nm);
    if (INPUT[d.type]) return nm;
    return nm + '-' + t;
  }
  function contactOp(c, L) {
    var d = devOf(c, L.a != null ? L.a : L.b);
    if (d.type === 'push') return 'push';
    if (d.type === 'limit') return d.op === undefined ? 'limit' : d.op;
    if (d.type === 'thr') return 'thr';
    if (d.type === 'timer' && !L.inst) return d.mode === 'off' ? 'timerOff' : 'timer';
    return null;
  }
  function drawLeaf(c, S, L, ax, y, o) {
    var live = !o.hideLive && !!L._live, s = '';
    s += SEQ.wire([[ax, y], [ax, y + 10]], live) + SEQ.wire([[ax, y + 50], [ax, y + LEAF]], live);
    var cy = y + 30;
    if (L.load != null) {
      var d = devOf(c, L.load), on = !!S.load[L.load];
      s += SEQ.coil(ax, cy, { kind: LOADK[d.type] || 'coil', label: L.label || L.load, live: live, lit: on, on: on,
                              color: d.color || 'red', outside: String(L.label || L.load).length > 3 });
      if (d.type === 'fan') {
        /* 전동기 모양(M) 기호는 sym.js 가 이름표를 안 쓴다 — 오른쪽에 이름 */
        s += SEQ.text(ax + 24, cy + 5, L.label || L.load, { size: 14 });
      }
    } else {
      var nm = L.a != null ? L.a : L.b, dv = devOf(c, nm);
      s += SEQ.contact(ax, cy, { type: L.a != null ? 'a' : 'b', on: contactOn(c, S, L, nm), live: live,
                                 op: contactOp(c, L), label: contactLabel(c, L), style: o.style || 'ks' });
      if (!o.guided && (INPUT[dv.type] || dv.type === 'thr')) {
        s += '<rect class="sim-hit" data-dev="' + esc(nm) + '" x="' + (ax - 34) + '" y="' + (y + 6) + '" width="' + 84 +
             '" height="48" rx="8" fill="#1d4ed8" fill-opacity="0" style="cursor:pointer"><title>' + esc(nm) + ' ' + esc(dv.name || '') + '</title></rect>';
      }
    }
    if (o.trace && HOLD_CONTACTS[L._id]) {
      var badge = HOLD_CONTACTS[L._id];
      s += '<circle cx="' + (ax - 29) + '" cy="' + (cy - 14) + '" r="11" fill="#1e40af"/>' +
           SEQ.text(ax - 29, cy - 10, badge, { a: 'm', size: 13, c: '#fff' });
      if (!o.solved) {
        s += '<rect data-hold-path="' + L._id + '" x="' + (ax - 42) + '" y="' + (y + 2) + '" width="90" height="54" fill="transparent" style="cursor:pointer"><title>접점 ' + badge + ' 선택</title></rect>';
      }
      if (o.solved && L._id === 'k_hold') {
        s += '<rect x="' + (ax - 42) + '" y="' + (y + 2) + '" width="90" height="54" rx="8" fill="none" stroke="#1e40af" stroke-width="3"/>';
      }
    }
    if (o.reveal && S.fault && S.fault.leaf === L._id) {
      var mark = S.fault.kind === 'cut' ? '✖ 끊김' : 'a↔b 바뀜';
      s += '<rect x="' + (ax - 40) + '" y="' + (y + 2) + '" width="80" height="56" rx="8" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"/>' +
           SEQ.text(ax - 44, y + 16, mark, { size: 13, c: '#b45309', a: 'e' });
    }
    return s;
  }
  function drawNode(c, S, n, x0, y, o) {
    var ax = x0 + U / 2, s = '', k = kids(n);
    if (!k) return drawLeaf(c, S, n, ax, y, o);
    if (n.ser) { var yy = y; k.forEach(function (ch) { s += drawNode(c, S, ch, x0, yy, o); yy += ch._h; }); return s; }
    var off = 0, axs = [];
    k.forEach(function (ch) {
      var cx0 = x0 + off * U, cax = cx0 + U / 2, pad = n._h - ch._h, yc = y, lv = !o.hideLive && !!ch._live;
      axs.push(cax);
      if (pad > 0) {
        if (hasLoad(ch)) { s += SEQ.wire([[cax, y], [cax, y + pad]], lv); yc = y + pad; }
        else s += SEQ.wire([[cax, y + ch._h], [cax, y + n._h]], lv);
      }
      s += drawNode(c, S, ch, cx0, yc, o);
      off += ch._w;
    });
    for (var i = 0; i < axs.length - 1; i++) {
      var lv2 = !o.hideLive && k.slice(i + 1).some(function (x) { return x._live; });
      s += SEQ.wire([[axs[i], y], [axs[i + 1], y]], lv2) + SEQ.wire([[axs[i], y + n._h], [axs[i + 1], y + n._h]], lv2);
      s += SEQ.dot(axs[i], y, lv2) + SEQ.dot(axs[i], y + n._h, lv2);
    }
    return s;
  }
  function drawSVG(c, S, o) {
    prep(c); o = o || {};
    var net = c.net, W = LX + net._w * U + 24, NY = PY + net._h, H = NY + 44;
    var any = !o.hideLive && !!net._live, ax0 = LX + U / 2;
    var b = '';
    /* 모선 — 왼쪽 단자에서 첫 세로줄까지 */
    b += SEQ.wire([[LX - 26, PY], [ax0, PY]], any) + SEQ.wire([[LX - 26, NY], [ax0, NY]], any);
    b += '<circle cx="' + (LX - 30) + '" cy="' + PY + '" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/>' +
         '<circle cx="' + (LX - 30) + '" cy="' + NY + '" r="4" fill="#fff" stroke="#1f2937" stroke-width="2"/>';
    b += SEQ.text(LX - 40, PY + 5, 'P', { a: 'e', size: 16 }) + SEQ.text(LX - 40, NY + 5, 'N', { a: 'e', size: 16 });
    b += SEQ.text(LX - 30, PY - 16, 'DC 24V', { a: 's', size: 12, b: false, c: '#6b7280' });
    b += drawNode(c, S, net, LX, PY, o);
    if (net.par) {
      var off = 0;
      net.par.forEach(function (ch) {
        if (ch.cap) b += SEQ.text(LX + (off + ch._w / 2) * U, NY + 28, ch.cap, { a: 'm', size: 13, b: false, c: '#475569' });
        off += ch._w;
      });
    }
    return SEQ.svg(W, H, b);
  }

  /* ───────────────────────── 화면 ───────────────────────── */
  function params() {
    var o = {};
    location.search.replace(/^\?/, '').split('&').forEach(function (p) {
      if (!p) return; var i = p.indexOf('='); o[decodeURIComponent(i < 0 ? p : p.slice(0, i))] = i < 0 ? '' : decodeURIComponent(p.slice(i + 1));
    });
    return o;
  }
  function setC(no, guided) {
    var q = location.search.replace(/^\?/, '').split('&').filter(function (p) { return p && !/^c=/.test(p); });
    q.unshift('c=' + no);
    var hash = guided ? '#predict' : (location.hash === '#predict' ? '' : location.hash);
    try { history.replaceState(null, '', location.pathname + '?' + q.join('&') + hash); } catch (e) {}
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function fx(name) { var a = [].slice.call(arguments, 1); try { if (window.FX && FX[name]) return FX[name].apply(FX, a); } catch (e) { console.warn('FX', e); } }
  function isFix() { return /(^|[?&])fix=/.test(location.search); }

  function defaultChart(c) {
    var ks = Object.keys(c.dev || {}), out = [];
    [function (d) { return INPUT[d.type] || d.type === 'thr'; }, function (d) { return COIL[d.type]; },
     function (d) { return !INPUT[d.type] && !COIL[d.type] && d.type !== 'thr' && d.type !== 'motor'; }]
      .forEach(function (f) { ks.forEach(function (k) { if (f(c.dev[k]) && out.length < 8) out.push(k); }); });
    return out;
  }

  function boot(root) {
    if (!root) return;
    var CS = window.SIM_CIRCUITS || [];
    if (!CS.length) { root.innerHTML = '<div class="sim-empty">🚧 회로를 준비하고 있습니다.</div>'; return; }
    CS.sort(function (a, b) { return a.no - b.no; });
    var P = params();
    var app = { c: null, S: null, mode: 'free', lock: false, held: {}, hist: [], lastSample: 0,
                style: 'ks', ms: null, fs: null, t0: Date.now() };
    try { app.style = localStorage.getItem(STYLE_KEY) === 'ring' ? 'ring' : 'ks'; } catch (e) {}

    root.innerHTML =
      '<div class="sim-pick" id="simPick"></div>' +
      '<div class="sim-modes" id="simModes"></div>' +
      '<div class="sim-goal" id="simGoal"></div>' +
      '<div id="simTask"></div>' +
      '<div class="sim-warn" id="simWarn"></div>' +
      '<div class="sim-main">' +
      '  <div class="sim-diag-wrap"><div class="sim-diag" id="simDiag"></div>' +
      '    <div class="sim-legend">빨간 선 = 지금 전류가 흐르는 길<span id="simTapTip"> · 회로도의 누름 버튼 · 스위치 기호를 눌러도 됩니다</span><span class="sim-swipe"> · 회로도가 넓으면 옆으로 밀어 보세요 ↔</span></div></div>' +
      '  <div class="sim-side"><div class="sim-panel" id="simCtl"></div><div class="sim-panel" id="simInd"></div></div>' +
      '</div>' +
      '<div class="sim-panel sim-chart-box"><div class="sim-ph">📈 타임차트 <span class="sim-dim">— 최근 ' + CHART_SEC + '초, 오른쪽 끝이 지금</span></div><div id="simChart"></div></div>' +
      '<div id="simTry"></div>';
    var $ = function (id) { return document.getElementById(id); };

    /* 회로 고르기 칩 */
    function paintPick() {
      $('simPick').innerHTML = CS.map(function (c) {
        return '<button class="sim-chip' + (app.c === c ? ' on' : '') + '" data-no="' + c.no + '"><b>' + c.no + '</b> ' + esc(c.title) + '</button>';
      }).join('');
    }
    $('simPick').onclick = function (e) {
      var b = e.target.closest('[data-no]'); if (!b) return;
      var c = CS.filter(function (x) { return x.no === +b.getAttribute('data-no'); })[0];
      if (c && c !== app.c) open(c);
    };

    function paintModes() {
      var c = app.c, h = '<button class="sim-tab' + (app.mode === 'free' ? ' on' : '') + '" data-m="free">① 자유 조작</button>';
      if ((c.missions || []).length) h += '<button class="sim-tab' + (app.mode === 'mission' ? ' on' : '') + '" data-m="mission">② 미션 <small>' + c.missions.length + '개</small></button>';
      if ((c.faults || []).length) h += '<button class="sim-tab' + (app.mode === 'fault' ? ' on' : '') + '" data-m="fault">③ 고장 찾기 <small>' + c.faults.length + '개</small></button>';
      if (c.no === 2) h += '<button class="sim-tab' + (app.mode === 'predict' ? ' on' : '') + '" data-m="predict">💡 손을 떼면?</button>';
      h += '<span class="sim-sp"></span><button class="sim-tab sim-style" data-style="1" title="접점 기호 표기 바꾸기">기호: ' +
           (app.style === 'ring' ? '원형 단자' : 'KS 사선') + ' ⇄</button>';
      $('simModes').innerHTML = h;
    }
    $('simModes').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-style')) {
        app.style = app.style === 'ring' ? 'ks' : 'ring';
        try { localStorage.setItem(STYLE_KEY, app.style); } catch (er) {}
        paintModes(); paintDiag(); return;
      }
      var m = b.getAttribute('data-m'); if (m && m !== app.mode) setMode(m);
    };

    function open(c, mode) {
      app.c = prep(c);
      document.title = '시퀀스 — ' + c.no + '. ' + c.title;
      paintPick(); setMode(mode || 'free');
    }
    function resetState() {
      ptr = {};
      app.held = {};
      app.S = state(app.c);
      if (app.fs && app.fs.cur && !app.fs.done) app.S.fault = { leaf: app.fs.cur.leaf, kind: app.fs.cur.kind };
      app.hist = []; app.lastSample = 0;
      sample(true);
    }
    function setMode(m) {
      app.mode = m; app.ms = null; app.fs = null;
      app.pred = m === 'predict' ? { guess: null, path: null, rows: [] } : null;
      setC(app.c.no, !!app.pred);
      if (m === 'mission') app.ms = { i: 0, res: [], t0: Date.now() };
      if (m === 'fault') {
        app.fs = { order: shuffle(app.c.faults), i: 0, res: [], t0: Date.now() };
        app.fs.cur = app.fs.order[0];
      }
      resetState();
      if (app.pred) recordHold();
      paintModes(); paintGoal(); paintTask(); paintCtl(); paintAll();
    }

    function paintGoal() {
      var c = app.c;
      var q = location.search.replace(/^\?/, '').split('&').filter(function (p) { return p && !/^c=/.test(p); }).join('&');
      var learnHref = 'index.html' + (q ? '?' + q : '') + '#learn';
      $('simTapTip').hidden = !!app.pred;
      $('simGoal').innerHTML = '<div class="sim-gt"><span class="sim-no">' + c.no + '</span> ' + esc(c.title) +
        ' <a class="sim-unit" href="' + esc(learnHref) + '">📖 ' + esc(c.unit || '배우기') + '</a></div>' +
        '<div>' + (app.pred ? '짝과 예상이 같은지 비교해 보세요. 한 사람은 가상 버튼을 조작하고, 다른 사람은 접점의 변화를 설명합니다.' : (c.goal || '')) + '</div>';
      $('simTry').innerHTML = (app.mode === 'free' && (c.try || []).length)
        ? '<div class="sim-panel"><div class="sim-ph">🖱️ 이렇게 해 보세요</div><ol class="sim-try">' + c.try.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol></div>' : '';
    }

    /* ── 조작반 ── */
    function btnColor(k, d) { return d.color || (/정지|stop/i.test(d.name || '') ? 'red' : 'green'); }
    function paintCtl() {
      $('simCtl').hidden = !!app.pred;
      if (app.pred) { $('simCtl').innerHTML = ''; return; }
      var c = app.c, S = app.S, h = '<div class="sim-ph">🎛️ 조작반</div><div class="sim-btns">';
      Object.keys(c.dev).forEach(function (k) {
        var d = c.dev[k];
        if (d.type === 'push') h += '<button class="sim-pb pb-' + btnColor(k, d) + '" data-push="' + esc(k) + '"><span class="cap"></span><b>' + esc(k) + '</b><small>' + esc(d.name || '') + '</small></button>';
        else if (d.type === 'switch' || d.type === 'limit') h += '<button class="sim-sw" data-tog="' + esc(k) + '"><b>' + esc(k) + '</b><small>' + esc(d.name || '') + '</small><i></i></button>';
      });
      h += '</div><div class="sim-row">';
      Object.keys(c.dev).forEach(function (k) {
        var d = c.dev[k];
        if (d.type === 'thr') h += '<button class="sim-btn sim-trip" data-trip="' + esc(k) + '"></button>';
      });
      h += '<label class="sim-lock"><input type="checkbox" id="simLock"' + (app.lock ? ' checked' : '') + '> 📌 누름 고정 <small>(누를 때마다 눌림/뗌 — 버튼 여러 개를 함께 누를 때)</small></label>';
      h += '</div>';
      var tms = Object.keys(c.dev).filter(function (k) { return c.dev[k].type === 'timer'; });
      if (tms.length) {
        h += '<div class="sim-timers">' + tms.map(function (k) {
          var d = c.dev[k];
          return '<label>⏱️ <b>' + esc(k) + '</b> ' + (d.mode === 'off' ? 'OFF 딜레이' : 'ON 딜레이') + ' <input type="number" min="0.5" max="30" step="0.5" data-sec="' + esc(k) + '" value="' + S.sec[k] + '"> 초</label>';
        }).join('') + '</div>';
      }
      h += '<div class="sim-row"><button class="sim-btn" id="simReset">🔄 처음 상태로</button></div>';
      $('simCtl').innerHTML = h;
      $('simLock').onchange = function () {
        app.lock = this.checked;
        if (!app.lock) { Object.keys(app.held).forEach(function (k) { if (app.held[k]) release(app.c, app.S, k); }); app.held = {}; paintAll(); }
      };
      $('simReset').onclick = function () { resetState(); paintAll(); };
      [].forEach.call($('simCtl').querySelectorAll('[data-sec]'), function (inp) {
        inp.onchange = function () {
          var v = Math.max(0.5, Math.min(30, parseFloat(this.value) || 3));
          this.value = v; app.S.sec[this.getAttribute('data-sec')] = v; paintInd();
        };
      });
    }

    /* 누름 — 판넬 단추 · 회로도 기호 공통 */
    var ptr = {};                                          /* pointerId → 누른 기기 */
    function down(k, pid) {
      var d = devOf(app.c, k);
      if (d.type === 'push') {
        if (app.lock) { app.held[k] = !app.held[k]; app.held[k] ? press(app.c, app.S, k) : release(app.c, app.S, k); }
        else { ptr[pid] = k; press(app.c, app.S, k); }
      } else if (d.type === 'switch' || d.type === 'limit') toggle(app.c, app.S, k);
      else if (d.type === 'thr') setTrip(app.c, app.S, k, !app.S.trip[k]);
      changed();
    }
    function up(pid) {
      var k = ptr[pid]; if (k == null) return;
      delete ptr[pid];
      if (!app.lock && !Object.keys(ptr).some(function (p) { return ptr[p] === k; })) { release(app.c, app.S, k); changed(); }
    }
    function bindPress(box, attrs) {
      box.addEventListener('pointerdown', function (e) {
        var t = null; for (var i = 0; i < attrs.length && !t; i++) t = e.target.closest('[' + attrs[i] + ']');
        if (!t) return;
        e.preventDefault();
        var k = t.getAttribute(t.hasAttribute('data-dev') ? 'data-dev' : t.hasAttribute('data-push') ? 'data-push' : t.hasAttribute('data-tog') ? 'data-tog' : 'data-trip');
        down(k, e.pointerId);
      });
      box.addEventListener('keydown', function (e) {
        if (e.repeat || (e.key !== ' ' && e.key !== 'Enter')) return;
        var t = e.target.closest('[data-push],[data-tog],[data-trip]'); if (!t) return;
        e.preventDefault();
        down(t.getAttribute('data-push') || t.getAttribute('data-tog') || t.getAttribute('data-trip'), 'key');
      });
      box.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') up('key'); });
      box.addEventListener('contextmenu', function (e) { if (e.target.closest('[data-push],[data-dev]')) e.preventDefault(); });
    }
    bindPress($('simCtl'), ['data-push', 'data-tog', 'data-trip']);
    bindPress($('simDiag'), ['data-dev']);
    document.addEventListener('pointerup', function (e) { up(e.pointerId); });
    document.addEventListener('pointercancel', function (e) { up(e.pointerId); });
    window.addEventListener('blur', function () { Object.keys(ptr).forEach(up); });

    /* ── 그리기 ── */
    function hideLive() { return app.mode === 'fault' && app.fs && !app.fs.answered; }
    function paintDiag() {
      $('simDiag').innerHTML = drawSVG(app.c, app.S, { style: app.style, hideLive: hideLive(),
        guided: !!app.pred, trace: app.pred && app.pred.rows.length === 3, solved: app.pred && app.pred.path !== null,
        reveal: app.mode === 'fault' && app.fs && app.fs.answered });
      /* 폰 폭에서 글자가 너무 작아지지 않게 — 회로도는 520px 아래로 줄이지 않고 옆으로 밀어 본다 */
      var sv = $('simDiag').querySelector('svg'), vb = sv && sv.viewBox && sv.viewBox.baseVal;
      if (vb && vb.width) sv.style.minWidth = Math.min(vb.width, 520) + 'px';
    }
    function paintCtlState() {
      var S = app.S;
      [].forEach.call($('simCtl').querySelectorAll('[data-push]'), function (b) { b.classList.toggle('on', !!S.in[b.getAttribute('data-push')]); b.classList.toggle('held', !!app.held[b.getAttribute('data-push')]); });
      [].forEach.call($('simCtl').querySelectorAll('[data-tog]'), function (b) {
        var k = b.getAttribute('data-tog'), d = devOf(app.c, k);
        b.classList.toggle('on', !!S.in[k]);
        b.querySelector('i').textContent = S.in[k] ? (d.type === 'limit' ? '닿음 (ON)' : 'ON') : (d.type === 'limit' ? '떨어짐 (OFF)' : 'OFF');
      });
      [].forEach.call($('simCtl').querySelectorAll('[data-trip]'), function (b) {
        var k = b.getAttribute('data-trip');
        b.classList.toggle('on', !!S.trip[k]);
        b.textContent = S.trip[k] ? '↺ ' + k + ' 복귀(리셋)' : '⚡ ' + k + ' 과부하 트립';
      });
    }
    function paintInd() {
      var c = app.c, S = app.S, h = '<div class="sim-ph">💡 표시 · 동작</div><div class="sim-lamps">';
      Object.keys(c.dev).forEach(function (k) {
        var d = c.dev[k], on = !!S.load[k];
        if (d.type === 'lamp') h += '<div class="sim-lamp' + (on ? ' on' : '') + '" style="--lc:' + (SEQ.C.lamp[d.color || 'red'] || '#ef4444') + '"><i></i><b>' + esc(k) + '</b><small>' + esc(d.name || '') + '</small></div>';
        else if (d.type === 'bz' || d.type === 'heater' || d.type === 'fan' || d.type === 'sol') {
          var ic = { bz: '🔔', heater: '♨️', fan: '🌀', sol: '🧲' }[d.type];
          h += '<div class="sim-lamp sim-dev' + (on ? ' on' : '') + '"><i>' + ic + '</i><b>' + esc(k) + '</b><small>' + esc(d.name || '') + '</small></div>';
        }
      });
      h += '</div><div class="sim-coils">';
      Object.keys(c.dev).forEach(function (k) {
        var d = c.dev[k];
        if (!COIL[d.type]) return;
        var on = !!S.coil[k], extra = '';
        if (d.type === 'timer') {
          var lim = (S.sec[k] || 3) * 1000, e = Math.min(lim, S.el[k] || 0), cnt = d.mode === 'off' ? (!on && S.out[k]) : (on && !S.out[k]);
          var pct = cnt ? e / lim * 100 : (S.out[k] && d.mode !== 'off' ? 100 : 0);
          extra = '<span class="sim-bar"><span style="width:' + pct.toFixed(1) + '%"></span></span><small>' +
                  (cnt ? (e / 1000).toFixed(1) + ' / ' + S.sec[k] + '초' : (S.out[k] ? '시간 접점 동작' : '대기')) + '</small>';
        }
        h += '<div class="sim-coil' + (on ? ' on' : '') + '"><b>' + esc(k) + '</b><span>' + (on ? '여자' : '소자') + '</span>' + extra + '</div>';
      });
      h += '</div>';
      var ms = Object.keys(c.dev).filter(function (k) { return c.dev[k].type === 'motor'; });
      if (ms.length) {
        h += '<div class="sim-motors">' + ms.map(function (k) {
          var m = motor(c, S, k), d = c.dev[k];
          return '<div class="sim-motor' + (m.run ? ' run' : '') + (m.dir === 'rev' ? ' rev' : '') + (m.slow ? ' slow' : '') + (m.warn ? ' warn' : '') + '">' +
            '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#1f2937" stroke-width="2"/><g class="fan"><path d="M20 20 L20 5 A6 6 0 0 1 26 12 Z M20 20 L33 27 A6 6 0 0 1 24 31 Z M20 20 L7 27 A6 6 0 0 1 10 17 Z" fill="#475569"/></g><circle cx="20" cy="20" r="3" fill="#1f2937"/></svg>' +
            '<div><b>' + esc(k) + ' ' + esc(d.name || '') + '</b><small>' +
            (m.warn ? '⚠ ' + m.warn : m.run ? (d.fwd || d.rev ? (m.dir === 'rev' ? '역회전' : '정회전') : '회전') + (m.slow ? ' (Y 기동 — 천천히)' : (d.star ? ' (Δ 운전)' : '')) : '정지') +
            '</small></div></div>';
        }).join('') + '</div>';
      }
      $('simInd').innerHTML = h;
    }
    function paintWarn() {
      var S = app.S, w = '';
      if (S.mccb) w += '<div>⚠ <b>단락!</b> 부하를 거치지 않고 P → N 이 이어져 차단기(MCCB)가 떨어졌습니다. <button class="sim-btn" id="simMccb">차단기 복귀</button></div>';
      if (S.chatter) w += '<div>⚠ 회로가 계속 바뀌며 떨립니다(채터링) — 코일이 자기 접점으로 자신을 끊는 곳이 없는지 보세요.</div>';
      Object.keys(app.c.dev).forEach(function (k) { if (app.c.dev[k].type === 'motor') { var m = motor(app.c, S, k); if (m.warn) w += '<div>⚠ ' + esc(k) + ': ' + m.warn + '</div>'; } });
      $('simWarn').innerHTML = w;
      var mb = $('simMccb'); if (mb) mb.onclick = function () { app.S.mccb = false; settle(app.c, app.S); changed(); };
    }
    function paintAll() { paintDiag(); paintCtlState(); paintInd(); paintWarn(); paintChart(); }
    function changed() { sample(true); paintAll(); }

    /* ── 타임차트 ── */
    function chartKeys() { return (app.c.chart || defaultChart(app.c)).filter(function (k) { return app.c.dev[String(k).split(':')[0]]; }); }
    function sample(force) {
      var now = Date.now();
      if (!force && now - app.lastSample < SAMPLE_MS) return;
      app.lastSample = now;
      var ks = chartKeys(), v = ks.map(function (k) { return val(app.c, app.S, k) ? 1 : 0; });
      app.hist.push({ t: now, v: v });
      while (app.hist.length > 2 && app.hist[1].t < now - CHART_SEC * 1000 - 500) app.hist.shift();
    }
    function paintChart() {
      var ks = chartKeys(), now = Date.now(), W = 640, LW = 64, R = 24, H = ks.length * R + 24, x0 = now - CHART_SEC * 1000;
      var X = function (t) { return LW + Math.max(0, (t - x0)) / (CHART_SEC * 1000) * (W - LW - 8); };
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sim-chart" xmlns="http://www.w3.org/2000/svg">';
      for (var g = 0; g <= CHART_SEC; g += 2) {
        var gx = LW + g / CHART_SEC * (W - LW - 8);
        s += '<line x1="' + gx + '" y1="4" x2="' + gx + '" y2="' + (H - 18) + '" stroke="#e5e7eb"/>' +
             '<text x="' + gx + '" y="' + (H - 4) + '" font-size="11" fill="#6b7280" text-anchor="middle">' + (g === CHART_SEC ? '지금' : '-' + (CHART_SEC - g) + '초') + '</text>';
      }
      ks.forEach(function (k, i) {
        var y0 = 6 + i * R, hi = y0 + 3, lo = y0 + R - 7, d = devOf(app.c, String(k).split(':')[0]);
        var col = d.type === 'lamp' ? (d.color === 'yellow' ? '#ca8a04' : d.color === 'green' ? '#16a34a' : d.color === 'white' ? '#64748b' : '#dc2626')
                : INPUT[d.type] || d.type === 'thr' ? '#2563eb' : COIL[d.type] ? '#7c3aed' : '#0f766e';
        s += '<text x="4" y="' + (lo - 1) + '" font-size="13" font-weight="700" fill="' + col + '">' + esc(k) + '</text>';
        var p = '', prev = null;
        app.hist.forEach(function (h) {
          var x = X(h.t), yv = h.v[i] ? hi : lo;
          if (prev === null) p += 'M' + x.toFixed(1) + ' ' + yv;
          else if (yv !== prev) p += ' L' + x.toFixed(1) + ' ' + prev + ' L' + x.toFixed(1) + ' ' + yv;
          prev = yv;
        });
        if (prev !== null) {
          p += ' L' + X(now).toFixed(1) + ' ' + prev;
          s += '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linejoin="round"/>';
        }
        s += '<line x1="' + LW + '" y1="' + (lo + 4) + '" x2="' + (W - 8) + '" y2="' + (lo + 4) + '" stroke="#f1f5f9"/>';
      });
      s += '</svg>';
      $('simChart').innerHTML = s;
    }

    /* ── ② 미션 · ③ 고장 찾기 ── */
    function paintTask() {
      var box = $('simTask');
      if (app.pred) return paintPredict(box);
      if (app.mode === 'mission') return paintMission(box);
      if (app.mode === 'fault') return paintFault(box);
      box.innerHTML = '';
    }
    function recordHold() {
      app.pred.rows.push(['PB1', 'MC', 'RL'].map(function (k) { return !!val(app.c, app.S, k); }));
    }
    function paintPredict(box) {
      var p = app.pred, pressed = p.rows.length === 2, released = p.rows.length === 3;
      var h = '<div class="sim-task"><div class="sim-th" tabindex="-1">💡 ' +
        (p.path !== null ? '짝과 설명하기' : released ? '3 / 3 · 유지 경로 찾기' : pressed ? '2 / 3 · 버튼에서 손 떼기' : '1 / 3 · 운전 표시등 예상') + '</div>';
      h += '<p><a href="hold-sheet.html" target="_blank" rel="noopener">자기 유지 관찰 기록지 열기 · A4 한 쪽</a></p>';
      if (p.guess === null) {
        h += '<p class="sim-tq">컨베이어가 멈춰 있습니다. 가상 기동 버튼 PB1을 누르면 운전 표시등 RL이 켜집니다. 다른 버튼을 건드리지 않고 PB1에서 손을 떼면 RL은 어떻게 될까요?</p>' +
          '<div class="sim-row"><button class="sim-btn" data-guess="on">켜진 채로 있다</button><button class="sim-btn" data-guess="off">꺼진다</button></div>';
      } else {
        h += '<p>우리의 예상 · ' + (p.guess ? 'RL이 켜진 채로 있다' : 'RL이 꺼진다') + '</p>';
        var times = ['처음', '누른 동안', '뗀 직후'];
        h += '<table class="sim-record"><caption>가상 회로 관찰 기록</caption><thead><tr><th scope="col">순간</th><th scope="col">PB1</th><th scope="col">MC 코일</th><th scope="col">RL</th></tr></thead><tbody>' +
          p.rows.map(function (r, i) {
            return '<tr><th scope="row">' + times[i] + '</th><td>' + (r[0] ? '눌림' : '떼짐') + '</td><td>' +
              (r[1] ? '여자' : '소자') + '</td><td>' + (r[2] ? '켜짐' : '꺼짐') + '</td></tr>';
          }).join('') + '</tbody></table>';
        if (pressed) {
          h += '<p class="sim-tq">지금은 PB1을 누르고 있습니다. 손을 떼고 마지막 줄을 확인하세요.</p>' +
            '<button class="sim-btn sim-primary" id="simLetGo">PB1에서 손 떼기</button>';
        } else {
          h += '<p>' + (p.guess === p.rows[2][2] ? '예상이 관찰과 일치합니다.' : '예상과 관찰이 다릅니다.') + ' 뗀 직후의 PB1과 RL을 비교해 보세요.</p>';
          if (p.path === null) {
            h += '<p class="sim-tq">PB1이 열려도 MC 코일로 전류가 흐르게 하는 접점은 어디인가요? 아래 회로도의 표시나 버튼을 고르세요.</p>' +
              '<div class="sim-row"><button class="sim-btn" data-hold-path="k_start">A · 기동 버튼 접점</button>' +
              '<button class="sim-btn" data-hold-path="k_hold">B · 운전 회로의 MC-a</button>' +
              '<button class="sim-btn" data-hold-path="k_rl">C · 운전 표시등 줄의 MC-a</button></div>';
          } else {
            h += '<div class="sim-ex"><b>' + (p.path === 'k_hold' ? 'B를 찾았습니다.' : p.path === 'k_start' ? 'A는 손을 떼면 열립니다. B를 따라가 보세요.' : 'C는 표시등 줄에 있습니다. 코일이 있는 줄의 B를 살펴보세요.') +
              '</b> PB1과 나란히 연결된 B의 MC-a가 닫혀 MC 코일에 계속 전류가 흐릅니다. 그래서 C의 MC-a도 닫힌 채로 있어 RL이 켜져 있습니다.</div>' +
              '<div class="sim-row"><button class="sim-btn sim-primary" id="simPredictAgain">역할 바꿔 다시 하기</button><button class="sim-btn" id="simExplore">자유 조작으로</button></div>';
          }
        }
      }
      box.innerHTML = h + '</div>';
    }
    function updatePredict() {
      changed(); paintTask();
      $('simTask').querySelector('.sim-th').focus();
    }
    function chooseHoldPath(k) {
      if (!app.pred || app.pred.rows.length !== 3 || app.pred.path !== null || !HOLD_CONTACTS[k]) return;
      app.pred.path = k;
      updatePredict();
    }
    $('simTask').addEventListener('click', function (e) {
      var p = app.pred, b = e.target.closest('button');
      if (!p || !b) return;
      if (b.hasAttribute('data-guess') && p.guess === null) {
        p.guess = b.getAttribute('data-guess') === 'on';
        press(app.c, app.S, 'PB1'); recordHold(); updatePredict();
      } else if (b.id === 'simLetGo' && p.rows.length === 2) {
        release(app.c, app.S, 'PB1'); recordHold(); updatePredict();
      } else if (b.hasAttribute('data-hold-path')) chooseHoldPath(b.getAttribute('data-hold-path'));
      else if (b.id === 'simPredictAgain' || b.id === 'simExplore') {
        setMode(b.id === 'simExplore' ? 'free' : 'predict');
        var focus = $('simTask').querySelector('.sim-th') || $('simModes').querySelector('.on');
        if (focus) focus.focus();
      }
    });
    $('simDiag').addEventListener('click', function (e) {
      var target = e.target.closest('[data-hold-path]');
      if (target) chooseHoldPath(target.getAttribute('data-hold-path'));
    });
    function paintMission(box) {
      var c = app.c, M = c.missions, ms = app.ms;
      if (ms.done) return;
      var m = M[ms.i], r = ms.res[ms.i];
      var dots = M.map(function (x, i) { var rr = ms.res[i]; return '<span class="sim-dot' + (rr ? (rr.ok ? ' ok' : ' no') : (i === ms.i ? ' cur' : '')) + '">' + (i + 1) + '</span>'; }).join('');
      var h = '<div class="sim-task"><div class="sim-th">🎯 미션 ' + (ms.i + 1) + ' / ' + M.length + ' <span class="sim-dots">' + dots + '</span></div>' +
        '<div class="sim-tq">' + m.t + '</div>';
      if (!r) {
        h += '<div class="sim-row"><button class="sim-btn sim-primary" id="simCheck">✅ 확인 (한 번만 채점)</button>' +
             '<button class="sim-btn" id="simRestart">↺ 회로를 처음 상태로</button>' +
             (m.hint ? '<button class="sim-btn" id="simHint">💡 힌트</button>' : '') + '</div><div class="sim-hint" id="simHintBox"></div>';
      } else {
        h += '<div class="sim-judge ' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? '⭕ 성공!' : '❌ 아직 — ' + esc(r.why)) + '</div>' +
             (m.ex ? '<div class="sim-ex">📘 ' + m.ex + '</div>' : '') +
             '<div class="sim-row"><button class="sim-btn sim-primary" id="simNext">' + (ms.i + 1 < M.length ? '다음 미션 →' : '결과 보기 →') + '</button></div>';
      }
      box.innerHTML = h + '</div>';
      var b;
      if ((b = $('simCheck'))) b.onclick = function () { gradeMission(b); };
      if ((b = $('simRestart'))) b.onclick = function () { resetState(); paintAll(); };
      if ((b = $('simHint'))) b.onclick = function () { $('simHintBox').textContent = '💡 ' + m.hint; };
      if ((b = $('simNext'))) b.onclick = function () {
        if (ms.i + 1 < M.length) { ms.i++; resetState(); paintTask(); paintAll(); }
        else finish('mission');
      };
    }
    function nameOf(k) { var d = devOf(app.c, String(k).split(':')[0]); return k + (d.name ? '(' + d.name + ')' : ''); }
    function gradeMission(btn) {
      var c = app.c, S = app.S, m = c.missions[app.ms.i], why = [];
      Object.keys(m.want || {}).forEach(function (k) {
        var want = !!m.want[k], got = val(c, S, k);
        if (want !== got) why.push(nameOf(k) + ' 이(가) ' + (got ? '켜져' : '꺼져') + ' 있었습니다');
      });
      (m.was || []).forEach(function (k) { if (!S.was[k]) why.push('미션 동안 ' + nameOf(k) + ' 이(가) 한 번도 켜지지 않았습니다'); });
      (m.used || []).forEach(function (k) { if (!S.used[k]) why.push(nameOf(k) + ' 을(를) 쓰지 않았습니다'); });
      (m.unused || []).forEach(function (k) { if (S.used[k]) why.push(nameOf(k) + ' 은(는) 쓰면 안 됩니다'); });
      if (!m.hold && Object.keys(c.dev).some(function (k) { return c.dev[k].type === 'push' && S.in[k]; })) why.push('누름 버튼을 누른 채였습니다 — 손을 뗀 상태로 확인하세요');
      if (S.mccb) why.push('차단기가 떨어져 있었습니다');
      var ok = !why.length;
      app.ms.res[app.ms.i] = { ok: ok, why: why[0] || '', q: m.t };
      fx(ok ? 'ok' : 'no', btn);
      paintTask();
    }

    function paintFault(box) {
      var c = app.c, fs = app.fs;
      if (fs.done) return;
      var F = fs.order, f = fs.cur, r = fs.res[fs.i];
      if (!fs.choices) fs.choices = isFix() ? c.faults.slice() : shuffle(c.faults);
      var dots = F.map(function (x, i) { var rr = fs.res[i]; return '<span class="sim-dot' + (rr ? (rr.ok ? ' ok' : ' no') : (i === fs.i ? ' cur' : '')) + '">' + (i + 1) + '</span>'; }).join('');
      var h = '<div class="sim-task"><div class="sim-th">🛠️ 고장 찾기 ' + (fs.i + 1) + ' / ' + F.length + ' <span class="sim-dots">' + dots + '</span></div>' +
        '<div class="sim-tq">이 회로 어딘가 <b>한 곳</b>이 잘못 배선되어 있습니다. 조작반으로 회로를 움직여 보며 램프 · MC · 타임차트의 <b>증상</b>을 살핀 뒤, 원인을 고르세요. ' +
        '<span class="sim-dim">(전류 색은 답을 고른 뒤에 보입니다 · 고르기는 한 번만)</span></div><div class="sim-choices">';
      fs.choices.forEach(function (x, i) {
        var cls = '';
        if (r) cls = x === f ? ' right' : (r.pick === x ? ' wrong' : '');
        h += '<button class="sim-choice' + cls + '" data-ch="' + i + '"' + (r ? ' disabled' : '') + '>' + esc(x.say) + '</button>';
      });
      h += '</div>';
      if (r) {
        h += '<div class="sim-judge ' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? '⭕ 정답!' : '❌ 원인은 따로 있습니다') + '</div>' +
             '<div class="sim-ex">📘 <b>' + esc(f.say) + '</b> — ' + (f.ex || '') + ' 회로도에 고장 자리를 표시했습니다.</div>' +
             '<div class="sim-row"><button class="sim-btn sim-primary" id="simNext">' + (fs.i + 1 < F.length ? '다음 고장 →' : '결과 보기 →') + '</button></div>';
      } else h += '<div class="sim-row"><button class="sim-btn" id="simRestart">↺ 회로를 처음 상태로(고장은 그대로)</button></div>';
      box.innerHTML = h + '</div>';
      [].forEach.call(box.querySelectorAll('[data-ch]'), function (b) {
        b.onclick = function () {
          if (fs.res[fs.i]) return;
          var x = fs.choices[+b.getAttribute('data-ch')], ok = x === f;
          fs.res[fs.i] = { ok: ok, pick: x, q: f.say };
          fs.answered = true;
          fx(ok ? 'ok' : 'no', b);
          paintTask(); paintAll();
        };
      });
      var b2;
      if ((b2 = $('simRestart'))) b2.onclick = function () { resetState(); paintAll(); };
      if ((b2 = $('simNext'))) b2.onclick = function () {
        if (fs.i + 1 < F.length) { fs.i++; fs.cur = F[fs.i]; fs.answered = false; resetState(); paintTask(); paintAll(); }
        else finish('fault');
      };
    }

    function finish(kind) {
      var c = app.c, st = kind === 'mission' ? app.ms : app.fs;
      st.done = true;
      if (kind === 'fault') { app.fs.answered = true; }
      var total = st.res.length, correct = st.res.filter(function (r) { return r.ok; }).length;
      var score = total ? Math.round(correct / total * 100) : 0;
      var mode = (kind === 'mission' ? '회로 시뮬레이터 — ' : '고장 찾기 — ') + c.title;
      var wrong = st.res.filter(function (r) { return !r.ok; }).map(function (r) { return r.q; });
      var sec = Math.round((Date.now() - st.t0) / 1000);
      var box = $('simTask');
      box.innerHTML = '<div class="sim-task sim-result"><div class="sim-th">' + (kind === 'mission' ? '🎯 미션' : '🛠️ 고장 찾기') + ' 결과</div>' +
        '<div class="sim-score">' + score + '<small>점</small></div><div class="sim-dim">' + total + '개 중 ' + correct + '개 성공 · ' + esc(c.title) + '</div>' +
        (wrong.length ? '<ul class="sim-wrong">' + wrong.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="rankBox"></div><div class="sim-row"><span id="simSubmit"></span>' +
        '<button class="sim-btn" id="simAgain">↺ 다시 하기</button><button class="sim-btn" id="simFree">① 자유 조작으로</button></div></div>';
      $('simAgain').onclick = function () { setMode(kind); };
      $('simFree').onclick = function () { setMode('free'); };
      var last = { mode: mode, score: score, correct: correct, total: total, wrong: wrong, durationSec: sec };
      try {
        if (window.ResultCollector && ResultCollector.attach) {
          var bt = ResultCollector.attach($('simSubmit'), function () { return last; },
            { className: 'sim-btn sim-primary', mode: mode, extra: ['시퀀스 ' + mode + ' ' + score + '점'] });
          if (bt) bt.textContent = '📤 결과 제출';
        }
      } catch (e) { console.warn('collector', e); }
      try {
        if (window.Rank && Rank.award) { var res = Rank.award(score, { mode: mode }); box.querySelector('.rankBox').innerHTML = Rank.resultBox ? Rank.resultBox(res) : ''; }
      } catch (e) { console.warn('Rank', e); }
      if (score >= 60) fx('banner', { title: score >= 90 ? '훌륭합니다!' : '통과!', sub: esc(c.title) + ' ' + score + '점',
                                      stars: window.FX && FX.starsFor ? FX.starsFor(total - correct) : 0 });
      paintAll();
      try { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
    }

    /* ── 시계 — 타이머 · 타임차트. Date.now 차이로 재서 숨김 탭에서 느려져도 시간이 맞다 ── */
    var lastT = Date.now(), lastChart = 0;
    setInterval(function () {
      var now = Date.now(), dt = Math.min(now - lastT, 5000); lastT = now;
      if (!app.c) return;
      var ch = tick(app.c, app.S, dt);
      if (ch) { sample(true); paintDiag(); paintCtlState(); paintWarn(); }
      if (ch || counting(app.c, app.S)) paintInd();
      sample(false);
      if (!document.hidden && now - lastChart > 200) { lastChart = now; paintChart(); }
    }, 50);

    var want = +P.c, first = CS.filter(function (c) { return c.no === want; })[0] || CS[0];
    open(first, first.no === 2 && location.hash === '#predict' ? 'predict' : 'free');
  }

  return {
    boot: boot, drawSVG: drawSVG,
    engine: { prep: prep, state: state, settle: settle, tick: tick, val: val, motor: motor,
              press: press, release: release, toggle: toggle, trip: setTrip },
    version: 1
  };
})();
