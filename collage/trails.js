/* xgassman collage: GeoCities-style mouse trails.
   The five floppy disks in the footer switch them; only one runs at a time.
     cyan   = sparkles          green  = snake of game icons
     pink   = text trail        yellow = fairy dust
     black  = Floppy chases your cursor (and naps when you stop)
   Off on touch screens and for "reduce motion"; paused while the TV game is
   on or while you draw in Paint. The choice is remembered in this browser. */
(() => {
  const KEY = 'xg-trail';
  const group = document.getElementById('trails');
  if (!group) return;
  const buttons = [...group.querySelectorAll('button[data-trail]')];
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} },
  };

  // ---------------------------------------------------------------- canvas
  const cv = document.createElement('canvas');
  cv.className = 'trail-layer';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  addEventListener('resize', size);

  const img = (src) => { const i = new Image(); i.src = src; return i; };
  const ICONS = ['superpets', 'pope', 'wasteland', 'cakeland', 'dice', 'downhill', 'spectrum', 'stickies', 'langton'].map((n) => img('/favicons/' + n + '.png'));
  const FLOPPY = img('img/floppy.png');
  const COLORS = ['#ff3fbf', '#29e6ff', '#d9ff3a', '#ffe14a', '#ffffff', '#7a2cff'];
  const TEXT = 'xgassman.com ';

  // ---------------------------------------------------------------- state
  let mode = null, mx = -100, my = -100, lastMove = 0, inside = false, running = false;
  let parts = [];                                   // sparkles + fairy dust
  let chain = [];                                   // snake + text positions
  const chaser = { x: -60, y: -60, flip: false, moving: false };

  function paused() {
    if (document.getElementById('tvbox')?.classList.contains('on')) return true;
    const sheet = document.getElementById('paint-sheet');
    if (sheet && sheet.matches(':hover')) return true;
    return false;
  }

  function setMode(m, save) {
    mode = m;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.trail === m)));
    if (save) store.set(m);
    parts = []; chain = [];
    chaser.x = mx; chaser.y = my;
    ctx.clearRect(0, 0, W, H);
    if (m) start();
  }

  // --------------------------------------------------------------- input
  addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY; lastMove = performance.now(); inside = true;
    if (!mode || paused()) return;
    if (mode === 'cyan') for (let i = 0; i < 2; i++) parts.push({ k: 'star', x: mx + rnd(-6, 6), y: my + rnd(-6, 6), vx: rnd(-.4, .4), vy: rnd(-.2, .6), life: 1, s: rnd(4, 9), c: pick(COLORS), r: rnd(0, 3) });
    if (mode === 'yellow') for (let i = 0; i < 3; i++) parts.push({ k: 'dust', x: mx, y: my, vx: rnd(-1.6, 1.6), vy: rnd(-2.4, .4), life: 1, s: rnd(1.5, 3.5), h: (performance.now() / 6 + rnd(0, 60)) % 360 });
    if (parts.length > 400) parts.splice(0, parts.length - 400);
    start();
  }, { passive: true });
  document.addEventListener('mouseleave', () => { inside = false; });

  // ---------------------------------------------------------------- draw
  function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
  function frame(now) {
    ctx.clearRect(0, 0, W, H);
    if (!mode || paused()) { running = false; parts = []; return; }
    let busy = false;

    // particles
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.k === 'dust') { p.vy += .08; p.life -= .018; } else { p.life -= .025; p.r += .05; }
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      if (p.k === 'star') star(p.x, p.y, p.s * (.6 + .4 * Math.sin(now / 60 + p.r * 9)), p.c, p.r);
      else { ctx.fillStyle = `hsl(${p.h} 100% 65%)`; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * p.life, 0, 7); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    if (parts.length) busy = true;

    // follow-the-leader chains
    if ((mode === 'green' || mode === 'pink') && inside) {
      const n = mode === 'green' ? ICONS.length : TEXT.length;
      const gap = mode === 'green' ? 22 : 13;
      while (chain.length < n) chain.push({ x: mx, y: my });
      let lx = mx + (mode === 'green' ? 18 : 14), ly = my + (mode === 'green' ? 18 : 22);
      chain.forEach((c, i) => {
        const dx = lx - c.x, dy = ly - c.y, d = Math.hypot(dx, dy);
        const ease = i === 0 ? .45 : .35;
        if (d > (i === 0 ? 0 : gap)) { const t = i === 0 ? ease : (d - gap) / d; c.x += dx * (i === 0 ? ease : t); c.y += dy * (i === 0 ? ease : t); }
        if (d > .5) busy = true;
        if (mode === 'green') { const im = ICONS[i]; if (im.complete) ctx.drawImage(im, c.x - 10, c.y - 10, 20, 20); }
        else {
          ctx.font = '22px VT323, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#0d0d0f'; ctx.fillText(TEXT[i], c.x + 1.5, c.y + 1.5);
          ctx.fillStyle = COLORS[i % 3]; ctx.fillText(TEXT[i], c.x, c.y);
        }
        lx = c.x; ly = c.y;
      });
    }

    // Floppy chases the cursor, naps when it stops
    if (mode === 'black') {
      const tx = mx + 26, ty = my + 30, dx = tx - chaser.x, dy = ty - chaser.y, d = Math.hypot(dx, dy);
      chaser.moving = d > 4;
      if (chaser.moving) { const sp = Math.min(d, 4.2); chaser.x += dx / d * sp; chaser.y += dy / d * sp; if (Math.abs(dx) > 2) chaser.flip = dx < 0; busy = true; }
      const asleep = !chaser.moving && now - lastMove > 2500;
      const hop = chaser.moving ? Math.abs(Math.sin(now / 70)) * 4 : 0;
      ctx.save();
      ctx.translate(chaser.x, chaser.y - hop);
      if (chaser.flip) ctx.scale(-1, 1);
      if (asleep) ctx.rotate(-.12);
      if (FLOPPY.complete) ctx.drawImage(FLOPPY, -20, -22, 40, 44);
      ctx.restore();
      if (asleep) {
        ctx.font = '20px VT323, monospace'; ctx.fillStyle = '#7a2cff'; ctx.textAlign = 'left';
        const t = (now / 700) % 3;
        for (let i = 0; i < 3; i++) { if (t > i) { ctx.globalAlpha = 1 - (t - i) / 3; ctx.fillText('z', chaser.x + 16 + i * 8, chaser.y - 20 - i * 10); } }
        ctx.globalAlpha = 1;
      }
      busy = true;   // keeps animating the snoring
    }

    if (busy || mode === 'green' || mode === 'pink') requestAnimationFrame(frame);
    else running = false;
  }

  function star(x, y, s, c, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = c;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .32 : s; const a = i * Math.PI / 4; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // ------------------------------------------------------------- buttons
  function allowed() { return fine.matches && !still.matches; }
  function refresh() {
    const ok = allowed();
    group.classList.toggle('off', !ok);
    buttons.forEach((b) => { b.disabled = !ok; });
    group.title = ok ? 'Mouse trails: click a disk to turn one on, click it again to turn it off'
      : (still.matches ? 'Mouse trails are off because your device asks for less motion' : 'Mouse trails need a mouse');
    if (!ok) setMode(null, false);
    else if (!mode && store.get()) setMode(store.get(), false);
  }
  buttons.forEach((b) => b.addEventListener('click', () => setMode(mode === b.dataset.trail ? null : b.dataset.trail, true)));
  document.getElementById('trails-off')?.addEventListener('click', () => setMode(null, true));
  fine.addEventListener?.('change', refresh);
  still.addEventListener?.('change', refresh);
  // resume after the TV turns off
  document.getElementById('tv-power')?.addEventListener('click', () => setTimeout(() => mode && start(), 50));
  refresh();
})();
