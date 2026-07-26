// ============================================================
// SCLP — Hero terminal live-tick simulation (illustrative only)
// ============================================================
(function () {
  const modeEl = document.getElementById('t-mode');
  const reasonEl = document.getElementById('t-reason');
  const emaEl = document.getElementById('t-ema');
  const crossEl = document.getElementById('t-cross');
  const c1 = document.getElementById('c1');
  const c2 = document.getElementById('c2');
  const c3 = document.getElementById('c3');
  const slEl = document.getElementById('t-sl');
  const tpEl = document.getElementById('t-tp');

  if (!modeEl) return; // not on this page

  let aggressive = true;
  let bars = 2;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function tick() {
    aggressive = Math.random() > 0.35;
    bars = Math.min(bars + 1, 9);
    if (Math.random() > 0.85) bars = 0;

    const rsi = aggressive ? rand(56, 68) : rand(45, 58);
    const stoch = aggressive ? rand(58, 74) : rand(46, 60);
    const m15pts = aggressive ? rand(90, 160) : rand(20, 90);
    const emasep = aggressive ? rand(45, 80) : rand(10, 45);
    const atrPts = rand(280, 420);
    const slMult = aggressive ? 0.8 : 1.2;

    modeEl.textContent = aggressive ? '⚡ AGGRESSIVE' : '🛡 CONSERVATIVE';
    modeEl.className = 'term-value ' + (aggressive ? 'tag-red' : 'tag-gold');
    reasonEl.textContent = `M15: ${m15pts.toFixed(0)}pts · EMAsep: ${emasep.toFixed(0)}`;

    const bullish = rsi > 50;
    emaEl.textContent = bullish ? 'FAST ABOVE ▲' : 'FAST BELOW ▼';
    emaEl.className = 'term-value ' + (bullish ? 'ok' : 'no');
    crossEl.textContent = `${bullish ? '▲ BULL' : '▼ BEAR'} (${bars} bars)`;
    crossEl.className = 'term-value ' + (bullish ? 'ok' : 'no');

    c1.textContent = `✔ ${rsi.toFixed(1)}`;
    c2.textContent = `✔ ${stoch.toFixed(1)}`;
    c3.textContent = '✔ ALIGNED';

    slEl.textContent = `${atrPts.toFixed(0)} pts (${slMult.toFixed(1)}x ATR)`;
    tpEl.textContent = aggressive
      ? '2R (40%) · 4R (30%) · 🏃 (30%)'
      : '1R (50%) · 2R (25%) · 🏃 (25%)';
  }

  tick();
  setInterval(tick, 2600);
})();

// ============================================================
// Waitlist form — static/no-backend handling
// ============================================================
(function () {
  const form = document.getElementById('waitlist-form');
  if (!form) return;
  const successState = document.getElementById('success-state');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // NOTE: this form has no backend wired up yet. To actually receive
    // submissions, connect it to a form service (e.g. Formspree, Basin,
    // Getform) or your own endpoint, then POST the field values there
    // instead of just showing the success state below.
    form.style.display = 'none';
    successState.style.display = 'block';
  });
})();
