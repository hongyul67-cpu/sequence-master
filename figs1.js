/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — 배우기 Ⅰ~Ⅵ 그림 모음  (상자 C, 12-08)
   공용 그리기 도우미 links/fig.js + 이 저장소의 sym.js(SEQ — KS 유접점 기호)를 쓴다. 둘 다 이 파일보다 먼저 붙는다.

   ▸ 이름 — 반드시 FIG1 (var). FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것(이름 겹침 사고).
     index.html 이 FIG1 + FIG2 를 합쳐 window.FIGS 로 만들고, fig.js 는 그것을 읽는다.
   ▸ 키는 l1_ 로 시작 (figs2.js 는 l2_) — 두 파일의 키가 겹치지 않게.

   ▸ 한 칸의 모양
     l1_selfhold: { cap:'자기 유지 회로 — …',   // 캡션 한 줄 필수
                    draw:function(){ return F.svg(480, 330, …); } },
     · 회로 기호는 SEQ.contact / SEQ.coil / SEQ.wire / SEQ.dot 으로(sym.js 머리 주석). 본보기: SEQ.sample().
     · 폭 480, 글자 16(보조 13 이상), 강조색 3개 이하. 전류가 흐르는 길은 live:true(빨강).
     · 정답이 되는 글자는 ans:true (슬라이드 · 문항에서 {labels:false} 로 가린다).
       SEQ 의 label 은 가려지지 않는다 — 문제에 쓸 그림이면 이름표를 FIG.t(…,{ans:true}) 로 따로 단다.
     · 교과서 · 졸업고사 그림을 잘라 붙이거나 그대로 따라 그리지 않는다.

   ▸ 이 파일 안의 작은 도우미(밖에서 쓰지 않음)
     chain(x, 위y, 아래y, [부품…], live) 세로 한 줄에 부품을 직렬로 — 부품 {k:'a'|'b'|'coil'|'lamp'|'bz'|'motor'|'thr'|'gap', …SEQ 옵션}
     selfHold(xL, 상태, {top,bot,gx})   자기 유지 회로(정지 우선) 한 벌 — 상태 {pb0,pb1,ry}
     chart(x,y,w,[{n,on:[[t0,t1]…]}],{t,lw,rh})  타임차트
     table(x,y,머리,줄,{cw,rh,hl,ans,size,fill})  진리표 · 비교표 (ans: 그 열을 정답 글자로 — labels:false 면 ?)
     ovl(x,y,'[A·B] = ~A+~B',{size,a})  논리식 — ~X 는 X 위에 막대, [ … ] 는 묶음 위에 막대
     gate(종류,cx,cy)                    논리 게이트 기호 (AND · OR · NOT · NAND · NOR · XOR)

   고친 이력
     v1 2026-12-08 (상자 C) 그림 46장 — Ⅰ 6 · Ⅱ 9 · Ⅲ 7 · Ⅳ 8 · Ⅴ 11 · Ⅵ 5
   ══════════════════════════════════════════════════════════════ */
var FIG1 = (function () {
  var F = window.FIG, S = window.SEQ;
  if (!F || !S) return {};
  var C = F.C, RED = S.C.live;

  /* ── 도우미 ─────────────────────────────── */
  function T(x, y, s, o) { return F.t(x, y, s, o); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function copy(p) { var o = {}; for (var k in p) o[k] = p[k]; return o; }

  /* 모선 두 줄(위 · 아래). o.t / o.b = 이름(기본 P · N), o.nolabel, o.live = 위 모선 빨강 */
  function bus(x1, x2, yT, yB, o) {
    o = o || {};
    var s = S.wire([[x1, yT], [x2, yT]], !!o.live) + S.wire([[x1, yB], [x2, yB]], false);
    if (!o.nolabel) s += T(x1 - 12, yT, o.t || 'P', { b: 1, a: 'm', size: 15 }) + T(x1 - 12, yB, o.b || 'N', { b: 1, a: 'm', size: 15 });
    return s;
  }
  /* 끊긴 선 표시 — 세로 h 칸을 차지 */
  function brk(x, y) {
    return S.wire([[x, y - 20], [x, y - 7]]) + S.wire([[x, y + 7], [x, y + 20]]) +
      T(x + 12, y, '✕ 끊김', { c: C.red, b: 1, size: 13 });
  }
  function part(x, y, p, live) {
    var o = copy(p);
    if (o.live == null) o.live = live;
    if (p.k === 'gap') return brk(x, y);
    if (p.k === 'a' || p.k === 'b') { o.type = p.k; return S.contact(x, y, o); }
    o.kind = p.k;
    if (o.lit == null) o.lit = o.live;
    if (o.on == null) o.on = o.live;
    return S.coil(x, y, o);
  }
  /* 세로 한 줄 직렬. 마지막 부품 아래 선(되돌아가는 길)은 검정 — sym.js 본보기와 같은 약속 */
  function chain(x, y1, y2, parts, live) {
    var n = parts.length, s = '', prev = y1;
    parts.forEach(function (p, i) {
      var cy = p.y != null ? p.y : y1 + (y2 - y1) * (i + 1) / (n + 1);
      var h = p.h || 40;
      s += S.wire([[x, prev], [x, cy - h / 2]], live);
      s += part(x, cy, p, live);
      prev = cy + h / 2;
    });
    return s + S.wire([[x, prev], [x, y2]], false);
  }
  /* 자기 유지 회로(정지 우선) — PB0(b) → [PB1 ∥ Ry-a] → Ry. st = {pb0, pb1, ry} */
  function selfHold(xL, st, o) {
    o = o || {};
    var top = o.top || 60, bot = o.bot || 280, xR = xL + (o.gx || 62);
    var flow = !st.pb0 && (st.pb1 || st.ry), ry = flow;
    var y0 = top + 40, yd = top + 74, yc = top + 102, yj = top + 132, yk = bot - 48;
    var s = '';
    s += S.wire([[xL, top], [xL, y0 - 20]], flow);
    s += S.contact(xL, y0, { type: 'b', op: 'push', on: !!st.pb0, live: flow, label: 'PB0' });
    s += S.wire([[xL, y0 + 20], [xL, yd]], flow) + S.dot(xL, yd, flow);
    s += S.wire([[xL, yd], [xL, yc - 20]], flow && st.pb1);
    s += S.contact(xL, yc, { type: 'a', op: 'push', on: !!st.pb1, live: flow && st.pb1, label: 'PB1' });
    s += S.wire([[xL, yc + 20], [xL, yj]], flow && st.pb1);
    s += S.wire([[xL, yd], [xR, yd], [xR, yc - 20]], flow && ry);
    s += S.contact(xR, yc, { type: 'a', on: ry, live: flow && ry, label: o.aLabel || 'Ry-a' });
    s += S.wire([[xR, yc + 20], [xR, yj], [xL, yj]], flow && ry) + S.dot(xL, yj, flow);
    s += S.wire([[xL, yj], [xL, yk - 20]], flow);
    s += S.coil(xL, yk, { label: o.coil || 'Ry', live: flow, on: ry });
    s += S.wire([[xL, yk + 20], [xL, bot]], false);
    return s;
  }
  /* 타임차트 — rows [{n:'PB1', on:[[1,3]], c}] · o {t:전체 칸, lw:이름 폭, rh:줄 높이} */
  function chart(x, y, w, rows, o) {
    o = o || {};
    var tot = o.t || 10, rh = o.rh || 44, lw = o.lw || 60, s = '';
    function X(t) { return x + lw + (w - lw) * t / tot; }
    rows.forEach(function (r, i) {
      var yb = y + i * rh + rh - 8, yt = yb - rh * 0.55;
      s += T(x + lw - 10, (yb + yt) / 2, r.n, { a: 'e', b: 1, size: o.size || 14 });
      s += F.line(X(0), yb, X(tot), yb, { c: C.grayM, w: 1 });
      var pts = [[X(0), yb]];
      r.on.forEach(function (g) { pts.push([X(g[0]), yb], [X(g[0]), yt], [X(g[1]), yt], [X(g[1]), yb]); });
      pts.push([X(tot), yb]);
      s += F.poly(pts, { c: r.c || C.blue, w: 2.6 });
    });
    (o.marks || []).forEach(function (t) {
      s += F.line(X(t), y + 2, X(t), y + rows.length * rh, { c: C.sub, w: 1, dash: '4 3' });
    });
    return s;
  }
  function chartX(x, w, t, o) { o = o || {}; var lw = o.lw || 60, tot = o.t || 10; return x + lw + (w - lw) * t / tot; }
  /* 표 */
  function table(x, y, head, rows, o) {
    o = o || {};
    var rh = o.rh || 26, size = o.size || 14, s = '';
    function cw(j) { return Array.isArray(o.cw) ? o.cw[j] : (o.cw || 50); }
    var cx = x;
    head.forEach(function (h, j) {
      var w = cw(j);
      s += F.box(cx, y, w, rh, { fill: o.hfill || C.blueL, c: C.grayM, w: 1, r: 0 });
      s += T(cx + w / 2, y + rh / 2, h, { a: 'm', b: 1, size: size, halo: false });
      cx += w;
    });
    rows.forEach(function (r, i) {
      cx = x;
      var yy = y + rh * (i + 1);
      r.forEach(function (v, j) {
        var w = cw(j), hl = o.hl === j;
        var fill = o.fill ? o.fill(i, j, v) : null;
        s += F.box(cx, yy, w, rh, { fill: fill || (hl ? C.yellowL : C.paper), c: C.grayM, w: 1, r: 0 });
        if (v !== '' && v != null) s += T(cx + w / 2, yy + rh / 2, String(v), { a: 'm', size: o.csize || size, halo: false, b: hl ? 1 : 0, ans: o.ans === j });
        cx += w;
      });
    });
    return s;
  }
  /* 논리식 — 고정폭 글꼴 + textLength 로 글자 자리를 맞춰 막대(부정)를 긋는다 */
  function ovl(x, y, spec, o) {
    o = o || {};
    var size = o.size || 20, cw = size * 0.6, out = '', bars = [], col = 0, start = 0, i;
    for (i = 0; i < spec.length; i++) {
      var ch = spec.charAt(i);
      if (ch === '~') { bars.push([col, col + 1]); continue; }
      if (ch === '[') { start = col; continue; }
      if (ch === ']') { bars.push([start, col]); continue; }
      out += ch; col++;
    }
    var x0 = o.a === 'm' ? x - col * cw / 2 : (o.a === 'e' ? x - col * cw : x), c = o.c || C.ink;
    var s = '<text x="' + x0 + '" y="' + y + '" font-family="Consolas,\'Courier New\',monospace" font-size="' + size +
      '" font-weight="700" fill="' + c + '" dominant-baseline="middle" textLength="' + (col * cw).toFixed(1) +
      '" lengthAdjust="spacingAndGlyphs" xml:space="preserve">' + esc(out) + '</text>';
    bars.forEach(function (b) {
      s += F.line(x0 + b[0] * cw + 1.5, y - size * 0.6, x0 + b[1] * cw - 1.5, y - size * 0.6, { c: c, w: 1.8 });
    });
    return s;
  }
  /* 논리 게이트 — 몸통 가운데 (cx,cy), 입력선은 cx-55 부터, 출력선은 cx+55 까지 */
  function gate(type, cx, cy) {
    var x = cx - 25, y = cy - 20, s = '', st = { c: C.ink, w: 2.2, fill: C.paper };
    var orish = type === 'OR' || type === 'NOR' || type === 'XOR';
    var bubble = type === 'NAND' || type === 'NOR' || type === 'NOT';
    var inX = orish ? x + 7 : x;
    if (type === 'NOT') {
      s += F.line(cx - 55, cy, x, cy) + F.poly([[x, y], [x + 40, cy], [x, y + 40]], { close: true, fill: C.paper });
      s += F.circle(x + 45, cy, 5, { fill: C.paper, w: 2 }) + F.line(x + 50, cy, cx + 55, cy);
      return s;
    }
    s += F.line(cx - 55, cy - 10, inX, cy - 10) + F.line(cx - 55, cy + 10, inX, cy + 10);
    if (orish) {
      s += F.path('M' + x + ',' + y + ' Q' + (x + 32) + ',' + y + ' ' + (x + 52) + ',' + cy + ' Q' + (x + 32) + ',' + (y + 40) + ' ' + x + ',' + (y + 40) +
        ' Q' + (x + 13) + ',' + cy + ' ' + x + ',' + y + ' Z', st);
      if (type === 'XOR') s += F.path('M' + (x - 8) + ',' + y + ' Q' + (x + 5) + ',' + cy + ' ' + (x - 8) + ',' + (y + 40), { c: C.ink, w: 2.2 });
    } else {
      s += F.path('M' + x + ',' + y + ' L' + (x + 28) + ',' + y + ' A20,20 0 0 1 ' + (x + 28) + ',' + (y + 40) + ' L' + x + ',' + (y + 40) + ' Z', st);
    }
    var ox = orish ? x + 52 : x + 48;
    if (bubble) { s += F.circle(ox + 5, cy, 5, { fill: C.paper, w: 2 }); ox += 10; }
    return s + F.line(ox, cy, cx + 55, cy);
  }
  /* 패널 제목 · 구분선 */
  function title(x, y, s, o) { o = o || {}; return T(x, y, s, { a: o.a || 'm', b: 1, size: o.size || 15, c: o.c }); }
  function vsep(x, y1, y2) { return F.line(x, y1, x, y2, { c: C.grayM, w: 1.2, dash: '5 4' }); }

  /* ══════════════ Ⅰ. 시퀀스 제어란 ══════════════ */
  var D = {};

  D.l1_seq_steps = { cap:'시퀀스 제어 — 앞 단계의 조건이 맞아야 다음 단계로 넘어간다', draw:function(){
    var s = '', xs = [14, 130, 246, 362], L = ['기동 버튼\n누름', '컨베이어\n돈다', '센서가\n물건 감지', '멈추고\n램프 켜짐'];
    xs.forEach(function (x, i) {
      s += F.box(x, 50, 104, 76, { fill: i === 3 ? C.greenL : C.blueL, c: C.blue, w: 1.6, label: L[i], size: 15 });
      s += F.num(x + 14, 50, i + 1);
      if (i < 3) s += F.arrow(x + 106, 88, x + 114, 88, { c: C.blue, head: 10 });
    });
    s += F.arrow(30, 150, 450, 150, { c: C.sub, w: 1.4, head: 9 });
    s += T(240, 170, '시간 순서 →', { a: 'm', size: 13, c: C.sub });
    s += T(240, 196, '앞 단계가 끝나야(조건이 맞아야) 다음 단계로 넘어간다', { a: 'm', b: 1, size: 15 });
    return F.svg(480, 220, s);
  }};

  D.l1_seq_fb = { cap:'시퀀스 제어는 결과를 되돌려 보지 않고(개회로), 피드백 제어는 결과를 되먹여 목표와 비교한다(폐회로)', draw:function(){
    var s = '', B = function (x, y, w, l) { return F.box(x, y, w, 44, { fill: C.blueL, c: C.blue, w: 1.4, label: l, size: 14 }); };
    s += T(16, 26, '시퀀스 제어 — 열린 회로(개회로)', { b: 1, size: 15 });
    s += B(16, 46, 80, '명령') + B(118, 46, 80, '제어부') + B(220, 46, 80, '조작부') + B(322, 46, 86, '제어 대상');
    s += F.arrow(96, 68, 116, 68, { head: 9 }) + F.arrow(198, 68, 218, 68, { head: 9 }) + F.arrow(300, 68, 320, 68, { head: 9 });
    s += F.arrow(408, 68, 462, 68, { head: 9 }) + T(436, 54, '결과', { a: 'm', size: 13 });
    s += T(16, 112, '정해진 순서대로만 — 결과를 확인해 고치지 않는다', { size: 13, c: C.sub });
    s += T(16, 150, '피드백 제어 — 닫힌 회로(폐회로)', { b: 1, size: 15 });
    s += T(24, 194, '목표값', { a: 'm', size: 12 }) + F.arrow(44, 194, 54, 194, { head: 8 });
    s += F.circle(70, 194, 15, { fill: C.paper, w: 2, label: '비교', size: 11 });
    s += F.arrow(85, 194, 98, 194, { head: 8 });
    s += B(100, 172, 76, '조절부') + B(190, 172, 76, '조작부') + B(280, 172, 86, '제어 대상');
    s += F.arrow(176, 194, 188, 194, { head: 8 }) + F.arrow(266, 194, 278, 194, { head: 8 });
    s += F.arrow(366, 194, 462, 194, { head: 9 }) + T(436, 180, '결과', { a: 'm', size: 13 });
    s += F.box(232, 260, 96, 40, { fill: C.redL, c: C.red, w: 1.4, label: '검출부', size: 14 });
    s += F.route([[420, 194], [420, 280], [330, 280]], { c: C.red, head: 9 });
    s += F.route([[232, 280], [70, 280], [70, 211]], { c: C.red, head: 9 });
    s += T(150, 266, '되먹임(피드백)', { a: 'm', size: 13, c: C.red, b: 1 });
    return F.svg(480, 316, s);
  }};

  D.l1_ctrl_kinds = { cap:'제어의 종류 — 목표값 · 제어량 · 제어 동작으로 나눈다(필기 단골)', draw:function(){
    var s = '', cols = [
      { h:'목표값에 따라', f:C.purpleL, items:[['정치 제어','목표값이 늘 일정\n(예: 항온조 60 ℃)'], ['추치 제어','목표값이 변한다\n추종 · 프로그램 · 비율'], ['시퀀스 제어는?','되먹임 없이 순서대로\n→ 개회로 제어']] },
      { h:'제어량에 따라', f:C.blueL, items:[['프로세스 제어','온도 · 유량 · 압력 · 액면'], ['서보 기구','위치 · 방향 · 자세를\n목표대로 따라간다'], ['자동 조정','전압 · 주파수 · 회전 속도']] },
      { h:'제어 동작(PID)', f:C.orangeL, items:[['P 비례','편차에 비례해 조작\n잔류 편차가 남는다'], ['I 적분','잔류 편차를 없앤다'], ['D 미분','오차가 커지기 전에\n미리 막는다']] }
    ];
    cols.forEach(function (c, i) {
      var x = 8 + i * 156;
      s += F.box(x, 12, 152, 36, { fill: c.f, c: C.grayM, w: 1, label: c.h, size: 15 });
      c.items.forEach(function (it, k) {
        var y = 56 + k * 88;
        s += F.box(x, y, 152, 82, { fill: C.paper, c: C.grayM, w: 1 });
        s += T(x + 76, y + 20, it[0], { a: 'm', b: 1, size: 15 });
        s += T(x + 76, y + 54, it[1], { a: 'm', size: 12.5, c: C.ink });
      });
    });
    return F.svg(480, 326, s);
  }};

  D.l1_blocks = { cap:'시퀀스 제어계의 구성 — 입력부 → 제어부 → 조작부 → 제어 대상, 검출부가 다시 제어부로 알린다', draw:function(){
    var s = '', B = function (x, y, w, h, l, f, c) { return F.box(x, y, w, h, { fill: f, c: c, w: 1.6, label: l, size: 14 }); };
    s += B(10, 92, 100, 56, '입력부\nPB · SS', C.blueL, C.blue);
    s += B(130, 92, 100, 56, '제어부\nRy · T', C.purpleL, C.purple);
    s += B(250, 92, 100, 56, '조작부\nMC · SOL', C.orangeL, C.orange);
    s += F.box(366, 92, 108, 56, { fill: C.grayL, c: C.ink, w: 1.6, label: '제어 대상\n전동기 · 실린더', size: 13 });
    s += F.arrow(110, 120, 128, 120, { head: 9 }) + F.arrow(230, 120, 248, 120, { head: 9 }) + F.arrow(350, 120, 364, 120, { head: 9 });
    s += B(130, 12, 100, 44, '표시부  PL · BZ', C.yellowL, C.ink) + F.arrow(180, 92, 180, 58, { head: 9 });
    s += B(250, 200, 100, 50, '검출부\nLS · PX', C.greenL, C.green);
    s += F.route([[420, 148], [420, 225], [352, 225]], { c: C.green, head: 9 });
    s += F.route([[250, 225], [180, 225], [180, 150]], { c: C.green, head: 9 });
    s += T(16, 196, '사람이\n명령한다', { size: 13, c: C.sub });
    s += T(16, 270, '※ 조작부를 「구동부」라고도 한다 · 화살표 = 신호가 가는 방향', { size: 12.5, c: C.sub });
    return F.svg(480, 288, s);
  }};

  D.l1_conv_flow = { cap:'컨베이어 하나로 신호 따라가기 — 기동 신호 → 모터 운전 → 도착 검출 → 정지 · 도착 표시', draw:function(){
    var s = '';
    s += T(140, 22, '① 기동 신호  ② 모터 운전  ③ 도착 검출  ④ 정지 · 표시', { size: 13, c: C.sub });
    s += F.box(14, 40, 106, 100, { fill: C.purpleL, c: C.purple, w: 1.6, label: '제어반\nRy · MC', size: 15 });
    s += F.circle(42, 186, 15, { fill: C.green, c: C.ink, w: 1.6 }) + T(42, 214, 'PB1', { a: 'm', b: 1, size: 13 });
    s += F.arrow(42, 170, 42, 142, { c: C.blue, head: 9 }) + F.num(64, 158, 1, { r: 10, size: 12 });
    s += F.box(150, 202, 280, 22, { fill: C.grayM, c: C.ink, w: 1.6, r: 11 });
    s += F.circle(162, 213, 9, { fill: C.paper, w: 1.6 }) + F.circle(418, 213, 9, { fill: C.paper, w: 1.6 });
    s += F.box(302, 172, 42, 30, { fill: C.orangeL, c: C.orange, w: 1.6, label: '물건', size: 12 });
    s += F.circle(120, 250, 17, { fill: C.paper, w: 2, label: 'M', size: 15 });
    s += F.line(136, 244, 156, 220, { c: C.sub, w: 1.4, dash: '4 3' });
    s += F.arrow(100, 142, 116, 230, { c: C.blue, head: 9 }) + F.num(90, 190, 2, { r: 10, size: 12 });
    s += F.box(380, 152, 26, 18, { fill: C.paper, w: 1.6, label: 'LS', size: 11 }) + F.line(393, 170, 386, 188, { w: 2 });
    s += F.route([[393, 152], [393, 104], [122, 104]], { c: C.green, head: 9 }) + F.num(410, 126, 3, { r: 10, size: 12 });
    s += F.route([[120, 62], [424, 62]], { c: C.orange, head: 9 });
    s += F.circle(442, 62, 14, { fill: '#facc15', c: C.ink, w: 1.6 }) + T(442, 90, '도착 YL', { a: 'm', size: 12, b: 1 }) + F.num(260, 48, 4, { r: 10, size: 12 });
    return F.svg(480, 280, s);
  }};

  D.l1_panel = { cap:'릴레이 제어반의 생김새 — 안에는 차단기 · 릴레이 · MC · THR · 단자대, 문에는 버튼과 표시등', draw:function(){
    var s = '';
    s += F.box(20, 16, 310, 296, { fill: C.grayL, c: C.ink, w: 2, r: 6 }) + T(30, 34, '제어반 안', { b: 1, size: 14 });
    s += F.box(40, 50, 76, 46, { fill: C.paper, c: C.ink, w: 1.6, label: 'MCCB', size: 13 }) + T(78, 108, '차단기', { a: 'm', size: 12, c: C.sub });
    s += F.line(36, 152, 314, 152, { c: C.sub, w: 3 });
    ['Ry1', 'Ry2', 'T'].forEach(function (l, i) { s += F.box(40 + i * 50, 124, 40, 58, { fill: C.paper, w: 1.6, label: l, size: 13 }); });
    s += T(115, 196, '릴레이 · 타이머', { a: 'm', size: 12, c: C.sub });
    s += F.box(210, 118, 62, 60, { fill: C.paper, w: 1.6, label: 'MC', size: 14 });
    s += F.box(210, 180, 62, 28, { fill: C.paper, w: 1.6, label: 'THR', size: 12 });
    s += T(241, 222, '전자 접촉기', { a: 'm', size: 11.5, c: C.sub });
    s += F.box(40, 248, 270, 30, { fill: C.paper, w: 1.6, r: 2 });
    for (var i = 0; i < 17; i++) s += F.line(52 + i * 15.5, 252, 52 + i * 15.5, 274, { c: C.sub, w: 1 });
    s += T(175, 294, '단자대 — 밖으로 나가는 선은 여기서 잇는다', { a: 'm', size: 12, c: C.sub });
    s += F.box(348, 16, 116, 296, { fill: C.grayL, c: C.ink, w: 2, r: 6 }) + T(406, 34, '문(조작 패널)', { a: 'm', b: 1, size: 13 });
    s += F.circle(380, 92, 15, { fill: '#ef4444', w: 1.6 }) + F.circle(432, 92, 15, { fill: '#22c55e', w: 1.6 });
    s += T(380, 120, 'RL 운전', { a: 'm', size: 12, b: 1 }) + T(432, 120, 'GL 정지', { a: 'm', size: 12, b: 1 });
    s += F.circle(380, 180, 17, { fill: '#16a34a', c: C.ink, w: 2 }) + F.circle(432, 180, 17, { fill: '#dc2626', c: C.ink, w: 2 });
    s += T(380, 212, 'PB1 기동', { a: 'm', size: 12, b: 1 }) + T(432, 212, 'PB0 정지', { a: 'm', size: 12, b: 1 });
    s += T(406, 256, '표시등 · 버튼은\n밖에서 보고 누른다', { a: 'm', size: 11.5, c: C.sub });
    return F.svg(480, 322, s);
  }};

  /* ══════════════ Ⅱ. 접점 ══════════════ */
  function miniLoop(x0, closed, t) {
    var s = '', live = closed;
    s += S.wire([[x0 + 30, 126], [x0 + 30, 70], [x0 + 95, 70]], live);
    s += S.contact(x0 + 115, 70, { type: 'a', on: closed, live: live, dir: 'h' });
    s += S.wire([[x0 + 135, 70], [x0 + 200, 70], [x0 + 200, 110]], live);
    s += S.coil(x0 + 200, 130, { kind: 'lamp', lit: closed, live: live, color: 'yellow' });
    s += S.wire([[x0 + 200, 150], [x0 + 200, 180], [x0 + 30, 180], [x0 + 30, 138]], false);
    s += F.line(x0 + 16, 126, x0 + 44, 126, { w: 2.2 }) + F.line(x0 + 23, 138, x0 + 37, 138, { w: 4 });
    s += T(x0 + 52, 120, '+', { size: 13 }) + T(x0 + 52, 144, '−', { size: 13 });
    s += T(x0 + 115, 40, closed ? '붙음' : '떨어짐', { a: 'm', b: 1, size: 14, c: closed ? RED : C.ink });
    s += T(x0 + 115, 210, t, { a: 'm', b: 1, size: 14 });
    return s;
  }
  D.l1_contact_what = { cap:'접점 — 전기가 지나는 길을 붙였다(닫힘 · 폐로) 뗐다(열림 · 개로) 한다', draw:function(){
    return F.svg(480, 230, miniLoop(10, true, '닫힘(폐로) — 전류가 흐른다') + miniLoop(250, false, '열림(개로) — 전류가 끊긴다') + vsep(240, 20, 220));
  }};

  D.l1_solid_vs_relay = { cap:'유접점(릴레이)과 무접점(반도체) — 쇠 접점이 움직이느냐, 반도체가 길을 여느냐', draw:function(){
    return F.svg(480, 286, table(8, 12, ['', '유접점 (릴레이)', '무접점 (반도체)'], [
      ['움직이는 것', '쇠 접점이 붙고 떨어짐', '없음 (반도체 속 전자)'],
      ['예', '릴레이 · MC · 타이머', '다이오드 · 트랜지스터'],
      ['속도', '느림 (ms)', '빠름 (μs)'],
      ['수명', '닳는다 (접점 마모)', '반영구'],
      ['소리 · 불꽃', '딸깍 · 불꽃이 튄다', '없음'],
      ['노이즈 · 온도', '강하다', '약하다 — 대책 필요'],
      ['좋은 점', '큰 전류 · 눈으로 확인', '작고 빠르다']
    ], { cw: [100, 182, 182], rh: 32, size: 13.5, fill: function (i, j) { return j === 0 ? C.grayL : null; } }));
  }};

  function abPanel(x0, type, on, t1, t2) {
    var live = type === 'a' ? on : !on, x = x0 + 120;
    return bus(x0 + 56, x0 + 190, 64, 220) +
      chain(x, 64, 220, [{ k: type, op: 'push', on: on, label: 'PB' }, { k: 'lamp', color: 'yellow', label: 'L' }], live) +
      title(x, 30, t1, { size: 14 }) + T(x, 244, t2, { a: 'm', b: 1, size: 14, c: live ? RED : C.ink });
  }
  D.l1_a = { cap:'a접점 — 평소에는 열려 있다가, 누르면(동작하면) 닫힌다', draw:function(){
    return F.svg(480, 262, abPanel(0, 'a', false, '평소 (손 안 댐)', '열림 → 램프 꺼짐') + abPanel(240, 'a', true, '눌렀을 때', '닫힘 → 램프 켜짐') +
      F.arrow(212, 140, 268, 140, { c: C.orange, head: 10 }) + T(240, 124, '누름', { a: 'm', size: 13, c: C.orange, b: 1 }));
  }};
  D.l1_b = { cap:'b접점 — 평소에는 닫혀 있다가, 누르면(동작하면) 열린다', draw:function(){
    return F.svg(480, 262, abPanel(0, 'b', false, '평소 (손 안 댐)', '닫힘 → 램프 켜짐') + abPanel(240, 'b', true, '눌렀을 때', '열림 → 램프 꺼짐') +
      F.arrow(212, 140, 268, 140, { c: C.orange, head: 10 }) + T(240, 124, '누름', { a: 'm', size: 13, c: C.orange, b: 1 }));
  }};

  function cPanel(x0, on, t1) {
    var s = '', cx = x0 + 120, piv = 96, bx = x0 + 95, ax = x0 + 145, fy = 128;
    s += bus(x0 + 40, x0 + 210, 50, 244, { live: true });
    s += S.wire([[cx, 50], [cx, piv]], true) + '<circle cx="' + cx + '" cy="' + piv + '" r="3.5" fill="' + RED + '"/>';
    s += F.line(cx, piv, on ? ax - 1 : bx + 1, fy - 3, { c: RED, w: 3 });
    s += F.line(bx - 8, fy, bx + 8, fy, { w: 2.6 }) + F.line(ax - 8, fy, ax + 8, fy, { w: 2.6 });
    s += S.wire([[bx, fy], [bx, 146], [x0 + 70, 146], [x0 + 70, 170]], !on);
    s += S.coil(x0 + 70, 190, { kind: 'lamp', label: 'GL', color: 'green', lit: !on, live: !on });
    s += S.wire([[x0 + 70, 210], [x0 + 70, 244]], false);
    s += S.wire([[ax, fy], [ax, 146], [x0 + 170, 146], [x0 + 170, 170]], on);
    s += S.coil(x0 + 170, 190, { kind: 'lamp', label: 'RL', color: 'red', lit: on, live: on });
    s += S.wire([[x0 + 170, 210], [x0 + 170, 244]], false);
    s += T(cx + 8, 74, 'COM(공통)', { size: 12.5 }) + T(bx - 12, fy - 12, 'b', { a: 'm', b: 1, size: 14 }) + T(ax + 12, fy - 12, 'a', { a: 'm', b: 1, size: 14 });
    s += title(cx, 22, t1, { size: 14 });
    return s;
  }
  D.l1_c = { cap:'c접점(전환 접점) — 공통 단자 하나가 평소엔 b 쪽, 동작하면 a 쪽으로 옮겨 붙는다', draw:function(){
    return F.svg(480, 262, cPanel(0, false, '평소 — b 쪽에 붙음') + cPanel(240, true, '동작 — a 쪽으로 옮김') + vsep(240, 30, 250));
  }};

  D.l1_two_styles = { cap:'같은 접점, 두 가지 그림 — KS 사선 표기(이 도구)와 원형 단자 표기(학교 졸업고사 도면)', draw:function(){
    var s = '';
    s += title(250, 30, 'a접점 (평소 열림)', { size: 14 }) + title(390, 30, 'b접점 (평소 닫힘)', { size: 14 });
    s += T(16, 100, 'KS 사선 표기\n(이 도구)', { b: 1, size: 14 }) + T(16, 192, '원형 단자 표기\n(졸업고사 도면)', { b: 1, size: 14 });
    [[250, 100, 'a', 'ks'], [390, 100, 'b', 'ks'], [250, 192, 'a', 'ring'], [390, 192, 'b', 'ring']].forEach(function (q) {
      s += S.wire([[q[0], q[1] - 36], [q[0], q[1] - 20]]) + S.contact(q[0], q[1], { type: q[2], style: q[3] }) + S.wire([[q[0], q[1] + 20], [q[0], q[1] + 36]]);
    });
    s += F.line(14, 146, 466, 146, { c: C.grayM, w: 1 });
    s += T(240, 248, '둘 다 「평소 상태」로 그린다 — 한 도면 안에서는 한 가지만 쓴다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 266, s);
  }};

  D.l1_tr_switch = { cap:'무접점 스위칭 — 트랜지스터는 베이스의 작은 신호로 큰 쪽 길을 여닫고, 다이오드는 한쪽으로만 흘린다', draw:function(){
    var s = '';
    s += S.wire([[200, 40], [300, 40]], true) + T(306, 40, '+24 V', { b: 1, size: 14 });
    s += S.wire([[200, 250], [300, 250]], false) + T(306, 250, '0 V', { b: 1, size: 14 });
    s += S.wire([[272, 40], [272, 62]], true) + S.coil(272, 82, { kind: 'lamp', label: 'L', lit: true, live: true, color: 'yellow' });
    s += S.wire([[272, 102], [272, 118], [250, 130]], true);
    s += F.circle(258, 142, 28, { fill: 'none', w: 1.8 });
    s += F.line(248, 124, 248, 160, { w: 3.4 });
    s += F.line(250, 152, 266, 161, { c: RED, w: 3 }) + F.arrow(256, 155, 272, 164, { c: RED, head: 9, w: 3 });
    s += S.wire([[272, 164], [272, 250]], false);
    s += F.box(16, 120, 112, 44, { fill: C.blueL, c: C.blue, w: 1.4, label: '입력 신호\n(센서 · 스위치)', size: 12.5 });
    s += S.wire([[128, 142], [150, 142]]) + F.poly([[150, 142], [156, 134], [166, 150], [176, 134], [186, 150], [196, 134], [204, 142]], { w: 2.2 }) + S.wire([[204, 142], [248, 142]]);
    s += T(178, 120, '저항', { a: 'm', size: 12, c: C.sub });
    s += T(238, 128, 'B', { a: 'e', size: 12, b: 1 }) + T(282, 114, 'C', { size: 12, b: 1 }) + T(282, 170, 'E', { size: 12, b: 1 });
    s += T(246, 192, '트랜지스터', { a: 'e', size: 12.5, b: 1 });
    s += T(330, 104, '베이스에 작은 신호가', { size: 13 }) + T(330, 126, '들어오면 C–E 사이가', { size: 13 }) + T(330, 148, '스위치처럼 닫힌다', { size: 13, b: 1 });
    s += T(330, 182, '움직이는 쇠붙이가', { size: 13, c: C.purple }) + T(330, 202, '없다 → 무접점', { size: 13, c: C.purple, b: 1 });
    s += F.line(20, 226, 50, 226) + F.poly([[50, 214], [50, 238], [72, 226]], { close: true, fill: C.ink }) + F.line(72, 214, 72, 238, { w: 2.6 }) + F.line(72, 226, 100, 226);
    s += T(108, 226, '다이오드 — 한쪽으로만', { size: 13, b: 1 });
    return F.svg(480, 266, s);
  }};

  D.l1_return = { cap:'복귀 방식 — 복귀형(PB)은 손을 떼면 돌아오고, 유지형(SS)은 반대로 조작할 때까지 그대로 있다', draw:function(){
    var s = '';
    s += S.wire([[70, 50], [70, 66]]) + S.contact(70, 86, { type: 'a', op: 'push', label: 'PB' }) + S.wire([[70, 106], [70, 122]]);
    s += T(120, 76, '복귀형', { b: 1, size: 15 }) + T(120, 100, '손 떼면 돌아온다', { size: 13 });
    s += S.wire([[310, 50], [310, 66]]) + S.contact(310, 86, { type: 'a', label: 'SS' }) + S.wire([[310, 106], [310, 122]]);
    s += F.line(297, 88, 284, 88, { dash: '3 3', w: 1.6 }) + F.poly([[284, 80], [274, 80], [274, 96]], { w: 2.2 });
    s += T(360, 76, '유지형', { b: 1, size: 15 }) + T(360, 100, '반대로 돌릴 때까지', { size: 13 });
    s += chart(10, 140, 220, [{ n: '손', on: [[1, 3], [5, 6]], c: C.orange }, { n: '접점', on: [[1, 3], [5, 6]] }], { t: 8, lw: 48 });
    s += chart(250, 140, 220, [{ n: '조작', on: [[1, 1.6], [6, 6.6]], c: C.orange }, { n: '접점', on: [[1, 6]] }], { t: 8, lw: 48 });
    s += T(chartX(250, 220, 1.3, { lw: 48, t: 8 }), 146, '켬', { a: 'm', size: 12, c: C.orange, b: 1 });
    s += T(chartX(250, 220, 6.3, { lw: 48, t: 8 }), 146, '끔', { a: 'm', size: 12, c: C.orange, b: 1 });
    s += vsep(240, 40, 236);
    s += T(240, 258, '조작 방식: 수동(사람이 조작) — PB · SS   /   자동(기계 · 물체가 조작) — LS · PX', { a: 'm', size: 12.5, c: C.sub });
    return F.svg(480, 276, s);
  }};

  function fsPanel(x0, type, coil, t1, t2, good) {
    var x = x0 + 120;
    return bus(x0 + 56, x0 + 190, 60, 236) +
      chain(x, 60, 236, [{ k: type, op: 'push', label: 'PB0' }, { k: 'gap' }, { k: 'coil', label: coil }], false) +
      title(x, 28, t1, { size: 14, c: good ? C.green : C.red }) + T(x, 262, t2, { a: 'm', size: 13, b: 1 });
  }
  D.l1_failsafe = { cap:'정지 버튼은 b접점 — 선이 끊겨도 설비가 저절로 멈추는 쪽(페일세이프)으로 만든다', draw:function(){
    return F.svg(480, 290, fsPanel(0, 'a', '정지', '✗ a접점으로 정지하면', '끊기면 눌러도\n정지 신호가 못 간다') +
      fsPanel(240, 'b', 'MC', '✓ b접점으로 정지하면', '끊기면 그 자리에서\n저절로 멈춘다 — 안전', true) + vsep(240, 20, 280));
  }};

  /* ══════════════ Ⅲ. 제어용 기기와 기호 ══════════════ */
  D.l1_dev_groups = { cap:'제어용 기기는 세 갈래 — 입력 기기가 알리고, 제어 기기가 판단 · 기억하고, 출력 기기가 일을 한다', draw:function(){
    var s = '', G = [
      ['입력 기기', C.blueL, ['PB  누름 버튼', 'SS  셀렉터 스위치', 'LS  리밋 스위치', 'PX  근접 스위치', 'PHS  광전 스위치', 'FLS  플로트리스']],
      ['제어 기기', C.purpleL, ['Ry  릴레이', 'T  타이머', 'MC  전자 접촉기', 'THR  열동 계전기', 'MCCB  차단기', 'F  퓨즈']],
      ['출력 기기', C.orangeL, ['PL  표시등', 'BZ  부저', 'M  전동기', 'SOL  솔레노이드', 'H  히터']]
    ];
    G.forEach(function (g, i) {
      var x = 10 + i * 160;
      s += F.box(x, 14, 140, 40, { fill: g[1], c: C.grayM, w: 1, label: g[0], size: 15 });
      s += F.box(x, 60, 140, 156, { fill: C.paper, c: C.grayM, w: 1 });
      g[2].forEach(function (t, k) { s += T(x + 12, 82 + k * 24, t, { size: 13.5, b: 0 }); });
      if (i < 2) s += F.arrow(x + 142, 138, x + 158, 138, { head: 9, c: C.sub });
    });
    s += T(80, 238, '알려 준다', { a: 'm', b: 1, size: 14, c: C.blue }) + T(240, 238, '판단 · 기억한다', { a: 'm', b: 1, size: 14, c: C.purple }) +
      T(400, 238, '일을 한다', { a: 'm', b: 1, size: 14, c: C.orange });
    return F.svg(480, 256, s);
  }};

  function inSym(x, y, kind, lab, n1, n2) {
    var s = S.wire([[x, y - 34], [x, y - 20]]) + S.wire([[x, y + 20], [x, y + 34]]);
    var op = kind === 'PB' ? 'push' : kind === 'LS' ? 'limit' : null;
    s += S.contact(x, y, { type: 'a', op: op, label: lab });
    var bx = x - 13, by = y + 2;
    if (!op) s += F.line(bx, by, bx - 13, by, { dash: '3 3', w: 1.6 });
    if (kind === 'SS') s += F.poly([[bx - 13, by - 8], [bx - 23, by - 8], [bx - 23, by + 8]], { w: 2.2 });
    if (kind === 'PX' || kind === 'PHS') s += F.poly([[bx - 24, by - 10], [bx - 14, by], [bx - 24, by + 10], [bx - 34, by]], { close: true, fill: C.paper, w: 1.8 });
    if (kind === 'PHS') s += F.arrow(bx - 52, by - 16, bx - 36, by - 6, { head: 7, w: 1.4, c: C.orange }) + F.arrow(bx - 52, by + 2, bx - 37, by + 2, { head: 7, w: 1.4, c: C.orange });
    if (kind === 'FLS') s += F.circle(bx - 22, by, 7, { fill: C.blueL, w: 1.6 }) + F.path('M' + (bx - 38) + ',' + (by + 12) + ' q4,-4 8,0 t8,0 t8,0', { c: C.blue, w: 1.6 });
    s += T(x - 4, y + 50, n1, { a: 'm', b: 1, size: 14 }) + T(x - 4, y + 70, n2, { a: 'm', size: 12.5, c: C.sub });
    return s;
  }
  D.l1_input_syms = { cap:'입력 기기의 기호 — 접점은 같고, 무엇이 접점을 움직이는지(조작부)만 다르다', draw:function(){
    var s = '';
    s += inSym(95, 70, 'PB', 'PB', '누름 버튼', '(손 · 복귀형)');
    s += inSym(255, 70, 'SS', 'SS', '셀렉터 스위치', '(손 · 유지형)');
    s += inSym(415, 70, 'LS', 'LS', '리밋 스위치', '(물체가 닿으면)');
    s += inSym(95, 200, 'PX', 'PX', '근접 스위치', '(가까이 오면)');
    s += inSym(255, 200, 'PHS', 'PHS', '광전 스위치', '(빛이 가리면)');
    s += inSym(415, 200, 'FLS', 'FLS', '플로트리스 스위치', '(물 높이)');
    return F.svg(480, 292, s);
  }};

  function relayPanel(x0, on) {
    var s = '', hx = x0 + 30, hy = 116, tipY = on ? 126 : 96, tx = x0 + 160;
    var live = on ? RED : C.ink;
    s += F.box(x0 + 40, 122, 30, 100, { fill: C.grayM, c: C.ink, w: 1.4, r: 2 });
    for (var i = 0; i < 8; i++) s += F.line(x0 + 33, 130 + i * 11, x0 + 77, 136 + i * 11, { c: live, w: 2.2 });
    s += F.line(x0 + 33, 130, x0 + 16, 130, { c: live, w: 2 }) + F.line(x0 + 77, 213, x0 + 94, 213, { c: live, w: 2 });
    s += F.line(hx, hy, tx, tipY, { c: C.ink, w: 6 }) + F.circle(hx, hy, 4, { fill: C.paper, w: 1.6 });
    var ay = hy + (tipY - hy) * 90 / 130;
    s += F.line(x0 + 105, 60, x0 + 135, 60, { w: 2.4 });
    var zz = 'M' + (x0 + 120) + ',60', n = 6, h = (ay - 64) / n;
    for (var k = 0; k < n; k++) zz += ' L' + (x0 + (k % 2 ? 112 : 128)) + ',' + (64 + h * (k + 0.5).toFixed(1));
    s += F.path(zz + ' L' + (x0 + 120) + ',' + ay.toFixed(1), { w: 1.6, c: C.sub });
    s += F.box(tx - 8, 84, 16, 8, { fill: on ? C.paper : RED, c: C.ink, w: 1.2, r: 1 });
    s += F.box(tx - 8, 128, 16, 8, { fill: on ? RED : C.paper, c: C.ink, w: 1.2, r: 1 });
    s += T(tx + 14, 88, 'b접점', { size: 13, b: 1 }) + T(tx + 14, 132, 'a접점', { size: 13, b: 1 });
    s += T(x0 + 84, 176, '코일', { size: 13, b: 1, c: live }) + T(x0 + 55, 238, '철심', { a: 'm', size: 13, b: 1 });
    s += T(x0 + 60, 84, '가동 철편', { a: 'm', size: 12.5 }) + T(x0 + 142, 60, '스프링', { size: 12, c: C.sub });
    return s;
  }
  D.l1_relay_inside = { cap:'릴레이의 속 — 코일에 전류가 흐르면(여자) 철심이 자석이 되어 철편을 당기고, 끊기면(소자) 스프링이 되돌린다', draw:function(){
    var s = relayPanel(0, false) + relayPanel(240, true) + vsep(240, 20, 296);
    s += title(120, 24, '소자 — 코일에 전류 없음', { size: 14 }) + title(360, 24, '여자 — 코일에 전류', { size: 14, c: RED });
    s += T(120, 266, '스프링이 당겨\nb접점에 붙어 있다', { a: 'm', size: 13 }) + T(360, 266, '철심이 당겨\na접점으로 옮겨 붙는다', { a: 'm', size: 13 });
    return F.svg(480, 300, s);
  }};

  D.l1_mc = { cap:'전자 접촉기(MC) — 큰 릴레이. 코일 하나가 주접점(큰 전류)과 보조 접점(제어 신호)을 한꺼번에 움직인다', draw:function(){
    var s = '';
    s += S.wire([[60, 110], [60, 130]]) + S.coil(60, 150, { label: 'MC' }) + S.wire([[60, 170], [60, 190]]) + T(60, 210, '코일', { a: 'm', size: 13, b: 1 });
    s += F.line(80, 150, 440, 150, { dash: '4 3', c: C.sub, w: 1.2 });
    s += title(210, 40, '주접점 — 주회로(큰 전류)', { size: 14 });
    [['R', 'U'], ['S', 'V'], ['T', 'W']].forEach(function (p, i) {
      var x = 170 + i * 40;
      s += T(x, 74, p[0], { a: 'm', b: 1, size: 14 }) + S.wire([[x, 88], [x, 130]]) + S.contact(x, 150, { type: 'a' }) + S.wire([[x, 170], [x, 212]]) + T(x, 228, p[1], { a: 'm', b: 1, size: 14 });
    });
    s += T(210, 252, '→ 전동기로', { a: 'm', size: 13, c: C.sub });
    s += title(385, 40, '보조 접점 — 제어회로', { size: 14 });
    s += S.wire([[350, 110], [350, 130]]) + S.contact(350, 150, { type: 'a' }) + S.wire([[350, 170], [350, 190]]) + T(350, 210, 'MC-a', { a: 'm', b: 1, size: 13 });
    s += S.wire([[420, 110], [420, 130]]) + S.contact(420, 150, { type: 'b' }) + S.wire([[420, 170], [420, 190]]) + T(420, 210, 'MC-b', { a: 'm', b: 1, size: 13 });
    s += T(240, 282, '코일이 여자되면 점선으로 이은 접점이 모두 함께 움직인다', { a: 'm', size: 13.5, b: 1 });
    return F.svg(480, 300, s);
  }};

  D.l1_timer_contacts = { cap:'타이머 접점 — 한시 동작 순시 복귀(ON 딜레이)와 순시 동작 한시 복귀(OFF 딜레이)', draw:function(){
    var s = '';
    s += title(120, 24, '한시 동작 순시 복귀', { size: 14 }) + T(120, 44, '(ON 딜레이 — 늦게 켜진다)', { a: 'm', size: 12.5, c: C.sub });
    s += title(360, 24, '순시 동작 한시 복귀', { size: 14 }) + T(360, 44, '(OFF 딜레이 — 늦게 꺼진다)', { a: 'm', size: 12.5, c: C.sub });
    [[78, 'a', 'timer', 'T-a'], [178, 'b', 'timer', 'T-b'], [318, 'a', 'timerOff', 'T-a'], [418, 'b', 'timerOff', 'T-b']].forEach(function (q) {
      s += S.wire([[q[0], 70], [q[0], 85]]) + S.contact(q[0], 105, { type: q[1], op: q[2], label: q[3] }) + S.wire([[q[0], 125], [q[0], 140]]);
    });
    var o = { t: 8, lw: 46 };
    s += chart(10, 150, 220, [{ n: '코일', on: [[1, 6]], c: C.purple }, { n: 'T-a', on: [[3, 6]] }], o);
    s += chart(250, 150, 220, [{ n: '코일', on: [[1, 4]], c: C.purple }, { n: 'T-a', on: [[1, 6]] }], o);
    var a1 = chartX(10, 220, 1, o), a3 = chartX(10, 220, 3, o), b4 = chartX(250, 220, 4, o), b6 = chartX(250, 220, 6, o);
    s += F.arrow(a1, 252, a3, 252, { both: true, head: 8, w: 1.4, c: C.orange }) + T((a1 + a3) / 2, 268, '설정 시간', { a: 'm', size: 12, c: C.orange, b: 1 });
    s += F.arrow(b4, 252, b6, 252, { both: true, head: 8, w: 1.4, c: C.orange }) + T((b4 + b6) / 2, 268, '설정 시간', { a: 'm', size: 12, c: C.orange, b: 1 });
    s += vsep(240, 16, 280);
    return F.svg(480, 286, s);
  }};

  D.l1_protect = { cap:'지키는 기기 — THR(과부하) · MCCB(단락 · 과전류) · 퓨즈', draw:function(){
    var s = '';
    s += S.wire([[56, 60], [56, 85]]) + S.coil(56, 105, { kind: 'thr' }) + S.wire([[56, 125], [56, 150]]);
    s += S.wire([[122, 60], [122, 85]]) + S.contact(122, 105, { type: 'b', op: 'thr' }) + S.wire([[122, 125], [122, 150]]);
    s += T(56, 162, '히터', { a: 'm', size: 12, c: C.sub }) + T(122, 162, 'b접점', { a: 'm', size: 12, c: C.sub });
    s += T(88, 190, 'THR 열동 계전기', { a: 'm', b: 1, size: 13 }) + T(88, 222, '과전류 → 히터가 데워져\nb접점이 열린다(손으로 복귀)', { a: 'm', size: 12 });
    [220, 245, 270].forEach(function (x) { s += S.wire([[x, 60], [x, 85]]) + S.contact(x, 105, { type: 'a', on: true }) + S.wire([[x, 125], [x, 150]]); });
    s += F.line(204, 104, 276, 104, { dash: '4 3', c: C.sub, w: 1.2 }) + F.box(190, 96, 14, 14, { fill: C.paper, w: 1.6, r: 1 });
    s += T(245, 190, 'MCCB(N.F.B) 차단기', { a: 'm', b: 1, size: 13 }) + T(245, 222, '단락 · 과전류 → 회로 전체를\n끊는다(올려서 복귀)', { a: 'm', size: 12 });
    s += S.wire([[410, 60], [410, 85]]) + F.box(402, 85, 16, 40, { fill: C.paper, w: 1.8, r: 2 }) + F.line(410, 85, 410, 125, { w: 1.4 }) + S.wire([[410, 125], [410, 150]]);
    s += T(410, 190, 'F 퓨즈', { a: 'm', b: 1, size: 13 }) + T(410, 222, '녹아서 끊긴다\n(한 번 쓰면 갈아 끼움)', { a: 'm', size: 12 });
    s += vsep(168, 30, 240) + vsep(330, 30, 240);
    s += T(240, 266, 'EOCR(전자식 과전류 계전기) = THR 와 같은 일을 전자식으로', { a: 'm', size: 12.5, c: C.sub });
    return F.svg(480, 284, s);
  }};

  D.l1_output_syms = { cap:'출력 기기의 기호 — 표시등 · 부저 · 전동기 · 솔레노이드 · 히터', draw:function(){
    var s = '', xs = [56, 152, 248, 344, 440];
    xs.forEach(function (x) { s += S.wire([[x, 44], [x, 70]]) + S.wire([[x, 110], [x, 136]]); });
    s += S.coil(56, 90, { kind: 'lamp', label: 'RL', lit: true, color: 'red' });
    s += S.coil(152, 90, { kind: 'bz' }) + S.coil(248, 90, { kind: 'motor' });
    s += F.box(332, 74, 24, 32, { fill: C.paper, w: 2.2, r: 1 }) + F.line(332, 106, 356, 74, { w: 1.8 });
    s += S.coil(440, 90, { kind: 'thr' });
    var N = [['PL 표시등', 'RL 운전 · GL 정지\nYL 경고 · WL 전원'], ['BZ 부저', '소리로 알린다'], ['M 전동기', '돌아간다(3상)'], ['SOL 솔레노이드', '밸브를 당긴다'], ['H 히터', '열을 낸다']];
    N.forEach(function (q, i) { s += T(xs[i], 158, q[0], { a: 'm', b: 1, size: 13 }) + T(xs[i], q[1].indexOf('\n') > 0 ? 190 : 182, q[1], { a: 'm', size: 12 }); });
    return F.svg(480, 220, s);
  }};

  /* ══════════════ Ⅳ. 시퀀스도 그리는 법 ══════════════ */
  D.l1_three_parts = { cap:'시퀀스도의 세 부분 — 주회로(동력) · 보조회로(제어) · 표시회로. 지금은 정지 상태라 GL 이 켜져 있다', draw:function(){
    var s = '';
    s += F.box(8, 14, 148, 296, { fill: C.orangeL, c: 'none', r: 8 }) + F.box(160, 14, 170, 296, { fill: C.blueL, c: 'none', r: 8 }) + F.box(334, 14, 138, 296, { fill: C.greenL, c: 'none', r: 8 });
    var X = [48, 82, 116];
    X.forEach(function (x, i) {
      s += T(x, 30, 'RST'.charAt(i), { a: 'm', b: 1, size: 14 });
      s += S.wire([[x, 40], [x, 120]]) + S.contact(x, 140, { type: 'a' }) + S.wire([[x, 160], [x, 248]]);
      s += F.box(x - 7, 192, 14, 24, { fill: C.paper, w: 1.6, r: 2 });
    });
    s += F.box(34, 62, 96, 24, { fill: C.paper, w: 1.6, r: 3, label: 'MCCB', size: 12 });
    s += F.line(30, 142, 118, 142, { dash: '4 3', c: C.sub, w: 1.2 }) + T(134, 140, 'MC', { size: 12, b: 1 }) + T(134, 204, 'THR', { size: 12, b: 1 });
    s += F.line(48, 248, 66, 258) + F.line(116, 248, 98, 258);
    s += F.circle(82, 272, 22, { fill: C.paper, w: 2.2, label: 'M', size: 16 });
    s += bus(182, 466, 50, 296, { live: true });
    s += S.wire([[205, 50], [205, 70]]) + S.contact(205, 90, { type: 'b', op: 'push', label: 'PB0' });
    s += S.wire([[205, 110], [205, 125]]) + S.dot(205, 118) + S.contact(205, 145, { type: 'a', op: 'push', label: 'PB1' });
    s += S.wire([[205, 118], [265, 118], [265, 125]]) + S.contact(265, 145, { type: 'a', label: 'MC-a' });
    s += S.wire([[265, 165], [265, 175], [205, 175]]) + S.wire([[205, 165], [205, 185]]) + S.dot(205, 175);
    s += S.contact(205, 205, { type: 'b', op: 'thr', label: 'THR' }) + S.wire([[205, 225], [205, 235]]);
    s += S.coil(205, 255, { label: 'MC' }) + S.wire([[205, 275], [205, 296]]);
    s += S.wire([[380, 50], [380, 100]]) + S.contact(380, 120, { type: 'a', label: 'MC-a' }) + S.wire([[380, 140], [380, 220]]);
    s += S.coil(380, 240, { kind: 'lamp', label: 'RL', color: 'red' }) + S.wire([[380, 260], [380, 296]]);
    s += S.wire([[448, 50], [448, 155]], true) + S.contact(448, 175, { type: 'b', label: 'MC-b', side: 'l', live: true }) + S.wire([[448, 195], [448, 220]], true);
    s += S.coil(448, 240, { kind: 'lamp', label: 'GL', color: 'green', lit: true, live: true }) + S.wire([[448, 260], [448, 296]]);
    s += S.dot(380, 50, true) + S.dot(205, 50, true);
    s += T(82, 326, '주회로', { a: 'm', b: 1, size: 14, c: C.orange }) + T(245, 326, '보조회로(제어회로)', { a: 'm', b: 1, size: 14, c: C.blue }) + T(403, 326, '표시회로', { a: 'm', b: 1, size: 14, c: C.green });
    return F.svg(480, 340, s);
  }};

  D.l1_buses = { cap:'제어 모선 — 직류는 P(+) · N(−), 교류는 R · S · T. 바꿔 놓은 보기가 단골 오답', draw:function(){
    var s = '';
    s += title(120, 26, '직류 제어 전원');
    s += S.wire([[60, 64], [190, 64]]) + S.wire([[60, 214], [190, 214]]) + T(52, 64, 'P (+)', { a: 'e', b: 1, size: 14 }) + T(52, 214, 'N (−)', { a: 'e', b: 1, size: 14 });
    s += chain(125, 64, 214, [{ k: 'a', op: 'push', label: 'PB1' }, { k: 'lamp', label: 'RL', color: 'red' }], false);
    s += title(370, 26, '교류 전원(3상)');
    ['R', 'S', 'T'].forEach(function (l, i) { s += S.wire([[290, 56 + i * 20], [456, 56 + i * 20]]) + T(280, 56 + i * 20, l, { a: 'e', b: 1, size: 14 }); });
    s += S.dot(330, 56) + S.wire([[330, 56], [330, 116]]) + S.contact(330, 136, { type: 'a', op: 'push', label: 'PB1' }) + S.wire([[330, 156], [330, 172]]);
    s += S.coil(330, 192, { kind: 'lamp', label: 'RL', color: 'red' }) + S.wire([[330, 212], [330, 226], [396, 226], [396, 96]]) + S.dot(396, 96);
    s += T(440, 166, '제어에는\n두 선만\n(예: R · T)', { a: 'm', size: 12, c: C.sub });
    s += vsep(240, 20, 236);
    s += T(240, 256, '⚠ 직류 = P · N   /   교류 = R · S · T', { a: 'm', b: 1, size: 14, c: C.orange });
    return F.svg(480, 272, s);
  }};

  D.l1_vert_horiz = { cap:'세로 그리기와 가로 그리기 — 같은 회로, 모선의 방향만 다르다(이 도구는 세로가 기본)', draw:function(){
    var s = '';
    s += title(120, 24, '세로 그리기') + T(120, 46, '모선이 위 · 아래', { a: 'm', size: 12.5, c: C.sub });
    s += bus(56, 186, 70, 262) + chain(120, 70, 262, [{ k: 'a', op: 'push', label: 'PB1' }, { k: 'lamp', label: 'RL', color: 'red' }], false);
    s += title(360, 24, '가로 그리기') + T(360, 46, '모선이 왼쪽 · 오른쪽', { a: 'm', size: 12.5, c: C.sub });
    s += S.wire([[272, 80], [272, 262]]) + S.wire([[452, 80], [452, 262]]) + T(272, 70, 'P', { a: 'm', b: 1, size: 15 }) + T(452, 70, 'N', { a: 'm', b: 1, size: 15 });
    s += S.wire([[272, 180], [318, 180]]) + S.contact(338, 180, { type: 'a', op: 'push', label: 'PB1', dir: 'h' });
    s += S.wire([[358, 180], [384, 180]]) + S.coil(404, 180, { kind: 'lamp', label: 'RL', color: 'red', dir: 'h' }) + S.wire([[424, 180], [452, 180]]);
    s += vsep(240, 20, 270);
    s += T(240, 290, '전류는 세로면 위 → 아래, 가로면 왼쪽 → 오른쪽으로 읽는다', { a: 'm', size: 13, b: 1 });
    return F.svg(480, 306, s);
  }};

  D.l1_rules = { cap:'시퀀스도를 그리는 규칙 다섯 가지', draw:function(){
    var s = '';
    s += bus(40, 280, 50, 290, { live: false });
    s += selfHold(100, {}, { top: 50, bot: 290 });
    s += S.dot(240, 50) + S.wire([[240, 50], [240, 132]]) + S.contact(240, 152, { type: 'a', label: 'Ry-a' }) + S.wire([[240, 172], [240, 222]]);
    s += S.coil(240, 242, { kind: 'lamp', label: 'RL', color: 'red' }) + S.wire([[240, 262], [240, 290]]);
    s += S.dot(100, 50);
    s += F.num(296, 50, 1, { r: 11 }) + F.num(58, 152, 2, { r: 11 }) + F.num(276, 242, 3, { r: 11 });
    s += F.arrow(110, 28, 230, 28, { c: C.blue, head: 9 }) + F.num(96, 28, 4, { r: 11 }) + F.num(166, 90, 5, { r: 11 });
    var R = ['모선은\n위(P) · 아래(N)', '스위치 · 접점은\n위 모선 쪽에', '코일 · 램프는\n아래 모선 쪽에', '동작 순서대로\n왼쪽 → 오른쪽', '기호는\n평소 상태로'];
    R.forEach(function (t, i) { var y = 56 + i * 52; s += F.num(330, y, i + 1, { r: 11 }) + T(348, y, t, { size: 13.5, b: i === 4 ? 1 : 0 }); });
    s += vsep(312, 30, 300);
    return F.svg(480, 310, s);
  }};

  function rwPanel(x0, parts, t1, t2, good) {
    var x = x0 + 120;
    return bus(x0 + 56, x0 + 190, 60, 222) + chain(x, 60, 222, parts, false) +
      title(x, 28, t1, { size: 14, c: good ? C.green : C.red }) + T(x, 248, t2, { a: 'm', size: 13, b: 1 });
  }
  D.l1_rule_wrong = { cap:'규칙 틀린 그림 찾기 — 부하(램프)를 위 모선 쪽에 그리면 규칙에 어긋난다', draw:function(){
    return F.svg(480, 270,
      rwPanel(0, [{ k: 'lamp', label: 'RL', color: 'red' }, { k: 'a', op: 'push', label: 'PB1' }], '✗ 부하가 위에', '전기는 통해도\n규칙에 어긋난다') +
      rwPanel(240, [{ k: 'a', op: 'push', label: 'PB1' }, { k: 'lamp', label: 'RL', color: 'red' }], '✓ 스위치 위, 부하 아래', '규칙대로 —\n읽기 쉽다', true) + vsep(240, 16, 262));
  }};

  D.l1_naming = { cap:'이름 붙이기 — 코일이 Ry1 이면 그 접점은 Ry1-a · Ry1-b. 자리는 떨어져 있어도 이름으로 이어진다', draw:function(){
    var s = '', P = C.purple;
    s += bus(50, 460, 50, 250, { live: false });
    s += chain(110, 50, 250, [{ k: 'a', op: 'push', label: 'PB1' }, { k: 'coil', label: 'Ry1' }], false);
    s += chain(260, 50, 250, [{ k: 'a', label: 'Ry1-a' }, { k: 'lamp', label: 'RL', color: 'red' }], false);
    s += chain(390, 50, 250, [{ k: 'b', label: 'Ry1-b' }, { k: 'lamp', label: 'GL', color: 'green' }], false);
    s += S.dot(260, 50) + S.dot(390, 50);
    s += F.box(86, 158, 48, 50, { fill: 'none', c: P, w: 1.8, dash: '5 4', r: 10 });
    s += F.box(236, 92, 86, 50, { fill: 'none', c: P, w: 1.8, dash: '5 4', r: 10 }) + F.box(366, 92, 86, 50, { fill: 'none', c: P, w: 1.8, dash: '5 4', r: 10 });
    s += T(240, 274, '코일 하나에 접점은 여러 개 — 「코일 이름 + a/b」로 부른다', { a: 'm', size: 13, b: 1, c: P });
    s += T(240, 296, '같은 코일의 a · b 가 여럿이면 Ry1-a1 · Ry1-a2 처럼 번호를 더 붙인다', { a: 'm', size: 12, c: C.sub });
    return F.svg(480, 312, s);
  }};

  D.l1_notations = { cap:'시퀀스를 나타내는 방법 — 타임차트 · 블록선도 · 플로차트 · 논리도', draw:function(){
    var s = '', P = [[8, 12], [244, 12], [8, 176], [244, 176]], N = ['타임차트 — 시간에 따른 켜짐 · 꺼짐', '블록선도 — 신호의 흐름', '플로차트 — 순서와 판단', '논리도 — AND · OR · NOT 기호'];
    P.forEach(function (p, i) { s += F.box(p[0], p[1], 228, 158, { fill: C.grayL, c: C.edge, w: 1, r: 10 }) + T(p[0] + 12, p[1] + 20, N[i], { b: 1, size: 13 }); });
    s += chart(14, 48, 214, [{ n: 'PB1', on: [[1, 3]], c: C.orange }, { n: 'RL', on: [[1, 3]] }], { t: 6, lw: 44, rh: 46 });
    ['입력', '제어', '출력'].forEach(function (l, i) { s += F.box(256 + i * 76, 74, 56, 40, { fill: C.blueL, c: C.blue, w: 1.4, label: l, size: 13 }); if (i < 2) s += F.arrow(312 + i * 76, 94, 330 + i * 76, 94, { head: 8 }); });
    s += F.box(24, 206, 76, 26, { fill: C.paper, w: 1.4, r: 13, label: '시작', size: 12 }) + F.arrow(62, 232, 62, 246, { head: 7 });
    s += F.poly([[62, 248], [100, 272], [62, 296], [24, 272]], { close: true, fill: C.yellowL, w: 1.4 }) + T(62, 272, 'PB1?', { a: 'm', size: 12, b: 1 });
    s += F.arrow(100, 272, 128, 272, { head: 7 }) + T(114, 260, '예', { a: 'm', size: 11 }) + F.box(130, 259, 92, 26, { fill: C.paper, w: 1.4, r: 4, label: 'RL 켜기', size: 12 });
    s += gate('AND', 358, 262) + T(296, 252, 'A', { a: 'm', size: 13, b: 1 }) + T(296, 272, 'B', { a: 'm', size: 13, b: 1 }) + T(424, 262, 'X', { a: 'm', size: 13, b: 1 });
    return F.svg(480, 342, s);
  }};

  D.l1_chart_read = { cap:'타임차트 읽는 법 — 가로는 시간, 세로는 켜짐(1) · 꺼짐(0). 세로 점선에서 무엇이 바뀌는지 본다', draw:function(){
    var s = '', o = { t: 10, lw: 110, rh: 50 };
    s += chart(14, 66, 446, [{ n: 'A', on: [[1, 6]], c: C.orange }, { n: 'B', on: [[3, 8]], c: C.orange }, { n: 'X (= A · B)', on: [[3, 6]] }], { t: 10, lw: 110, rh: 50, marks: [3, 6] });
    var x3 = chartX(14, 446, 3, o), x6 = chartX(14, 446, 6, o);
    s += T(x3, 34, 'B 가 들어옴\n→ X 켜짐', { a: 'm', size: 12.5, b: 1 }) + T(x6, 34, 'A 가 빠짐\n→ X 꺼짐', { a: 'm', size: 12.5, b: 1 });
    s += F.arrow(124, 232, 456, 232, { c: C.sub, head: 9, w: 1.4 }) + T(440, 250, '시간', { a: 'm', size: 12.5, c: C.sub });
    s += T(240, 278, 'X 는 A 와 B 가 「둘 다」 켜진 동안만 켜진다', { a: 'm', size: 13.5, b: 1 });
    return F.svg(480, 296, s);
  }};

  /* ══════════════ Ⅴ. 기본 논리 회로 ══════════════ */
  var TT2 = [[0, 0], [0, 1], [1, 0], [1, 1]];
  function tt(fn) { return TT2.map(function (r) { return [r[0], r[1], fn(r[0], r[1])]; }); }

  D.l1_and = { cap:'AND 회로 — 접점을 직렬로. A 와 B 를 둘 다 눌러야 X 가 켜진다', draw:function(){
    var s = bus(56, 196, 40, 236) + chain(126, 40, 236, [{ k: 'a', op: 'push', label: 'A' }, { k: 'a', op: 'push', label: 'B' }, { k: 'lamp', label: 'X', color: 'red' }], false);
    s += ovl(350, 38, 'X = A·B', { a: 'm', size: 22 });
    s += table(260, 66, ['A', 'B', 'X'], tt(function (a, b) { return a & b; }), { cw: 60, rh: 30, hl: 2, ans: 2, size: 15 });
    s += T(350, 240, '직렬 — 둘 다 1 이어야 1', { a: 'm', b: 1, size: 14 });
    return F.svg(480, 260, s);
  }};

  D.l1_or = { cap:'OR 회로 — 접점을 병렬로. A 나 B 중 하나만 눌러도 X 가 켜진다', draw:function(){
    var s = bus(56, 210, 40, 236);
    s += S.wire([[125, 40], [125, 70]]) + S.dot(125, 70) + S.wire([[125, 70], [85, 70], [85, 100]]) + S.wire([[125, 70], [168, 70], [168, 100]]);
    s += S.contact(85, 120, { type: 'a', op: 'push', label: 'A' }) + S.contact(168, 120, { type: 'a', op: 'push', label: 'B' });
    s += S.wire([[85, 140], [85, 160], [168, 160], [168, 140]]) + S.dot(125, 160) + S.wire([[125, 160], [125, 182]]);
    s += S.coil(125, 202, { kind: 'lamp', label: 'X', color: 'red' }) + S.wire([[125, 222], [125, 236]]);
    s += ovl(350, 38, 'X = A+B', { a: 'm', size: 22 });
    s += table(260, 66, ['A', 'B', 'X'], tt(function (a, b) { return a | b; }), { cw: 60, rh: 30, hl: 2, ans: 2, size: 15 });
    s += T(350, 240, '병렬 — 하나라도 1 이면 1', { a: 'm', b: 1, size: 14 });
    return F.svg(480, 260, s);
  }};

  D.l1_not = { cap:'NOT 회로 — b접점 하나. A 를 누르면 X 가 꺼진다(입력의 반대)', draw:function(){
    var s = bus(56, 196, 40, 236) + chain(126, 40, 236, [{ k: 'b', op: 'push', label: 'A' }, { k: 'lamp', label: 'X', color: 'red' }], false);
    s += ovl(350, 44, 'X = ~A', { a: 'm', size: 22 });
    s += table(280, 76, ['A', 'X'], [[0, 1], [1, 0]], { cw: 70, rh: 34, hl: 1, ans: 1, size: 15 });
    s += T(350, 200, 'A 위의 막대 = 「A 가 아니다」', { a: 'm', size: 13, c: C.sub });
    s += T(350, 236, 'b접점 — 1 이면 0, 0 이면 1', { a: 'm', b: 1, size: 14 });
    return F.svg(480, 260, s);
  }};

  D.l1_nand_nor = { cap:'NAND 는 AND 의 반대(b접점 병렬), NOR 는 OR 의 반대(b접점 직렬)', draw:function(){
    var s = '';
    s += title(120, 20, 'NAND — 둘 다 누를 때만 꺼짐', { size: 13.5 });
    s += bus(50, 200, 44, 180, { live: false });
    s += S.wire([[120, 44], [120, 58]]) + S.dot(120, 58) + S.wire([[120, 58], [80, 58], [80, 74]]) + S.wire([[120, 58], [162, 58], [162, 74]]);
    s += S.contact(80, 94, { type: 'b', op: 'push', label: 'A' }) + S.contact(162, 94, { type: 'b', op: 'push', label: 'B' });
    s += S.wire([[80, 114], [80, 126], [162, 126], [162, 114]]) + S.dot(120, 126) + S.wire([[120, 126], [120, 136]]);
    s += S.coil(120, 156, { kind: 'lamp', label: 'X', color: 'red', h: 40 }) + S.wire([[120, 176], [120, 180]]);
    s += table(45, 192, ['A', 'B', 'X'], tt(function (a, b) { return 1 - (a & b); }), { cw: 50, rh: 24, hl: 2, ans: 2 });
    s += ovl(120, 326, 'X = [A·B] = ~A+~B', { a: 'm', size: 15 });
    s += title(360, 20, 'NOR — 둘 다 안 누를 때만 켜짐', { size: 13.5 });
    s += bus(290, 440, 44, 180, { live: false });
    s += chain(365, 44, 180, [{ k: 'b', op: 'push', label: 'A', y: 70 }, { k: 'b', op: 'push', label: 'B', y: 114 }, { k: 'lamp', label: 'X', color: 'red', y: 156 }], false);
    s += table(285, 192, ['A', 'B', 'X'], tt(function (a, b) { return 1 - (a | b); }), { cw: 50, rh: 24, hl: 2, ans: 2 });
    s += ovl(360, 326, 'X = [A+B] = ~A·~B', { a: 'm', size: 15 });
    s += vsep(240, 12, 336);
    return F.svg(480, 346, s);
  }};

  D.l1_xor = { cap:'XOR(배타적 OR) — A 와 B 가 서로 다를 때만 X 가 켜진다', draw:function(){
    var s = bus(46, 230, 40, 262);
    s += S.wire([[130, 40], [130, 56]]) + S.dot(130, 56) + S.wire([[130, 56], [90, 56], [90, 70]]) + S.wire([[130, 56], [170, 56], [170, 70]]);
    s += S.contact(90, 90, { type: 'a', op: 'push', label: 'A' }) + S.wire([[90, 110], [90, 120]]) + S.contact(90, 140, { type: 'b', op: 'push', label: 'B' });
    s += S.contact(170, 90, { type: 'b', op: 'push', label: 'A' }) + S.wire([[170, 110], [170, 120]]) + S.contact(170, 140, { type: 'a', op: 'push', label: 'B' });
    s += S.wire([[90, 160], [90, 176], [170, 176], [170, 160]]) + S.dot(130, 176) + S.wire([[130, 176], [130, 198]]);
    s += S.coil(130, 218, { kind: 'lamp', label: 'X', color: 'red' }) + S.wire([[130, 238], [130, 262]]);
    s += table(270, 46, ['A', 'B', 'X'], tt(function (a, b) { return a ^ b; }), { cw: 56, rh: 30, hl: 2, ans: 2, size: 15 });
    s += ovl(354, 220, 'X = A·~B+~A·B', { a: 'm', size: 18 });
    s += T(354, 252, '서로 다르면 1, 같으면 0', { a: 'm', b: 1, size: 14 });
    return F.svg(480, 282, s);
  }};

  D.l1_truth_how = { cap:'진리표 만드는 법 — 입력이 n 개면 줄은 2ⁿ 개. 0 부터 차례로 2진수로 센다', draw:function(){
    var s = '', rows = [];
    for (var i = 0; i < 8; i++) rows.push([(i >> 2) & 1, (i >> 1) & 1, i & 1]);
    s += table(262, 14, ['A', 'B', 'C'], rows, { cw: 60, rh: 30, size: 15, fill: function (i, j, v) { return v ? C.blueL : null; } });
    s += T(20, 40, '입력이 n 개면', { b: 1, size: 16 }) + T(20, 72, '줄은 2ⁿ 개', { b: 1, size: 22, c: C.blue });
    s += T(20, 112, '입력 2개 → 4줄', { size: 14 }) + T(20, 136, '입력 3개 → 8줄', { size: 14 });
    s += T(20, 180, 'C(오른쪽) : 하나씩 번갈아', { size: 13.5 }) + T(20, 204, 'B : 둘씩 번갈아', { size: 13.5 }) + T(20, 228, 'A(왼쪽) : 넷씩 번갈아', { size: 13.5 });
    s += T(20, 268, '= 0 부터 7 까지 2진수로 센다', { b: 1, size: 14 });
    return F.svg(480, 290, s);
  }};

  D.l1_circuit_expr = { cap:'회로 ↔ 논리식 ↔ 진리표 — 직렬은 ·(그리고), 병렬은 +(또는)', draw:function(){
    var s = bus(46, 214, 40, 290);
    s += S.wire([[125, 40], [125, 58]]) + S.dot(125, 58) + S.wire([[125, 58], [90, 58], [90, 74]]) + S.wire([[125, 58], [165, 58], [165, 99]]);
    s += S.contact(90, 94, { type: 'a', op: 'push', label: 'A' }) + S.wire([[90, 114], [90, 124]]) + S.contact(90, 144, { type: 'a', op: 'push', label: 'B' });
    s += S.contact(165, 119, { type: 'a', op: 'push', label: 'C' }) + S.wire([[165, 139], [165, 180]]);
    s += S.wire([[90, 164], [90, 180], [165, 180]]) + S.dot(125, 180) + S.wire([[125, 180], [125, 200]]);
    s += S.coil(125, 220, { kind: 'lamp', label: 'X', color: 'red' }) + S.wire([[125, 240], [125, 290]]);
    s += ovl(352, 26, 'X = A·B + C', { a: 'm', size: 20 });
    var rows = [];
    for (var i = 0; i < 8; i++) { var a = (i >> 2) & 1, b = (i >> 1) & 1, c = i & 1; rows.push([a, b, c, (a & b) | c]); }
    s += table(264, 48, ['A', 'B', 'C', 'X'], rows, { cw: 44, rh: 26, hl: 3, ans: 3 });
    s += T(125, 314, '직렬 = ·   병렬 = +', { a: 'm', b: 1, size: 14, c: C.blue });
    return F.svg(480, 330, s);
  }};

  function lawPanel(x0, y0, kind, f, note) {
    var s = F.box(x0, y0, 228, 152, { fill: C.grayL, c: C.edge, w: 1, r: 10 }), y = y0 + 58;
    var L = x0 + 46, R = x0 + 182;
    if (kind === 'par1' || kind === 'parA') {
      s += S.wire([[x0 + 16, y], [L, y]]) + S.wire([[L, y - 18], [L, y + 18]]) + S.wire([[R, y - 18], [R, y + 18]]) + S.wire([[R, y], [x0 + 212, y]]);
      s += S.wire([[L, y - 18], [x0 + 94, y - 18]]) + S.contact(x0 + 114, y - 18, { type: 'a', dir: 'h', label: 'A' }) + S.wire([[x0 + 134, y - 18], [R, y - 18]]);
      if (kind === 'par1') s += S.wire([[L, y + 18], [R, y + 18]], true) + T(x0 + 114, y + 30, '그냥 선 (늘 1)', { a: 'm', size: 11.5, c: RED });
      else s += S.wire([[L, y + 18], [x0 + 94, y + 18]]) + S.contact(x0 + 114, y + 18, { type: 'a', dir: 'h' }) + S.wire([[x0 + 134, y + 18], [R, y + 18]]) + T(x0 + 114, y + 31, 'A', { a: 'm', b: 1, size: 14 });
    } else if (kind === 'ser0') {
      s += S.wire([[x0 + 16, y], [x0 + 60, y]]) + S.contact(x0 + 80, y, { type: 'a', dir: 'h', label: 'A' }) + S.wire([[x0 + 100, y], [x0 + 130, y]]);
      s += S.dot(x0 + 130, y) + S.dot(x0 + 162, y) + T(x0 + 146, y + 20, '끊김 (늘 0)', { a: 'm', size: 11.5, c: RED }) + S.wire([[x0 + 162, y], [x0 + 212, y]]);
    } else {
      s += S.wire([[x0 + 16, y], [x0 + 60, y]]) + S.contact(x0 + 80, y, { type: 'a', dir: 'h', label: 'A' }) + S.wire([[x0 + 100, y], [x0 + 130, y]]);
      s += S.contact(x0 + 150, y, { type: 'b', dir: 'h' }) + ovl(x0 + 150, y - 22, '~A', { a: 'm', size: 15 }) + S.wire([[x0 + 170, y], [x0 + 212, y]]);
    }
    s += ovl(x0 + 114, y0 + 112, f, { a: 'm', size: 18 }) + T(x0 + 114, y0 + 136, note, { a: 'm', size: 12, c: C.sub });
    return s;
  }
  D.l1_bool_laws = { cap:'불 대수의 기본 법칙을 접점으로 보면 — 늘 통하는 선(1), 늘 끊긴 선(0)', draw:function(){
    return F.svg(480, 332,
      lawPanel(8, 12, 'par1', 'A + 1 = 1', '늘 통하는 선과 병렬 → 늘 켜짐') +
      lawPanel(244, 12, 'ser0', 'A · 0 = 0', '끊긴 선과 직렬 → 늘 꺼짐') +
      lawPanel(8, 172, 'parA', 'A + A = A', '같은 버튼 둘을 병렬 → 하나와 같다') +
      lawPanel(244, 172, 'serNot', 'A·~A = 0', '같은 버튼의 a · b 를 직렬 → 못 켠다'));
  }};

  D.l1_demorgan = { cap:'드모르간의 정리 — 긴 막대를 자르면 · 와 + 가 서로 바뀐다', draw:function(){
    var s = '';
    s += F.box(14, 14, 452, 96, { fill: C.blueL, c: 'none', r: 10 });
    s += ovl(240, 52, '[A·B] = ~A + ~B', { a: 'm', size: 28 });
    s += T(240, 92, 'AND 를 뒤집으면 → 각각 뒤집어 OR  (NAND = b접점 병렬)', { a: 'm', size: 13, b: 1 });
    s += F.box(14, 122, 452, 96, { fill: C.orangeL, c: 'none', r: 10 });
    s += ovl(240, 160, '[A+B] = ~A · ~B', { a: 'm', size: 28 });
    s += T(240, 200, 'OR 를 뒤집으면 → 각각 뒤집어 AND  (NOR = b접점 직렬)', { a: 'm', size: 13, b: 1 });
    s += F.box(60, 232, 360, 48, { fill: C.yellowL, c: C.grayM, w: 1, r: 10 });
    s += T(240, 256, '외우는 말: 「막대를 끊고, 기호를 바꾼다」  · ↔ +', { a: 'm', b: 1, size: 15 });
    return F.svg(480, 294, s);
  }};

  D.l1_gates = { cap:'논리 게이트 기호 — 무접점(반도체) 회로에서는 접점 대신 이 기호로 그린다', draw:function(){
    var s = '', G = [['AND', 'X = A·B'], ['OR', 'X = A+B'], ['NOT', 'X = ~A'], ['NAND', 'X = [A·B]'], ['NOR', 'X = [A+B]'], ['XOR', 'X = A⊕B']];
    G.forEach(function (g, i) {
      var cx = 85 + (i % 3) * 160, cy = i < 3 ? 70 : 206;
      s += gate(g[0], cx, cy) + T(cx, cy + 44, g[0], { a: 'm', b: 1, size: 15 }) + ovl(cx, cy + 70, g[1], { a: 'm', size: 15 });
    });
    return F.svg(480, 302, s);
  }};

  D.l1_logic_sum = { cap:'기본 논리 회로 한눈에 — 접점 회로 · 논리식 · 외우는 말', draw:function(){
    var rows = [['AND', '직렬', '', '모두 1 → 1'], ['OR', '병렬', '', '하나라도 1 → 1'], ['NOT', 'b접점', '', '반대로'],
      ['NAND', 'b접점 병렬', '', '모두 1 → 0'], ['NOR', 'b접점 직렬', '', '모두 0 → 1'], ['XOR', 'a · b 엇갈려 병렬', '', '다르면 1']];
    var s = table(10, 14, ['이름', '접점 회로', '논리식', '외우는 말'], rows, { cw: [84, 150, 106, 120], rh: 40, size: 14, fill: function (i, j) { return j === 0 ? C.grayL : null; } });
    var F2 = ['A·B', 'A+B', '~A', '[A·B]', '[A+B]', 'A⊕B'];
    F2.forEach(function (f, i) { s += ovl(10 + 84 + 150 + 53, 14 + 40 * (i + 1) + 22, f, { a: 'm', size: 17 }); });
    return F.svg(480, 306, s);
  }};

  /* ══════════════ Ⅵ. 자기 유지 회로 ══════════════ */
  D.l1_selfhold = { cap:'자기 유지 — PB1 을 눌렀다 떼도 Ry-a 가 길을 이어 계속 켜져 있고, PB0 을 눌러야 꺼진다', draw:function(){
    var s = '', S3 = [[{ pb1: true, ry: false }, '① PB1 을 누른다', 'Ry 가 켜진다'], [{ pb1: false, ry: true }, '② 손을 뗀다', '그래도 켜져 있다\n(Ry-a 가 길을 잇는다)'], [{ pb0: true, ry: true }, '③ PB0 을 누른다', '꺼진다 — 처음으로']];
    S3.forEach(function (q, i) {
      var x0 = i * 160;
      s += bus(x0 + 14, x0 + 150, 60, 280, { nolabel: true, live: !q[0].pb0 }) + selfHold(x0 + 40, q[0], { top: 60, bot: 280 });
      s += title(x0 + 80, 26, q[1], { size: 14 }) + T(x0 + 80, 306, q[2], { a: 'm', size: 12.5, b: 1 });
      if (i) s += vsep(x0, 14, 320);
    });
    return F.svg(480, 330, s);
  }};

  D.l1_selfhold_wrong = { cap:'Ry-a 는 PB1 과 「병렬」 — 직렬로 달면 Ry-a 가 열려 있어서 아예 켜지지 않는다', draw:function(){
    var s = '';
    s += bus(56, 200, 50, 270) + chain(120, 50, 270, [{ k: 'b', op: 'push', label: 'PB0', y: 85 }, { k: 'a', op: 'push', on: true, label: 'PB1', y: 133 },
      { k: 'a', label: 'Ry-a', y: 181 }, { k: 'coil', label: 'Ry', y: 233 }], false);
    s += title(120, 24, '✗ 직렬로 달면', { size: 14, c: C.red }) + T(120, 296, 'PB1 을 눌러도 Ry-a 가\n열려 있어 켜지지 않는다', { a: 'm', size: 12.5, b: 1 });
    s += bus(296, 440, 50, 270, { live: true }) + selfHold(330, { pb1: true }, { top: 50, bot: 270 });
    s += title(360, 24, '✓ 병렬로 달면', { size: 14, c: C.green }) + T(360, 296, 'PB1 이 길을 열고, 켜진 뒤엔\nRy-a 가 대신 이어 준다', { a: 'm', size: 12.5, b: 1 });
    s += vsep(240, 14, 316);
    return F.svg(480, 324, s);
  }};

  D.l1_priority = { cap:'정지 우선과 기동 우선 — PB0 · PB1 을 함께 누르면 정지 우선은 꺼지고, 기동 우선은 켜진다', draw:function(){
    var s = '', xL = 320, xR = 382, top = 60, bot = 280;
    s += bus(30, 190, top, bot) + selfHold(80, { pb0: true, pb1: true }, { top: top, bot: bot });
    s += title(120, 24, '정지 우선 (OFF 우선)', { size: 14 }) + T(120, 306, '둘 다 누르면 → 꺼진다\nPB0 이 맨 앞에서 끊는다', { a: 'm', size: 12.5, b: 1 });
    s += bus(276, 440, top, bot, { live: true });
    s += S.wire([[xL, top], [xL, 74]], true) + S.dot(xL, 74, true) + S.wire([[xL, 74], [xR, 74], [xR, 84]], false);
    s += S.wire([[xL, 74], [xL, 117]], true) + S.contact(xL, 137, { type: 'a', op: 'push', on: true, live: true, label: 'PB1' }) + S.wire([[xL, 157], [xL, 200]], true);
    s += S.contact(xR, 104, { type: 'b', op: 'push', on: true, label: 'PB0' }) + S.wire([[xR, 124], [xR, 140]]);
    s += S.contact(xR, 160, { type: 'a', on: true, label: 'Ry-a' }) + S.wire([[xR, 180], [xR, 200], [xL, 200]]);
    s += S.dot(xL, 200, true) + S.wire([[xL, 200], [xL, 212]], true) + S.coil(xL, 232, { label: 'Ry', live: true, on: true }) + S.wire([[xL, 252], [xL, bot]]);
    s += title(360, 24, '기동 우선 (ON 우선)', { size: 14 }) + T(360, 306, '둘 다 누르면 → 켜진다\nPB1 이 PB0 을 거치지 않는다', { a: 'm', size: 12.5, b: 1 });
    s += vsep(240, 14, 322);
    return F.svg(480, 330, s);
  }};

  D.l1_release_chart = { cap:'자기 유지의 타임차트 — 켜진 뒤 PB1 을 다시 눌러도 그대로, PB0 을 눌러야 꺼진다', draw:function(){
    var s = '', o = { t: 10, lw: 60, rh: 50 };
    s += chart(20, 70, 440, [{ n: 'PB1', on: [[1, 2], [5, 6]], c: C.orange }, { n: 'PB0', on: [[7, 8]], c: C.orange }, { n: 'Ry', on: [[1, 7]] }], { t: 10, lw: 60, rh: 50, marks: [1, 5, 7] });
    var x1 = chartX(20, 440, 1, o), x5 = chartX(20, 440, 5, o), x7 = chartX(20, 440, 7, o);
    s += T(x1, 40, '눌러서\n켜짐', { a: 'm', size: 12.5, b: 1 }) + T(x5, 40, '다시 눌러도\n그대로', { a: 'm', size: 12.5, b: 1 });
    s += T(x7, 244, 'PB0 → 꺼짐', { a: 'm', size: 12.5, b: 1, c: C.red });
    s += T(240, 272, '자기 유지를 푸는 것은 정지 버튼 — 기동 버튼을 다시 누르는 것이 아니다', { a: 'm', size: 13, b: 1 });
    return F.svg(480, 290, s);
  }};

  D.l1_lamp_ctrl = { cap:'전등 제어 — 기동 · 정지 버튼으로 Ry 를 자기 유지하고, Ry-a 로 운전 표시등(RL), Ry-b 로 정지 표시등(GL)', draw:function(){
    var s = '';
    s += bus(44, 450, 56, 290, { live: true });
    s += selfHold(96, { ry: true }, { top: 56, bot: 290 });
    s += S.dot(290, 56, true) + S.wire([[290, 56], [290, 112]], true) + S.contact(290, 132, { type: 'a', on: true, live: true, label: 'Ry-a' });
    s += S.wire([[290, 152], [290, 208]], true) + S.coil(290, 228, { kind: 'lamp', label: 'RL', color: 'red', lit: true, live: true }) + S.wire([[290, 248], [290, 290]]);
    s += S.dot(390, 56, true) + S.wire([[390, 56], [390, 112]], true) + S.contact(390, 132, { type: 'b', on: true, label: 'Ry-b' });
    s += S.wire([[390, 152], [390, 208]]) + S.coil(390, 228, { kind: 'lamp', label: 'GL', color: 'green' }) + S.wire([[390, 248], [390, 290]]);
    s += T(126, 30, '기동 · 정지 · 자기 유지', { a: 'm', b: 1, size: 13 }) + T(290, 30, '운전 표시', { a: 'm', b: 1, size: 13, c: RED }) + T(390, 30, '정지 표시', { a: 'm', b: 1, size: 13, c: C.green });
    s += T(240, 314, '지금: 운전 중 — Ry 여자 → Ry-a 닫힘(RL 켜짐) · Ry-b 열림(GL 꺼짐)', { a: 'm', size: 12.5, b: 1 });
    return F.svg(480, 330, s);
  }};

  return D;
})();
