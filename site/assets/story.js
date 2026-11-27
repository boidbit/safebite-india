// site/assets/story.js -- drives /story/ (site/pages/story.js, assets/story.css).
// Writes each scene's scroll progress (0..1) to --p, counts the numbers up,
// moves the label decoder one step at a time and fills the sugar jar. With
// reduced motion it does none of that: every scene just shows its end state.
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scenes = [].slice.call(document.querySelectorAll('[data-scene]'));
  var jar = document.querySelector('.st-jar');
  var DAYS = 365;

  function fmt(n, dec) { return dec ? n.toFixed(dec) : Math.round(n).toLocaleString('en-IN'); }

  // The jar: one sugar cube per day, stacked from the bottom.
  var COLS = 13, ROWS = Math.ceil(DAYS / COLS);
  function drawJar(days) {
    if (!jar) return;
    var ctx = jar.getContext('2d'), W = jar.width, H = jar.height;
    var pad = 22, top = 46, cell = (W - pad * 2) / COLS, rowH = (H - top - pad) / ROWS;
    ctx.clearRect(0, 0, W, H);
    // glass
    ctx.strokeStyle = 'rgba(251,247,238,.35)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(pad - 8, top - 26); ctx.lineTo(pad - 8, H - 14); ctx.quadraticCurveTo(pad - 8, H - 4, pad + 4, H - 4);
    ctx.lineTo(W - pad - 4, H - 4); ctx.quadraticCurveTo(W - pad + 8, H - 4, W - pad + 8, H - 14); ctx.lineTo(W - pad + 8, top - 26); ctx.stroke();
    ctx.fillStyle = 'rgba(251,247,238,.06)'; ctx.fillRect(pad - 8, top - 26, W - pad * 2 + 16, H - top + 22);
    for (var i = 0; i < days; i++) {
      var c = i % COLS, r = Math.floor(i / COLS);
      // a little jitter so it reads as a pile, the same every time
      var jx = ((i * 37) % 7 - 3) * 0.35, jy = ((i * 53) % 5 - 2) * 0.3;
      var x = pad + c * cell + jx + 1.5, y = H - pad - (r + 1) * rowH + jy + 1.5;
      var fresh = i === days - 1;
      ctx.fillStyle = fresh ? '#e8a33d' : '#f4efe3';
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, cell - 3, rowH - 3, 2) : ctx.rect(x, y, cell - 3, rowH - 3); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(x, y + rowH - 6, cell - 3, 3);
    }
  }

  function decode(scene, p) {
    var n = +scene.getAttribute('data-steps');
    var step = Math.min(n - 1, Math.floor(p * n * 0.999));
    var calls = scene.querySelectorAll('.st-call');
    for (var i = 0; i < calls.length; i++) {
      var term = scene.querySelector('.st-term[data-term="' + calls[i].getAttribute('data-for') + '"]');
      var on = i === step, past = i < step;
      calls[i].classList.toggle('on', on);
      calls[i].classList.toggle('past', past);
      term.classList.toggle('on', on);
      term.classList.toggle('seen', past);
      term.classList.toggle('ok', calls[i].classList.contains('st-ok'));
    }
    var no = scene.querySelector('[data-stepno]');
    if (no) no.textContent = step + 1;
  }

  function counts(scene, p) {
    var els = scene.querySelectorAll('[data-count]');
    for (var i = 0; i < els.length; i++) {
      var to = +els[i].getAttribute('data-count'), from = +(els[i].getAttribute('data-from') || 0);
      els[i].textContent = fmt(from + (to - from) * p, +els[i].getAttribute('data-dec') || 0);
    }
  }

  // How far each part of a scene has got, from the scene's overall --p.
  function update() {
    var vh = window.innerHeight;
    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i], r = s.getBoundingClientRect();
      var p = reduce ? 1 : Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
      if (s._p === p) continue;
      s._p = p;
      s.style.setProperty('--p', p.toFixed(4));
      if (s.classList.contains('st-glass')) counts(s, Math.min(1, p * 2.4));
      if (s.classList.contains('st-decode')) decode(s, p);
      if (s.classList.contains('st-year')) {
        var y = Math.min(1, p / 0.8);
        var days = Math.max(1, Math.round(y * DAYS));
        counts(s, (days - 1) / (DAYS - 1));
        drawJar(days);
      }
    }
  }

  if (!reduce) document.documentElement.classList.add('st-on');
  var queued = false;
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; update(); }); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { scenes.forEach(function (s) { s._p = null; }); onScroll(); });
  update();
})();
