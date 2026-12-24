/* Steam Community pages restyled to the August 2012 look (the version that was current alongside the 2011 client).
   Loaded by storehdr2011.js on steamcommunity.com pages. Swaps today's stylesheets for the archived 2012 ones and adds the 2012 header and footer. */
(function () {
  if (window.__hub12) return;
  if (!/(^|\.)steamcommunity\.com$/.test(location.hostname)) return;
  // Community front page ("Community Activity"): today's page is Valve's own legacy markup; the tabs, footer and a few words are put back as the August 2013 page had them
  if (/(^|\.)steamcommunity\.com$/.test(location.hostname) && location.pathname === '/' && !window.__hub12home) {
    window.__hub12home = 1;
    (function () {
      var IMGH = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/hub12/';
      var css = '#hub12homeftr{position:relative;width:948px;height:58px;margin:34px auto 24px;background:#1d1d1e url(' + IMGH + 'skin_1/footerBG.gif);border:1px solid #000;box-sizing:border-box;text-align:left;font:11px/14px Arial,Helvetica,sans-serif;color:#8F98A0}'
        + '#hub12homeftr img{position:absolute;left:16px;top:14px;width:94px;height:26px}#hub12homeftr .t{position:absolute;left:123px;top:8px;right:10px}#hub12homeftr a{color:#8F98A0;text-decoration:underline}#hub12homeftr .l{display:block;margin-top:6px}'
        + 'div.compact#footer,.responsive_optin_link{display:none!important}'
        + '.hub12sortnote{margin-left:14px;font-size:12px;color:#8f98a0}.community_home_subtitle{display:none!important}.community_home_tabs .apphub_sectionTabs{display:flex;align-items:flex-end;margin:0;padding:0 0 0 10px;height:30px;border-bottom:5px solid #364963;box-sizing:content-box}.community_home_tabs .apphub_sectionTab{display:block;float:none;height:26px;line-height:26px;margin:4px 0 0 5px;padding:0 12px;border-radius:2px 2px 0 0;background:#3A3A3A;color:#dadada;font-size:14px;text-decoration:none}.community_home_tabs .apphub_sectionTab span{padding:0;background:none;border:0;color:inherit;line-height:26px;height:auto;font-size:14px;text-decoration:none}.community_home_tabs .apphub_sectionTab:hover{background:#454545}.community_home_tabs .apphub_sectionTab.active,.community_home_tabs .apphub_sectionTab.active:hover{background:linear-gradient(#57749E 5%,#364963 95%)}.community_home_tabs .apphub_sectionTabsHR{display:none}.community_home_tabs .apphub_sectionTab,.community_home_tabs .apphub_sectionTab.active{border:0!important;box-shadow:none}';
      function once() {
        var tabs = document.querySelectorAll('.community_home_tabs .apphub_sectionTab');
        if (!tabs.length) return false;
        if (!document.getElementById('hub12homecss')) { var st = document.createElement('style'); st.id = 'hub12homecss'; st.textContent = css; document.head.appendChild(st); }
        [].forEach.call(tabs, function (t) { var n = (t.textContent || '').trim(); if (n === 'Broadcasts' || n === 'Reviews') t.style.display = 'none'; });
        var so = document.querySelector('.community_home_sort_options');
        if (so && !so.querySelector('.hub12sortnote')) {
          var sb = so.querySelector('.community_home_sort_buttons'); var sp = document.createElement('span'); sp.className = 'hub12sortnote'; sp.textContent = 'Community and official content for all games and software on Steam.';
          (sb || so).appendChild(sp);
          if (sb && sb.firstChild && sb.firstChild.nodeType === 3 && /Viewing:?\s*$/.test(sb.firstChild.nodeValue) === false) { /* label text node left as Steam draws it */ }
        }
        [].forEach.call(document.querySelectorAll('.community_home_search_title'), function (e) { var s = (e.textContent || '').trim(); if (/^Find (hubs|people)$/i.test(s)) e.textContent = s + ':'; });
        if (!document.getElementById('hub12homeftr')) {
          var f = document.createElement('div'); f.id = 'hub12homeftr';
          f.innerHTML = '<img src="' + IMGH + 'skin_1/footerLogo_valve.png"><div class="t">&copy; Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.<br>Some geospatial data on this website is provided by <a href="http://www.geonames.org" target="_blank">geonames.org</a>.'
            + '<span class="l"><a href="http://store.steampowered.com/privacy_agreement/" target="_blank">Privacy Policy</a> | <a href="http://www.valvesoftware.com/legal.htm" target="_blank">Legal</a> | <a href="http://store.steampowered.com/subscriber_agreement/" target="_blank">Steam Subscriber Agreement</a></span></div>';
          var ft = document.getElementById('footer'); (ft && ft.parentNode ? ft.parentNode : document.body).appendChild(f);
        }
        return true;
      }
      var n = 0, iv = setInterval(function () { once(); if (++n > 60) clearInterval(iv); }, 500);
      new MutationObserver(function () { once(); }).observe(document.documentElement, { childList: true, subtree: true });
    })();
  }
  if (!/^\/(app\/\d+|workshop|sharedfiles|discussions|games)(\/|$)/.test(location.pathname)) return;
  window.__hub12 = 1;
  if (/^\/(workshop\/(browse|about)\/?|app\/\d+\/workshop\/?)$/.test(location.pathname)) { var ws = document.createElement('script'); ws.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/communityworkshop2012.js'; (document.head || document.documentElement).appendChild(ws); }
  var T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/', IMG = T + 'img2011/hub12/';
  var cssN = 0;
  function tok(n) { window.__st11g ? window.__st11g.tok(n) : (window.__st11q = (window.__st11q || []).concat(n)); }
  function cssDone() { cssN++; chkReady(); }
  function chkReady() { if (cssN >= 3 && document.getElementById('hub12ftr') && !window.__hub12rdy) { window.__hub12rdy = 1; setTimeout(function () { tok('comm'); }, 30); } }
  function skin() {
    var ls = document.querySelectorAll('link[rel=stylesheet]');
    for (var i = ls.length - 1; i >= 0; i--) { var h = ls[i].href || ''; if (/steamstatic\.com|akamaihd|steamcommunity\.com\/public/.test(h)) ls[i].parentNode.removeChild(ls[i]); }
    if (!document.getElementById('hub12css')) {
      var l = document.createElement('link'); l.id = 'hub12css'; l.rel = 'stylesheet'; l.href = T + 'community2012.css'; l.onerror = cssDone; document.head.appendChild(l);
      var l3 = document.createElement('link'); l3.id = 'hub12css3'; l3.rel = 'stylesheet'; l3.href = T + 'community2012_modern.css'; l3.onload = l3.onerror = cssDone; document.head.appendChild(l3);
      var l2 = document.createElement('link'); l2.id = 'hub12css2'; l2.rel = 'stylesheet'; l2.href = T + 'community2012_fix.css'; l2.onload = l2.onerror = cssDone; document.head.appendChild(l2); l.onload = function () { cssDone(); [300, 1200, 3000].forEach(function (ms) { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, ms); }); };
    }
  }
  function header() {
    if (document.getElementById('hub12hdr')) return;
    var h = document.createElement('div'); h.id = 'hub12hdr'; h.style.display = 'none';
    h.innerHTML = '<div id="global_header"><div class="content"><div class="logo"><span id="logo_holder"><a href="https://store.steampowered.com/"><img src="' + IMG + 'header/globalheader_logo.png" width="176" height="44" border="0" alt="Steam Logo"></a></span></div>'
      + '<a class="menuitem" href="https://store.steampowered.com/">STORE</a><a class="menuitem active" href="https://steamcommunity.com/">Community</a><a class="menuitem" href="https://store.steampowered.com/news/">NEWS</a><a class="menuitem" href="https://steamcommunity.com/discussions/">FORUMS</a><a class="menuitem" href="https://store.steampowered.com/about/">ABOUT</a><a class="menuitem" href="https://help.steampowered.com/">SUPPORT</a><a class="menuitem" href="https://store.steampowered.com/stats/">STATS</a></div></div>';
    document.body.insertBefore(h, document.body.firstChild); h.innerHTML = '';
    var f = document.createElement('div'); f.id = 'hub12ftr';
    f.innerHTML = '<center><div id="hub12footer"><div class="footer_content"><div id="footerLogo"><img src="' + IMG + 'skin_1/footerLogo_valve.png" width="96" height="26" border="0" alt="Valve Logo"></div><div id="footerText">&copy; Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.</div></div></div></center>';
    document.body.appendChild(f);
  }
  function footerPlace() { var f = document.getElementById('hub12ftr'), host = document.querySelector('.responsive_page_template_content'); if (f && host && f.parentNode !== host) host.appendChild(f); }
  var MAP = { 'forum_icon_Comments.png': 'skin_1/comment_quoteicon.png', 'forum_icon_Unread.png': 'skin_1/forum_topicicon_unread.png' };
  function swap() {
    var im = document.querySelectorAll('img[src*="steamstatic.com/public/"]');
    for (var i = 0; i < im.length; i++) {
      var s = im[i].src, m = /\/public\/(?:shared\/)?images\/(.+?)(?:\?.*)?$/.exec(s); if (!m || im[i].__sw) continue; im[i].__sw = 1;
      var p = MAP[m[1].split('/').pop()] || m[1], pre = /\/public\/shared\//.test(s) ? 'shared/' : '';
      (function (el, orig, np) { el.onerror = function () { el.onerror = null; el.src = orig; }; el.src = IMG + np; })(im[i], s, (MAP[m[1].split('/').pop()] ? '' : pre) + p);
    }
  }  function storeInfo() {
    var m = /^\/app\/(\d+)\/?$/.exec(location.pathname), hb = document.querySelector('.apphub_HeaderBottom'); if (!m || !hb || document.getElementById('hub12store')) return;
    var id = m[1], box = document.createElement('div'); box.id = 'hub12store'; box.className = 'apphub_StoreInfoHeader';
    box.innerHTML = '<img class="apphub_StoreAppLogo" src="https://cdn.cloudflare.steamstatic.com/steam/apps/' + id + '/header.jpg"><div class="apphub_StoreAppText"></div><div class="apphub_StoreAppData"><div class="apphub_SwitchSitesBtn storeInfo" onclick="top.location.href=\'https://store.steampowered.com/app/' + id + '\'"><div class="leftcap"></div><div class="rightcap"></div><div class="middle">Visit the Store Page</div></div></div>';
    hb.parentNode.insertBefore(box, hb.nextSibling);
    fetch('https://store.steampowered.com/api/appdetails?appids=' + id + '&filters=basic&l=english').then(function (r) { return r.json(); }).then(function (j) { var x = j[id] && j[id].data, d = (x && x.short_description) || ''; if (x && x.header_image) { var lg = box.querySelector('.apphub_StoreAppLogo'); if (lg && lg.src !== x.header_image) lg.src = x.header_image; /* newer games keep their header under a hashed address */ } d = d.replace(/<[^>]*>/g, '').replace(/&quot;/g, '\"').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim(); box.querySelector('.apphub_StoreAppText').textContent = d.length > 330 ? d.slice(0, 327).replace(/\s+\S*$/, '') + '...' : d; }).catch(function () { });
  }  function storeBtn() {
    var a = document.querySelector('.apphub_OtherSiteInfo > a.btnv6_blue_hoverfade'); if (!a) return;
    var d = document.createElement('div'); d.className = 'apphub_SwitchSitesBtn'; d.innerHTML = '<div class="leftcap"></div><div class="rightcap"></div><div class="middle">Store Page</div>'; var href = a.href; d.onclick = function () { top.location.href = href; }; a.parentNode.replaceChild(d, a);
  }  function snapSocial() {
    var c = document.querySelector('.social_links'), l = document.querySelectorAll('.social_links a'); if (!c || !l.length) return; c.style.marginLeft = ''; c.style.marginTop = ''; for (var i = 0; i < l.length; i++) l[i].style.transform = '';
    var r = l[0].getBoundingClientRect(), fx = r.left - Math.floor(r.left), fy = r.top - Math.floor(r.top);
    if (fx > 0.01) c.style.marginLeft = (-fx) + 'px'; if (fy > 0.01) c.style.marginTop = (-fy) + 'px';
  }  window.addEventListener('resize', function () { snapSocial(); });  function fix() {
    skin(); if (document.body) { header(); document.body.classList.remove('responsive_page'); }
    if (!/^\/(workshop\/(browse|about)\/?|app\/\d+\/workshop\/?)$/.test(location.pathname)) document.body.classList.add('hub12flat'); storeInfo(); storeBtn(); snapSocial(); footerPlace(); swap(); chkReady(); var wl = document.querySelectorAll('a[href*="/workshop/"]'); for (var w = 0; w < wl.length; w++) { var wm = /\/app\/(\d+)\/workshop\/?$/.exec(wl[w].getAttribute('href') || ''); if (wm) wl[w].setAttribute('href', 'https://steamcommunity.com/workshop/browse/?appid=' + wm[1]); }
  }
  new MutationObserver(function () { fix(); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) fix(); else document.addEventListener('DOMContentLoaded', fix);
})();
