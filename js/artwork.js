// artwork.js — 작품 상세 페이지 (주소 예: artwork.html?group=Motion&num=1)
async function loadArtwork() {
  const container = document.querySelector('#main');
  const params = new URLSearchParams(location.search);
  const group = params.get('group') || 'Motion';
  const num = Number(params.get('num') || 0);

  try {
    const response = await fetch('./data.json');
    const data = await response.json();
    const list = data[group];
    const w = list && list[num];
    if (!w) throw new Error(`작품을 찾을 수 없음: group=${group}, num=${num}`);

    const nl = (s) => (s || '').replace(/\n/g, '<br>');
    const info = w.projectInfo || {};

    const mobileSource = w.posterMobile
      ? `<source media="(max-width: 768px)" srcset="${w.posterMobile}">` : '';

    const infoRows = [
      ['Category', info.category, false],
      ['Duration', info.duration, true],
      ['Tools', info.tools, false],
      ['Role', info.role, false],
      ['Contribution', info.contribution, false],
      ['AI Usage', info.ai, false]
    ].filter(r => r[1]).map(([name, value, dOnly]) => {
      const c = dOnly ? ' class="d-only"' : '';
      return `<dt${c}>${name}</dt><dd${c}>${value}</dd>`;
    }).join('');

    const processFigures = (w.productionProcess || []).map(p => `
      <figure><img src="${p.src}" alt="${p.alt || ''}" loading="lazy" width="920" height="520"><figcaption class="label">${p.caption}</figcaption></figure>
    `).join('');

    // 기획 의도 → 해결 방법 → 결과 (data.json에 brief가 있을 때만)
    const b = w.brief || {};
    const briefRows = [['Goal', b.goal], ['Approach', b.approach], ['Result', b.result]]
      .filter(r => r[1])
      .map(([name, text]) => `<div class="art-brief__item"><p class="label accent">${name}</p><p>${text}</p></div>`).join('');
    const briefHtml = briefRows ? `<div class="art-brief">${briefRows}</div>` : '';

    document.title = `${w.title} — Digital Design Museum`;

    container.innerHTML = `
      <section class="container art-head">
        <p class="label sub"><a href="exhibition.html">← Back<span class="d-only"> to Exhibition</span></a></p>
        <h1 class="art-title">${w.title}</h1>
        <p class="art-meta label"><span class="accent">${w.number}</span> / ${w.category} / ${w.year}</p>
        <div class="art-video" data-video-frame data-video="${w.video || ''}">
          <picture>${mobileSource}<img src="${w.poster}" alt="${w.posterAlt || ''}" width="1600" height="900"></picture>
          <button class="play-btn" type="button" aria-label="영상 재생">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>
          </button>
          <p class="play-note label" role="status">영상 준비 중입니다</p>
        </div>
      </section>

      <section class="container split art-about reveal">
        <p class="label accent">About the Artwork</p>
        <div>
          <h2 class="art-about__headline">${nl(w.headline)}</h2>
          <p class="art-about__body d-only">${w.description}</p>
          <p class="art-about__body m-only">${w.descriptionShort || w.description}</p>
          ${briefHtml}
        </div>
      </section>

      <section class="container split art-info reveal">
        <p class="label accent">Project Information</p>
        <dl class="info-table">${infoRows}</dl>
      </section>

      <section class="container art-process reveal">
        <p class="label accent">${w.processTitle || 'Key Scenes'}</p>
        <div class="process-grid">${processFigures}</div>
      </section>
    `;

    // 이전 / 다음 작품 (전체 작품 순서: Motion → Graphic → Object)
    const all = [];
    Object.keys(data).forEach(g => data[g].forEach((item, i) => all.push({ g, i, item })));
    const pos = all.findIndex(a => a.g === group && a.i === num);
    const prev = all[pos - 1], next = all[pos + 1];
    const footer = document.querySelector('.site-footer .container');
    if (footer) {
      footer.innerHTML = `
        ${prev ? `<a href="artwork.html?group=${prev.g}&num=${prev.i}">← Previous Work — ${prev.item.title}</a>`
               : `<a href="exhibition.html">← All Works</a>`}
        ${next ? `<a class="accent" href="artwork.html?group=${next.g}&num=${next.i}">Next Work — ${next.item.title} →</a>`
               : `<a class="accent" href="exhibition.html">All Works →</a>`}
      `;
    }

    document.dispatchEvent(new Event('content:rendered'));
  } catch (error) {
    console.error('작품을 불러오는 중 오류 발생:', error);
  }
}

loadArtwork();