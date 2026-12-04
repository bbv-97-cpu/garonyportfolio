/* DIGITAL DESIGN MUSEUM — main.js */
(function () {
  'use strict';

  /* 1. 모바일 메뉴 열기/닫기 */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');

  function closeMenu() {
    header.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
  }

  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && header.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /* 2~3. 스크롤 등장 효과 + 작품 영상 재생 */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 }) : null;

  function initPage() {
    document.querySelectorAll('.reveal:not(.is-in)').forEach(function (el) {
      if (io) io.observe(el); else el.classList.add('is-in');
    });

    document.querySelectorAll('[data-video-frame]:not([data-bound])').forEach(function (frame) {
      frame.setAttribute('data-bound', '');
      var btn = frame.querySelector('.play-btn');
      var note = frame.querySelector('.play-note');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var src = frame.getAttribute('data-video');
        if (!src) {
          if (note) {
            note.classList.add('is-visible');
            setTimeout(function () { note.classList.remove('is-visible'); }, 2400);
          }
          return;
        }
        var poster = frame.querySelector('img');
        var video = document.createElement('video');
        video.src = src;
        video.controls = true;
        video.playsInline = true;
        video.setAttribute('aria-label', '작품 영상');
        if (poster) video.poster = poster.currentSrc || poster.getAttribute('src');
        frame.innerHTML = '';
        frame.appendChild(video);
        video.focus();
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      });
    });
  }

  initPage();
  document.addEventListener('content:rendered', initPage);

  /* 4. 맨 위로 */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-to-top]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });
})();

/* 5. 파일이 있을 때만 보이기 (쇼릴 영상, 이력서 PDF) */
document.querySelectorAll('[data-needs-file]').forEach(function (el) {
  fetch(el.getAttribute('data-needs-file'), { method: 'HEAD' })
    .then(function (res) {
      if (!res.ok) return;
      el.querySelectorAll('[data-src]').forEach(function (m) { m.src = m.getAttribute('data-src'); });
      el.hidden = false;
    })
    .catch(function () {});
});