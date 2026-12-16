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

  const coreBook = [5, 27, 32][moduleNumber - 1];
  const common = document.createElement('script');
  common.src = ['localhost', '127.0.0.1', ''].includes(location.hostname) ? '../links/slide-activity.js' : 'https://hongyul67-cpu.github.io/links/slide-activity.js';
  common.onload = update;
  document.head.append(common);

  function addRecap(anchor,questions,why) {
    const review=document.createElement('section');
    review.className='step-recap';
    const d=document.createElement('details');
    const hint=document.createElement('details');
    function node(tag,value) {
      const n=document.createElement(tag);
      n.textContent=value;
      return n;
    }
    d.append(node('summary','같이 복습하자'));
    for (const q of new Set(questions)) d.append(node('p', q));
    hint.append(node('summary','근거 보기'),node('p',why));
    d.append(hint);review.append(d);anchor.before(review);
  }
  const recapStyle=document.createElement('style');
  recapStyle.textContent='.step-recap{padding:10px 14px;margin:.8em 0;border-radius:12px;background:#f4fafa;color:#143742;border:1px solid #a0c6c8;text-align:left;overflow-wrap:anywhere}.step-recap summary{font-weight:750;line-height:1.65;cursor:pointer;padding:.55rem;color:#14545a}.step-recap details details{border-top:1px solid #a0c6c8}.step-recap p{font-size:1rem;color:#173c47;line-height:1.6}.step-recap summary:focus-visible{outline:2px solid #087d84}';
  document.head.append(recapStyle);
  const recapAnswers=["PB1은 ㉠의 a접점, PB0은 ㉡의 b접점을 움직입니다. ‘조작 전 접점’ 칸에서 PB1은 열림, PB0은 닫힘으로 표시됩니다. 이름을 가려도 두 상태를 비교할 수 있습니다.", "PB1을 누른 B에서 a접점은 닫히지만 직렬로 이어진 다른 접점도 닫혔는지 봐야 합니다. 놓은 직후 C는 처음인 A처럼 다시 열립니다.", "PB1은 평소 열린 a접점이라 누르면 닫힙니다. PB0은 평소 닫힌 b접점이라 누르면 열립니다. 0초에는 PB0만 닫혀 있고 PB1은 열려 있어 경로가 끊깁니다.", "PB1과 PB0의 순서로 가는 0/0, 나는 1/0, 다는 0/1, 라는 1/1입니다. 나에서만 두 접점이 닫힙니다. 라에서는 누른 PB0의 b접점이 열립니다.", "을에서 PB0 판단이 잘못됐습니다. PB1을 눌러도 함께 누른 PB0의 b접점이 열립니다. 직렬 경로가 끊기므로 모형의 RL은 꺼집니다.", "선이 도착하는 곳까지 따라갑니다. ㉡은 PB1과 나란히 놓인 채 MC 코일로 이어지고 ㉢은 표시등 RL로 이어집니다. 같은 MC가 움직이는 두 접점도 역할이 다릅니다.", "확정할 수 없습니다. PB1을 누르는 동안에도, PB1을 놓은 뒤 MC의 유지 접점이 닫혀 있을 때도 RL은 켜질 수 있습니다. 조작 기록과 함께 읽어야 합니다.", "B에서 PB1의 a접점은 다시 열립니다. 직전에 MC가 여자되어 유지용 MC a접점은 계속 닫혀 있습니다. PB0도 놓인 채라 유지 갈래가 이어집니다.", "둘 다 열려 있습니다. B에서 정지를 누르며 MC의 유지가 풀렸습니다. C에서 PB0의 b접점만 닫히고 PB1과 MC의 a접점은 열린 채입니다.", "직전 Q가 1이면 유지 갈래가 닫혀 있기 때문입니다. 0초에 시작해 2초까지 S2는 0이므로 Q는 1입니다. 3초에 S2가 1로 바뀌는 순간과 구별합니다.", "요청은 입력이고 코일 상태는 출력입니다. 요청이 겹쳤다는 사실만으로 두 코일이 켜졌다고 할 수 없습니다. 출력표에서 동시에 1인 라가 금지 상태입니다.", "정방향 경로에서 ㉠ MC2 b접점이 열려 MC1로 가는 길이 끊깁니다. 이 접점을 움직이는 쪽은 MC2이고, 이 접점으로 켜지지 않는 쪽은 MC1입니다.", "④ 직전의 MC1은 1입니다. 역방향 경로의 MC1 b접점이 열려 있어 버튼을 눌러도 MC2는 0입니다. 앞선 출력을 먼저 확인합니다.", "④에는 MC1이 켜져 역방향을 막습니다. ⑤에 정지를 누르면서 유지가 풀리고 ⑥의 해제만으로는 다시 켜지지 않습니다. ⑦은 두 출력이 꺼진 상태에서의 새 요청입니다.", "정방향 갈래에서는 MC1 a접점이 닫혀 기동 버튼을 놓아도 길이 이어집니다. 역방향 갈래에서는 MC1 b접점이 열려 MC2로 가는 길이 끊깁니다.", "가에서는 Q/C1이 1/0이라 이송 중에 C1을 요청했습니다. 나에서는 0/0이라 이송이 끝난 뒤 새로 요청했습니다. 다는 0/1이라 C1이 움직이는 동안 Q를 요청한 경우입니다.", "B에서 F의 a접점은 전진을 유지합니다. C에서는 F가 여전히 1이라 반대편의 F b접점이 후진을 막습니다. D의 정지로 유지가 풀려 E의 새 요청 때는 직전 상태가 0/0입니다."];
  function placeActivity(week, item) {
    if (!window.SlideActivity || !note.isConnected) return;
    const title = get(['title','seqTitle','heading'][moduleNumber - 1]).textContent;
    const explanation = get(['text','seqTeach','bodyText'][moduleNumber - 1]);
    const ask = get(moduleNumber === 2 ? 'seqAsk' : 'ask');
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('w', week);
    url.hash = 'slides';
    const sources = [...note.querySelectorAll('.seq-caption, .seq-scroll')];
    ask.hidden=true;
    const marker=note.lastElementChild;
    addRecap(marker,[ask.textContent,item.ask],recapAnswers[week-1]);
    marker.remove();
    window.SlideActivity.mount({
      key:'sequence/' + location.pathname.split('/').pop() + '/' + week,
      title, current:true, url:url.href, source:sources,
      questions:[ask.textContent, ask.textContent === item.ask ? '짝에게 보여 줄 표의 시점과 접점 이름, 코일 또는 표시등의 상태를 차례로 적으세요.' : item.ask],
      items:[{label:'교재 설명 · ' + item.origin, url:'index.html?bp-slide=sequence-book-' + coreBook},
             {label:item.name + ' · 짝 응용 연습', url:'handout/class-w' + String(week).padStart(2, '0') + '.html#practice'}],
      anchor:note, where:'beforeend'
    });
  }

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
      '<p><a href="index.html?bp-slide=sequence-book-' + coreBook + '">이 내용의 교재 슬라이드 열기</a> → ' + item.unit + ' 「' + item.origin + '」</p>' +
      '<p>' + item.source + '</p><h3 class="seq-caption">자료 ' + week + ' · ' + item.caption + '</h3>' +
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
    placeActivity(week, item);
  }

  if (moduleNumber === 2) {
    let current = Number.isInteger(requested) && requested >= first && requested <= last ? requested : first;
    function render() {
      get('seqTitle').textContent = current + '주 · ' + data[current].title;
      get('seqTeach').textContent = data[current].teach;
      get('seqAsk').textContent = data[current].ask;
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
