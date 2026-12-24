/* Store search page in the 2010 layout (markup and CSS values taken from the archived July 2010 search page).
   Results come from the store's own /search/results/ endpoint; the modern search page is hidden. */
(function () {
  if (window.__st10s) return; window.__st10s = 1;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname) || !/^\/search\/?$/.test(location.pathname)) return;
  var PER = 25;
  var CSS = String.raw`
.page_header_ctn.search, #advsearchform, .search_page .page_content_ctn, .search_page .page_content { display:none !important; }
#st10{width:940px;margin:0 auto 40px;color:#626366;font:12px Arial,Helvetica,sans-serif;position:relative;z-index:1}
#st10 a{color:#b0aeac;text-decoration:underline;cursor:pointer}
#st10 .search_rule{border-top:1px solid #626366;margin-bottom:8px}
#st10 .search_controls{font-size:14px;margin-bottom:8px;color:#b0aeac}
#st10 .search_controls:after{content:'';display:block;clear:both}
#st10 #advanced_search_controls{border:1px solid #626366;padding:7px;padding-bottom:0;display:block;margin-bottom:8px}#st10 #advanced_search_toggle{margin-bottom:8px}#st10 #advanced_search_toggle .search_rule{margin-bottom:6px}#st10 a.adv_hide{font-size:12px}
#st10 .search_controls .control{float:left;width:308px;margin-bottom:8px}
#st10 .control .dselect_container,#st10 .control .trigger{width:290px}
#st10 #os_control{width:208px}#st10 #os_control .dselect_container,#st10 #os_control .trigger{width:190px}
#st10 .search_button{text-align:right;float:right}
#st10 input.search_button{border:1px solid #82807c;background:#333 url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/ico_search.gif) 2px 2px no-repeat;padding:2px 8px 2px 24px;color:#fff;font:bold 12px Arial;text-transform:uppercase;height:24px;cursor:pointer}
#st10 .search_controls input.text{background:#000;border:1px solid #82807c;color:#fff;width:292px;padding:2px 0 0 8px;height:20px;font:12px Arial;outline:0;box-sizing:content-box}
#st10 .dselect_container{display:inline}
#st10 .trigger{background:#333 url(https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/ico_search_dropdown.gif) no-repeat right center;border:1px solid #82807c;display:block;float:left;color:#b0aeac;height:22px;padding:0 8px;font:italic 12px/22px Arial;text-decoration:none!important;box-sizing:content-box;cursor:pointer;overflow:hidden;white-space:nowrap}
#st10 .control.withvalue .trigger{background-color:#000;font-style:normal}
#st10 .dropcontainer{position:relative;float:left;clear:left}
#st10 .dropcontainer ul{display:none;background:#262626;border:1px solid #82807c;list-style:none;margin:0;padding:0;width:300px;position:absolute;top:0;line-height:22px;z-index:999999;max-height:300px;overflow:auto}
#st10 .dropcontainer.open ul{display:block}
#st10 .dropcontainer ul a{padding:0 2px;display:block;text-decoration:none;color:#b0aeac;line-height:22px;height:22px}
#st10 .dropcontainer ul a:hover{background:#3196ff;color:#fff}
#st10 .adv_toggle{float:right;font-size:12px;margin:0 0 8px 0}
#st10 h2.results_description{color:#fff;text-transform:lowercase;padding:0 16px;font:normal 24px Arial;margin:10px 0 6px}
#st10 .search_pagination{padding:0 16px;margin:8px 0;overflow:hidden;color:#626366}
#st10 .search_pagination_left{float:left}#st10 .search_pagination_right{float:right}
#st10 .search_pagination a{color:#b0aeac}
#st10 #search_header{background:#262626;margin-bottom:1px;color:#b0aeac;overflow:hidden}
#st10 #search_header .col{box-sizing:border-box;white-space:nowrap;float:right;border-left:1px solid #000;text-align:center;cursor:pointer;padding:4px 8px}
#st10 #search_header .search_name{cursor:pointer;padding:4px 16px}
#st10 #search_results{margin-top:0}
#st10 .search_price{width:70px}#st10 .search_type{width:40px}#st10 .search_metascore{width:100px}#st10 .search_released{width:100px;white-space:nowrap}
#st10 a.search_result_row{display:block;position:relative;height:58px;margin-bottom:1px;border:1px solid;text-decoration:none!important;color:#626366}
#st10 a.search_result_row.even{background:#1f1f1f;border-color:#1f1f1f}#st10 a.search_result_row.odd{background:#1a1a1a;border-color:#1a1a1a}
#st10 a.search_result_row:hover{border:1px solid #8bb9e0}
#st10 .search_result_row .search_price,#st10 .search_result_row .search_type,#st10 .search_result_row .search_metascore,#st10 .search_result_row .search_released{float:right;padding:4px 8px;margin-left:1px;margin-top:18px;box-sizing:border-box}
#st10 .search_result_row .search_metascore{color:#8bc53f;font-weight:bold;font-size:12px;text-align:center}
#st10 .search_result_row .search_type{text-align:center}
#st10 .search_result_row .search_released{text-align:center;color:#b0aeac}
#st10 .search_result_row .search_price{text-align:right;padding-left:0;padding-right:16px;color:#b0aeac;font:12px Tahoma,Arial}
#st10 .search_result_row .search_price s{color:#626366;display:block;font-size:11px}
#st10 .search_result_row .search_capsule{position:absolute;left:16px;top:8px}
#st10 .search_result_row .search_capsule img{width:120px;height:45px;display:block}
#st10 .search_result_row .search_name{margin-left:153px;margin-top:14px;margin-right:14px;color:#626366;font-size:12px;overflow:hidden}
#st10 .search_result_row .search_name h4{font-weight:normal;font-size:14px;color:#fff;margin:0 0 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#st10 .search_result_row .platform_img{display:inline-block;vertical-align:middle;margin-right:4px}
#st10 .search_result_row .sub{color:#626366}
#st10 .search_result_row .search_discount{float:right;margin-top:14px;margin-left:1px;font:25px Arial;background:#4c6b22;color:#fff;height:34px;line-height:34px;padding:0 8px}
#st10 .loading{padding:40px;text-align:center;color:#b0aeac}
`;
  var CATS = [['', 'All Items'], ['998', 'Games'], ['992', 'Videos/Trailers'], ['10', 'Demos'], ['997', 'Mods'], ['21', 'Downloadable Content'], ['994', 'Software'], ['990', 'Soundtracks']];
  var OSES = [['', 'Any OS'], ['win', 'PC'], ['mac', 'Mac'], ['linux', 'Linux / SteamOS']];
  var GENRES = [['', 'Genre'], ['19', 'Action'], ['21', 'Adventure'], ['9', 'Strategy'], ['122', 'RPG'], ['492', 'Indie'], ['128', 'Massively Multiplayer'], ['597', 'Casual'], ['5350', 'Family Games'], ['599', 'Simulation'], ['699', 'Racing'], ['701', 'Sports']];
  var CAT2 = [['', 'Category'], ['9', 'Co-op'], ['18', 'Controller enabled'], ['27', 'Cross-Platform Multiplayer'], ['21', 'Downloadable Content'], ['16', 'Includes Source SDK'], ['6', 'Mods (require HL2)'], ['1', 'Multi-player'], ['2', 'Single-player'], ['22', 'Steam Achievements'], ['23', 'Steam Cloud'], ['8', 'Valve Anti-Cheat enabled']];
  var PRICES = [['', 'Price'], ['free', 'Free'], ['0,5', 'Under $5'], ['0,10', 'Under $10'], ['0,15', 'Under $15'], ['0,20', 'Under $20'], ['20,', 'Over $20']];
  var METAS = [['', 'Metascore\u00ae'], ['90', '90 and above'], ['85', '85 and above'], ['80', '80 and above'], ['75', '75 and above']];
  var LISTS = fetch('https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/searchlists2010.json').then(function (r) { return r.json(); }).catch(function () { return { developer: [], publisher: [] }; });
  var q = new URLSearchParams(location.search);
  var KNOWN = ['term', 'category1', 'os', 'tags', 'category2', 'developer', 'publisher', 'metascore', 'price', 'specials', 'sort_by', 'maxprice', 'page', 'query', 'start', 'count', 'infinite', 'force_infinite', 'displayterm', 'genre'];
  var st = { term: q.get('term') || '', category1: q.get('category1') || '', os: q.get('os') || '', tags: q.get('tags') || '', category2: q.get('category2') || '', developer: q.get('developer') || '', publisher: q.get('publisher') || '', metascore: q.get('metascore') || '', price: q.get('price') || (q.get('maxprice') === 'free' ? 'free' : ''), specials: q.get('specials') || '', sort_by: q.get('sort_by') || '', page: 1 };
  var extra = {}; q.forEach(function (v, k) { if (KNOWN.indexOf(k) < 0 && v) extra[k] = v; });
  var root, resEl, total = 0, seq = 0;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dselect(id, list, key) {
    var c = document.createElement('div'); c.className = 'control' + (st[key] ? ' withvalue' : ''); c.id = id + '_control';
    c.innerHTML = '<div class="dselect_container"><a class="trigger"></a></div><div class="dropcontainer"><ul></ul></div>';
    var trig = c.querySelector('.trigger'), dc = c.querySelector('.dropcontainer'), ul = c.querySelector('ul'), cur = list;
    function fill(l) {
      cur = l.slice(); if (st[key] && !cur.some(function (o) { return o[0] === st[key]; })) cur.push([st[key], st[key]]);
      ul.innerHTML = cur.map(function (o) { return '<li><a data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</a></li>'; }).join('');
      var m = cur.filter(function (o) { return o[0] === st[key]; })[0]; trig.textContent = m ? m[1] : cur[0][1];
    }
    fill(list);
    trig.onclick = function (e) { e.stopPropagation(); var o = dc.classList.contains('open'); [].forEach.call(root.querySelectorAll('.dropcontainer.open'), function (d) { d.classList.remove('open'); }); if (!o) dc.classList.add('open'); };
    ul.onclick = function (e) { var a = e.target.closest('a[data-v]'); if (!a) return; st[key] = a.getAttribute('data-v'); trig.textContent = a.textContent; c.classList.toggle('withvalue', !!st[key]); dc.classList.remove('open'); st.page = 1; load(); };
    c._set = fill; c._rename = function (v, name) { fill(cur.map(function (o) { return o[0] === v ? [v, name] : o; })); };
    return c;
  }
  function rowHtml(a, i) {
    var cap = a.querySelector('.search_capsule img'), name = (a.querySelector('.search_name .title') || {}).textContent || '', rel = (a.querySelector('.search_released') || {}).textContent || '';
    var plats = '', pl = a.querySelectorAll('.search_platforms .platform_img'); for (var z = 0; z < pl.length; z++) plats += '<span class="' + pl[z].className + '"></span>';
    var rv = a.querySelector('.search_review_summary'), rvt = rv ? (rv.getAttribute('data-tooltip-html') || '').split('<br>')[0] : '';
    var disc = a.querySelector('.discount_block'), pct = disc && disc.getAttribute('data-discount') > 0 ? '-' + disc.getAttribute('data-discount') + '%' : '';
    var fin = a.querySelector('.discount_final_price'), org = a.querySelector('.discount_original_price');
    var price = (org ? '<s>' + esc(org.textContent) + '</s>' : '') + (fin ? esc(fin.textContent) : '');
    return '<a class="search_result_row ' + (i % 2 ? 'odd' : 'even') + '" href="' + esc(a.getAttribute('href')) + '"><div class="search_price">' + price + '</div>' + (pct ? '<div class="search_discount">' + pct + '</div>' : '') +
      '<div class="search_type"></div><div class="search_metascore">' + esc(rvt) + '</div><div class="search_released">' + esc(rel.trim()) + '</div>' +
      '<div class="search_capsule">' + (cap ? '<img src="' + esc(cap.getAttribute('src')) + '">' : '') + '</div><div class="search_name"><h4>' + esc(name) + '</h4>' + plats + '<span class="sub"> Released: ' + esc(rel.trim()) + '</span></div></a>';
  }
  function pager() {
    var pages = Math.max(1, Math.ceil(total / PER)), p = st.page, out = [], seen = {};
    function add(n) { if (n < 1 || n > pages || seen[n]) return; seen[n] = 1; out.push(n === p ? '<span>' + n + '</span>' : '<a data-p="' + n + '">' + n + '</a>'); }
    add(1); add(p - 1); add(p); add(p + 1); add(2); if (pages > 3) { add(pages); }
    out.sort(function (a, b) { return parseInt(a.replace(/<[^>]+>/g, '')) - parseInt(b.replace(/<[^>]+>/g, '')); });
    var html = [], last = 0; out.forEach(function (h) { var n = parseInt(h.replace(/<[^>]+>/g, '')); if (last && n - last > 1) html.push('...'); html.push(h); last = n; });
    return 'Page: ' + html.join(' | ');
  }
  function baseParams() {
    var p = new URLSearchParams({ query: '', infinite: 1, force_infinite: 1 });
    if (st.term) p.set('term', st.term);
    ['category1', 'os', 'tags', 'category2', 'developer', 'publisher', 'metascore', 'specials'].forEach(function (k) { if (st[k]) p.set(k, st[k]); });
    if (st.price === 'free') p.set('maxprice', 'free'); if (st.sort_by) p.set('sort_by', st.sort_by);
    Object.keys(extra).forEach(function (k) { p.set(k, extra[k]); }); return p;
  }
  function fetchRows(p, start, count) {
    p.set('start', start); p.set('count', count);
    function get(n) { return fetch('/search/results/?' + p.toString(), { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (t) { try { return JSON.parse(t); } catch (e) { if (n >= 4) throw new Error('the store is busy'); return new Promise(function (res) { setTimeout(res, 2500); }).then(function () { return get(n + 1); }); } }); }
    return get(0).then(function (j) {
      var doc = new DOMParser().parseFromString('<div>' + j.results_html + '</div>', 'text/html'); return { total: j.total_count || 0, rows: [].slice.call(doc.querySelectorAll('a.search_result_row')) };
    });
  }
  /* the store's search no longer filters by price range, so "Under / Over" is applied here on each result's own final price, scanning more results as pages need them */
  var PC = null, SCANMAX = 3000;
  function priceRows(p, my) {
    var a = st.price.split(','), lo = (parseFloat(a[0]) || 0) * 100, hi = a[1] ? parseFloat(a[1]) * 100 : Infinity, key = p.toString() + '|' + st.price, need = st.page * PER + 1;
    if (!PC || PC.key !== key) PC = { key: key, acc: [], pos: 0, done: false };
    var c = PC;
    function step() {
      if (c.done || c.acc.length >= need || my !== seq) return Promise.resolve();
      return fetchRows(p, c.pos, 100).then(function (r) {
        r.rows.forEach(function (row) { var b = row.querySelector('[data-price-final]'), v = b ? +b.getAttribute('data-price-final') : NaN; if (v > 0 && v >= lo && v <= hi) c.acc.push(row); });
        c.pos += r.rows.length; if (!r.rows.length || c.pos >= r.total || c.pos >= SCANMAX) c.done = true;
        return step();
      });
    }
    return step().then(function () { return { rows: c.acc.slice((st.page - 1) * PER, st.page * PER), total: c.acc.length + (c.done ? 0 : 1), text: c.acc.length + (c.done ? '' : '+') }; });
  }
  function load() {
    var my = ++seq; resEl.innerHTML = '<div class="loading">Loading...</div>';
    var p = baseParams(), usePrice = st.price && st.price !== 'free';
    var go = usePrice ? priceRows(p, my) : fetchRows(p, (st.page - 1) * PER, PER).then(function (r) { return { rows: r.rows, total: r.total, text: String(r.total) }; });
    go.then(function (r) {
      if (my !== seq) return; total = r.total; var rows = r.rows;
      var from = rows.length ? (st.page - 1) * PER + 1 : 0, to = (st.page - 1) * PER + rows.length;
      root.querySelector('.results_description').textContent = st.term || 'all';
      root.querySelector('.search_pagination_left').textContent = 'showing ' + from + ' - ' + to + ' of ' + r.text;
      var pr = root.querySelector('.search_pagination_right'); pr.innerHTML = pager();
      resEl.innerHTML = rows.map(rowHtml).join('') || '<div class="loading">No results match your search.</div>';
      var hs = document.getElementById('st10hdr'); if (hs) hs.style.display = '';
      window.__st11g ? window.__st11g.tok('search') : (window.__st11q = (window.__st11q || []).concat('search'));
    }).catch(function (e) { window.__st11g ? window.__st11g.tok('search') : (window.__st11q = (window.__st11q || []).concat('search')); resEl.innerHTML = '<div class="loading">The search failed. Try again. (' + esc(e && e.message) + ')</div>'; });
  }
  function build() {
    var host = document.getElementById('responsive_page_template_content'), nav = document.getElementById('st11nav');
    if (!host || !nav) return false;
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    root = document.createElement('div'); root.id = 'st10';
    root.innerHTML = '<div class="search_rule"></div><div class="search_controls" id="default_search_controls"></div><div id="advanced_search_toggle"><div class="search_rule"></div><div style="float:right"><a class="adv_toggle">Advanced search</a></div><div style="clear:right"></div></div><div id="advanced_search_ctn" style="display:none"><div class="search_controls" id="advanced_search_controls"></div></div>' +
      '<h2 class="results_description">all</h2><div class="search_pagination"><div class="search_pagination_left"></div><div class="search_pagination_right"></div></div>' +
      '<div id="search_header" id="st10hdr"><div class="col search_price">Price</div><div class="col search_type">Type</div><div class="col search_metascore">User reviews</div><div class="col search_released">Released</div><div class="search_name">Title</div></div><div id="search_results"></div>';
    nav.parentNode.insertBefore(root, nav.nextSibling); resEl = root.querySelector('#search_results');
    var def = root.querySelector('#default_search_controls');
    var ctl = document.createElement('div'); ctl.className = 'control'; ctl.innerHTML = '<input type="text" class="text" id="st10term" placeholder="enter search term" maxlength="64">'; ctl.firstChild.value = st.term; def.appendChild(ctl);
    def.appendChild(dselect('category1', CATS, 'category1')); def.appendChild(dselect('os', OSES, 'os'));
    var btn = document.createElement('div'); btn.className = 'search_button'; btn.innerHTML = '<input type="button" class="search_button" value="Search">'; def.appendChild(btn);
    var adv = root.querySelector('#advanced_search_controls'), ctn = root.querySelector('#advanced_search_ctn'), tgw = root.querySelector('#advanced_search_toggle');
    var hd0 = document.createElement('div'); hd0.innerHTML = '<div class="control">Advanced Search Options</div><div class="control">&nbsp;</div><div class="control" style="text-align:right"><a class="adv_hide">Hide advanced search</a></div><div style="clear:left"></div>'; adv.appendChild(hd0);
    var cDev = dselect('developer', [['', 'Developer']], 'developer'), cPub = dselect('publisher', [['', 'Publisher']], 'publisher'), cTag = dselect('tags', GENRES, 'tags');
    adv.appendChild(cDev); adv.appendChild(cTag); adv.appendChild(dselect('category2', CAT2, 'category2'));
    var br = document.createElement('div'); br.style.clear = 'left'; adv.appendChild(br);
    adv.appendChild(cPub); adv.appendChild(dselect('price', PRICES, 'price')); adv.appendChild(dselect('metascore', METAS, 'metascore'));
    var br2 = document.createElement('div'); br2.style.clear = 'left'; adv.appendChild(br2);
    var sp = document.createElement('div'); sp.className = 'control'; sp.innerHTML = '<label style="font-size:12px;color:#b0aeac;cursor:pointer"><input type="checkbox" id="st10sp" style="vertical-align:middle;margin:0 6px 0 0"> Special offers only</label>'; sp.querySelector('input').checked = !!st.specials; adv.appendChild(sp);
    LISTS.then(function (L) { cDev._set([['', 'Developer']].concat((L.developer || []).map(function (n) { return [n, n]; }))); cPub._set([['', 'Publisher']].concat((L.publisher || []).map(function (n) { return [n, n]; }))); });
    if (st.tags && !GENRES.some(function (o) { return o[0] === st.tags; })) fetch('/tagdata/populartags/english').then(function (r) { return r.json(); }).then(function (a) { var m = a.filter(function (x) { return String(x.tagid) === st.tags; })[0]; if (m) cTag._rename(st.tags, m.name); }).catch(function () { });
    function showAdv(on) { ctn.style.display = on ? 'block' : 'none'; tgw.style.display = on ? 'none' : ''; }
    if (st.tags || st.category2 || st.developer || st.publisher || st.metascore || st.price || st.specials) showAdv(true);
    tgw.querySelector('.adv_toggle').onclick = function () { showAdv(true); }; adv.querySelector('.adv_hide').onclick = function () { showAdv(false); };
    var doSearch = function () { st.term = root.querySelector('#st10term').value.trim(); st.specials = root.querySelector('#st10sp').checked ? '1' : ''; st.page = 1; load(); };
    root.querySelector('input.search_button').onclick = doSearch;
    root.querySelector('#st10term').onkeydown = function (e) { if (e.key === 'Enter') doSearch(); };
    root.querySelector('#st10sp').onchange = doSearch;
    root.querySelector('.search_pagination_right').onclick = function (e) { var a = e.target.closest('a[data-p]'); if (!a) return; st.page = +a.getAttribute('data-p'); load(); window.scrollTo(0, 0); };
    var hd = root.querySelector('#search_header'); hd.onclick = function (e) { var c = e.target.closest('.col,.search_name'); if (!c) return; var m = { 'search_price': 'Price_ASC', 'search_released': 'Released_DESC', 'search_metascore': 'Reviews_DESC', 'search_name': 'Name_ASC' }, k = Object.keys(m).filter(function (x) { return c.classList.contains(x); })[0]; if (k) { st.sort_by = m[k]; st.page = 1; load(); } };
    document.addEventListener('click', function () { [].forEach.call(root.querySelectorAll('.dropcontainer.open'), function (d) { d.classList.remove('open'); }); });
    load(); return true;
  }
  var t = 0; (function go() { if (!build() && t++ < 150) setTimeout(go, 150); })();
})();
