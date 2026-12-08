/* ══════════════════════════════════════════════════════════════
   시퀀스 마스터 — 🎮 게임  (상자 F, 12-08)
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
         // api.fx        — 공용 fx.js (FX.ok · no · burst · banner …). 없을 수 있으니 확인 후 사용
         // api.pushWrong({unit, q, mine, right, ex, fig})  — 오답노트에 한 개 넣기(글자로, fig 는 FIGS 키)
         // api.done({ score:0~100, correct, total, wrong:['틀린 것 글자'…], wrongCards:[{unit,q,mine,right,ex,fig}…], sec })
         //     → 결과 화면(점수·계급·클리어 배너·📤 결과 제출·다시 하기)을 index.html 이 그린다. 한 번만 불림.
         // api.back()    — 게임 목록으로
       }
     });

   ▸ 들어 있는 게임 3종 (작업지시 2-3)
     🔎 symbol — 기호 판별 12판. 홀수 판은 기호 → 이름, 짝수 판은 이름 → 기호(그림 넷 중 고르기).
                 KS 사선 표기 16종 + 원형 단자 표기 a · b(졸업고사 회로도 표기)까지. 헷갈리는 짝(같은 무리)을 먼저 보기로 낸다.
     ⏱️ chart  — 타임차트 예측 8판. 회로와 입력 파형을 보고 출력 X 의 파형을 넷 중 고른다.
                 입력 파형은 판마다 새로 만들고, 정답 · 보기 파형은 아래 sim 함수가 **계산**한다(손으로 그린 답 없음).
                 회로: AND · OR · NAND · NOR · NOT · 정지 우선 · 기동 우선 자기 유지 · 타이머 접점 4종 · 지연 동작 · 일정 시간 동작.
     🛠️ fault  — 고장 찾기 6판. 회로도와 「증상」을 보고 원인을 넷 중 고른다(채점 1회).
                 회로 시뮬레이터(sim.html)의 고장 찾기는 직접 눌러 보며 찾고, 이 게임은 증상 글만 보고 짚는 연습이다.
     · 세 게임 모두 한 문제에 한 번만 고른다(채점 1회) · 고른 뒤 정답과 해설 · FX.ok/no 로 반응 · 콤보.
     · 틀리면 오답노트에 넣는다(기호는 FIGS 의 g_sym_* 그림 키를 같이 넣어, 다시 열어도 그림이 보인다).

   ▸ 정답 유출 3원칙
     · 문제 그림에 정답 이름을 그리지 않는다 — 기호 판별 그림은 이름표 없이, 타임차트 보기는 파형만.
     · 고장 찾기 회로도는 「바르게 그린 회로」라 부품 이름이 보여도 된다(증상과 맞춰 보는 것이 문제). 정답 자리를 색칠하지 않는다.
     · 발문은 한 값만 — 고장 찾기 증상은 보기 넷 중 하나에만 맞도록 썼다(해설에 나머지 보기가 왜 아닌지).

   ▸ 함정
     · FIG · FIGS · SLIDEFIG 를 새로 만들지 않는다 — window.FIGS 에 g_ 키만 더한다.
     · SEQ 의 label 은 {labels:false} 로 안 가려진다 → 문제 그림엔 label 을 아예 넣지 않는다.

   고친 이력
     v1 2026-12-08 (상자 F) 게임 3종
   ══════════════════════════════════════════════════════════════ */
var GAMES = [];

(function () {
  'use strict';
  var S = window.SEQ;
  if (!S) { console.warn('[games.js] sym.js(SEQ) 없음'); return; }
  var F = window.FIG || null;

  /* ── 공용 도우미 ─────────────────────────────── */
  var CSS_ID = 'seq-games-css';
  function css() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement('style');
    st.id = CSS_ID;
    st.textContent =
      '.gm-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px}' +
      '.gm-head .gm-n{font-weight:800;color:var(--dim,#6b7280);font-size:13px}' +
      '.gm-q{font-size:17px;font-weight:800;margin:4px 0 10px;line-height:1.5}' +
      '.gm-pic{background:#fff;border:1px solid var(--line,#e5e7eb);border-radius:12px;padding:6px;margin:0 0 10px;text-align:center}' +
      '.gm-pic svg{width:100%;height:auto;max-width:520px;display:block;margin:0 auto}' +
      '.gm-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
      '.gm-tile{border:1px solid var(--line,#e5e7eb);background:#fff;border-radius:12px;padding:4px;cursor:pointer;position:relative}' +
      '.gm-tile svg{width:100%;height:auto;display:block}' +
      '.gm-tile .gm-no{position:absolute;left:8px;top:6px;font-weight:800;color:var(--dim,#6b7280);font-size:13px}' +
      '.gm-tile.correct{border:2px solid var(--ok,#16a34a);background:#eafaf1}' +
      '.gm-tile.wrong{border:2px solid var(--no,#dc2626);background:#fdeeee}' +
      '.gm-tile:disabled{cursor:default}' +
      '.gm-wave{display:block;width:100%;border:1px solid var(--line,#e5e7eb);background:#fff;border-radius:10px;padding:2px 4px;margin:0 0 6px;cursor:pointer;text-align:left;position:relative}' +
      '.gm-wave svg{width:100%;height:auto;display:block}' +
      '.gm-wave.correct{border:2px solid var(--ok,#16a34a);background:#eafaf1}' +
      '.gm-wave.wrong{border:2px solid var(--no,#dc2626);background:#fdeeee}' +
      '.gm-sym{background:#fef3c7;color:#92400e;border-radius:99px;padding:2px 10px;font-size:12.5px;font-weight:700}' +
      '.gm-intro{line-height:1.6}' +
      '.gm-intro ul{margin:6px 0 0;padding-left:20px}';
    document.head.appendChild(st);
  }
  function svgBox(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' +
      '<rect width="' + w + '" height="' + h + '" fill="#fff"/>' + body + '</svg>';
  }
  function txt(x, y, s, o) { return S.text(x, y, s, o || {}); }
  function strip(s) { return String(s).replace(/<[^>]+>/g, ''); }
  function NUM(i) { return '①②③④'[i]; }

  /* 한 판 진행 틀 — 진행 막대 · 점수 · 콤보 · 「다음」 단추 · 끝나면 api.done */
  function Runner(box, api, total, name) {
    var st = { i: 0, correct: 0, wrong: [], cards: [], t0: Date.now() };
    try { if (api.fx && api.fx.reset) api.fx.reset(); } catch (e) {}
    st.head = function () {
      var combo = 0;
      try { combo = api.fx && api.fx.combo ? api.fx.combo() : 0; } catch (e) {}
      return '<div class="progress"><i style="width:' + (st.i / total * 100) + '%"></i></div>' +
        '<div class="gm-head"><span class="gm-n">' + (st.i + 1) + ' / ' + total + '</span>' +
        '<span class="pill">' + st.correct + '개 맞힘</span>' +
        (combo >= 2 ? '<span class="pill" style="background:#fef3c7;color:#92400e">🔥 ' + combo + '콤보</span>' : '') + '</div>';
    };
    /* 고른 결과를 반영. w = 오답 카드 {unit,q,mine,right,ex,fig} */
    st.mark = function (ok, el, w) {
      if (ok) st.correct++;
      else { st.wrong.push(strip(w.q).slice(0, 30) + ' → ' + strip(w.right)); st.cards.push(w); api.pushWrong(w); }
      try { if (api.fx) { if (ok) api.fx.ok ? api.fx.ok(el) : (api.fx.burst && api.fx.burst(el)); else api.fx.no ? api.fx.no(el) : (api.fx.shake && api.fx.shake(el)); } }
      catch (e) { console.warn('FX', e); }
    };
    st.next = function (card, ok, exHtml, draw) {
      var d = api.el('<div class="explain"><b>' + (ok ? '맞았습니다' : '아쉬워요') + '</b><br>' + exHtml + '</div>');
      card.appendChild(d);
      var last = st.i + 1 >= total;
      var row = api.el('<div class="row" style="margin-top:12px"><button class="btn btn-primary">' + (last ? '결과 보기' : '다음 →') + '</button></div>');
      card.appendChild(row);
      var b = row.querySelector('button');
      b.onclick = function () {
        st.i++;
        if (st.i >= total) return st.finish();
        draw();
      };
      try { b.focus({ preventScroll: true }); } catch (e) {}
    };
    st.finish = function () {
      api.done({ score: Math.round(st.correct / total * 100), correct: st.correct, total: total,
        wrong: st.wrong, wrongCards: st.cards, sec: Math.round((Date.now() - st.t0) / 1000) });
    };
    return st;
  }

  /* 시작 화면 — 설명 + 시작 단추 (배우기 → 게임: 무엇을 하는지 먼저 보여 준다) */
  function intro(box, api, html, go) {
    box.innerHTML = '';
    var c = api.el('<div class="card gm-intro">' + html +
      '<div class="row" style="margin-top:12px"><button class="btn btn-primary">▶ 시작</button></div></div>');
    box.appendChild(c);
    c.querySelector('button').onclick = go;
  }

  /* ══════════════════════════════════════════════════════════════
     1) 🔎 기호 판별
     ══════════════════════════════════════════════════════════════ */
  var SYMS = [
    { id: 'pb_a',  g: 'push',  c: 1, o: { type: 'a', op: 'push' },     name: '누름 버튼 a접점',
      ex: '날이 비스듬히 열려 있고(사선 없음) 위에 T 모양 버튼 머리 — 누를 때만 닫히는 a접점 버튼(기동 PB1)입니다.' },
    { id: 'pb_b',  g: 'push',  c: 1, o: { type: 'b', op: 'push' },     name: '누름 버튼 b접점',
      ex: '날이 붙어 있고 구별용 사선이 있으면 b접점, 위의 T 머리는 누름 버튼 — 정지 버튼(PB0)이 이 기호입니다.' },
    { id: 'ry_a',  g: 'relay', c: 1, o: { type: 'a' },                 name: '릴레이 a접점',
      ex: '조작부(머리)가 없는 접점은 코일이 움직이는 릴레이 · MC 의 접점입니다. 날이 열려 있으니 a접점(Ry-a).' },
    { id: 'ry_b',  g: 'relay', c: 1, o: { type: 'b' },                 name: '릴레이 b접점',
      ex: '조작부가 없고 날이 붙은 채 사선 하나 — 릴레이 · MC 의 b접점(Ry-b)입니다.' },
    { id: 'on_a',  g: 'timer', c: 1, o: { type: 'a', op: 'timer' },    name: '한시 동작 a접점 (ON 딜레이)',
      ex: '낙하산(반원)이 위로 볼록하면 한시 동작 순시 복귀 — 여자하고 설정 시간 뒤 닫히는 ON 딜레이 a접점(T-a)입니다.' },
    { id: 'on_b',  g: 'timer', c: 1, o: { type: 'b', op: 'timer' },    name: '한시 동작 b접점 (ON 딜레이)',
      ex: '위로 볼록한 반원 + 붙은 날 · 사선 — 설정 시간 뒤 열리는 ON 딜레이 b접점(T-b)입니다. 일정 시간 동작 회로에 씁니다.' },
    { id: 'off_a', g: 'timer', c: 1, o: { type: 'a', op: 'timerOff' }, name: '한시 복귀 a접점 (OFF 딜레이)',
      ex: '반원이 반대로(아래로) 볼록하면 순시 동작 한시 복귀 — 바로 닫히고, 소자 뒤 설정 시간이 지나야 열리는 OFF 딜레이 a접점입니다.' },
    { id: 'off_b', g: 'timer', c: 1, o: { type: 'b', op: 'timerOff' }, name: '한시 복귀 b접점 (OFF 딜레이)',
      ex: '아래로 볼록한 반원 + 붙은 날 · 사선 — OFF 딜레이 b접점입니다.' },
    { id: 'ls_a',  g: 'limit', c: 1, o: { type: 'a', op: 'limit' },    name: '리밋 스위치 a접점',
      ex: '롤러 달린 레버가 날에 붙어 있으면 리밋 스위치(LS) — 날이 열려 있으니 닿으면 닫히는 a접점입니다.' },
    { id: 'ls_b',  g: 'limit', c: 1, o: { type: 'b', op: 'limit' },    name: '리밋 스위치 b접점',
      ex: '롤러 레버 + 붙은 날 · 사선 — 닿으면 열리는 리밋 스위치 b접점입니다(왕복 회로에서 가던 쪽을 끊음).' },
    { id: 'thr_b', g: 'limit', c: 1, o: { type: 'b', op: 'thr' },      name: '열동 계전기 b접점 (THR-b)',
      ex: '날 위에 작은 히터 상자가 붙으면 열동 계전기(THR) 접점 — 붙은 날 · 사선이니 과부하에 열려 MC 를 떨어뜨리는 THR-b 입니다.' },
    { id: 'coil',  g: 'out',   c: 0, o: { kind: 'coil' },              name: '코일 (릴레이 · MC · 타이머)',
      ex: '빈 원은 코일입니다. 원 안에 Ry · MC · T 이름을 써서 무엇의 코일인지 밝힙니다.' },
    { id: 'lamp',  g: 'out',   c: 0, o: { kind: 'lamp', cross: true }, name: '표시등 (PL)',
      ex: '원 안에 X 를 그리면 표시등(램프)입니다. 색은 이름으로 — RL 운전 · GL 정지 · YL 고장.' },
    { id: 'bz',    g: 'out',   c: 0, o: { kind: 'bz' },                name: '부저 (BZ)',
      ex: '네모 위에 반원 — 소리로 알리는 부저(BZ)입니다. 경보 회로에서 확인 버튼으로 끕니다.' },
    { id: 'motor', g: 'out',   c: 0, o: { kind: 'motor' },             name: '전동기 (M)',
      ex: '원 안의 M 과 3~ 는 3상 유도 전동기입니다(주회로에 들어감).' },
    { id: 'heat',  g: 'out',   c: 0, o: { kind: 'thr' },               name: '열동 계전기 히터 (THR)',
      ex: '상자 안 지그재그 선은 열동 계전기의 히터 — 주회로에 직렬로 넣어 전동기 전류로 데워집니다.' },
    { id: 'rg_a',  g: 'ring',  c: 1, o: { type: 'a', style: 'ring' },  name: '원형 단자 표기 a접점', ring: 1,
      ex: '원형 단자 표기(졸업고사 도면)에서는 막대가 두 원에서 떨어져 있으면 a접점입니다.' },
    { id: 'rg_b',  g: 'ring',  c: 1, o: { type: 'b', style: 'ring' },  name: '원형 단자 표기 b접점', ring: 1,
      ex: '원형 단자 표기에서 막대가 두 원에 닿아 있으면 평소 닫힌 b접점입니다.' }
  ];
  /* 기호 하나 — 가로로 크게(이름표 없음) */
  function symDraw(it, w, h) {
    w = w || 220; h = h || 130;
    var sc = 1.8, body = '<g transform="translate(' + (w / 2) + ' ' + (h / 2 + 12) + ') scale(' + sc + ')">';
    if (it.c) body += S.wire([[-48, 0], [-20, 0]]) + S.wire([[20, 0], [48, 0]]) + S.contact(0, 0, Object.assign({ dir: 'h' }, it.o));
    else body += S.wire([[-48, 0], [-20, 0]]) + S.wire([[20, 0], [48, 0]]) + S.coil(0, 0, Object.assign({ dir: 'h' }, it.o));
    return svgBox(w, h, body + '</g>');
  }
  /* 오답노트에서 다시 보이게 — FIGS 에 g_sym_* 로 (캡션 없음) */
  (function () {
    var FS = window.FIGS = window.FIGS || {};
    SYMS.forEach(function (it) {
      FS['g_sym_' + it.id] = { cap: '', draw: function () {
        var s = symDraw(it, 220, 130);
        return F && F.svg ? F.svg(220, 130, s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')) : s;
      } };
    });
  })();

  function symDistract(it, r, api, noRing) {
    var pool = SYMS.filter(function (x) { return x.id !== it.id && !(noRing && x.ring); });
    var same = api.shuffle(pool.filter(function (x) { return x.g === it.g; }), r);
    var kin = api.shuffle(pool.filter(function (x) { return x.g !== it.g && x.c === it.c; }), r);
    var rest = api.shuffle(pool.filter(function (x) { return x.c !== it.c; }), r);
    if (it.ring) kin = api.shuffle(pool.filter(function (x) { return x.g === 'relay'; }), r).concat(kin);
    return same.concat(kin, rest).slice(0, 3);
  }

  GAMES.push({
    id: 'symbol', icon: '🔎', name: '기호 판별',
    desc: '기호 그림 → 이름, 이름 → 기호 그림. KS 사선 표기와 원형 단자 표기까지 12판.',
    start: function (box, api) {
      css();
      var N = 12, r = api.rnd('game|symbol');
      intro(box, api,
        '<h3>🔎 기호 판별 — 12판</h3>' +
        '<ul><li><b>홀수 판</b>: 기호 그림을 보고 이름을 고릅니다.</li>' +
        '<li><b>짝수 판</b>: 이름을 보고 그림 넷 중 그 기호를 고릅니다.</li>' +
        '<li>한 번 고르면 끝(채점 1회) — 바로 정답과 읽는 법이 나옵니다.</li>' +
        '<li>짚을 곳: 날이 <b>열림/붙음 + 사선</b>(a/b) · 날 위 <b>머리 모양</b>(버튼 T · 반원 위/아래 · 롤러 · 히터 상자).</li></ul>',
        run);
      function run() {
        var R = Runner(box, api, N, '기호 판별');
        /* 원형 단자는 기호 → 이름 판에만, 한 판에 하나 */
        var ks = api.shuffle(SYMS.filter(function (x) { return !x.ring; }), r);
        var ring = api.shuffle(SYMS.filter(function (x) { return x.ring; }), r)[0];
        var order = ks.slice(0, N - 1);
        order.splice(2 * Math.floor(r() * 5), 0, ring);           /* 짝수 자리(=홀수 판) 하나에 끼움 */
        draw();
        function draw() {
          var it = order[R.i], toName = (R.i % 2 === 0) || it.ring;
          box.innerHTML = '';
          var card = api.el('<div class="card">' + R.head() + '</div>');
          box.appendChild(card);
          var opts = api.shuffle([it].concat(symDistract(it, r, api, !toName)), r);
          if (toName) {
            card.appendChild(api.el('<div class="gm-q">이 기호의 이름은? ' + (it.ring ? '<span class="gm-sym">원형 단자 표기</span>' : '') + '</div>'));
            card.appendChild(api.el('<div class="gm-pic" style="max-width:340px;margin:0 auto 10px">' + symDraw(it) + '</div>'));
            var chs = api.el('<div></div>'); card.appendChild(chs);
            opts.forEach(function (o, k) {
              var b = api.el('<button class="choice">' + (k + 1) + '. ' + api.esc(o.name) + '</button>');
              b.onclick = function () { pick(k, b); };
              chs.appendChild(b);
            });
          } else {
            card.appendChild(api.el('<div class="gm-q">「' + api.esc(it.name) + '」 의 기호는?</div>'));
            var g = api.el('<div class="gm-tiles"></div>'); card.appendChild(g);
            opts.forEach(function (o, k) {
              var b = api.el('<button class="gm-tile"><span class="gm-no">' + (k + 1) + '</span>' + symDraw(o, 200, 120) + '</button>');
              b.onclick = function () { pick(k, b); };
              g.appendChild(b);
            });
          }
          function pick(k, el) {
            var o = opts[k], ok = o.id === it.id, all = card.querySelectorAll(toName ? '.choice' : '.gm-tile');
            all.forEach(function (b, i) {
              b.disabled = true;
              if (opts[i].id === it.id) b.classList.add('correct');
              if (i === k && !ok) b.classList.add('wrong', 'picked');
            });
            R.mark(ok, el, {
              unit: 'Ⅲ. 제어용 기기와 기호',
              q: toName ? '기호 판별 — 그림의 기호 이름은?' : '기호 판별 — 「' + it.name + '」 의 기호는? (그림이 정답)',
              fig: 'g_sym_' + it.id, mine: o.name, right: it.name,
              ex: it.ex + (ok ? '' : ' (고른 것: ' + o.name + ' — ' + o.ex + ')')
            });
            R.next(card, ok, (toName ? '' : '정답: <b>' + api.esc(it.name) + '</b><br>') + it.ex +
              (ok ? '' : '<br><span class="muted">고른 「' + api.esc(o.name) + '」 — ' + o.ex + '</span>'), draw);
          }
        }
      }
    }
  });

  /* ══════════════════════════════════════════════════════════════
     작은 회로도 그리기 (⏱️ · 🛠️ 공용) — 세로 그리기, 위 P · 아래 N
     part = { k:'a'|'b'|'coil'|'lamp', y, label, op, color, kind }
     ══════════════════════════════════════════════════════════════ */
  function part(x, p) {
    var o = {}; for (var k in p) if (k !== 'k' && k !== 'y') o[k] = p[k];
    if (p.k === 'a' || p.k === 'b') { o.type = p.k; return S.contact(x, p.y, o); }
    if (p.k === 'lamp') { o.kind = 'lamp'; o.cross = true; o.outside = true; return S.coil(x, p.y, o); }   /* 원 안 X 와 겹치지 않게 이름은 옆에 */
    o.kind = p.k === 'coil' ? 'coil' : p.k; return S.coil(x, p.y, o);
  }
  function chain(x, y1, y2, parts) {
    var s = '', prev = y1;
    parts.forEach(function (p) { s += S.wire([[x, prev], [x, p.y - 20]]) + part(x, p); prev = p.y + 20; });
    return s + S.wire([[x, prev], [x, y2]]);
  }
  /* x1 의 yT~yB 구간에 x2 로 나란한 가지 */
  function branch(x1, x2, yT, yB, parts) {
    return S.dot(x1, yT) + S.wire([[x1, yT], [x2, yT]]) + chain(x2, yT, yB, parts) + S.wire([[x2, yB], [x1, yB]]) + S.dot(x1, yB);
  }
  function buses(x1, x2, P, N) {
    return S.wire([[x1, P], [x2, P]]) + S.wire([[x1, N], [x2, N]]) +
      txt(x1 - 14, P + 5, 'P', { a: 'm', size: 15 }) + txt(x1 - 14, N + 5, 'N', { a: 'm', size: 15 });
  }
  function colDots(xs, P, N) { return xs.map(function (x) { return S.dot(x, P) + S.dot(x, N); }).join(''); }
  function pb(l, t) { return { k: t || 'a', op: 'push', label: l }; }
  function at(y, p) { var o = {}; for (var k in p) o[k] = p[k]; o.y = y; return o; }

  /* 회로도 모음 — 키 → svg */
  var CKT = {
    /* 논리: 입력 A · B (누름 버튼) → 램프 X */
    and: function () { var P = 30, N = 290, s = buses(150, 330, P, N);
      return svgBox(480, 310, s + chain(240, P, N, [at(80, pb('A')), at(150, pb('B')), at(235, { k: 'lamp', label: 'X' })])); },
    or: function () { var P = 30, N = 290, s = buses(130, 350, P, N);
      s += chain(200, P, N, [at(110, pb('A')), at(235, { k: 'lamp', label: 'X' })]) + branch(200, 280, 70, 150, [at(110, pb('B'))]);
      return svgBox(480, 310, s); },
    nand: function () { var P = 30, N = 290, s = buses(130, 350, P, N);
      s += chain(200, P, N, [at(110, pb('A', 'b')), at(235, { k: 'lamp', label: 'X' })]) + branch(200, 280, 70, 150, [at(110, pb('B', 'b'))]);
      return svgBox(480, 310, s); },
    nor: function () { var P = 30, N = 290, s = buses(150, 330, P, N);
      return svgBox(480, 310, s + chain(240, P, N, [at(80, pb('A', 'b')), at(150, pb('B', 'b')), at(235, { k: 'lamp', label: 'X' })])); },
    not: function () { var P = 30, N = 250, s = buses(150, 330, P, N);
      return svgBox(480, 270, s + chain(240, P, N, [at(95, pb('A', 'b')), at(190, { k: 'lamp', label: 'X' })])); },
    /* 정지 우선 자기 유지 — 출력 Ry */
    stopFirst: function () { var P = 30, N = 300, s = buses(120, 360, P, N);
      s += chain(200, P, N, [at(80, pb('PB0', 'b')), at(160, pb('PB1')), at(250, { k: 'coil', label: 'Ry' })]);
      s += branch(200, 280, 120, 200, [at(160, { k: 'a', label: 'Ry-a' })]);
      return svgBox(480, 320, s); },
    /* 기동 우선 — PB1 ∥ (PB0-b · Ry-a) */
    startFirst: function () { var P = 30, N = 300, s = buses(120, 360, P, N);
      s += chain(200, P, N, [at(125, pb('PB1')), at(250, { k: 'coil', label: 'Ry' })]);
      s += branch(200, 280, 50, 205, [at(95, pb('PB0', 'b')), at(160, { k: 'a', label: 'Ry-a' })]);
      return svgBox(480, 320, s); },
    /* 타이머 접점 하나: PB1 → T 코일 / T 접점 → X */
    timerContact: function (type, op) { var P = 30, N = 260, s = buses(110, 370, P, N);
      s += chain(170, P, N, [at(100, pb('PB1')), at(200, { k: 'coil', label: 'T' })]);
      s += chain(310, P, N, [at(100, { k: type, op: op, label: 'T-' + type }), at(200, { k: 'lamp', label: 'X' })]);
      return svgBox(480, 280, s + colDots([310], P, N)); },
    /* 지연 동작 — PB0 · PB1∥Ry-a · Ry / Ry-a · T / T-a · X */
    delay: function () { var P = 30, N = 320, s = buses(50, 420, P, N);
      s += chain(80, P, N, [at(80, pb('PB0', 'b')), at(160, pb('PB1')), at(270, { k: 'coil', label: 'Ry' })]);
      s += branch(80, 150, 120, 200, [at(160, { k: 'a', label: 'Ry-a' })]);
      s += chain(270, P, N, [at(160, { k: 'a', label: 'Ry-a' }), at(270, { k: 'coil', label: 'T' })]);
      s += chain(380, P, N, [at(160, { k: 'a', op: 'timer', label: 'T-a' }), at(270, { k: 'lamp', label: 'X' })]);
      return svgBox(480, 340, s + colDots([270, 380], P, N)); },
    /* 일정 시간 동작 — PB1∥Ry-a · T-b · Ry / Ry-a · T / Ry-a · X */
    oneshot: function () { var P = 30, N = 320, s = buses(50, 420, P, N);
      s += chain(80, P, N, [at(90, pb('PB1')), at(190, { k: 'b', op: 'timer', label: 'T-b' }), at(270, { k: 'coil', label: 'Ry' })]);
      s += branch(80, 150, P, 140, [at(90, { k: 'a', label: 'Ry-a' })]);
      s += chain(270, P, N, [at(160, { k: 'a', label: 'Ry-a' }), at(270, { k: 'coil', label: 'T' })]);
      s += chain(380, P, N, [at(160, { k: 'a', label: 'Ry-a' }), at(270, { k: 'lamp', label: 'X' })]);
      return svgBox(480, 340, s + colDots([270, 380], P, N)); },

    /* ── 고장 찾기용 (바르게 그린 회로) ── */
    selfLamp: function () { var P = 30, N = 300, s = buses(70, 430, P, N);
      s += chain(110, P, N, [at(75, pb('PB0', 'b')), at(150, pb('PB1')), at(250, { k: 'coil', label: 'Ry' })]);
      s += branch(110, 190, 110, 190, [at(150, { k: 'a', label: 'Ry-a' })]);
      s += chain(300, P, N, [at(160, { k: 'a', label: 'Ry-a' }), at(250, { k: 'lamp', label: 'RL' })]);
      s += chain(395, P, N, [at(160, { k: 'b', label: 'Ry-b' }), at(250, { k: 'lamp', label: 'GL' })]);
      return svgBox(480, 320, s + colDots([300, 395], P, N)); },
    motor: function () { var P = 30, N = 350, s = buses(40, 440, P, N);
      s += chain(70, P, N, [at(75, { k: 'b', op: 'thr', label: 'THR-b' }), at(135, pb('PB0', 'b')), at(205, pb('PB1')), at(300, { k: 'coil', label: 'MC' })]);
      s += branch(70, 145, 170, 240, [at(205, { k: 'a', label: 'MC-a' })]);
      s += chain(225, P, N, [at(205, { k: 'a', label: 'MC-a' }), at(300, { k: 'lamp', label: 'RL' })]);
      s += chain(305, P, N, [at(205, { k: 'b', label: 'MC-b' }), at(300, { k: 'lamp', label: 'GL' })]);
      s += chain(415, P, N, [at(205, { k: 'a', op: 'thr', label: 'THR-a' }), at(300, { k: 'lamp', label: 'YL' })]);
      return svgBox(480, 370, s + colDots([225, 305, 415], P, N)); },
    fwdrev: function () { var P = 30, N = 400, s = buses(40, 440, P, N);
      s += chain(70, P, 160, [at(70, { k: 'b', op: 'thr', label: 'THR-b' }), at(125, pb('PB0', 'b'))]);
      s += S.wire([[70, 160], [290, 160]]) + S.dot(70, 160);
      s += chain(70, 160, N, [at(210, pb('PB1')), at(290, { k: 'b', label: 'MC2-b' }), at(355, { k: 'coil', label: 'MC1' })]);
      s += branch(70, 145, 175, 245, [at(210, { k: 'a', label: 'MC1-a' })]);
      s += chain(290, 160, N, [at(210, pb('PB2')), at(290, { k: 'b', label: 'MC1-b' }), at(355, { k: 'coil', label: 'MC2' })]);
      s += branch(290, 365, 175, 245, [at(210, { k: 'a', label: 'MC2-a' })]);
      return svgBox(480, 420, s + S.dot(290, 160) + S.dot(290, N)); },
    conveyor: function () { var P = 30, N = 370, s = buses(40, 440, P, N);
      s += chain(70, P, N, [at(80, pb('PB01', 'b')), at(170, pb('PB1')), at(310, { k: 'coil', label: 'MC1' })]);
      s += branch(70, 145, P, 125, [at(80, { k: 'a', label: 'MC2-a' })]);
      s += branch(70, 145, 125, 215, [at(170, { k: 'a', label: 'MC1-a' })]);
      s += chain(290, P, N, [at(80, pb('PB02', 'b')), at(170, pb('PB2')), at(250, { k: 'a', label: 'MC1-a' }), at(320, { k: 'coil', label: 'MC2' })]);
      s += branch(290, 365, 125, 215, [at(170, { k: 'a', label: 'MC2-a' })]);
      s += txt(70, N + 18, 'C1 받는 쪽', { a: 'm', size: 13, b: false }) + txt(290, N + 18, 'C2 넣는 쪽', { a: 'm', size: 13, b: false });
      return svgBox(480, 395, s + S.dot(290, P) + S.dot(290, N)); }
  };
  GAMES.ckt = CKT;                 /* 점검용(_작업/시퀀스분리/F/gallery) — 배열 칸이 아니라 게임 목록엔 안 나옴 */

  /* ══════════════════════════════════════════════════════════════
     2) ⏱️ 타임차트 예측 — 파형은 모두 계산으로
     한 칸 = 1 단위 시간, 20칸. 타이머 설정 시간 t = 3칸.
     ══════════════════════════════════════════════════════════════ */
  var TN = 20, TT = 3;
  function zeros() { var a = []; for (var i = 0; i < TN; i++) a.push(0); return a; }
  function pulses(r, segs) {        /* segs = [[시작, 길이]…] */
    var a = zeros(); segs.forEach(function (g) { for (var i = g[0]; i < g[0] + g[1] && i < TN; i++) a[i] = 1; }); return a;
  }
  function ri(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  var W = {
    and: function (A, B) { return A.map(function (v, i) { return v & B[i]; }); },
    or: function (A, B) { return A.map(function (v, i) { return v | B[i]; }); },
    nand: function (A, B) { return A.map(function (v, i) { return 1 - (v & B[i]); }); },
    nor: function (A, B) { return A.map(function (v, i) { return 1 - (v | B[i]); }); },
    xor: function (A, B) { return A.map(function (v, i) { return v ^ B[i]; }); },
    not: function (A) { return A.map(function (v) { return 1 - v; }); },
    stopFirst: function (P1, P0) { var o = [], q = 0; for (var i = 0; i < TN; i++) { q = (!P0[i] && (P1[i] || q)) ? 1 : 0; o.push(q); } return o; },
    startFirst: function (P1, P0) { var o = [], q = 0; for (var i = 0; i < TN; i++) { q = (P1[i] || (!P0[i] && q)) ? 1 : 0; o.push(q); } return o; },
    latch: function (P1) { var o = [], q = 0; for (var i = 0; i < TN; i++) { q = (P1[i] || q) ? 1 : 0; o.push(q); } return o; },
    onDelay: function (C, t) { var o = [], n = 0; for (var i = 0; i < TN; i++) { n = C[i] ? n + 1 : 0; o.push(n > t ? 1 : 0); } return o; },
    offDelay: function (C, t) { var o = []; for (var i = 0; i < TN; i++) { var v = 0; for (var j = Math.max(0, i - t); j <= i; j++) if (C[j]) v = 1; o.push(v); } return o; },
    shift: function (C, t) { var o = []; for (var i = 0; i < TN; i++) o.push(i - t >= 0 ? C[i - t] : 0); return o; },
    pulseFromRise: function (C, t) { var o = zeros(); for (var i = 0; i < TN; i++) if (C[i] && !(i && C[i - 1])) for (var j = i; j < i + t && j < TN; j++) o[j] = 1; return o; },
    /* 일정 시간 동작 회로: Ry = T-b · (PB1 + Ry), T 는 Ry 가 t 칸 이어지면 동작 */
    oneshot: function (P1, t) { var o = [], q = 0, n = 0; for (var i = 0; i < TN; i++) { var tb = n < t; q = (tb && (P1[i] || q)) ? 1 : 0; n = q ? n + 1 : 0; o.push(q); } return o; }
  };
  var SCEN = [
    { id: 'and', unit: 'Ⅴ. 기본 논리 회로', ckt: 'and', name: 'AND(직렬)', ins: ['A', 'B'],
      gen: function (r) { return twoIn(r); }, out: function (I) { return W.and(I.A, I.B); },
      alt: function (I) { return [W.or(I.A, I.B), W.nand(I.A, I.B), W.nor(I.A, I.B), W.xor(I.A, I.B), I.A, I.B]; },
      ex: 'A · B 가 직렬(AND) — 두 버튼이 <b>함께</b> 눌린 칸에서만 X 가 켜집니다.' },
    { id: 'or', unit: 'Ⅴ. 기본 논리 회로', ckt: 'or', name: 'OR(병렬)', ins: ['A', 'B'],
      gen: function (r) { return twoIn(r); }, out: function (I) { return W.or(I.A, I.B); },
      alt: function (I) { return [W.and(I.A, I.B), W.xor(I.A, I.B), W.nor(I.A, I.B), W.nand(I.A, I.B), I.A, I.B]; },
      ex: 'A · B 가 병렬(OR) — 둘 중 <b>하나라도</b> 눌린 칸이면 X 가 켜집니다.' },
    { id: 'nand', unit: 'Ⅴ. 기본 논리 회로', ckt: 'nand', name: 'NAND(b접점 병렬)', ins: ['A', 'B'],
      gen: function (r) { return twoIn(r); }, out: function (I) { return W.nand(I.A, I.B); },
      alt: function (I) { return [W.nor(I.A, I.B), W.and(I.A, I.B), W.or(I.A, I.B), W.not(I.A), W.xor(I.A, I.B)]; },
      ex: 'b접점 병렬 = NAND — 두 길이 <b>모두</b> 끊기는(A · B 를 함께 누른) 칸에서만 X 가 꺼집니다.' },
    { id: 'nor', unit: 'Ⅴ. 기본 논리 회로', ckt: 'nor', name: 'NOR(b접점 직렬)', ins: ['A', 'B'],
      gen: function (r) { return twoIn(r); }, out: function (I) { return W.nor(I.A, I.B); },
      alt: function (I) { return [W.nand(I.A, I.B), W.and(I.A, I.B), W.or(I.A, I.B), W.not(I.B), W.xor(I.A, I.B)]; },
      ex: 'b접점 직렬 = NOR — 하나라도 누르면 길이 끊기므로, <b>아무것도 안 누른</b> 칸에서만 X 가 켜집니다.' },
    { id: 'not', unit: 'Ⅴ. 기본 논리 회로', ckt: 'not', name: 'NOT(b접점)', ins: ['A'],
      gen: function (r) { var a = ri(r, 2, 5), b = ri(r, 2, 4), c = a + b + ri(r, 3, 5); return { A: pulses(r, [[a, b], [c, ri(r, 2, 4)]]) }; },
      out: function (I) { return W.not(I.A); },
      alt: function (I) { return [I.A, W.shift(I.A, 1), W.not(W.shift(I.A, 2)), W.latch(I.A)]; },
      ex: 'b접점 하나 = NOT — A 를 누른 칸에서는 꺼지고, 손을 뗀 칸에서는 켜집니다(입력의 반대).' },
    { id: 'stopFirst', unit: 'Ⅵ. 자기 유지 회로', ckt: 'stopFirst', name: '정지 우선 자기 유지', ins: ['PB1', 'PB0'], outName: 'Ry',
      gen: function (r) { return selfIn(r, true); }, out: function (I) { return W.stopFirst(I.PB1, I.PB0); },
      alt: function (I) { return [W.startFirst(I.PB1, I.PB0), I.PB1, W.latch(I.PB1), W.not(I.PB0)]; },
      ex: 'PB1 을 누르면 켜지고 손을 떼도 Ry-a 로 이어집니다. PB0 을 누르면 꺼집니다. <b>둘을 함께 누른 칸은 정지(PB0)가 이깁니다</b> — PB0 이 모든 길 앞에 직렬이라서.' },
    { id: 'startFirst', unit: 'Ⅵ. 자기 유지 회로', ckt: 'startFirst', name: '기동 우선 자기 유지', ins: ['PB1', 'PB0'], outName: 'Ry',
      gen: function (r) { return selfIn(r, true); }, out: function (I) { return W.startFirst(I.PB1, I.PB0); },
      alt: function (I) { return [W.stopFirst(I.PB1, I.PB0), I.PB1, W.latch(I.PB1), W.not(I.PB0)]; },
      ex: 'PB0 은 Ry-a 쪽 길만 막고 PB1 길은 따로 코일로 갑니다. 그래서 <b>함께 누른 칸에서는 켜져 있고</b>, PB1 에서 손을 뗀 뒤에야 PB0 이 끕니다.' },
    { id: 'onA', unit: 'Ⅷ. 타이머 회로', ckt: 'timer:a:timer', name: '한시 동작 a접점(ON 딜레이)', ins: ['PB1'], tset: 1,
      gen: function (r) { return timerIn(r); }, out: function (I) { return W.onDelay(I.PB1, TT); },
      alt: function (I) { return timerAlts(I.PB1, 'onA'); },
      ex: '한시 동작 순시 복귀 — T 코일이 <b>' + TT + '칸 이어서</b> 켜져 있어야 닫히고, 코일이 꺼지면 바로 열립니다. ' + TT + '칸보다 짧게 누른 구간에서는 끝내 켜지지 않습니다.' },
    { id: 'onB', unit: 'Ⅷ. 타이머 회로', ckt: 'timer:b:timer', name: '한시 동작 b접점(ON 딜레이)', ins: ['PB1'], tset: 1,
      gen: function (r) { return timerIn(r); }, out: function (I) { return W.not(W.onDelay(I.PB1, TT)); },
      alt: function (I) { return timerAlts(I.PB1, 'onB'); },
      ex: 'b접점이라 평소 켜져 있다가, T 코일이 <b>' + TT + '칸 이어서</b> 켜진 뒤에 열리고(꺼짐), 코일이 꺼지면 바로 닫힙니다.' },
    { id: 'offA', unit: 'Ⅷ. 타이머 회로', ckt: 'timer:a:timerOff', name: '한시 복귀 a접점(OFF 딜레이)', ins: ['PB1'], tset: 1,
      gen: function (r) { return timerIn(r); }, out: function (I) { return W.offDelay(I.PB1, TT); },
      alt: function (I) { return timerAlts(I.PB1, 'offA'); },
      ex: '순시 동작 한시 복귀 — 코일이 켜지는 칸에 바로 닫히고, 코일이 꺼진 뒤 <b>' + TT + '칸 더</b> 켜져 있다가 열립니다.' },
    { id: 'delay', unit: 'Ⅷ. 타이머 회로', ckt: 'delay', name: '지연 동작 회로', ins: ['PB1', 'PB0'], tset: 1,
      gen: function (r) { return delayIn(r); }, out: function (I) { return W.onDelay(W.stopFirst(I.PB1, I.PB0), TT); },
      alt: function (I) { var ry = W.stopFirst(I.PB1, I.PB0); return [ry, W.pulseFromRise(ry, TT), W.shift(ry, TT), W.offDelay(ry, TT), W.onDelay(I.PB1, TT)]; },
      ex: 'PB1 로 Ry 가 자기 유지하고 T 가 시간을 셉니다. <b>' + TT + '칸 뒤</b> T-a 가 닫혀 X 가 켜지고, PB0 을 누르면 Ry · T 가 꺼져 X 도 <b>바로</b> 꺼집니다. ' + TT + '칸 안에 정지하면 X 는 켜지지 않습니다.' },
    { id: 'oneshot', unit: 'Ⅷ. 타이머 회로', ckt: 'oneshot', name: '일정 시간 동작 회로', ins: ['PB1'], tset: 1,
      gen: function (r) { var a = ri(r, 1, 3), b = a + TT + ri(r, 3, 5), c = b + TT + ri(r, 2, 3); return { PB1: pulses(r, c + 1 < TN ? [[a, 1], [b, 1], [c, 1]] : [[a, 1], [b, 1]]) }; },
      out: function (I) { return W.oneshot(I.PB1, TT); },
      alt: function (I) { return [W.offDelay(I.PB1, TT), W.latch(I.PB1), W.shift(W.oneshot(I.PB1, TT), TT), W.pulseFromRise(I.PB1, TT + 2), I.PB1]; },
      ex: 'PB1 을 누르는 칸에 Ry 가 켜지고(자기 유지), T 가 <b>' + TT + '칸</b>을 세면 T-b 가 열려 Ry 가 풀립니다 — <b>켠 순간부터 ' + TT + '칸만</b> 켜집니다. (OFF 딜레이는 끈 순간부터 셉니다.)' }
  ];
  function twoIn(r) {
    var a1 = ri(r, 1, 4), aL = ri(r, 3, 6), b1 = a1 + ri(r, 1, aL), bL = ri(r, 3, 6);
    var a2 = Math.max(a1 + aL, b1 + bL) + ri(r, 2, 3), a2L = ri(r, 2, 3), b2 = a2 + a2L + ri(r, 1, 2);
    var A = [[a1, aL]], B = [[b1, bL]];
    if (a2 + a2L < TN) A.push([a2, a2L]);
    if (b2 + 2 < TN) B.push([b2, 2]);
    return { A: pulses(r, A), B: pulses(r, B) };
  }
  function selfIn(r, both) {
    var p1 = ri(r, 1, 2), p0 = p1 + ri(r, 3, 5), q1 = p0 + ri(r, 2, 4);
    var P1 = [[p1, 2], [q1, 2]], P0 = [[p0, 1]];
    /* 두 번째 PB1 을 누르는 동안 PB0 도 함께 누름 → 정지 우선 · 기동 우선이 갈린다 */
    if (both) P0.push([q1 + 1, 2]);
    var e = q1 + 1 + 2 + ri(r, 3, 4);
    if (e < TN) P1.push([e, 1]);
    return { PB1: pulses(r, P1), PB0: pulses(r, P0) };
  }
  function timerIn(r) {
    var a = ri(r, 1, 2), aL = ri(r, TT + 2, TT + 4), b = a + aL + ri(r, TT + 1, TT + 2), bL = ri(r, 1, TT - 1);
    var c = b + bL + ri(r, TT + 1, TT + 2), segs = [[a, aL], [b, bL]];
    if (c + TT + 1 < TN) segs.push([c, ri(r, TT + 1, Math.min(TT + 3, TN - c - 1))]);
    return { PB1: pulses(r, segs) };
  }
  function delayIn(r) {
    var a = ri(r, 1, 2), s0 = a + TT + ri(r, 2, 4), b = s0 + ri(r, 2, 3), s1 = b + ri(r, 1, TT - 1);
    var P0 = [[s0, 1]]; if (s1 < TN) P0.push([s1, 1]);
    return { PB1: pulses(r, [[a, 1], [b, 1]]), PB0: pulses(r, P0) };
  }
  function timerAlts(C, not) {
    var all = { onA: W.onDelay(C, TT), onB: W.not(W.onDelay(C, TT)), offA: W.offDelay(C, TT) };
    var out = []; for (var k in all) if (k !== not) out.push(all[k]);
    return out.concat([C, W.shift(C, TT), W.pulseFromRise(C, TT), W.not(W.offDelay(C, TT))]);
  }
  function sig(a) { return a.join(''); }
  function desc(a) {
    var segs = [], s = -1;
    for (var i = 0; i <= TN; i++) { var v = i < TN ? a[i] : 0; if (v && s < 0) s = i; if (!v && s >= 0) { segs.push(s === i - 1 ? String(s) : s + '~' + (i - 1)); s = -1; } }
    return segs.length ? '켜짐 ' + segs.join(', ') + '칸' : '끝까지 꺼짐';
  }
  /* 타임차트 그림 — rows [{n, a, c}], 빈 줄은 a=null(물음표) */
  var LW = 74, X0 = 8, CW = (480 - X0 - LW - 12) / TN;
  function cx(t) { return X0 + LW + CW * t; }
  function wavePath(a, yb, yt) {
    var d = 'M' + cx(0) + ' ' + (a[0] ? yt : yb);
    for (var i = 0; i < TN; i++) { var y = a[i] ? yt : yb; d += ' L' + cx(i) + ' ' + y + ' L' + cx(i + 1) + ' ' + y; }
    return d;
  }
  function grid(y1, y2) {
    var s = '';
    for (var i = 0; i <= TN; i++) s += '<line x1="' + cx(i) + '" y1="' + y1 + '" x2="' + cx(i) + '" y2="' + y2 + '" stroke="' + (i % 5 === 0 ? '#cbd5e1' : '#eef1f5') + '" stroke-width="1"/>';
    return s;
  }
  function chartSVG(rows, opt) {
    opt = opt || {};
    var RH = 44, top = 8, h = top + rows.length * RH + (opt.axis ? 20 : 6), s = grid(top, top + rows.length * RH);
    rows.forEach(function (r, k) {
      var yb = top + k * RH + RH - 8, yt = yb - 24;
      s += txt(X0 + LW - 8, (yb + yt) / 2 + 5, r.n, { a: 'e', size: 15 });
      s += '<line x1="' + cx(0) + '" y1="' + yb + '" x2="' + cx(TN) + '" y2="' + yb + '" stroke="#94a3b8" stroke-width="1"/>';
      if (r.a) s += '<path d="' + wavePath(r.a, yb, yt) + '" fill="none" stroke="' + (r.c || '#1d4ed8') + '" stroke-width="3" stroke-linejoin="round"/>';
      else s += txt((cx(0) + cx(TN)) / 2, (yb + yt) / 2 + 6, '?', { a: 'm', size: 20, c: '#d97706' });
    });
    if (opt.axis) for (var i = 0; i <= TN; i += 5) s += txt(cx(i), h - 4, String(i), { a: 'm', size: 11, b: false, c: '#6b7280' });
    return svgBox(480, h, s);
  }
  function waveSVG(a, label) {
    var h = 46, yb = 38, yt = 12, s = grid(4, 42);
    s += txt(X0 + LW - 8, 31, label, { a: 'e', size: 15 });
    s += '<line x1="' + cx(0) + '" y1="' + yb + '" x2="' + cx(TN) + '" y2="' + yb + '" stroke="#94a3b8" stroke-width="1"/>';
    s += '<path d="' + wavePath(a, yb, yt) + '" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/>';
    return svgBox(480, h, s);
  }
  function cktOf(sc) {
    var k = sc.ckt.split(':');
    return k[0] === 'timer' ? CKT.timerContact(k[1], k[2]) : CKT[k[0]]();
  }
  /* 한 판 만들기 — 정답과 다른 보기 셋이 나올 때까지 입력을 다시 만든다 */
  function makeRound(sc, r) {
    for (var tries = 0; tries < 60; tries++) {
      var I = sc.gen(r), ans = sc.out(I), seen = {}, alts = [];
      seen[sig(ans)] = 1;
      var on = ans.some(function (v) { return v; }), off = ans.some(function (v) { return !v; });
      if (!on || !off) continue;                                   /* 늘 켜짐 · 늘 꺼짐 정답은 다시 */
      sc.alt(I).forEach(function (w) { if (!seen[sig(w)]) { seen[sig(w)] = 1; alts.push(w); } });
      if (alts.length >= 3) return { I: I, ans: ans, alts: alts };
    }
    return null;
  }

  GAMES.push({
    id: 'chart', icon: '⏱️', name: '타임차트 예측',
    desc: '회로와 입력 파형을 보고 출력 파형을 고릅니다. 논리 · 자기 유지 · 타이머 회로 8판.',
    start: function (box, api) {
      css();
      var N = 8, r = api.rnd('game|chart');
      intro(box, api,
        '<h3>⏱️ 타임차트 예측 — 8판</h3>' +
        '<ul><li>위에 <b>회로도</b>, 그 아래 <b>입력 파형</b>(버튼을 누른 칸이 높음)이 나옵니다.</li>' +
        '<li>출력 X(또는 Ry)의 파형을 보기 넷 중 고릅니다. 한 번 고르면 끝.</li>' +
        '<li>타이머 설정 시간은 <b>' + TT + '칸</b>. 칸마다 세로로 내려 보며 따져 보세요.</li>' +
        '<li>헷갈리면 ⚡ 회로 시뮬레이터에서 같은 회로를 직접 눌러 보세요.</li></ul>',
        run);
      function run() {
        var R = Runner(box, api, N, '타임차트 예측');
        /* 갈래가 고르게 — 논리 3 · 자기 유지 2 · 타이머 3 */
        var lg = api.shuffle(SCEN.filter(function (s) { return /Ⅴ/.test(s.unit); }), r).slice(0, 3);
        var sh = api.shuffle(SCEN.filter(function (s) { return /Ⅵ/.test(s.unit); }), r).slice(0, 2);
        var tm = api.shuffle(SCEN.filter(function (s) { return /Ⅷ/.test(s.unit); }), r).slice(0, 3);
        var order = lg.concat(sh, tm);
        draw();
        function draw() {
          var sc = order[R.i], rd = makeRound(sc, r);
          if (!rd) { console.warn('[chart] 보기를 못 만듦', sc.id); R.i++; return R.i >= N ? R.finish() : draw(); }
          var outName = sc.outName || 'X';
          box.innerHTML = '';
          var card = api.el('<div class="card">' + R.head() + '</div>');
          box.appendChild(card);
          card.appendChild(api.el('<div class="gm-q">이 회로에 아래처럼 입력하면 ' + outName + ' 는?' +
            (sc.tset ? ' <span class="gm-sym">타이머 설정 ' + TT + '칸</span>' : '') + '</div>'));
          card.appendChild(api.el('<div class="gm-pic" style="max-width:420px;margin:0 auto 10px">' + cktOf(sc) + '</div>'));
          var rows = sc.ins.map(function (n) { return { n: n, a: rd.I[n], c: '#1f2937' }; });
          rows.push({ n: outName, a: null });
          card.appendChild(api.el('<div class="gm-pic">' + chartSVG(rows, { axis: true }) + '</div>'));
          var opts = api.shuffle([rd.ans].concat(api.shuffle(rd.alts, r).slice(0, 3)), r);
          var aIdx = opts.indexOf(rd.ans);
          var wrap = api.el('<div></div>'); card.appendChild(wrap);
          opts.forEach(function (w, k) {
            var b = api.el('<button class="gm-wave">' + waveSVG(w, NUM(k) + ' ' + outName) + '</button>');
            b.onclick = function () { pick(k, b); };
            wrap.appendChild(b);
          });
          function pick(k, el) {
            var ok = k === aIdx;
            wrap.querySelectorAll('.gm-wave').forEach(function (b, i) {
              b.disabled = true;
              if (i === aIdx) b.classList.add('correct');
              if (i === k && !ok) b.classList.add('wrong');
            });
            var inTxt = sc.ins.map(function (n) { return n + ' ' + desc(rd.I[n]); }).join(' / ');
            R.mark(ok, el, {
              unit: sc.unit,
              q: '타임차트 예측 — ' + sc.name + ' (입력: ' + inTxt + (sc.tset ? ', 설정 ' + TT + '칸' : '') + ')',
              mine: outName + ' ' + desc(opts[k]), right: outName + ' ' + desc(rd.ans), ex: strip(sc.ex)
            });
            R.next(card, ok, '<b>' + sc.name + '</b> — ' + sc.ex, draw);
          }
        }
      }
    }
  });

  /* ══════════════════════════════════════════════════════════════
     3) 🛠️ 고장 찾기 — 증상 → 원인 (보기 넷 중 증상에 맞는 것은 하나)
     ══════════════════════════════════════════════════════════════ */
  var FAULTS = [
    { ckt: 'selfLamp', unit: 'Ⅵ. 자기 유지 회로',
      sym: 'PB1 을 누르고 있는 동안만 Ry 가 켜지고(RL 켜짐), 손을 떼면 바로 꺼진다.',
      ok: 'PB1 과 나란한 자기 유지 접점 Ry-a 가 붙지 않는다(끊김)',
      no: ['PB0 의 접점이 끊겼다', 'Ry 코일이 끊겼다', 'GL 줄의 Ry-b 가 끊겼다'],
      ex: '누르는 동안은 켜지니 PB0 · 코일 · 전원은 살아 있습니다(PB0 · 코일이 끊기면 아예 안 켜짐). 손을 떼면 PB1 대신 길을 이어 줄 Ry-a 가 제 몫을 못 하는 것입니다. Ry-b 는 GL 만 다룹니다.' },
    { ckt: 'selfLamp', unit: 'Ⅵ. 자기 유지 회로',
      sym: '전원을 넣자마자 아무것도 누르지 않았는데 Ry 가 켜진다. PB0 을 누르는 동안만 꺼졌다가, 손을 떼면 다시 켜진다.',
      ok: 'PB1 이 b접점 버튼으로 잘못 달렸다',
      no: ['PB0 이 a접점 버튼으로 잘못 달렸다', '자기 유지 접점이 Ry-b 로 잘못 달렸다', 'Ry 코일이 끊겼다'],
      ex: 'PB1 자리에 b접점이 달리면 평소에 길이 이어져 있어 전원만 넣어도 켜지고, PB0 을 뗄 때마다 다시 켜집니다. PB0 이 a접점이면 아예 안 켜지고, 자기 유지가 Ry-b 면 켜졌다 꺼졌다 떨기만 합니다.' },
    { ckt: 'selfLamp', unit: 'Ⅵ. 자기 유지 회로',
      sym: 'PB1 을 누르면 켜지고 손을 떼도 켜져 있다. 그런데 PB0 을 눌러도 꺼지지 않는다.',
      ok: 'PB0 의 두 단자가 전선으로 이어져(단락) 있다',
      no: ['Ry-a 가 끊겼다', 'PB1 이 b접점 버튼으로 달렸다', 'RL 램프가 나갔다'],
      ex: '켜지고 유지까지 되니 PB1 · Ry-a · 코일은 정상입니다. 끄지 못한다는 것은 정지 버튼이 길을 끊지 못한다는 뜻 — PB0 을 건너뛰는 선(단락)이 있습니다.' },
    { ckt: 'fwdrev', unit: 'Ⅸ. 전동기 제어',
      sym: '정회전(MC1) 중에 역회전 버튼 PB2 를 눌렀더니 퍽 소리와 함께 차단기(MCCB)가 떨어졌다.',
      ok: 'MC2 줄의 인터록 접점 MC1-b 를 건너뛰는 선이 있다',
      no: ['MC1 줄의 인터록 접점 MC2-b 를 건너뛰는 선이 있다', 'MC1 의 자기 유지 접점 MC1-a 가 끊겼다', '열동 계전기 THR 이 트립했다'],
      ex: 'MC1 이 붙어 있는 동안 MC2 줄을 막아야 할 것은 MC1-b 입니다. 이것이 제 몫을 못 하면 MC2 도 붙어 R · T 가 바로 이어집니다(단락). MC2-b 쪽 문제라면 「역회전 중 PB1」 때 터집니다.' },
    { ckt: 'fwdrev', unit: 'Ⅸ. 전동기 제어',
      sym: '정회전은 정상이다. 역회전은 PB2 를 누르는 동안만 돌고, 손을 떼면 멈춘다.',
      ok: 'PB2 와 나란한 자기 유지 접점 MC2-a 가 끊겼다',
      no: ['MC1 줄의 MC2-b 가 끊겼다', 'PB0 이 끊겼다', 'MC2 줄의 MC1-b 가 끊겼다'],
      ex: '누르는 동안은 도니 MC2 코일과 MC1-b 길은 살아 있습니다. 손을 떼면 PB2 대신 길을 이어 줄 MC2-a 가 없는 것입니다. PB0 이 끊겼다면 정회전도 안 됩니다.' },
    { ckt: 'motor', unit: 'Ⅸ. 전동기 제어',
      sym: '전동기가 한참 잘 돌다가 저절로 멈추고, 노란 표시등(YL)이 켜졌다.',
      ok: '전동기에 과부하가 걸려 열동 계전기(THR)가 트립했다',
      no: ['정지 버튼 PB0 의 선이 끊겼다', '배선용 차단기(MCCB)가 떨어졌다', '자기 유지 접점 MC-a 가 끊겼다'],
      ex: 'YL 은 THR-a 로 켜집니다. THR 이 트립하면 THR-b 가 열려 MC 가 떨어지고 THR-a 로 YL 이 켜집니다. MCCB 가 떨어졌다면 YL 도 켜질 수 없고, MC-a 가 끊겼다면 손을 떼는 순간 멈춥니다.' },
    { ckt: 'motor', unit: 'Ⅸ. 전동기 제어',
      sym: '전동기는 잘 돌고 멈춘다. 정지 중에는 GL 이 켜진다. 그런데 운전 중에 RL 이 켜지지 않는다.',
      ok: 'RL 줄의 MC-a 가 끊겼거나 RL 램프가 나갔다',
      no: ['MC 코일이 끊겼다', 'GL 줄의 MC-b 가 끊겼다', 'THR-b 가 열린 채로 있다'],
      ex: '전동기가 돌고 멈추니 MC 코일 · THR-b 는 정상, GL 이 켜지니 MC-b 도 정상입니다. 운전 표시만 안 되니 RL 줄(MC-a 또는 램프)만 남습니다.' },
    { ckt: 'delay', unit: 'Ⅷ. 타이머 회로',
      sym: '지연 동작 회로인데, PB1 을 누르자마자 X 가 기다리지 않고 바로 켜진다. 정지는 정상이다.',
      ok: 'X 줄의 T-a(한시) 접점 자리에 Ry-a(순시) 접점이 달렸다',
      no: ['T 코일이 끊겼다', 'Ry 의 자기 유지 접점 Ry-a 가 끊겼다', 'PB0 이 a접점 버튼으로 달렸다'],
      ex: '「늦게」 켜는 일은 X 줄의 한시 동작 접점 T-a 가 합니다. 순시 접점이 달리면 Ry 와 함께 바로 켜집니다. T 코일이 끊기면 X 는 끝내 안 켜지고, Ry-a 가 끊기면 누르는 동안만, PB0 이 a접점이면 아예 안 켜집니다.' },
    { ckt: 'oneshot', unit: 'Ⅷ. 타이머 회로',
      sym: '일정 시간 동작 회로인데, 설정 시간이 지나도 X 가 꺼지지 않는다. 타이머 몸통의 「시간 다 됨」 표시는 켜져 있다.',
      ok: 'Ry 줄의 T-b 접점이 붙은 채로 열리지 않는다',
      no: ['T 코일이 끊겼다', 'PB1 이 b접점 버튼으로 달렸다', 'X 줄의 Ry-a 가 끊겼다'],
      ex: '「시간 다 됨」이 켜졌으니 T 코일은 시간을 다 셌습니다. 그런데도 Ry 가 풀리지 않으니 자기 유지 줄을 끊어야 할 T-b 가 열리지 않는 것입니다. X 줄의 Ry-a 가 끊겼다면 X 는 처음부터 안 켜집니다.' },
    { ckt: 'conveyor', unit: 'Ⅹ. 응용 회로',
      sym: '받는 쪽 C1 이 서 있는데, 넣는 쪽 C2 의 기동 버튼 PB2 를 누르니 C2 가 돌기 시작했다.',
      ok: 'MC2 줄의 MC1-a 를 건너뛰는 선이 있다',
      no: ['MC2 의 자기 유지 접점 MC2-a 가 끊겼다', 'PB01 과 나란한 MC2-a 가 끊겼다', 'MC1 코일이 끊겼다'],
      ex: '「C1 이 돌아야 C2 가 켜진다」는 MC2 줄에 직렬로 든 MC1-a 가 지킵니다. C1 이 서 있으면 MC1-a 가 열려 있어야 하는데 C2 가 켜졌으니, 그 접점을 건너뛰는 선이 있는 것입니다.' },
    { ckt: 'conveyor', unit: 'Ⅹ. 응용 회로',
      sym: 'C1 → C2 순서로 잘 켜진다. 그런데 C2 가 도는 중에 C1 의 정지 버튼 PB01 을 누르니 C1 이 멈췄다(C2 는 계속 돈다).',
      ok: 'PB01 과 나란한 MC2-a 가 끊겼다',
      no: ['MC2 줄의 MC1-a 가 끊겼다', 'PB02 가 끊겼다', 'MC1 의 자기 유지 접점 MC1-a 가 끊겼다'],
      ex: '「C2 가 돌면 C1 을 못 끈다」는 PB01 과 나란히 달린 MC2-a 가 지킵니다. 이것이 끊기면 PB01 이 그대로 C1 을 끕니다. MC2 줄의 MC1-a 가 끊겼다면 C2 가 처음부터 안 켜집니다.' }
  ];

  GAMES.push({
    id: 'fault', icon: '🛠️', name: '고장 찾기',
    desc: '회로도와 증상을 보고 고장 난 곳을 짚습니다. 자기 유지 · 정역 · 타이머 · 컨베이어 6판.',
    start: function (box, api) {
      css();
      var N = 6, r = api.rnd('game|fault');
      intro(box, api,
        '<h3>🛠️ 고장 찾기 — 6판</h3>' +
        '<ul><li>위의 회로도는 <b>바르게 그린 회로</b>입니다. 실제 설비에서 아래 「증상」이 나타났습니다.</li>' +
        '<li>원인을 넷 중 고르세요. 한 번 고르면 끝(채점 1회).</li>' +
        '<li>요령: 증상에서 <b>되는 것</b>부터 지우세요 — 「누르는 동안은 켜진다」면 코일 · 전원 · 정지 버튼은 살아 있습니다.</li></ul>',
        run);
      function run() {
        var R = Runner(box, api, N, '고장 찾기');
        var order = api.shuffle(FAULTS, r).slice(0, N);
        draw();
        function draw() {
          var f = order[R.i];
          box.innerHTML = '';
          var card = api.el('<div class="card">' + R.head() + '</div>');
          box.appendChild(card);
          card.appendChild(api.el('<div class="gm-pic" style="max-width:420px;margin:0 auto 10px">' + CKT[f.ckt]() + '</div>'));
          card.appendChild(api.el('<div class="tip" style="margin:0 0 8px"><b>증상</b> — ' + api.esc(f.sym) + '</div>'));
          card.appendChild(api.el('<div class="gm-q">가장 알맞은 원인은?</div>'));
          var opts = api.shuffle([f.ok].concat(f.no), r), aIdx = opts.indexOf(f.ok);
          var chs = api.el('<div></div>'); card.appendChild(chs);
          opts.forEach(function (o, k) {
            var b = api.el('<button class="choice">' + (k + 1) + '. ' + api.esc(o) + '</button>');
            b.onclick = function () { pick(k, b); };
            chs.appendChild(b);
          });
          function pick(k, el) {
            var ok = k === aIdx;
            chs.querySelectorAll('.choice').forEach(function (b, i) {
              b.disabled = true;
              if (i === aIdx) b.classList.add('correct');
              if (i === k) b.classList.add('picked', ok ? 'correct' : 'wrong');
            });
            R.mark(ok, el, { unit: f.unit, q: '고장 찾기 — ' + f.sym, mine: opts[k], right: f.ok, ex: f.ex });
            R.next(card, ok, f.ex, draw);
          }
        }
      }
    }
  });
})();
