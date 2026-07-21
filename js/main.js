/* Dra. Lara Guerra — motion core
   Tudo aqui degrada com elegância: sem JS a página é 100% legível,
   com prefers-reduced-motion nada se move. */

const doc = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches && !matchMedia('(hover: none)').matches;
const saveData = navigator.connection && navigator.connection.saveData;
const lowEnd = (navigator.hardwareConcurrency || 8) < 4 || (navigator.deviceMemory || 8) < 4;

/* ── Conversão Google Ads ─────────────────────────────────────
   Descomente o gtag quando o ID estiver configurado no <head>. */
window.registrarConversao = function () {
  /* gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXX/LABEL' }); */
};
document.querySelectorAll('[data-conv]').forEach((el) => {
  el.addEventListener('click', () => window.registrarConversao());
});

/* ── Preloader (só desktop, 1ª visita da sessão) ── */
const preloader = document.querySelector('.preloader');
const skipPreloader = !preloader || reduced || saveData
  || sessionStorage.getItem('lg_seen') || innerWidth < 768;

function reveal() {
  /* Aparelho/rede lentos: entrada quase instantânea — conteúdo primeiro */
  if (performance.now() > 1100) doc.classList.add('instant');
  doc.classList.remove('is-loading');
  doc.classList.add('ready');
  if (preloader && !preloader.classList.contains('done')) {
    preloader.classList.add('done');
    preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
    setTimeout(() => preloader.remove(), 1400);
  }
}

if (skipPreloader) {
  if (preloader) preloader.remove();
  doc.classList.remove('is-loading');
  requestAnimationFrame(() => requestAnimationFrame(() => doc.classList.add('ready')));
} else {
  sessionStorage.setItem('lg_seen', '1');
  /* Todo o orçamento da cortina conta DA NAVEGAÇÃO (não do script):
     em aparelhos lentos ela encurta ou some — conteúdo primeiro. */
  const MIN_MS = 900;
  if (performance.now() >= MIN_MS) {
    reveal();
  } else {
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const fontsBudget = Math.max(150, 1100 - performance.now());
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, fontsBudget))]).then(() => {
      setTimeout(reveal, Math.max(0, MIN_MS - performance.now()));
    });
    setTimeout(reveal, 1800); // teto de segurança
  }
}

/* ── Lenis: scroll suave (só desktop; carregado sob demanda) ──
   No mobile/touch o script nem é baixado — poupa ~16 KB de download e parse. */
let lenis = null;
if (!reduced && finePointer) {
  const s = document.createElement('script');
  s.src = 'js/vendor/lenis.min.js';
  s.onload = () => {
    if (!window.Lenis) return;
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    window.lenis = lenis;
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  };
  document.head.appendChild(s);
}

/* Âncoras internas respeitando o Lenis */
const HEADER_OFFSET = -66;
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: HEADER_OFFSET });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
});

/* ── Header, barra de progresso e botão flutuante (1 listener) ── */
const header = document.querySelector('.site-header');
const heroEl = document.querySelector('.hero');
const progressBar = document.querySelector('.progress b');
const floatWa = document.querySelector('.float-wa');
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  /* Cabeçalho fica "sólido" (fundo claro, texto escuro) só depois que o
     hero escuro sai sob ele — antes disso o texto é claro sobre o escuro. */
  const trigger = heroEl ? heroEl.offsetHeight - 72 : 10;
  header.classList.toggle('solid', y > trigger);
  if (progressBar) {
    const max = doc.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }
  if (floatWa) floatWa.classList.toggle('visible', y > innerHeight * 0.85);
  ticking = false;
}
addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* ── Menu mobile (hambúrguer acessível) ── */
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (navToggle && mobileMenu) {
  let lastFocus = null;
  const isOpen = () => navToggle.getAttribute('aria-expanded') === 'true';

  const openMenu = () => {
    lastFocus = document.activeElement;
    mobileMenu.hidden = false;
    requestAnimationFrame(() => { mobileMenu.classList.add('open'); doc.classList.add('menu-open'); });
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Fechar menu de navegação');
    setTimeout(() => mobileMenu.querySelector('a')?.focus(), 60);
  };
  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    doc.classList.remove('menu-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
    setTimeout(() => { if (!mobileMenu.classList.contains('open')) mobileMenu.hidden = true; }, 450);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  navToggle.addEventListener('click', () => (isOpen() ? closeMenu() : openMenu()));
  mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) closeMenu(); });

  /* prende o foco dentro do painel enquanto aberto */
  mobileMenu.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !isOpen()) return;
    const f = [...mobileMenu.querySelectorAll('a, button')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* fecha se a tela crescer para desktop com o menu aberto */
  addEventListener('resize', () => { if (innerWidth > 820 && isOpen()) closeMenu(); }, { passive: true });
}

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* ── Parallax discreto (desktop) ── */
const plxEls = [...document.querySelectorAll('[data-plx]')];
if (plxEls.length && !reduced && finePointer) {
  let plxTick = false;
  const plx = () => {
    plxEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const delta = (r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.plx || 0.06);
      el.style.transform = `translate3d(0, ${(-delta).toFixed(1)}px, 0)`;
    });
    plxTick = false;
  };
  addEventListener('scroll', () => {
    if (!plxTick) { plxTick = true; requestAnimationFrame(plx); }
  }, { passive: true });
  plx();
}

/* ── Setups não-críticos: fora do caminho do primeiro paint ── */
const whenIdle = (fn) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300);

/* ── FAQ (acessível: <button> + aria-expanded) ── */
whenIdle(() => {
  const faqItems = [...document.querySelectorAll('.faq-item')];
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});

/* ── Cursor customizado (desktop, sem reduced-motion) ── */
if (finePointer && !reduced) {
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);
  doc.classList.add('has-cursor');

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;

  addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  (function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
    ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px) scale(${ring.dataset.s || 1})`;
    requestAnimationFrame(loop);
  })();

  const INTERACTIVE = 'a, button, [data-cursor]';
  addEventListener('mouseover', (e) => {
    const hit = e.target.closest(INTERACTIVE);
    ring.dataset.s = hit ? 1.55 : 1;
    ring.classList.toggle('is-hover', !!hit);
  }, { passive: true });
}

/* ── CTAs magnéticos (desktop): o botão acompanha sutilmente o cursor ── */
if (finePointer && !reduced) {
  whenIdle(() => {
    const cap = (v, m) => Math.min(m, Math.max(-m, v));
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.classList.add('magnet');
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${cap((e.clientX - r.left - r.width / 2) * 0.15, 6)}px`);
        btn.style.setProperty('--my', `${cap((e.clientY - r.top - r.height / 2) * 0.18, 5) - 3}px`);
      }, { passive: true });
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
      });
    });
  });
}

/* ── Hero 3D: campo de luz em WebGL (lazy, só desktop capaz) ──
   Fora do caminho do primeiro paint (o LCP é a foto + o título, que
   pintam na hora). Sem WebGL, cai para o fundo em CSS (.no-gl). */
const heroCanvas = document.getElementById('mol');

function heroFallback() {
  if (heroCanvas) heroCanvas.remove();
  const hero = document.querySelector('.hero');
  if (hero) hero.classList.add('no-gl');
}

const glAllowed = heroCanvas && !reduced && !saveData && !lowEnd && innerWidth >= 768;
if (glAllowed) {
  const start = () => import('./hero3d.js')
    .then((m) => { if (!m.init(heroCanvas)) heroFallback(); })
    .catch(() => heroFallback());
  'requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 600);
} else if (heroCanvas) {
  heroFallback();
}
