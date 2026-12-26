// Old News redirect, by Xammand

if (document.URL.indexOf('/news') >= 0){

const newPath = window.location.href.replace('https://store.steampowered.com/news/', 'https://store.steampowered.com/oldnews/');

window.location.href = newPath;

};

// --- Old Steam store trailer player ---
/* Old Steam store trailer player: replaces the modern gamehighlight carousel with a plain HTML5 player using the direct movie files. */
(function () {
  if (window.__stOld) return; window.__stOld = 1;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname)) return;
  var CSS = '.sto{background:#000;width:100%}.sto-main{position:relative;width:100%;padding-top:56.25%;background:#000}.sto-main>*{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;background:#000}'
    + '.sto-strip{display:flex;gap:4px;overflow-x:auto;padding:4px 0 6px;background:rgba(0,0,0,.2);margin-top:4px}.sto-t{position:relative;flex:0 0 auto;width:116px;height:65px;cursor:pointer;opacity:.6;border:0}'
    + '.sto-t img{width:116px;height:65px;object-fit:cover;display:block}.sto-t:hover{opacity:1}.sto-t.on{opacity:1;outline:2px solid #fff;outline-offset:-2px}'
    + '.sto-t.mv:after{content:"";position:absolute;left:50%;top:50%;margin:-9px 0 0 -6px;border-left:14px solid #fff;border-top:9px solid transparent;border-bottom:9px solid transparent;filter:drop-shadow(0 0 2px #000)}';
  // stop the modern player's video from playing while it is hidden
  var pl = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this.closest && this.closest('.gamehighlight_desktopcarousel')) return Promise.resolve(); return pl.apply(this, arguments); };
  function build(el) {
    if (el.__sto) return; var p;
    try { p = JSON.parse(el.dataset.props); } catch (e) { return; }
    el.__sto = 1;
    if (!document.getElementById('sto-css')) { var s = document.createElement('style'); s.id = 'sto-css'; s.textContent = CSS; document.head.appendChild(s); }
    var items = [];
    (p.trailers || []).forEach(function (t) { var m = /\/apps\/(\d+)\//.exec(t.thumbnail || ''); if (m) items.push({ mv: m[1], thumb: t.thumbnail, poster: t.poster }); });
    (p.screenshots || []).forEach(function (x) { items.push({ img: x.full || x.standard, thumb: x.thumbnail }); });
    if (!items.length) return;
    var box = document.createElement('div'); box.className = 'sto';
    box.innerHTML = '<div class="sto-main"></div><div class="sto-strip"></div>';
    var main = box.firstChild, strip = box.lastChild;
    function show(i) {
      var it = items[i]; main.innerHTML = '';
      if (it.mv) {
        var v = document.createElement('video'); v.controls = true; v.preload = 'metadata'; v.poster = it.poster || it.thumb;
        var b = 'https://cdn.akamai.steamstatic.com/steam/apps/' + it.mv + '/';
        ['movie_max.mp4', 'movie480.mp4', 'movie_max.webm', 'movie480.webm'].forEach(function (f) { var s = document.createElement('source'); s.src = b + f; s.type = /webm/.test(f) ? 'video/webm' : 'video/mp4'; v.appendChild(s); });
        main.appendChild(v);
      } else { var im = document.createElement('img'); im.src = it.img; main.appendChild(im); }
      [].forEach.call(strip.children, function (c, k) { c.classList.toggle('on', k === i); });
    }
    items.forEach(function (it, i) { var d = document.createElement('div'); d.className = 'sto-t' + (it.mv ? ' mv' : ''); d.innerHTML = '<img src="' + it.thumb + '">'; d.onclick = function () { show(i); }; strip.appendChild(d); });
    el.style.display = 'none'; el.parentNode.insertBefore(box, el);
    [].forEach.call(el.querySelectorAll('video'), function (v) { try { v.pause(); } catch (e) {} });
    show(0);
  }
  function scan() { var l = document.querySelectorAll('.gamehighlight_desktopcarousel'); for (var i = 0; i < l.length; i++) build(l[i]); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// Community Hub button: move to the breadcrumb row only when the title is too long to share the row with it
(function () {
  if (window.__hubFit) return; window.__hubFit = 1;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname)) return;
  function fit() {
    var top = document.querySelector('.apphub_HeaderStandardTop'); if (!top) return;
    var n = top.querySelector('.apphub_AppName'), ic = top.querySelector('.apphub_AppIcon'), b = top.querySelector('.apphub_OtherSiteInfo');
    if (!n || !b) return;
    var rg = document.createRange(); rg.selectNodeContents(n);
    var tw = rg.getBoundingClientRect().width; if (!tw) return;
    var btn = b.querySelector('a'), bw = top.classList.contains('hubtight') ? 142 : (btn ? btn.getBoundingClientRect().width : 142);
    var need = (ic ? 42 : 0) + tw + 8 + Math.max(bw, 142) + 6;
    top.classList.toggle('hubtight', need > top.getBoundingClientRect().width);
  }
  new MutationObserver(fit).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', fit); window.addEventListener('load', fit); fit();
})();
