(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  // The intro screen is intentionally shown on every page load / refresh.
  const loader = $('.loader');
  if (loader) {
    const hideLoader = () => setTimeout(() => loader.classList.add('done'), 760);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hideLoader, {once:true});
    else hideLoader();
  }

  const toggle = $('.menu-toggle');
  const nav = $('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
    }));
  }

  const current = document.body.dataset.page;
  $$('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page === current) { a.classList.add('active'); a.setAttribute('aria-current','page'); }
  });

  // Reveal animation, with a graceful fallback for older browsers.
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold: .08});
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('visible'));

  // Back-to-top affordance.
  const topBtn = $('.back-top');
  const onScroll = () => { if (topBtn) topBtn.classList.toggle('show', window.scrollY > 480); };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

  // Gallery category filter and lightbox.
  const filterBtns = $$('.filter-btn[data-filter]');
  const galleryItems = $$('.gallery-item[data-category]');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    const value = btn.dataset.filter;
    galleryItems.forEach(item => item.hidden = value !== 'all' && item.dataset.category !== value);
  }));
  const lightbox = $('.lightbox');
  if (lightbox) {
    const lbImg = $('img', lightbox), lbText = $('p', lightbox), close = $('.lightbox-close', lightbox);
    galleryItems.forEach(item => item.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      const img = $('img', item);
      if (!img) return;
      lbImg.src = img.src; lbImg.alt = img.alt; lbText.textContent = item.dataset.caption || img.alt;
      lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
    }));
    const closeBox = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
    close?.addEventListener('click', closeBox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeBox(); });
    document.addEventListener('keydown', e => { if(e.key==='Escape') closeBox(); });
  }

  // Routes selector: one origin card visible at a time.
  const routeTabs = $$('.route-tab[data-route]');
  const routeCards = $$('.route-card[data-route-card]');
  routeTabs.forEach(btn => btn.addEventListener('click', () => {
    routeTabs.forEach(b => b.classList.toggle('active', b === btn));
    routeCards.forEach(card => card.hidden = card.dataset.routeCard !== btn.dataset.route);
  }));

  // APK: keep a friendly placeholder until the owner adds the real APK file.
  const apkButton = $('[data-apk-download]');
  if (apkButton) {
    const note = $('[data-apk-note]');
    apkButton.addEventListener('click', async (event) => {
      event.preventDefault();
      const path = apkButton.getAttribute('href');
      try {
        const res = await fetch(path, {method:'HEAD', cache:'no-store'});
        if (res.ok) { const a=document.createElement('a'); a.href=path; a.download='Activa-te-Chimal.apk'; document.body.appendChild(a); a.click(); a.remove(); if(note){note.className='success-note';note.textContent='La descarga se ha iniciado.';note.style.display='block';} }
        else throw new Error('APK pendiente');
      } catch (_) {
        if(note){note.className='error-note';note.textContent='El archivo APK todavía no está agregado. Coloca tu aplicación en assets/apk/Activa-te-Chimal.apk y vuelve a publicar el sitio.';note.style.display='block';}
      }
    });
  }

  // Optional images appear automatically as soon as the owner drops them into the prepared folders.
  $$('.optional-image').forEach(img => {
    const show = () => { img.classList.add('loaded'); const empty = img.nextElementSibling; if (empty) empty.hidden = true; };
    img.addEventListener('load', show);
    if (img.complete && img.naturalWidth > 0) show();
  });

  // Simple demo tab switcher for any future content panels.
  $$('[data-tab-target]').forEach(btn => btn.addEventListener('click', () => {
    const group = btn.closest('[data-tab-group]') || document;
    $$('[data-tab-target]', group).forEach(b => b.classList.toggle('active', b === btn));
    $$('[data-tab-panel]', group).forEach(p => p.hidden = p.dataset.tabPanel !== btn.dataset.tabTarget);
  }));
})();
