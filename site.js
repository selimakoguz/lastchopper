(function () {
  var az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (az || !('IntersectionObserver' in window)) return;
  // Video yalnızca görünürken oynar; oyuncu kendisi durdurduysa bir daha başlatılmaz.
  document.querySelectorAll('video[loop]').forEach(function (v) {
    var ben = false, dur = false;
    v.addEventListener('pause', function () { if (!ben) dur = true; ben = false; });
    new IntersectionObserver(function (g) {
      if (g[0].isIntersecting) { if (!dur && v.paused) { var p = v.play(); if (p) p.catch(function () {}); } }
      else if (!v.paused) { ben = true; v.pause(); }
    }, { threshold: 0.35 }).observe(v);
  });
  // Helikopterin iki dakikası: bölüm görününce geri sayar.
  document.querySelectorAll('.saat').forEach(function (s) {
    var n = +s.dataset.sn, is = 0;
    function yaz() { s.textContent = Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'); }
    new IntersectionObserver(function (g) {
      if (g[0].isIntersecting && !is) is = setInterval(function () { n = n > 0 ? n - 1 : +s.dataset.sn; yaz(); }, 1000);
      else if (!g[0].isIntersecting && is) { clearInterval(is); is = 0; }
    }).observe(s);
  });
})();
