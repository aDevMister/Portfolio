/* Motion layer: physical springs, deterministic scroll scrubbing,
   staggered entries and custom SVG arrows. No boot overlay —
   content is the focal point and appears immediately. */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* Custom SVG arrows: replace any text arrow glyphs in controls with
   one consistent drawn arrow (rotated per direction). */
const ARROW_ROTATION = { '\u2197': 0, '\u2192': 45, '\u2193': 135, '\u2191': -45 };
function arrowSvg(deg) {
  const span = document.createElement('span');
  span.className = 'svg-arrow';
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" focusable="false">' +
    '<g transform="rotate(' + deg + ' 12 12)">' +
    '<path d="M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M9 6h9v9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</g></svg>';
  return span;
}
function upgradeArrows(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const hits = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (/[\u2197\u2192\u2193\u2191]/.test(node.nodeValue) && node.parentElement.closest('a,button')) hits.push(node);
  }
  hits.forEach((node) => {
    const frag = document.createDocumentFragment();
    node.nodeValue.split(/([\u2197\u2192\u2193\u2191])/).forEach((part) => {
      if (part in ARROW_ROTATION) frag.appendChild(arrowSvg(ARROW_ROTATION[part]));
      else if (part) frag.appendChild(document.createTextNode(part));
    });
    node.replaceWith(frag);
  });
}

/* Stagger: siblings enter in sequence, capped so nothing feels late. */
function stagger() {
  if (reduced) return;
  document.querySelectorAll('.case-grid, .services-grid, .other-projects, .skills-grid').forEach((group) => {
    Array.from(group.children).forEach((child, i) => {
      child.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
    });
  });
}

/* Deterministic scrubbing: the progress bar is a pure function of
   scroll position — same scroll, same frame, no drift. */
function scrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  const render = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = 'scaleX(' + progress + ')';
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(render); }
  }, { passive: true });
  render();
}

/* Spring tilt: stiffness/damping/mass integrated per frame, so the
   card carries velocity, can be interrupted mid-flight, and settles
   back to rest instead of snapping on pointer-leave. */
function springTilt() {
  if (reduced || !finePointer) return;
  document.querySelectorAll('.hero-card, .case-media').forEach((el) => {
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: 0, last: 0 };
    const stiffness = 150, damping = 17, mass = 1;
    const step = (now) => {
      const dt = Math.min(0.032, (now - s.last) / 1000 || 0.016);
      s.last = now;
      [['x', 'vx', 'tx'], ['y', 'vy', 'ty']].forEach(([p, v, t]) => {
        const force = -stiffness * (s[p] - s[t]) - damping * s[v];
        s[v] += (force / mass) * dt;
        s[p] += s[v] * dt;
      });
      el.style.transform = 'perspective(900px) rotateX(' + s.x.toFixed(3) + 'deg) rotateY(' + s.y.toFixed(3) + 'deg)';
      const settled = Math.abs(s.x - s.tx) < 0.01 && Math.abs(s.y - s.ty) < 0.01 &&
        Math.abs(s.vx) < 0.01 && Math.abs(s.vy) < 0.01;
      if (settled) {
        s.raf = 0;
        if (s.tx === 0 && s.ty === 0) el.style.transform = '';
      } else {
        s.raf = requestAnimationFrame(step);
      }
    };
    const kick = () => { if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(step); } };
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      s.ty = ((e.clientX - r.left) / r.width - 0.5) * 6;
      s.tx = -((e.clientY - r.top) / r.height - 0.5) * 6;
      kick();
    });
    el.addEventListener('pointerleave', () => { s.tx = 0; s.ty = 0; kick(); });
  });
}


let started = false;
function init() {
  if (started || !document.querySelector('.hero-card')) return;
  started = true;
  upgradeArrows(document.body);
  stagger();
  scrollProgress();
  springTilt();
}
const observer = new MutationObserver(() => { init(); if (started) observer.disconnect(); });
observer.observe(document.documentElement, { childList: true, subtree: true });
window.addEventListener('load', init);
init();
