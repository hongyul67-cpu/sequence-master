(() => {
  'use strict';
  const moduleNumber = Number(document.currentScript.dataset.module);
  const first = [1, 6, 11][moduleNumber - 1];
  const last = [5, 10, 17][moduleNumber - 1];
  const data = window.sequenceStudy;
  const requested = Number(new URLSearchParams(location.search).get('w'));
  const get = id => document.getElementById(id);
  const position = get(moduleNumber === 3 ? 'position' : 'number');
  const chosen = new Map();
  const note = document.createElement('aside');
  note.className = 'seq-guide screen';
  get('slides').append(note);
  const quick = document.createElement('aside');
  quick.id = 'quick';
  quick.className = 'seq-guide screen';
  get('slides').after(quick);
  const transfer = document.createElement('p');
  transfer.className = 'seq-mapping screen';
  get('assignment').after(transfer);
  const sheet = w => 'handout/w' + String(w).padStart(2, '0') + '.html';

  function choose(week, answer) {
    const item = data[week];
    chosen.set(week, answer);
    for (const button of quick.querySelectorAll('button')) {
      button.disabled = true;
      button.setAttribute('aria-pressed', String(button.value === answer));
    }
    const correct = (answer === 'O') === item.passIfTrue;
    quick.querySelector('output').textContent =
      (correct ? '맞았습니다. ' : '조건을 다시 짚어 봅시다. ') + item.hint;
  }

  function update() {
    const week = first + Number(position.textContent.split('/')[0]) - 1;
    const item = data[week];
    if (!item || week < first || week > last) return;
    const hold = week >= 6 && week <= 10;
    const next = week < last ? '7번 근거를 종이에 보관하세요.' : '이번 모듈의 종이를 모아 파일로 제출하세요.';
    note.innerHTML = '<div class="seq-links"><a href="' + sheet(week) + '">' + week + '주 유인물 · ' + item.name +
      '</a><a href="handout/m' + moduleNumber + '-plus.html">쉬운 단계와 심화</a></div>' +
      '<p><a href="index.html#board">수업 슬라이드 열기</a> → ' + item.unit + ' 「' + item.origin + '」</p>' +
      '<p>' + item.source + '</p><h3>자료 ' + week + ' · ' + item.caption + '</h3>' +
      '<div class="seq-scroll">' + item.record + item.figure + '</div>' +
      '<div class="seq-demo"><b>' + item.demo + '</b><p>' + item.method + '</p>' + item.example + '</div>' +
      '<p><b>잠깐 생각하기</b>　' + item.ask + '</p>';
    quick.innerHTML = '<h3>' + week + '주 · 바로 확인</h3><p>' + item.question + '</p>' +
      '<div class="seq-links"><button type="button" value="O">○ 맞다</button>' +
      '<button type="button" value="X">× 아니다</button></div><output aria-live="polite"></output>' +
      '<p><a href="#assignment">파일 과제 항목 보기</a> · ' + next + '</p>';
    for (const button of quick.querySelectorAll('button')) {
      button.addEventListener('click', () => choose(week, button.value));
    }
    if (chosen.has(week)) choose(week, chosen.get(week));
    transfer.innerHTML = '<a href="' + sheet(week) + '">' + week + '주 유인물 7번</a> → 파일 과제 ' +
      item.field + '. ' + next + (hold ? ' 첫 예상은 모형을 보기 전에 적으세요.' : '');
  }

  if (moduleNumber === 2) {
    let current = Number.isInteger(requested) && requested >= first && requested <= last ? requested : first;
    function render() {
      get('seqTitle').textContent = current + '주 · ' + data[current].title;
      get('seqTeach').textContent = data[current].teach;
      get('seqAsk').textContent = '모형 2번에서 PB1·PB0·MC·RL을 각각 찾아보세요.';
      get('prev').disabled = current === first;
      get('next').disabled = current === last;
      position.textContent = (current - first + 1) + ' / ' + (last - first + 1);
    }
    get('prev').onclick = () => { current--; render(); };
    get('next').onclick = () => { current++; render(); };
    render();
  }
  new MutationObserver(update).observe(position, {childList: true, characterData: true, subtree: true});
  update();
})();
