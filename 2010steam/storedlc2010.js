// "Downloadable Content for ..." page (store.steampowered.com/dlc/APPID) in the layout the store used in 2010-2013.
// Markup and text come from the Wayback Machine captures of /dlc/72850 (2 Jan 2013 and 10 Feb 2012) and /dlc/220 (17 Jun 2010): a page_title_area with breadcrumbs, the two-line title and an
// "Add all DLC to Cart" button, then one block_content holding a 940px list of rows (292x136 art, name, release date, description, price block and Add to Cart button), even/odd shaded.
// Sizes, colours and button images are from the archived styles_storev5.css / styles_gamev5.css. Data is today's: the DLC list from appdetails, names/prices/art from the store item service.
(function () {
  if (window.__st11dlc) return;
  var m = /^\/dlc\/(\d+)/.exec(location.pathname);
  if (!m || !/(^|\.)store\.steampowered\.com$/.test(location.hostname)) return;
  window.__st11dlc = 1;
  var APP = m[1], B = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var CSS = String.raw`
html.st11dlcp,html.st11dlcp body{background:#000 linear-gradient(#3b3a38 0,#393836 70px,#31302e 110px,#1e1e1e 190px,#080808 290px,#000 390px) no-repeat!important}
#st11nav ~ *:not(#st11dlc):not(script):not(style):not(link){display:none!important}
#st11dlc{width:940px;margin:0 auto;padding-top:7px;font:12px Arial,Helvetica,sans-serif;color:#b0aeac;text-align:left;position:relative;z-index:2}
#st11dlc a{text-decoration:none;color:#b0aeac}
#st11dlc a:hover{color:#fff}
#st11dlc .page_title_area{padding-top:7px;margin-bottom:18px}
#st11dlc .blockbg{padding:0 4px;float:left}
#st11dlc .breadcrumbs{font-size:14px;color:#626467}
#st11dlc .breadcrumbs .blockbg{background:#262626;line-height:17px}
#st11dlc .breadcrumbs a{color:#b0aeac}
#st11dlc .page_title{font-weight:bold;font-size:30px;line-height:36px}
#st11dlc .page_title .blockbg{padding:0 9px 0 6px;height:36px;background:#000;color:#d6d7d8;float:left}
#st11dlc .page_title br{clear:left}
#st11dlc #dlc_purchaseAll{float:right}
#st11dlc .block_content{border:1px solid #4d4b49;background:#262626;font-size:12px;color:#b0aeac;clear:both}
#st11dlc .dlc_page_purchase_dlc{border-bottom:1px solid #000;padding:15px;position:relative;min-height:136px}
#st11dlc .dlc_page_purchase_dlc.even{background:#1f1f1f}
#st11dlc .dlc_page_purchase_dlc.odd{background:#1a1a1a}
#st11dlc .dlc_page_purchase_header{position:absolute;left:15px;top:15px}
#st11dlc .dlc_page_purchase_header img{display:block;width:292px;height:136px;object-fit:cover}
#st11dlc .dlc_page_purchase_text_container{padding-left:309px;padding-right:215px}
#st11dlc .dlc_page_name_link{font-size:14px;color:#fff}
#st11dlc .dlc_page_release_date{color:#626366;margin:3px 0 8px}
#st11dlc .dlc_page_purchase_description{margin:0;line-height:16px;color:#b0aeac}
#st11dlc .dlc_page_purchase_area{position:absolute;right:15px;bottom:15px}
#st11dlc .game_purchase_action_bg{height:34px;background:#3c3d3e;padding:3px 3px 3px 0;border-radius:3px}
#st11dlc .game_purchase_action .game_purchase_price,#st11dlc .game_purchase_action .game_purchase_discount,#st11dlc .game_purchase_action .btn_addtocart{float:left;margin-left:3px}
#st11dlc .game_purchase_action .game_purchase_price{background:#000;font-size:13px;color:#d6d7d8;padding:8px 12px 0;height:26px;box-sizing:content-box;font-family:Tahoma,Helvetica,Arial,sans-serif}
#st11dlc .discount_block{position:relative;background:#000;height:34px}
#st11dlc .game_purchase_discount{height:34px}
#st11dlc .discount_pct{position:absolute;left:0;width:69px;height:34px;line-height:34px;font-size:25px;text-align:center;background:#4c6b22;color:#fff}
#st11dlc .discount_original_price{position:absolute;left:76px;top:2px;font-size:11px;font-family:Tahoma,Helvetica,Arial,sans-serif;color:#626366;text-decoration:line-through}
#st11dlc .discount_final_price{padding-left:76px;padding-top:13px;padding-right:6px;font-size:14px;font-family:Tahoma,Helvetica,Arial,sans-serif;color:#d6d7d8;height:21px}
#st11dlc .btn_addtocart{position:relative;height:34px}
#st11dlc .btn_addtocart::before,#st11dlc .btn_addtocart::after{content:none!important;display:none!important}
#st11dlc .btn_addtocart .btn_addtocart_left,#st11dlc .btn_addtocart .btn_addtocart_right{position:absolute;width:2px;height:34px;top:0;background-image:url(${B}btn_addtocart_corners.gif)}
#st11dlc .btn_addtocart.pk .btn_addtocart_left,#st11dlc .btn_addtocart.pk .btn_addtocart_right{background-image:url(${B}btn_packageinfo_corners.gif)}
#st11dlc .btn_addtocart .btn_addtocart_left{background-position:left;left:0}
#st11dlc .btn_addtocart .btn_addtocart_right{background-position:right;right:0}
#st11dlc .btn_addtocart a.btn_addtocart_content{display:inline-block;height:34px;font-size:11px;color:#fff;text-align:center;padding:0 11px;line-height:34px;background:url(${B}btn_addtocart_repeat.gif) repeat-x;text-transform:uppercase;min-width:80px;cursor:pointer}
#st11dlc .btn_addtocart.pk a.btn_addtocart_content{background-image:url(${B}btn_packageinfo_repeat.gif)}
#st11dlc #dlc_purchaseAll .btn_addtocart,#st11dlc #dlc_purchaseAll .btn_addtocart a.btn_addtocart_content{height:34px;line-height:34px}
#st11dlc #dlc_purchaseAll .btn_addtocart .btn_addtocart_left,#st11dlc #dlc_purchaseAll .btn_addtocart .btn_addtocart_right{height:34px}
#st11dlc .owned{float:left;margin-left:3px;background:#000;color:#a4d007;font-size:12px;height:34px;line-height:34px;padding:0 12px;box-sizing:border-box}
#st11dlc .none{padding:30px;color:#b0aeac;font-size:14px}
`;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tok() { try { window.__st11g.tok('dlc'); } catch (e) { } }
  function sid() { var c = /(?:^|; )sessionid=([^;]+)/.exec(document.cookie); return (typeof g_sessionID === 'string' && g_sessionID) || (c && c[1]) || ''; }
  function post(action, fields) {
    var f = document.createElement('form'); f.method = 'POST'; f.action = action; f.style.display = 'none';
    fields.push(['sessionid', sid()]);
    fields.forEach(function (p) { var i = document.createElement('input'); i.type = 'hidden'; i.name = p[0]; i.value = p[1]; f.appendChild(i); });
    document.body.appendChild(f); f.submit();
  }
  function j(u) { return fetch(u, /^https:/.test(u) ? {} : { credentials: 'include' }).then(function (r) { return r.json(); }); }
  function run() {
    var nav = document.getElementById('st11nav');
    if (!nav) { if (++run.n < 120) setTimeout(run, 50); else tok(); return; }
    document.documentElement.classList.add('st11dlcp'); var st = document.createElement('style'); st.id = 'st11dlccss'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
    var root = document.createElement('div'); root.id = 'st11dlc'; nav.parentNode.insertBefore(root, nav.nextSibling);
    j('/dynamicstore/userdata/?v=' + Date.now()).catch(function () { return {}; }).then(function (u) {
      var cc = (function () { try { return JSON.parse(document.getElementById('application_config').getAttribute('data-config')).COUNTRY; } catch (e) { return ''; } })() || u.country_code || 'US', owned = {}; (u.rgOwnedApps || []).forEach(function (a) { owned[a] = 1; });
      return j('/api/appdetails?appids=' + APP + '&cc=' + cc + '&l=english').catch(function () { return {}; }).then(function (d) {
        var a = (d[APP] || {}).data || {}, ids = (a.dlc || []).map(String);
        var gn = (a.genres || [])[0], app = { name: a.name || '', genre: gn ? gn.description : '' };
        if (!ids.length) return { app: app, rows: [], owned: owned };
        var inp = { ids: ids.map(function (i) { return { appid: +i }; }), context: { language: 'english', country_code: cc }, data_request: { include_release: true, include_assets: true, include_basic_info: true } };
        return j('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=' + encodeURIComponent(JSON.stringify(inp))).then(function (r) {
          var rows = (r.response.store_items || []).filter(function (it) { return it.name && it.visible !== false && !(it.release && it.release.is_coming_soon && false); }).map(function (it) {
            var as = it.assets || {}, f = as.asset_url_format || '', bp = it.best_purchase_option || {}, ts = (it.release || {}).steam_release_date || 0, dt = ts ? new Date(ts * 1000) : null;
            return { id: String(it.appid || it.id), name: it.name, art: f && as.header ? 'https://shared.akamai.steamstatic.com/store_item_assets/' + f.replace('${FILENAME}', as.header) : '', ts: ts,
              rel: dt ? MON[dt.getUTCMonth()] + ' ' + dt.getUTCDate() + ', ' + dt.getUTCFullYear() : 'Coming soon', desc: (it.basic_info || {}).short_description || '',
              fin: bp.formatted_final_price || '', org: bp.discount_pct ? bp.formatted_original_price || '' : '', pct: bp.discount_pct ? '-' + bp.discount_pct + '%' : '', sub: bp.packageid || '', free: !!it.is_free };
          });
          rows.sort(function (x, y) { return (y.ts || 9e12) - (x.ts || 9e12); });
          return { app: app, rows: rows, owned: owned };
        });
      });
    }).then(function (R) { draw(root, R); }).catch(function (e) { window.__dlcerr = String(e && e.stack || e); draw(root, { app: { name: '', genre: '' }, rows: [], owned: {} }); }).then(function () { setTimeout(tok, 30); });
  }
  run.n = 0;
  function draw(root, R) {
    var app = R.app, rows = R.rows, h = '';
    var bc = '<a href="/search/?term=">All Games</a>' + (app.genre ? ' &gt; <a href="/search/?term=&tags=">' + esc(app.genre) + ' Games</a>' : '') + ' &gt; <a href="/app/' + APP + '">' + esc(app.name || 'Game') + '</a> &gt; <a href="/dlc/' + APP + '">Downloadable Content</a>';
    var buyable = rows.filter(function (r) { return r.sub && !R.owned[r.id] && r.fin; });
    h += '<div class="page_title_area dlc_header"><div class="breadcrumbs"><div class="blockbg">' + bc + '</div><div style="clear:left"></div></div>';
    if (buyable.length > 1) h += '<div class="btn_addtocart" id="dlc_purchaseAll"><div class="btn_addtocart_left"></div><div class="btn_addtocart_right"></div><a class="btn_addtocart_content" id="st11dlcall">Add all DLC to Cart</a></div>';
    h += '<div class="page_title"><div class="blockbg">Downloadable Content for</div><br><div class="blockbg">' + esc(app.name) + '</div><div style="clear:left"></div></div></div>';
    h += '<div class="block block_content col_dlc_content">';
    if (!rows.length) h += '<div class="none">There is no downloadable content available for this game.</div>';
    rows.forEach(function (r, i) {
      var own = R.owned[r.id], act;
      if (own) act = '<div class="owned">In your Steam library</div>';
      else if (r.pct) act = '<div class="discount_block game_purchase_discount"><div class="discount_pct">' + esc(r.pct) + '</div><div class="discount_prices"><div class="discount_original_price">' + esc(r.org) + '</div><div class="discount_final_price">' + esc(r.fin) + '</div></div></div>';
      else if (r.fin || r.free) act = '<div class="game_purchase_price price">' + esc(r.free && !r.fin ? 'Free' : r.fin) + '</div>';
      else act = '';
      var btn = own ? '' : r.sub ? '<div class="btn_addtocart"><div class="btn_addtocart_left"></div><div class="btn_addtocart_right"></div><a class="btn_addtocart_content" data-sub="' + esc(r.sub) + '" data-free="' + (r.free && !r.fin || /^free$/i.test(r.fin) ? 1 : 0) + '">' + (r.free && !r.fin || /^free$/i.test(r.fin) ? 'Install Game' : 'Add to Cart') + '</a></div>'
        : '<div class="btn_addtocart pk"><div class="btn_addtocart_left"></div><div class="btn_addtocart_right"></div><a class="btn_addtocart_content" href="/app/' + esc(r.id) + '">View details</a></div>';
      h += '<div class="dlc_page_purchase_dlc ' + (i % 2 ? 'odd' : 'even') + '"><div class="dlc_page_purchase_header"><a href="/app/' + esc(r.id) + '">' + (r.art ? '<img class="game_header_image" src="' + esc(r.art) + '" alt="' + esc(r.name) + '">' : '') + '</a></div>'
        + '<div class="dlc_page_purchase_content"><div class="dlc_page_purchase_text_container"><div><a href="/app/' + esc(r.id) + '/"><span class="dlc_page_name_link">' + esc(r.name) + '</span></a></div><p class="dlc_page_release_date">' + (r.ts && r.ts * 1000 > Date.now() ? 'Releases ' : 'Released ') + esc(r.rel) + '</p><p class="dlc_page_purchase_description">' + esc(r.desc) + '</p></div></div>'
        + '<div class="game_purchase_action game_purchase_action_bg dlc_page_purchase_area">' + act + btn + '</div></div>';
    });
    h += '</div><div style="height:40px"></div>';
    root.innerHTML = h;
    [].forEach.call(root.querySelectorAll('a[data-sub]'), function (a) {
      a.onclick = function () { var s = a.getAttribute('data-sub'); if (a.getAttribute('data-free') === '1') post('/checkout/addfreelicense', [['action', 'add_to_cart'], ['subid', s]]); else post('/cart/', [['action', 'add_to_cart'], ['subid', s]]); };
    });
    var all = root.querySelector('#st11dlcall');
    if (all) all.onclick = function () { post('/cart/', [['action', 'add_to_cart']].concat(buyable.map(function (r) { return ['subid[]', r.sub]; }))); };
  }
  run();
  setTimeout(tok, 4000);
})();
