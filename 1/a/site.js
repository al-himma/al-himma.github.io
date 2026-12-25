// المكتب الخاص: فتح الأدراج، والختم، ورسالة الدعم. ما فيه تتبع، وما يطلب شي من برا.
(function () {
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var cab = document.querySelector('.cab');
  if (cab) {
    var buttons = $('button', cab), cards = $('.cards article');
    var open = function (b) {
      var top = buttons.filter(function (x) { return x.dataset.at === '0'; })[0];
      if (top !== b) { top.dataset.at = b.dataset.at; b.dataset.at = '0'; var s = top.style.cssText; top.style.cssText = b.style.cssText; b.style.cssText = s; }
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      cards.forEach(function (c) { c.classList.toggle('on', c.id === 'd-' + b.dataset.k); });
    };
    buttons.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  }

  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && 'IntersectionObserver' in window) {
    var see = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) { see.unobserve(e.target); setTimeout(function () { e.target.classList.remove('wait'); }, 350); } });
    }, { threshold: 0.7 });
    $('.stamp.seal').forEach(function (s) { s.classList.add('wait'); see.observe(s); });
  }

  var form = document.querySelector('form.ask');
  if (form) {
    var say = document.querySelector('.say');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var pick = function (n) { var i = form.querySelector('[name=' + n + ']:checked'); return i ? i.value : ''; };
      var subject = form.dataset.app + ': ' + pick('kind') + ', ' + pick('part');
      location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(form.querySelector('textarea').value.trim());
    });
    var copy = document.querySelector('[data-copy]');
    copy.addEventListener('click', function () {
      var bad = function () { say.textContent = copy.dataset.bad; };
      if (!navigator.clipboard) return bad();
      navigator.clipboard.writeText(copy.dataset.copy).then(function () { say.textContent = copy.dataset.ok; }, bad);
    });
  }

  var big = document.getElementById('try-big');
  if (big) big.addEventListener('change', function () { document.querySelector('.try').classList.toggle('big', big.checked); });
})();
