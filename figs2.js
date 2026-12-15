/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — 배우기 Ⅶ~Ⅺ 그림 모음  (상자 D)
   모양은 figs1.js 머리 주석과 똑같다. 이름은 반드시 FIG2 (var), 키는 l2_ 로 시작.
   FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것 — index.html 이 FIG1 + FIG2 를 합쳐 window.FIGS 로 만든다.
   타임차트(입력 · 코일 · 출력 파형)는 chart() 도우미로 — 칸마다 같은 시간 눈금을 쓴다.

   ▸ 회로 기호는 sym.js 의 SEQ(세로 그리기, 위 P · 아래 N). 졸업고사 형식(Ⅺ)은 style:'ring'.
   ▸ SEQ 의 이름표(label)는 {labels:false} 로 가려지지 않는다 — 문제 그림으로 쓸 때는 이 점을 생각할 것(F 에게).
   ▸ 공조③ 졸업고사 회로 PNG 는 복사하지 않았다 — 같은 꼴의 회로를 이 도우미로 새로 그렸다.

   그림 목록 (41장)
     Ⅶ  l2_interlock · l2_interlock_chart · l2_quiz3 · l2_lastin · l2_toggle · l2_toggle_chart · l2_prio_chart
     Ⅷ  l2_timer_contacts · l2_timer_chart2 · l2_delay · l2_oneshot · l2_oneshot_vs_off · l2_offdelay · l2_flicker · l2_timer4_chart
     Ⅸ  l2_main_aux · l2_motor3 · l2_start_stop · l2_fwdrev_main · l2_fwdrev_ctrl · l2_ydelta_main · l2_ydelta_ctrl
     Ⅹ  l2_conveyor_pic · l2_conveyor · l2_shuttle_pic · l2_shuttle · l2_heater · l2_tank_pic · l2_tank · l2_alarm
     Ⅺ  l2_ring_vs_ks · l2_exam_selfhold · l2_exam_interlock · l2_exam_delay · l2_exam_oneshot · l2_chart_howto ·
         l2_wire_numbers · l2_tester · l2_trouble · l2_loto · l2_relay_to_plc
   고친 이력
     v1 2026-12-08 (상자 D) 처음 만듦
   ══════════════════════════════════════════════════════════════ */
var FIG2 = (function () {
  var F = window.FIG, S = window.SEQ;
  if (!F || !S) return {};
  var C = F.C;

  /* ── 도우미 ─────────────────────────────────── */
  function A(o, p) { var r = {}, k; for (k in o) r[k] = o[k]; for (k in p) r[k] = p[k]; return r; }
  /* 기호 하나 — it = { y, k:'a'|'b'|'coil'|'lamp'|'bz'|'motor'|'thr', o:{…SEQ 옵션} } */
  function el(x, y, it, st) {
    var o = A({ style: st || 'ks' }, it.o || {});
    if (it.k === 'a' || it.k === 'b') { o.type = it.k; return S.contact(x, y, o); }
    o.kind = it.k; return S.coil(x, y, o);
  }
  /* 세로 한 줄 — y0 에서 y1 까지, 사이에 기호들(위→아래 차례) */
  function col(x, y0, y1, items, st) {
    var s = '', prev = y0;
    items.forEach(function (it) {
      var h = (it.o && it.o.h) || 40;
      s += S.wire([[x, prev], [x, it.y - h / 2]]) + el(x, it.y, it, st);
      prev = it.y + h / 2;
    });
    return s + S.wire([[x, prev], [x, y1]]);
  }
  /* 병렬 가지 — 본줄 x0 의 ya~yb 구간에 나란히 x1 줄 */
  function par(x0, x1, ya, yb, items, st) {
    return S.wire([[x0, ya], [x1, ya]]) + col(x1, ya, yb, items, st) + S.wire([[x1, yb], [x0, yb]]) +
      S.dot(x0, ya) + S.dot(x0, yb);
  }
  function bus(x1, x2, y, name) {
    return S.wire([[x1, y], [x2, y]]) + F.t(x1 - 8, y, name, { a: 'e', size: 15, b: 1 });
  }
  function hl(x, y, w, h, c) { return F.box(x, y, w, h, { fill: c || C.orangeL, c: 'none', r: 6 }); }
  function note(x, y, s, o) { return F.t(x, y, s, A({ size: 13, c: C.sub }, o || {})); }
  function pb(name, type) { return { k: type || 'a', o: { op: 'push', label: name } }; }
  function ct(name, type, op) { return { k: type || 'a', o: { label: name, op: op || null } }; }
  function cl(name) { return { k: 'coil', o: { label: name } }; }
  function lp(name, color) { return { k: 'lamp', o: { label: name, color: color || 'red' } }; }
  function at(y, it) { return A(it, { y: y }); }

  /* 타임차트 — rows:[{n:'이름', hi:[[t0,t1],…], fill}] · T: 전체 시간 · o:{lw 이름 폭, rh 줄 높이, marks:[{t,label}]} */
  function chart(x0, y0, w, rows, T, o) {
    o = o || {};
    var lw = o.lw || 90, rh = o.rh || 38, x1 = x0 + lw, W = w - lw - 10, s = '';
    function X(t) { return x1 + W * t / T; }
    (o.marks || []).forEach(function (m) {
      var x = X(m.t);
      s += F.line(x, y0 + 2, x, y0 + rows.length * rh + 2, { c: C.line, w: 1, dash: '4 3' });
      if (m.label) s += F.t(x, y0 + rows.length * rh + 16, m.label, { a: 'm', size: 13, c: m.c || C.sub, b: m.b });
    });
    rows.forEach(function (r, i) {
      var yb = y0 + (i + 1) * rh - 6, yh = yb - 20, segs = r.hi || [], d = 'M' + x1 + ' ' + yb;
      s += F.t(x1 - 10, yb - 9, r.n, { a: 'e', size: 14, b: 1, c: r.tc || C.ink });
      s += F.line(x1, yb, x1 + W, yb, { c: C.grayM, w: 1 });
      segs.forEach(function (g) {
        s += F.box(X(g[0]), yh, X(g[1]) - X(g[0]), 20, { fill: r.fill || C.blueL, c: 'none', r: 0 });
        d += ' L' + X(g[0]) + ' ' + yb + ' L' + X(g[0]) + ' ' + yh + ' L' + X(g[1]) + ' ' + yh + ' L' + X(g[1]) + ' ' + yb;
      });
      d += ' L' + (x1 + W) + ' ' + yb;
      s += F.path(d, { c: r.c || C.ink, w: 2 });
    });
    s += F.arrow(x1, y0 + rows.length * rh + 2, x1 + W + 8, y0 + rows.length * rh + 2, { c: C.sub, w: 1, head: 8 });
    return s;
  }
  /* 코일 선분(결선도용) — (x1,y1)→(x2,y2) 가운데에 네모 코일 */
  function coilSeg(x1, y1, x2, y2, c) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    var nx = -uy, ny = ux, a = 15, b = 6;
    return F.line(x1, y1, x2, y2, { w: 2 }) + F.poly([[mx - ux * a + nx * b, my - uy * a + ny * b], [mx + ux * a + nx * b, my + uy * a + ny * b],
      [mx + ux * a - nx * b, my + uy * a - ny * b], [mx - ux * a - nx * b, my - uy * a - ny * b]], { close: true, fill: c || C.blueL, w: 1.6 });
  }

  /* ── 되풀이 회로 만들기 ─────────────────────── */
  /* 두 릴레이 맞물림(인터록 · 후입력 우선) — b1 은 Ry1 줄, b2 는 Ry2 줄에 들어가는 「막는 접점」 */
  function twoRelay(b1, b2, n1, n2, hc) {
    var s = '', P = 50, N = 370;
    s += hl(36, 238, 80, 44, hc) + hl(256, 238, 80, 44, hc);
    s += bus(60, 160, P, 'P') + bus(60, 280, N, 'N');
    s += col(60, P, 130, [at(90, pb('PB0', 'b'))]) + S.wire([[60, 130], [350, 130]]) + S.dot(60, 130);
    s += col(60, 130, N, [at(175, pb('PB1')), at(260, b1), at(320, cl('Ry1'))]);
    s += col(130, 130, 220, [at(175, ct('Ry1-a'))]) + S.wire([[130, 220], [60, 220]]) + S.dot(60, 220) + S.dot(130, 130);
    s += col(280, 130, N, [at(175, pb('PB2')), at(260, b2), at(320, cl('Ry2'))]) + S.dot(280, 130) + S.dot(280, N);
    s += col(350, 130, 220, [at(175, ct('Ry2-a'))]) + S.wire([[350, 220], [280, 220]]) + S.dot(280, 220);
    s += note(84, 320, n1, { a: 's' }) + note(304, 320, n2, { a: 's' });
    return F.svg(440, 400, s);
  }
  /* 기동 · 정지 한 줄(PB0 · PB1 ∥ Ry-a · Ry) — 타이머 회로의 첫 줄 */
  function runLine(x, P, N, st, stop, coilY) {
    return col(x, P, N, [at(95, pb(stop || 'PB0', 'b')), at(180, pb('PB1')), at(coilY || 320, cl('Ry'))], st) +
      par(x, x + 70, 135, 225, [at(180, ct('Ry-a'))], st);
  }
  function mkDelay(st, stop, pn, nn) {
    var s = '', P = 50, N = 370;
    s += bus(80, 370, P, pn || 'P') + bus(80, 370, N, nn || 'N');
    s += runLine(80, P, N, st, stop);
    s += col(250, P, N, [at(180, ct('Ry-a')), at(320, cl('T'))], st) + S.dot(250, P) + S.dot(250, N);
    s += col(370, P, N, [at(180, ct('T-a', 'a', 'timer')), at(320, lp('RL'))], st);
    s += note(370, 388, '늦게 켜짐', { a: 'm' });
    return F.svg(460, 400, s);
  }
  function mkOneshot(st, pn, nn) {
    var s = hl(52, 203, 80, 44, C.yellowL), P = 50, N = 370;
    s += bus(80, 370, P, pn || 'P') + bus(80, 370, N, nn || 'N');
    s += col(80, P, N, [at(100, pb('PB1')), at(225, ct('T-b', 'b', 'timer')), at(320, cl('Ry'))], st);
    s += col(150, P, 150, [at(100, ct('Ry-a'))], st) + S.wire([[150, 150], [80, 150]]) + S.dot(80, 150) + S.dot(150, P);
    s += col(250, P, N, [at(180, ct('Ry-a')), at(320, cl('T'))], st) + S.dot(250, P) + S.dot(250, N);
    s += col(370, P, N, [at(180, ct('Ry-a')), at(320, lp('RL'))], st);
    s += note(370, 388, '켜졌다가 저절로 꺼짐', { a: 'm' });
    return F.svg(460, 400, s);
  }
  /* 두 대를 차례로(컨베이어 · 전열) — 1번이 먼저 켜지고 2번이 먼저 꺼진다 */
  function seqPair(n1, n2) {
    var s = '', P = 50, N = 390;
    s += hl(106, 73, 92, 44, C.orangeL) + hl(256, 253, 92, 44, C.blueL);
    s += bus(60, 350, P, 'P') + bus(60, 280, N, 'N');
    s += col(60, P, N, [at(95, pb('PB01', 'b')), at(180, pb('PB1')), at(340, cl('MC1'))]);
    s += col(130, P, 225, [at(95, ct('MC2-a')), at(180, ct('MC1-a'))]) + S.dot(130, P) +
      S.wire([[130, 135], [60, 135]]) + S.dot(60, 135) + S.dot(130, 135) + S.wire([[130, 225], [60, 225]]) + S.dot(60, 225);
    s += col(280, P, N, [at(95, pb('PB02', 'b')), at(180, pb('PB2')), at(275, ct('MC1-a')), at(340, cl('MC2'))]) + S.dot(280, P);
    s += par(280, 350, 135, 225, [at(180, ct('MC2-a'))]);
    s += note(84, 340, n1, { a: 's' }) + note(304, 340, n2, { a: 's' });
    s += F.box(40, 404, 14, 12, { fill: C.blueL, c: C.blue, w: 1, r: 2 }) + note(60, 410, '2번은 1번이 돌 때만 켜진다', { a: 's', c: C.ink });
    s += F.box(250, 404, 14, 12, { fill: C.orangeL, c: C.orange, w: 1, r: 2 }) + note(270, 410, '2번이 돌면 1번은 못 끈다', { a: 's', c: C.ink });
    return F.svg(460, 430, s);
  }

  return {
  /* ════════ Ⅶ. 인터록 · 우선 회로 ════════ */
  l2_interlock: { cap: '인터록 회로 — Ry1 줄에는 Ry2-b, Ry2 줄에는 Ry1-b 가 들어가 둘이 함께 켜지지 못한다',
    cards: ['인터록 — 서로의 b접점으로 막는다'],
    draw: function () { return twoRelay(ct('Ry2-b', 'b'), ct('Ry1-b', 'b'), '리프트 상승', '리프트 하강', C.orangeL); } },

  l2_interlock_chart: { cap: '인터록 타임차트 — Ry1 이 켜져 있는 동안 PB2 를 눌러도 Ry2 는 켜지지 않는다(먼저 들어온 쪽이 이긴다)',
    draw: function () {
      return F.svg(480, 270, chart(14, 20, 460, [
        { n: 'PB1', hi: [[1, 1.7]] }, { n: 'PB2', hi: [[3, 3.7], [7, 7.7]] }, { n: 'PB0', hi: [[5, 5.7]], fill: C.grayL },
        { n: 'Ry1', hi: [[1, 5]], fill: C.redL, c: C.red }, { n: 'Ry2', hi: [[7, 10]], fill: C.greenL, c: C.green }
      ], 10.5, { lw: 70, marks: [{ t: 3, label: 'PB2 무시됨', c: C.orange, b: 1 }, { t: 5, label: '정지' }, { t: 7, label: '이제 켜짐' }] }));
    } },

  l2_quiz3: { cap: '선입력 우선 — 퀴즈 버저 3인. 먼저 누른 사람의 Ry 가 켜지면 그 b접점이 나머지 두 줄을 끊는다',
    cards: ['선입력 우선 — 먼저 누른 사람만'],
    draw: function () {
      var s = '', P = 50, N = 400, names = [['Ry2-b', 'Ry3-b'], ['Ry1-b', 'Ry3-b'], ['Ry1-b', 'Ry2-b']];
      for (var i = 0; i < 3; i++) s += hl(36 + 150 * i, 236, 82, 98);
      s += bus(50, 160, P, 'P') + bus(50, 350, N, 'N');
      s += col(50, P, 130, [at(90, pb('PB0', 'b'))]) + S.wire([[50, 130], [410, 130]]) + S.dot(50, 130);
      for (i = 0; i < 3; i++) {
        var x = 50 + 150 * i, k = i + 1;
        s += col(x, 130, N, [at(175, pb('PB' + k)), at(260, ct(names[i][0], 'b')), at(310, ct(names[i][1], 'b')), at(365, cl('Ry' + k))]);
        s += col(x + 60, 130, 220, [at(175, ct('Ry' + k + '-a'))]) + S.wire([[x + 60, 220], [x, 220]]) + S.dot(x, 220);
        if (i) s += S.dot(x, 130) + (i < 2 ? S.dot(x, N) : '');
        if (i < 2) s += S.dot(x + 60, 130);
        s += note(x + 22, 365, k + '번', { a: 's' });
      }
      return F.svg(500, 420, s);
    } },

  l2_lastin: { cap: '후입력(신입력) 우선 — 누름 버튼의 b접점(PB2-b · PB1-b)이 상대 줄에 들어가, 나중에 누른 쪽이 앞의 것을 끊고 켜진다',
    cards: ['후입력 우선 — 나중에 누른 쪽이 이긴다'],
    draw: function () {
      return twoRelay({ k: 'b', o: { op: 'push', label: 'PB2-b' } }, { k: 'b', o: { op: 'push', label: 'PB1-b' } },
        '1번 작업', '2번 작업', C.blueL);
    } },

  l2_toggle: { cap: '교번 회로(릴레이 3개) — Ry1 = 지금 상태(출력) · Ry2 = 누르기 전 상태 기억 · Ry3 = 끄기 신호. PB1 은 접점을 여러 개 단 누름 버튼',
    cards: ['교번 회로 — 누를 때마다 켜짐 ↔ 꺼짐'],
    draw: function () {
      var s = '', P = 45, N = 430;
      s += bus(40, 478, P, 'P') + bus(40, 315, N, 'N');
      s += col(40, P, N, [at(110, pb('PB1')), at(190, ct('Ry2-a')), at(390, cl('Ry3'))]);
      s += col(150, P, N, [at(110, pb('PB1')), at(190, ct('Ry2-b', 'b')), at(390, cl('Ry1'))]) + S.dot(150, P) + S.dot(150, N);
      s += col(225, P, 240, [at(110, ct('Ry1-a')), at(190, ct('Ry3-b', 'b'))]) + S.dot(225, P) + S.wire([[225, 240], [150, 240]]) + S.dot(150, 240);
      s += col(315, P, N, [at(110, pb('PB1-b', 'b')), at(190, ct('Ry1-a')), at(390, cl('Ry2'))]) + S.dot(315, P);
      s += col(408, P, 255, [at(95, ct('Ry2-a')), at(190, pb('PB1'))]) + S.dot(408, P);
      s += par(408, 478, 140, 235, [at(190, ct('Ry1-a'))]);
      s += S.wire([[408, 255], [315, 255]]) + S.dot(315, 255);
      s += note(64, 390, '끄기', { a: 's' }) + note(174, 390, '출력', { a: 's' }) + note(339, 390, '기억', { a: 's' });
      return F.svg(545, 450, s);
    } },

  l2_toggle_chart: { cap: '교번 회로 타임차트 — PB1 을 한 번 누를 때마다 Ry1(출력)이 켜짐 → 꺼짐 → 켜짐으로 바뀐다',
    draw: function () {
      return F.svg(480, 230, chart(14, 20, 460, [
        { n: 'PB1', hi: [[1, 2], [4, 5], [7, 8]] }, { n: 'Ry1 출력', hi: [[1, 4], [7, 10]], fill: C.redL, c: C.red },
        { n: 'Ry2 기억', hi: [[2, 5], [8, 10]], fill: C.grayL }, { n: 'Ry3 끄기', hi: [[4, 5]], fill: C.orangeL, c: C.orange }
      ], 10.5, { lw: 84, marks: [{ t: 1, label: '1번째' }, { t: 4, label: '2번째' }, { t: 7, label: '3번째' }] }));
    } },

  l2_prio_chart: { cap: '선입력 우선과 후입력 우선 — PB1 을 먼저, PB2 를 나중에 눌렀을 때',
    draw: function () {
      var s = chart(14, 20, 460, [
        { n: 'PB1', hi: [[1, 1.7]] }, { n: 'PB2', hi: [[4, 4.7]] },
        { n: '선입력 Ry1', hi: [[1, 10]], fill: C.redL, c: C.red }, { n: '선입력 Ry2', hi: [] },
        { n: '후입력 Ry1', hi: [[1, 4]], fill: C.redL, c: C.red }, { n: '후입력 Ry2', hi: [[4, 10]], fill: C.greenL, c: C.green }
      ], 10.5, { lw: 100, marks: [{ t: 1, label: 'PB1' }, { t: 4, label: 'PB2' }] });
      s += F.line(20, 98, 470, 98, { c: C.edge, w: 1 }) + F.line(20, 174, 470, 174, { c: C.edge, w: 1 });
      return F.svg(480, 290, s);
    } },

  /* ════════ Ⅷ. 타이머 회로 ════════ */
  l2_timer_contacts: { cap: '타이머 코일과 한시 접점 넷 — 반원(낙하산)의 방향으로 ON 딜레이 · OFF 딜레이를 가른다',
    cards: ['타이머 — 코일과 한시 접점'],
    draw: function () {
      var s = '';
      s += F.t(130, 34, 'ON 딜레이\n한시 동작 순시 복귀', { a: 'm', size: 14, b: 1, c: C.blue });
      s += F.t(330, 34, 'OFF 딜레이\n순시 동작 한시 복귀', { a: 'm', size: 14, b: 1, c: C.green });
      [[80, 'a', 'timer'], [180, 'b', 'timer'], [280, 'a', 'timerOff'], [380, 'b', 'timerOff']].forEach(function (c) {
        s += S.wire([[c[0], 85], [c[0], 110]]) + S.contact(c[0], 130, { type: c[1], op: c[2], label: 'T-' + c[1] }) + S.wire([[c[0], 150], [c[0], 175]]);
        s += F.t(c[0], 200, c[1] + '접점', { a: 'm', size: 14 });
      });
      s += S.wire([[470, 85], [470, 110]]) + S.coil(470, 130, { label: 'T' }) + S.wire([[470, 150], [470, 175]]);
      s += F.t(470, 200, '코일', { a: 'm', size: 14 });
      s += F.line(230, 70, 230, 210, { c: C.edge, w: 1 }) + F.line(430, 70, 430, 210, { c: C.edge, w: 1 });
      s += note(250, 240, '코일에 전기가 들어간 뒤(여자) · 끊긴 뒤(소자) 설정 시간만큼 기다리는 쪽이 다르다', { a: 'm' });
      return F.svg(510, 260, s);
    } },

  l2_timer_chart2: { cap: '같은 타이머 코일 — ON 딜레이 접점은 늦게 붙고 바로 떨어지고, OFF 딜레이 접점은 바로 붙고 늦게 떨어진다',
    draw: function () {
      return F.svg(480, 190, chart(14, 20, 460, [
        { n: 'T 코일', hi: [[2, 7]], fill: C.grayL },
        { n: 'ON 딜레이 a', hi: [[4, 7]], fill: C.blueL, c: C.blue },
        { n: 'OFF 딜레이 a', hi: [[2, 9]], fill: C.greenL, c: C.green }
      ], 10.5, { lw: 110, marks: [{ t: 2, label: '여자' }, { t: 4, label: '+설정 시간' }, { t: 7, label: '소자' }, { t: 9, label: '+설정 시간' }] }));
    } },

  l2_delay: { cap: '지연 동작 회로 — PB1 을 누르면 Ry 가 자기 유지하고 T 가 시간을 센다. 설정 시간 뒤 T-a 가 붙어 RL 이 켜진다',
    cards: ['지연 동작 회로 — 늦게 켜진다'],
    draw: function () { return mkDelay('ks'); } },

  l2_oneshot: { cap: '일정 시간 동작 회로 — PB1 을 누르면 곧바로 RL 이 켜지고, 설정 시간 뒤 T-b 가 열려 Ry 의 자기 유지가 풀린다',
    cards: ['일정 시간 동작 회로 — 바로 켜지고 저절로 꺼진다'],
    draw: function () { return mkOneshot('ks'); } },

  l2_oneshot_vs_off: { cap: '일정 시간 동작(켠 뒤 t초만) ≠ OFF 딜레이(끈 뒤 t초 더) — 시계를 언제부터 세는지가 다르다',
    cards: ['⚠ 일정 시간 동작 ≠ OFF 딜레이'],
    draw: function () {
      return F.svg(480, 230, chart(14, 20, 460, [
        { n: 'PB1 누름', hi: [[1, 1.6]] }, { n: '일정 시간 RL', hi: [[1, 4]], fill: C.orangeL, c: C.orange },
        { n: 'Ry 운전', hi: [[1, 6]], fill: C.grayL }, { n: 'OFF 딜레이 RL', hi: [[1, 9]], fill: C.greenL, c: C.green }
      ], 11, { lw: 120, marks: [{ t: 1, label: '켬' }, { t: 4, label: '켠 뒤 3초', c: C.orange, b: 1 }, { t: 6, label: '끔' }, { t: 9, label: '끈 뒤 3초', c: C.green, b: 1 }] }));
    } },

  l2_offdelay: { cap: 'OFF 딜레이 회로 — 운전 중엔 RL 이 켜져 있고, PB0 으로 끈 뒤에도 설정 시간만큼 더 켜져 있다가 꺼진다',
    cards: ['OFF 딜레이 회로 — 끈 뒤에 조금 더'],
    draw: function () {
      var s = hl(340, 158, 82, 44, C.greenL), P = 50, N = 370;
      s += bus(80, 370, P, 'P') + bus(80, 370, N, 'N');
      s += runLine(80, P, N, 'ks');
      s += col(250, P, N, [at(180, ct('Ry-a')), at(320, cl('T'))]) + S.dot(250, P) + S.dot(250, N);
      s += col(370, P, N, [at(180, ct('T-a', 'a', 'timerOff')), at(320, lp('RL'))]);
      s += note(240, 388, 'T = OFF 딜레이형', { a: 'm' }) + note(380, 388, '끈 뒤 t초 더', { a: 'm' });
      return F.svg(460, 400, s);
    } },

  l2_flicker: { cap: '플리커 회로 — T1 이 시간을 다 세면 YL 이 켜지고 T2 가 세기 시작, T2 가 다 세면 T2-b 가 T1 을 끊어 YL 이 꺼진다. 이것이 되풀이된다',
    cards: ['플리커 회로 — 깜박깜박 되풀이'],
    draw: function () {
      var s = '', P = 50, N = 370;
      s += bus(60, 450, P, 'P') + bus(60, 450, N, 'N');
      s += runLine(60, P, N, 'ks');
      s += col(230, P, N, [at(110, ct('Ry-a')), at(200, ct('T2-b', 'b', 'timer')), at(320, cl('T1'))]) + S.dot(230, P) + S.dot(230, N);
      s += col(340, P, N, [at(200, ct('T1-a', 'a', 'timer')), at(320, cl('T2'))]) + S.dot(340, P) + S.dot(340, N);
      s += col(450, P, N, [at(200, ct('T1-a', 'a', 'timer')), at(320, lp('YL', 'yellow'))]);
      s += note(450, 388, '경광등', { a: 'm' });
      return F.svg(500, 400, s);
    } },

  l2_timer4_chart: { cap: '타이머 회로 넷 한눈에(설정 3초) — 지연 동작 · 일정 시간 동작 · OFF 딜레이 · 플리커',
    cards: ['정리 — 타이머 회로 넷 한눈에'],
    draw: function () {
      return F.svg(500, 260, chart(14, 20, 480, [
        { n: 'Ry 운전', hi: [[1, 7]], fill: C.grayL },
        { n: '지연 동작', hi: [[4, 7]], fill: C.blueL, c: C.blue },
        { n: '일정 시간', hi: [[1, 4]], fill: C.orangeL, c: C.orange },
        { n: 'OFF 딜레이', hi: [[1, 10]], fill: C.greenL, c: C.green },
        { n: '플리커', hi: [[2.5, 4], [5.5, 7]], fill: C.yellowL }
      ], 11, { lw: 96, marks: [{ t: 1, label: 'PB1' }, { t: 4, label: '+3초' }, { t: 7, label: 'PB0' }, { t: 10, label: '+3초' }] }));
    } },

  /* ════════ Ⅸ. 전동기 제어 ════════ */
  l2_main_aux: { cap: '주회로와 보조회로 — 왼쪽 굵은 길(R·S·T → MCCB → MC 주접점 → THR → M)은 모터의 힘, 오른쪽 가는 길은 MC 코일을 켜고 끄는 신호',
    cards: ['주회로와 보조회로 — 힘의 길과 신호의 길'],
    draw: function () {
      var s = '', xs = [50, 80, 110];
      s += hl(18, 18, 180, 395, C.blueL) + hl(214, 18, 290, 395, C.greenL);
      xs.forEach(function (x, i) {
        s += F.t(x, 32, 'RST'[i], { a: 'm', size: 15, b: 1 });
        s += S.wire([[x, 44], [x, 150]]) + S.contact(x, 170, {}) + S.wire([[x, 190], [x, 230]]) +
             S.coil(x, 250, { kind: 'thr', r: 9 }) + S.wire([[x, 270], [x, 300]]);
      });
      s += F.box(34, 74, 92, 28, { fill: C.grayL, label: 'MCCB', size: 13 });
      s += F.line(36, 165, 112, 165, { dash: '3 3', w: 1, c: C.sub });
      s += F.t(124, 170, 'MC 주접점', { a: 's', size: 13, b: 1 }) + F.t(124, 250, 'THR', { a: 's', size: 13, b: 1 });
      s += S.wire([[50, 300], [64, 324]]) + S.wire([[80, 300], [80, 318]]) + S.wire([[110, 300], [96, 324]]);
      s += F.circle(80, 345, 27, { fill: '#fff', w: 2.2 }) + F.t(80, 340, 'M', { a: 'm', size: 16, b: 1 }) + F.t(80, 357, '3~', { a: 'm', size: 11, c: C.sub });
      s += F.t(108, 400, '주회로', { a: 'm', size: 15, b: 1, c: C.blue });
      var P = 55, N = 380;
      s += bus(260, 430, P, 'P') + bus(260, 430, N, 'N');
      s += col(260, P, N, [at(100, { k: 'b', o: { op: 'thr', label: 'THR-b' } }), at(155, pb('PB0', 'b')), at(240, pb('PB1')), at(335, cl('MC'))]);
      s += par(260, 330, 195, 285, [at(240, ct('MC-a'))]);
      s += col(430, P, N, [at(240, ct('MC-a')), at(335, lp('RL'))]);
      s += F.t(330, 400, '보조회로 · 표시회로', { a: 'm', size: 15, b: 1, c: C.green });
      s += F.route([[244, 335], [205, 335], [205, 185], [128, 185]], { c: C.orange, w: 1.4, dash: '5 4', head: 9 });
      s += F.t(200, 300, '코일이\n주접점을\n움직인다', { a: 'e', size: 12, c: C.orange });
      return F.svg(520, 420, s);
    } },

  l2_motor3: { cap: '3상 유도 전동기 — 세 상의 전류가 고정자에 도는 자계를 만들고, 회전자가 그 뒤를 조금 늦게(슬립) 따라 돈다',
    cards: ['3상 유도 전동기 — 도는 자계를 따라 돈다'],
    draw: function () {
      var s = '', cx = 120, cy = 130;
      s += F.circle(cx, cy, 92, { fill: C.grayL, w: 2 }) + F.circle(cx, cy, 62, { fill: '#fff', w: 1.6 });
      [[-90, 'U'], [30, 'V'], [150, 'W']].forEach(function (a) {
        var r = a[0] * Math.PI / 180, x = cx + 77 * Math.cos(r), y = cy + 77 * Math.sin(r);
        s += F.circle(x, y, 13, { fill: C.blueL, c: C.blue, w: 1.6 }) + F.t(x, y, a[1], { a: 'm', size: 13, b: 1, c: C.blue, halo: false });
      });
      s += F.circle(cx, cy, 34, { fill: C.orangeL, c: C.orange, w: 1.6, label: '회전자', size: 13 });
      s += F.path('M ' + (cx + 48) + ' ' + (cy - 14) + ' A 50 50 0 0 1 ' + (cx + 14) + ' ' + (cy + 48), { c: C.red, w: 2 });
      s += F.arrow(cx + 20, cy + 46, cx + 6, cy + 50, { c: C.red, head: 9, w: 2 });
      s += F.t(cx, 238, '고정자(코일 U · V · W)', { a: 'm', size: 13, c: C.sub });
      var tx = 250;
      s += F.t(tx, 60, '① 3상 전류를 흘리면', { size: 15 }) + F.t(tx, 95, '② 고정자에 도는 자계', { size: 15 }) +
           F.t(tx + 22, 118, '(회전 자계)', { size: 13, c: C.sub }) + F.t(tx, 150, '③ 회전자가 끌려 돈다', { size: 15 }) +
           F.t(tx, 185, '④ 자계보다 조금 늦게', { size: 15 }) + F.t(tx + 22, 208, '→ 이 차이가 슬립', { size: 13, c: C.sub });
      return F.svg(480, 260, s);
    } },

  l2_start_stop: { cap: '전동기 기동 · 정지 · 과부하 보호 — 과부하면 THR 이 트립해 THR-b 가 열려 MC 가 떨어지고, THR-a 로 YL 이 켜진다',
    cards: ['기동 · 정지 · 과부하 보호 — MC 와 THR'],
    draw: function () {
      var s = '', P = 50, N = 370;
      s += bus(60, 425, P, 'P') + bus(60, 425, N, 'N');
      s += col(60, P, N, [at(95, { k: 'b', o: { op: 'thr', label: 'THR-b' } }), at(150, pb('PB0', 'b')), at(230, pb('PB1')), at(330, cl('MC'))]);
      s += par(60, 130, 190, 270, [at(230, ct('MC-a'))]);
      s += col(240, P, N, [at(230, ct('MC-a')), at(330, lp('RL'))]) + S.dot(240, P) + S.dot(240, N);
      s += col(330, P, N, [at(230, ct('MC-b', 'b')), at(330, lp('GL', 'green'))]) + S.dot(330, P) + S.dot(330, N);
      s += col(425, P, N, [at(230, { k: 'a', o: { op: 'thr', label: 'THR-a' } }), at(330, lp('YL', 'yellow'))]);
      s += note(240, 390, '운전', { a: 'm' }) + note(330, 390, '정지', { a: 'm' }) + note(425, 390, '과부하', { a: 'm' });
      return F.svg(500, 405, s);
    } },

  l2_fwdrev_main: { cap: '정역 운전 주회로 — MC1 은 R·S·T 를 그대로, MC2 는 R 과 T 를 바꿔 모터에 넣는다(두 선 바꾸기)',
    cards: ['정역 운전 — 두 선을 바꾼다'],
    draw: function () {
      var s = '', O = { c: C.orange, w: 2.6 };
      [70, 100, 130].forEach(function (x, i) { s += F.t(x, 26, 'RST'[i], { a: 'm', size: 15, b: 1 }); });
      /* MC1 — 그대로 */
      [70, 100, 130].forEach(function (x) { s += S.wire([[x, 38], [x, 140]]) + S.contact(x, 160, {}) + S.wire([[x, 180], [x, 280]]); });
      s += F.line(56, 155, 132, 155, { dash: '3 3', w: 1, c: C.sub }) + F.t(50, 160, 'MC1', { a: 'e', size: 14, b: 1 });
      /* MC2 — R · T 바꿈 */
      s += F.line(70, 70, 320, 70, O) + F.line(320, 70, 320, 140, O) + S.dot(70, 70);
      s += S.wire([[100, 85], [290, 85], [290, 140]]) + S.dot(100, 85);
      s += F.line(130, 100, 260, 100, O) + F.line(260, 100, 260, 140, O) + S.dot(130, 100);
      [260, 290, 320].forEach(function (x) { s += S.contact(x, 160, {}); });
      s += F.line(246, 155, 322, 155, { dash: '3 3', w: 1, c: C.sub }) + F.t(336, 160, 'MC2', { a: 's', size: 14, b: 1 });
      s += F.line(260, 180, 260, 215, O) + F.line(260, 215, 70, 215, O) + S.dot(70, 215);
      s += S.wire([[290, 180], [290, 230], [100, 230]]) + S.dot(100, 230);
      s += F.line(320, 180, 320, 245, O) + F.line(320, 245, 130, 245, O) + S.dot(130, 245);
      [70, 100, 130].forEach(function (x) { s += S.coil(x, 300, { kind: 'thr', r: 9 }) + S.wire([[x, 320], [x, 335]]); });
      s += F.t(146, 300, 'THR', { a: 's', size: 13, b: 1 });
      s += S.wire([[70, 335], [84, 356]]) + S.wire([[130, 335], [116, 356]]) + S.wire([[100, 335], [100, 350]]);
      s += F.circle(100, 377, 27, { fill: '#fff', w: 2.2 }) + F.t(100, 372, 'M', { a: 'm', size: 16, b: 1 }) + F.t(100, 389, '3~', { a: 'm', size: 11, c: C.sub });
      s += F.t(350, 215, 'MC2 쪽은', { a: 's', size: 14, c: C.orange, b: 1 }) + F.t(350, 236, 'R ↔ T 바꿈', { a: 's', size: 14, c: C.orange, b: 1 });
      s += note(350, 262, '→ 거꾸로 돈다', { a: 's' });
      return F.svg(480, 420, s);
    } },

  l2_fwdrev_ctrl: { cap: '정역 운전 보조회로 — 정회전 MC1 · 역회전 MC2 가 각자 자기 유지하고, 서로의 b접점(MC2-b · MC1-b)으로 인터록',
    cards: ['정역 보조회로 — 자기 유지 + 인터록'],
    draw: function () {
      var s = '', P = 45, N = 410;
      s += hl(36, 293, 82, 44) + hl(261, 293, 82, 44);
      s += bus(50, 150, P, 'P') + bus(50, 275, N, 'N');
      s += col(50, P, 180, [at(85, { k: 'b', o: { op: 'thr', label: 'THR-b' } }), at(140, pb('PB0', 'b'))]);
      s += S.wire([[50, 180], [345, 180]]) + S.dot(50, 180);
      s += col(50, 180, N, [at(225, pb('PB1')), at(315, ct('MC2-b', 'b')), at(370, cl('MC1'))]);
      s += col(120, 180, 270, [at(225, ct('MC1-a'))]) + S.wire([[120, 270], [50, 270]]) + S.dot(50, 270) + S.dot(120, 180);
      s += col(275, 180, N, [at(225, pb('PB2')), at(315, ct('MC1-b', 'b')), at(370, cl('MC2'))]) + S.dot(275, 180);
      s += col(345, 180, 270, [at(225, ct('MC2-a'))]) + S.wire([[345, 270], [275, 270]]) + S.dot(275, 270);
      s += note(74, 370, '정회전', { a: 's' }) + note(299, 370, '역회전', { a: 's' });
      return F.svg(430, 430, s);
    } },

  l2_ydelta_main: { cap: 'Y 결선과 Δ 결선 — Y 로 걸면 코일마다 전압이 낮아져 기동 전류가 Δ 의 약 1/3 로 준다. 다 돌면 Δ 로 바꿔 제 힘을 낸다',
    cards: ['Y-Δ 기동 — 약하게 출발해 힘껏 달린다'],
    draw: function () {
      var s = '', cx = 115, cy = 140, r = 70;
      s += F.t(cx, 30, 'Y 결선 — 기동', { a: 'm', size: 15, b: 1, c: C.blue });
      [-90, 30, 150].forEach(function (a) {
        var t = a * Math.PI / 180, x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
        s += coilSeg(cx, cy, x, y) + F.circle(x, y, 4, { fill: C.ink, c: C.ink, w: 1 });
      });
      s += F.circle(cx, cy, 4, { fill: C.ink, c: C.ink, w: 1 }) + note(cx, cy + 46, '중성점', { a: 'm' });
      var dx = 360, dy = 150, R = 72, pts = [-90, 30, 150].map(function (a) { var t = a * Math.PI / 180; return [dx + R * Math.cos(t), dy + R * Math.sin(t)]; });
      s += F.t(dx, 30, 'Δ 결선 — 운전', { a: 'm', size: 15, b: 1, c: C.green });
      for (var i = 0; i < 3; i++) { var p = pts[i], q = pts[(i + 1) % 3]; s += coilSeg(p[0], p[1], q[0], q[1], C.greenL); }
      pts.forEach(function (p) { s += F.circle(p[0], p[1], 4, { fill: C.ink, c: C.ink, w: 1 }); });
      s += F.arrow(205, 140, 268, 140, { c: C.orange, w: 2 }) + F.t(236, 122, 'T 설정 시간 뒤', { a: 'm', size: 12, c: C.orange, b: 1 });
      s += F.t(cx, 245, '기동 전류 ≈ Δ 의 1/3', { a: 'm', size: 14, b: 1 });
      s += F.t(dx, 245, '정격 전압 · 제 힘', { a: 'm', size: 14, b: 1 });
      return F.svg(480, 270, s);
    } },

  l2_ydelta_ctrl: { cap: 'Y-Δ 기동 보조회로 — PB1 → MC · MCY 로 Y 기동, T 가 설정 시간을 다 세면 T-b 가 MCY 를 끊고 T-a 가 MCΔ 를 넣는다. MCY · MCΔ 는 서로 인터록',
    cards: ['Y-Δ 보조회로 — 타이머가 바꿔 준다'],
    draw: function () {
      var s = '', P = 45, N = 440;
      s += hl(286, 326, 86, 44) + hl(396, 326, 86, 44);
      s += bus(50, 150, P, 'P') + bus(50, 420, N, 'N');
      s += col(50, P, 180, [at(85, { k: 'b', o: { op: 'thr', label: 'THR-b' } }), at(140, pb('PB0', 'b'))]);
      s += S.wire([[50, 180], [210, 180]]) + S.dot(50, 180);
      s += col(50, 180, N, [at(225, pb('PB1')), at(400, cl('MC'))]);
      s += col(115, 180, 270, [at(225, ct('MC-a'))]) + S.wire([[115, 270], [50, 270]]) + S.dot(50, 270) + S.dot(115, 180);
      s += col(210, 180, N, [at(225, ct('MC-a')), at(400, cl('T'))]) + S.dot(210, N);
      s += S.wire([[210, 260], [420, 260]]) + S.dot(210, 260);
      s += col(310, 260, N, [at(300, ct('T-b', 'b', 'timer')), at(348, ct('MCΔ-b', 'b')), at(400, cl('MCY'))]) + S.dot(310, 260) + S.dot(310, N);
      s += col(420, 260, N, [at(300, ct('T-a', 'a', 'timer')), at(348, ct('MCY-b', 'b')), at(400, cl('MCΔ'))]);
      s += note(74, 400, '주', { a: 's' }) + note(334, 400, 'Y', { a: 's' }) + note(444, 400, 'Δ', { a: 's' });
      return F.svg(500, 460, s);
    } },

  /* ════════ Ⅹ. 응용 회로 ════════ */
  l2_conveyor_pic: { cap: '컨베이어 두 대 — 물건은 C2(넣는 쪽) → C1(받는 쪽)으로 간다. 켤 때는 받는 쪽부터, 끌 때는 넣는 쪽부터',
    draw: function () {
      var s = '';
      function belt(x, y, w, name) {
        return F.box(x, y, w, 22, { fill: C.grayL, r: 11, w: 1.8 }) + F.circle(x + 11, y + 11, 8, { fill: '#fff', w: 1.4 }) +
          F.circle(x + w - 11, y + 11, 8, { fill: '#fff', w: 1.4 }) + F.t(x + w / 2, y + 40, name, { a: 'm', size: 14, b: 1 });
      }
      s += F.poly([[40, 30], [100, 30], [84, 62], [56, 62]], { close: true, fill: C.yellowL, w: 1.6 }) + note(108, 40, '호퍼', { a: 's' });
      s += belt(40, 72, 190, 'C2 — 넣는 쪽') + belt(230, 128, 190, 'C1 — 받는 쪽');
      s += F.box(130, 56, 16, 16, { fill: C.orangeL, w: 1.2, r: 2 }) + F.box(300, 112, 16, 16, { fill: C.orangeL, w: 1.2, r: 2 });
      s += F.box(432, 120, 36, 40, { fill: '#fff', w: 1.6, r: 3, label: '상자', size: 12 });
      s += F.arrow(160, 64, 205, 64, { c: C.blue, w: 1.6, head: 8 }) + F.arrow(330, 120, 380, 120, { c: C.blue, w: 1.6, head: 8 });
      s += F.t(240, 202, '기동: C1 → C2   ·   정지: C2 → C1', { a: 'm', size: 15, b: 1 });
      return F.svg(480, 222, s);
    } },

  l2_conveyor: { cap: '컨베이어 순차 기동 · 역순 정지 — MC2 줄의 MC1-a 때문에 C1 이 돌아야 C2 가 켜지고, PB01 과 나란한 MC2-a 때문에 C2 가 돌면 C1 을 못 끈다',
    cards: ['컨베이어 — 순차 기동 · 역순 정지'],
    draw: function () { return seqPair('C1 받는 쪽', 'C2 넣는 쪽'); } },

  l2_shuttle_pic: { cap: '리밋 왕복 — 대차가 오른쪽 끝 LS2 에 닿으면 왼쪽으로, 왼쪽 끝 LS1 에 닿으면 다시 오른쪽으로',
    draw: function () {
      var s = '';
      s += F.line(30, 130, 450, 130, { w: 3 }) + F.hatch(30, 132, 420, 10, { gap: 10, c: C.line });
      s += F.box(190, 88, 90, 34, { fill: C.blueL, c: C.blue, w: 1.8, label: '대차', size: 14 });
      s += F.circle(208, 126, 6, { fill: '#fff', w: 1.6 }) + F.circle(262, 126, 6, { fill: '#fff', w: 1.6 });
      [[50, 'LS1', 1], [430, 'LS2', -1]].forEach(function (l) {
        s += F.box(l[0] - 12, 96, 24, 26, { fill: C.grayL, w: 1.4, r: 3 }) + F.line(l[0] + 12 * l[2], 104, l[0] + 30 * l[2], 92, { w: 1.6 }) +
             F.circle(l[0] + 32 * l[2], 90, 4, { fill: '#fff', w: 1.4 }) + F.t(l[0], 160, l[1], { a: 'm', size: 15, b: 1 });
      });
      s += F.arrow(240, 60, 330, 60, { c: C.red, w: 2 }) + F.t(285, 40, 'MC1 → 오른쪽', { a: 'm', size: 13, b: 1, c: C.red });
      s += F.arrow(240, 60, 150, 60, { c: C.green, w: 2 }) + F.t(195, 40, '왼쪽 ← MC2', { a: 'm', size: 13, b: 1, c: C.green });
      return F.svg(480, 180, s);
    } },

  l2_shuttle: { cap: '리밋 왕복 회로 — 운전 Ry 가 켜진 동안 LS1 에 닿으면 MC1(오른쪽), LS2 에 닿으면 MC2(왼쪽). MC1 · MC2 는 서로 인터록',
    cards: ['리밋 왕복 — 끝에 닿으면 되돌아온다'],
    draw: function () {
      var s = '', P = 45, N = 410;
      s += bus(50, 210, P, 'P') + bus(50, 360, N, 'N');
      s += col(50, P, N, [at(90, pb('PB0', 'b')), at(175, pb('PB1')), at(365, cl('Ry'))]);
      s += par(50, 115, 130, 220, [at(175, ct('Ry-a'))]);
      s += col(210, P, 130, [at(90, ct('Ry-a'))]) + S.wire([[210, 130], [425, 130]]);
      s += col(210, 130, N, [at(175, ct('LS1-a', 'a', 'limit')), at(265, ct('LS2-b', 'b', 'limit')), at(315, ct('MC2-b', 'b')), at(365, cl('MC1'))]) + S.dot(210, 130) + S.dot(210, N);
      s += col(275, 130, 220, [at(175, ct('MC1-a'))]) + S.wire([[275, 220], [210, 220]]) + S.dot(210, 220) + S.dot(275, 130);
      s += col(360, 130, N, [at(175, ct('LS2-a', 'a', 'limit')), at(265, ct('LS1-b', 'b', 'limit')), at(315, ct('MC1-b', 'b')), at(365, cl('MC2'))]) + S.dot(360, 130);
      s += col(425, 130, 220, [at(175, ct('MC2-a'))]) + S.wire([[425, 220], [360, 220]]) + S.dot(360, 220);
      s += note(74, 365, '운전', { a: 's' }) + note(234, 365, '오른쪽', { a: 's' }) + note(384, 365, '왼쪽', { a: 's' });
      return F.svg(490, 430, s);
    } },

  l2_heater: { cap: '전열 회로 — 팬(MC1)이 돌 때만 히터(MC2)가 켜지고, 히터가 켜져 있으면 팬을 끌 수 없다. 컨베이어 순차 회로와 같은 꼴',
    cards: ['전열 — 팬이 먼저, 히터는 나중'],
    draw: function () { return seqPair('팬', '히터'); } },

  l2_tank_pic: { cap: '플로트리스 스위치(FLS) — 물에 잠긴 전극으로 물 높이를 안다. E2(하한) 아래로 내려가면 급수, E1(상한)에 닿으면 멈춤',
    draw: function () {
      var s = '';
      s += F.box(60, 150, 180, 92, { fill: C.blueL, c: 'none', r: 0 });
      s += F.poly([[60, 40], [60, 242], [240, 242], [240, 40]], { w: 2.4 });
      [[100, 225, 'E3', 26], [145, 190, 'E2', 36], [190, 95, 'E1', 46]].forEach(function (e) {
        s += F.line(e[0], e[3], e[0], e[1], { w: 2.4, c: C.ink }) + F.line(e[0], e[3], 300, e[3], { w: 1.2, c: C.sub }) +
             F.t(e[0] + 7, e[1] - 6, e[2], { a: 's', size: 13, b: 1 });
      });
      s += F.line(60, 190, 240, 190, { c: C.orange, w: 1, dash: '4 3' }) + F.line(60, 95, 240, 95, { c: C.orange, w: 1, dash: '4 3' });
      s += F.t(250, 95, 'E1 상한 — 닿으면 멈춤', { size: 13, b: 1, c: C.orange }) + F.t(250, 190, 'E2 하한 — 내려가면 급수', { size: 13, b: 1, c: C.orange });
      s += note(250, 222, 'E3 공통(맨 아래)', { a: 's' });
      s += F.box(300, 16, 90, 40, { fill: C.grayL, label: 'FLS', size: 14 });
      s += F.circle(290, 140, 18, { fill: '#fff', w: 1.8, label: '펌프', size: 11 });
      s += F.route([[290, 122], [290, 110], [215, 110], [215, 120]], { c: C.blue, w: 2, head: 8 });
      return F.svg(420, 260, s);
    } },

  l2_tank: { cap: '급수 회로 — 물이 하한 아래면 FLS-b 가 닫혀 펌프 MC 가 돌고, 상한에 닿으면 FLS 가 동작해 FLS-b 가 열린다(하한까지는 FLS 가 스스로 유지)',
    cards: ['급배수 — 플로트리스 스위치로 물탱크'],
    draw: function () {
      var s = hl(52, 158, 82, 44, C.blueL), P = 50, N = 330;
      s += bus(80, 350, P, 'P') + bus(80, 350, N, 'N');
      s += col(80, P, N, [at(100, { k: 'b', o: { op: 'thr', label: 'THR-b' } }), at(180, ct('FLS-b', 'b')), at(280, cl('MC'))]);
      s += col(230, P, N, [at(180, ct('MC-a')), at(280, lp('RL'))]) + S.dot(230, P) + S.dot(230, N);
      s += col(350, P, N, [at(180, ct('MC-b', 'b')), at(280, lp('GL', 'green'))]);
      s += note(104, 280, '펌프', { a: 's' }) + note(230, 350, '급수 중', { a: 'm' }) + note(350, 350, '멈춤', { a: 'm' });
      return F.svg(440, 370, s);
    } },

  l2_alarm: { cap: '경보 회로 — 고장(THR-a)이면 YL 과 부저가 켜진다. 확인 버튼 PB2 를 누르면 Ry 가 자기 유지해 부저만 멈추고, 고장이 풀리면 모두 처음으로',
    cards: ['경보 회로 — 울리고, 확인하면 조용히'],
    draw: function () {
      var s = '', P = 50, N = 360;
      s += bus(60, 160, P, 'P') + bus(60, 270, N, 'N');
      s += col(60, P, 140, [at(95, { k: 'a', o: { op: 'thr', label: 'THR-a' } })]) + S.wire([[60, 140], [340, 140]]) + S.dot(60, 140);
      s += col(60, 140, N, [at(300, lp('YL', 'yellow'))]);
      s += col(170, 140, N, [at(210, ct('Ry-b', 'b')), at(300, { k: 'bz', o: { label: 'BZ' } })]) + S.dot(170, 140) + S.dot(170, N);
      s += col(270, 140, N, [at(210, pb('PB2')), at(300, cl('Ry'))]) + S.dot(270, 140);
      s += col(340, 140, 255, [at(210, ct('Ry-a'))]) + S.wire([[340, 255], [270, 255]]) + S.dot(270, 255);
      s += note(60, 380, '고장 표시', { a: 'm' }) + note(170, 380, '부저', { a: 'm' }) + note(290, 380, '확인 기억', { a: 'm' });
      return F.svg(420, 395, s);
    } },

  /* ════════ Ⅺ. 회로도 읽기와 점검 ════════ */
  l2_ring_vs_ks: { cap: '같은 접점, 두 표기 — 위는 이 도구의 KS 사선 표기, 아래는 졸업고사 회로도의 원형 단자 표기',
    cards: ['두 가지 표기 — 사선과 원형 단자'],
    draw: function () {
      var s = '', xs = [150, 240, 330, 420], heads = ['a접점', 'b접점', '누름 a', '누름 b'];
      var ty = [['a', null], ['b', null], ['a', 'push'], ['b', 'push']];
      xs.forEach(function (x, i) {
        s += F.t(x, 36, heads[i], { a: 'm', size: 14, b: 1 });
        ['ks', 'ring'].forEach(function (st, r) {
          var y = 110 + r * 110;
          s += S.wire([[x, y - 34], [x, y - 20]]) + S.contact(x, y, { type: ty[i][0], op: ty[i][1], style: st }) + S.wire([[x, y + 20], [x, y + 34]]);
        });
      });
      s += F.t(50, 110, 'KS\n사선', { a: 'm', size: 15, b: 1, c: C.blue }) + F.t(50, 220, '원형\n단자', { a: 'm', size: 15, b: 1, c: C.orange });
      s += F.line(20, 165, 450, 165, { c: C.edge, w: 1 }) + F.line(100, 60, 100, 260, { c: C.edge, w: 1 });
      return F.svg(470, 270, s);
    } },

  l2_exam_selfhold: { cap: '졸업고사 형식 자기 유지 회로(원형 단자 표기) — 이 도면은 PB1 이 기동, PB2 가 정지. 정지 버튼은 b접점(평소 붙음)이다',
    cards: ['정지 버튼은 번호 말고 a · b 로 찾는다'],
    draw: function () {
      var s = hl(76, 73, 76, 44, C.yellowL), P = 50, N = 355;
      s += bus(100, 320, P, 'P(+)') + bus(100, 320, N, 'N(−)');
      s += col(100, P, N, [at(95, pb('PB2', 'b')), at(180, pb('PB1')), at(310, cl('Ry'))], 'ring');
      s += par(100, 170, 135, 225, [at(180, ct('Ry-a'))], 'ring');
      s += col(320, P, N, [at(180, ct('Ry-a')), at(310, lp('RL'))], 'ring');
      return F.svg(420, 375, s);
    } },

  l2_exam_interlock: { cap: '졸업고사 형식 인터록 회로(원형 단자 표기) — PB1 → Ry1 · RL, PB2 → Ry2 · GL. 막는 접점은 상대의 b접점',
    cards: ['회로도 → 동작 설명 쓰기'],
    draw: function () {
      var s = '', P = 50, N = 340;
      s += bus(90, 420, P, 'P(+)') + bus(90, 420, N, 'N(−)');
      s += col(90, P, N, [at(105, pb('PB1')), at(195, ct('Ry2-b', 'b')), at(290, cl('Ry1'))], 'ring');
      s += col(200, P, N, [at(105, pb('PB2')), at(195, ct('Ry1-b', 'b')), at(290, cl('Ry2'))], 'ring') + S.dot(200, P) + S.dot(200, N);
      s += col(310, P, N, [at(105, ct('Ry1-a')), at(290, lp('RL'))], 'ring') + S.dot(310, P) + S.dot(310, N);
      s += col(420, P, N, [at(105, ct('Ry2-a')), at(290, lp('GL', 'green'))], 'ring');
      return F.svg(490, 360, s);
    } },

  l2_exam_delay: { cap: '졸업고사 형식 지연 동작 회로(원형 단자 표기) — PB2 정지 · PB1 기동, T-a 는 한시 동작 접점',
    cards: ['타이머 회로도 읽기 — 지연 동작 · 일정 시간 동작'],
    draw: function () { return mkDelay('ring', 'PB2', 'P(+)', 'N(−)'); } },

  l2_exam_oneshot: { cap: '졸업고사 형식 일정 시간 동작 회로(원형 단자 표기) — T-b 가 열려 자기 유지를 푸는 것이 핵심',
    cards: ['타이머 회로도 읽기 — 지연 동작 · 일정 시간 동작'],
    draw: function () { return mkOneshot('ring', 'P(+)', 'N(−)'); } },

  l2_chart_howto: { cap: '타임차트 그리는 순서 — ① 버튼 누른 때에 세로 점선 ② 버튼 줄 ③ 코일 줄(자기 유지면 정지까지) ④ 타이머 접점은 설정 시간만큼 밀어서',
    cards: ['타임차트 그리기 — 세로 점선부터'],
    draw: function () {
      return F.svg(480, 270, chart(14, 20, 460, [
        { n: 'PB1 기동', hi: [[1, 1.6]] }, { n: 'PB2 정지', hi: [[7, 7.6]], fill: C.grayL },
        { n: 'Ry', hi: [[1, 7]], fill: C.redL, c: C.red }, { n: 'T 코일', hi: [[1, 7]], fill: C.grayL },
        { n: 'RL', hi: [[4, 7]], fill: C.redL, c: C.red }
      ], 10.5, { lw: 90, marks: [{ t: 1, label: '① 누름' }, { t: 4, label: '④ +설정 시간', c: C.orange, b: 1 }, { t: 7, label: '정지' }] }));
    } },

  l2_wire_numbers: { cap: '선 번호 — 전기적으로 이어진 한 덩어리 전선에 같은 번호를 붙인다. 배선할 때 · 점검할 때 이 번호로 찾는다',
    cards: ['배선 순서 — 주회로 먼저, 번호 붙여서'],
    draw: function () {
      var s = '', P = 50, N = 320;
      function tag(x, y, k) { return F.box(x - 12, y - 11, 24, 22, { fill: '#fff', c: C.blue, w: 1.6, r: 5, label: k, size: 13, lc: C.blue }); }
      s += bus(90, 320, P, 'P') + bus(90, 320, N, 'N');
      s += col(90, P, N, [at(95, pb('PB0', 'b')), at(180, pb('PB1')), at(275, cl('Ry'))]);
      s += par(90, 160, 135, 225, [at(180, ct('Ry-a'))]);
      s += col(320, P, N, [at(180, ct('Ry-a')), at(275, lp('RL'))]);
      s += tag(205, P, '1') + tag(125, 135, '2') + tag(125, 225, '3') + tag(320, 228, '4') + tag(205, N, '5');
      s += note(205, 345, '같은 번호 = 한 덩어리 전선', { a: 'm' });
      return F.svg(420, 360, s);
    } },

  l2_tester: { cap: '모의 측정값 해석 — 도통은 전원을 격리하고 무전압이 확인된 회로에서만 확인한다. 오른쪽은 제공된 전압 기록이다.',
    cards: ['테스터로 점검 — 도통과 모의 전압 기록'],
    draw: function () {
      var s = '';
      function meter(x, y, val, mode) {
        return F.box(x, y, 84, 108, { fill: C.yellowL, w: 1.8, r: 10 }) + F.box(x + 10, y + 10, 64, 32, { fill: '#e5f0e0', w: 1.2, r: 4, label: val, size: 15 }) +
          F.circle(x + 42, y + 70, 16, { fill: '#fff', w: 1.4 }) + F.t(x + 42, y + 70, mode, { a: 'm', size: 12, b: 1, halo: false });
      }
      s += F.t(128, 26, '① 무전압 확인 후 도통', { a: 'm', size: 15, b: 1, c: C.blue });
      s += S.wire([[70, 60], [70, 110]]) + S.contact(70, 130, { type: 'a', op: 'push', on: true, label: 'PB1' }) + S.wire([[70, 150], [70, 200]]);
      s += meter(150, 76, '0 Ω 삐', 'Ω');
      s += F.path('M 150 104 C 120 96 100 104 70 104', { c: C.red, w: 1.8 }) + F.circle(70, 104, 3.5, { fill: C.red, c: C.red, w: 1 });
      s += F.path('M 150 170 C 120 176 100 158 70 158', { c: C.ink, w: 1.8 }) + F.circle(70, 158, 3.5, { fill: C.ink, c: C.ink, w: 1 });
      s += note(128, 250, '누르면 0 Ω에 가까움 → 도통', { a: 'm', c: C.ink });
      s += F.line(262, 20, 262, 270, { c: C.edge, w: 1 });
      s += F.t(392, 26, '② 모의 전압 기록', { a: 'm', size: 15, b: 1, c: C.green });
      s += bus(310, 360, 56, 'P') + bus(310, 360, 225, 'N');
      s += col(320, 56, 225, [at(100, pb('PB0', 'b')), at(180, cl('Ry'))]);
      s += meter(410, 76, '24 V', 'V');
      s += F.path('M 410 130 C 380 130 350 140 320 140', { c: C.red, w: 1.8 }) + F.circle(320, 140, 3.5, { fill: C.red, c: C.red, w: 1 });
      s += F.path('M 410 170 C 385 172 375 225 350 225', { c: C.ink, w: 1.8 }) + F.circle(350, 225, 3.5, { fill: C.ink, c: C.ink, w: 1 });
      s += note(392, 250, 'PB0 뒤 24 V → 접점이 닫힘', { a: 'm', c: C.ink });
      return F.svg(510, 270, s);
    } },

  l2_trouble: { cap: '안 움직일 때 — 전원에서 부하까지 신호가 흐르는 순서대로 짚으면 어디까지 정상인지 드러난다',
    cards: ['안 움직일 때 — 순서대로 짚는다'],
    draw: function () {
      var s = '', items = [['① 전원', 'MCCB · 퓨즈'], ['② THR', '트립했나'], ['③ 정지 버튼', 'b접점 붙었나'],
        ['④ 기동 · 유지', '버튼 · Ry-a'], ['⑤ 코일', '딸깍 소리'], ['⑥ 주접점 · 부하', '모터 · 램프']];
      items.forEach(function (it, i) {
        var x = 18 + (i % 3) * 165, y = i < 3 ? 30 : 140;
        s += F.box(x, y, 145, 64, { fill: i < 3 ? C.blueL : C.greenL, w: 1.6 });
        s += F.t(x + 72, y + 22, it[0], { a: 'm', size: 15, b: 1, halo: false }) + F.t(x + 72, y + 45, it[1], { a: 'm', size: 13, c: C.sub, halo: false });
        if (i % 3 < 2) s += F.arrow(x + 147, y + 32, x + 163, y + 32, { head: 8, w: 1.6 });
      });
      s += F.route([[420, 94], [420, 117], [90, 117], [90, 138]], { head: 8, w: 1.6 });
      return F.svg(520, 220, s);
    } },

  l2_loto: { cap: '전기 작업 전 안전 조치 예 — 잠금·표지는 재투입을 막는다. 담당자가 잔류전하를 방전하고 무전압을 확인한다.',
    cards: ['안전 — 손대기 전에 LOTO'],
    draw: function () {
      var s = '', st = [['① 확인', '모든 전원'], ['② 차단', '전원 분리'], ['③ 잠금', '표지 부착'], ['④ 방전', '잔류전하'], ['⑤ 검전', '무전압 확인']];
      st.forEach(function (it, i) {
        var x = 14 + i * 101;
        s += F.box(x, 34, 86, 62, { fill: i < 4 ? C.orangeL : C.greenL, w: 1.6 });
        s += F.t(x + 43, 55, it[0], { a: 'm', size: 15, b: 1, halo: false }) + F.t(x + 43, 78, it[1], { a: 'm', size: 13, c: C.sub, halo: false });
        if (i < 4) s += F.arrow(x + 87, 65, x + 100, 65, { head: 7, w: 1.4 });
      });
      s += note(260, 124, '다른 사람이 모르고 켜지 못하게 — 열쇠는 작업자가 가진다', { a: 'm', c: C.ink });
      return F.svg(520, 145, s);
    } },

  l2_relay_to_plc: { cap: '세로 시퀀스도를 옆으로 눕히면 — 왼쪽 · 오른쪽 세로줄 사이에 가로줄이 놓인 모양이 된다. PLC 의 래더가 이 모양이다(다음 단계)',
    cards: ['다음 단계 — PLC 로 옮기면?'],
    draw: function () {
      var s = '', P = 50, N = 280;
      s += bus(60, 200, P, 'P') + bus(60, 200, N, 'N');
      s += col(60, P, N, [at(95, pb('PB0', 'b')), at(170, pb('PB1')), at(248, cl('Ry'))]);
      s += par(60, 120, 130, 210, [at(170, ct('Ry-a'))]);
      s += col(200, P, N, [at(170, ct('Ry-a')), at(248, lp('RL'))]);
      s += F.arrow(234, 100, 270, 100, { c: C.orange, w: 2.2 }) + F.t(252, 80, '눕히면', { a: 'm', size: 13, b: 1, c: C.orange });
      var L = 282, R = 505, H = { dir: 'h' };
      s += S.wire([[L, 50], [L, 250]]) + S.wire([[R, 50], [R, 250]]);
      s += S.wire([[L, 100], [300, 100]]) + S.contact(320, 100, A(H, { type: 'b', op: 'push', label: 'PB0' })) + S.wire([[340, 100], [360, 100]]) +
           S.contact(380, 100, A(H, { type: 'a', op: 'push', label: 'PB1' })) + S.wire([[400, 100], [440, 100]]) +
           S.coil(460, 100, A(H, { label: 'Ry' })) + S.wire([[480, 100], [R, 100]]);
      s += S.wire([[350, 100], [350, 170], [360, 170]]) + S.contact(380, 170, A(H, { type: 'a', label: 'Ry-a' })) +
           S.wire([[400, 170], [420, 170], [420, 100]]) + S.dot(350, 100) + S.dot(420, 100);
      s += S.wire([[L, 225], [360, 225]]) + S.contact(380, 225, A(H, { type: 'a', label: 'Ry-a' })) + S.wire([[400, 225], [440, 225]]) +
           S.coil(460, 225, A(H, { kind: 'lamp', label: 'RL' })) + S.wire([[480, 225], [R, 225]]);
      s += note(120, 300, '세로 그리기', { a: 'm' }) + note(393, 300, '가로로 눕힌 모양 → PLC 래더', { a: 'm' });
      return F.svg(520, 315, s);
    } }
  };
})();
