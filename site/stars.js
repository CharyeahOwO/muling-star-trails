(() => {
  const night = document.querySelector('.night');
  const main = document.querySelector('main');
  const footer = document.querySelector('footer');
  const button = document.querySelector('.view');
  const title = document.querySelector('.ink');
  const stars = document.querySelector('.stars');
  const small = matchMedia('(max-aspect-ratio:1/1)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function readableTitle() { title.closest('h1').classList.add('fallback'); }
  title.addEventListener('error', readableTitle, { once:true });
  if (title.complete && !title.naturalWidth) readableTitle();

  function displayArt(show) {
    const change = () => {
      night.classList.toggle('art-only', show);
      for (const part of [main,footer]) {
        part.toggleAttribute('inert',show);
        part.setAttribute('aria-hidden',String(show));
      }
      button.setAttribute('aria-label', show ? '返回纪念页' : '欣赏原画');
      button.setAttribute('aria-pressed',String(show));
    };
    if (!reduced.matches && document.startViewTransition) document.startViewTransition(change);
    else change();
  }
  button.hidden = false;
  button.addEventListener('click', () => displayArt(!night.classList.contains('art-only')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && night.classList.contains('art-only')) {
      displayArt(false);
      button.focus({preventScroll:true});
    }
  });

  // 微光集中在夜空，避开画面中的人物和正文
  function scatter() {
    const nodes = document.createDocumentFragment();
    let seed = 260109;
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const mobile = small.matches;
    const count = mobile ? 100 : 175;
    for (let n=0; n<count; n++) {
      const el = document.createElement('i');
      const top = n < count * .68;
      const x = top ? rand()*100 : mobile ? rand()*100 : rand()*24;
      const y = top ? rand()*(mobile ? 36 : 22) : mobile ? 81+rand()*19 : rand()*100;
      if ((!mobile && x > 6 && x < 49 && y > 35 && y < 76) ||
          (mobile && x > 7 && x < 93 && y > 12 && y < 34)) continue;
      const bright = n % 5 === 0;
      const diamond = n % 17 === 0;
      if (bright || diamond) el.className = diamond ? 'pulse diamond' : 'pulse';
      const r = diamond ? 6 + rand() * 7 : .8 + rand() * (bright ? 1.35 : .95);
      el.style.cssText = 'top:'+y+'%;left:'+x+'%;width:'+r+'px;height:'+r+
        'px;--shine:'+(.25+rand()*.55)+';--period:'+(3.6+rand()*4)+'s;--phase:-'+rand()*8+'s';
      nodes.append(el);
    }
    stars.replaceChildren(nodes);
  }
  // 点到夜空或水面时亮起一小簇星屑
  night.addEventListener('pointerdown', event => {
    if (reduced.matches || event.button !== 0 || !event.isPrimary ||
        event.target.closest('button, a, .message') || night.classList.contains('art-only')) return;
    const rect = stars.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    for (let i=0; i<7; i++) {
      const point = document.createElement('i');
      point.className = 'diamond';
      const angle = i * Math.PI * 2 / 7 + Math.random()*.55;
      const distance = 22 + Math.random()*32;
      const size = 4 + Math.random()*9;
      point.style.cssText = 'top:' + (y-size/2) + 'px;left:' + (x-size/2) +
        'px;width:' + size + 'px;height:' + size + 'px;opacity:0';
      stars.append(point);
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const fx = point.animate([
        { transform:'scale(0)', opacity:0 },
        { transform:'translate('+dx*.44+'px,'+dy*.4+'px) scale(1)',opacity:.96,offset:.28 },
        { transform:'translate('+dx+'px,'+(dy-12)+'px) scale(.1)',opacity:0 }
      ], {duration:760+Math.random()*520, delay:i*18, easing:'ease-out'});
      fx.onfinish = () => point.remove();
    }
  });
  scatter();
  small.addEventListener?.('change',scatter);
})();
