/* ============================================
   TOMING - main.js
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- ハンバーガーメニュー ---- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('is-open');
      mobileNav.classList.toggle('is-open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        mobileNav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- ヘッダースクロール ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    const check = () => header.classList.toggle('scrolled', window.scrollY > 36);
    window.addEventListener('scroll', check, { passive: true });
    check();
  }

  /* ---- アクティブナビ ---- */
  const path = location.pathname;
  document.querySelectorAll('.nav-list a, .mobile-nav a').forEach(a => {
    const href = new URL(a.href).pathname;
    if ((href === '/' && (path === '/' || path === '/index.html')) ||
        (href !== '/' && path.startsWith(href))) {
      a.classList.add('is-active');
    }
  });

  /* ---- Intersection Observer フェードイン ---- */
  const fades = document.querySelectorAll('.fade-in');
  if (fades.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -32px 0px' });
    fades.forEach(el => io.observe(el));
  }

  /* ---- イベント&ニュース フィルター ---- */
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('[data-tag]');
  if (tabs.length && cards.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const f = tab.dataset.filter;
        cards.forEach(c => {
          const show = f === 'all' || c.dataset.tag === f;
          c.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- スムーススクロール（アンカー） ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) {
        e.preventDefault();
        window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
      }
    });
  });

});
