/* Aviso de cookies · Jorman Bravo · sin dependencias.
   Tres opciones con el mismo peso (Aceptar todas, Rechazar todas, Configurar), categorías y nada opcional antes del permiso.
   Uso: <script src="cookies.js" defer data-owner="Negocio" data-policy="cookies.html" data-key="mi-sitio"></script>
   Scripts opcionales: <script type="text/plain" data-cookie-category="analitica" data-src="..."></script>
   API: window.CookieConsent.get() · .open() · .set({analitica, marketing}) · .onChange(fn) */
(function () {
  'use strict';
  var me = document.currentScript || document.querySelector('script[src*="cookies.js"]');
  var ds = (me && me.dataset) || {};
  var base = me ? me.src.replace(/cookies\.js(\?.*)?$/, '') : '';
  var KEY = 'ck-' + (ds.key || location.pathname.split('/')[1] || 'raiz');
  var VERSION = 1, MAX_AGE = 365 * 24 * 3600e3; // se vuelve a preguntar a los 12 meses
  var en = () => ds.bilingual !== undefined && document.documentElement.lang === 'en';
  var tr = (es, english) => en() ? english : es;
  var policyUrl = () => ds.policy || base + (en() ? 'en/' : '') + 'cookies.html';
  var OWNER = ds.owner || document.title.split(/[·|]/).pop().trim();
  var categories = () => [
    { id: 'necesarias', name: tr('Necesarias', 'Essential'), desc: tr('Guardan tus preferencias, tu bolsa y tus pedidos de demostración en este navegador.', 'Store your preferences, bag, and demo orders in this browser.'), locked: true },
    { id: 'analitica', name: tr('Analítica', 'Analytics'), desc: tr('Google Analytics 4 (mediante Google Tag Manager) mide visitas y Microsoft Clarity registra interacciones enmascaradas y mapas de calor. Solo se activan si lo aceptas y pueden usar cookies opcionales de sesión.', 'Google Analytics 4 (through Google Tag Manager) measures visits and Microsoft Clarity records masked interactions and heatmaps. They only run if you accept them and may set optional session cookies.') },
    { id: 'marketing', name: ds.marketingName || 'Marketing', desc: ds.marketing || tr('Cookies de contenido externo o publicidad. Actualmente no se usan.', 'Third-party content or advertising cookies. These are currently unused.') }
  ];
  var listeners = [], banner = null, dlg = null, lastFocus = null;
  if (ds.accent) document.documentElement.style.setProperty('--ck-accent', ds.accent);

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && Date.now() - Date.parse(c.date) < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }
  function write(choice) {
    var c = { v: VERSION, date: new Date().toISOString(), necesarias: true, analitica: !!choice.analitica, marketing: !!choice.marketing };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    apply(c); return c;
  }
  function apply(c) {
    document.documentElement.classList.remove('has-cookie-banner');
    // Activa los scripts opcionales que el visitante permitió (solo una vez cada uno)
    Array.prototype.forEach.call(document.querySelectorAll('script[type="text/plain"][data-cookie-category]'), function (s) {
      if (!c || !c[s.dataset.cookieCategory] || s.dataset.done) return;
      var n = document.createElement('script');
      if (s.dataset.src) n.src = s.dataset.src; else n.textContent = s.textContent;
      s.dataset.done = '1'; s.parentNode.insertBefore(n, s.nextSibling);
    });
    listeners.forEach(function (fn) { try { fn(c); } catch (e) {} });
    try { document.dispatchEvent(new CustomEvent('cookieconsent', { detail: c })); } catch (e) {}
  }

  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (k) { n.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return n;
  }
  function buttons(onConfig) {
    var acc = h('button', { type: 'button', 'class': 'ck-btn', text: tr('Aceptar todas', 'Accept all') });
    var rej = h('button', { type: 'button', 'class': 'ck-btn', text: tr('Rechazar todas', 'Reject all') });
    acc.addEventListener('click', function () { write({ analitica: true, marketing: true }); close(); });
    rej.addEventListener('click', function () { write({ analitica: false, marketing: false }); close(); });
    var kids = [acc, rej];
    if (onConfig) { var cfg = h('button', { type: 'button', 'class': 'ck-btn', text: tr('Configurar', 'Settings') }); cfg.addEventListener('click', onConfig); kids.push(cfg); }
    return h('div', { 'class': 'ck-actions' }, kids);
  }
  function buildBanner() {
    var policy = h('a', { href: policyUrl(), text: tr('política de cookies', 'cookie policy') });
    banner = h('section', { 'class': 'ck-banner', role: 'region', 'aria-label': tr('Aviso de cookies', 'Cookie notice'), id: 'ck-banner' }, [
      h('p', { 'class': 'ck-text' }, [h('strong', { text: 'Cookies. ' }), OWNER + tr(' solo usa lo necesario para que el sitio funcione. Lo opcional (analítica y marketing) se activa únicamente si lo aceptas. Puedes cambiarlo cuando quieras. Más en la ', ' uses essential storage to keep the site working. You can accept optional cookies and change your choices at any time. Details in our '), policy, '.']),
      buttons(function () { openConfig(); })
    ]);
    banner.hidden = true;
    document.body.appendChild(banner);
  }
  function buildDialog() {
    var c = read() || { analitica: false, marketing: false };
    var title = h('h2', { id: 'ck-title', text: tr('Preferencias de cookies', 'Cookie preferences') });
    var list = h('div', { 'class': 'ck-cats' });
    categories().forEach(function (cat) {
      var id = 'ck-' + cat.id;
      var input = h('input', { type: 'checkbox', id: id, role: 'switch', 'aria-describedby': id + '-d' });
      input.checked = cat.locked ? true : !!c[cat.id]; if (cat.locked) input.disabled = true;
      list.appendChild(h('div', { 'class': 'ck-cat' }, [
        h('div', { 'class': 'ck-cat-head' }, [h('label', { 'for': id, text: cat.name + (cat.locked ? tr(' (siempre activas)', ' (always on)') : '') }), input]),
        h('p', { id: id + '-d', text: cat.desc })
      ]));
    });
    var save = h('button', { type: 'button', 'class': 'ck-btn', text: tr('Guardar mi selección', 'Save my choices') });
    save.addEventListener('click', function () { write({ analitica: dlg.querySelector('#ck-analitica').checked, marketing: dlg.querySelector('#ck-marketing').checked }); close(); });
    var x = h('button', { type: 'button', 'class': 'ck-x', 'aria-label': tr('Cerrar sin cambiar', 'Close without changes'), text: '×' });
    x.addEventListener('click', function () { dlg.close(); });
    var acts = buttons(null); acts.appendChild(save);
    dlg = h('dialog', { 'class': 'ck-dialog', 'aria-labelledby': 'ck-title' }, [x, title,
      h('p', { text: tr('Elige qué permites. Las necesarias no se pueden desactivar porque sin ellas el sitio no funciona. Tu elección se guarda en este navegador con la fecha, durante 12 meses.', 'Choose the cookies you want to allow. Essential cookies are always on. Your choices are saved in this browser for 12 months.') }),
      list, acts, h('p', { 'class': 'ck-small' }, [h('a', { href: policyUrl(), text: tr('Ver la política de cookies', 'Read the cookie policy') })])]);
    dlg.addEventListener('close', function () { if (!read()) showBanner(); if (lastFocus && lastFocus.focus) lastFocus.focus(); });
    document.body.appendChild(dlg);
  }
  var bannerSize = new ResizeObserver(function () {
    if (banner && !banner.hidden) document.documentElement.style.setProperty('--ck-banner-height', banner.offsetHeight + 'px');
  });
  function showBanner() {
    if (!banner) { buildBanner(); bannerSize.observe(banner); }
    banner.hidden = false;
    document.documentElement.classList.add('has-cookie-banner');
  }
  document.addEventListener('cafe:language', function () {
    var wasOpen = dlg && dlg.open;
    bannerSize.disconnect();
    if (banner) { banner.remove(); banner = null; }
    if (dlg) { dlg.remove(); dlg = null; }
    if (wasOpen) openConfig();
    else if (!read()) showBanner();
  });
  function close() {
    if (banner) banner.hidden = true;
    if (dlg && dlg.open) dlg.close();
  }
  function openConfig() {
    lastFocus = document.activeElement;
    if (dlg) dlg.remove(); buildDialog();
    if (banner) banner.hidden = true;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var first = dlg.querySelector('#ck-analitica'); if (first) first.focus();
  }

  // Enlace "Preferencias de cookies" en el pie (si la página no lo trae ya)
  function footerLink() {
    if (!document.querySelector('[data-cookie-prefs]')) {
      var foot = document.querySelector('footer') || document.querySelector('main');
      if (foot) {
        var p = h('p', { 'class': 'ck-foot' }, [h('button', { type: 'button', 'class': 'ck-link', 'data-cookie-prefs': '', text: tr('Preferencias de cookies', 'Cookie preferences') })]);
        if (!document.querySelector('a[href$="cookies.html"]')) { p.appendChild(document.createTextNode(' · ')); p.appendChild(h('a', { href: policyUrl(), text: tr('Política de cookies', 'Cookie policy') })); }
        foot.appendChild(p);
      }
    }
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-prefs], [data-reset-consent]');
      if (t) { e.preventDefault(); openConfig(); }
    });
  }

  window.CookieConsent = {
    get: read,
    open: openConfig,
    set: function (choice) { var c = read() || {}; return write({ analitica: 'analitica' in choice ? choice.analitica : c.analitica, marketing: 'marketing' in choice ? choice.marketing : c.marketing }); },
    onChange: function (fn) { listeners.push(fn); var c = read(); if (c) fn(c); }
  };

  function start() {
    footerLink();
    var c = read();
    if (c) apply(c);
    // La hoja de estilos se inserta desde aquí (no bloquea el pintado). El aviso aparece cuando ya tiene estilo y no mueve el contenido: es fijo.
    var css = document.querySelector('link[href*="cookies.css"]');
    if (!css) {
      css = h('link', { rel: 'stylesheet', href: base + 'cookies.css?v=1' });
      if (!c) { css.addEventListener('load', showBanner); css.addEventListener('error', showBanner); }
      document.head.appendChild(css);
    } else if (!c) showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
