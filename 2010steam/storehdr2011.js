/* No-flash gate: webkit.css keeps the page hidden (html.responsive:not(.st11ready)) until every piece the custom layout needs has reported in with __st11.tok(name). A timer releases it anyway so a page can never stay blank. */
(function () {
  if (window.__st11g) return;
  var d = document.documentElement, h = location.hostname, p = location.pathname, S = window.__st11g = { need: {}, done: {} };
  S.t = {}; S.rel = function () { if (!S.t.rel) S.t.rel = Math.round(performance.now()); d.setAttribute('data-st11r', '1'); };
  S.chk = function () { for (var k in S.need) if (!S.done[k]) return; S.rel(); };
  S.tok = function (n) { if (!S.done[n]) S.t[n] = Math.round(performance.now()); S.done[n] = 1; S.chk(); };
  var st = /(^|\.)store\.steampowered\.com$/.test(h), cm = /(^|\.)steamcommunity\.com$/.test(h);
  if (st) {
    S.need.nav = 1;
    if (p === '/') S.need.home = 1;
    if (/^\/charts\/?$/.test(p) && /[?&]st11stats=1/.test(location.search)) S.need.stats = 1;
    if (/^\/search\/?$/.test(p)) S.need.search = 1;
    if (/^\/agecheck\/(app|sub|bundle)\/\d+\/?/.test(p)) S.need.age = 1;
    if (/^\/wishlist(\/|$)/.test(p)) S.need.wish = 1;
    if (/^\/recommended(\/|$)/.test(p)) S.need.rec = 1;
    if (/^\/dlc\/\d+/.test(p)) S.need.dlc = 1;
    if (/^\/(news|oldnews)\/?$/.test(p)) S.need.news = 1; else if (/^\/news\/app\/\d+(\/view\/\d+)?\/?$/.test(p)) S.need.news = 1;
    if (/^\/(category|genre|tags\/[a-z]+)\/[^\/]/.test(p)) S.need.genre = 1;
    if (/^\/app\/\d+/.test(p)) { S.need.bg = 1; S.need.bgj = 1; S.need.pl = 1; }
  } else if (cm && /^\/(app\/\d+|workshop|sharedfiles|discussions|games)(\/|$)/.test(p)) {
    S.need.comm = 1;
    if (/^\/workshop\/browse\/?$/.test(p)) S.need.ws = 1;
  } else if (cm && /^\/(id|profiles)\/[^\/]+\/?$/.test(p)) {
    S.need.prof = 1;
  } else if (cm && /^\/(id|profiles)\/[^\/]+\/games\/?$/.test(p)) {
    S.need.games = 1;
  } else if (cm && /^\/(id|profiles)\/[^\/]+\/achievements\/\d+\/?$/.test(p)) {
    S.need.ach = 1;
  } else d.setAttribute('data-st11r', '1');
  (window.__st11q || []).forEach(function (n) { S.done[n] = 1; });
  setTimeout(S.rel, 2600);
})();
function S11block(ids) {
  ids = Array.from(new Set(ids)).filter(Boolean);
  return fetch('/dynamicstore/userdata/?v=' + Date.now(), { credentials: 'include' }).then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (u) {
    var ed = u.rgExcludedContentDescriptorIDs || [], et = (u.rgExcludedTags || []).map(function (x) { return typeof x === 'object' ? x.tagid : x; }), ig = u.rgIgnoredApps || {}, bad = {};
    ids.forEach(function (a) { if (ig[a] !== undefined) bad[a] = 1; });
    if (!ed.length && !et.length) return bad;
    var tok = ''; try { tok = JSON.parse(document.getElementById('application_config').getAttribute('data-store_user_config')).webapi_token; } catch (e) { }
    
    var chunks = []; for (var i = 0; i < ids.length; i += 100) chunks.push(ids.slice(i, i + 100));
    return Promise.all(chunks.map(function (c) {
      var inp = { ids: c.map(function (a) { return { appid: a }; }), context: { language: 'english', country_code: (JSON.parse(document.getElementById('application_config').getAttribute('data-userinfo') || '{}').country_code || 'US') }, data_request: { include_tag_count: 50 } };
      return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?' + (tok ? 'access_token=' + tok + '&' : '') + 'input_json=' + encodeURIComponent(JSON.stringify(inp))).then(function (r) { return r.json(); }).then(function (j) {
        (j.response.store_items || []).forEach(function (it) {
          var d = it.content_descriptorids || [], t = it.tagids || [];
          if (d.some(function (x) { return ed.indexOf(x) >= 0; }) || t.some(function (x) { return et.indexOf(x) >= 0; })) bad[it.appid || it.id] = 1;
        });
      }).catch(function () { });
    })).then(function () { return bad; });
  });
}/* All store pages: replaces the modern blue header look with a 2011 style black/brown bar, adds the grey 2011 sub-menu, and gives its search box a suggestion list. */
(function () {
  if (window.__st11h) return; window.__st11h = 1;
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname)) return;
  var CSS = String.raw`
#st11nav{position:relative;z-index:50;width:940px;margin:0 auto;display:flex;align-items:stretch;height:35px;padding:0;margin-top:32px;margin-bottom:17px;background:#5e5a58 url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/store_header_gradients.png) repeat-x 0 -122px;font:11px Arial,Helvetica,sans-serif}
#st11nav>a{display:block;line-height:35px;padding:0 15px;color:#fff;font-size:11px;text-transform:uppercase;text-decoration:none;border-right:1px solid #000}
#st11nav>a:hover{background:#4d4b49}#st11nav .gen{position:relative;display:block}#st11nav .gen>a{display:block;line-height:35px;padding:0 15px;color:#fff;font-size:11px;text-transform:uppercase;text-decoration:none;border-right:1px solid #000}#st11nav .gen:hover>a{background:#4d4b49}#st11gen{display:none;position:absolute;left:0;top:35px;width:210px;background:#3b3938;border:1px solid #000;z-index:99999;box-shadow:0 4px 10px #000}#st11nav .gen:hover #st11gen{display:block}#st11gen a{display:block;padding:8px 14px;color:#fff;font-size:12px;text-decoration:none;border-top:1px solid #4d4b49}#st11gen a:hover{background:#4d4b49}#st11nav>a.on,#st11nav>a.on:hover{background:#4d6d8d url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/store_header_gradients.png) repeat-x top}
#st11nav form{margin:0 0 0 auto;display:block;box-sizing:content-box;border-left:1px solid #000;background:#63605e;padding:4px;height:27px;width:253px;position:relative}#st11nav .sb{background:url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/store_header_search.png) no-repeat;width:253px;height:27px;position:relative;z-index:250}#st11nav #st11sl{position:absolute;right:2px;top:0;width:24px;height:27px;display:block;cursor:pointer}
#st11nav input{box-sizing:content-box;border:none;background:#4a4746;color:#cdc9c0;margin:5px 0 0 8px;width:206px;height:17px;padding:0;font:13px Arial,Helvetica,sans-serif;outline:none}#st11nav input::placeholder{color:#a6a5a2;font-style:italic;opacity:1}
#st11sug{display:none;position:absolute;right:-1px;top:35px;width:430px;background:#3b3938;border:1px solid #82807c;z-index:99999;box-shadow:0 4px 10px #000}
#st11sug a{display:block;position:relative;height:54px;overflow:hidden;color:#ccc;text-decoration:none;border-top:1px solid #82807c}
#st11sug a.match{background:#3b3938!important}#st11sug a:hover,#st11sug a.on{background:#212d3d!important;color:#fff}
#st11sug .match_img{position:absolute;left:15px;top:4px}#st11sug .match_img img{width:120px;height:45px;object-fit:cover;display:block}
#st11sug .match_name{position:absolute;left:146px;top:12px;width:258px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;color:#fff}#st11sug .match_subtitle,#st11sug .match_price{position:absolute;left:146px;top:30px;color:#b0aeac;font:11px Tahoma,Arial}

.st11hdr,.st11hdr *{background-image:none!important}
.st11hdr{background:linear-gradient(#3a3631,#0e0d0c)!important;border-bottom:1px solid #000}
.st11hdr *{color:#fff!important;font-family:Arial,Helvetica,sans-serif!important}
`;
  try { var mApp = /^\/app\/(\d+)/.exec(location.pathname); if (mApp) { var cv = ''; try { cv = localStorage.getItem('st11bg_' + mApp[1]) || ''; } catch (e) { } if (cv.indexOf('|') > 0) { document.documentElement.style.setProperty('--st11gen', 'none'); document.documentElement.style.setProperty('--st11shot', 'url(' + cv.split('|')[1] + ')'); } else if (cv === 'n') { document.documentElement.style.setProperty('--st11gen', 'none'); document.documentElement.style.setProperty('--st11shot', 'none'); } else if (!cv) { document.documentElement.classList.add('st11hold'); setTimeout(function () { document.documentElement.classList.remove('st11hold'); }, 16000); } var bs = document.createElement('style'); bs.textContent = 'html,body.v6.app{position:relative}@keyframes st11in{from{opacity:0}to{opacity:1}}html.st11fade body.v6.app::before{animation:st11in .8s ease-out}html.st11hold body.v6.app::before{opacity:0}body.v6.app::before{content:\'\';position:absolute;left:0;right:0;top:0;height:570px;background:var(--st11gen,url(https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + mApp[1] + '/page_bg_generated.jpg)) center top no-repeat,linear-gradient(rgba(0,0,0,0) 55%,#000 100%) center top no-repeat,linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,0) 14%,rgba(0,0,0,0) 86%,rgba(0,0,0,.65)) center top no-repeat,var(--st11shot,none) center top no-repeat;background-size:auto,1004px 566px,1004px 566px,1004px 566px;-webkit-mask-image:linear-gradient(#000 55%,transparent 100%);pointer-events:none;z-index:0}body.v6.app .game_page_background{background-image:none!important}body.v6.app .responsive_page_frame{position:relative;z-index:1}'; (document.head || document.documentElement).appendChild(bs); var gi = new Image(), giOK = new Promise(function (r) { gi.onload = function () { window.__st11g.tok('bgj'); r(true); }; gi.onerror = function () { window.__st11g.tok('bgj'); r(false); }; }); gi.src = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + mApp[1] + '/page_bg_generated.jpg'; fetch('/api/appdetails?appids=' + mApp[1] + '&filters=screenshots').then(function (r) { return r.json(); }).then(function (j) { var d = j[mApp[1]] && j[mApp[1]].data; var sh = (d && d.screenshots) || []; giOK.then(function (ok) { window.__st11g.tok('bg'); if (cv) return; if (!ok && !sh.length) { document.documentElement.classList.remove('st11hold'); return; } var go = function () { window.__st11pick(sh, ok); }; if (window.__st11pick) go(); else { var ps = document.createElement('script'); ps.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/storebg2011.js'; ps.onload = go; document.head.appendChild(ps); } }); }).catch(function () { window.__st11g.tok('bg'); document.documentElement.classList.remove('st11hold'); }); } } catch (e) {}
  try { document.body.classList.remove('widestore'); } catch (e) {} var s = document.createElement('style'); s.textContent = CSS; (document.head || document.documentElement).appendChild(s);
  function blueFix(h) { [].forEach.call(h.querySelectorAll('*'), function (e) { var b = getComputedStyle(e).backgroundColor; if (/rgb\(2[0-9], 1[4-9]\d, 2[0-5]\d\)|rgb\(\d+, 1[2-9]\d, 2[0-5]\d\)/.test(b)) e.style.setProperty('background', '#4a4a4a', 'important'); }); }
  function hdr() {
    var i = document.querySelector('input[placeholder="Search the store"]'); if (!i) return false;
    var root = null;
    for (var e = i; e && e !== document.body; e = e.parentElement) { var c = getComputedStyle(e); if (/gradient/.test(c.backgroundImage) && e.getBoundingClientRect().height < 80) { root = e; } }
    if (root) { root.style.setProperty('display', 'none', 'important'); var up = root.parentElement; if (up && up.getBoundingClientRect().height < 90) up.style.setProperty('display', 'none', 'important'); }
    // hide the modern search box (a 2011-style one is added in the grey bar)
    var w = i; while (w.parentElement && w.parentElement.getBoundingClientRect().width < 560 && w.parentElement !== root) w = w.parentElement;
    if (w && w !== root) w.style.setProperty('display', 'none', 'important');
    
    return true;
  }
  function nav() {
    if (document.getElementById('st11nav')) return true;
    var host = document.getElementById('responsive_page_template_content') || document.querySelector('.responsive_page_content');
    if (!host) return false;
    var n = document.createElement('div'); n.id = 'st11nav';
    n.innerHTML = '<a href="/" class="' + (location.pathname === '/' ? 'on' : '') + '">Featured Items</a><span class="gen"><a href="/tags/">Genres &#9662;</a><div id="st11gen"><a href="/genre/Action/">Action</a><a href="/genre/Adventure/">Adventure</a><a href="/genre/Casual/">Casual</a><a href="/genre/Indie/">Indie</a><a href="/genre/Massively%20Multiplayer/">Massively Multiplayer</a><a href="/genre/Racing/">Racing</a><a href="/genre/RPG/">RPG</a><a href="/genre/Simulation/">Simulation</a><a href="/genre/Sports/">Sports</a><a href="/genre/Strategy/">Strategy</a><a href="/genre/Free%20to%20Play/">Free to Play</a><a href="/genre/Early%20Access/">Early Access</a></div></span><a href="/search/?category1=10">Demos</a><a href="/search/?category1=999">Videos</a><form action="/search/" autocomplete="off"><div class="sb"><input name="term" placeholder="search the store" size="22"><a href="#" id="st11sl" aria-label="search"></a></div><div id="st11sug"></div></form>';
    host.insertBefore(n, host.firstChild);
    var cc = 'US', ccAcct = ''; try { ccAcct = JSON.parse(document.getElementById('application_config').getAttribute('data-userinfo') || '{}').country_code || ''; } catch (e) { } if (ccAcct) cc = ccAcct; else fetch('/api/featuredcategories/?l=english', { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (d) { var cu = (((d.specials || {}).items || [])[0] || {}).currency; cc = { CAD: 'CA', USD: 'US', GBP: 'GB', EUR: 'DE', AUD: 'AU', NZD: 'NZ', BRL: 'BR', JPY: 'JP', RUB: 'RU', PLN: 'PL', NOK: 'NO', CHF: 'CH', MXN: 'MX', KRW: 'KR' }[cu] || 'US'; }).catch(function () {});
    n.querySelector('#st11sl').addEventListener('click',function(e){e.preventDefault();var fm=n.querySelector('form');if(fm.term.value.trim())fm.submit();});var inp = n.querySelector('input'), box = n.querySelector('#st11sug'), tm, last = '';
    inp.addEventListener('input', function () {
      clearTimeout(tm); var t = inp.value.trim();
      if (t.length < 2) { box.style.display = 'none'; return; }
      tm = setTimeout(function () {
        if (t === last) return; last = t;
        fetch('/search/suggest?term=' + encodeURIComponent(t) + '&f=games&cc=' + cc + '&l=english&realm=1&use_store_query=1&use_search_spellcheck=1&search_creators_and_tags=1', { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (h) {
          if (inp.value.trim() !== t) return; box.innerHTML = h; var ap = [].slice.call(box.querySelectorAll('[data-ds-appid]')); S11block(ap.map(function (a) { return +a.getAttribute('data-ds-appid'); })).then(function (bad) { ap.forEach(function (a) { if (bad[+a.getAttribute('data-ds-appid')]) a.remove(); }); box.style.display = box.children.length ? 'block' : 'none'; }); box.style.display = box.children.length ? 'block' : 'none';
        });
      }, 180);
    });
    inp.addEventListener('keydown', function (e) {
      var items = [].slice.call(box.querySelectorAll('a')), k = items.findIndex(function (a) { return a.classList.contains('on'); });
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (k >= 0) items[k].classList.remove('on'); k = e.key === 'ArrowDown' ? Math.min(items.length - 1, k + 1) : Math.max(0, k - 1); if (items[k]) items[k].classList.add('on'); }
      else if (e.key === 'Enter' && k >= 0) { e.preventDefault(); location.href = items[k].href; }
      else if (e.key === 'Escape') box.style.display = 'none';
    });
    document.addEventListener('click', function (e) { if (!n.contains(e.target)) box.style.display = 'none'; });
    return true;
  }
  var fin = 0, q = 0, tc = 0, t0 = Date.now();
  function go() {
    q = 0; var a = hdr(), b = nav();
    if (!tc && document.readyState === 'complete') tc = Date.now();
    if (tc && Date.now() - tc > 500 && !document.querySelector('.gamehighlight_desktopcarousel,#sto-old')) window.__st11g.tok('pl');
    if (!fin) {
      var late = tc && Date.now() - tc > 500;
      if (b && (a || late)) { fin = 1; try { if (window.__st11put) window.__st11put(); if (window.__st11scan) window.__st11scan(); } catch (e) { } window.__st11g.tok('nav'); }
      else if (!b && late) { fin = 1; window.__st11g.tok('nav'); }
    }
    if (tc && !document.documentElement.hasAttribute('data-st11r')) setTimeout(sched, 150);
    if (Date.now() - t0 > 12000) mo.disconnect();
  }
  function sched() { if (!q) { q = 1; setTimeout(go, 0); } }
  var mo = new MutationObserver(sched); mo.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', sched); window.addEventListener('load', sched); sched();
  setInterval(function () { hdr(); nav(); }, 2000);
})();
/* load the 2010 search page script from here too, so it works without a Steam restart (it guards against loading twice) */
;(function(){ try { if (/^\/search\/?$/.test(location.pathname) && !window.__st10s) { var s = document.createElement('script'); s.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/storesearch2010.js'; (document.head || document.documentElement).appendChild(s); } } catch (e) {} })();

/* 2010 page footer: replaces the modern footer with the July 2010 one (rule, shop-by pulldowns, Valve logo, copyright, links) */
;(function () {
  try {
    if (/steamcommunity\.com$/.test(location.hostname)) return; if (window.__st11f) return; window.__st11f = 1;
    var B = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/';
    var st = document.createElement('style');
    st.textContent = 'footer#footer.st11f{display:block!important;background:#000!important;border:0!important;padding:0 16px 60px!important;height:auto!important;min-height:0!important;width:auto!important;max-width:none!important}footer#footer.st11f>*:not(#st11foot){display:none!important}'
      + '#st11foot{width:940px;margin:0 auto;padding-top:12px;font:11px Arial,Helvetica,sans-serif;color:#b0aeac;text-align:left}#st11foot a{color:#b0aeac!important;text-decoration:none!important;font:11px Arial,Helvetica,sans-serif}#st11foot a:hover{color:#fff!important}'
      + '#st11foot .rule{border-top:1px solid #3c3d3e;margin:10px 0}#st11foot .nav{height:27px;position:relative}'
      + '#st11foot .pd{display:block;float:left;margin-right:16px;background:#262626 url(' + B + 'ico_search_dropdown.gif) no-repeat right center;color:#b8b6b4;padding:5px 35px 5px 6px;position:relative;cursor:default;height:17px;line-height:17px;text-transform:uppercase;font-size:11px}#st11foot .pd.f{background-color:#4d4b49}'
      + '#st11foot .pm{display:none;position:absolute;left:0;bottom:27px;background:#262626;border:1px solid #000;min-width:180px;z-index:300;text-transform:none}#st11foot .pd:hover .pm{display:block}#st11foot .pm a{display:block;padding:6px 10px;border-bottom:1px solid #000;color:#b8b6b4!important;font-size:12px!important}#st11foot .pm a:hover{background:#4d4b49;color:#fff!important}'
      + '#st11foot .lg{float:left;margin-right:8px;padding-top:1px}#st11foot .lg img{display:block;border:0}#st11foot .tx{padding-top:3px}#st11foot .vl{margin-top:8px}#st11foot .vl a{margin-right:24px}';
    (document.head || document.documentElement).appendChild(st);
    function gl(a) { return a.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + '</a>'; }).join(''); }
    var gen = [['Action', 'Action'], ['Adventure', 'Adventure'], ['Strategy', 'Strategy'], ['RPG', 'RPG'], ['Indie', 'Indie'], ['Massively%20Multiplayer', 'Massively Multiplayer'], ['Casual', 'Casual'], ['Simulation', 'Simulation'], ['Racing', 'Racing'], ['Sports', 'Sports']].map(function (g) { return ['/genre/' + g[0] + '/', g[1]]; });
    var cat = [['/search/?category1=10', 'Demos'], ['/search/?category1=999', 'Videos'], ['/search/?category1=21', 'Downloadable Content'], ['/specials', 'Special Offers'], ['/search/?os=mac', 'Mac Games']];
    var html = '<div class="rule"></div><div class="nav"><span class="pd">Shop by genre<div class="pm">' + gl(gen) + '</div></span><span class="pd">Shop by category<div class="pm">' + gl(cat) + '</div></span></div><div class="rule"></div>'
      + '<div><div class="lg"><a href="https://www.valvesoftware.com" target="_blank"><img src="' + B + 'logo_valve_footer.jpg" alt="Valve Software"></a></div><div class="tx">&copy; ' + new Date().getFullYear() + ' Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.</div>'
      + '<div class="vl"><a href="https://www.valvesoftware.com/privacy.htm" target="_blank">Privacy Policy</a><a href="https://www.valvesoftware.com/legal.htm" target="_blank">Legal</a><a href="https://store.steampowered.com/subscriber_agreement/">Steam Subscriber Agreement</a></div><div style="clear:left"></div></div>';
    function put() { var ft = document.getElementById('footer'); if (!ft) return; if (ft.classList.contains('st11f') && document.getElementById('st11foot')) return; ft.classList.add('st11f'); var d = document.createElement('div'); d.id = 'st11foot'; d.innerHTML = html; ft.appendChild(d); }
    window.__st11put = put; put(); setInterval(put, 1500);
    var pq = 0; new MutationObserver(function () { if (pq || document.getElementById('st11foot')) return; pq = 1; setTimeout(function () { pq = 0; put(); }, 0); }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
/* 2010 blue buttons: the modern bright-blue buttons (e.g. Steam Deck "Learn more") get the 2010 blue info-button image */
;(function () {
  try {
    if (window.__st11b) return; window.__st11b = 1;
    var st = document.createElement('style');
    st.textContent = '.st11blue{background:#416182 url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/btn_packageinfo_repeat.gif) repeat-x 0 0!important;background-size:auto 100%!important;color:#fff!important;border-radius:2px!important;font:11px Arial,Helvetica,sans-serif!important;text-transform:uppercase!important;letter-spacing:0!important;box-shadow:none!important;text-shadow:none!important;border:0!important;text-decoration:none!important}.st11blue:hover{background-position:0 -34px!important;filter:brightness(1.15)}';
    (document.head || document.documentElement).appendChild(st);
    function scan() { [].forEach.call(document.querySelectorAll('a,button'), function (e) { if (e.classList.contains('st11blue') || e.closest('#st11nav,#st11foot')) return; var r = e.getBoundingClientRect(); if (!r.width || r.height > 60) return; if (getComputedStyle(e).backgroundColor === 'rgb(26, 159, 255)') e.classList.add('st11blue'); }); }
    window.__st11scan = scan; scan(); setInterval(scan, 1500);
    var sq = 0; new MutationObserver(function () { if (sq) return; sq = 1; setTimeout(function () { sq = 0; scan(); }, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
/* load the 2010 genre page script from here too (guards against loading twice) */
;(function(){ try { if ((/^\/(category|genre|tags\/[a-z]+)\//.test(location.pathname) || /^\/adultonly\/?$/.test(location.pathname)) && !window.__st10g) { var s = document.createElement('script'); s.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/storegenre2010.js'; (document.head || document.documentElement).appendChild(s); } } catch (e) {} })();

;(function(){ try { if (/(^|\.)steamcommunity\.com$/.test(location.hostname) && !window.__hub12) { var s = document.createElement('script'); s.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/communityhub2011.js'; (document.head || document.documentElement).appendChild(s); } } catch (e) {} })();

;(function(){ try { if (/(^|\.)steamcommunity\.com$/.test(location.hostname) && /^\/(id|profiles)\/[^\/]+\/achievements\/\d+\/?$/.test(location.pathname) && !window.__ach12) { var s = document.createElement('script'); s.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/communityachieve2012.js'; (document.head || document.documentElement).appendChild(s); } } catch (e) {} })();





;(function(){ try { if (/(^|\.)store\.steampowered\.com$/.test(location.hostname) && /^\/(news|oldnews|newshub)\/?$|^\/news\/app\/\d+(\/view\/\d+)?\/?$/.test(location.pathname) && !window.__st11n) { var s = document.createElement('script'); s.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/storenews2011.js'; (document.head || document.documentElement).appendChild(s); } } catch (e) {} })();
// library-style pane border: top-level store/community pages only; st11ns marks a page with no vertical scrollbar
;(function () { try { if (window.top !== window || !/(^|\.)(store\.steampowered|steamcommunity)\.com$/.test(location.hostname) || window.__st11fr) return; window.__st11fr = 1; var d = document.documentElement; d.classList.add('st11fr'); function chk() { d.classList.toggle('st11ns', window.innerWidth <= d.clientWidth); } chk(); window.addEventListener('resize', chk); if (window.ResizeObserver) new ResizeObserver(chk).observe(d); setInterval(chk, 1500); } catch (e) {} })();
/* Steam & Game Stats page of the 2014 store (opened from the Store menu) */
;(function(){ try { if (/(^|\.)store\.steampowered\.com$/.test(location.hostname) && /^\/charts\/?$/.test(location.pathname) && /[?&]st11stats=1/.test(location.search) && !window.__st11stats) { var s = document.createElement('script'); s.src = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/storestats2011.js'; (document.head || document.documentElement).appendChild(s); } } catch (e) {} })();
