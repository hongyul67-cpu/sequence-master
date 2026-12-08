/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — sym.js : KS 유접점 기호 그리기 (상자 B)
   배우기 그림(figs1/2.js) · 회로 시뮬레이터(sim.js) · 게임(games.js) · 슬라이드가 **같은 기호**를 쓰도록 한 곳에 둔다.
   전역 이름은 SEQ 하나. (FIG · FIGS · SLIDEFIG 는 공용 fig.js 쪽 이름 — 여기서 만들지 않는다)
   모든 함수는 SVG 조각(문자열)을 돌려준다 → FIG.svg(w,h, …) 나 SEQ.svg(w,h, …) 안에 넣는다.

   ▸ 기호 모양 — 두 가지 표기를 다 그린다 (style)
     'ks'   (기본) 시퀀스·PLC 기초와 같은 규칙 — 사용자가 정한 특성화고 표기
              a접점 = 떨어진 두 선(가동 접점이 비스듬히 열림) + 고정 접점 표시 눈금
              b접점 = 붙은 접점 + 구별용 사선 하나
     'ring' 원형 단자 표기 — 교내 졸업고사 회로도(공조③ img/ckt-1~4)처럼 단자에 작은 원
              a접점 = 두 원 옆에 떨어진 막대 / b접점 = 두 원에 닿은 막대
     「회로도 읽기」 단원에서 두 표기를 나란히 보여 줄 수 있다. 한 그림 안에서는 한 표기만 쓴다.

   ▸ 방향 (dir) — 'v'(기본, 세로 그리기: 위 모선 → 아래 모선) · 'h'(가로 그리기: 왼쪽 → 오른쪽)
     접점의 두 단자는 (x, y-h/2)·(x, y+h/2) [세로] 또는 (x-h/2, y)·(x+h/2, y) [가로]. 기본 h = 40.
     → 전선은 이 두 단자 좌표까지 그리면 딱 붙는다. SEQ.ends(x,y,o) 가 그 좌표를 돌려준다.

   ▸ 쓰는 법
     SEQ.contact(x, y, { type:'a'|'b', on:false, live:false, op:null, style:'ks', dir:'v', h:40,
                         label:'PB1', side:'r' })
        type  : 'a' 평소 열림(NO) · 'b' 평소 닫힘(NC)
        on    : 동작 중인가(버튼을 누름 · 코일이 여자됨 · 타이머 시간 다 됨) → a 는 닫히고 b 는 열린다
        live  : 이 접점에 전류가 흐르는가 → 빨간 선
        op    : 조작부 — null(릴레이 접점) · 'push'(누름 버튼) · 'timer'(한시 동작 순시 복귀, ON 딜레이)
                · 'timerOff'(순시 동작 한시 복귀, OFF 딜레이) · 'limit'(리밋 스위치) · 'thr'(열동 계전기 접점)
        label : 옆에 쓰는 이름(PB1 · Ry-a · MC-b · T-a …). side 'r'(기본)|'l' — 세로면 오른쪽/왼쪽, 가로면 위/아래
                조작부·열린 날은 세로면 왼쪽, 가로면 위쪽에 그려진다
     SEQ.coil(x, y, { kind:'coil', label:'Ry', live:false, lit:false, color:'red', r:16, dir:'v', h:40 })
        kind  : 'coil'(릴레이 · MC · 타이머 코일 — 원 안에 이름) · 'lamp'(표시등 — lit 면 색이 찬다)
                · 'bz'(부저) · 'motor'(전동기 M) · 'thr'(열동 계전기 히터)
        color : 램프 색 'red'(RL · 운전) · 'green'(GL · 정지) · 'yellow'(YL · 경고) · 'white'(WL)
        두 단자는 contact 와 같은 자리(h 길이)라 같은 줄에 그대로 이어 그릴 수 있다.
     SEQ.wire([[x1,y1],[x2,y2],…], live)   전선(꺾은선)
     SEQ.dot(x, y)                         접속점(검은 점)
     SEQ.ends(x, y, o)                     → [[x1,y1],[x2,y2]] 기호의 두 단자 좌표
     SEQ.text(x, y, '글자', {size, c, a, b}) 이름표 (a: 's'|'m'|'e')
     SEQ.svg(w, h, body)                   흰 바탕 <svg> (FIG 가 있으면 FIG.svg 를 그대로 씀)
     SEQ.C                                 색 — ink(선) · live(전류) · sub(보조) · lamp 색들
     SEQ.sample()                          자기 유지 회로 한 장(모양 확인용)

   ▸ 함정
     · 정답이 되는 이름표(label)를 문제 그림에 그리지 말 것 — 문제용은 label 을 비우거나 '?' (정답 유출 3원칙).
     · 크기는 fig.js 규격(폭 480 · 이름표 글자 15~16). h 를 30 아래로 줄이면 조작부가 옆 기호와 겹친다.
   고친 이력
     v1 2026-12-08 (상자 B) 시퀀스·PLC 기초 index.html 의 contactPath()·symSVG() 를 옮겨 와 세로·원형 단자 표기를 더함
   ══════════════════════════════════════════════════════════════ */
var SEQ = (function () {
  'use strict';
  var FC = (window.FIG && window.FIG.C) || {};
  var C = {
    ink:  FC.ink  || '#1f2937',
    sub:  FC.sub  || '#6b7280',
    live: '#dc2626',
    paper:'#ffffff',
    lamp: { red:'#ef4444', green:'#22c55e', yellow:'#facc15', white:'#e5e7eb', blue:'#3b82f6' },
    lampOff: '#ffffff'
  };
  var FONT = "'Malgun Gothic','맑은 고딕','Apple SD Gothic Neo','Noto Sans KR',system-ui,sans-serif";
  var W_LINE = 2.2, W_LIVE = 3;

  function n(v) { return Math.round(v * 10) / 10; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function stroke(live) { return 'stroke="' + (live ? C.live : C.ink) + '" stroke-width="' + (live ? W_LIVE : W_LINE) + '" stroke-linecap="round" fill="none"'; }

  /* 가로 기준 좌표(u: 전류 방향, w: 위쪽이 음수) → 실제 좌표.
     가로: (x+u, y+w) · 세로: 전류가 위→아래이므로 u 가 아래로 → (x + w, y + u)
     즉 가로 그림의 「위쪽」(조작부 · 열린 날)은 세로 그림에서 「왼쪽」으로 간다. 이름표는 기본으로 그 반대쪽(오른쪽). */
  function T(dir, x, y) {
    if (dir === 'h') return function (u, w) { return [n(x + u), n(y + w)]; };
    return function (u, w) { return [n(x + w), n(y + u)]; };
  }
  function L(p, a, b, live, extra) {
    var A = p(a[0], a[1]), B = p(b[0], b[1]);
    return '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + B[0] + '" y2="' + B[1] + '" ' + stroke(live) + (extra || '') + '/>';
  }
  function P(p, pts, live, close) {
    return '<path d="' + pts.map(function (q, i) { var R = p(q[0], q[1]); return (i ? 'L' : 'M') + R[0] + ' ' + R[1]; }).join(' ') +
      (close ? ' Z' : '') + '" ' + stroke(live) + '/>';
  }
  function circ(p, u, w, r, live, fill) {
    var R = p(u, w);
    return '<circle cx="' + R[0] + '" cy="' + R[1] + '" r="' + r + '" ' + stroke(live).replace('fill="none"', 'fill="' + (fill || 'none') + '"') + '/>';
  }
  function arc(p, u1, w1, u2, w2, r, sweep, live) {
    var A = p(u1, w1), B = p(u2, w2);
    return '<path d="M' + A[0] + ' ' + A[1] + ' A' + r + ' ' + r + ' 0 0 ' + sweep + ' ' + B[0] + ' ' + B[1] + '" ' + stroke(live) + '/>';
  }

  function text(x, y, s, o) {
    o = o || {};
    var a = o.a === 'm' ? 'middle' : o.a === 'e' ? 'end' : 'start';
    return '<text x="' + n(x) + '" y="' + n(y) + '" font-family="' + FONT + '" font-size="' + (o.size || 15) + '"' +
      ' font-weight="' + (o.b === false ? 400 : 700) + '" fill="' + (o.c || C.ink) + '" text-anchor="' + a + '">' + esc(s) + '</text>';
  }

  function ends(x, y, o) {
    o = o || {};
    var h = o.h || 40, p = T(o.dir || 'v', x, y);
    return [p(-h / 2, 0), p(h / 2, 0)];
  }

  /* 이름표 자리 — 세로면 오른쪽(r)/왼쪽(l), 가로면 위(r)/아래(l) */
  function labelAt(x, y, o, gap) {
    if (!o.label) return '';
    var dir = o.dir || 'v', side = o.side || 'r', size = o.size || 15;
    if (dir === 'h') return text(x, side === 'l' ? y + gap + size : y - gap, o.label, { a: 'm', size: size });
    return side === 'l' ? text(x - gap, y + size * 0.35, o.label, { a: 'e', size: size })
                        : text(x + gap, y + size * 0.35, o.label, { a: 's', size: size });
  }

  /* ── 접점 ── */
  function contact(x, y, o) {
    o = o || {};
    var type = o.type === 'b' ? 'b' : 'a', on = !!o.on, live = !!o.live, op = o.op || null;
    var h = o.h || 40, H = h / 2, dir = o.dir || 'v', p = T(dir, x, y);
    var closed = (type === 'a') ? on : !on;
    var s = '';
    if ((o.style || 'ks') === 'ring') {
      /* 원형 단자 — 단자 원 두 개(u=±8), 막대는 위쪽(w<0)에 */
      s += L(p, [-H, 0], [-11, 0], live) + L(p, [11, 0], [H, 0], live);
      s += circ(p, -8, 0, 3, live, C.paper) + circ(p, 8, 0, 3, live, C.paper);
      var bw = (type === 'a') ? (closed ? -3 : -8) : (closed ? -3 : -9);   /* 막대 높이: 닿으면 -3 */
      s += L(p, [-11, bw], [11, bw], live);
      if (type === 'b' && !closed) s += '';              /* 떨어진 b 막대 — 그대로 둠 */
      s += opPart(p, op, live, 0, bw, 'ring');
    } else {
      /* KS — 힌지(가동 접점 축)는 u=-H, 고정 접점은 u=+6, 바깥 단자는 u=+H */
      var fix = 6;
      s += '<circle cx="' + p(-H, 0)[0] + '" cy="' + p(-H, 0)[1] + '" r="2" fill="' + (live ? C.live : C.ink) + '"/>';
      s += closed ? L(p, [-H, 0], [fix, 0], live) : L(p, [-H, 0], [2, -13], live);
      s += L(p, [fix, 0], [H, 0], live);
      if (type === 'a') s += L(p, [fix, -6], [fix, 6], live);
      if (type === 'b') s += L(p, [-4, 8], [9, -11], live);
      s += opPart(p, op, live, 2, closed ? 0 : -13, 'ks', H);
    }
    /* 조작부는 위쪽(세로면 왼쪽)에 있다 — 세로 오른쪽 이름표는 가깝게, 조작부 쪽이면 그만큼 띄운다 */
    var gap = dir === 'h' ? (op ? 40 : 20) : ((o.side === 'l') ? (op ? 36 : 18) : 14);
    return '<g class="seq-contact">' + s + labelAt(x, y, o, gap) + '</g>';
  }

  /* 조작부 — bu,bw : 막대(날) 가운데 자리 */
  function opPart(p, op, live, bu, bw, style, H) {
    if (!op) return '';
    var top = bw - 6;                 /* 조작부를 놓을 높이(위쪽이 음수) */
    if (style === 'ks') top = -16;
    switch (op) {
      case 'push':                    /* 누름 버튼 — 막대에서 위로 축 + T 머리 */
        return L(p, [bu, bw], [bu, top - 10], false, ' stroke-dasharray="3 3"') + L(p, [bu - 9, top - 10], [bu + 9, top - 10], false);
      case 'timer':                   /* 한시 동작 순시 복귀(ON 딜레이) — 낙하산(위로 볼록) */
        return arc(p, bu - 10, top - 4, bu + 10, top - 4, 10, (style === 'ks' ? 1 : 1), false) + L(p, [bu, top - 4], [bu, bw], false);
      case 'timerOff':                /* 순시 동작 한시 복귀(OFF 딜레이) — 아래로 볼록 */
        return arc(p, bu - 10, top - 12, bu + 10, top - 12, 10, 0, false) + L(p, [bu, top - 12], [bu, bw], false);
      case 'limit':                   /* 리밋 스위치 — 롤러 달린 레버 */
        return L(p, [bu - 6, bw - 3], [bu - 14, top - 4], false) + circ(p, bu - 16, top - 8, 4, false);
      case 'thr':                     /* 열동 계전기 접점 — 축 + 작은 히터 상자 */
        return L(p, [bu, bw], [bu, top - 4], false, ' stroke-dasharray="3 3"') +
               P(p, [[bu - 8, top - 4], [bu + 8, top - 4], [bu + 8, top - 12], [bu - 8, top - 12]], false, true);
    }
    return '';
  }

  /* ── 코일 · 램프 · 부저 · 전동기 · 히터 ── */
  function coil(x, y, o) {
    o = o || {};
    var kind = o.kind || 'coil', live = !!o.live, r = o.r || 16;
    var h = o.h || 40, H = h / 2, dir = o.dir || 'v', p = T(dir, x, y);
    var s = L(p, [-H, 0], [-r, 0], live) + L(p, [r, 0], [H, 0], live);
    var C0 = p(0, 0);
    if (kind === 'lamp') {
      var fill = o.lit ? (C.lamp[o.color || 'red'] || C.lamp.red) : C.lampOff;
      s += circ(p, 0, 0, r, live, fill);
      if (o.lit) s += '<circle cx="' + C0[0] + '" cy="' + C0[1] + '" r="' + (r + 6) + '" fill="' + fill + '" opacity=".25"/>';
      if (o.cross) s += L(p, [-r * .7, -r * .7], [r * .7, r * .7], live) + L(p, [-r * .7, r * .7], [r * .7, -r * .7], live);
    } else if (kind === 'bz') {
      var A = p(-r, -r * .2), B = p(r, -r * .2);
      s = L(p, [-H, 0], [-r, 0], live) + L(p, [r, 0], [H, 0], live);
      s += P(p, [[-r, -r], [-r, r], [r, r], [r, -r]], live, true);
      s += arc(p, -r * .6, -r, r * .6, -r, r * .6, 1, live);
      void A; void B;
    } else if (kind === 'thr') {
      s = L(p, [-H, 0], [-r, 0], live) + L(p, [r, 0], [H, 0], live);
      s += P(p, [[-r, -r * .8], [r, -r * .8], [r, r * .8], [-r, r * .8]], live, true);
      s += P(p, [[-r, 0], [-r * .6, -6], [-r * .2, 6], [r * .2, -6], [r * .6, 6], [r, 0]], live);
    } else {
      s += circ(p, 0, 0, r, live, o.on ? '#fee2e2' : C.paper);
      if (kind === 'motor') {
        s += text(C0[0], C0[1] + 1, 'M', { a: 'm', size: 15 }) + text(C0[0], C0[1] + 13, '3~', { a: 'm', size: 10, b: false, c: C.sub });
      }
    }
    if (o.label && kind !== 'motor') {
      /* 원 안 글자(코일 · 램프) — 넣을 수 있으면 안에, 길면 옆에 */
      var inside = (kind === 'coil' || kind === 'lamp') && String(o.label).length <= 3 && !o.outside;
      if (inside) s += text(C0[0], C0[1] + 5, o.label, { a: 'm', size: o.label.length >= 3 ? 12 : 14 });
      else s += labelAt(x, y, o, r + 6);
    }
    return '<g class="seq-coil">' + s + '</g>';
  }

  function wire(pts, live) {
    if (!pts || pts.length < 2) return '';
    return '<path d="' + pts.map(function (q, i) { return (i ? 'L' : 'M') + n(q[0]) + ' ' + n(q[1]); }).join(' ') + '" ' +
      stroke(live).replace('stroke-linecap="round"', 'stroke-linecap="round" stroke-linejoin="round"') + '/>';
  }
  function dot(x, y, live) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="3.2" fill="' + (live ? C.live : C.ink) + '"/>'; }

  function svg(w, h, body) {
    if (window.FIG && window.FIG.svg) return window.FIG.svg(w, h, body);
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:' + w + 'px;height:auto">' +
      '<rect width="' + w + '" height="' + h + '" fill="' + C.paper + '"/>' + body + '</svg>';
  }

  /* 모양 확인용 — 자기 유지 회로(정지 우선). B 의 확인 페이지 · 다른 상자의 본보기 */
  function sample(st, style) {
    st = st || {}; style = style || 'ks';
    var on = !!st.ry, top = 40, bot = 300, xL = 140, xR = 300;
    var b = '';
    b += wire([[60, top], [xR, top]], true) + text(40, top + 5, 'P', { a: 'm' });
    b += wire([[60, bot], [xR, bot]], false) + text(40, bot + 5, 'N', { a: 'm' });
    b += wire([[xL, top], [xL, 60]], true) + contact(xL, 80, { type: 'b', op: 'push', on: !!st.stop, live: true, label: 'PB0', style: style });
    b += wire([[xL, 100], [xL, 120]], on || st.start) + dot(xL, 120, on || st.start);
    b += contact(xL, 140, { type: 'a', op: 'push', on: !!st.start, live: on || st.start, label: 'PB1', style: style });
    b += wire([[xL, 120], [xL + 80, 120]], on) + contact(xL + 80, 140, { type: 'a', on: on, live: on, label: 'Ry-a', style: style });
    b += wire([[xL + 80, 160], [xL + 80, 180], [xL, 180]], on) + wire([[xL, 160], [xL, 220]], on) + dot(xL, 180, on);
    b += coil(xL, 240, { label: 'Ry', live: on, on: on }) + wire([[xL, 260], [xL, bot]], false);
    b += wire([[xR, top], [xR, 120]], true) + contact(xR, 140, { type: 'a', on: on, live: on, label: 'Ry-a', style: style });
    b += wire([[xR, 160], [xR, 220]], on) + coil(xR, 240, { kind: 'lamp', label: 'RL', lit: on, color: 'red', live: on }) + wire([[xR, 260], [xR, bot]], false);
    b += dot(xR, top, true);
    return svg(420, 330, b);
  }

  return { C: C, contact: contact, coil: coil, wire: wire, dot: dot, ends: ends, text: text, svg: svg, sample: sample, version: 1 };
})();
