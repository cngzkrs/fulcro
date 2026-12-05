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

  // A soft light follows the pointer over each card.
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--x', (e.clientX - r.left) + 'px');
      c.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });
})();
