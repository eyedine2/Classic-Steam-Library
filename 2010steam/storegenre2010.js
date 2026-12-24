/* Store genre pages in the July 2010 layout (page header, two-up large capsule cluster with slider, New releases / Top Sellers / Coming soon tabs, Find More column).
   Layout and sizes come from the archived styles_storev5.css and the archived /genre/Action/ page; data comes from the store's own search and appdetails endpoints. */
(function () {
  if (window.__st10g) return; window.__st10g = 1;
  var m = /^\/(?:category|genre)\/([^\/]+)|^\/tags\/[a-z\-]+\/([^\/]+)|^\/(adultonly)\/?$/.exec(location.pathname); if (!m) return;
  var slug = decodeURIComponent(m[1] || m[2] || m[3]).toLowerCase().replace(/[\s_-]+/g, '');
  var G = { action: [19, 'Action'], adventure: [21, 'Adventure'], casual: [597, 'Casual'], indie: [492, 'Indie'], massivelymultiplayer: [128, 'Massively Multiplayer'], multiplayermmo: [128, 'Massively Multiplayer'], racing: [699, 'Racing'], rpg: [122, 'RPG'], simulation: [599, 'Simulation'], sports: [701, 'Sports'], strategy: [9, 'Strategy'], freetoplay: [113, 'Free to Play'], earlyaccess: [493, 'Early Access'] };
  var g = G[slug], GEN = !g, HUB = null; if (GEN) g = [0, '']; /* GEN: any other hub (category / tag) is built from the store's own content-hub data */
  var B = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/';
  var CSS = String.raw`
.react_landing_background,.salepg_storenav,#application_root{display:none!important}
#st10g{width:940px;margin:0 auto;padding-top:16px;font:12px Arial,Helvetica,sans-serif;color:#b0aeac;text-align:left}
#st10g a{text-decoration:none;color:inherit}
#st10g h2.pageheader{color:#b0aeac;font:bold 24px Arial,sans-serif;margin:0 0 10px}
#st10g .cl{position:relative;width:940px;height:254px;overflow:hidden}
#st10g .cs{position:relative;left:0}
#st10g .cap{display:block;float:left;position:relative;width:467px;height:252px;border:1px solid #4d4b49;margin-right:2px;background:#000;overflow:hidden}
#st10g .cap img{display:block;width:467px;height:181px;object-fit:cover}
#st10g .cap .dsc{position:absolute;left:0;bottom:0;background:#1a1a1a;width:467px;height:71px;overflow:hidden}
#st10g .cap .cc{padding:13px 16px}
#st10g .cap .pr{position:absolute;right:16px;top:13px;font:11px Tahoma,Arial,sans-serif;color:#b0aeac;line-height:14px;text-align:right}
#st10g .cap h4{color:#fff;font-weight:normal;font-size:14px;margin:0 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:340px}
#st10g .cap p{color:#b0aeac;font-size:12px;height:32px;overflow:hidden;margin:0}
#st10g .cap:hover{border-color:#8bb9e0}
#st10g .sl{height:13px;margin:3px 0 10px;position:relative;background:#323232;width:940px}
#st10g .sl .h{position:absolute;top:0;left:0;width:60px;height:13px;cursor:pointer;background:url(${B}control_slider.png) no-repeat left}
#st10g .sl .h:hover{background-position:right}
#st10g .lc{float:left;width:616px}#st10g .rc{float:left;width:308px;margin-left:14px;overflow:hidden}
#st10g .tb{margin-bottom:1px;background:url(${B}maincol_bg_gray.png) no-repeat bottom;position:relative;height:30px}
#st10g .tb .t{float:left;font-size:10px;text-transform:uppercase;color:#cdcac1;padding:0 12px;margin-top:5px;border-right:1px solid #000;height:25px;line-height:25px;cursor:pointer}
#st10g .tb .t.on{background:#4d4b49;color:#fff;cursor:default;margin-top:2px;padding-top:3px;height:25px}
#st10g .tp{position:relative;overflow:hidden;background:#1a1a1a;border:1px solid #4d4b49}
#st10g .row{position:relative;width:614px;height:125px;border-bottom:1px solid #000;display:block}
#st10g .row.e{background:#1f1f1f}#st10g .row.o{background:#1a1a1a}
#st10g .row .im{position:absolute;top:16px;left:16px;width:184px;height:69px;overflow:hidden}
#st10g .row .im img{width:184px;height:69px;object-fit:cover;display:block}
#st10g .row .ds{position:absolute;top:16px;left:216px;height:104px;width:384px;color:#626366;font-size:12px;overflow:hidden}
#st10g .row .ds h4{font-weight:normal;font-size:14px;color:#fff;margin:0 0 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#st10g .row .ds .gr{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:5px}
#st10g .row .ds p{color:#b0aeac;margin:0;font-size:12px;max-height:60px;overflow:hidden}#st10g .row .ds.wd{width:317px}
#st10g .row .pc{position:absolute;top:12px;right:16px;font:11px Tahoma,Arial,sans-serif;color:#b0aeac;text-align:right}
#st10g .row .pc .pct{float:left;background:#4c6b22;color:#fff;font-size:14px;padding:2px 4px;margin:3px 8px 0 0}
#st10g .row .pc s{display:block;color:#626366}
#st10g .row:hover{outline:1px solid #8bb9e0;outline-offset:-1px}
#st10g .pg{position:relative;text-align:center;height:24px;line-height:24px;margin-top:1px;background:#262626;color:#626366;font-size:10px}
#st10g .pg a{position:absolute;top:0;height:24px;padding:0 16px;color:#b0aeac;text-transform:uppercase;cursor:pointer}#st10g .pg a.pv{left:0;border-right:1px solid #000}#st10g .pg a.nx{right:0;border-left:1px solid #000}
#st10g .blk{margin-bottom:16px}#st10g .bh{height:25px;line-height:25px;color:#d6d7d8;border-bottom:1px solid #000;font-weight:bold;font-size:12px;background:#292f35 url(${B}rightcol_bg_blue.png) no-repeat}#st10g .bh div{padding:0 16px}
#st10g .bc{border-left:1px solid #262626;background:#262626 url(${B}rightcol_bg_block.png) no-repeat bottom right;padding:16px}
#st10g a.lb{display:block;position:relative;height:22px;background:url(${B}bg_link_bar.png) no-repeat right;padding-top:8px;color:#b0aeac;margin-bottom:2px}#st10g a.lb:hover{color:#fff}
#st10g a.lb .rb{position:absolute;right:8px;color:#626366}
#st10g .ld{padding:60px 0;text-align:center;color:#626366}
`;
  var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var base = 'tags=' + g[0] + '&category1=998', CC = 'US', EXC = [], TOK = '', NAMES = null, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], NEWL = null;
  function q(extra, count, start) { start = start || 0; var b0 = Math.floor(start / 25) * 25, off = start - b0; return fetch('/search/results/?query=&infinite=1&force_infinite=1&count=25&start=' + b0 + '&' + extra, { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (j) { var d = new DOMParser().parseFromString('<div>' + j.results_html + '</div>', 'text/html'); return { total: j.total_count || 0, rows: [].slice.call(d.querySelectorAll('a.search_result_row')).slice(off, off + count).map(parse) }; }); }
  function parse(a) {
    var id = (a.getAttribute('data-ds-appid') || '').split(',')[0], f = a.querySelector('.discount_final_price'), o = a.querySelector('.discount_original_price'), d = a.querySelector('.discount_block');
    var ci = a.querySelector('.search_capsule img'), cs = ci ? (ci.getAttribute('src') || '') : '';
    return { id: id, cs: cs, href: a.getAttribute('href'), name: (a.querySelector('.title') || {}).textContent || '', rel: ((a.querySelector('.search_released') || {}).textContent || '').trim(), fin: f ? f.textContent.trim() : '', org: o ? o.textContent.trim() : '', pct: d && +d.getAttribute('data-discount') > 0 ? '-' + d.getAttribute('data-discount') + '%' : '' };
  }
  var BIG = ['capsule_467x181.jpg', 'header.jpg', 'library_hero.jpg', 'capsule_616x353.jpg'];
  var det = {};
  function details(rows) { var todo = rows.filter(function (r) { return r.id && !det[r.id]; }), i = 0; function next() { if (i >= todo.length) return Promise.resolve(); var r = todo[i++]; return fetch('/api/appdetails?appids=' + r.id + '&filters=basic,genres,release_date', { credentials: 'include' }).then(function (x) { return x.json(); }).then(function (j) { var dd = j[r.id] && j[r.id].data; det[r.id] = dd || {}; }).catch(function () { det[r.id] = {}; }).then(next); } return Promise.all([next(), next(), next(), next()]); }
  function price(r) { return (r.pct ? '<div class="pct">' + esc(r.pct) + '</div>' : '') + (r.org ? '<s>' + esc(r.org) + '</s>' : '') + esc(r.fin); }
  function img(r, w) { var s = r.cs || ''; if (/capsule_\d+x\d+\.jpg/.test(s)) return s.replace(/capsule_\d+x\d+\.jpg/, w); if (/\/apps\/\d+\/[^\/]+$/.test(s)) return s.replace(/[^\/]+(\?.*)?$/, w); return s; }
  var A = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/';
  function upgrade(el, id, names) { var small = el.getAttribute('data-sm'); (function tryN(i) { if (i >= names.length) return; var im = new Image(); im.onload = function () { if (im.naturalWidth >= 300) el.src = im.src; else tryN(i + 1); }; im.onerror = function () { tryN(i + 1); }; im.src = A + id + '/' + names[i]; })(0); }
  function upAll(scope, names) { [].forEach.call(scope.querySelectorAll('img[data-up]'), function (el) { el.removeAttribute('data-up'); upgrade(el, el.getAttribute('data-id'), names); }); }  function fb(r) { return 'if(!this.__f){this.__f=1;this.src=\'' + esc(r.cs).replace(/'/g, '') + '\'}'; }
  /* ---- generic hubs: lists come from the hub's own ajaxgetsaledynamicappquery, details from IStoreBrowseService/GetItems ---- */
  function readHub() {
    var ac = document.getElementById('application_config'); if (!ac) return false;
    try {
      var h = JSON.parse(ac.getAttribute('data-ch_hub_data')), tt = JSON.parse(ac.getAttribute('data-ch_title_data') || '{}'), u = JSON.parse(ac.getAttribute('data-userinfo') || '{}');
      TOK = JSON.parse(ac.getAttribute('data-store_user_config')).webapi_token || ''; CC = u.country_code || 'US'; EXC = Array.isArray(u.excluded_content_descriptors) ? u.excluded_content_descriptors : [];
      if (h.strHubType === 'tags' && h.nTagID) HUB = { type: 'tags', tag: h.nTagID };
      else if (h.strHubType === 'category' && h.strCategory) HUB = { type: 'category', cat: h.strCategory, tag: 0 };
      else if (h.strHubType === 'adultonly') HUB = { type: 'adultonly', cat: '', tag: 0 };
      else return 'fail';
      g = [HUB.tag, tt.strTitle || h.strCategory || slug]; base = 'tags=' + g[0] + '&category1=998'; return true;
    } catch (e) { return false; }
  }
  function tagNames() { if (NAMES) return Promise.resolve(NAMES); return fetch('/tagdata/populartags/english').then(function (r) { return r.json(); }).then(function (a) { NAMES = {}; a.forEach(function (x) { NAMES[x.tagid] = x.name; }); return NAMES; }).catch(function () { return (NAMES = {}); }); }
  function hubQs(flavor, start, count) { return 'cc=' + CC + '&l=english' + EXC.map(function (d) { return '&rgExcludedContentDescriptors[]=' + d; }).join('') + '&flavor=' + flavor + '&start=' + start + '&count=' + count + '&return_capsules=true&strContentHubType=' + HUB.type + (HUB.type === 'tags' ? '&nContentHubTagID=' + HUB.tag : HUB.type === 'adultonly' ? '' : '&strContentHubCategory=' + encodeURIComponent(HUB.cat)) + '&bContentHubDiscountedOnly=false&strSectionFilter=' + encodeURIComponent(JSON.stringify({ type: 0, bNegated: true, rgSubexpressions: [{ type: 7, value: 'dlc' }] })) + '&bAllowDemos=false'; }
  function hubIds(flavor, start, count) { return fetch('/saleaction/ajaxgetsaledynamicappquery?' + hubQs(flavor, start, count), { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (j) { if (j.success != 1) throw new Error('hub'); return j; }); }
  function items(ids) {
    return tagNames().then(function (nm) {
      var ch = [], out = {}; for (var i = 0; i < ids.length; i += 100) ch.push(ids.slice(i, i + 100));
      return Promise.all(ch.map(function (c) { var inp = { ids: c.map(function (a) { return { appid: a }; }), context: { language: 'english', country_code: CC }, data_request: { include_release: true, include_assets: true, include_basic_info: true, include_tag_count: 4 } }; return fetch('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?access_token=' + TOK + '&input_json=' + encodeURIComponent(JSON.stringify(inp))).then(function (r) { return r.json(); }).then(function (j) { (j.response.store_items || []).forEach(function (it) { if (it.success === 1 || it.name) out[it.appid || it.id] = it; }); }); })).then(function () {
        return ids.filter(function (id) { return out[id] && out[id].name; }).map(function (id) {
          var it = out[id], a = it.assets || {}, f = a.asset_url_format || '', bp = it.best_purchase_option || {}, ts = (it.release || {}).steam_release_date || 0;
          function au(n) { return n && f ? 'https://shared.akamai.steamstatic.com/store_item_assets/' + f.replace('${FILENAME}', n) : ''; }
          det[id] = { short_description: (it.basic_info || {}).short_description || '', genres: (it.tags || []).map(function (t) { return { description: nm[t.tagid] || '' }; }).filter(function (x) { return x.description; }).slice(0, 3) };
          var d = ts ? new Date(ts * 1000) : null;
          return { id: String(id), cs: au(a.small_capsule) || au(a.header), big: au(a.main_capsule) || au(a.header), href: '/' + (it.store_url_path || 'app/' + id), name: it.name, ts: ts, rel: d ? d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + ', ' + d.getUTCFullYear() : 'Coming soon', fin: bp.formatted_final_price || (it.is_free ? 'Free to Play' : ''), org: bp.discount_pct ? bp.formatted_original_price || '' : '', pct: bp.discount_pct ? '-' + bp.discount_pct + '%' : '' };
        });
      });
    });
  }
  function newList() { if (NEWL) return NEWL; return (NEWL = hubIds('contenthub_newandtrending', 0, 100).then(function (j) { return items(j.appids || []); }).then(function (rows) { var now = Date.now() / 1000; return rows.filter(function (r) { return r.ts && r.ts <= now; }).sort(function (a, b) { return b.ts - a.ts; }); })); }
  function gq(k, count, start) {
    start = start || 0;
    if (k === 'n') return newList().then(function (L) { return { total: L.length, rows: L.slice(start, start + count) }; });
    return hubIds(k === 'c' ? 'contenthub_upcoming' : 'contenthub_topsellers', start, Math.max(count, 10)).then(function (j) { return items((j.appids || []).slice(0, count)).then(function (rows) { return { total: j.match_count || rows.length, rows: rows }; }); });
  }
  /* the store's own category list (slug, title, tag ids, parent) from GetContentHubConfig, for sub-genre links */
  function hubConfig() {
    var inner = [0x0a, 7].concat('english'.split('').map(function (c) { return c.charCodeAt(0); }), [0x1a, 2, CC.charCodeAt(0), CC.charCodeAt(1)]), b = [0x0a, inner.length].concat(inner, [0x10, 3]);
    return fetch('/um/StoreBrowse/GetContentHubConfig/?input_protobuf_encoded=' + encodeURIComponent(btoa(String.fromCharCode.apply(null, b))), { credentials: 'include' }).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      var u = new Uint8Array(ab), out = [];
      function rd(bf, p, e) { var o = []; while (p < e) { var k = 0, sh = 0, c; do { c = bf[p++]; k += (c & 127) * Math.pow(2, sh); sh += 7; } while (c & 128); var f = Math.floor(k / 8), t = k & 7; if (t === 0) { var v = 0, m = 1; do { c = bf[p++]; v += (c & 127) * m; m *= 128; } while (c & 128); o.push([f, v]); } else if (t === 2) { var l = 0; sh = 0; do { c = bf[p++]; l += (c & 127) * Math.pow(2, sh); sh += 7; } while (c & 128); o.push([f, bf.subarray(p, p + l)]); p += l; } else if (t === 1) p += 8; else if (t === 5) p += 4; else break; } return o; }
      function txt(x) { return new TextDecoder().decode(x); }
      rd(u, 0, u.length).forEach(function (e) { if (e[0] !== 1 || typeof e[1] === 'number') return; var o = {}; rd(e[1], 0, e[1].length).forEach(function (q) { if (q[0] === 3) o.slug = txt(q[1]); else if (q[0] === 4) o.title = txt(q[1]); else if (q[0] === 6) o.tag = q[1]; else if (q[0] === 7) o.par = q[1]; }); if (o.slug && o.title) out.push(o); });
      return out;
    });
  }
  function fmGen(fm, root) {
    hubIds('contenthub_topsellers', 0, 10).then(function (j) { fm.insertAdjacentHTML('afterbegin', '<a class="lb" href="' + esc(location.pathname) + '">Games<span class="rb">' + (j.match_count || 0).toLocaleString() + '</span></a>'); }).catch(function () { });
    hubConfig().then(function (cfg) {
      var me = cfg.filter(function (c) { return c.slug === HUB.cat; })[0]; if (!me) return;
      if (me.tag) { var tg = 'tags=' + me.tag; fm.insertAdjacentHTML('beforeend', [['Single-player Games', tg + '&category1=998&category2=2'], ['Multi-player Games', tg + '&category1=998&category2=1'], ['Co-op Games', tg + '&category1=998&category2=9'], ['Demos', tg + '&category1=10'], ['Videos', tg + '&category1=992'], ['Game Mods', tg + '&category1=997']].map(function (x) { return '<a class="lb" href="/search/?' + x[1] + '">' + x[0] + '<span class="rb"></span></a>'; }).join('')); }
      var kids = cfg.filter(function (c) { return c.par === me.tag && c.slug !== me.slug; }), par = me.par ? cfg.filter(function (c) { return c.tag === me.par && c.slug !== me.slug; })[0] : null;
      var h = (par ? '<a class="lb" href="/category/' + esc(par.slug) + '">&#9668; ' + esc(par.title) + '</a>' : '') + kids.map(function (c) { return '<a class="lb" href="/category/' + esc(c.slug) + '">' + esc(c.title) + '</a>'; }).join('');
      if (h) root.querySelector('.rc').insertAdjacentHTML('beforeend', '<div class="blk"><div class="bh"><div>' + (kids.length ? 'Sub-genres' : 'Related') + '</div></div><div class="bc">' + h + '</div></div>');
    }).catch(function () { });
  }
  function build() {
    var nav = document.getElementById('st11nav'); if (!nav) return false;
    if (GEN && !HUB) { var rh = readHub(); if (rh !== true) return rh; }
    var root = document.createElement('div'); root.id = 'st10g';
    root.innerHTML = '<h2 class="pageheader">' + esc(g[1]) + (/(games|s)$/i.test(g[1]) ? '' : ' Games') + '</h2><div class="cl"><div class="cs"></div></div><div class="sl"><div class="h"></div></div><div class="lc"><div class="tb"><div class="t on" data-k="n">New releases</div><div class="t" data-k="t">Top Sellers</div><div class="t" data-k="c">Coming soon</div></div><div class="tp"><div class="ld">Loading...</div></div><div class="pg"><a class="pv" style="visibility:hidden">&#9668; prev 10</a><span class="pn"></span><a class="nx">next 10 &#9658;</a></div></div>'
      + '<div class="rc"><div style="height:5px"></div><div class="blk"><div class="bh"><div>Find More</div></div><div class="bc" id="st10fm"></div></div></div><div style="clear:both"></div>';
    nav.parentNode.insertBefore(root, nav.nextSibling);
    function waitImgs(scope, n, cb) { var ims = [].slice.call(scope.querySelectorAll('img')).slice(0, n), left = ims.length, done = 0; function one() { if (!done && --left <= 0) { done = 1; cb(); } } if (!left) { cb(); return; } ims.forEach(function (i) { if (i.complete) one(); else { i.addEventListener('load', one); i.addEventListener('error', one); } }); setTimeout(function () { if (!done) { done = 1; cb(); } }, 900); }
    var gd = 0, tk = function () { if (++gd === 2) { window.__st11g ? window.__st11g.tok('genre') : (window.__st11q = (window.__st11q || []).concat('genre')); } }, tk1 = 0;
    // large cluster from the top sellers
    (GEN ? gq('t', 10, 0) : q(base, 10)).then(function (r) {
      var cs = root.querySelector('.cs'); cs.style.width = (r.rows.length * 471) + 'px';
      cs.innerHTML = r.rows.map(function (x) { return '<a class="cap" href="' + esc(x.href) + '"><img src="' + esc(x.big || x.cs) + '" data-sm="' + esc(x.cs) + '" data-id="' + esc(x.id) + '" data-up="1"><div class="dsc"><div class="cc"><div class="pr">' + price(x).replace(/<div class="pct">.*?<\/div>/, '') + '</div><h4>' + esc(x.name) + '</h4><p data-id="' + x.id + '"></p></div></div></a>'; }).join('');
      upAll(cs, BIG); waitImgs(cs, 2, tk); details(r.rows).then(function () { [].forEach.call(cs.querySelectorAll('p[data-id]'), function (p) { var d = det[p.getAttribute('data-id')]; p.textContent = (d && d.short_description) || ''; var im = p.closest('.cap').querySelector('img'); if (d && d.header_image && im.naturalWidth < 300) { var t = new Image(); t.onload = function () { if (t.naturalWidth >= 300) im.src = t.src; }; t.src = d.header_image; } }); });
      var sl = root.querySelector('.sl'), h = sl.querySelector('.h');
      h.onmousedown = function (e) { e.preventDefault(); var x0 = e.clientX, l0 = h.offsetLeft; function mv(ev) { var l = Math.max(0, Math.min(sl.clientWidth - h.offsetWidth, l0 + ev.clientX - x0)); h.style.left = l + 'px'; var span = cs.scrollWidth - 940; cs.style.left = (-(l / (sl.clientWidth - h.offsetWidth)) * Math.max(0, span)) + 'px'; } function up() { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); } document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up); };
    });
    // tabs
    var K = { n: ['sort_by=Released_DESC&', 'New releases'], t: ['', 'Top Sellers'], c: ['filter=comingsoon&', 'Coming soon'] }, cur = 'n', start = 0, tp = root.querySelector('.tp'), pv = root.querySelector('.pv'), nx = root.querySelector('.nx'), pn = root.querySelector('.pn'), seq = 0;
    function load() {
      var my = ++seq; tp.innerHTML = '<div class="ld">Loading...</div>';
      (GEN ? gq(cur, 10, start) : q(K[cur][0] + base, 10, start)).then(function (r) { if (my !== seq) return; render(r.rows, false); if (!tk1) { tk1 = 1; waitImgs(tp, 3, tk); } pv.style.visibility = start > 0 ? '' : 'hidden'; nx.style.visibility = start + 10 < r.total ? '' : 'hidden'; pn.textContent = (r.total ? start + 1 : 0) + ' - ' + (start + r.rows.length) + ' of ' + r.total; return details(r.rows).then(function () { if (my === seq) render(r.rows, true); }); }).catch(function () { tp.innerHTML = '<div class="ld">The list could not be loaded.</div>'; });
    }
    function render(rows, full) { tp.innerHTML = rows.map(function (r, i) { var d = det[r.id] || {}, gn = (d.genres || []).map(function (x) { return x.description; }).join(', '); return '<a class="row ' + (i % 2 ? 'o' : 'e') + '" href="' + esc(r.href) + '"><div class="im"><img src="' + esc(r.cs) + '" data-sm="' + esc(r.cs) + '" data-id="' + esc(r.id) + '" data-up="1"></div><div class="ds' + (r.pct ? ' wd' : '') + '"><h4>' + esc(r.name) + '</h4><div class="gr">' + esc(gn) + (gn ? ' - ' : '') + 'Released: ' + esc(r.rel) + '</div><p>' + esc(full ? (d.short_description || '') : '') + '</p></div><div class="pc">' + price(r) + '</div></a>'; }).join('') || '<div class="ld">No games found.</div>'; upAll(tp, BIG); }
    root.querySelector('.tb').onclick = function (e) { var t = e.target.closest('.t'); if (!t || t.classList.contains('on')) return; [].forEach.call(root.querySelectorAll('.tb .t'), function (x) { x.classList.remove('on'); }); t.classList.add('on'); cur = t.getAttribute('data-k'); start = 0; load(); };
    pv.onclick = function () { start = Math.max(0, start - 10); load(); }; nx.onclick = function () { start += 10; load(); };
    load();
    // Find More counts
    var FM = (GEN && !HUB.tag) ? [] : [['Games', ''], ['Single-player Games', '&category2=2'], ['Multi-player Games', '&category2=1'], ['Co-op Games', '&category2=9'], ['Demos', 'DEMO'], ['Videos', 'VID'], ['Game Mods', 'MOD']], fm = root.querySelector('#st10fm'), i = 0;
    fm.innerHTML = FM.map(function (x, k) { var qs = x[1] === 'DEMO' ? 'tags=' + g[0] + '&category1=10' : x[1] === 'VID' ? 'tags=' + g[0] + '&category1=992' : x[1] === 'MOD' ? 'tags=' + g[0] + '&category1=997' : base + x[1]; return '<a class="lb" href="/search/?' + qs + '" id="st10fm' + k + '">' + esc(x[0]) + '<span class="rb"></span></a>'; }).join('');
    (function nextc() { if (i >= FM.length) return; var k = i++, a = document.getElementById('st10fm' + k), qs = a.getAttribute('href').replace('/search/?', ''); q(qs, 1).then(function (r) { a.querySelector('.rb').textContent = r.total.toLocaleString(); }).catch(function () {}).then(function () { setTimeout(nextc, 250); }); })();
    if (GEN && !HUB.tag) fmGen(fm, root);
    return true;
  }
  var t = 0; (function go() { var r = build(); if (r === 'fail' || (!r && t++ >= 150)) { if (GEN) st.parentNode && st.parentNode.removeChild(st); return; } if (!r) setTimeout(go, 150); })();
})();