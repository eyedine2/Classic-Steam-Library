// Wishlist page as the Steam Community showed it in July 2014 (the Store menu's "Wishlist" opened steamcommunity.com/id/NAME/wishlist/ then).
// Markup and text from the Wayback Machine capture of 13 Jul 2014 (steamcommunity.com/id/pewdiepie/wishlist/, in English wording), with that page's own
// style sheets (shared_global, globalv2, skin_1/global, profilev2, profile_sharedfiles, profile_games_list, header, buttons) and their images saved in wish2014/.
// The data is today's: the item list and dates are read from the wishlist page's own server data, the names, prices and art from the store item service.
(function () {
  if (window.__st11wish) return;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname) || !/^\/wishlist(\/|$)/.test(location.pathname)) return;
  window.__st11wish = 1;
  var T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/wish2014/', IM = T + 'img/images/';
  var CSSF = ['buttons', 'shared_global', 'globalv2', 'global', 'profilev2', 'profile_sharedfiles', 'profile_games_list', 'header'];
  var CSS = 'html.st11wish body > *:not(#st11wishpage):not(script):not(style):not(link){display:none!important}html.st11wish,html.st11wish body{background:#000!important}html.st11wish body{margin:0;overflow-y:scroll}#st11wishpage .popup_block2{z-index:500}';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var cc = 'US', sort = 'rank', items = null, sid = '', pname = '', avatar = '', vanity = '', built = 0, mq = 0;
  function tok() { try { window.__st11g.tok('wish'); window.__st11g.tok('nav'); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load() {
    return fetch(location.pathname, { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (h) {
      var t = h.replace(/\\+"/g, '"');
      var m = /"steamid":"(\d+)","items":\[/.exec(t);
      if (!m) throw 0;
      sid = m[1];
      var s0 = m.index + m[0].length - 1, dp = 0, e0 = s0;
      for (; e0 < t.length; e0++) { var ch = t.charAt(e0); if (ch === '[') dp++; else if (ch === ']' && --dp === 0) break; }
      var list = JSON.parse(t.slice(s0, e0 + 1));
      var pm = /"public_data":\{"steamid":"(\d+)"[\s\S]{0,400}?"persona_name":"([^"]*)","profile_url":"([^"]*)"/.exec(t);
      cc = (/"country_code":"(\w\w)"/.exec(h) || [])[1] || 'US';
      var tm = /<title>([^<]*)<\/title>/.exec(h);
      var nm = /(.*?)['’]s Wishlist/i.exec(tm ? tm[1] : '');
      pname = (pm && pm[1] === sid && pm[2]) || (nm && nm[1]) || (location.pathname.match(/\/id\/([^\/]+)/) || [])[1] || 'Steam user';
      vanity = (pm && pm[1] === sid && pm[3]) || (location.pathname.match(/\/id\/([^\/]+)/) || [])[1] || '';
      avatar = 'https://avatars.akamai.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_medium.jpg';
      return list;
    }).then(function (list) {
      var inp = encodeURIComponent(JSON.stringify({ ids: list.map(function (i) { return { appid: i.appid }; }), context: { language: 'english', country_code: cc }, data_request: { include_assets: true, include_release: true, include_basic_info: true } }));
      return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=' + inp).then(function (r) { return r.json(); }).then(function (j) {
        var by = {}; ((j.response || {}).store_items || []).forEach(function (s) { by[s.appid || s.id] = s; });
        items = list.map(function (w, i) {
          var s = by[w.appid] || {}, bo = s.best_purchase_option || null;
          return { app: w.appid, pri: w.priority || 0, added: w.date_added || 0, idx: i, name: s.name || ('App ' + w.appid), bo: bo, free: !!s.is_free, hdr: s.assets ? 'https://shared.akamai.steamstatic.com/store_item_assets/' + s.assets.asset_url_format.replace('${FILENAME}', s.assets.header) : '' };
        });
      });
    });
  }
  function ordered() {
    var a = items.slice();
    if (sort === 'added') a.sort(function (x, y) { return y.added - x.added; });
    else if (sort === 'name') a.sort(function (x, y) { return x.name.toLowerCase() < y.name.toLowerCase() ? -1 : 1; });
    else if (sort === 'price') a.sort(function (x, y) { return (x.bo ? +x.bo.final_price_in_cents : 1e12) - (y.bo ? +y.bo.final_price_in_cents : 1e12); });
    else a.sort(function (x, y) { return (x.pri || 1e9) - (y.pri || 1e9) || x.idx - y.idx; });
    return a;
  }
  function priceHtml(it) {
    if (it.free) return 'Free To Play';
    var b = it.bo; if (!b) return '';
    if (b.discount_pct > 0) return '<div class="discount_block_inline"><div class="discount_pct">-' + b.discount_pct + '%</div> <div class="discount_original_price">' + esc(b.formatted_original_price) + '</div> <div class="discount_final_price">' + esc(b.formatted_final_price) + '</div></div>';
    return esc(b.formatted_final_price);
  }
  function addedOn(t) { var d = new Date(t * 1000); return 'Added on ' + MON[d.getMonth()] + ' ' + d.getDate() + (d.getFullYear() !== new Date().getFullYear() ? ', ' + d.getFullYear() : ''); }
  function rows() {
    return ordered().map(function (it, i) {
      var a = it.app, st = 'https://store.steampowered.com/app/' + a, cap = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + a + '/capsule_184x69.jpg';
      return '<div class="wishlistRow " id="game_' + a + '"><div class="wishlistRowLogo"><div class="gameLogoHolder_default"><div class="gameLogo"><a href="' + st + '"><img src="' + cap + '" onerror="this.onerror=null;this.src=\'' + esc(it.hdr) + '\'"></a></div></div></div>' +
        '<div class="wishlistRankCtn"><div class="wishlist_rank_ro">' + (i + 1) + '</div></div>' +
        '<div class="wishlistRowItem\t" style="position:relative;"><div class="gameListPriceData"><div class="price">' + priceHtml(it) + '</div><div class="storepage_btn_ctn"><a href="' + st + '" class="btn_visit_store">Visit Store Page</a></div></div>' +
        '<h4>' + esc(it.name) + '</h4>' + addedOn(it.added) + '<br />' +
        '<div class="bottom_controls"><div class="pullup_item st11lk" data-app="' + a + '"><div class="menu_ico"><img src="' + IM + 'skin_1/ico_www.gif" width="16" height="16" border="0" /></div>Links<img src="' + IM + 'header/btn_arrow_down.png" border="0" class="menuarrow" /></div>' +
        '<div class="popup_block2" id="links_dropdown_' + a + '" style="display: none;"><div class="shadow_ul"></div><div class="shadow_top"></div><div class="shadow_ur"></div><div class="shadow_left"></div><div class="shadow_right"></div><div class="shadow_bl"></div><div class="shadow_bottom"></div><div class="shadow_br"></div><div class="popup_body2 popup_menu2 shadow_content">' +
        '<a class="popup_menu_item2 tight" href="https://steamcommunity.com/app/' + a + '/discussions/"><h5>Visit the Forums</h5></a>' +
        '<a class="popup_menu_item2 tight" href="https://steamcommunity.com/search/groups/?&text=' + encodeURIComponent('"' + it.name + '"') + '"><h5>Find Community Groups</h5></a>' +
        '<a class="popup_menu_item2 tight" href="https://store.steampowered.com/appofficialsite/' + a + '"><h5>Visit official website</h5></a>' +
        '<a class="popup_menu_item2 tight" href="https://store.steampowered.com/news/app/' + a + '"><h5>Read related news</h5></a></div></div></div></div></div>';
    }).join('');
  }
  function sortHtml() {
    var L = [['rank', 'Rank'], ['added', 'Date Added'], ['name', 'Name'], ['price', 'Price']];
    return 'Sort by:\t\t\t\t\t\t\t\t\t' + L.map(function (x) { return '&nbsp;' + (x[0] === sort ? '<span class="selected_sort">' + x[1] + '</span>' : '<a href="#" data-sort="' + x[0] + '">' + x[1] + '</a>'); }).join('\t\t\t\t\t\t\t\t\t\t\t\t');
  }
  function page() {
    var me = 'https://steamcommunity.com/' + (vanity ? 'id/' + vanity : 'profiles/' + sid), L = 'https://steamcommunity.com/';
    return '<div class="pagecontent no_header"><div class="profile_small_header_bg"><div class="profile_small_header_texture"><a href="' + me + '"><div class="profile_small_header_avatar"><div class="playerAvatar medium offline"><img src="' + avatar + '"></div></div></a>' +
      '<div class="profile_small_header_text"><span class="profile_small_header_name"><a class="whiteLink" href="' + me + '">' + esc(pname) + '</a></span> <span class="profile_small_header_arrow">&raquo;</span> <a class="whiteLink" href="' + me + '/games/"><span class="profile_small_header_location">Games</span></a></div></div></div>' +
      '<div id="BG_bottom" class="maincontent"><div id="mainContents"><div class="sectionTabs item"><a href="' + me + '/games?tab=recent" class="sectionTab "><span>Recently Played</span></a><a href="' + me + '/games?tab=all" class="sectionTab "><span>All Games</span></a><a href="' + me + '/wishlist/" class="sectionTab  active"><span>Wishlist</span></a><a href="' + me + '/reviews/" class="sectionTab "><span>Reviews</span></a></div>' +
      '<div id="tabs_baseline"></div><div style="clear: left"></div><div class="sectionTabsHR "><img src="' + IM + 'trans.gif"></div>' +
      '<div id="tabs_basebg" class="games_list"><div id="wishlist_sort_options" class="sort_options">' + sortHtml() + '</div><div id="wishlist_items">' + rows() + '</div></div></div></div><br clear="all" /><br /></div>' +
      '<div id="footer_spacer"></div><div id="footer"><div class="footer_content"><span id="footerLogo"><img src="' + IM + 'skin_1/footerLogo_valve.png" width="96" height="26" border="0" alt="Valve Logo" /></span><span id="footerText">&copy; Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.<br><span class="valve_links"><a href="https://store.steampowered.com/privacy_agreement/" target="_blank">Privacy Policy</a> | <a href="https://www.valvesoftware.com/legal.htm" target="_blank">Legal</a> | <a href="https://store.steampowered.com/subscriber_agreement/" target="_blank">Steam Subscriber Agreement</a></span></span></div></div>';
  }
  function wire(w) {
    w.addEventListener('click', function (e) {
      var s = e.target.closest && e.target.closest('[data-sort]');
      if (s) { e.preventDefault(); sort = s.getAttribute('data-sort'); w.querySelector('#wishlist_sort_options').innerHTML = sortHtml(); w.querySelector('#wishlist_items').innerHTML = rows(); return; }
      var l = e.target.closest && e.target.closest('.st11lk');
      [].forEach.call(w.querySelectorAll('.popup_block2'), function (p) { if (!l || p.id !== 'links_dropdown_' + l.getAttribute('data-app')) p.style.display = 'none'; });
      if (l) { var p = w.querySelector('#links_dropdown_' + l.getAttribute('data-app')); p.style.display = p.style.display === 'none' ? 'block' : 'none'; }
    });
  }
  function build() {
    if (!items) return;
    [].forEach.call(document.querySelectorAll('link[rel=stylesheet],style'), function (n) { if (!/millennium\.host/.test(n.href || '') && !n.hasAttribute('data-st11keep') && !/st11/.test(n.textContent || '')) n.remove(); });
    if (!document.getElementById('st11wishcss')) {
      var st = document.createElement('style'); st.id = 'st11wishcss'; st.setAttribute('data-st11keep', '1'); st.textContent = CSS; document.head.appendChild(st);
      var n = 0; CSSF.forEach(function (f) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = T + f + '.css'; l.setAttribute('data-st11keep', '1'); l.onload = l.onerror = function () { if (++n === CSSF.length) setTimeout(tok, 30); }; document.head.appendChild(l); });
    }
    document.documentElement.classList.add('st11wish', 'st11fr'); document.body.classList.add('flat_page', 'migrated_profile_page'); document.body.id = document.body.id || 'body_base';
    document.title = 'Steam Community :: ' + pname + ' :: Games';
    var old = document.getElementById('st11wishpage'); if (old) old.remove();
    var w = document.createElement('div'); w.id = 'st11wishpage'; w.innerHTML = page(); document.body.appendChild(w); wire(w);
  }
  function ensure() {
    mq = 0; if (!items) return;
    if (document.getElementById('st11wishpage') && document.documentElement.classList.contains('st11wish') && document.documentElement.classList.contains('st11fr') && document.body.classList.contains('migrated_profile_page')) return;
    if (built++ > 15) return; build();
  }
  function go() {
    ensure();
    var q = function () { if (!mq) { mq = 1; setTimeout(ensure, 30); } };
    new MutationObserver(q).observe(document.documentElement, { childList: true, attributes: true, attributeFilter: ['class'] });
    new MutationObserver(q).observe(document.body, { childList: true, attributes: true, attributeFilter: ['class'] });
  }
  load().then(function () {
    var start = function () { setTimeout(go, 200); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  }).catch(function () { tok(); });
})();
