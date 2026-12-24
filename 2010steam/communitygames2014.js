// Games list (profile > Games) in the January 2014 look. Markup, row template and wording from the Wayback Machine capture of steamcommunity.com/id/robinwalker/games?tab=all (8 Jan 2014)
// and its profile_gameslist_functions.js; styles from the 2014 style sheets in wish2014/. The data is read from today's page.
(function () {
  if (window.__st11games) return;
  if (!/(^|\.)steamcommunity\.com$/.test(location.hostname) || !/^\/(id|profiles)\/[^\/]+\/games\/?$/.test(location.pathname)) return;
  window.__st11games = 1;
  var C = window.ST11C, tab = new URLSearchParams(location.search).get('tab') === 'recent' ? 'recent' : 'all', sort = 'playtime', per = 10, start = 0, filt = '';
  if (!C) { try { window.__st11g.tok('games'); } catch (e) { } return; }
  var CSS = '#st11cpage #gameFilter{background:#1a1a1a;border:1px solid #4d4b49;color:#fff}';
  function hrs(m) { var h = m / 60; if (h >= 10) return Math.round(h).toLocaleString('en-US'); h = Math.round(h * 10) / 10; return String(h); }
  function parse(t) {
    var rx = /\{"appid":(\d+),"name":"([^"]*)"(?:,"playtime_forever":(\d+))?([^{}]*)\}/g, m, seen = {}, out = [];
    while ((m = rx.exec(t))) {
      if (seen[m[1]] || !/"(img_icon_url|capsule_filename)"/.test(m[4])) continue; seen[m[1]] = 1; var x = m[4];
      out.push({ app: +m[1], name: m[2], min: +(m[3] || 0), rec: +((/"playtime_2weeks":(\d+)/.exec(x) || [])[1] || 0), last: +((/"rtime_last_played":(\d+)/.exec(x) || [])[1] || 0), stats: /"has_community_visible_stats":true/.test(x), lb: /"has_leaderboards":true/.test(x) });
    }
    return out;
  }
  function list(d) {
    var a = d.filter(function (g) { return tab === 'recent' ? g.rec > 0 : true; });
    if (filt) a = a.filter(function (g) { return g.name.toLowerCase().indexOf(filt) >= 0; });
    if (sort === 'name') a.sort(function (x, y) { return x.name.toLowerCase() < y.name.toLowerCase() ? -1 : 1; });
    else if (tab === 'recent') a.sort(function (x, y) { return y.last - x.last; });
    else a.sort(function (x, y) { return y.min - x.min; });
    return a;
  }
  function row(g, i, me, nm) {
    var a = g.app, esc = C.esc, st = 'https://store.steampowered.com/app/' + a, cap = ART[a] || 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + a + '/capsule_184x69.jpg', hdr = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + a + '/header.jpg';
    var hm = tab === 'recent' && g.rec ? hrs(g.rec) + ' hrs last two weeks / ' + hrs(g.min) + ' hrs on record' : hrs(g.min) + ' hrs on record';
    var links = '<div class="pullup_item" data-pop="links_dropdown_' + a + '"><div class="menu_ico"><img src="' + C.IM + 'skin_1/ico_www.gif" width="16" height="16" border="0" /></div>Links<img src="' + C.IM + 'header/btn_arrow_down.png" border="0" class="menuarrow" /></div>';
    var stats = '';
    if (g.stats || g.lb) stats = '<div class="pullup_item" data-pop="stats_dropdown_' + a + '"><div class="menu_ico"><img src="' + C.IM + 'skin_1/ico_stats.gif" width="16" height="16" border="0" /></div>View Stats<img src="' + C.IM + 'header/btn_arrow_down.png" border="0" class="menuarrow" /></div>';
    var sh = '<div class="shadow_ul"></div><div class="shadow_top"></div><div class="shadow_ur"></div><div class="shadow_left"></div><div class="shadow_right"></div><div class="shadow_bl"></div><div class="shadow_bottom"></div><div class="shadow_br"></div>';
    var lp = '<div class="popup_block2" id="links_dropdown_' + a + '" style="display: none;">' + sh + '<div class="popup_body2 popup_menu2 shadow_content">'
      + '<a class="popup_menu_item2 tight" href="' + st + '"><h5>Visit the Store Page</h5></a><a class="popup_menu_item2 tight" href="https://steamcommunity.com/app/' + a + '/discussions/"><h5>Visit the Forums</h5></a>'
      + '<a class="popup_menu_item2 tight" href="https://steamcommunity.com/search/groups/?text=' + encodeURIComponent('"' + g.name + '"') + '"><h5>Find Community Groups</h5></a><a class="popup_menu_item2 tight" href="https://store.steampowered.com/appofficialsite/' + a + '"><h5>Visit official website</h5></a>'
      + '<a class="popup_menu_item2 tight" href="https://store.steampowered.com/news/app/' + a + '"><h5>Read related news</h5></a></div></div>';
    var sp = '';
    if (stats) sp = '<div class="popup_block2" id="stats_dropdown_' + a + '" style="display: none;">' + sh + '<div class="popup_body2 popup_menu2 shadow_content">'
      + (g.stats ? '<a class="popup_menu_item2 tight" href="' + me + '/stats/' + a + '/?tab=achievements"><h5>' + esc(nm) + '&#039;s Achievements</h5></a>' : '')
      + (g.lb ? '<a class="popup_menu_item2 tight" href="https://steamcommunity.com/stats/' + a + '/leaderboards/"><h5>Leaderboards</h5></a>' : '') + '</div></div>';
    return '<div class="gameListRow" id="game_' + a + '"><div class="gameListRowLogo"><div class="gameLogoHolder_default"><div class="gameLogo"><a href="https://steamcommunity.com/app/' + a + '"><img src="' + cap + '" onerror="this.onerror=null;this.src=\'' + hdr + '\'"></a></div></div></div>'
      + '<div class="gameListRowItem "><div class="gameListRowItemName ">' + esc(g.name) + '</div><h5>' + hm + '</h5><div class="bottom_controls">' + links + stats
      + '<a class="pullup_item" href="https://store.steampowered.com/recommended/recommendgame/' + a + '"><div class="menu_ico"><img src="' + C.IM + 'skin_1/ico_recommend.gif" width="16" height="16" border="0" /></div>Review...</a></div><br clear="right" /></div>' + lp + sp + '</div>';
  }
  function bar(n) {
    var s = per === 0 ? 0 : start, e = per === 0 ? n : Math.min(n, start + per), cnt = per === 0 ? '' : per;
    return '<div class="scroll_bar"><div class="button left scroll_up_button" data-sc="up"><img src="' + C.IM + 'skin_1/iconCollapse.gif" alt="Prev"> Prev <span class="scroll_count">' + (cnt || 'all') + '</span></div><div class="info scroll_info">' + (n ? (s + 1) : 0) + ' - ' + e + ' of ' + n + ' items</div><div class="button right scroll_down_button" data-sc="down">Next <span class="scroll_count">' + (cnt || 'all') + '</span> <img src="' + C.IM + 'skin_1/iconExpand.gif" alt="Next"></div></div>';
  }
  var ART = {};
  // today's art for the rows on screen (new games keep their banners under hashed paths): the store item service gives each one's small capsule
  function art(apps) {
    var need = apps.filter(function (x) { return !(x in ART); }); if (!need.length) return Promise.resolve();
    var inp = encodeURIComponent(JSON.stringify({ ids: need.map(function (x) { return { appid: x }; }), context: { language: 'english', country_code: 'US' }, data_request: { include_assets: true } }));
    return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=' + inp).then(function (r) { return r.json(); }).then(function (j) {
      ((j.response || {}).store_items || []).forEach(function (s) { var a = s.assets; if (a) ART[s.appid || s.id] = 'https://shared.akamai.steamstatic.com/store_item_assets/' + a.asset_url_format.replace('${FILENAME}', a.small_capsule || a.header); });
    }).catch(function () { });
  }
  function body(w, info, d) {
    var a = list(d), n = a.length; if (start >= n) start = 0;
    var vis = per === 0 ? a : a.slice(start, start + per);
    art(vis.map(function (g) { return g.app; })).then(function () { paint(w, info, d, a, n, vis); });
  }
  function paint(w, info, d, a, n, vis) {
    w.querySelector('#st11glist').innerHTML = bar(n) + '<div id="games_list_row_container"><div id="games_list_rows" style="position: relative">' + vis.map(function (g, i) { return row(g, i, info.me, info.name); }).join('') + '</div></div>' + bar(n)
      + '<div class="scroll_per_page">Per page: ' + [10, 25, 50, 0].map(function (p) { return '<span id="' + (p || 'all') + '_pp" class="page_size_link' + (p === per ? ' active' : '') + '" data-pp="' + p + '">' + (p || 'All') + '</span>'; }).join(', ') + '</div>';
    w.querySelector('#gameslist_sort_options').innerHTML = 'Sort by: &nbsp;' + [['playtime', 'Playtime'], ['name', 'Name']].map(function (x) { return x[0] === sort ? '<span class="selected_sort">' + x[1] + '</span>' : '<a href="#" data-sort="' + x[0] + '">' + x[1] + '</a>'; }).join('&nbsp; ');
  }
  C.mount({
    need: 'games', css: CSS,
    title: function (i) { return 'Steam Community :: ' + i.name + ' :: Games'; },
    load: function (info) { var d = parse(info.t); if (!d.length) throw 0; return d; },
    html: function (i, d) {
      return C.header(i, 'Games') + '<div class="pagecontent no_header"><div id="BG_bottom" class="maincontent"><div id="mainContents">' + C.tabs(i, tab)
        + '<div id="tabs_basebg" class="games_list"><div id="gameslist_controls"><div id="gameslist_sort_options" class="sort_options"></div>Filter games: <input type="text" id="gameFilter" name="gameFilter" /><br /><div style="clear: right;"></div></div><div id="st11glist"></div></div></div></div><br clear="all" /><br /></div>' + C.footer();
    },
    wire: function (w, i, d) {
      body(w, i, d);
      w.addEventListener('click', function (e) {
        var t = e.target, s = t.closest && t.closest('[data-sort]'), p = t.closest && t.closest('[data-pp]'), b = t.closest && t.closest('[data-sc]');
        if (s) { e.preventDefault(); sort = s.getAttribute('data-sort'); start = 0; body(w, i, d); }
        else if (p) { per = +p.getAttribute('data-pp'); start = 0; body(w, i, d); }
        else if (b) { var n = list(d).length, st = per || n; start = b.getAttribute('data-sc') === 'up' ? Math.max(0, start - st) : (start + st < n ? start + st : start); body(w, i, d); window.scrollTo(0, 0); }
      });
      w.querySelector('#gameFilter').addEventListener('keyup', function () { filt = this.value.toLowerCase(); start = 0; body(w, i, d); });
    }
  });
})();
