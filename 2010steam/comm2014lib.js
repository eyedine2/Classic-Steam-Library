// Shared pieces for the rebuilt 2014 Steam Community profile pages (games list, ...): the 2014 style sheets (saved in wish2014/), the "small profile header" and tab strip,
// the footer, and the code that keeps the rebuilt page in place when the modern page rewrites <html>/<body> after it loads. Pages register with ST11C.mount().
(function () {
  if (window.ST11C) return;
  var T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/wish2014/', IM = T + 'img/images/';
  var CSSF = ['buttons', 'shared_global', 'globalv2', 'global', 'profilev2', 'profile_sharedfiles', 'profile_games_list', 'header'];
  var CSS = 'html.st11cp body > *:not(#st11cpage):not(script):not(style):not(link){display:none!important}html.st11cp body{margin:0;overflow-y:scroll}#st11cpage .popup_block2{z-index:500}';
  var C = window.ST11C = { T: T, IM: IM };
  C.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  C.tok = function (n) { try { window.__st11g.tok(n); window.__st11g.tok('nav'); } catch (e) { } };
  // facts about the profile being viewed, read from the page's own server data
  C.info = function (html) {
    var t = html.replace(/\\+"/g, '"').replace(/&quot;/g, '"');
    var m = /"steamid":"(\d+)"/.exec(t), pn = /"persona_name":"([^"]*)"/.exec(t), av = /avatars\.[a-z]+\.steamstatic\.com\/([0-9a-f]{40})/.exec(t), ti = /<title>[^<]*?::\s*([^:<]*?)\s*::/.exec(html);
    var v = (location.pathname.match(/^\/(id|profiles)\/([^\/]+)/) || []);
    return { sid: m ? m[1] : '', name: (pn && pn[1]) || (ti && ti[1]) || v[2] || 'Steam user', av: av ? av[1] : 'fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb', me: 'https://steamcommunity.com/' + (v[1] || 'id') + '/' + (v[2] || ''), t: t };
  };
  C.header = function (i, loc) {
    return '<div class="profile_small_header_bg"><div class="profile_small_header_texture"><a href="' + i.me + '"><div class="profile_small_header_avatar"><div class="playerAvatar medium offline"><img src="https://avatars.akamai.steamstatic.com/' + i.av + '_medium.jpg"></div></div></a>'
      + '<div class="profile_small_header_text"><span class="profile_small_header_name"><a class="whiteLink" href="' + i.me + '">' + C.esc(i.name) + '</a></span> <span class="profile_small_header_arrow">&raquo;</span> <a class="whiteLink" href="' + i.me + '/games/"><span class="profile_small_header_location">' + C.esc(loc) + '</span></a></div></div></div>';
  };
  C.tabs = function (i, active) {
    var L = [['recent', 'Recently Played', i.me + '/games?tab=recent'], ['all', 'All Games', i.me + '/games?tab=all'], ['wish', 'Wishlist', i.me + '/wishlist/'], ['reviews', 'Reviews', i.me + '/reviews/']];
    return '<div class="sectionTabs item">' + L.map(function (x) { return '<a href="' + x[2] + '" class="sectionTab ' + (x[0] === active ? ' active' : '') + '"><span>' + x[1] + '</span></a>'; }).join('') + '</div><div id="tabs_baseline"></div><div style="clear: left"></div><div class="sectionTabsHR "><img src="' + IM + 'trans.gif"></div>';
  };
  C.footer = function () {
    return '<div id="footer_spacer"></div><div id="footer"><div class="footer_content"><span id="footerLogo"><img src="' + IM + 'skin_1/footerLogo_valve.png" width="96" height="26" border="0" alt="Valve Logo" /></span><span id="footerText">&copy; Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.<br><span class="valve_links"><a href="https://store.steampowered.com/privacy_agreement/" target="_blank">Privacy Policy</a> | <a href="https://www.valvesoftware.com/legal.htm" target="_blank">Legal</a> | <a href="https://store.steampowered.com/subscriber_agreement/" target="_blank">Steam Subscriber Agreement</a></span></span></div></div>';
  };
  // popup menus ("Links", "View Stats"): click a pullup_item to open its popup_block2, click elsewhere to close
  C.popups = function (w) {
    w.addEventListener('click', function (e) {
      var l = e.target.closest && e.target.closest('[data-pop]'), id = l && l.getAttribute('data-pop');
      [].forEach.call(w.querySelectorAll('.popup_block2'), function (p) { if (p.id !== id) p.style.display = 'none'; });
      if (l) { var p = document.getElementById(id); if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none'; }
    });
  };
  // opts: { need: 'games', title: fn(info), load: fn -> Promise(data), html: fn(info,data) -> string, wire: fn(wrapper,info,data) }
  C.mount = function (opts) {
    var info, data, built = 0, mq = 0;
    function sweep() { [].forEach.call(document.querySelectorAll('link[rel=stylesheet],style'), function (n) { if (!/millennium\.host|steamloopback/.test(n.href || '') && !n.hasAttribute('data-st11keep') && !/st11/.test(n.textContent || '')) n.remove(); }); }
    function build() {
      sweep();
      if (!document.getElementById('st11cpcss')) {
        var st = document.createElement('style'); st.id = 'st11cpcss'; st.setAttribute('data-st11keep', '1'); st.textContent = CSS + (opts.css || ''); document.head.appendChild(st);
        var n = 0; CSSF.forEach(function (f) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = T + f + '.css'; l.setAttribute('data-st11keep', '1'); l.onload = l.onerror = function () { if (++n === CSSF.length) setTimeout(function () { C.tok(opts.need); }, 30); }; document.head.appendChild(l); });
      }
      document.documentElement.classList.add('st11cp', 'st11fr'); document.body.classList.add('flat_page', 'migrated_profile_page'); document.body.id = document.body.id || 'body_base';
      document.title = opts.title(info);
      var old = document.getElementById('st11cpage'); if (old) old.remove();
      var w = document.createElement('div'); w.id = 'st11cpage'; w.innerHTML = opts.html(info, data); document.body.appendChild(w);
      C.popups(w); if (opts.wire) opts.wire(w, info, data);
    }
    function ensure() {
      mq = 0; if (!data) return;
      if (document.getElementById('st11cpage') && document.documentElement.classList.contains('st11cp') && document.documentElement.classList.contains('st11fr') && document.body.classList.contains('migrated_profile_page')) return;
      if (built++ > 15) return; build();
    }
    function go() {
      ensure(); var q = function () { if (!mq) { mq = 1; setTimeout(ensure, 30); } };
      new MutationObserver(q).observe(document.documentElement, { childList: true, attributes: true, attributeFilter: ['class'] });
      new MutationObserver(q).observe(document.body, { childList: true, attributes: true, attributeFilter: ['class'] });
    }
    fetch(location.pathname + location.search, { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (h) {
      info = C.info(h); return opts.load(info, h);
    }).then(function (d) {
      data = d; var start = function () { setTimeout(go, 200); };
      if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
    }).catch(function () { C.tok(opts.need); });
  };
})();
