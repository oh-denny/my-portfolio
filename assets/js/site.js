(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Menu do celular */
  const menuBtn = $('.menu-btn'), menu = $('#menu');
  const setMenu = open => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });

  /* Artigos: filtros e "Show all" */
  const FIRST = 8;
  const pubs = $('.pubs'), rows = $$('li', pubs), dots = $$('.dots i');
  const filters = $$('.filters .pill'), more = $('.more');
  let kind = 'all', all = false;
  const hit = el => kind === 'all' || el.dataset.k.includes(kind);
  const list = () => {
    let n = 0;
    rows.forEach(li => { const h = hit(li); if (h) n++; li.hidden = !h || (!all && n > FIRST); });
    dots.forEach(d => d.classList.toggle('dim', !hit(d)));
    filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === kind)));
    more.hidden = all || n <= FIRST;
    more.textContent = 'Show all ' + n;
    pubs.classList.add('ready');
  };
  filters.forEach(b => b.addEventListener('click', () => { kind = b.dataset.filter; all = false; list(); }));
  more.addEventListener('click', () => {
    all = true; list();
    const next = rows.filter(li => !li.hidden)[FIRST];
    if (next) $('a', next).focus({ preventScroll: true });
  });
  list();

  /* "Billing and invoices" abre o <details> */
  const billing = $('#billing');
  const openBilling = () => { if (location.hash === '#billing') { billing.open = true; billing.scrollIntoView(); } };
  $$('a[href="#billing"]').forEach(a => a.addEventListener('click', () => { billing.open = true; }));
  addEventListener('hashchange', openBilling);
  openBilling();

  /* Retorno do FormSubmit (?sent=1) */
  if (new URLSearchParams(location.search).get('sent') === '1') $('.sent').textContent = 'Message sent successfully!', $('.sent').hidden = false;

  /* Animação: cada ponto é uma célula; UMAP, hélice de DNA e rede */
  const PAL = ['#E8754A', '#3868B0', '#DB4846', '#7CC6C8', '#3F8F63', '#22523F', '#8CC670', '#1F6B74', '#A9552D'];
  const CAPTIONS = [
    'Traced from my own BD Rhapsody single-cell UMAP.',
    'The same dots as a double helix, for WES and panel variant calling.',
    'And as a network, for multi-omics and systems biology.'
  ];
  const ICON = { pause: 'M3 2h4v12H3zM9 2h4v12H9z', play: 'M4 2l10 6-10 6z' };
  const hero = $('.hero'), canvas = $('canvas', hero), stage = $('.stage'), caption = $('.caption');
  const shapeBtns = $$('[data-shape]'), playBtn = $('.play');
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width: 759.98px)');
  let P = [], groups = [], S = null, W = 0, H = 0, dpr = 1;
  let shape = 0, play = !reduce.matches, visible = true, ready = false, raf = 0, t0 = 0, busyUntil = 0, mouse = null;

  const ui = () => {
    shapeBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === shape)));
    caption.textContent = CAPTIONS[shape];
    playBtn.setAttribute('aria-label', play ? 'Pause animation' : 'Play animation');
    $('path', playBtn).setAttribute('d', play ? ICON.pause : ICON.play);
  };
  const kick = () => {
    if (raf || !ready || !visible || document.hidden) return;
    raf = requestAnimationFrame(t => { raf = 0; draw(t); });
  };
  const go = n => {
    P.forEach(p => { p.fx = p.x - p.ox; p.fy = p.y - p.oy; });
    t0 = performance.now(); busyUntil = t0 + 2600; shape = n;
    ui(); kick();
  };
  const fit = () => {
    W = hero.offsetWidth; H = hero.offsetHeight; dpr = Math.min(2, devicePixelRatio || 1);
    const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    let x = 0, y = 0, e = stage;
    while (e && e !== hero) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    S = { x: x + stage.offsetWidth / 2, y: y + stage.offsetHeight / 2, r: Math.min(stage.offsetWidth / 2.06, stage.offsetHeight / 1.44) };
    kick();
  };

  function build(data) {
    let s = 7;
    const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const nodes = [];
    let tries = 0;
    while (nodes.length < 30 && tries++ < 4000) {
      const x = (R() * 2 - 1) * .95, y = (R() * 2 - 1) * .62;
      if ((x * x) / .95 + (y * y) / .42 > 1) continue;
      if (nodes.every(n => Math.hypot(n.x - x, n.y - y) > .2)) nodes.push({ x, y, r: .025 + R() * R() * .075, k: nodes.length % 9 });
    }
    const by = PAL.map((_, k) => nodes.map((n, i) => n.k === k ? i : -1).filter(i => i >= 0));
    const edges = nodes.map((n, i) => nodes.map((m, j) => [j, Math.hypot(n.x - m.x, n.y - m.y)])
      .filter(e => e[0] !== i).sort((a, b) => a[1] - b[1]).slice(0, 3).map(e => e[0]));
    P = data.map(([x, y, k], i) => {
      const own = by[k].length ? by[k][i % by[k].length] : 0, n = nodes[own];
      const a = R() * 6.283, q = Math.sqrt(R()) * n.r, e = nodes[edges[own][i % 3]], u = R();
      const net = R() < .42 ? [n.x + (e.x - n.x) * u, n.y + (e.y - n.y) * u] : [n.x + Math.cos(a) * q, n.y + Math.sin(a) * q];
      return {
        k, um: [x, y], net, hu: R() * 2 - 1, strand: [0, 2, 6, 8].includes(k) ? 0 : Math.PI,
        rung: i % 5 === 0 ? R() * 2 - 1 : null, j: [R() - .5, R() - .5], ph: R() * 6.283, del: R() * 700,
        sx: R(), sy: R(), x: 0, y: 0, fx: 0, fy: 0, ox: 0, oy: 0
      };
    });
    groups = PAL.map((_, k) => P.filter(p => p.k === k));
    fit();
    P.forEach(p => { p.x = p.fx = p.sx * W; p.y = p.fy = p.sy * H; });
    t0 = performance.now() + 150; busyUntil = t0 + 2600; ready = true;
    setInterval(() => { if (play && !reduce.matches && visible && !document.hidden) go((shape + 1) % 3); }, 7500);
    kick();
  }

  function draw(t) {
    const still = reduce.matches, T = still ? 0 : t / 1000;
    const step = phone.matches ? 2 : 1, base = S.r < 240 ? 1.5 : Math.max(1.7, S.r / 170);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    groups.forEach((G, k) => {
      ctx.fillStyle = PAL[k];
      ctx.beginPath();
      for (let i = 0; i < G.length; i += step) {
        const p = G[i];
        let x, y, z = 1;
        if (shape === 0) { [x, y] = p.um; }
        else if (shape === 1) {
          const line = p.rung === null, v = line ? 1 : p.rung, q = line ? p.hu : Math.round(p.hu * 12) / 12;
          const b = q * 6.6 + T * .55 + p.strand, jj = line ? .035 : .008;
          const hx = q * 1.02 + p.j[0] * jj, hy = Math.sin(b) * .27 * v + p.j[1] * jj;
          z = 1 + .45 * Math.cos(b) * v; x = hx * .94 + hy * .3; y = hy * .94 - hx * .36;
        } else { [x, y] = p.net; }
        let tx = S.x + x * S.r, ty = S.y + y * S.r;
        if (!still) {
          tx += Math.sin(T * .9 + p.ph) * S.r * .006;
          ty += Math.cos(T * .8 + p.ph * 2) * S.r * .006;
          let e = Math.min(1, Math.max(0, (t - t0 - p.del) / 1500));
          if (e < 1) {
            e = e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
            const dx = tx - p.fx, dy = ty - p.fy, w = Math.sin(e * Math.PI) * .16;
            tx = p.fx + dx * e - dy * w; ty = p.fy + dy * e + dx * w;
          }
          let ax = 0, ay = 0;
          if (mouse) {
            const dx = tx - mouse.x, dy = ty - mouse.y, D = Math.hypot(dx, dy) || 1, R = S.r * .26;
            if (D < R) { const f = (1 - D / R) * R * .55; ax = dx / D * f; ay = dy / D * f; }
          }
          p.ox += (ax - p.ox) * .14; p.oy += (ay - p.oy) * .14;
          tx += p.ox; ty += p.oy;
        }
        p.x = tx; p.y = ty;
        const r = base * z;
        ctx.moveTo(tx + r, ty);
        ctx.arc(tx, ty, r, 0, 6.2832);
      }
      ctx.fill();
    });
    if (!still && (play || mouse || t < busyUntil)) kick();
  }

  shapeBtns.forEach((b, i) => b.addEventListener('click', () => { play = false; go(i); }));
  playBtn.addEventListener('click', () => { play = !play; if (play) go((shape + 1) % 3); else ui(); });
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = hero.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    kick();
  });
  hero.addEventListener('pointerleave', () => { mouse = null; busyUntil = Math.max(busyUntil, performance.now() + 1000); });
  document.addEventListener('visibilitychange', kick);
  reduce.addEventListener('change', () => { play = !reduce.matches; if (!play) shape = 0; ui(); kick(); });
  new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; kick(); }).observe(hero);
  new ResizeObserver(fit).observe(hero);
  ui();

  fetch('./assets/data/umap.json')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(build)
    .catch(() => {
      /* sem o arquivo de dados: nove grupos aproximados */
      const d = [];
      for (let i = 0; i < 2400; i++) {
        const k = i % 9, a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * .2;
        d.push([Math.cos(k * .7) * .7 + Math.cos(a) * r, Math.sin(k * .7) * .45 + Math.sin(a) * r, k]);
      }
      build(d);
    });
})();
