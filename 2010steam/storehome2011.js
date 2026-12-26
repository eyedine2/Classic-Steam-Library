/* Steam store home, rebuilt after the 2011 layout: grey sub-menu, featured capsule + tabbed game grid on the left, dark panels on the right.
   Data comes from the store's own JSON (/api/featured, /api/featuredcategories). The modern home sections stay below it. */
(function () {
  if (window.__st11) return; window.__st11 = 1;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname) || location.pathname !== '/') return;
  var CSS = String.raw`
#home_maincap_v7{display:none!important}
#st11{width:940px;margin:0 auto 24px;color:#ccc;font:12px Arial,Helvetica,sans-serif;position:relative;z-index:1}
#st11 a{color:#fff;text-decoration:none}#st11 a:hover{text-decoration:underline}
#st11 .nav{display:flex;align-items:stretch;height:38px;background:#4a4a4a;margin-bottom:16px}
#st11 .nav a{display:flex;align-items:center;padding:0 16px;font-weight:bold;font-size:11px;text-transform:uppercase;border-right:1px solid #333;border-left:1px solid #5c5c5c}
#st11 .nav a:hover{background:#5a5a5a;text-decoration:none}
#st11 .nav form{margin-left:auto;display:flex;align-items:center;padding:0 8px}
#st11 .nav input{width:200px;background:#5e5e5e;border:1px solid #444;color:#fff;font:italic 12px Arial;padding:3px 6px}
#st11 .cols{display:flex;gap:16px;align-items:flex-start}
#st11 .left{width:616px;flex:0 0 616px}#st11 .right{width:308px;flex:0 0 308px;margin-left:-2px}
#st11 .cap{position:relative;width:616px;height:353px;background:#000;overflow:hidden;display:block}
#st11 .cap img{width:616px;height:353px;object-fit:cover;display:block}
#st11 .cap .ov{position:absolute;left:0;right:0;bottom:0;padding:14px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));color:#fff}
#st11 .cap .ov b{display:block;font:30px Arial;margin-bottom:2px}#st11 .cap .ov span{font-size:13px}
#st11 .cap .pr{position:absolute;right:10px;bottom:84px;background:rgba(0,0,0,.75);color:#fff;padding:2px 6px;font-size:12px}
#st11 .dots{margin:10px 0;height:13px;background:#323232;display:flex;justify-content:center;align-items:center;gap:6px}
#st11 .dots i{width:30px;height:5px;background:#777;cursor:pointer}#st11 .dots i.on{background:#fff}
#st11 .tabbar{height:30px;margin-bottom:1px;background:url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/maincol_bg_gray.png) no-repeat bottom;position:relative;overflow:hidden}
#st11 .tabbar div{float:left;font-size:10px;text-transform:uppercase;color:#cdcac1;padding:0 12px;margin-top:5px;border-right:1px solid #000;height:25px;line-height:25px;cursor:pointer}
#st11 .tabbar div.on{background:#4d4b49;color:#fff;cursor:default;margin-top:2px;padding-top:3px}
#st11 .tabbar img{vertical-align:text-bottom;margin-right:6px}
#st11 .tabarea{margin-bottom:28px}
#st11 .bc{border:1px solid #4d4b49;background:#262626;color:#b0aeac;font-size:12px}
#st11 .pager{width:614px;height:272px;overflow:hidden;position:relative}
#st11 .pager .scroll{position:relative;display:flex;flex-wrap:wrap;width:614px}
#st11 .grid a{display:block;float:left;width:184px;height:106px;padding:16px 9px 12px;border:1px solid #262626;overflow:hidden;white-space:nowrap;box-sizing:content-box}
#st11 .grid a:hover{border-color:#8bb9e0;text-decoration:none}
#st11 .grid .pager img{width:184px;height:69px;display:block;object-fit:cover}#st11 .bf img{width:10px;height:10px}
#st11 .grid .n{font-size:14px;color:#fff;font-weight:normal;margin:0 0 2px;overflow:hidden;text-overflow:ellipsis;display:block}
#st11 .grid .p{font:11px Tahoma,Arial;color:#b0aeac;display:block}
#st11 .bf{position:relative;height:26px;line-height:26px;margin-top:1px;background:#262626;color:#626366;font-size:10px;text-align:center}
#st11 .bf .pl,#st11 .bf .nx{position:absolute;top:0;height:26px;padding:0 16px;cursor:pointer;text-transform:uppercase;color:#b0aeac}
#st11 .bf .pl{left:0;border-right:1px solid #000}#st11 .bf .nx{right:0;border-left:1px solid #000}
#st11 .bf img{border:none;vertical-align:middle}
#st11 .tp{position:relative;overflow:hidden;background:#1a1a1a;border:1px solid #4d4b49}
#st11 .tr{position:relative;width:614px;height:77px;border-bottom:1px solid #000}
#st11 .tr.even{background:#1f1f1f}#st11 .tr.odd{background:#1a1a1a}
#st11 .tr:hover{outline:1px solid #8bb9e0;outline-offset:-1px}
#st11 .tr>a.ov{position:absolute;left:0;top:0;right:0;bottom:0;z-index:2}
#st11 .tr img{object-fit:cover;position:absolute;top:16px;left:16px;width:120px;height:45px}
#st11 .tr .n{position:absolute;top:18px;left:152px;width:400px;font-size:14px;color:#fff;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#st11 .tr .p{position:absolute;top:32px;right:16px;font:11px Tahoma,Arial;color:#b0aeac}
#st11 .tr .tag{position:absolute;top:30px;right:16px;margin:0;float:none;white-space:nowrap}
#st11 .tr .tag+.p{display:none}
#st11 .tr .sub{position:absolute;top:40px;left:152px;width:330px;font-size:12px;color:#626366;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#st11 .sld{height:13px;position:relative;background:#323232;margin:3px 0 0;cursor:pointer}
#st11 .sld i{position:absolute;top:0;height:13px;width:60px;left:0;background:url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/control_slider.png) no-repeat left}
#st11 .sld:hover i{background-position:right}
#st11 .tp.sp1{border-bottom:1px solid #4d4b49}
#st11 .box{background:#262626;margin-bottom:16px;border:1px solid #333}
#st11 .box h4{margin:0;padding:0 16px;height:25px;line-height:25px;background:#292f35 url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/rightcol_bg_blue.png) no-repeat;color:#d6d7d8;font:bold 12px/25px Arial;border-bottom:1px solid #000}
#st11 .box .in{padding:10px 14px}
#st11 .box .in a{display:flex;justify-content:space-between;padding:4px 0;color:#ccc}
#st11 .under{display:flex;gap:30px;padding:14px;background:#1b1b1b;border:1px solid #333;margin-bottom:16px}
#st11 .under a{font-size:32px;color:#ddd}#st11 .under small{display:block;font-size:10px;color:#666}
#st11 .sp a{display:block;padding:0 0 8px;border-bottom:1px solid #333;overflow:hidden}#st11 .sp a .n{padding:0 10px}#st11 .sp a .tag{margin-right:10px}
#st11 .sp img{width:100%;height:auto;aspect-ratio:306/115;object-fit:cover;display:block}
#st11 .tag{float:right;margin-top:4px;font:11px Tahoma,Arial}#st11 .tag b{background:#4c6b22;color:#fff;padding:2px 4px}#st11 .tag s{background:#000;color:#626366;padding:2px 4px}#st11 .tag u{background:#000;color:#d6d7d8;padding:2px 4px;text-decoration:none}
`;
  // the feeds follow the account's store country (as the rest of the page does) instead of whatever the session happens to guess
  function ACC() { try { var c = JSON.parse(document.getElementById('application_config').getAttribute('data-userinfo') || '{}').country_code; return c ? '&cc=' + encodeURIComponent(c) : ''; } catch (e) { return ''; } }
  // prices are written the way Steam writes them for the currency the store sends (CDN$ 12.99, A$ 12.99, $12.99, €12.99), not in the browser's own style
  var DOLLARS = { CAD: 'CDN$ ', AUD: 'A$ ', NZD: 'NZ$ ', MXN: 'Mex$ ', HKD: 'HK$ ', TWD: 'NT$ ', SGD: 'S$ ' };
  function fmt(c, cur) {
    cur = cur || 'USD'; var n = c / 100;
    try { var s = new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol' }).format(n); return DOLLARS[cur] ? DOLLARS[cur] + s.replace(/^[^0-9-]*/, '') : s; } catch (e) { return n.toFixed(2); }
  }
  function price(i) { if (i.final_price == null || (i.final_price === 0 && !i.discounted)) return i.final_price === 0 ? 'Free to Play' : ''; return fmt(i.final_price, i.currency); }
  function tag(i) { return i.discounted ? '<span class="tag"><b>-' + i.discount_percent + '%</b><s>' + fmt(i.original_price, i.currency) + '</s><u>' + fmt(i.final_price, i.currency) + '</u></span>' : ''; }
  function link(i) { return '/app/' + i.id + '/'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cap(i) { return i.small_capsule_image || i.header_image; }
  function grid(l) { return '<div class="pager"><div class="scroll">' + l.map(function (i) { return '<a href="' + link(i) + '"><img data-w="184" src="' + cap(i) + '"><span class="n">' + esc(i.name) + '</span><span class="p">' + price(i) + '</span></a>'; }).join('') + '</div></div><div class="bf"><div class="nx">Next 6 <img src="https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/ico_navArrow_right.gif"></div><div class="pl" style="display:none"><img src="https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/ico_navArrow_left.gif"> Prev 6</div><div class="cnt"></div></div>'; }
  function rows(l, per) { l = l.slice(0, per || 10); return '<div class="tp">' + l.map(function (i, k) { return '<div class="tr ' + (k % 2 ? 'odd' : 'even') + '"><a class="ov" href="' + (i.href || link(i)) + '"></a><img data-w="120" src="' + (i.img || cap(i) || '') + '"><span class="n">' + esc(i.name) + '</span>' + (i.sub ? '<span class="sub">' + esc(i.sub) + '</span>' : '') + (i.tagHtml || tag(i)) + '<span class="p">' + (i.priceTxt != null ? esc(i.priceTxt) : price(i)) + '</span></div>'; }).join('') + '</div>'; }
  function wire(body, n) {
    var sc = body.querySelector('.scroll'); if (!sc) return; var pg = 0, nx = body.querySelector('.nx'), pl = body.querySelector('.pl'), cn = body.querySelector('.cnt'), pages = Math.max(1, Math.ceil(n / 6));
    function go(d) { pg = Math.max(0, Math.min(pages - 1, pg + d)); [].forEach.call(sc.children, function (a, k) { a.style.display = (k >= pg * 6 && k < pg * 6 + 6) ? '' : 'none'; }); pl.style.display = pg > 0 ? '' : 'none'; nx.style.display = pg < pages - 1 ? '' : 'none'; cn.textContent = (pg * 6 + 1) + ' - ' + Math.min(n, pg * 6 + 6) + ' of ' + n; }
    nx.onclick = function () { go(1); }; pl.onclick = function () { go(-1); }; go(0);
  }
  function tabs(el, defs) {
    var bar = document.createElement('div'), body = document.createElement('div'); bar.className = 'tabbar'; el.className = 'tabarea'; el.appendChild(bar); el.appendChild(body);
    defs.forEach(function (d, k) { var t = document.createElement('div'); t.innerHTML = d[0]; t.onclick = function () { [].forEach.call(bar.children, function (c, j) { c.className = j === k ? 'on' : ''; }); body.className = d[2] === 'grid' ? 'grid bc' : ''; body.innerHTML = d[1]; if (d[3]) wire(body, d[3]); }; bar.appendChild(t); });
    bar.firstChild.click();
  }  var SIZES = ['184x69', '231x87', '467x181'];
  function cands(url, w) {
    var m = /^(.*\/)([^\/?]+?)(\?.*)?$/.exec(url); if (!m) return [url];
    var dir = m[1], f = m[2], q = m[3] || '', alt = (/_alt_assets_\d+/.exec(f) || [''])[0], out = [];
    SIZES.forEach(function (s) { out.push(dir + 'capsule_' + s + alt + '.jpg'); });
    out.push(url); return out;
  }
  var DETC = {};
  function det1(id) { return DETC[id] || (DETC[id] = details([id]).then(function (o) { return o[id] || {}; })); }
  function upgrade(img) {
    if (img.__hi) return; img.__hi = 1;
    var w = (+img.getAttribute('data-w') || 0) * (window.devicePixelRatio || 1); if (!w) return;
    var orig = img.src, ow = img.naturalWidth || 0; if (ow >= w - 1) return;
    var a = img.closest('a') || (img.parentElement && img.parentElement.querySelector('a[href*="/app/"]')), m = a && /\/app\/(\d+)/.exec(a.getAttribute('href') || ''); if (!m) return;
    var fl = ['capsule_184x69.jpg', 'capsule_231x87.jpg', 'capsule_467x181.jpg', 'header.jpg', 'capsule_616x353.jpg'], d = 'https://cdn.cloudflare.steamstatic.com/steam/apps/' + m[1] + '/', sm = /^(.*\/)([^\/?]+)(\?.*)?$/.exec(orig), alt = sm && (/_alt_assets_\d+/.exec(sm[2]) || [''])[0];
    var own = sm ? fl.map(function (f) { return sm[1] + (alt && f.indexOf('capsule') === 0 ? f.replace('.jpg', alt + '.jpg') : f); }) : [];
    var cs = own.concat(fl.map(function (f) { return d + f; })), k = 0, best = ow, bu = '';
    cs = cs.filter(function (u, i) { return cs.indexOf(u) === i; });
    img.style.opacity = '0'; img.style.transition = 'opacity .15s'; img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
    function done() { var u = bu || orig; var t = new Image(); t.onload = t.onerror = function () { img.src = u; img.style.opacity = '1'; }; t.src = u; }
    function api() { det1(+m[1]).then(function (x) { var as = x.assets || {}, fm = as.asset_url_format, fs = [as.main_capsule, as.header, as.library_capsule].filter(Boolean), j = 0; if (!fm) return done(); (function nx() { if (j >= fs.length) return done(); var u = 'https://shared.fastly.steamstatic.com/store_item_assets/' + fm.replace('${FILENAME}', fs[j++]), t = new Image(); t.onload = function () { if (t.naturalWidth > best) { best = t.naturalWidth; bu = u; } if (best >= w - 1) return done(); nx(); }; t.onerror = nx; t.src = u; })(); }, done); }
    var res = new Array(cs.length), fin = 0;
    var late = 0; setTimeout(function () { late = 1; settle(); }, 200);
    function settle() {
      if (fin) return;
      for (var i = 0; i < cs.length; i++) { if (res[i] === undefined) { if (late) continue; return; } if (res[i] >= w - 1 && res[i] > ow) { fin = 1; bu = cs[i]; return done(); } }
      for (var q = 0; q < cs.length; q++) if (res[q] === undefined) return;
      fin = 1; for (var j = 0; j < cs.length; j++) if (res[j] > best) { best = res[j]; bu = cs[j]; }
      if (best >= w - 1) return done(); api();
    }
    cs.forEach(function (u, i) { var t = new Image(); t.onload = function () { res[i] = t.naturalWidth; settle(); }; t.onerror = function () { res[i] = 0; settle(); }; t.src = u; });
  }  function watch(root) {
    var go = function () { [].forEach.call(root.querySelectorAll('img[data-w]'), upgrade); };
    new MutationObserver(go).observe(root, { childList: true, subtree: true }); go();
  }  function pagedBlock(el, title, list) {
    el.className = 'tabarea'; var bar = document.createElement('div'), body = document.createElement('div'); bar.className = 'tabbar'; el.appendChild(bar); el.appendChild(body);
    var t = document.createElement('div'); t.className = 'on'; t.textContent = title; bar.appendChild(t);
    var pages = Math.max(1, Math.ceil(list.length / 10)), pg = 0, sl = null;
    function show() { var d = document.createElement('div'); d.innerHTML = rows(list.slice(pg * 10, pg * 10 + 10)); var tp = d.firstChild; var old = body.querySelector('.tp'); if (old) body.replaceChild(tp, old); else body.insertBefore(tp, body.firstChild); if (sl) sl.firstChild.style.left = Math.round(pg * (sl.clientWidth - sl.firstChild.offsetWidth) / Math.max(1, pages - 1)) + 'px'; }
    show();
    if (pages > 1) {
      sl = document.createElement('div'); sl.className = 'sld'; var h = document.createElement('i'); sl.appendChild(h); body.appendChild(sl); h.style.width = Math.max(60, Math.floor(616 / pages)) + 'px';
      function at(e) { var r = sl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; var n = Math.min(pages - 1, Math.max(0, Math.floor(x * pages))); if (n !== pg) { pg = n; show(); } }
      var drag = false; sl.addEventListener('mousedown', function (e) { drag = true; at(e); e.preventDefault(); }); document.addEventListener('mousemove', function (e) { if (drag) at(e); }); document.addEventListener('mouseup', function () { drag = false; });
      show();
    }
  }
  function extras(box) {
    var tries = 0;
    (function poll() {
      var dt = document.getElementById('discounts_and_events_title'), de = dt && dt.closest('.DiscountsAndEventsReady'), deRoot = de && de.parentElement;
      if (deRoot) deRoot.style.display = 'none';
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, ce = null; while ((n = w.nextNode())) { if (/^\s*Your Personal Calendar\s*$/.test(n.textContent) && !box.contains(n)) { ce = n.parentElement; break; } }
      var cal = ce; for (var k = 0; cal && k < 8; k++) { cal = cal.parentElement; if (cal && cal.querySelectorAll('a[href*="/app/"]').length > 3) break; }
      if (cal && cal !== document.body) cal.style.display = 'none';
      if ((!deRoot || !cal) && tries++ < 60) setTimeout(poll, 500);
    })();
  }  function details(ids) {
    ids = Array.from(new Set(ids)); var tok = '', cc = 'US'; try { tok = JSON.parse(document.getElementById('application_config').getAttribute('data-store_user_config')).webapi_token; cc = JSON.parse(document.getElementById('application_config').getAttribute('data-userinfo') || '{}').country_code || 'US'; } catch (e) { }
    var out = {};
    var ch = []; for (var i = 0; i < ids.length; i += 100) ch.push(ids.slice(i, i + 100));
    return Promise.all(ch.map(function (c) { var inp = { ids: c.map(function (a) { return { appid: a }; }), context: { language: 'english', country_code: cc }, data_request: { include_release: true, include_assets: true, include_reviews: true } }; return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?' + (tok ? 'access_token=' + tok + '&' : '') + 'input_json=' + encodeURIComponent(JSON.stringify(inp))).then(function (r) { return r.json(); }).then(function (j) { (j.response.store_items || []).forEach(function (it) { out[it.appid || it.id] = it; }); }).catch(function () { }); })).then(function () { return out; });
  }  function build(f, g) {
    var host = document.querySelector('.home_page_body_ctn'), first = host && host.querySelector('.main_content_ctn');
    if (!host || !first) return false;
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    var rc = g.__rc || {}, rd = g.__rd || {}, rp = g.__rp || {}, lastRanked = [], hasRc = Object.keys(rc).length > 0; var maxRc = 1, nowS = Date.now() / 1000; Object.keys(rc).forEach(function (k) { if (rc[k] > maxRc) maxRc = rc[k]; }); function score(i) { var n = rc[i.id] || 0, age = Math.max(0, (nowS - (rd[i.id] || 0)) / 86400), rec = rd[i.id] ? Math.exp(-age / 60) : 0, vol = Math.log(1 + n) / Math.log(1 + maxRc), pos = n >= 10 ? (rp[i.id] || 0) / 100 : 0; return 0.5 * rec + 0.3 * vol; } var seen = {}, big = (g.large_capsules || []).concat(g.featured_win || []).filter(function (c) { if (!c.large_capsule_image || seen[c.id || c.large_capsule_image]) return false; seen[c.id || c.large_capsule_image] = 1; return true; }).slice(0, 5);
    var win = g.featured_win || [], mac = g.featured_mac || [], used = {}; function fill(base, flag) { var out = [], u = {}; function add(i) { if (i && i.id && i.name && !u[i.id] && (i.small_capsule_image || i.header_image)) { u[i.id] = 1; out.push(i); } } base.forEach(add); ['top_sellers', 'new_releases', 'specials', 'coming_soon'].forEach(function (k) { ((f[k] && f[k].items) || []).forEach(function (i) { if (i[flag] !== false) add(i); }); }); if (hasRc) out = out.map(function (o, n) { return [o, n, score(o)]; }).sort(function (x, y) { return (y[2] - x[2]) || (x[1] - y[1]); }).map(function (z) { return z[0]; }); out = out.slice(0, 36); lastRanked = out; return out; } win = fill(win, 'windows_available'); var winRanked = lastRanked; mac = fill(mac, 'mac_available'); if (hasRc) { var top5 = winRanked.filter(function (c) { return c.large_capsule_image; }).slice(0, 5); if (top5.length >= 5) big = top5; }
    var box = document.createElement('div'); box.id = 'st11';
    box.innerHTML = '<div class="cols"><div class="left"><a class="cap" id="st11cap"></a><div class="dots" id="st11dots"></div><div id="st11tabs1"></div><div id="st11tabs2"></div></div><div class="right" id="st11right"></div></div>';
    host.insertBefore(box, first); (function(){var st=document.createElement('style');st.textContent='.home_page_body_ctn > .main_content_ctn, .home_page_body_ctn > .home_ctn, .home_page_body_ctn > .static_takeover_ctn{display:none!important}';document.head.appendChild(st);})(); watch(box); extras(box);
    // featured capsule slideshow
    var cur = 0, capEl = box.querySelector('#st11cap'), dots = box.querySelector('#st11dots'), timer;
    function show(k) { cur = k; var i = big[k]; if (!i) return; capEl.href = link(i); capEl.innerHTML = '<img src="' + i.large_capsule_image + '"><div class="pr">' + price(i) + '</div><div class="ov"><b>' + esc(i.name) + '</b><span>' + esc(i.headline || '') + '</span></div>'; [].forEach.call(dots.children, function (d, j) { d.className = j === k ? 'on' : ''; }); }
    big.forEach(function (c, k) { var d = document.createElement('i'); d.onclick = function () { show(k); clearInterval(timer); }; dots.appendChild(d); });
    show(0); timer = setInterval(function () { show((cur + 1) % big.length); }, 6000);
    tabs(box.querySelector('#st11tabs1'), [['<img src="https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/platform_win_16.png" width=16 height=16>Featured PC Games', grid(win), 'grid', win.length], ['<img src="https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/platform_mac_16.png" width=16 height=16>Featured Mac Games', grid(mac), 'grid', mac.length]]);
    function items(k) { return (f[k] && f[k].items) || []; }
    tabs(box.querySelector('#st11tabs2'), [['New releases', rows(items('new_releases')), 'rows'], ['Top Sellers', rows(items('top_sellers')), 'rows'], ['Coming soon', rows(items('coming_soon')), 'rows'], ['Specials', rows(items('specials')), 'rows']]);
    var spAll = items('specials').filter(function (i) { return i.discounted !== false; }), under = function (n) { return fmt(n * 100, (win[0] && win[0].currency) || 'USD').replace(/\.00$/, ''); };
    function wil(p, n) { if (!n) return 0; var z = 1.96, ph = p / 100; return (ph + z * z / (2 * n) - z * Math.sqrt((ph * (1 - ph) + z * z / (4 * n)) / n)) / (1 + z * z / n); }
    function paint(spot) {
      var sp = spot ? [spot].concat(spAll.filter(function (i) { return i !== spot; })).slice(0, 4) : spAll.slice(0, 3), st = spot ? 1 : 0;
    box.querySelector('#st11right').innerHTML =
      (spot ? '<div class="box sp"><h4>Spotlight</h4>' + sp.slice(0, 1).map(function (i) { return '<a href="' + link(i) + '"><img data-w="306" src="' + cap(i) + '">' + tag(i) + '<span class="n" style="display:block;margin-top:4px;font-size:16px">' + esc(i.name) + '</span></a>'; }).join('') + '</div>' : '')
      + '<div class="box"><h4>Your store</h4><div class="in"><a href="/wishlist/">Wishlist <span>&rsaquo;</span></a><a href="/recommended/">Recommended for you <span>&rsaquo;</span></a></div></div>'
      + '<div class="under"><a href="/search/?maxprice=10">' + under(10) + '<small>GAMES UNDER ' + under(10) + '</small></a><a href="/search/?maxprice=5">' + under(5) + '<small>GAMES UNDER ' + under(5) + '</small></a></div>'
      + '<div class="box sp"><h4>Specials</h4>' + sp.slice(st).map(function (i) { return '<a href="' + link(i) + '"><img data-w="306" src="' + cap(i) + '">' + tag(i) + '<span class="n" style="display:block;margin-top:4px">' + esc(i.name) + '</span></a>'; }).join('') + '<div class="in"><a href="/search/?specials=1">See all specials <span>&rsaquo;</span></a></div></div>'
      + '';
    }
    var painted = false; function once(spot) { if (painted && !spot) return; painted = true; paint(spot); }
    var wd = setTimeout(function () { once(null); }, 2500);
    details(spAll.slice(0, 40).map(function (i) { return i.id; })).then(function (d) {
      var cand = []; spAll.slice(0, 40).forEach(function (i) { var r = d[i.id] && d[i.id].reviews && d[i.id].reviews.summary_filtered; if (!r || !(r.review_count > 0) || !(r.percent_positive > 0)) return; cand.push({ i: i, all: wil(r.percent_positive, r.review_count) }); });
      cand.sort(function (a, b) { return b.all - a.all; }); cand = cand.slice(0, 12);
      // last 30 days from the store's review histogram: positives and total, scored the same way
      return Promise.all(cand.map(function (c) { return fetch('/app/' + c.i.id + '/', { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (h) { var m = /(\d+)% of the ([\d,]+) user reviews in the last 30 days/.exec(h); c.rec = m ? wil(+m[1], +m[2].replace(/,/g, '')) : 0; }).catch(function () { c.rec = 0; }); })).then(function () {
        var best = null, bs = -1; cand.forEach(function (c) { var s = (c.all + c.rec) / 2; if (s > bs) { bs = s; best = c.i; } });
        clearTimeout(wd); once(best);
      });
    }).catch(function () { clearTimeout(wd); once(null); });
    return true;
  }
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
}  function start() {
    Promise.all([fetch('/api/featuredcategories/?l=english' + ACC(), { credentials: 'include' }).then(function (r) { return r.json(); }), fetch('/api/featured/?l=english' + ACC(), { credentials: 'include' }).then(function (r) { return r.json(); })]).then(function (r) {
      var ids = []; (function w(o) { if (Array.isArray(o)) o.forEach(w); else if (o && typeof o === 'object') { if (typeof o.id === 'number' && o.name) ids.push(o.id); for (var k in o) w(o[k]); } })(r);
      return S11block(ids).then(function (bad) { (function f(o) { if (Array.isArray(o)) { for (var i = o.length - 1; i >= 0; i--) { if (o[i] && typeof o[i] === 'object' && typeof o[i].id === 'number' && o[i].name && bad[o[i].id]) o.splice(i, 1); else f(o[i]); } } else if (o && typeof o === 'object') for (var k in o) f(o[k]); })(r); return r; });
    }).then(function (r) {
      var ids = [], seenI = {}; (function w(o) { if (Array.isArray(o)) o.forEach(w); else if (o && typeof o === 'object') { if (typeof o.id === 'number' && o.name && !seenI[o.id]) { seenI[o.id] = 1; ids.push(o.id); } for (var k in o) w(o[k]); } })(r); if (!ids.length) return r; var chs = []; for (var q = 0; q < ids.length; q += 40) chs.push(ids.slice(q, q + 40)); var cc = (JSON.parse(document.getElementById('application_config').getAttribute('data-userinfo') || '{}').country_code || 'US'), mm = {}, dd = {}, pp = {};
      return Promise.all(chs.map(function (c) { return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=' + encodeURIComponent(JSON.stringify({ ids: c.map(function (x) { return { appid: x }; }), context: { language: 'english', country_code: cc }, data_request: { include_reviews: true, include_release: true } }))).then(function (x) { return x.json(); }).then(function (j) { ((j.response && j.response.store_items) || []).forEach(function (it) { var z = it.reviews && it.reviews.summary_filtered; mm[it.appid || it.id] = z ? (+z.review_count || 0) : 0; pp[it.appid || it.id] = z ? (+z.percent_positive || 0) : 0; dd[it.appid || it.id] = (it.release && +it.release.steam_release_date) || 0; }); }).catch(function () { }); })).then(function () { r[1].__rc = mm; r[1].__rd = dd; r[1].__rp = pp; return r; });
    }).then(function (r) {
      var tries = 0; (function go() { if (build(r[0], r[1])) { setInterval(function () { var b = document.getElementById('st11'); if (!b) build(r[0], r[1]); }, 1500); var im = document.querySelector('#st11cap img'), fin = function () { window.__st11g ? window.__st11g.tok('home') : (window.__st11q = (window.__st11q || []).concat('home')); }; if (im && !im.complete) { im.addEventListener('load', fin); im.addEventListener('error', fin); setTimeout(fin, 800); } else fin(); } else if (tries++ < 100) setTimeout(go, 100); })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();