// Steam & Game Stats as the 2014 store showed it (store.steampowered.com/stats now redirects to Charts). Built from the Wayback Machine capture of 26 Feb 2014: markup, text and the
// exact rules from styles_storev5.css / styles_stats.css / shared_global.css that the page used. The numbers are live: graph from /stats/userdata.json, the top games from
// ISteamChartsService/GetGamesByConcurrentPlayers. Opened from the Store menu's "Stats" as /charts/?st11stats=1.
(function () {
  if (window.__st11stats) return;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname) || !/^\/charts\/?$/.test(location.pathname) || !/[?&]st11stats=1/.test(location.search)) return;
  window.__st11stats = 1;
  var IMG = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2014/';
  var CSS = String.raw`
body.st11stats { font-family: Arial, Helvetica, sans-serif; color: #fff; font-size: 12px; }
body.st11stats * { box-sizing: content-box; }
#main_content.st11stats { margin: 0 auto; min-height: 100%; padding-top: 16px; width: 940px; position: relative; z-index: 2; text-align: left; }
#main_content.st11stats h2 { font-size: 24px; font-weight: normal; margin: 0; padding: 0; }
#main_content.st11stats h2.pageheader { color: rgb(176, 174, 172); }
#main_content.st11stats p, #main_content.st11stats table, #main_content.st11stats td { margin: 0; padding: 0; }
#main_content.st11stats a { text-decoration: none; color: #fff; }
#main_content.st11stats .body_text { color: rgb(176, 174, 172); }
#main_content.st11stats .secondary_text { color: rgb(98, 99, 102); }
#main_content.st11stats .underlined_links a { color: rgb(176, 174, 172); text-decoration: underline; }
#main_content.st11stats div.leftcol { width: 616px; float: left; }
#main_content.st11stats div.rightcol { width: 308px; margin-left: 14px; float: left; overflow: hidden; }
#main_content.st11stats .block { margin-bottom: 28px; }
#main_content.st11stats .leftcol .block { width: 616px; margin-bottom: 28px; }
#main_content.st11stats .rightcol .block { margin-bottom: 16px; }
#main_content.st11stats .block .block_header { position: relative; height: 25px; line-height: 25px; color: rgb(214, 215, 216); border-bottom: 1px solid rgb(0, 0, 0); font-weight: bold; font-size: 12px; background-repeat: no-repeat; background-color: rgb(48, 48, 48); }
#main_content.st11stats .block .block_header div { padding: 0 16px; font-weight: bold; font-size: 12px; }
#main_content.st11stats .block_content { border: 1px solid rgb(77, 75, 73); background-color: rgb(38, 38, 38); font-size: 12px; color: rgb(176, 174, 172); }
#main_content.st11stats .rightcol .block_content { border-top: none; border-right: none; border-bottom: none; border-left: 1px solid rgb(38, 38, 38); background-image: url(IMGrightcol_bg_block.png); background-position: right bottom; background-repeat: no-repeat; }
#main_content.st11stats .block_content_inner { padding: 16px; }
#main_content.st11stats .leftcol .block .block_header { background-image: url(IMGmaincol_bg_gray.png); background-repeat: no-repeat; background-color: rgb(48, 48, 48); }
#main_content.st11stats .rightcol .block .block_header { background-repeat: no-repeat; background-color: rgb(60, 61, 62); }
#main_content.st11stats a.linkbar { display: block; position: relative; height: 22px; background-image: url(IMGbg_link_bar.png); background-repeat: no-repeat; background-position: right center; padding-top: 8px; color: rgb(176, 174, 172); margin-bottom: 2px; text-decoration: none; }
#main_content.st11stats #community_activity_note { font-size: 10px; color: rgb(176, 174, 172); font-weight: normal; }
#main_content.st11stats div.statsTop { width: auto; text-align: center; }
#main_content.st11stats .statsTop table { margin-left: 15px; font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 16px; font-weight: normal; color: rgb(120, 120, 120); }
#main_content.st11stats .statsTop td { padding-top: 2px; padding-bottom: 3px; font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 11px; }
#main_content.st11stats .statsTopHi { color: rgb(197, 202, 182); font-weight: bold; }
#main_content.st11stats .statsTopSmall { font-size: 11px; }
#main_content.st11stats #detailStats td a { color: rgb(139, 185, 224); font-weight: bold; font-size: 10px; }
#main_content.st11stats a#detailLink, #main_content.st11stats #detailLink { font-size: 11px; text-decoration: underline; color: #fff; font-weight: bold; }
#main_content.st11stats .gameLink, #main_content.st11stats a.gameLink { color: rgb(120, 120, 120); font-weight: bold; }
#main_content.st11stats #detailStats td a.gameLink { color: rgb(139, 185, 224); }
#main_content.st11stats .currentServers { color: rgb(120, 120, 120); }
#main_content.st11stats #st11graph { display: block; }
`.replace(/IMG/g, IMG);
  var el = function (h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; };
  var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
  function stamp(t) { var d = new Date(t * 1000), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], h = d.getHours(), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return M[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + ' - ' + ('0' + h).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ' ' + ap; }
  function build() {
    document.title = 'Steam: Game and Player Statistics';
    [].forEach.call(document.querySelectorAll('link[rel=stylesheet],style'), function (n) { if (!/millennium\.host/.test(n.href || '') && !n.hasAttribute('data-st11keep') && !/st11/.test(n.textContent || '')) n.remove(); });
    var st = document.createElement('style'); st.setAttribute('data-st11keep', '1'); st.textContent = CSS; document.head.appendChild(st);
    document.body.className = 'st11stats'; document.body.removeAttribute('style');
    document.body.innerHTML = '<div id="responsive_page_template_content"><div class="responsive_page_content"><div id="main_content" class="st11stats">' +
      '<h2 class="pageheader">Steam &amp; Game Stats <span class="statsTopSmall secondary_text" id="st11upd"></span></h2>' +
      '<div><p class="underlined_links body_text">Our on-going goal with Steam is to improve the service we offer customers. We believe that by sharing this data, we\'ll be able to spot problems earlier, improve the Steam service more efficiently, and ultimately build better products and experiences. <a href="https://steamcommunity.com/discussions/">Let us know</a> what you think.</p><br>' +
      '<div class="block"><div class="block_header"><div>Concurrent Steam Users <span id="community_activity_note">(most recent 48 hours)</span></div></div>' +
      '<div class="block_content block_content_inner" style="background-color:#333333"><div style="width:670px;margin:0 auto"><canvas id="st11graph" width="670" height="310"></canvas>' +
      '<div class="statsTop"><table style="margin-left:24px" border="0" cellspacing="0" cellpadding="5"><tbody><tr><td align="left">&nbsp;</td><td align="right">current</td><td align="right">peak</td><td>&nbsp;</td></tr>' +
      '<tr><td align="left">Concurrent Steam Users:</td><td align="right" width="100"><span class="statsTopHi" id="st11cur">&nbsp;</span></td><td align="right" width="100"><span class="statsTopHi" id="st11peak">&nbsp;</span></td><td>&nbsp;</td></tr></tbody></table></div></div></div></div></div>' +
      '<div class="leftcol"><div class="block"><div class="block_header"><div>Top games by current player count</div></div><div class="block_content block_content_inner"><div id="detailStats">' +
      '<table width="663"><tbody id="st11rows"><tr><td align="right" width="100"><b>Current Players</b></td><td align="right" width="100"><b>Peak Today</b></td><td width="20">&nbsp;</td><td align="left"><b>Game</b></td></tr><tr><td colspan="5">&nbsp;</td></tr></tbody></table>' +
      '<div style="padding:20px 0 0 15px"><a id="detailLink" href="#">View all of the top 100 most-played games</a></div></div></div></div></div>' +
      '<div class="rightcol">' +
      '<div class="block"><div class="block_header"><div>Steam Hardware &amp; Software Survey</div></div><div class="block_content block_content_inner"><a class="linkbar" href="/hwsurvey">Steam Hardware &amp; Software Survey</a></div></div>' +
      '<div class="block"><div class="block_header"><div>Steam Stats</div></div><div class="block_content block_content_inner"><a class="linkbar" href="/stats/content/">Steam Download Stats</a></div></div>' +
      '<div class="block"><div class="block_header"><div>Gameplay Stats</div></div><div class="block_content block_content_inner">' +
      '<a class="linkbar" href="https://steamcommunity.com/stats/TF2/achievements/">Team Fortress 2 Gameplay Stats </a><a class="linkbar" href="https://steamcommunity.com/stats/L4D/achievements/">Left 4 Dead Gameplay Stats </a><a class="linkbar" href="https://steamcommunity.com/stats/">Steam Achievement Stats </a></div></div>' +
      '</div><br clear="all"></div></div></div>';
    document.querySelector('#detailLink').onclick = function (e) { e.preventDefault(); [].forEach.call(document.querySelectorAll('.player_count_row'), function (r) { r.style.display = ''; }); this.parentNode.style.display = 'none'; };
    draw(); rows();
    try { window.__st11g.tok('stats'); } catch (e) { }
  }
  function draw() {
    fetch('/stats/userdata.json').then(function (r) { return r.json(); }).then(function (d) {
      var s = d[0].data, cur = s[s.length - 1][1], peak = Math.max.apply(null, s.map(function (p) { return p[1]; }));
      document.getElementById('st11cur').textContent = fmt(cur); document.getElementById('st11peak').textContent = fmt(peak);
      var c = document.getElementById('st11graph'), g = c.getContext('2d'), X0 = 6, Y0 = 5, W = 659, H = 300, L = 58, B = 26, R = 12, Tp = 12;
      g.fillStyle = '#424242'; g.fillRect(X0, Y0, W, H);
      var t0 = s[0][0], t1 = s[s.length - 1][0], top = Math.ceil(peak / 1e7) * 1e7, step = top <= 4e7 ? 1e7 : 2e7;
      var px = function (t) { return X0 + L + (t - t0) / (t1 - t0) * (W - L - R); }, py = function (v) { return Y0 + H - B - v / top * (H - B - Tp); };
      g.font = '11px Arial'; g.textBaseline = 'middle'; g.textAlign = 'right';
      for (var v = 0; v <= top; v += step) { g.strokeStyle = '#575757'; g.lineWidth = 1; g.beginPath(); g.moveTo(X0 + L, Math.round(py(v)) + .5); g.lineTo(X0 + W - R, Math.round(py(v)) + .5); g.stroke(); g.fillStyle = '#b0aeac'; g.fillText(v ? (v / 1e6) + 'M' : '0', X0 + L - 8, py(v)); }
      g.textAlign = 'center'; g.textBaseline = 'top';
      var h6 = 6 * 3600e3, tt = Math.ceil(t0 / h6) * h6;
      for (; tt <= t1; tt += h6) { var x = Math.round(px(tt)) + .5, dt = new Date(tt), hh = dt.getHours(); g.strokeStyle = '#575757'; g.beginPath(); g.moveTo(x, Y0 + Tp); g.lineTo(x, Y0 + H - B); g.stroke(); g.fillStyle = '#b0aeac'; g.fillText(hh === 0 ? (['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][dt.getMonth()] + ' ' + dt.getDate()) : ((hh % 12 || 12) + (hh >= 12 ? ' PM' : ' AM')), x, Y0 + H - B + 6); }
      g.beginPath(); g.moveTo(px(s[0][0]), py(0)); s.forEach(function (p) { g.lineTo(px(p[0]), py(p[1])); }); g.lineTo(px(t1), py(0)); g.closePath(); g.fillStyle = 'rgba(103,193,245,0.28)'; g.fill();
      g.beginPath(); s.forEach(function (p, i) { i ? g.lineTo(px(p[0]), py(p[1])) : g.moveTo(px(p[0]), py(p[1])); }); g.strokeStyle = '#67c1f5'; g.lineWidth = 1.5; g.stroke();
    }).catch(function () { });
  }
  function rows() {
    fetch('https://api.steampowered.com/ISteamChartsService/GetGamesByConcurrentPlayers/v1/').then(function (r) { return r.json(); }).then(function (j) {
      var rk = j.response.ranks.slice(0, 100); document.getElementById('st11upd').textContent = 'Updated: ' + stamp(j.response.last_update);
      var inp = encodeURIComponent(JSON.stringify({ ids: rk.map(function (r) { return { appid: r.appid }; }), context: { language: 'english', country_code: 'US' }, data_request: { include_basic_info: true } }));
      return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=' + inp).then(function (r) { return r.json(); }).then(function (n) {
        var nm = {}; ((n.response || {}).store_items || []).forEach(function (i) { nm[i.id] = i.name; });
        var tb = document.getElementById('st11rows');
        rk.forEach(function (r, i) { var tr = document.createElement('tr'); tr.className = 'player_count_row'; if (i >= 10) tr.style.display = 'none';
          tr.innerHTML = '<td align="right"><span class="currentServers">' + fmt(r.concurrent_in_game) + '</span></td><td align="right"><span class="currentServers">' + fmt(r.peak_in_game) + '</span></td><td width="20">&nbsp;</td><td><a class="gameLink" href="/app/' + r.appid + '/"></a></td>';
          tr.querySelector('a').textContent = nm[r.appid] || ('App ' + r.appid); tb.appendChild(tr); });
      });
    }).catch(function () { });
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
  // the modern page keeps re-rendering into its own root for a moment; rebuild if that wipes this page
  var tries = 0, iv = setInterval(function () { if (!document.getElementById('main_content') && tries++ < 8) build(); else if (tries >= 8) clearInterval(iv); }, 1500);
})();
