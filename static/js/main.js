/* ─────────────────────────────────────────────
   ALTHAF.AI — STARK INTERFACE SCRIPTS
───────────────────────────────────────────── */

// ── BOOT SEQUENCE ──────────────────────────────
window.addEventListener('load', () => {
  const boot = document.getElementById('bootScreen');
  setTimeout(() => {
    boot.classList.add('hidden');
    setTimeout(() => boot.remove(), 700);
    initAll();
  }, 2400);
});

function initAll() {
  initCursor();
  initParticles();
  initScroll();
  initCounters();
  initSkillBars();
  initNav();
  initReveal();
}

// ── CUSTOM CURSOR ──────────────────────────────
function initCursor() {
  const ring = document.getElementById('cursorRing');
  const dot  = document.getElementById('cursorDot');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1.8)';
      ring.style.borderColor = '#ffd700';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.borderColor = 'var(--arc-blue)';
    });
  });
}

// ── PARTICLES ──────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [], W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.5 + 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.85 ? '#ffd700' : '#00d4ff';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < 140; i++) particles.push(new Particle());

  // Connection lines
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#00d4ff';
          ctx.globalAlpha = (1 - d / 100) * 0.12;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(loop);
  }
  loop();
}

// ── SCROLL & NAV ──────────────────────────────
function initNav() {
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function initScroll() {
  // Smooth active nav link
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
}

// ── COUNTER ANIMATION ──────────────────────────
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  const obs  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = true;
      const target = parseFloat(e.target.dataset.target);
      const isFloat = target % 1 !== 0;
      let start = 0, duration = 1800;
      const step = t => {
        const progress = Math.min(t / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const val  = start + (target - start) * ease;
        e.target.textContent = isFloat ? val.toFixed(2) : Math.round(val);
        if (progress < 1) requestAnimationFrame(t2 => step(t2 - startTime));
      };
      let startTime;
      requestAnimationFrame(t => { startTime = t; step(0); });
    });
  }, { threshold: 0.5 });
  nums.forEach(n => obs.observe(n));
}

// ── SKILL BARS ────────────────────────────────
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  const obs  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = true;
      const pct = e.target.dataset.pct;
      e.target.querySelector('.skill-fill').style.width = pct + '%';
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
}

// ── REVEAL ON SCROLL ───────────────────────────
function initReveal() {
  const els = document.querySelectorAll(
    '.skill-card, .project-card, .cert-card, .timeline-item, .about-card, .contact-card, .extra-item'
  );
  els.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.12 });

  els.forEach(el => obs.observe(el));
}

// ── ACTIVE NAV STYLE ──────────────────────────
const styleEl = document.createElement('style');
styleEl.textContent = `.nav-link.active { color: var(--arc-blue); }`;
document.head.appendChild(styleEl);
