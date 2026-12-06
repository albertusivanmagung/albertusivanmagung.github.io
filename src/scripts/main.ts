import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (min-width: 901px)').matches;
const isMobile = window.matchMedia('(max-width: 900px)').matches;
let lenis: Lenis | null = null;

/* ---------- split text into masked lines/words ---------- */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return el.querySelectorAll<HTMLElement>('.line > span');
  const walk = (node: Node): Node[] => {
    const out: Node[] = [];
    node.childNodes.forEach((child) => {
      if (child.nodeType === 3) {
        (child.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) out.push(document.createTextNode(' '));
          else {
            const w = document.createElement('span');
            w.className = 'line';
            w.innerHTML = `<span>${part}</span>`;
            out.push(w);
          }
        });
      } else if (child.nodeType === 1) {
        const c = child as HTMLElement;
        if (c.tagName === 'BR') { out.push(c.cloneNode()); return; }
        const w = document.createElement('span');
        w.className = 'line';
        const inner = c.cloneNode(true) as HTMLElement;
        const s = document.createElement('span');
        s.appendChild(inner);
        w.appendChild(s);
        out.push(w);
      }
    });
    return out;
  };
  const nodes = walk(el);
  el.innerHTML = '';
  nodes.forEach((n) => el.appendChild(n));
  el.querySelectorAll<HTMLElement>('.line').forEach((l) => (l.style.display = 'inline-block'));
  el.dataset.splitDone = '1';
  return el.querySelectorAll<HTMLElement>('.line > span');
}

/* ---------- smooth scroll ---------- */
function initLenis() {
  if (reduced) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollTo(target: string | HTMLElement | number) {
  if (lenis) lenis.scrollTo(target as any, { offset: 0, duration: 1.4 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- cursor ---------- */
function initCursor() {
  if (!finePointer) return;
  const c = document.getElementById('cursor')!;
  const d = document.getElementById('cursor-dot')!;
  const label = document.getElementById('cursor-label')!;
  const xc = gsap.quickTo(c, 'x', { duration: 0.5, ease: 'power3' });
  const yc = gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3' });
  const xd = gsap.quickTo(d, 'x', { duration: 0.1 });
  const yd = gsap.quickTo(d, 'y', { duration: 0.1 });
  window.addEventListener('mousemove', (e) => { xc(e.clientX); yc(e.clientY); xd(e.clientX); yd(e.clientY); });
  document.addEventListener('mouseover', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button');
    c.classList.remove('is-hover', 'is-label');
    if (!t) return;
    if (t.dataset.cursor) { label.textContent = t.dataset.cursor; c.classList.add('is-label'); }
    else c.classList.add('is-hover');
  });
  document.addEventListener('mouseleave', () => gsap.to([c, d], { opacity: 0 }));
  document.addEventListener('mouseenter', () => gsap.to([c, d], { opacity: 1 }));
}

/* ---------- magnetic buttons ---------- */
function initMagnetic() {
  if (!finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------- nav ---------- */
function initNav() {
  const nav = document.getElementById('nav')!;
  const btn = document.getElementById('menu-btn')!;
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle('scrolled', y > 40);
      nav.classList.toggle('hide', y > last && y > 400 && !document.body.classList.contains('menu-open'));
      last = y;
      gsap.set('#progress', { scaleX: self.progress });
    },
  });
  const toggle = (open?: boolean) => {
    const o = open ?? !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', o);
    btn.setAttribute('aria-expanded', String(o));
    o ? lenis?.stop() : lenis?.start();
  };
  btn.addEventListener('click', () => toggle());
  document.querySelectorAll('.ml').forEach((a) => a.addEventListener('click', () => toggle(false)));
  document.getElementById('to-top')?.addEventListener('click', () => scrollTo(0));
}

/* ---------- anchor links + page transitions ---------- */
function initLinks() {
  const base = document.body.dataset.base || '';
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    const samePage = url.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '');
    if (samePage && url.hash) {
      e.preventDefault();
      const target = document.querySelector<HTMLElement>(url.hash);
      if (target) scrollTo(target);
      return;
    }
    if (url.pathname.startsWith(base || '/') && !url.pathname.match(/\.(docx|pdf|webp|png|jpg)$/)) {
      e.preventDefault();
      leave(() => (location.href = url.href));
    }
  });
  window.addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) enter(); });
}

function leave(done: () => void) {
  if (reduced) return done();
  const panels = document.querySelectorAll('#curtain .panel');
  gsap.fromTo(panels, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power4.inOut', stagger: 0.08, onComplete: done });
}

function enter() {
  const panels = document.querySelectorAll('#curtain .panel');
  if (reduced) { gsap.set(panels, { yPercent: -100 }); return Promise.resolve(); }
  return new Promise<void>((res) =>
    gsap.fromTo(panels, { yPercent: 0 }, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', stagger: -0.08, onComplete: res }),
  );
}

/* ---------- preloader ---------- */
function preloader(): Promise<void> {
  const pl = document.getElementById('preloader');
  if (!pl) return enter();
  gsap.set('#curtain .panel', { yPercent: -100 });
  if (reduced || sessionStorage.getItem('seen')) { pl.remove(); return Promise.resolve(); }
  sessionStorage.setItem('seen', '1');
  return new Promise((res) => {
    const num = document.getElementById('pl-num')!;
    const o = { v: 0 };
    const words = pl.querySelectorAll('.pl-words span');
    const tl = gsap.timeline({ onComplete: () => { pl.remove(); res(); } });
    tl.to(o, { v: 100, duration: 2.2, ease: 'power2.inOut', onUpdate: () => (num.textContent = String(Math.round(o.v))) }, 0)
      .to('#pl-bar', { scaleX: 1, duration: 2.2, ease: 'power2.inOut' }, 0);
    words.forEach((w, i) => {
      tl.to(w, { yPercent: -110, duration: 0.45, ease: 'power3.out' }, i * 0.55);
      if (i < words.length - 1) tl.to(w, { yPercent: -220, duration: 0.45, ease: 'power3.in' }, i * 0.55 + 0.45);
    });
    tl.to(pl, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '+=0.15');
  });
}

/* ---------- generic reveals ---------- */
function initReveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    const parts = splitWords(el);
    gsap.from(parts, { yPercent: 110, rotate: 4, duration: 1.1, ease: 'power4.out', stagger: 0.04,
      scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  // scrubbed word-by-word highlight
  gsap.utils.toArray<HTMLElement>('[data-scrub-text]').forEach((el) => {
    const words = (el.textContent || '').trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="sw">${w}</span>`).join(' ');
    gsap.fromTo(el.querySelectorAll('.sw'), { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => (el.textContent = String(Math.round(o.v))) });
  });
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax || 15);
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.utils.toArray<HTMLElement>('[data-img-reveal]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut',
      scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
}

/* ---------- hero ---------- */
function heroIn() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  const title = hero.querySelector<HTMLElement>('.hero-title');
  if (title) tl.from(title.querySelectorAll('.line > span'), { yPercent: 115, rotate: 3, duration: 1.4, stagger: 0.08 });
  tl.from('.hero-photo', { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'power4.inOut' }, 0.1)
    .from('.hero-photo img', { scale: 1.4, duration: 2 }, 0.1)
    .from('.hero [data-hero-fade]', { opacity: 0, y: 30, duration: 1, stagger: 0.08 }, 0.5);

  // rotating roles
  const roles = gsap.utils.toArray<HTMLElement>('.roles span');
  if (roles.length) {
    gsap.set(roles, { yPercent: 110 }); gsap.set(roles[0], { yPercent: 0 });
    let i = 0;
    setInterval(() => {
      const cur = roles[i]; i = (i + 1) % roles.length; const nxt = roles[i];
      gsap.to(cur, { yPercent: -110, duration: 0.8, ease: 'power3.inOut' });
      gsap.fromTo(nxt, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'power3.inOut' });
    }, 2400);
  }

  // photo tilt
  const ph = document.querySelector<HTMLElement>('.hero-photo');
  if (ph && finePointer) {
    const rx = gsap.quickTo(ph, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(ph, 'rotationY', { duration: 0.8, ease: 'power3' });
    window.addEventListener('mousemove', (e) => {
      rx(((e.clientY / innerHeight) - 0.5) * -8);
      ry(((e.clientX / innerWidth) - 0.5) * 10);
    });
  }
  // hero scroll-out
  gsap.to('.hero-inner', { yPercent: 18, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- marquee driven by scroll velocity ---------- */
function initMarquee() {
  gsap.utils.toArray<HTMLElement>('.marquee-track').forEach((track) => {
    const dir = Number(track.dataset.dir || -1);
    const tw = gsap.to(track, { xPercent: -50, repeat: -1, duration: Number(track.dataset.speed || 30), ease: 'none' });
    if (dir > 0) { tw.progress(1).reverse(); tw.timeScale(1); }
    ScrollTrigger.create({
      onUpdate: (s) => {
        const v = gsap.utils.clamp(-4, 4, s.getVelocity() / 300);
        gsap.to(tw, { timeScale: (dir < 0 ? 1 : -1) * (1 + Math.abs(v)) * (s.direction === 1 ? 1 : -1), duration: 0.3, overwrite: true });
      },
    });
  });
}

/* ---------- experience timeline ---------- */
function initTimeline() {
  const tl = document.querySelector('.timeline');
  if (!tl) return;
  gsap.fromTo('.tl-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true } });
  gsap.utils.toArray<HTMLElement>('.tl-item').forEach((it) => {
    ScrollTrigger.create({ trigger: it, start: 'top 60%', end: 'bottom 60%', toggleClass: 'active' });
  });
}

/* ---------- work list: hover image follow + filters ---------- */
function initWork() {
  const list = document.querySelector<HTMLElement>('.work-list');
  const float = document.querySelector<HTMLElement>('.work-float');
  if (list && float && finePointer) {
    const imgs = float.querySelectorAll<HTMLElement>('img');
    const xTo = gsap.quickTo(float, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(float, 'y', { duration: 0.7, ease: 'power3' });
    const rTo = gsap.quickTo(float, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    list.addEventListener('mousemove', (e) => { xTo(e.clientX); yTo(e.clientY); rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6)); lastX = e.clientX; });
    list.querySelectorAll<HTMLElement>('.work-row').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        const idx = Number(row.dataset.idx);
        imgs.forEach((im, i) => gsap.to(im, { opacity: i === idx ? 1 : 0, scale: i === idx ? 1 : 1.15, duration: 0.5 }));
        gsap.to(float, { scale: 1, opacity: 1, duration: 0.5, ease: 'power3' });
      });
    });
    list.addEventListener('mouseleave', () => gsap.to(float, { scale: 0.6, opacity: 0, duration: 0.4 }));
  }
  const filters = document.querySelectorAll<HTMLButtonElement>('.filter');
  filters.forEach((f) => f.addEventListener('click', () => {
    filters.forEach((x) => x.classList.toggle('on', x === f));
    const cat = f.dataset.filter;
    const rows = document.querySelectorAll<HTMLElement>('.work-row');
    gsap.to(rows, { opacity: 0, y: 20, duration: 0.25, stagger: 0.01, onComplete: () => {
      rows.forEach((r) => (r.style.display = cat === 'All' || r.dataset.cat === cat ? '' : 'none'));
      gsap.to([...rows].filter((r) => r.style.display !== 'none'), { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out' });
      ScrollTrigger.refresh();
    } });
  }));
}

/* ---------- horizontal scroll (training) ---------- */
function initHorizontal() {
  const sec = document.querySelector<HTMLElement>('.hscroll');
  const track = sec?.querySelector<HTMLElement>('.h-track');
  if (!sec || !track || isMobile) return;
  const dist = () => track.scrollWidth - window.innerWidth + 40;
  gsap.to(track, { x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
}

/* ---------- 3D tilt cards ---------- */
function initTilt() {
  if (!finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      rx((py - 0.5) * -10); ry((px - 0.5) * 12);
      card.style.setProperty('--mx', `${px * 100}%`); card.style.setProperty('--my', `${py * 100}%`);
    });
    card.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
}

/* ---------- hero canvas: interactive blue particle field ---------- */
function initField() {
  const cv = document.getElementById('field') as HTMLCanvasElement | null;
  if (!cv || reduced) return;
  const ctx = cv.getContext('2d')!;
  let w = 0, h = 0, dpr = Math.min(devicePixelRatio, 2);
  const mouse = { x: -9999, y: -9999 };
  type P = { x: number; y: number; ox: number; oy: number; vx: number; vy: number };
  let pts: P[] = [];
  const resize = () => {
    w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = []; const gap = isMobile ? 34 : 28;
    for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) pts.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
  };
  resize(); addEventListener('resize', resize);
  cv.parentElement!.addEventListener('mousemove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement!.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });
  let visible = true;
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(cv);
  let t = 0;
  gsap.ticker.add(() => {
    if (!visible) return;
    t += 0.01; ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, dist = Math.hypot(dx, dy), R = 140;
      if (dist < R) { const f = (1 - dist / R) * 2.2; p.vx += (dx / dist) * f; p.vy += (dy / dist) * f; }
      const wave = Math.sin(p.ox * 0.012 + t * 2) * Math.cos(p.oy * 0.012 + t) * 3;
      p.vx += (p.ox - p.x) * 0.06; p.vy += (p.oy + wave - p.y) * 0.06; p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
      const off = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 30);
      ctx.fillStyle = off > 0.05 ? `rgba(47,91,255,${0.35 + off * 0.65})` : 'rgba(10,18,48,0.16)';
      const s = 1.4 + off * 2.2; ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, Math.PI * 2); ctx.fill();
    }
  });
}

/* ---------- small extras ---------- */
function initExtras() {
  // copy email
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach((el) => el.addEventListener('click', async (e) => {
    e.preventDefault();
    try { await navigator.clipboard.writeText(el.dataset.copy!); } catch {}
    const lbl = el.querySelector('.copy-lbl'); if (!lbl) return;
    const old = lbl.textContent; lbl.textContent = 'Copied to clipboard ✓'; setTimeout(() => (lbl.textContent = old), 1800);
  }));
  // local time
  const clock = document.getElementById('clock');
  if (clock) { const tick = () => (clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date())); tick(); setInterval(tick, 1000); }
  // easter egg: type "hire"
  let buf = '';
  addEventListener('keydown', (e) => {
    buf = (buf + e.key.toLowerCase()).slice(-4);
    if (buf === 'hire') confetti();
  });
  document.querySelectorAll('[data-confetti]').forEach((b) => b.addEventListener('click', confetti));
}

function confetti() {
  const colors = ['#2f5bff', '#6f8cff', '#0a1230', '#b9c8ff', '#ffffff'];
  for (let i = 0; i < 90; i++) {
    const s = document.createElement('i');
    s.style.cssText = `position:fixed;z-index:9990;left:50%;top:50%;width:${6 + Math.random() * 8}px;height:${10 + Math.random() * 10}px;background:${colors[i % 5]};border-radius:2px;pointer-events:none`;
    document.body.appendChild(s);
    gsap.to(s, { x: (Math.random() - 0.5) * innerWidth, y: (Math.random() - 0.7) * innerHeight, rotation: Math.random() * 720, duration: 1.4 + Math.random(), ease: 'power3.out' });
    gsap.to(s, { opacity: 0, delay: 1.2, duration: 0.8, onComplete: () => s.remove() });
  }
  const toast = document.getElementById('toast');
  if (toast) { toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3200); }
}

/* ---------- boot ---------- */
export async function boot() {
  initLenis();
  initCursor();
  initMagnetic();
  initNav();
  initLinks();
  initExtras();
  initField();
  // prepare hero split before the preloader leaves
  document.querySelectorAll<HTMLElement>('.hero-title').forEach(splitWords);
  lenis?.stop();
  await preloader();
  lenis?.start();
  heroIn();
  initReveals();
  initMarquee();
  initTimeline();
  initWork();
  initHorizontal();
  initTilt();
  if (location.hash) setTimeout(() => { const t = document.querySelector<HTMLElement>(location.hash); if (t) scrollTo(t); }, 300);
  addEventListener('load', () => ScrollTrigger.refresh());
}
