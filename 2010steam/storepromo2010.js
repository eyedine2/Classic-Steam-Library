/* Mid-2010 style publisher-sale promos: full-bleed takeover art is replaced by a 940px banner inside the page column. */
(function () {
  if (window.__ps10 || !/store\.steampowered\.com$/.test(location.hostname)) return; window.__ps10 = 1;
  var CSS = '.home_page_body_ctn.has_takeover .store_bg_overlay,.home_page_body_ctn.has_takeover .gradient_width{display:none!important}.menu_takeover_background,[data-ps10strip]{display:none!important}' +
    '.home_page_body_ctn.has_takeover{padding-top:0!important}' +
    '.home_page_takeover_sizer:not([data-ps10]):has(> img[src*="blank.gif"]){display:none!important}' +
    'a.home_page_takeover_sizer[data-ps10]{display:block;width:940px!important;max-width:940px!important;height:256px!important;max-height:256px!important;margin:10px auto 10px!important;box-sizing:border-box;background-size:1054px 256px;background-position:-57px 0;background-repeat:no-repeat;border:1px solid #000;box-shadow:0 0 8px #000}' +
    '.home_page_takeover_link{height:auto!important;min-height:0!important}' +
    'a.home_page_takeover_sizer[data-ps10] img{display:none}' +
    '.react_landing_background{width:940px!important;margin:10px auto 0!important;overflow:hidden;border:1px solid #000;box-shadow:0 0 8px #000}' +
    'body.ps10sale{background:linear-gradient(#3b3a38 0,#393836 70px,#31302e 110px,#1e1e1e 190px,#080808 290px,#000 390px) no-repeat #000!important}';
  var R2='.react_landing_background ', CSS2= R2+'*{border-radius:0!important}'+ R2+'.SaleSectionCtn:has(.ps10rows),'+R2+'.SaleSectionForCustomCSS:has(.ps10rows){background:#000!important}'+ R2+'div:has(> .SaleSectionTabContainer){margin-left:0!important;margin-right:0!important;width:100%!important;box-sizing:border-box}'+ R2+'div:has(> .SaleSectionTabContainer){background:linear-gradient(#6b6764,#5a5654 50%,#4f4b49)!important;border-top:1px solid #000;border-bottom:1px solid #000;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}'+ R2+'.SaleSectionTabContainer [id^=Tab_]{font:bold 11px Arial,Helvetica,sans-serif!important;text-transform:uppercase;letter-spacing:0;color:#d9d6d3!important;border-right:1px solid #3a3836;text-shadow:0 1px 0 #000}'+ R2+'.SaleSectionTabContainer [id^=Tab_]>div{font:bold 11px Arial,Helvetica,sans-serif!important;color:inherit!important}'+ R2+'.SaleSectionTabContainer [id^=Tab_]:hover{color:#fff!important;background:rgba(255,255,255,.08)}'+ R2+'.SaleSectionTabContainer [id^=Tab_]:first-child{color:#fff!important;background:linear-gradient(#3d3a38,#2b2928)}'+ R2+'.SaleSectionTabContainer [id^=Tab_][class*=Active],'+R2+'.SaleSectionTabContainer .Active{color:#fff!important}'+ R2+'.SaleSectionHeader{display:block!important;font:bold 12px Arial,Helvetica,sans-serif!important;text-transform:uppercase;color:#fff!important;background:linear-gradient(#5e5a58,#4a4644);border:1px solid #000;border-bottom-color:#2a2827;padding:5px 10px!important;text-shadow:0 1px 0 #000;margin:0 0 8px}'+ R2+'[data-key="hover div"]>a{box-shadow:0 0 0 1px #000,2px 2px 5px rgba(0,0,0,.45)}'+ R2+'.CapsuleBottomBar{background:#000!important}'+ R2+'.StoreSaleDiscountBox{background:#4c6b22!important;color:#beee11!important}'+ R2+'.FollowButton{background:linear-gradient(#799905,#536904)!important;color:#d2efa9!important;border-radius:2px!important;font:bold 12px Arial!important}'+ R2+'.SocialShareButton{background:linear-gradient(#6b6764,#4f4b49)!important;border:1px solid #000;color:#e5e3e2!important;border-radius:2px!important}'+ R2+'.SaleSectionLabelCtn>div:first-child{flex:1 1 auto!important}'+R2+'div:has(>div>.DialogCheckbox_Container){background:linear-gradient(#5e5a58,#4a4644)!important;border-top:1px solid #000;border-bottom:1px solid #000}'+R2+'div:has(>div>.DialogCheckbox_Container) *{color:#d9d6d3!important}'+R2+'.PresenterDisclaimer{border:1px solid #000;font-size:11px}';
  /* ---- 2010 sale-page rows: the React sale page's capsule grids are mirrored as the 2010 /sale/ list (292x136 art, name, platforms, release, description, price block, button) ---- */
  var RB = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/', RMON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], RDET = {}, RTOK, RCC;
  var RCSS = '.ps10rows{margin:0;padding:20px 0;background:#000;font-family:Arial,Helvetica,sans-serif}' +
    '.ps10row .nm{text-transform:none}' +
    '.ps10row{position:relative;margin:0 0 29px;border:1px solid #4d4b49;background:#1f1f1f;color:#b0aeac}' +
    '.ps10row:last-child{margin-bottom:0}' +
    '.ps10row>.in{position:relative;height:136px;padding:15px;border-bottom:1px solid #000;background:#1f1f1f}' +
    '.ps10row.odd>.in{background:#1a1a1a}' +
    '.ps10row img.art{position:absolute;left:15px;top:15px;width:292px;height:136px;display:block}' +
    '.ps10row .tx{padding-left:309px;padding-right:256px;overflow:hidden;height:136px}' +
    '.ps10row .nm{display:block;font-size:14px;line-height:17px;color:#fff;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ps10row .rl{margin:3px 0 0;font-size:12px;line-height:22px;color:#626366;white-space:nowrap}' +
    '.ps10row .rl img{width:22px;height:22px;vertical-align:middle;margin:0 3px 0 0}' +
    '.ps10row .rl span{margin-left:5px;vertical-align:middle}' +
    '.ps10row .ds{margin:3px 0 0;font-size:12px;line-height:14px;color:#b0aeac;max-height:84px;overflow:hidden}' +
    '.ps10row .act{position:absolute;right:15px;bottom:15px;height:34px;background:#3c3d3e;padding:3px 3px 3px 0}' +
    '.ps10row .act>*{float:left;margin-left:3px}' +
    '.ps10row .dc{position:relative;height:34px}' +
    '.ps10row .dc .pc{position:absolute;left:0;width:69px;height:34px;line-height:34px;font-size:25px;text-align:center;background:#4c6b22;color:#beee11}' +
    '.ps10row .dc .pr{margin-left:69px;height:34px;background:#000;padding:0 6px 0 7px;min-width:20px}' +
    '.ps10row .dc .og{display:block;font:11px/13px Tahoma,Arial,sans-serif;color:#626366;text-decoration:line-through;padding-top:2px}' +
    '.ps10row .dc .fn{display:block;font:14px/16px Tahoma,Arial,sans-serif;color:#d6d7d8;white-space:nowrap}' +
    '.ps10row .dc.nodisc .pr{margin-left:0;padding:0 12px;font:13px/34px Tahoma,Arial,sans-serif;color:#d6d7d8;background:#000;white-space:nowrap}' +
    '.ps10row .bt{position:relative;height:34px}' +
    '.ps10row .bt:before,.ps10row .bt:after{content:"";position:absolute;top:0;width:2px;height:34px;background:url(' + RB + 'btn_addtocart_corners.gif) no-repeat}' +
    '.ps10row .bt:before{left:0;background-position:left}.ps10row .bt:after{right:0;background-position:right}' +
    '.ps10row .bt a{display:inline-block;height:34px;padding:0 11px;font:11px/34px Arial,Helvetica,sans-serif;color:#fff;text-align:center;text-transform:uppercase;text-decoration:none;background:#6b9831 url(' + RB + 'btn_addtocart_repeat.gif) repeat-x}' +
    '.ps10row .bt.info:before,.ps10row .bt.info:after{background-image:url(' + RB + 'btn_packageinfo_corners.gif)}' +
    '.ps10row .bt.info a{background:#416182 url(' + RB + 'btn_packageinfo_repeat.gif) repeat-x}' +
    '.ps10row .bt a:hover{color:#fff;text-decoration:none}' +
    '[data-ps10src]{display:none!important}';
  function rinfo() {
    if (RTOK !== undefined) return;
    try { var ac = document.getElementById('application_config'); RTOK = JSON.parse(ac.getAttribute('data-store_user_config')).webapi_token || ''; RCC = (JSON.parse(ac.getAttribute('data-userinfo') || '{}')).country_code || 'US'; } catch (e) { RTOK = ''; RCC = 'US'; }
  }
  function rfetch(list) {
    rinfo(); var todo = list.filter(function (x) { return !RDET[x.key]; }); if (!todo.length) return Promise.resolve();
    var ch = []; for (var i = 0; i < todo.length; i += 50) ch.push(todo.slice(i, i + 50));
    return Promise.all(ch.map(function (c) {
      var inp = { ids: c.map(function (x) { var o = {}; o[x.kind + 'id'] = +x.id; return o; }), context: { language: 'english', country_code: RCC }, data_request: { include_release: true, include_assets: true, include_basic_info: true, include_platforms: true } };
      return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?' + (RTOK ? 'access_token=' + RTOK + '&' : '') + 'input_json=' + encodeURIComponent(JSON.stringify(inp))).then(function (r) { return r.json(); }).then(function (j) {
        (j.response.store_items || []).forEach(function (it) { if (it.item_type === 0) RDET['app' + (it.appid || it.id)] = it; else if (it.item_type === 1) RDET['package' + it.id] = it; else if (it.item_type === 2) RDET['bundle' + it.id] = it; });
      }).catch(function () { });
    }));
  }
  function rcaps(root) {
    var seen = {}, out = [];
    [].forEach.call(root.querySelectorAll('.CapsuleBottomBar'), function (b) {
      var a = b.closest('a[href]'); if (!a) return; var m = /\/(app|sub|bundle)\/(\d+)/.exec(a.getAttribute('href')); if (!m) return;
      var kind = m[1] === 'sub' ? 'package' : m[1], key = kind + m[2]; if (seen[key]) return; seen[key] = 1;
      var w = b.querySelector('.StoreSalePriceWidgetContainer'), pct = '', og = '', fn = '';
      if (w) { var d = w.querySelector('.StoreSaleDiscountBox'); pct = d ? d.textContent.trim() : ''; var lv = [].filter.call(w.querySelectorAll('div'), function (x) { return !x.children.length && x !== d && x.textContent.trim(); }).map(function (x) { return x.textContent.trim(); }); fn = lv.length ? lv[lv.length - 1] : ''; og = pct && lv.length > 1 ? lv[lv.length - 2] : ''; }
      var img = a.querySelector('img');
      out.push({ key: key, kind: kind, id: m[2], href: a.href, pct: pct, og: og, fn: fn, alt: img ? img.getAttribute('alt') || '' : '' });
    });
    return out;
  }
  function resc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rrender(host, list) {
    var h = list.map(function (c, i) {
      var it = RDET[c.key] || {}, a = it.assets || {}, f = a.asset_url_format || '', hd = a.header && f ? 'https://shared.akamai.steamstatic.com/store_item_assets/' + f.replace('${FILENAME}', a.header) : '';
      var pl = it.platforms || {}, ts = (it.release || {}).steam_release_date || 0, d = ts ? new Date(ts * 1000) : null;
      var rel = d ? RMON[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear() : '';
      var ic = (pl.windows !== false ? '<img src="' + RB + 'platform_win_22.png">' : '') + (pl.mac ? '<img src="' + RB + 'platform_mac_22.png">' : '') + (pl.steamos_linux ? '<img src="' + RB + 'platform_linux_22.png">' : '');
      var price = c.pct ? '<div class="dc"><div class="pc">' + resc(c.pct) + '</div><div class="pr"><span class="og">' + resc(c.og) + '</span><span class="fn">' + resc(c.fn) + '</span></div></div>' : (c.fn ? '<div class="dc nodisc"><div class="pr">' + resc(c.fn) + '</div></div>' : '');
      return '<div class="ps10row ' + (i % 2 ? 'odd' : 'even') + '"><div class="in">' + (hd ? '<a href="' + resc(c.href) + '"><img class="art" src="' + resc(hd) + '"></a>' : '') +
        '<div class="tx"><a class="nm" href="' + resc(c.href) + '">' + resc(it.name || c.alt || 'Steam item') + '</a><p class="rl">' + ic + (rel ? '<span>Released: ' + rel + '</span>' : '') + '</p><p class="ds">' + resc((it.basic_info || {}).short_description || '') + '</p></div>' +
        '<div class="act">' + price + '<div class="bt info"><a href="' + resc(c.href) + '">View details</a></div></div></div></div>';
    }).join('');
    if (host.__h !== h) { host.__h = h; host.innerHTML = h; }
  }
  function rows() {
    if (!document.getElementById('ps10rcss')) { var s = document.createElement('style'); s.id = 'ps10rcss'; s.textContent = RCSS; document.head.appendChild(s); }
    [].forEach.call(document.querySelectorAll('.react_landing_background .SaleSectionCtn'), function (sec) {
      var all = [].filter.call(sec.querySelectorAll('.SaleSectionContainer,.SaleSectionCarousel'), function (e) { return !e.closest('.ps10rows') && e.querySelector('.CapsuleBottomBar'); });
      var srcs = all.filter(function (e) { return !all.some(function (o) { return o !== e && o.contains(e); }); });
      if (!srcs.length) return;
      srcs.forEach(function (e) { e.setAttribute('data-ps10src', '1'); });
      var host = sec.querySelector('.ps10rows'); if (!host) { host = document.createElement('div'); host.className = 'ps10rows'; srcs[0].parentNode.insertBefore(host, srcs[0]); }
      var list = [], seen = {}; srcs.forEach(function (e) { rcaps(e).forEach(function (c) { if (!seen[c.key]) { seen[c.key] = 1; list.push(c); } }); });
      var sig = list.map(function (c) { return c.key + c.fn; }).join(); if (host.__sig === sig) return; host.__sig = sig;
      rrender(host, list); rfetch(list).then(function () { rrender(host, list); });
    });
  }
var T4 = 'body .react_landing_background ', CSS4 = '#takeover_videos{display:none!important}' + T4 + 'div:has(> .SaleSectionTabContainer){height:30px!important;margin:0 0 1px!important;padding:0!important;background:url(' + RB + 'maincol_bg_gray.png) 0 5px/100% 25px no-repeat #0d0d0d!important;border:0!important;box-shadow:none!important;overflow:hidden!important;position:relative}' + T4 + '.SaleSectionTabContainer{height:30px!important;margin:0!important;padding:0!important;width:100%!important;background:none!important;min-height:0!important}' + T4 + '.SaleSectionTabContainer>div{display:block!important;height:30px!important;margin:0!important;padding:0!important;width:100%!important;background:none!important;white-space:nowrap}' + T4 + '.SaleSectionTabContainer [id^=Tab_]{float:left!important;display:block!important;position:relative;font:10px/25px Arial,Helvetica,sans-serif!important;text-transform:uppercase!important;color:#cdcac1!important;padding:0 12px!important;margin:5px 0 0!important;border:0!important;border-right:1px solid #000!important;height:25px!important;min-width:0!important;width:auto!important;background:none!important;text-shadow:none!important;box-shadow:none!important;cursor:pointer;outline:0!important}' + T4 + '.SaleSectionTabContainer [id^=Tab_]>div{font:10px/25px Arial,Helvetica,sans-serif!important;color:inherit!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;text-transform:uppercase!important}' + T4 + '.SaleSectionTabContainer [id^=Tab_]::before,' + T4 + '.SaleSectionTabContainer [id^=Tab_]::after,' + T4 + '.SaleSectionTabContainer [id^=Tab_] *::before,' + T4 + '.SaleSectionTabContainer [id^=Tab_] *::after{display:none!important;content:none!important}' + T4 + '.SaleSectionTabContainer [id^=Tab_]:hover{color:#fff!important;background:none!important}' + T4 + '.SaleSectionTabContainer [id^=Tab_][data-ps10on]{background:#4d4b49!important;color:#fff!important;cursor:default;margin-top:2px!important;padding-top:3px!important;height:28px!important}' + T4 + '.SaleSectionTabContainer [id^=Tab_][data-ps10on]>div{line-height:25px!important}';
  var CSS3 = 'html:has(#error_box) body{background:#000 linear-gradient(#3b3a38 0,#393836 70px,#31302e 110px,#1e1e1e 190px,#080808 290px,#000 390px) no-repeat!important;font-family:Arial,Helvetica,sans-serif!important}'+ 'body:has(#error_box) .page_header_ctn,body:has(#error_box) .page_content_ctn{background:none!important;min-height:0!important;height:auto!important;padding:0!important;margin:0!important;border:0!important;box-shadow:none!important}'+ 'body:has(#error_box) .page_header_ctn:before,body:has(#error_box) .page_header_ctn:after{display:none!important}'+ 'body:has(#error_box) .page_content{width:940px!important;max-width:940px!important;margin:0 auto!important;padding:0!important;box-sizing:content-box}'+ 'body:has(#error_box) .page_header_ctn .page_content{padding-top:16px!important}'+ 'body:has(#error_box) .breadcrumbs{font:11px Arial,Helvetica,sans-serif!important;color:#626366!important;margin:0 0 6px!important;padding:0!important;height:auto!important;line-height:14px!important}'+ 'body:has(#error_box) .breadcrumbs a,body:has(#error_box) .breadcrumbs span{color:#8f98a0!important;font-size:11px!important}'+ 'body:has(#error_box) h2.pageheader{font:normal 24px Arial,Helvetica,sans-serif!important;color:#fff!important;margin:0 0 16px!important;padding:0!important;text-shadow:none!important;text-transform:none!important}'+ 'body:has(#error_box) #error_box{background:#262626!important;border:1px solid #4d4b49!important;padding:20px 25px!important;margin:0 0 30px!important;color:#b0aeac!important;font:12px/16px Arial,Helvetica,sans-serif!important;border-radius:0!important;width:auto!important;height:auto!important;box-sizing:border-box}'+ 'body:has(#error_box) #error_box *{font-family:Arial,Helvetica,sans-serif!important;font-size:12px!important}'+ 'body:has(#error_box) #error_box a{color:#fff!important;text-decoration:none}body:has(#error_box) #error_box a:hover{text-decoration:underline}';
  function go() {
    if (!document.getElementById('ps10css')) { var s = document.createElement('style'); s.id = 'ps10css'; s.textContent = CSS + CSS2 + CSS4 + CSS3; (document.head || document.documentElement).appendChild(s); }
    var bg = document.querySelector('.menu_takeover_background img'), a = document.querySelector('a.home_page_takeover_sizer:not([data-ps10])');
    if (bg && bg.src && a) { a.style.backgroundImage = 'url("' + bg.src + '")'; a.setAttribute('data-ps10', '1'); }
    /* animated takeover: the page's own background video is mirrored inside the banner tile with the same crop as the still art */
    var tile = document.querySelector('a.home_page_takeover_sizer[data-ps10]'), pv = document.getElementById('home_video_desktop');
    if (tile && pv && !tile.querySelector('video.ps10vid')) {
      var src = pv.querySelector('source'), vs = src && src.src;
      if (vs) {
        if (!document.getElementById('ps10vcss')) { var vc = document.createElement('style'); vc.id = 'ps10vcss'; vc.textContent = 'a.home_page_takeover_sizer[data-ps10]{position:relative;overflow:hidden}video.ps10vid{position:absolute;left:-57px;top:0;width:1054px;height:256px;max-height:none!important;object-fit:fill;pointer-events:none;display:block}'; document.head.appendChild(vc); }
        var v = document.createElement('video'); v.className = 'ps10vid'; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute('muted', ''); v.src = vs;
        tile.insertBefore(v, tile.firstChild);
        var p = v.play(); if (p && p.catch) p.catch(function () { }); try { pv.pause(); } catch (e) { }
      }
    }
    [].forEach.call(document.querySelectorAll('.SaleSectionTabContainer'), function (c) { var tabs = [].slice.call(c.querySelectorAll('[id^=Tab_]')); if (tabs.length < 3) return; var cnt = {}; tabs.forEach(function (t) { String(t.className).split(/s+/).forEach(function (k) { if (k) cnt[k] = (cnt[k] || 0) + 1; }); }); var on = tabs.filter(function (t) { return String(t.className).split(/s+/).some(function (k) { return k && cnt[k] === 1; }); }); tabs.forEach(function (t) { var want = on.length === 1 && on[0] === t; if (want !== t.hasAttribute('data-ps10on')) { if (want) t.setAttribute('data-ps10on', '1'); else t.removeAttribute('data-ps10on'); } }); });
    if (document.querySelector('.react_landing_background') && document.body) {
      try { rows(); } catch (e) { }
      document.body.classList.add('ps10sale');
      [].forEach.call(document.querySelectorAll('.react_landing_background div'), function (d) { if (!d.hasAttribute('data-ps10strip') && d.children.length == 1 && d.firstElementChild.tagName == 'IMG' && d.getBoundingClientRect().height <= 60 && d.getBoundingClientRect().top <= 1) d.setAttribute('data-ps10strip', '1'); });
    }
  }
  go(); new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
})();
