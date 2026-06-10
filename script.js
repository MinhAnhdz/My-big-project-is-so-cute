(function () {
  /* ---- slide logic ---- */
  let cur = 0, total = 4, playing = true, timer = null;
  let maxSeen = 0;
  const sr = document.getElementById('sr');
  const pf = document.getElementById('pf');
  const pl = document.getElementById('plabel');
  const pb = document.getElementById('pb');
  const nb = document.getElementById('nb');
  const ab = document.getElementById('ab');
  const ai = document.getElementById('ai');
  const ctaBtn = document.getElementById('ctaBtn');
  const dots = [...document.getElementById('dots').querySelectorAll('.dot-btn')];

  function updateCta() {
    if (maxSeen >= total - 1) {
      ctaBtn.disabled = false;
      ctaBtn.textContent = 'Bắn pháo hoa! 🎊';
    }
  }

  window.goTo = function (i) {
    cur = i;
    if (cur > maxSeen) { maxSeen = cur; updateCta(); }
    sr.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle('on', j === cur));
    pf.style.width = `${(cur + 1) / total * 100}%`;
    pl.textContent = `${cur + 1}/${total}`;
    pb.disabled = cur === 0;
    nb.disabled = cur === total - 1;
  };

  window.next = function () { if (cur < total - 1) goTo(cur + 1); };
  window.prev = function () { if (cur > 0) goTo(cur - 1); };

  function startAuto() {
    timer = setInterval(() => { goTo(cur < total - 1 ? cur + 1 : 0); }, 3200);
  }
  window.toggleAuto = function () {
    playing = !playing;
    if (playing) { startAuto(); ai.className = 'ti ti-player-pause'; ab.classList.add('on'); }
    else { clearInterval(timer); ai.className = 'ti ti-player-play'; ab.classList.remove('on'); }
  };

  window.handleCta = function () { if (!ctaBtn.disabled) boom(); };

  /* swipe */
  let tx = 0;
  sr.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  sr.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 35) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  /* ---- cover → wishes transition ---- */
  document.getElementById('envBtn').addEventListener('click', function () {
    document.getElementById('coverPage').classList.replace('visible', 'hidden');
    document.getElementById('wishesPage').classList.replace('hidden', 'visible');
    startAuto();
  });

  /* ---- canvas bg stars ---- */
  const bgc = document.getElementById('bgc');
  const bctx = bgc.getContext('2d');
  function sizeBg() {
    bgc.width = bgc.offsetWidth || 420;
    bgc.height = bgc.offsetHeight || window.innerHeight;
  }
  sizeBg();
  window.addEventListener('resize', sizeBg);
  const bgStars = Array.from({ length: 100 }, () => ({
    x: Math.random() * 420, y: Math.random() * 900,
    r: Math.random() * 1.5 + 0.3,
    a: Math.random(), da: (Math.random() - 0.5) * 0.012
  }));
  function drawBg() {
    bctx.clearRect(0, 0, bgc.width, bgc.height);
    bgStars.forEach(s => {
      s.a = Math.max(0.05, Math.min(1, s.a + s.da));
      if (s.a <= 0.05 || s.a >= 1) s.da *= -1;
      bctx.beginPath(); bctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      bctx.fillStyle = `rgba(255,240,200,${s.a})`; bctx.fill();
    });
    requestAnimationFrame(drawBg);
  }
  drawBg();

  /* ---- lanterns ---- */
  const lc = document.getElementById('lanterns');
  const lcolors = ['#ff6b6b', '#ffd93d', '#ff9f43', '#ff758c', '#a29bfe'];
  for (let i = 0; i < 8; i++) {
    const l = document.createElement('div'); l.className = 'lantern';
    const c = lcolors[i % lcolors.length];
    l.style.cssText = `left:${8 + i * 12}%;bottom:-30px;background:${c};box-shadow:0 0 12px ${c}55;--dur:${7 + Math.random() * 5}s;--del:${Math.random() * 6}s;`;
    l.innerHTML = `<span style="font-size:10px;color:rgba(0,0,0,.5)">丰</span>`;
    lc.appendChild(l);
  }

  /* ---- petals ---- */
  const pc = document.getElementById('petals');
  const pcols = ['rgba(255,150,180,.7)', 'rgba(255,200,220,.8)', 'rgba(255,180,160,.7)', 'rgba(220,150,255,.7)'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div'); p.className = 'petal';
    p.style.cssText = `left:${Math.random() * 100}%;top:-20px;background:${pcols[i % 4]};transform:rotate(${Math.random() * 360}deg);--dur:${5 + Math.random() * 5}s;--del:${Math.random() * 7}s;`;
    pc.appendChild(p);
  }

  /* ---- confetti ---- */
  const cc = document.getElementById('conf');
  const cctx = cc.getContext('2d');
  let parts = [];
  function boom() {
    cc.width = cc.offsetWidth || 420;
    cc.height = cc.offsetHeight || window.innerHeight;
    const cx = cc.width / 2, cy = cc.height * 0.4;
    const cols = ['#ff758c', '#ffba57', '#80e8a0', '#80c8ff', '#c8a0ff', '#ff9eb5', '#ffd080'];
    for (let i = 0; i < 120; i++) {
      const ang = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 10;
      parts.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 6,
        col: cols[Math.floor(Math.random() * cols.length)],
        sz: 3 + Math.random() * 5, a: 1,
        rot: Math.random() * 6.28, rv: (Math.random() - 0.5) * 0.15,
        g: 0.18 + Math.random() * 0.1, shape: Math.random() > 0.45 ? 'r' : 'c'
      });
    }
    if (!animC) animateC();
  }
  let animC = false;
  function animateC() {
    animC = true;
    cctx.clearRect(0, 0, cc.width, cc.height);
    parts = parts.filter(p => p.a > 0.01);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.99; p.a -= 0.015; p.rot += p.rv;
      cctx.save(); cctx.globalAlpha = Math.max(0, p.a);
      cctx.translate(p.x, p.y); cctx.rotate(p.rot); cctx.fillStyle = p.col;
      if (p.shape === 'r') { cctx.fillRect(-p.sz / 2, -p.sz / 4, p.sz, p.sz / 2); }
      else { cctx.beginPath(); cctx.arc(0, 0, p.sz / 2, 0, Math.PI * 2); cctx.fill(); }
      cctx.restore();
    });
    if (parts.length > 0) requestAnimationFrame(animateC);
    else { animC = false; cctx.clearRect(0, 0, cc.width, cc.height); }
  }
})();