// Language: the browser's best match among the site's languages, switchable
// from the menu; right-to-left for Arabic and Hebrew.
(function () {
  var NAMES = {
    en: 'English', ar: 'العربية', ca: 'Català', hr: 'Hrvatski', cs: 'Čeština', da: 'Dansk',
    nl: 'Nederlands', fi: 'Suomi', fr: 'Français', de: 'Deutsch', el: 'Ελληνικά', he: 'עברית',
    hi: 'हिन्दी', hu: 'Magyar', id: 'Bahasa Indonesia', it: 'Italiano', ja: '日本語', ko: '한국어',
    ms: 'Bahasa Melayu', nb: 'Norsk bokmål', pl: 'Polski', pt: 'Português', ro: 'Română',
    ru: 'Русский', 'zh-Hans': '简体中文', sk: 'Slovenčina', sl: 'Slovenščina', es: 'Español',
    sv: 'Svenska', th: 'ไทย', 'zh-Hant': '繁體中文', tr: 'Türkçe', uk: 'Українська', vi: 'Tiếng Việt'
  };
  var I = window.I18N || {};
  var langs = Object.keys(NAMES).filter(function (l) { return I[l]; });
  function match(tag) {
    tag = (tag || '').toLowerCase();
    if (tag.indexOf('zh') === 0) {
      return /hant|tw|hk|mo/.test(tag) ? 'zh-Hant' : 'zh-Hans';
    }
    var base = tag.split('-')[0];
    if (base === 'no' || base === 'nn') base = 'nb';
    if (base === 'iw') base = 'he';
    return I[base] ? base : null;
  }
  var lang = 'en';
  var prefs = navigator.languages || [navigator.language];
  for (var i = 0; i < prefs.length; i++) { var m = match(prefs[i]); if (m) { lang = m; break; } }
  var q = new URLSearchParams(location.search).get('lang');
  if (q && I[q]) lang = q;

  var sel = document.querySelector('.lang-toggle');
  langs.forEach(function (l) {
    var o = document.createElement('option');
    o.value = l; o.textContent = NAMES[l];
    sel.appendChild(o);
  });
  function set(l) {
    var t = I[l] || I.en, en = I.en;
    document.documentElement.lang = l;
    document.documentElement.dir = (l === 'ar' || l === 'he') ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      n.textContent = t[k] || en[k];
    });
    if (t.meta_title) document.title = t.meta_title;
    sel.value = l;
  }
  sel.addEventListener('change', function () { set(sel.value); });
  set(lang);

  // Themes: light, dark, sunset; remembered when storage is available.
  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-set-theme');
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('fulcro-theme', t); } catch (e) {}
    });
  });

  // Try-it demo: a ten-second session adds a stone; five make a tower with
  // a glowing top, then it starts over.
  (function () {
    var btn = document.querySelector('.demo-btn');
    if (!btn) return;
    var bar = document.querySelector('.demo-ring .bar');
    var time = document.querySelector('.demo-time');
    var tower = document.querySelector('.demo-tower');
    var status = document.querySelector('.demo-status');
    var stones = [['stone_base', 130], ['stone_l', 110], ['stone_m', 92], ['stone_s', 76], ['stone_glow', 66]];
    var shift = [0, -8, 7, -5, 3], count = 0;
    function t(k) { var l = document.documentElement.lang; return ((window.I18N || {})[l] || {})[k] || (window.I18N.en || {})[k] || ''; }
    btn.addEventListener('click', function () {
      if (count >= stones.length) { tower.innerHTML = ''; count = 0; }
      btn.disabled = true; status.textContent = '';
      var start = performance.now(), dur = 10000;
      (function frame(now) {
        var p = Math.min((now - start) / dur, 1);
        bar.style.strokeDashoffset = 314 * (1 - p);
        var left = Math.ceil((1 - p) * 10);
        time.textContent = '0:' + (left < 10 ? '0' : '') + left;
        if (p < 1) return requestAnimationFrame(frame);
        var s = stones[count], img = document.createElement('img');
        img.src = 'img/' + s[0] + '.png'; img.width = s[1]; img.alt = '';
        img.style.bottom = (count * 26) + 'px';
        img.style.marginLeft = (-s[1] / 2 + shift[count]) + 'px';
        tower.appendChild(img);
        count++;
        status.textContent = count >= stones.length ? t('demo_done') : t('demo_added');
        bar.style.strokeDashoffset = 314; time.textContent = '0:10';
        btn.disabled = false;
      })(start);
    });
  })();

  // Sections fade in as they scroll into view; numbers count up once.
  function tick(el) {
    var to = +el.getAttribute('data-to'), t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('.count').forEach(tick);
      io.unobserve(e.target);
    });
  }, { threshold: .18 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
