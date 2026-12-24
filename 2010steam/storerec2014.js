// "Recommended for you" (Store menu > Recommended) with the style sheets the store used in February 2014.
// Today's page is still the same server-rendered markup the 2013/2014 store used (recommendation_mainsection, recommendation_highlight, recommendation_carousel, ...), so
// this swaps today's style sheets for the archived ones (Wayback Machine, 15 Feb 2014: shared_global, styles_storev5, styles_gamev5, styles_recommended) and their images, saved in rec2014/.
(function () {
  if (window.__st11rec) return;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname) || !/^\/recommended(\/|$)/.test(location.pathname)) return;
  window.__st11rec = 1;
  var T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/rec2014/', FILES = ['shared_global', 'styles_storev5', 'styles_gamev5', 'styles_recommended'];
  var CSS = 'html.st11rec body{background:#000 linear-gradient(#3b3a38 0,#393836 70px,#31302e 110px,#1e1e1e 190px,#080808 290px,#000 390px) no-repeat!important}'
    + 'html.st11rec .discount_aria_label,html.st11rec .ds_options{display:none!important}';
  var added = 0, loaded = 0, waits = 0, head;
  function tok() { try { window.__st11g.tok('rec'); } catch (e) { } }
  function modern(n) { return n.tagName === 'LINK' && /stylesheet/i.test(n.rel) && !n.hasAttribute('data-st11keep') && !/millennium\.host|steamloopback/.test(n.href || ''); }
  function sweep() { var L = document.querySelectorAll('link[rel=stylesheet]'); for (var i = 0; i < L.length; i++) if (modern(L[i])) L[i].parentNode.removeChild(L[i]); }
  function put() {
    if (added) return; added = 1;
    document.documentElement.classList.add('st11rec', 'st11fr');
    var st = document.createElement('style'); st.setAttribute('data-st11keep', '1'); st.textContent = CSS; head.appendChild(st);
    FILES.forEach(function (f) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = T + f + '.css'; l.setAttribute('data-st11keep', '1');
      l.onload = l.onerror = function () { if (++loaded === FILES.length) setTimeout(tok, 40); };
      head.appendChild(l);
    });
  }
  // The header script finds and hides today's top bar by reading its computed styles, so today's style sheets have to stay until it has run ("nav" token).
  function ready() { var g = window.__st11g; return !g || (g.done && g.done.nav); }
  function init() {
    head = document.head || document.documentElement;
    if (!ready() && ++waits < 80) { setTimeout(init, 50); return; }
    sweep(); put();
    new MutationObserver(sweep).observe(head, { childList: true });
    new MutationObserver(function () { var c = document.documentElement.classList; if (!c.contains('st11rec') || !c.contains('st11fr')) c.add('st11rec', 'st11fr'); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.head) init(); else document.addEventListener('DOMContentLoaded', init);
  setTimeout(tok, 3000);
})();
