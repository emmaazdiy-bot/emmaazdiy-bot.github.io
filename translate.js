/* Emma AZ DIY — auto language bar (Google Translate element, free).
   Auto-detects the visitor's browser language: a French browser sees the
   site in French automatically. The selector lets anyone pick any world
   language. A manual choice is remembered and never overridden. */
(function () {
  'use strict';

  function getCookie(name) {
    var m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return m ? decodeURIComponent(m[2]) : '';
  }
  function setGoogTrans(lang) {
    var v = '/en/' + lang;
    document.cookie = 'googtrans=' + v + ';path=/';
    document.cookie = 'googtrans=' + v + ';path=/;domain=.' + location.hostname;
  }
  function clearGoogTrans() {
    document.cookie = 'googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'googtrans=;path=/;domain=.' + location.hostname + ';expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }

  /* Map browser language codes to Google Translate codes. */
  function mapLang(raw) {
    if (!raw) return 'en';
    var l = raw.toLowerCase();
    if (l.indexOf('zh-tw') === 0 || l.indexOf('zh-hk') === 0 || l.indexOf('zh-mo') === 0) return 'zh-TW';
    if (l.indexOf('zh') === 0) return 'zh-CN';
    var base = l.split('-')[0];
    var map = { iw: 'he', fil: 'tl', in: 'id', nb: 'no', nn: 'no', pt: 'pt' };
    return map[base] || base;
  }

  /* Decide the language before Google's script loads, so auto-translate
     happens on first paint with no button press needed. */
  var savedChoice = '';
  try { savedChoice = localStorage.getItem('emma-lang-choice') || ''; } catch (e) {}
  if (savedChoice) {
    if (savedChoice === 'en') clearGoogTrans(); else setGoogTrans(savedChoice);
  } else if (!getCookie('googtrans')) {
    var browserLang = mapLang(navigator.language || (navigator.languages && navigator.languages[0]) || 'en');
    if (browserLang !== 'en') setGoogTrans(browserLang);
  }

  /* Language bar at the very top of every page, cream style. */
  var style = document.createElement('style');
  style.textContent =
    '.emma-langbar{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;' +
    'padding:8px 14px;background:#fbf8f2;border-bottom:1px solid #ddd0bf;' +
    'font-family:Jost,system-ui,sans-serif;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#8a7d6d}' +
    '.emma-langbar .globe{font-size:15px;letter-spacing:0}' +
    '#google_translate_element select{background:#fff;border:1px solid #c9b8a3;color:#2e2a25;' +
    'padding:5px 8px;font:inherit;font-size:13px;letter-spacing:.04em;text-transform:none;max-width:72vw;cursor:pointer}' +
    '#google_translate_element .goog-te-gadget{font-family:inherit;color:#8a7d6d}' +
    '#google_translate_element .goog-te-gadget span{display:none}' +
    '.goog-te-banner-frame{display:none!important}body{top:0!important}' +
    '.goog-text-highlight{background:none!important;box-shadow:none!important}' +
    '@media(max-width:600px){.emma-langbar{padding:7px 10px;font-size:11px;gap:7px}}';
  document.head.appendChild(style);

  var bar = document.createElement('div');
  bar.className = 'emma-langbar notranslate';
  bar.setAttribute('translate', 'no');
  bar.innerHTML = '<span class="globe" aria-hidden="true">🌐</span><span>Language</span>' +
    '<span id="google_translate_element"></span>';
  if (document.body.firstChild) {
    document.body.insertBefore(bar, document.body.firstChild);
  } else {
    document.body.appendChild(bar);
  }

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({
      pageLanguage: 'en',
      autoDisplay: false,
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, 'google_translate_element');

    /* Remember a manual choice so auto-detect never overrides it. */
    var tries = 0;
    var iv = setInterval(function () {
      var sel = document.querySelector('#google_translate_element select');
      if (sel) {
        clearInterval(iv);
        sel.setAttribute('aria-label', 'Choose your language');
        sel.addEventListener('change', function () {
          try { localStorage.setItem('emma-lang-choice', sel.value || 'en'); } catch (e) {}
        });
      } else if (++tries > 40) {
        clearInterval(iv);
      }
    }, 250);
  };

  var s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async = true;
  document.body.appendChild(s);
})();
