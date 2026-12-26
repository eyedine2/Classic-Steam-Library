/* In-game overlay (Shift+Tab), rebuilt after the 2010 overlay (Valve's "A Brand New Steam" screenshot) with the wording, sizes,
   colours and layout read from the Steam 2014 client's overlay layout files, strings and styles. Loaded only into the "SP Overlay" window.
   Steam's own overlay buttons stay in the page (hidden) and are clicked by the controls built here, so every feature still works.
   All sizes are in the screenshot's pixels (a 636 pixel high window); the whole layer is zoomed to the real window height. */
(function () {
  'use strict';
  if (window.__ov10) return; window.__ov10 = 1;
  var op = function () { try { return window.opener; } catch (e) { return null; } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var BASE = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/overlay2010/';
  var root, appid = 0, news = null, newsApp = 0, ach = null, lastSig = '';

  function btnByText(re) { var bs = document.querySelectorAll('button'); for (var i = 0; i < bs.length; i++) { if (bs[i].closest('#ov10')) continue; if (re.test(bs[i].textContent.trim())) return bs[i]; } return null; }
  function click(re) { var b = btnByText(re); if (b) b.click(); }
  function steamURL(u) { var o = op(); try { o.SteamClient.URL.ExecuteSteamURL(u); } catch (e) { } }
  function web(u) { steamURL('steam://openurl/' + u); }
  function closeOv() { var b = document.querySelector('.Fll5d6VIcjQ-'); if (b) b.click(); }

  function findApp() {
    var o = op(); if (!o) return;
    try {
      var m = /SP Overlay: (\d+)\/(\d+)/.exec(document.title) || [], v = null;
      o.overlayStore.m_mapBrowserInfo.forEach(function (x) { if (!v || String(x.m_nBrowserID) === m[2]) v = x; });
      if (v) appid = +v.m_unAppID || 0;
    } catch (e) { }
  }
  function gameName() { var o = op(); try { var a = o.appStore.GetAppOverviewByAppID(appid); return (a && a.display_name) || ''; } catch (e) { return ''; } }

  // English news only: no title may contain Cyrillic, Greek, Arabic, Hebrew, Thai, CJK or Hangul letters. Valve's own announcements come first;
  // posts from other sites are kept only when their title names the game.
  var FOREIGN = /[Ͱ-ϿЀ-ԯ֐-ۿ฀-๿ᄀ-ᇿ぀-ヿ㐀-鿿가-힯]/;
  function fetchNews() {
    if (!appid || newsApp === appid) return; newsApp = appid; news = null;
    var app = appid, g = gameName().toLowerCase();
    fetch('https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=' + appid + '&count=12&maxlength=0').then(function (r) { return r.json(); })
      .then(function (j) {
        var all = ((j.appnews && j.appnews.newsitems) || []).filter(function (n) { return !FOREIGN.test(n.title) && !FOREIGN.test(n.author || ''); });
        var own = all.filter(function (n) { return n.feedname === 'steam_community_announcements'; });
        var other = all.filter(function (n) { return n.feedname !== 'steam_community_announcements' && g && n.title.toLowerCase().indexOf(g) >= 0; });
        news = own.concat(other).sort(function (a, b) { return b.date - a.date; }).slice(0, 3); lastSig = '';
      }).catch(function () { news = []; });
  }
  function fetchAch() {
    var o = op(); if (!appid || !o) return;
    try {
      if (o.appAchievementProgressCache.BGameHasAchievements && !o.appAchievementProgressCache.BGameHasAchievements(appid)) { ach = { total: 0, earned: 0, recent: null, close: null }; return; }
      var d = o.appDetailsStore.GetAchievements(appid);
      if (d && d.nTotal != null) {
        var seen = {}, got = (d.vecHighlight || []).concat(d.vecAchievedHidden || []).filter(function (x) { if (!x.bAchieved || seen[x.strID]) return false; seen[x.strID] = 1; return true; })
          .sort(function (x, y) { return (y.rtUnlocked || 0) - (x.rtUnlocked || 0); });
        var locked = (d.vecUnachieved || []).slice().sort(function (x, y) { var px = x.flMaxProgress ? x.flCurrentProgress / x.flMaxProgress : 0, py = y.flMaxProgress ? y.flCurrentProgress / y.flMaxProgress : 0; return (py - px) || ((y.flAchieved || 0) - (x.flAchieved || 0)); });
        ach = { total: d.nTotal, earned: d.nAchieved, recent: got[0] || null, close: locked[0] || null };
      }
    } catch (e) { }
  }

  var STATE = { 1: 'Online', 2: 'Busy', 3: 'Away', 4: 'Snooze', 5: 'Online', 6: 'Online' };
  function friendsData() {
    var o = op(), out = { online: 0, show: [], me: null }; if (!o) return out;
    try {
      var all = o.friendStore.allFriends || [];
      var rows = all.filter(function (f) { return f.persona && f.persona.m_ePersonaState > 0; });
      out.online = rows.length;
      rows.sort(function (a, b) { return (b.persona.m_unGamePlayedAppID ? 1 : 0) - (a.persona.m_unGamePlayedAppID ? 1 : 0); });
      out.show = rows.slice(0, 4).map(function (f) {
        var p = f.persona;
        return { n: f.display_name, ig: !!p.m_unGamePlayedAppID, st: STATE[p.m_ePersonaState] || 'Online', g: p.m_unGamePlayedAppID ? (f.current_game_name || p.m_strGameExtraInfo || '') : '', av: p.m_strAvatarHash, id: typeof f.steamid64 === 'string' ? f.steamid64 : '' };
      });
      var me = o.friendStore.GetFriendState && o.friendStore.GetFriendState(o.friendStore.currentUserSteamID);
      if (me && me.persona) out.me = { av: me.persona.m_strAvatarHash, ig: !!me.persona.m_unGamePlayedAppID };
    } catch (e) { }
    return out;
  }
  function av(h) { return h && !/^0+$/.test(h) ? 'https://avatars.fastly.steamstatic.com/' + h + '_medium.jpg' : BASE + 'avatar_blank.png'; }
  function avatar(h, ig) { return '<span class="av"><img src="' + av(h) + '"><img class="frm" src="' + BASE + (ig ? 'frame_ingame.png' : 'frame_online.png') + '"></span>'; }
  function fdate(t) { return new Date(t * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); }
  function clock() { var d = new Date(), h = d.getHours() % 12 || 12, p = function (n) { return (n < 10 ? '0' : '') + n; }; return h + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + ' <small>' + (d.getHours() < 12 ? 'AM' : 'PM') + '</small>'; }

  // [label, handler]; the first four follow Valve's side menu, the rest are features the 2010 overlay did not have
  var SIDE = [
    ['Game Groups', function () { web('https://steamcommunity.com/app/' + appid); }],
    ['DLC', function () { web('https://store.steampowered.com/dlc/' + appid); }],
    ['Forums', function () { click(/^Discussions$/i); }],
    ['Guide', function () { click(/^Guides$/i); }],
    null,
    ['Game Overview', function () { click(/^Game Overview$/i); }],
    ['Notes', function () { click(/^Notes$/i); }],
    ['Game Servers', function () { click(/^Game Servers$/i); }],
    ['Controller Settings', function () { click(/^Controller Settings$/i); }],
    ['Game Recording', function () { click(/^Game Recording$/i); }],
    ['Clock', function () { click(/^Clock$/i); }],
    ['Minimize Windows', function () { click(/^Minimize Windows$/i); }],
    ['Exit Game', function () { var b = document.querySelector('.uWrnFHQrZ1I-'); if (b) b.click(); }]
  ];

  function render() {
    var f = friendsData(), name = gameName(), nw = news, a = ach, sig;
    var tEl = root.querySelector('.clock'); if (tEl) tEl.innerHTML = clock();
    sig = JSON.stringify([name, f, nw && nw.map(function (n) { return n.gid; }), a && [a.total, a.earned, a.recent && a.recent.strID, a.close && a.close.strID]]);
    if (sig === lastSig) return; lastSig = sig;
    var ge = root.querySelector('.game'); ge.textContent = name; ge.style.fontSize = '22px';
    // Long titles: keep the 22px size until the title would pass 480px, then shrink it; hide the return instructions when the title comes within 60px of them
    var gw = ge.offsetWidth;
    if (gw > 480) ge.style.fontSize = Math.max(12, 22 * 480 / gw) + 'px';
    gw = Math.min(gw, 480);
    root.querySelector('.ret').style.visibility = (714 - 2 - gw < 357 + 60 + 60) ? 'hidden' : 'visible';
    // Friends
    var fh = '<h3>FRIENDS</h3><div class="sm have">You have ' + f.online + ' Friends online</div>';
    f.show.forEach(function (x, i) {
      fh += '<a class="frd c' + (i % 2) + ' r' + (i >> 1) + ' ' + (x.ig ? 'ig' : 'on') + '" data-chat="' + esc(x.id) + '">' + avatar(x.av, x.ig) +
        '<span class="tx"><b><u>' + esc(x.n) + '</u><i class="dd"></i></b><em>' + (x.ig ? 'In-Game' : x.st) + '</em>' + (x.ig && x.g ? '<em>' + esc(x.g) + '</em>' : '') + '</span></a>';
    });
    fh += '<a class="btn" style="left:11px;width:96px" data-b="friends">VIEW ALL FRIENDS</a><a class="btn" style="left:114px;width:80px" data-b="players">VIEW PLAYERS</a>';
    root.querySelector('.p-friends').innerHTML = fh;
    // News
    var nh = '<h3>NEWS</h3>';
    if (nw) nw.slice(0, 3).forEach(function (n, i) { nh += '<a class="nw i' + i + '" data-url="' + esc(n.url) + '"><b>' + esc(n.title) + '</b><span>' + fdate(n.date) + (n.author ? ' - ' + esc(n.author) : '') + '</span></a>'; });
    nh += '<a class="btn" style="left:11px;width:84px" data-b="news">VIEW ALL NEWS</a>';
    root.querySelector('.p-news').innerHTML = nh;
    // Achievements
    var ph;
    if (a && a.total) {
      var pct = Math.round(a.earned * 100 / a.total);
      ph = '<h3>ACHIEVEMENTS / ' + pct + '%</h3><div class="sm earned">You\'ve earned ' + a.earned + ' out of ' + a.total + ' achievements</div>' +
        '<div class="bar"><i style="width:calc((100% - 5.6px) * ' + (a.earned / a.total) + ')"></i></div>';
      [[a.recent, 'Most Recent', 0], [a.close, 'So close...', 1]].forEach(function (z) {
        if (!z[0]) return; ph += '<div class="ai a' + z[2] + '"><img src="' + esc(z[0].strImage || '') + '"><span class="cap">' + z[1] + '</span><span class="nm">' + esc(z[0].strName) + '</span></div>';
      });
    } else ph = '<h3>ACHIEVEMENTS</h3><div class="sm earned">' + (a ? 'This game has no achievements.' : '') + '</div>';
    ph += '<a class="btn" style="left:10px;width:127px" data-b="ach">VIEW ALL ACHIEVEMENTS</a>';
    root.querySelector('.p-ach').innerHTML = ph;
    // View Friends
    root.querySelector('.vf-n').textContent = f.online + ' Online';
    var me = root.querySelector('.vf-av'); me.innerHTML = avatar(f.me && f.me.av, f.me && f.me.ig);
  }

  function build() {
    var ex = document.getElementById('ov10'); if (ex) { root = ex; return true; }
    if (!document.querySelector('.l0j46SFqDDI-') && !document.querySelector('._5WeQYVbKKuQ-')) return false;
    document.body.classList.add('ov10on');
    root = document.createElement('div'); root.id = 'ov10';
    var side = SIDE.map(function (l, i) { return l ? '<a data-s="' + i + '">' + l[0] + '</a>' : '<div class="gap"></div>'; }).join('');
    root.innerHTML =
      '<div class="topfade"></div><div class="botfade"></div><div class="col">' +
      '<div class="clock"></div>' +
      '<div class="ret"><a data-b="close">Click here to return to the game</a><span>SHIFT+TAB&nbsp; also closes the overlay</span></div>' +
      '<div class="game"></div><div class="side">' + side + '</div>' +
      '<div class="panels"><div class="p p-friends"></div><div class="p p-news"></div><div class="p p-ach"></div></div>' +
      '<img class="logo" src="' + BASE + 'steam_logo.png">' +
      '<a class="tb" style="left:160px" data-b="web">WEB BROWSER</a><a class="tb" style="left:254px" data-b="settings">SETTINGS</a><a class="tb" style="left:322px" data-b="shots">SCREENSHOTS</a>' +
      '<a class="vf" data-b="friends"><span class="vf-t">VIEW FRIENDS</span><span class="vf-n"></span></a><div class="vf-av"></div>' +
      '</div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-b],[data-s],[data-url],[data-chat]'); if (!t) return; e.preventDefault();
      if (t.dataset.s != null) { SIDE[+t.dataset.s][1](); return; }
      if (t.dataset.url) { web(t.dataset.url); return; }
      if (t.dataset.chat) { steamURL('steam://friends/message/' + t.dataset.chat); return; }
      switch (t.dataset.b) {
        case 'close': closeOv(); break;
        case 'friends': click(/^Friends$/i); break;
        case 'players': steamURL('steam://friends/players'); break;
        case 'ach': click(/^Achievements$/i); break;
        case 'news': web('https://store.steampowered.com/news/app/' + appid); break;
        case 'web': click(/^Web Browser$/i); break;
        case 'settings': click(/^Settings$/i); break;
        case 'shots': click(/^Recordings/i); break;
      }
    });
    return true;
  }
  function scale() { if (!root) return; var z = innerHeight / 636; root.style.zoom = z; root.style.width = (innerWidth / z) + 'px'; }

  function tick() { try { if (!build()) return; findApp(); fetchNews(); fetchAch(); scale(); render(); } catch (e) { } }
  setInterval(tick, 1000); window.addEventListener('resize', scale); tick();
})();
