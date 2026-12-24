// Steam Community profile pages in the May 2014 look. Today's profile pages still use the 2014 page structure (profile_header_bg, profile_leftcol, recent_games, commentthread_*, ...),
// so this swaps today's style sheets for the ones the page used on 20 May 2014 (Wayback Machine capture of steamcommunity.com/id/robinwalker/; saved with their images in comm2014/),
// and rewrites the few blocks whose markup changed since (recent games, comments header) back to the 2014 markup.
(function () {
  if (window.__st11prof) return;
  if (!/(^|\.)steamcommunity\.com$/.test(location.hostname)) return;
  var P = location.pathname, kind = /^\/(id|profiles)\/[^\/]+\/?$/.test(P) ? 'profile' : '';
  if (!kind) return;
  window.__st11prof = 1;
  var T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/comm2014/', FILES = ['buttons', 'shared_global', 'globalv2', 'modalContent', 'profilev2', 'header', 'economy'];
  var CSS = 'html.st11prof body{background:#000!important}'
    + 'html.st11prof .commentthread_subscribe_checkbox_ctn,html.st11prof .commentthread_subscribe_hint{display:none!important}'
    + 'html.st11prof .commentthread_header_and_count{display:inline}html.st11prof .commentthread_count_label{display:inline}';
  var added = 0, loaded = 0, ran = 0;
  function tok() { try { window.__st11g.tok('prof'); } catch (e) { } }
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function modern(n) { return n.tagName === 'LINK' && /stylesheet/i.test(n.rel) && !n.hasAttribute('data-st11keep') && !/millennium\.host|steamloopback/.test(n.href || ''); }
  function sweep() { qa('link[rel=stylesheet]').forEach(function (l) { if (modern(l)) l.parentNode.removeChild(l); }); }
  function css() {
    if (added) return; added = 1;
    var st = document.createElement('style'); st.setAttribute('data-st11keep', '1'); st.textContent = CSS; document.head.appendChild(st);
    FILES.forEach(function (f) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = T + f + '.css'; l.setAttribute('data-st11keep', '1'); l.onload = l.onerror = function () { if (++loaded === FILES.length) setTimeout(tok, 40); }; document.head.appendChild(l); });
  }
  function recent() {
    var hdr = q('.profile_recentgame_header.profile_customization_header'); if (!hdr) return;
    var cust = hdr.closest('.profile_customization'), games = q('.recent_games', cust); if (!cust || !games) return;
    var hours = (q('.recentgame_recentplaytime', hdr) || {}).textContent || '';
    var gl = (q('.profile_item_links a[href*="/games"]') || {}).href || '', cnt = (/\d+/.exec((q('.profile_item_links a[href*="/games"]') || {}).textContent || '') || [''])[0];
    var rv = (q('.profile_item_links a[href*="/recommended"]') || q('.profile_item_links a[href*="/reviews"]') || {}).href || '';
    qa('.recent_game', games).forEach(function (g) {
      var st = q('.game_info_stats', g); if (!st) return;
      var sum = q('.game_info_achievement_summary a', st), m = /(\d+)\s*\/\s*(\d+)/.exec(sum ? sum.textContent : '');
      var pub = q('.game_info_stats_publishedfilecounts', st), h = '<div class="game_info_stats">';
      if (sum && m) {
        var icons = qa('.achievement_icons .game_info_achievement', st).map(function (a) {
          if (a.classList.contains('plus_more')) return '<div class="game_info_achievement plus_more" onclick="' + esc(a.getAttribute('onclick') || '') + '">' + esc(a.textContent.trim()) + '</div>';
          var lk = q('a', a), im = q('img', a);
          return '<div class="game_info_achievement" title="' + esc(a.getAttribute('data-tooltip-text') || '') + '"><a href="' + esc(lk ? lk.href : '') + '"><img src="' + esc(im ? im.src : '') + '"></a></div>';
        }).join('');
        h += '<div class="game_info_achievements_only_ctn"><div class="game_info_achievements"><span class="game_info_achievement_summary"><a class="whiteLink" href="' + esc(sum.href) + '">Achievement Progress</a> &nbsp; ' + m[1] + ' of ' + m[2] + '</span>'
          + '<div class="achievement_progress_bar_ctn"><div class="progress_bar" style="width: ' + Math.round(100 * m[1] / m[2]) + '%;"></div></div><div class="achievement_icons">' + icons + '</div></div><div style="clear: right;"></div></div><div class="game_info_stats_rule"></div>';
      }
      h += '<div class="game_info_stats_publishedfilecounts">' + (pub ? pub.innerHTML : '') + '</div></div>';
      st.outerHTML = h;
    });
    var d = document.createElement('div'); d.className = 'st11recent';
    d.innerHTML = '<div class="profile_recentgame_header profile_leftcol_header"><div class="recentgame_quicklinks"><h2>' + esc(hours.trim()) + '</h2></div><h2>Recent Game Activity</h2></div>';
    d.appendChild(games);
    var v = document.createElement('div'); v.innerHTML = '<div class="recentgame_quicklinks">View: <a class="whiteLink" href="' + esc(gl) + '">All ' + esc(cnt) + ' Games</a>' + (rv ? ' | <a class="whiteLink" href="' + esc(rv) + '">Reviews</a>' : '') + '</div><div style="clear: right;"></div>';
    d.appendChild(v);
    cust.parentNode.replaceChild(d, cust);
  }
  function run() {
    if (ran) return; ran = 1;
    sweep(); css();
    document.documentElement.classList.add('st11prof', 'st11fr');
    try { recent(); } catch (e) { }
    new MutationObserver(sweep).observe(document.head, { childList: true });
    new MutationObserver(function () { var c = document.documentElement.classList; if (!c.contains('st11prof') || !c.contains('st11fr')) c.add('st11prof', 'st11fr'); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }
  function go() { if (q('.profile_page .profile_leftcol, .profile_leftcol')) run(); else setTimeout(go, 50); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(tok, 3500);
})();
