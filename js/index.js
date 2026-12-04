// index.js — 메인 페이지
// 처음 온 사람에게는 대표작(Transfer), 그다음부터는 Now Showing 1개 + Selected Works 2개를 무작위로 보여 줍니다.
async function loadJsonData() {
  const container = document.querySelector('.grid-2');
  const PICK = 2; // Selected Works에 보여줄 작품 수

  try {
    const response = await fetch('./data.json');
    const data = await response.json();

    // 1. 모든 묶음(Motion, Graphic, Object)의 작품을 한 목록으로 모으기
    const all = [];
    Object.keys(data).forEach(group => {
      data[group].forEach((item, num) => all.push({ group, num, item }));
    });
    const shuffle = (arr) => arr.slice().sort(() => Math.random() - 0.5);
    // 카드 아래 작은 정보 (길이 · 툴)
    const cardInfo = (item) => {
      const p = item.projectInfo || {};
      const t = [p.duration, p.tools].filter(Boolean).join(' · ');
      return t ? `<p class="work-card__info">${t}</p>` : '';
    };

    // 2. Now Showing (처음엔 대표작, 그다음부터는 직전과 다른 작품)
    let lastHero = '';
    try { lastHero = localStorage.getItem('lastHero') || ''; } catch (e) {}
    const FIRST = 'no-001'; // 처음 들어온 사람에게 먼저 보여 줄 대표작 (Transfer)
    const heroPool = all.filter(a => a.item.id !== lastHero);
    const hero = !lastHero
      ? (all.find(a => a.item.id === FIRST) || all[0])
      : shuffle(heroPool.length ? heroPool : all)[0];
    try { localStorage.setItem('lastHero', hero.item.id); } catch (e) {}

    const link = document.querySelector('.hero__link');
    if (link) {
      const w = hero.item;
      link.href = `artwork.html?group=${hero.group}&num=${hero.num}`;
      link.setAttribute('aria-label', `Now Showing — ${w.title} 작품 보기`);
      const img = link.querySelector('img');
      const source = link.querySelector('source');
      if (img) {
        const show = () => link.classList.remove('is-loading');
        img.addEventListener('load', show, { once: true });
        img.addEventListener('error', show, { once: true });
        img.src = w.hero || w.poster;
        img.alt = `대표 작품 ${w.title}`;
        if (img.complete) show();
      }
      if (source) {
        if (w.heroMobile) source.srcset = w.heroMobile;
        else source.remove();
      }
      const title = link.querySelector('.hero__badge-title');
      if (title) title.textContent = w.title;
    }

    // 3. Selected Works (Now Showing 작품은 빼고, 직전 조합과 다르게)
    if (container) {
      const rest = all.filter(a => a !== hero);
      let last = '';
      try { last = localStorage.getItem('lastPicks') || ''; } catch (e) {}
      let picks, key;
      for (let tries = 0; tries < 10; tries++) {
        picks = shuffle(rest).slice(0, PICK);
        key = picks.map(p => p.item.id).sort().join(',');
        if (key !== last || rest.length <= PICK) break;
      }
      try { localStorage.setItem('lastPicks', key); } catch (e) {}

      container.innerHTML = picks.map(({ group, num, item }) => `
        <a class="work-card" href="artwork.html?group=${group}&num=${num}">
          <div class="work-card__thumb"><img src="${item.src}" alt="${item.alt}" loading="lazy" width="${item.width}" height="${item.height}"></div>
          <div class="work-card__meta label"><span class="accent">${item.number}<span class="d-only"> · ${item.category}</span></span><span class="year">${item.year}</span></div>
          <h3 class="work-card__title">${item.title}</h3>
          ${cardInfo(item)}
        </a>
      `).join('');

      const roomLabel = document.querySelector('.works .section-head .label');
      if (roomLabel) roomLabel.textContent = "Today's Pick — 새로고침하면 바뀌어요";
    }
  } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    const link = document.querySelector('.hero__link');
    if (link) link.classList.remove('is-loading');
  }
}

loadJsonData();