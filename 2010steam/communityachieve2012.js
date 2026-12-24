/* Steam Community achievements page rebuilt in the 2011/2012 layout.
   Personal page: playerstats_generic markup as archived 2011-06-19 (Portal 2) with the 2011-2012 stylesheet.
   Global stats mode: the 2012 global achievements rows (game_achievements.css, archived 2012-05-29): bar filled to the global percentage, percent at the right edge.
   Compare: the stylesheet's own compare pieces (.smallForm, #showButton, .topAvatarsLeft/.topAvatarsRight, .CachieveImgHolder, .compareVal).
   Today's page is a React app with hashed class names, so this reads the data embedded in the page's own HTML. */
(function () {
  if (window.__ach12) return;
  var pm = /^\/(id|profiles)\/([^\/]+)\/achievements\/(\d+)\/?$/.exec(location.pathname);
  if (!/(^|\.)steamcommunity\.com$/.test(location.hostname) || !pm) return;
  window.__ach12 = 1;
  var APP = pm[3], T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/', IMG = T + 'img2011/ach12/', HIMG = T + 'img2011/hub12/';
  var d = document.documentElement, done = false, TOKEN = '';
  function tok(n) { window.__st11g ? window.__st11g.tok(n) : (window.__st11q = (window.__st11q || []).concat(n)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var hs = document.createElement('style'); hs.id = 'ach12hide'; hs.textContent = 'body > *:not(#ach12root){display:none !important}'; (document.head || d).appendChild(hs);
  function stripCss() {
    var ls = document.querySelectorAll('link[rel=stylesheet]');
    for (var i = ls.length - 1; i >= 0; i--) { var h = ls[i].href || ''; if (/steamstatic\.com|akamaihd|steamcommunity\.com\/public/.test(h) && ls[i].id !== 'ach12css') ls[i].parentNode.removeChild(ls[i]); }
  }
  new MutationObserver(function () { if (done) stripCss(); }).observe(document.documentElement, { childList: true, subtree: true });

  function ssr(html) {
    var dd = new DOMParser().parseFromString(html, 'text/html'), el = dd.getElementById('valve-ssr-data'); if (!el) return null;
    try { var o = JSON.parse(el.textContent), rc = typeof o.renderContext === 'string' ? JSON.parse(o.renderContext) : o.renderContext; return JSON.parse(rc.queryData).queries; } catch (e) { return null; }
  }
  function find(qs, k0, k2) { for (var i = 0; i < qs.length; i++) { var k = qs[i].queryKey || []; if (k[0] === k0 && (k2 === undefined || k[2] === k2)) return qs[i].state && qs[i].state.data; } return null; }
  function findKey(qs, k0, k1) { for (var i = 0; i < qs.length; i++) { var k = qs[i].queryKey || []; if (k[0] === k0 && String(k[1]) === String(k1)) return qs[i].state && qs[i].state.data; } return null; }

  function load(tries) {
    fetch(location.href, { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (t) {
      var q = ssr(t); var ua = q && find(q, 'achievements', 'user_achievements'), sc = q && find(q, 'achievements', 'schema_v2');
      if (!q) throw new Error('no data');
      var links = []; try { var dd2 = new DOMParser().parseFromString(t, 'text/html'); [].forEach.call(dd2.querySelectorAll('a[href]'), function (a) { var x = a.textContent.trim(); if (/^(Stats|Leaderboards)$/.test(x) && a.getAttribute('href').charAt(0) !== '#') links.push({ t: x, h: a.getAttribute('href') }); }); } catch (e) { }
      TOKEN = (t.match(/eyAid[A-Za-z0-9_\-\.]{50,}/) || [])[0] || '';
      var gp = (q && find(q, 'achievements', 'globalpercentages')) || null;
      var sid = ua ? ua.steamid : '', pl = findKey(q, 'PlayerLinkDetails', sid), fr = q.filter(function (x) { return (x.queryKey || [])[0] === 'FriendsGameplayInfo'; })[0];
      var si = findKey(q, 'StoreItem', 'app_' + APP) || null, assets = null;
      for (var i = 0; i < q.length; i++) { var k = q[i].queryKey || []; if (k[0] === 'StoreItem' && k[1] === 'app_' + APP && q[i].state.data && q[i].state.data.asset_url_format) assets = q[i].state.data; if (k[0] === 'StoreItem' && k[1] === 'app_' + APP && q[i].state.data && q[i].state.data.name) si = q[i].state.data; }
      var people = {}; q.forEach(function (x) { var k = x.queryKey || []; if (k[0] === 'PlayerLinkDetails' && x.state.data) people[k[1]] = x.state.data; });
      build({ ua: ua, sc: sc, gp: gp, pl: pl, fr: fr && fr.state.data, si: si, assets: assets, sid: sid, people: people, links: links });
    }).catch(function (err) { window.__ach12err = String(err && err.stack || err); if (tries < 3) setTimeout(function () { load(tries + 1); }, 1200); else { done = false; var s = document.getElementById('ach12hide'); if (s) s.parentNode.removeChild(s); tok('ach'); } });
  }

  function fmtDate(ts) {
    var dt = new Date(ts * 1000), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], h = dt.getHours(), ap = h >= 12 ? 'pm' : 'am', h12 = h % 12 || 12, mi = dt.getMinutes();
    return M[dt.getMonth()] + ' ' + dt.getDate() + ', ' + dt.getFullYear() + ' ' + h12 + ':' + (mi < 10 ? '0' : '') + mi + ap;
  }
  function hrs(min) { return (Math.round(min / 6) / 10).toFixed(1) + 'h'; }
  function avatarOf(p) {
    var sha = ''; try { sha = p.public_data.sha_digest_avatar.v.map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); } catch (e) { }
    if (!sha || /^0+$/.test(sha)) sha = 'fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb';
    return 'https://avatars.fastly.steamstatic.com/' + sha + '_medium.jpg';
  }
  function pnameOf(p, fb) { return (p && p.public_data && p.public_data.persona_name) || fb; }
  function varint(n) { var b = []; n = BigInt(n); while (n >= 128n) { b.push(Number(n & 127n | 128n)); n >>= 7n; } b.push(Number(n)); return b; }
  function friendAch(sid) {
    var bytes = [0x08].concat(varint(sid), [0x10], varint(APP));
    var u = 'https://api.steampowered.com/IPlayerService/GetUserAchievements/v1?access_token=' + TOKEN + '&origin=' + encodeURIComponent('https://steamcommunity.com') + '&format=json&input_protobuf_encoded=' + encodeURIComponent(btoa(String.fromCharCode.apply(null, bytes)));
    return fetch(u).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(function (j) {
      var m = {}; ((j.response && j.response.achievements) || []).forEach(function (a) { if (a.unlocked) m[a.internal_key] = a.unlock_time || 1; }); return m;
    });
  }

  function build(D) {
    D.ua = D.ua || { achievements: {} }; D.sc = D.sc || { groups: [] };
    var gname = (D.si && D.si.name) || ('App ' + APP);
    var pname = pnameOf(D.pl, pm[2]), avatar = avatarOf(D.pl);
    var prof = 'https://steamcommunity.com/' + pm[1] + '/' + pm[2];
    var logo = 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/' + APP + '/header.jpg';
    var logoAlt = 'https://cdn.cloudflare.steamstatic.com/steam/apps/' + APP + '/header.jpg';
    if (D.assets && D.assets.small_capsule) { var base = 'https://shared.fastly.steamstatic.com/store_item_assets/' + D.assets.asset_url_format.replace(/\$\{FILENAME\}.*$/, ''); logoAlt = base + D.assets.small_capsule; logo = base + D.assets.small_capsule.replace('capsule_231x87', 'capsule_184x69'); }
    var list = [], sets = [];
    (D.sc.groups || []).forEach(function (g) {
      if (g.archived) return; var n = 0;
      (g.achievements || []).forEach(function (a) {
        if (a.archived) return; n++;
        var u = (D.ua.achievements || {})[a.internal_key], un = !!(u && u.unlocked);
        list.push({ key: a.internal_key, group: g.id, name: a.name, desc: a.description, hidden: !!a.hidden, un: un, time: un ? u.unlock_time : 0, prog: (u && u.progress) || 0, max: a.max_progress || 0, pct: D.gp && D.gp.percentages && D.gp.percentages[a.internal_key] != null ? D.gp.percentages[a.internal_key] : null, icon: 'https://shared.fastly.steamstatic.com/community_assets/images/apps/' + APP + '/' + a.icon_achieved, iconBW: 'https://shared.fastly.steamstatic.com/community_assets/images/apps/' + APP + '/' + a.icon_unachieved });
      });
      if (n) sets.push({ id: g.id, name: g.name || 'Base Game' });
    });
    var total = list.length, got = list.filter(function (a) { return a.un; }).length;
    var yi = D.fr && D.fr.your_info || {}, rec = yi.minutes_played || 0, all = yi.minutes_played_forever || 0;
    var hasGlobal = !!(D.gp && D.gp.percentages && Object.keys(D.gp.percentages).length);
    var glob = hasGlobal && localStorage.getItem('ach12g') !== '0';
    var setSel = 'all', cmp = null; /* cmp = {sid,name,avatar,map} */
    var fids = {}, fl = D.fr || {};
    ['in_game', 'played_recently', 'played_ever', 'owns'].forEach(function (k) { (fl[k] || []).forEach(function (f) { if (f.steamid && f.steamid !== D.sid) fids[f.steamid] = 1; }); });
    var friends = Object.keys(fids).map(function (id) { return { id: id, name: pnameOf(D.people[id], id), avatar: avatarOf(D.people[id]) }; });
    friends.sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });

    function bar(g, tot) { var full = Math.round(305 * g / (tot || 1)); return '<div class="achBar"><img src="' + IMG + 'achieveBarLeft.gif" width="2" height="12" border="0" /><img src="' + IMG + 'achieveBarFull.gif" width="' + full + '" height="12" border="0" /><img src="' + IMG + 'achieveBarEmpty.gif" width="' + (305 - full) + '" height="12" border="0" /><img src="' + IMG + 'achieveBarRight.gif" width="2" height="12" border="0" /></div>'; }
    function pctOf(g, t) { return t ? Math.round(g * 100 / t) : 0; }
    function summaryRight() {
      var sv = list.filter(function (a) { return setSel === 'all' || String(a.group) === String(setSel); }), sg = sv.filter(function (a) { return a.un; }).length, sn = (sets.filter(function (s) { return String(s.id) === String(setSel); })[0] || {}).name, h = (sn ? esc(sn) + ' ' : '') + sg + ' of ' + sv.length + ' (' + pctOf(sg, sv.length) + '%) Achievements Earned::<br />' + bar(sg, sv.length);
      if (cmp) { var cg = list.filter(function (a) { return cmp.map[a.key]; }).length; h += '<span class="compareVal">' + esc(cmp.name) + ': ' + cg + ' of ' + total + ' (' + pctOf(cg, total) + '%) Achievements Earned::</span><br />' + bar(cg, total); }
      return h;
    }
    function row(a) {
      var w = a.pct == null ? 0 : Math.round(764 * a.pct / 100), pt = a.pct == null ? '' : a.pct.toFixed(1) + '%';
      var cm = '', pg = !a.un && a.max > 0 && a.prog > 0;
      if (cmp) { var cu = cmp.map[a.key]; cm = '<div class="CachieveImgHolder"><img src="' + esc(cu ? a.icon : a.iconBW) + '" width="64" height="64" border="0"' + (cu ? ' title="' + esc(cmp.name) + ' unlocked ' + esc(fmtDate(cu)) + '"' : '') + ' /></div>'; }
      return '<div class="achieveImgHolder"><img src="' + esc(a.un ? a.icon : a.iconBW) + '" width="64" height="64" border="0" /></div>'
        + '<div class="achieveTxtHolder"><img class="bgimg" src="' + IMG + 'achieveBG.gif" width="747" height="66" border="0" />'
        + '<div class="achieveFill"><img src="' + IMG + 'globalAchieveFill.gif" width="764" height="62" border="0" /></div>'
        + '<div class="achieveFillCover"><img src="' + HIMG + 'trans.gif" width="' + w + '" height="62" border="0" /><img src="' + IMG + 'globalAchieveEmpty.gif" width="' + (764 - w) + '" height="62" border="0" /></div>'
        + '<div class="achieveSurround"><img src="' + IMG + 'globalAchieveSurround.gif" width="768" height="66" border="0" /></div>'
        + '<div class="achieveTxt' + (pg ? ' withProgress' : '') + '">' + (a.un ? '<div class="achieveUnlockTime">Unlocked: ' + fmtDate(a.time) + ' </div>' : '') + '<h3>' + esc(a.name) + '</h3><h5>' + esc(a.desc) + '</h5>' + (pg ? '<div class="achievementProgressBar"><img src="' + IMG + 'achieveBarFull.gif" width="' + Math.min(250, Math.round(250 * a.prog / a.max)) + '" height="14" border="0" /></div><div class="progressText">' + a.prog + ' / ' + a.max + '</div>' : '') + '</div>'
        + (pt ? '<div class="achievePercent">' + pt + '</div>' : '') + '</div>' + cm + '<br clear="left" /><div class="achieveRowGap"></div>';
    }
    function hiddenRow(n) {
      return '<div class="achieveImgHolder"><div class="achieveHiddenBox">?</div></div>'
        + '<div class="achieveTxtHolder" id="ach12hidtog" style="cursor:pointer"><img class="bgimg" src="' + IMG + 'achieveBG.gif" width="747" height="66" border="0" />'
        + '<div class="achieveFill"><img src="' + IMG + 'globalAchieveFill.gif" width="764" height="62" border="0" /></div><div class="achieveFillCover"><img src="' + IMG + 'globalAchieveEmpty.gif" width="764" height="62" border="0" /></div><div class="achieveSurround"><img src="' + IMG + 'globalAchieveSurround.gif" width="768" height="66" border="0" /></div>'
        + '<div class="achieveTxt"><h3>' + n + ' hidden achievement' + (n == 1 ? '' : 's') + '</h3><h5>Details for these achievements will be revealed once you\'ve unlocked them. <a href="javascript:void(0)">Click to view all hidden achievements</a></h5></div></div><br clear="left" /><div class="achieveRowGap"></div>';
    }
    function rows() {
      var vis = list.filter(function (a) { return setSel === 'all' || String(a.group) === String(setSel); });
      var un = vis.filter(function (a) { return a.un; }), lk = vis.filter(function (a) { return !a.un && !a.hidden; }), hid = vis.filter(function (a) { return !a.un && a.hidden; });
      if (glob) { var c = function (x, y) { return (y.pct || 0) - (x.pct || 0); }; un = un.slice().sort(c); lk = lk.slice().sort(c); hid = hid.slice().sort(c); }
      var h = un.map(row).join('');
      if (un.length && (lk.length || hid.length)) h += '<div class="achieveGroupGap"></div>';
      h += lk.map(row).join('');
      if (hid.length) h += hiddenRow(hid.length) + '<div id="ach12hidden" style="display:none">' + hid.map(row).join('') + '</div>';
      if (!list.length) h = '<div class="achieveSectionHdr">There are no achievements to show. This game has no achievements, or this profile\'s game details are private.</div>'; else if (!vis.length) h += '<div class="achieveSectionHdr">No achievements in this set.</div>';
      return h;
    }
    function avatarsHead() {
      if (!cmp) return '';
      function hold(src, href) { return '<div class="mediumHolder_default"><div class="avatarMedium"><a href="' + href + '"><img src="' + esc(src) + '" /></a></div></div>'; }
      return '<div class="topAvatarsLeft">' + hold(avatar, prof) + '</div><div class="topAvatarsRight">' + hold(cmp.avatar, 'https://steamcommunity.com/profiles/' + cmp.sid) + '</div><br clear="all" />';
    }
    function html() {
      var setSelHtml = sets.length > 1 ? '<div id="achievementsSelector"><form class="smallForm" onsubmit="return false"><select id="ach12set"><option value="all">All Achievements (' + got + ' / ' + total + ')</option>' + sets.map(function (s) { var n = list.filter(function (a) { return a.group === s.id; }), g = n.filter(function (a) { return a.un; }).length; return '<option value="' + s.id + '">' + esc(s.name) + ' Achievements (' + g + ' / ' + n.length + ')</option>'; }).join('') + '</select> <input type="button" id="ach12setbtn" value="View" /></form><br /></div>' : '';
      var tabsHtml = (D.links || []).filter(function (l) { return l.t === 'Stats'; }).map(function (l) { return '<div class="tab"><div class="tabOffL"><img src="' + IMG + 'greyCornerUpLeftDark.gif" width="2" height="2" border="0" /></div><div class="tabOff"><a href="' + esc(l.h) + '">Records + Stats</a></div><div class="tabOffR"><img src="' + IMG + 'greyCornerUpRightDark.gif" width="2" height="2" border="0" /></div></div>'; }).join('');
      var tabsAfter = (D.links || []).filter(function (l) { return l.t === 'Leaderboards'; }).map(function (l) { return '<div class="tab"><div class="tabOffL"><img src="' + IMG + 'greyCornerUpLeftDark.gif" width="2" height="2" border="0" /></div><div class="tabOff"><a href="' + esc(l.h) + '">Leaderboards</a></div><div class="tabOffR"><img src="' + IMG + 'greyCornerUpRightDark.gif" width="2" height="2" border="0" /></div></div>'; }).join('');
      var cmpHtml = friends.length ? '<br clear="left" /><form class="smallForm" onsubmit="return false"><div id="tsblTitle">Compare these stats with:</div><div id="tsblVal"><select id="ach12cmp"><option value="">- choose a friend -</option>' + friends.map(function (f) { return '<option value="' + f.id + '">' + esc(f.name) + '</option>'; }).join('') + '</select> <input type="button" id="showButton" value="Show" /> <span id="ach12cmpmsg" class="compareVal"></span></div></form>' : '<br clear="left" />You must be logged in to compare these stats to your own';
      return '<center id="ach12center"><div id="BG_top"><div id="logo"><div class="gameLogoHolder_default"><div class="gameLogo"><a href="https://store.steampowered.com/app/' + APP + '"><img src="' + esc(logo) + '" onerror="this.onerror=null;this.src=\'' + esc(logoAlt) + '\'" /></a></div></div></div>'
        + '<div id="headerAvatar"><div class="mediumHolder_default"><div class="avatarMedium"><a href="' + prof + '"><img src="' + esc(avatar) + '" /></a></div></div></div>'
        + '<h2>' + esc(gname) + ' Stats</h2><h1>' + esc(pname) + '</h1></div>'
        + '<div id="BG_bottom"><div id="mainContents"><div class="returnLink"><a href="' + prof + '">Return to ' + esc(pname) + '\'s profile</a></div>'
        + '<div id="topSummaryBox"><img src="' + IMG + 'statsSummaryBoxTop.gif" width="921" height="3" border="0" /><div id="topSummaryBoxContent"><div id="topSummaryLeft"><br clear="left" />'
        + '<div id="tsblTitle">Playtime past 2 weeks:</div><div id="tsblVal">' + hrs(rec) + '</div><br clear="left" />'
        + '<div id="tsblTitle">Playtime on record:</div><div id="tsblVal">' + hrs(all) + '</div><br clear="left" />'
        + (hasGlobal ? '<a id="ach12tog" href="javascript:void(0)">' + (glob ? 'Hide global achievement stats' : 'View global achievement stats') + '</a>' : '')
        + cmpHtml + '</div>'
        + '<div id="topSummaryVBreak"><img src="' + IMG + 'statsSummaryVBreak.gif" width="1" height="69" border="0" /></div>'
        + '<div id="topSummaryAchievements">' + summaryRight() + '</div><br clear="left" /></div>'
        + '<img src="' + IMG + 'statsSummaryBoxBottom.gif" width="921" height="3" border="0" /></div><br />'
        + '<div id="tabs">' + tabsHtml + '<div class="tab" id="personalAchieveTabOn"><div class="tabOnL"><img src="' + IMG + 'greyCornerUpLeft.gif" width="2" height="2" border="0" /></div><div class="tabOn">Personal Achievements</div><div class="tabOnR"><img src="' + IMG + 'greyCornerUpRight.gif" width="2" height="2" border="0" /></div></div>' + tabsAfter + '</div>'
        + '<div id="subtabs">&nbsp;</div>'
        + '<div id="personalAchieve" class="' + (glob ? 'glob' : '') + '"><div id="globalHeader"><div id="globalHeaderTop"><img src="' + IMG + 'globalAchieveHeaderTop.gif" width="838" height="4" border="0" /></div><div id="globalHeaderContent"><div id="globalHeaderContentRight">% of all<br />players</div><div id="globalHeaderContentLeft">Total achievements: <span class="wt">' + total + '</span><br />Achievements earned: <span class="wt">' + got + '</span></div></div><div id="globalHeaderBottom"><img src="' + IMG + 'globalAchieveHeaderBottom.gif" width="838" height="4" border="0" /></div></div>'
        + setSelHtml + '<div id="ach12avs">' + avatarsHead() + '</div><div id="ach12rows">' + rows() + '</div></div><br clear="all" /><br /></div></div>'
        + '<div id="footer"><div id="footerLogo"><img src="' + IMG + 'footerLogo.gif" width="94" height="26" border="0" alt="Valve Logo" /></div><div id="footerText">&copy; Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries. Some geospatial data on this website is provided by <a href="http://www.geonames.org/">geonames.org</a>.</div></div></center>';
    }
    var root = document.createElement('div'); root.id = 'ach12root'; root.innerHTML = html();
    document.body.insertBefore(root, document.body.firstChild);
    document.body.className = 'ach12'; document.title = 'Steam Community :: ' + gname + ' :: ' + pname + ' :: Achievements';
    stripCss(); done = true;
    var n = 0, fin = false; function rdy() { n++; if (n >= 2 && !fin) { fin = true; snap(); setTimeout(function () { snap(); tok('ach'); }, 30); } }
    [T + 'community2012.css', T + 'community_ach2012.css'].forEach(function (u, i) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; if (i === 1) l.id = 'ach12css'; l.onload = l.onerror = rdy; document.head.appendChild(l); });
    setTimeout(rdy, 2000); setTimeout(rdy, 2000);
    function snap() { var bt = document.getElementById('BG_top'); if (!bt) return; root.style.paddingLeft = ''; var l = bt.getBoundingClientRect().left; if (Math.abs(l - Math.round(l)) > 0.01) root.style.paddingLeft = '1px'; }
    snap(); window.addEventListener('resize', snap);
    function refresh() {
      document.getElementById('ach12rows').innerHTML = rows(); document.getElementById('ach12avs').innerHTML = avatarsHead();
      document.getElementById('topSummaryAchievements').innerHTML = summaryRight();
    }
    root.addEventListener('click', function (e) {
      var t = e.target, a;
      if ((a = t.closest && t.closest('#ach12tog'))) {
        e.preventDefault(); e.stopPropagation(); glob = !glob; localStorage.setItem('ach12g', glob ? '1' : '0');
        a.textContent = glob ? 'Hide global achievement stats' : 'View global achievement stats';
        document.getElementById('personalAchieve').className = glob ? 'glob' : ''; refresh(); return;
      }
      if (t.closest && t.closest('#ach12hidtog')) { var hd = document.getElementById('ach12hidden'); if (hd) hd.style.display = hd.style.display === 'none' ? 'block' : 'none'; e.preventDefault(); return; }
      if (t.id === 'showButton') {
        var sel = document.getElementById('ach12cmp'), msg = document.getElementById('ach12cmpmsg'), v = sel.value;
        if (!v) { cmp = null; msg.textContent = ''; refresh(); return; }
        var f = friends.filter(function (x) { return x.id === v; })[0]; msg.textContent = 'Loading...';
        friendAch(v).then(function (m) { cmp = { sid: v, name: f.name, avatar: f.avatar, map: m }; msg.textContent = ''; refresh(); }).catch(function () { cmp = null; msg.textContent = 'These stats are not available.'; refresh(); });
      }
    }, true);
    root.addEventListener('change', function (e) { if (e.target.id === 'ach12set') { setSel = e.target.value; refresh(); } });
    root.addEventListener('click', function (e) { if (e.target.id === 'ach12setbtn') { setSel = document.getElementById('ach12set').value; refresh(); } });
  }
  load(0);
})();







