// exhibition.js — 전시 페이지: data.json의 작품으로 Room별 카드를 자동으로 그립니다.
async function loadExhibition() {
  try {
    const response = await fetch('./data.json');
    const data = await response.json();
    let total = 0;

    Object.keys(data).forEach(group => {
      const box = document.querySelector(`[data-works="${group}"]`);
      if (!box) return;
      total += data[group].length;
      box.innerHTML = data[group].map((item, num) => {
        const thumb = item.thumb || item.src;
        const alt = item.thumbAlt || item.alt;
        const p = item.projectInfo || {};
        const info = [p.duration, p.tools].filter(Boolean).join(' · ');
        const mobile = item.thumbMobile ? `<source media="(max-width: 768px)" srcset="${item.thumbMobile}">` : '';
        return `
          <a class="work-card" href="artwork.html?group=${group}&num=${num}">
            <div class="work-card__thumb${item.thumbMobile ? ' has-m' : ''}"><picture>${mobile}<img src="${thumb}" alt="${alt}" loading="lazy" width="${item.width}" height="${item.height}"></picture></div>
            <div class="work-card__meta label"><span class="accent">${item.number}<span class="d-only"> · ${item.category}</span></span><span class="year">${item.year}</span></div>
            <h3 class="work-card__title">${item.title}</h3>
            ${info ? `<p class="work-card__info">${info}</p>` : ''}
          </a>`;
      }).join('');
    });

    const count = document.querySelector('#work-count');
    if (count) count.textContent = `${Object.keys(data).length} Rooms · ${total} Works`;
  } catch (error) {
    console.error('전시 작품을 불러오는 중 오류 발생:', error);
  }
}

loadExhibition();