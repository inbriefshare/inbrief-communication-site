/**
 * ============================================================
 *  인브리프 홈페이지 — 렌더링 & 인터랙션
 *  (콘텐츠 수정은 js/data.js에서, 이 파일은 "어떻게 그릴지"만 담당)
 * ============================================================
 */

let currentFilter = 'all';
let openProjectIndex = null;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

/* ── 필터 바 ── */
function renderFilters() {
  const bar = document.getElementById('filter-bar');
  bar.innerHTML = FILTERS.map((f) => `
    <button type="button" class="filter-btn${f.key === currentFilter ? ' active' : ''}" data-filter="${f.key}">
      ${escapeHtml(f.label)}
    </button>
  `).join('');
  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderPortfolio();
    });
  });
}

/* ── 포트폴리오 그리드 ── */
function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  const items = PROJECTS
    .map((p, i) => ({ ...p, _id: i }))
    .filter((p) => currentFilter === 'all' || p.cat === currentFilter);

  grid.innerHTML = items.map((p) => `
    <article class="project-card" tabindex="0" role="button" data-id="${p._id}" aria-label="${escapeHtml(p.title)} 자세히 보기">
      <div class="project-thumb">
        <img src="${p.img}" alt="${escapeHtml(p.title)}" loading="lazy">
        <span class="peek-badge">자세히 보기 →</span>
      </div>
      <div class="project-body">
        <div class="project-cat">${escapeHtml(p.catLabel)}</div>
        <div class="project-title">${escapeHtml(p.title)}</div>
        <div class="project-client">${escapeHtml(p.client)}</div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    const open = () => openModal(Number(card.dataset.id));
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
}

/* ── 상세 모달 ── */
function openModal(id) {
  openProjectIndex = id;
  const p = PROJECTS[id];
  if (!p) return;

  document.getElementById('modal-img').src = p.img;
  document.getElementById('modal-img').alt = p.title;
  document.getElementById('modal-cat').textContent = p.catLabel;
  document.getElementById('modal-client').textContent = p.client;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-desc').textContent = p.desc;
  document.getElementById('modal-tags').innerHTML = (p.tags || [])
    .map((t) => `<span>${escapeHtml(t)}</span>`).join('');

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  openProjectIndex = null;
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── 출간 도서 ── */
function renderBooks() {
  const grid = document.getElementById('books-grid');
  grid.innerHTML = BOOKS.map((b) => `
    <figure class="book-item">
      <div class="book-cover">
        <img src="${b.img}" alt="${escapeHtml(b.title)}" loading="lazy">
      </div>
      <figcaption>${escapeHtml(b.title)}</figcaption>
      <div class="sub">${escapeHtml(b.sub)}</div>
    </figure>
  `).join('');
}

/* ── 클라이언트 로고 마퀴 ── */
function logoItemHtml(logo, hidden) {
  return `
    <div class="logo-item"${hidden ? ' aria-hidden="true"' : ''}>
      <img src="${logo.src}" alt="${hidden ? '' : escapeHtml(logo.name)}">
    </div>
  `;
}

function renderLogos() {
  const rowA = LOGOS;
  const rowB = [...LOGOS].reverse();

  document.getElementById('logo-row-a').innerHTML =
    rowA.map((l) => logoItemHtml(l, false)).join('') +
    rowA.map((l) => logoItemHtml(l, true)).join('');

  document.getElementById('logo-row-b').innerHTML =
    rowB.map((l) => logoItemHtml(l, false)).join('') +
    rowB.map((l) => logoItemHtml(l, true)).join('');
}

/* ── 헤더: 스크롤 시 배경 ── */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 18);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── 부드러운 스크롤 이동 (네비게이션) ── */
function initNav() {
  document.querySelectorAll('a[data-nav]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = (a.getAttribute('href') || '').slice(1);
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: Math.max(0, el.offsetTop - 54), behavior: 'smooth' });
    });
  });
}

/* ── 스크롤 시 등장 애니메이션 ── */
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  const vh = window.innerHeight || 0;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (vh === 0 || rect.top < vh * 0.92) {
      el.classList.add('is-visible');
      return;
    }
    if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
    io.observe(el);
  });

  setTimeout(() => els.forEach((el) => el.classList.add('is-visible')), 2600);
}

/* ── 모달 닫기 이벤트 ── */
function initModal() {
  document.getElementById('modal-overlay').addEventListener('click', closeModal);
  document.getElementById('modal-box').addEventListener('click', (e) => e.stopPropagation());
  document.getElementById('modal-close').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openProjectIndex != null) closeModal();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  renderPortfolio();
  renderBooks();
  renderLogos();
  initHeaderScroll();
  initNav();
  initReveal();
  initModal();
});
