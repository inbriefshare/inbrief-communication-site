(() => {
  'use strict';
  const projects = window.PORTFOLIO_PROJECTS || [];
  const byId = new Map(projects.map(project => [project.uid, project]));
  const normalize = value => String(value).normalize('NFC').toLocaleLowerCase().replace(/\s+/g, '');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('main-nav');
  function closeMenu() {
    navigation?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) menuButton.querySelector('span').textContent = '＋';
  }
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('span').textContent = open ? '−' : '＋';
    navigation.classList.toggle('is-open', open);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header') || event.target.closest('.main-nav a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);

  const bookRail = document.querySelector('.book-rail');
  if (bookRail) {
    const updateBookButtons = () => document.querySelectorAll('[data-book-step]').forEach(button => {
      button.disabled = Number(button.dataset.bookStep) < 0
        ? bookRail.scrollLeft <= 2
        : bookRail.scrollLeft + bookRail.clientWidth >= bookRail.scrollWidth - 2;
    });
    document.querySelectorAll('[data-book-step]').forEach(button => button.addEventListener('click', () => {
      bookRail.scrollBy({left: Number(button.dataset.bookStep) * Math.max(190, bookRail.clientWidth * .65),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }));
    bookRail.addEventListener('scroll', updateBookButtons, {passive: true});
    window.addEventListener('resize', updateBookButtons);
    updateBookButtons();
  }

  const gallery = document.getElementById('portfolio-grid');
  const table = document.getElementById('archive-table');
  const search = document.getElementById('project-search');
  const year = document.getElementById('year-filter');
  const categoryButtons = [...document.querySelectorAll('[data-filter]')];
  const viewButtons = [...document.querySelectorAll('[data-view]')];
  const reset = document.getElementById('reset-filters');
  const params = new URLSearchParams(location.search);
  const state = {
    category: categoryButtons.some(button => button.dataset.filter === params.get('category')) ? params.get('category') : 'all',
    view: params.get('view') === 'list' ? 'list' : 'gallery'
  };
  function matches(project) {
    return (state.category === 'all' || project.cat === state.category)
      && (year.value === 'all' || project.year === year.value)
      && normalize(`${project.title} ${project.scope} ${project.client} ${project.searchText}`).includes(normalize(search.value));
  }
  function applyFilters(updateURL = true) {
    if (!gallery) return;
    let shown = 0;
    let allMatches = 0;
    gallery.querySelectorAll('.work-card').forEach(card => {
      const visible = matches(byId.get(card.dataset.uid));
      card.hidden = !visible;
      if (visible) shown++;
    });
    table.querySelectorAll('tbody tr').forEach(row => {
      const visible = matches(byId.get(row.dataset.uid));
      row.hidden = !visible;
      if (visible) allMatches++;
    });
    gallery.hidden = state.view !== 'gallery';
    table.hidden = state.view !== 'list';
    categoryButtons.forEach(button => {
      const active = button.dataset.filter === state.category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    viewButtons.forEach(button => {
      const active = button.dataset.view === state.view;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const count = state.view === 'gallery' ? shown : allMatches;
    document.getElementById('result-count').textContent = `${count}개의 작업${state.view === 'list' ? ' 기록' : ''}`;
    document.getElementById('view-description').textContent = state.view === 'gallery' ? '이미지와 함께 살펴보는 작업' : '2022–2026 전체 작업 기록';
    document.getElementById('empty-results').hidden = count > 0;
    const showList = document.getElementById('show-list-results');
    showList.hidden = state.view !== 'gallery' || !allMatches;
    showList.textContent = `전체 작업 목록에서 ${allMatches}개 기록 보기 →`;
    reset.hidden = state.category === 'all' && year.value === 'all' && !search.value;
    if (updateURL) {
      const url = new URL(location.href);
      for (const [key, value, initial] of [['category', state.category, 'all'], ['view', state.view, 'gallery'], ['year', year.value, 'all'], ['q', search.value, '']]) {
        if (value === initial) url.searchParams.delete(key);
        else url.searchParams.set(key, value);
      }
      history.replaceState(history.state, '', url);
    }
  }
  function clearFilters() {
    state.category = 'all';
    year.value = 'all';
    search.value = '';
    applyFilters();
  }
  if (gallery) {
    if ([...year.options].some(option => option.value === params.get('year'))) year.value = params.get('year');
    search.value = params.get('q') || '';
    categoryButtons.forEach(button => button.addEventListener('click', () => { state.category = button.dataset.filter; applyFilters(); }));
    viewButtons.forEach(button => button.addEventListener('click', () => { state.view = button.dataset.view; applyFilters(); }));
    year.addEventListener('change', () => applyFilters());
    search.addEventListener('input', () => applyFilters());
    reset.addEventListener('click', clearFilters);
    document.querySelector('[data-reset]').addEventListener('click', () => { clearFilters(); search.focus(); });
    document.getElementById('show-list-results').addEventListener('click', () => { state.view = 'list'; applyFilters(); });
    applyFilters(false);
  }

  const dialog = document.getElementById('project-dialog');
  let opener = null;
  let activeProject = null;
  let previousOverflow = '';
  let previousURL = null;
  let ownsHistoryEntry = false;
  function fact(label, value) {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    document.getElementById('dialog-facts').append(dt, dd);
  }
  function openProject(uid, trigger, fromURL = false) {
    const project = byId.get(uid);
    if (!project || !dialog) return;
    closeMenu();
    activeProject = project;
    opener = trigger || document.activeElement;
    document.getElementById('dialog-title').textContent = project.title;
    document.getElementById('dialog-meta').textContent = `${project.year} / ${project.catLabel}`;
    document.getElementById('dialog-facts').replaceChildren();
    fact(project.clientLabel, project.client);
    fact('수행 범위', project.scope);
    const media = document.getElementById('dialog-images');
    media.replaceChildren();
    project.photos.forEach((photo, index) => {
      const figure = document.createElement('figure');
      const img = document.createElement('img');
      img.src = photo.src;
      img.width = photo.width;
      img.height = photo.height;
      img.alt = `${project.title} 결과물 ${index + 1}`;
      img.loading = index ? 'lazy' : 'eager';
      img.addEventListener('error', () => {
        const message = document.createElement('p');
        message.className = 'media-fallback';
        message.textContent = '이미지를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.';
        img.replaceWith(message);
      }, {once: true});
      const caption = document.createElement('figcaption');
      caption.textContent = `${String(index + 1).padStart(2, '0')} / ${String(project.photos.length).padStart(2, '0')}`;
      figure.append(img, caption);
      media.append(figure);
    });
    media.hidden = !project.photos.length;
    document.getElementById('dialog-contact').href = `mailto:dowon@sangsangup.co.kr?subject=${encodeURIComponent(`[프로젝트 문의] ${project.title}`)}`;
    document.getElementById('copy-status').textContent = '';
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('.dialog-close').focus({preventScroll: true});
    if (!fromURL) {
      previousURL = location.href;
      const url = new URL(location.href);
      url.searchParams.set('project', uid);
      history.pushState({...history.state, inbriefDialog: true}, '', url);
      ownsHistoryEntry = true;
    }
  }
  function cleanupDialog() {
    document.body.style.overflow = previousOverflow;
    activeProject = null;
    if (opener?.isConnected) opener.focus({preventScroll: true});
  }
  function closeDialog() {
    if (!dialog?.open) return;
    dialog.close();
    if (ownsHistoryEntry) {
      ownsHistoryEntry = false;
      history.back();
    } else {
      const url = new URL(location.href);
      url.searchParams.delete('project');
      history.replaceState(history.state, '', url);
    }
  }
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-project]');
    if (trigger) openProject(trigger.dataset.project, trigger);
  });
  if (dialog) {
    dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
    dialog.addEventListener('close', cleanupDialog);
    let backdropDown = false;
    const isOutside = event => {
      const rect = dialog.getBoundingClientRect();
      return event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
    };
    dialog.addEventListener('pointerdown', event => { backdropDown = isOutside(event); });
    dialog.addEventListener('click', event => { if (backdropDown && isOutside(event)) closeDialog(); backdropDown = false; });
    document.getElementById('copy-project').addEventListener('click', async () => {
      if (!activeProject) return;
      const url = new URL('portfolio.html', location.href);
      url.searchParams.set('project', activeProject.uid);
      const status = document.getElementById('copy-status');
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = '프로젝트 링크를 복사했습니다.';
      } catch {
        status.replaceChildren();
        const input = document.createElement('input');
        input.type = 'text'; input.readOnly = true; input.value = url.href;
        input.setAttribute('aria-label', '복사할 프로젝트 주소');
        status.append(input); input.focus(); input.select();
      }
    });
  }
  window.addEventListener('popstate', () => {
    const url = new URL(location.href);
    const uid = url.searchParams.get('project');
    if (!uid && dialog?.open) {
      ownsHistoryEntry = false;
      dialog.close();
    } else if (uid && byId.has(uid) && !dialog?.open) {
      ownsHistoryEntry = !!history.state?.inbriefDialog;
      openProject(uid, null, true);
    }
  });
  const requestedProject = params.get('project');
  if (requestedProject && byId.has(requestedProject)) openProject(requestedProject, null, true);
})();
