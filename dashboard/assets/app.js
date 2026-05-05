/* S·PRO · The Hub · Project Assurance dashboard */

(() => {
  'use strict';

  /* ---------- Number counters ---------- */
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const fmt = (n, decimals) => {
    if (decimals > 0) return n.toFixed(decimals);
    return Math.round(n).toLocaleString('en-US');
  };
  const animateCounter = (el) => {
    if (el.dataset._done === '1') return;
    el.dataset._done = '1';
    const target = parseFloat(el.dataset.counter);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const v = target * ease(t);
      el.textContent = fmt(v, decimals);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target, decimals);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Reveal-on-scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-counter]').forEach(animateCounter);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* Counter observer — for [data-counter] outside .reveal containers */
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      animateCounter(e.target);
      counterIO.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-counter]').forEach((el) => {
    if (el.closest('.hero')) return;       // hero fires immediately below
    if (el.closest('.reveal')) return;     // already handled by io above
    counterIO.observe(el);
  });

  /* Hero counters fire immediately (above the fold) */
  document.querySelectorAll('.hero [data-counter]').forEach(animateCounter);

  /* ---------- Smooth scroll w/ sticky nav offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.pageYOffset - 60;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Charts ---------- */
  if (typeof Chart === 'undefined') return;

  const baseGrid = 'rgba(255,255,255,0.06)';
  const baseTick = '#8b94ad';
  const fontFamily = "'Inter', system-ui, sans-serif";
  Chart.defaults.font.family = fontFamily;
  Chart.defaults.color = baseTick;
  Chart.defaults.plugins.legend.labels.color = '#cdd2e0';
  Chart.defaults.plugins.legend.labels.boxWidth = 10;
  Chart.defaults.plugins.legend.labels.boxHeight = 10;
  Chart.defaults.plugins.legend.labels.padding = 14;
  Chart.defaults.plugins.legend.labels.font = { size: 12, weight: '500' };
  Chart.defaults.plugins.tooltip.backgroundColor = '#11141f';
  Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.titleFont = { weight: '600' };
  Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
  Chart.defaults.plugins.tooltip.cornerRadius = 8;

  const buildGradient = (ctx, c1, c2) => {
    const g = ctx.createLinearGradient(0, 0, 0, 320);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    return g;
  };

  /* --- Issues by repo --- */
  const issuesEl = document.getElementById('chart-issues');
  if (issuesEl) {
    const ctx = issuesEl.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['telegraph', 'backend', 'admin', 'webapp'],
        datasets: [
          {
            label: 'Bugs',
            data: [2, 43, 26, 167],
            backgroundColor: buildGradient(ctx, 'rgba(244,63,94,0.95)', 'rgba(244,63,94,0.4)'),
            borderRadius: 6,
            borderSkipped: false,
          },
          {
            label: 'Code smells',
            data: [26, 278, 490, 1589],
            backgroundColor: buildGradient(ctx, 'rgba(124,58,237,0.95)', 'rgba(6,182,212,0.5)'),
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: {
            beginAtZero: true,
            grid: { color: baseGrid, drawBorder: false },
            ticks: { font: { size: 11 } },
          },
        },
        plugins: { legend: { position: 'top', align: 'end' } },
        animation: { duration: 1100, easing: 'easeOutCubic' },
      },
    });
  }

  /* --- LoC distribution --- */
  const locEl = document.getElementById('chart-loc');
  if (locEl) {
    const ctx = locEl.getContext('2d');
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['hub-v3-webapp', 'hub-v2-backend', 'hub-v2-admin', 'hub-v2-telegraph'],
        datasets: [
          {
            data: [63476, 32138, 18891, 5170],
            backgroundColor: ['#7c3aed', '#06b6d4', '#22c55e', '#f43f5e'],
            borderColor: '#0b0d16',
            borderWidth: 4,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: { position: 'right', align: 'center' },
          tooltip: {
            callbacks: {
              label: (item) => {
                const total = item.dataset.data.reduce((a, b) => a + b, 0);
                const v = item.parsed;
                const pct = ((v / total) * 100).toFixed(1);
                return ` ${item.label}: ${v.toLocaleString()} LoC (${pct}%)`;
              },
            },
          },
        },
        animation: { duration: 1200, easing: 'easeOutCubic' },
      },
    });
  }

  /* --- Run outcomes --- */
  const runsEl = document.getElementById('chart-runs');
  if (runsEl) {
    const ctx = runsEl.getContext('2d');
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Passed', 'Failed', 'Blocked'],
        datasets: [
          {
            data: [45, 2, 12],
            backgroundColor: ['#22c55e', '#ef4444', '#f59e0b'],
            borderColor: '#0b0d16',
            borderWidth: 4,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { position: 'bottom', align: 'center' },
          tooltip: {
            callbacks: {
              label: (item) => {
                const total = item.dataset.data.reduce((a, b) => a + b, 0);
                const v = item.parsed;
                const pct = ((v / total) * 100).toFixed(1);
                return ` ${item.label}: ${v} ACs (${pct}%)`;
              },
            },
          },
        },
        animation: { duration: 1200, easing: 'easeOutCubic' },
      },
    });
  }
})();
