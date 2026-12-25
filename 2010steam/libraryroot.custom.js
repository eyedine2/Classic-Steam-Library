// Collection Panel repositioned beneath linkssection, by shadow

const h = '.YK98R-ezaSU-.Panel'
const i = 'i9KcRmbfbvg-'
const n = '._7f4Zwi0wQiQ-.Panel'
new MutationObserver((mo) => {
	mo.forEach(function(m) {
		m.addedNodes.forEach(function() {
			const c = document.querySelector(h)
			if (!c || !c.parentNode) return
			if (c.parentNode.classList.contains(i)) { const t = document.querySelector(n); if (t) t.append(c) }
		});
	});
}).observe(document.body, { childList: true, subtree: true });

// Friends count near friends button, by ricewind012

if (document.title == 'Steam') {
	const {
		friendStore,
		LocalizationManager,
	} = window.opener;
	const ONLINE_STRING_TOKEN = 'Menu_Status_Online';
	const friendsUpdateInterval = getComputedStyle(document.documentElement)
		.getPropertyValue('--friends-update-interval');

	document.body.style.setProperty(
		'--' + ONLINE_STRING_TOKEN,
		'"' + LocalizationManager.LocalizeString('#' + ONLINE_STRING_TOKEN) + '"'
	);

	function updateFriendsCount() {
		const friendsOnline = friendStore.m_FriendsUIFriendStore.online_friends.length

		document.body.style.setProperty('--friends-online-count', '"' + friendsOnline + '"');
	}

	// wait a bit for chat to load
	setTimeout(() => {
		updateFriendsCount();
	}, 1_500);

	setInterval(() => {
		updateFriendsCount();
	}, friendsUpdateInterval * 1_000);
}

// Library views of the 2010 client: Details (the normal two-pane view, default), List (columns) and Grid (with the zoom slider), chosen with the VIEW buttons.
(function () {
  if (document.title !== 'Steam' || !window.opener) return;
  var op = window.opener, VK = 'st11_view', ZK = 'st11_zoom', SK = 'st11_sort';
  function sec() { return window.__st11src || 'games'; }
  function loadView() { var v = localStorage.getItem(VK + '_' + sec()); return v === 'grid' || v === 'list' ? v : ''; }  // '' = the normal game page layout
  var view = loadView(), zoom = Math.max(240, +localStorage.getItem(ZK) || 240), sort = (localStorage.getItem(SK) || 'name:1').split(':');
  var sortKey = sort[0], sortDir = +sort[1] || 1, sel = 0, bar, box;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function games() {
    try {
      if (window.__st11src === 'media' || window.__st11src === 'tools') { var s = []; (window.__st11src === 'tools' ? ['type-tools'] : ['type-music', 'type-software', 'type-videos']).forEach(function (k) { var cc = op.collectionStore.appTypeCollectionMap.get(k); if (cc) s = s.concat(Array.from(cc.allApps.values ? cc.allApps.values() : cc.allApps)); }); return s; }
      var v = op.collectionStore.allGamesCollection.visibleApps; return Array.from(v.values ? v.values() : v);
    } catch (e) { return []; }
  }
  function when(t) {
    if (!t) return '';
    var d = new Date(t * 1000), n = new Date(), s = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime(), x = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    if (x === s) return 'Today'; if (x === s - 864e5) return 'Yesterday';
    return (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear();
  }
  // artwork: the list uses the small 184x69 capsule shown at 120x45; the grid keeps the header's 460x215 shape at every zoom, so it uses the 460x215 library header
  // each image tries its sources in turn: the local copy named in the app's overview, the store CDN, then the local library_header
  function cdn(a, f) { return 'https://cdn.akamai.steamstatic.com/steam/apps/' + a.appid + '/' + f; }
  function localHeader(a) { return '/assets/' + a.appid + '/' + (a.header_filename || 'library_header.jpg') + (a.rt_store_asset_mtime ? '?c=' + a.rt_store_asset_mtime : ''); }
  function capsule(a) { return [cdn(a, 'capsule_184x69.jpg'), localHeader(a), cdn(a, 'header.jpg')]; }
  function header(a) { return a.header_filename ? [localHeader(a), cdn(a, 'header.jpg')] : [cdn(a, 'header.jpg'), localHeader(a)]; }
  function img(l, name, a) { return '<img loading="lazy" data-id="' + (a ? a.appid : 0) + '" data-icon="' + (a && a.icon_hash ? a.icon_hash : '') + '" data-name="' + esc(name || '') + '" src="' + l[0] + '" data-fb=\'' + JSON.stringify(l.slice(1)).replace(/'/g, '%27') + '\' onerror="var l=JSON.parse(this.getAttribute(\'data-fb\')||\'[]\'),n=l.shift();if(n){this.setAttribute(\'data-fb\',JSON.stringify(l).replace(/\'/g,\'%27\'));this.src=n}else{window.__st11ph(this)}">'; }
  // tile without art (the 2014 grid's load-failed layout): one of four textured tiles, the name centred, the game's icon in its frame; the list uses the four list placeholders
  window.__st11ph = function (im) {
    var id = +im.getAttribute('data-id') || 0, nm = im.getAttribute('data-name') || '', hash = im.getAttribute('data-icon'), d = document.createElement('div');
    if (im.closest('.st11r')) { d.className = 'st11ph l l' + (id % 4); d.textContent = nm; im.replaceWith(d); return; }
    d.className = 'st11ph g g' + (id % 4);
    d.innerHTML = '<span class="nm"></span>' + (hash ? '<i class="fr"><img></i>' : '');
    d.querySelector('.nm').textContent = nm;
    var ic = d.querySelector('img');
    if (ic) { var u = ['https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/' + id + '/' + hash + '.jpg', '/assets/' + id + '/' + hash + '.jpg']; ic.onerror = function () { var n = u.shift(); if (n) ic.src = n; else ic.parentNode.remove(); }; ic.src = u.shift(); }
    im.replaceWith(d);
  };
  function open(a) { localStorage.setItem('st11_last', a.appid); localStorage.setItem('st11_last_' + sec(), a.appid); try { op.SteamUIStore.Navigate('/library/app/' + a.appid); } catch (e) { } }
  function sorted() {
    var q = (document.getElementById('st11q') || {}).value || '';
    var sh = window.__st11show | 0;
    var rp = sh === 1 && sec() === 'games';  // "Recently played" only narrows Games: Steam's own Media and Tools lists ignore it, and tools/media are never "played", so it emptied them
    var l = games().filter(function (a) { return a.appid && (sh !== 2 || a.installed) && (!rp || a.rt_last_time_played) && (!q || String(a.display_name).toLowerCase().indexOf(q.toLowerCase()) >= 0); });
    l.sort(function (a, b) {
      var r; if (rp) return (b.rt_last_time_played || 0) - (a.rt_last_time_played || 0);
      if (sortKey === 'meta') r = (a.metacritic_score || 0) - (b.metacritic_score || 0);
      else if (sortKey === 'last') r = (a.rt_last_time_played || 0) - (b.rt_last_time_played || 0);
      else r = String(a.sort_as || a.display_name).localeCompare(String(b.sort_as || b.display_name));
      return r * sortDir || String(a.sort_as).localeCompare(String(b.sort_as));
    });
    return l;
  }
  function renderList(l) {
    var h = '<div class="st11h"><div class="c0"></div>' + [['name', 'Games'], ['fav', '<i class="star"></i>'], ['cloud', '<i class="cloud"></i>'], ['', 'Status'], ['meta', 'Metascore'], ['last', 'Last played']].map(function (c) { return '<div class="' + (c[0] === 'name' || c[0] === 'meta' || c[0] === 'last' ? 'sortable' : '') + '" data-k="' + c[0] + '">' + c[1] + (c[0] === sortKey && sortKey !== 'fav' ? (sortDir > 0 ? ' \u25B2' : ' \u25BC') : '') + '</div>'; }).join('') + '<b class="plus">+</b></div>';
    box.innerHTML = h + l.map(function (a) {
      return '<div class="st11r' + (a.appid === sel ? ' on' : '') + '" data-id="' + a.appid + '"><div class="t">' + img(capsule(a), a.display_name, a) + '</div><div class="n">' + esc(a.display_name) + '</div><div></div><div></div><div class="s">' + (a.installed ? 'Ready to play' : 'Not installed') + '</div><div class="m">' + (a.metacritic_score || '') + '</div><div class="l">' + when(a.rt_last_time_played) + '</div></div>';
    }).join('');
    [].forEach.call(box.querySelectorAll('.sortable'), function (c) { c.onclick = function () { var k = c.getAttribute('data-k'); if (k === sortKey) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'name' ? 1 : -1; } localStorage.setItem(SK, sortKey + ':' + sortDir); render(); }; });
    [].forEach.call(box.querySelectorAll('.st11r'), function (r) { var a = l.filter(function (x) { return String(x.appid) === r.getAttribute('data-id'); })[0]; r.onclick = function () { sel = a.appid; [].forEach.call(box.querySelectorAll('.st11r.on'), function (o) { o.classList.remove('on'); }); r.classList.add('on'); }; r.ondblclick = function () { open(a); }; });
  }
  function renderGrid(l) {
    var w = zoom, hgt = Math.round(w * 215 / 460);
    box.style.setProperty('--gw', w + 'px'); box.style.setProperty('--gh', hgt + 'px');
    box.innerHTML = '<div class="st11g">' + l.map(function (a) { return '<div class="st11i" data-id="' + a.appid + '" title="' + esc(a.display_name) + '"><i class="sh"></i><div class="pic">' + img(header(a), a.display_name, a) + '</div><div class="bar"><a class="pl' + (a.installed ? '' : ' in') + '">' + (a.installed ? 'Play' : 'Install') + '</a><b>|</b><a class="dt">Details</a></div></div>'; }).join('') + '</div>';
    [].forEach.call(box.querySelectorAll('.st11i'), function (r) {
      var a = l.filter(function (x) { return String(x.appid) === r.getAttribute('data-id'); })[0];
      r.onclick = function () { open(a); };
      r.querySelector('.pl').onclick = function (e) { e.stopPropagation(); try { if (a.installed) op.SteamClient.Apps.RunGame(String(a.appid), '', -1, 100); else op.SteamClient.Installs.OpenInstallWizard([a.appid]); } catch (x) { } };
      r.querySelector('.dt').onclick = function (e) { e.stopPropagation(); open(a); };
    });
  }
  function render() {
    if (!box) return;
    var l = sorted(); if (!l.length) { box.innerHTML = ''; setTimeout(function () { if (box && box.isConnected && !box.firstChild) render(); }, 1000); return; }
    box.className = 'st11view ' + view; box.id = 'st11view'; var st = box.scrollTop;
    if (view === 'list') renderList(l); else renderGrid(l);
    box.scrollTop = st;
  }
  // 2010 behaviour: there are only List and Grid buttons. The library home shows the chosen view; opening a game shows its page and leaves both buttons unselected;
  // pressing a button goes back to the home with that view. The buttons exist only while the Library tab is showing.
  function setView(v) {
    view = v; localStorage.setItem(VK + '_' + sec(), v);
    try { if (path() !== '/library/home') op.SteamUIStore.Navigate('/library/home'); } catch (e) { }
    sync();
  }
  function sync() {
    var frame = document.querySelector('.HlxcAb-IEBU-'), shown = !!frame && frame.getBoundingClientRect().width > 0 && frame.offsetParent !== null;
    document.body.classList.toggle('st11lib', shown);
    var home = shown && !!view && path() === '/library/home';
    [].forEach.call(bar.querySelectorAll('button[data-v]'), function (b) { b.classList.toggle('on', home && b.getAttribute('data-v') === view); });
    bar.classList.toggle('grid', home && view === 'grid');
    document.body.classList.toggle('st11home', home);
    if (!home) { if (box) { box.remove(); box = null; } return; }
    if (!box || box.parentNode !== frame) { if (box) box.remove(); box = el('div', 'st11view ' + view); box.id = 'st11view'; frame.appendChild(box); render(); }
    else if (box.className.indexOf(view) < 0) { render(); }
  }
  bar = el('div', null, '<span class="zl">ZOOM</span><input type="range" id="st11zoom" min="240" max="460" step="2"><span class="vl">VIEW</span><input type="text" id="st11q" placeholder="Search" spellcheck="false"><button class="sb" title="Search"><i class="s"></i></button>' +
    '<button data-v="list" title="List View"><i class="l"></i></button><button data-v="grid" title="Grid View"><i class="g"></i></button>');
  bar.id = 'st11bar'; document.body.appendChild(bar);
  var z = bar.querySelector('#st11zoom'); z.value = zoom;
  z.oninput = function () { zoom = +z.value; localStorage.setItem(ZK, zoom); if (box && view === 'grid') { box.style.setProperty('--gw', zoom + 'px'); box.style.setProperty('--gh', Math.round(zoom * 215 / 460) + 'px'); } };
  [].forEach.call(bar.querySelectorAll('button[data-v]'), function (b) { b.onclick = function () {
      var v = b.getAttribute('data-v');
      if (b.classList.contains('on')) {  // pressing the selected view button again leaves the view: back to the game last opened (or the first game)
        view = ''; localStorage.setItem(VK + '_' + sec(), '');
        var t = target(); if (t) try { op.SteamUIStore.Navigate(t); } catch (e) { }
        sync(); return;
      }
      setView(v);
    }; });
  window.__st11render = function () { if (box) render(); };
  // Remember the last Library page: pressing the Library tab from elsewhere returns to the last game page, or to the list/grid home if that was last shown.
  var LK = 'st11_lastloc', prev = '';
  function path() { try { return op.MainWindowBrowserManager.m_history.location.pathname || ''; } catch (e) { return ''; } }
  // which section an app belongs to (by Steam's own type collections): the page open when a heading is pressed may belong to another section
  function kindOf(id) {
    try {
      var m = op.collectionStore.appTypeCollectionMap;
      var inC = function (k) { var c = m.get(k); if (!c) return false; var s = c.allApps; if (s.has) return s.has(+id) || s.has(String(id)); return Array.from(s).some(function (x) { return String(x.appid) === String(id); }); };
      if (inC('type-tools')) return 'tools';
      if (inC('type-music') || inC('type-software') || inC('type-videos')) return 'media';
    } catch (e) { }
    return 'games';
  }
  function pageKind(p) { var m = /^\/library\/app\/(\d+)/.exec(p); return m ? kindOf(m[1]) : sec(); }
  function target() {
    var s = sec(); if (s === 'games') { var l = localStorage.getItem(LK + sec()); if (l && l.indexOf('/library/app/') === 0 && kindOf(l.split('/')[3]) === 'games') return l; }
    var id = +localStorage.getItem('st11_last_' + s); if (id && kindOf(id) !== s) id = 0;  // a page saved under the wrong section by the old bug is ignored
    id = id || (sorted()[0] || {}).appid; return id ? '/library/app/' + id : '';
  }
  // called when a heading is chosen: open that section in its remembered view, or on its last game page when no view is selected
  window.__st11enter = function () {
    view = loadView(); var p = path();
    if (sec() === 'games' && p.indexOf('/library/app/') === 0 && pageKind(p) === 'games') { sync(); return; }  // a tool's or media page left open does not count as the games page
    function go(n) { var t = view ? '/library/home' : target(); if (!t && n < 10) { setTimeout(function () { go(n + 1); }, 300); return; } try { op.SteamUIStore.Navigate(t || '/library/home'); } catch (e) { } sync(); }
    go(0);
  };
  setInterval(function () {
    var p = path(); if (!p || p === prev) return;
    var was = prev; prev = p;
    var lib = p.indexOf('/library/app/') === 0 || p === '/library/home';
    if (p.indexOf('/library/app/') === 0) localStorage.setItem('st11_last_' + pageKind(p), p.split('/')[3]);
    if (p === '/library/home' && !window.__st11skip) {
      if (!view) { var t = target(); if (t) { try { op.SteamUIStore.Navigate(t); } catch (e) { } return; } prev = ''; return; }
      if (was.indexOf('/library') !== 0) {
        var s = localStorage.getItem(LK + sec());
        if (s && s.indexOf('/library/app/') === 0) { try { op.SteamUIStore.Navigate(s); } catch (e) { } return; }
      }
    }
    if (lib) localStorage.setItem(LK + pageKind(p), p);
  }, 150);
  sync();
  new MutationObserver(function () { clearTimeout(sync.t); sync.t = setTimeout(sync, 60); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
})();

// Game page: the artwork is drawn by this script as its own layers in the library frame, which Steam never rebuilds (it rebuilds the whole page, art container included, on every
// game switch - anything inside it blinks out). Steam's own art image is hidden: it still loads and tells us which file to show. Each layer copies the theme's soft-edge mask,
// the page's solid background is made see-through while a layer is shown (CSS: .st11art), the new art is decoded first and then cross-faded over the old one.
(function () {
  if (document.title !== 'Steam') return;
  var cur = null, curSrc = '', tmr = 0, geo = null;
  var KEYS =['webkitMaskImage', 'webkitMaskComposite', 'webkitMaskSize', 'webkitMaskPosition', 'webkitMaskRepeat', 'webkitMaskClip', 'webkitMaskOrigin', 'filter', 'mixBlendMode', 'borderRadius', 'objectFit', 'objectPosition'];
  function real() { return document.querySelector('img.oAbYPcN6xMk-:not(.EqH7klwhYE0-)'); }
  function frameEl() { return document.querySelector('.HlxcAb-IEBU-'); }
  function clear() { [].forEach.call(document.querySelectorAll('[data-st11]'), function (n) { n.remove(); }); cur = null; curSrc = ''; var f = frameEl(); if (f) f.classList.remove('st11art'); }
  function put(c) { if (geo) { c.style.left = geo.x + 'px'; c.style.top = geo.y + 'px'; c.style.width = geo.w + 'px';
    // art taller than the 1024x550 header box (a 4:3 screenshot as hero, e.g. Half-Life Deathmatch: Source) is cropped to that box instead of running down over the rest of the page
    var maxH = Math.round(geo.w * 550 / 1024); if (geo.h > maxH) { c.style.height = maxH + 'px'; c.style.objectFit = 'cover'; c.style.objectPosition = '50% 25%'; } else c.style.height = geo.h + 'px'; var t = c._t; if (t) { t.style.left = geo.x + 'px'; t.style.top = geo.y + 'px'; t.style.width = geo.w + 'px'; t.style.height = Math.round(geo.w * 550 / 1024) + 'px'; }
    // the art never leaves the pane: whatever is taller than the frame (short windows, tall art) is clipped at the frame's bottom edge, above the grey bar
    var fr = frameEl(), fh = fr ? fr.clientHeight : 0;
    if (fh) [c, t].forEach(function (n) { if (!n) return; var h = parseFloat(n.style.height) || 0, cut = Math.max(0, Math.ceil(geo.y + h - fh)); n.style.clipPath = cut ? 'inset(0 0 ' + cut + 'px 0)' : ''; }); } }
  function rm(n) { if (n._t) n._t.remove(); n.remove(); }
  function fade(n, a, b) { n.animate([{ opacity: a }, { opacity: b }], { duration: 550, easing: 'ease-in-out', fill: 'forwards' }); if (n._t) n._t.animate([{ opacity: a }, { opacity: b }], { duration: 550, easing: 'ease-in-out', fill: 'forwards' }); }
  function sync() {
    var frame = frameEl(), img = real();
    if (!frame || !img) { if (cur && !sync.gone) sync.gone = setTimeout(function () { sync.gone = 0; if (!real() || !frameEl()) clear(); }, 900); return; }
    if (sync.gone) { clearTimeout(sync.gone); sync.gone = 0; }
    var src = img.getAttribute('src'); if (!src) return;
    var b = img.getBoundingClientRect(), f = frame.getBoundingClientRect(), cs = getComputedStyle(img);
    if (b.width > 50 && b.height > 50) geo = { x: b.left - f.left - frame.clientLeft, y: b.top - f.top - frame.clientTop, w: b.width, h: b.height };
    if (!img.dataset.st11hide) { img.dataset.st11hide = '1'; img.style.setProperty('visibility', 'hidden', 'important'); }
    frame.classList.add('st11art');
    if (src === curSrc && cur) { if (cur.parentElement !== frame) { frame.insertBefore(cur, frame.firstChild); if (cur._t) frame.insertBefore(cur._t, cur); } put(cur); return; }
    var c = document.createElement('img'); c.dataset.st11 = '1';
    KEYS.forEach(function (k) { if (cs[k]) c.style[k] = cs[k]; });
    c.style.cssText += ';position:absolute;max-width:none;pointer-events:none;opacity:0;will-change:opacity;transform:translateZ(0)';
    // 2014 game_details_header_<colour>.tga: the dark coloured base the art is masked onto (it is under the art, not a tint over it), cross-faded together with the art
    var t = document.createElement('div'); t.dataset.st11 = '1'; t.style.cssText = 'position:absolute;pointer-events:none;opacity:0;will-change:opacity;background:0 0 / 100% 100% no-repeat'; c._t = t;
    if (window.__st11pick) window.__st11pick(src, function (k) { if (k) t.style.backgroundImage = 'url("https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/images/gdtint_' + k + '.png?v=7")'; });
    put(c); c.src = src;
    var old = cur; cur = c; curSrc = src;
    frame.insertBefore(c, frame.firstChild); frame.insertBefore(t, c);
    function show() {
      if (cur !== c) { rm(c); return; }
      void c.offsetWidth; fade(c, 0, 1);  // Web Animations: not affected by the theme's CSS transition rules
      if (old && old !== cur) fade(old, 1, 0);  // the old art fades all the way out as the new one fades in
      setTimeout(function () { if (old && old !== cur) rm(old); }, 650);
    }
    if (c.decode) c.decode().then(show, show); else c.onload = show;
    setTimeout(function () { if (!c.getAnimations().length && cur === c) show(); }, 1500);
  }
  new MutationObserver(function () { cancelAnimationFrame(tmr); tmr = requestAnimationFrame(sync); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  window.addEventListener('resize', function () { cancelAnimationFrame(tmr); tmr = requestAnimationFrame(sync); });
  sync();
})();

// 2010 library search: the always-visible search field is gone; a magnifier next to VIEW opens a search box, which filters the game list in every view (and the game list in the sidebar).
(function () {
  if (document.title !== 'Steam') return;
  var t = setInterval(function () {
    var bar = document.getElementById('st11bar'), q = document.getElementById('st11q'); if (!bar || !q) return; clearInterval(t);
    var sb = bar.querySelector('.sb');
    function native() { return document.querySelector('.jMO7czlJARs- input'); }
    function push() {
      var n = native(); if (n) { var set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(n, q.value); n.dispatchEvent(new Event('input', { bubbles: true })); }
      if (window.__st11render) window.__st11render();
    }
    sb.onclick = function () { var open = bar.classList.toggle('search'); if (open) q.focus(); else { q.value = ''; push(); } };
    q.oninput = function () { var s = q.selectionStart; push(); [0, 30, 120].forEach(function (d) { setTimeout(function () { if (bar.classList.contains('search') && document.activeElement !== q) { q.focus(); try { q.setSelectionRange(s, s); } catch (e) {} } }, d); }); };
    q.onkeyup = q.onkeypress = function (e) { e.stopPropagation(); };
    q.onkeydown = function (e) { e.stopPropagation(); if (e.key === 'Escape') { q.value = ''; bar.classList.remove('search'); push(); } };
  }, 500);
})();

// 2010 library headings: GAMES / MEDIA / TOOLS / DOWNLOADS under the LIBRARY tab replace the category dropdown and the bottom Manage Downloads button.
(function () {
  if (document.title !== 'Steam' || !window.opener) return;
  var op = window.opener, active = 'games', bar, guard = 0;
  function setFilter(opt) { try { [0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384].forEach(function (k) { op.uiStore.SelectCollectionsAppFilterOption(0, k, false); }); op.uiStore.SelectCollectionsAppFilterOption(0, opt, true); } catch (e) { } }  // option ids are Steam's app-type flags: 1 games, 4 tools, 8192 soundtracks
  function go(which) {
    active = which; window.__st11src = which === 'media' ? 'media' : which === 'tools' ? 'tools' : 'games';
    if (which === 'games') { setFilter(1); if (window.__st11enter) window.__st11enter(); }
    else if (which === 'tools') { setFilter(4); if (window.__st11enter) window.__st11enter(); }
    else if (which === 'media') { setFilter(8192); if (window.__st11enter) window.__st11enter(); }
    else if (which === 'downloads') { guard = Date.now() + 2000; try { op.SteamUIStore.Navigate('/library/downloads'); } catch (e) { } }
    mark(); if (window.__st11render) window.__st11render();
  }
  function mark() { [].forEach.call(bar.querySelectorAll('a'), function (a) { a.classList.toggle('on', a.getAttribute('data-k') === active); }); }
  function libraryTab() {
    var e = [].filter.call(document.querySelectorAll('._7Ncqx72nJZs-'), function (x) { return /^library$/i.test(x.textContent.trim()); })[0];
    var p = ''; try { p = op.MainWindowBrowserManager.m_history.location.pathname || ''; } catch (x) { }
    return /^\/library/.test(p);
  }
  window.__st11gosub = go;
  bar = document.createElement('div'); bar.id = 'st11sub';
  bar.innerHTML = '<a data-k="games">Games</a><a data-k="media">Media</a><a data-k="tools">Tools</a><a data-k="downloads">Downloads</a>';
  document.body.appendChild(bar);
  [].forEach.call(bar.querySelectorAll('a'), function (a) { a.onclick = function () { go(a.getAttribute('data-k')); }; });
  mark();
  var prev = 'games';
  setInterval(function () {
    document.body.classList.toggle('st11sub', libraryTab());
    var p = ''; try { p = op.MainWindowBrowserManager.m_history.location.pathname || ''; } catch (e) { }
    var dl = /^\/library\/downloads/.test(p);
    if (dl && active !== 'downloads') { prev = active; active = 'downloads'; mark(); }
    else if (!dl && active === 'downloads' && Date.now() > guard) { active = prev || 'games'; mark(); }
  }, 300);
})();
// 2010 SHOW dropdown above the left sidebar: All Games / Recently Played / Ready to Play. It drives Steam's own two toggle buttons (sort by recent, ready to play), which stay hidden.
(function () {
  if (document.title !== 'Steam' && document.title !== 'Steam Games List') return;
  var opts = [['All Games', 0, 0, 1], ['Recently Played', 1, 0, 1], ['Installed', 0, 1, 1], ['Media', 0, 0, 8192], ['Tools', 0, 0, 4]], smApplied, dd = document.createElement('div'), menu = document.createElement('div');
  dd.id = 'st11show'; dd.innerHTML = '<span class="sl">SHOW</span><span class="sv"></span><i></i>';
  menu.id = 'st11showmenu'; menu.innerHTML = opts.map(function (o, i) { return '<div data-i="' + i + '">' + o[0] + '</div>'; }).join('');
  document.body.appendChild(dd); document.body.appendChild(menu);
  function btns() { return [].slice.call(document.querySelectorAll('.TBGS58hoGt8- ._7U251swWt7s-')); }
  function state() { var b = btns(); return b.length < 2 ? null : [+b[0].classList.contains('RQcpt2-HN6o-'), +b[1].classList.contains('RQcpt2-HN6o-')]; }
  var idx = +localStorage.getItem('st11_show') || 0; window.__st11show = idx;
  function cur() { return idx; }
  function refresh() {
    // Small Mode: the 2014 mini games list had its filter menu as a plain button (ALL GAMES / RECENT / INSTALLED) with no SHOW label
    var small = document.documentElement.classList.contains('st11small'), nm = function (k) { return small && k === 1 ? 'Recent' : opts[k][0]; };
    // Media and Tools are only in the Small Mode menu (the big window has the GAMES / MEDIA / TOOLS headings); leaving Small Mode goes back to All Games
    if (!small && idx > 2) { idx = 0; window.__st11show = 0; localStorage.setItem('st11_show', 0); }
    if (!small) smApplied = undefined;
    else if (smApplied !== opts[idx][3]) {  // the mini list follows Steam's app-type filter (1 games, 4 tools, 8192 soundtracks)
      try { var uo = window.opener.uiStore; [0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384].forEach(function (k) { uo.SelectCollectionsAppFilterOption(0, k, false); }); uo.SelectCollectionsAppFilterOption(0, opts[idx][3], true); smApplied = opts[idx][3]; } catch (e) { }
    }
    dd.querySelector('.sv').textContent = nm(idx).toUpperCase(); [].forEach.call(menu.children, function (c, k) { c.classList.toggle('on', k === idx); c.textContent = nm(k); c.style.display = (k > 2 && !small) ? 'none' : ''; });
    var s = state(), b = btns();  // keep Steam's own two toggles in step with the choice (they filter the sidebar list)
    if (s && !refresh.busy && (s[0] !== opts[idx][1] || s[1] !== opts[idx][2])) { refresh.busy = 1; if (s[0] !== opts[idx][1]) b[0].click(); if (s[1] !== opts[idx][2]) b[1].click(); setTimeout(function () { refresh.busy = 0; }, 600); }
  }
  function pick(i) { idx = i; window.__st11show = i; window.__st11pickAt = Date.now(); localStorage.setItem('st11_show', i); menu.classList.remove('open'); refresh(); if (window.__st11render) window.__st11render(); }
  dd.onclick = function (e) { e.stopPropagation(); var r = dd.getBoundingClientRect(); menu.style.left = r.left + 'px'; menu.style.top = (r.bottom + 2) + 'px'; menu.classList.toggle('open'); refresh(); };
  menu.onclick = function (e) { var t = e.target.closest('[data-i]'); if (t) pick(+t.getAttribute('data-i')); };
  document.addEventListener('click', function () { menu.classList.remove('open'); });
  setInterval(refresh, 500); refresh();
})();

/* 2010 web buttons: reload, stop and home (the 2010 toolbar had no globe). Own elements, because Steam removes its reload button while a page loads */
(function () {
  var op = window.opener;
  function mm() { try { return op.MainWindowBrowserManager; } catch (e) { return null; } }
  function homeUrl() {
    var m = mm(); if (!m) return 'https://store.steampowered.com/';
    var t = m.m_lastActiveTab;
    if (t === 'store') return 'https://store.steampowered.com/';
    if (t === 'community') return 'https://steamcommunity.com/';
    try { return new URL(m.m_URL).origin + '/'; } catch (e) { return 'https://store.steampowered.com/'; }
  }
  var defs = [
    ['st11wb_reload', 'Reload', function (m) { m.Reload(); }],
    ['st11wb_stop', 'Stop', function (m) { m.m_browser.LoadURL('javascript:window.stop()'); }],
    ['st11wb_home', 'Home', function (m) { m.LoadURL(homeUrl()); }]
  ];
  function sync() {
    var bar = document.querySelector('._2qaCGzBcyVI-');
    defs.forEach(function (d) {
      var e = document.getElementById(d[0]);
      if (!bar) { if (e) e.remove(); return; }
      if (!e) {
        e = document.createElement('div'); e.id = d[0]; e.title = d[1];
        e.onclick = function () { var m = mm(); try { if (m) d[2](m); } catch (x) { } };
        bar.appendChild(e);
      }
    });
  }
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
  sync();
})();
/* 2014 hover menus (SuperNavMenu): entries read from the 2014 client's #steam_subnav_* strings in SteamUI.dll, look from steam.styles (carbon dd_texture, black edge, 14px uppercase items, hover colour 84,146,205) */
(function () {
  if (document.title !== 'Steam' || !window.opener) return;
  var op = window.opener, S = 'https://store.steampowered.com/', C = 'https://steamcommunity.com/', M = C + 'my/';
  // entries and addresses are those of Steam's own hover menus (read from them and each item's address checked by clicking it); Library has the 2010 headings instead of Home / Collections / Downloads
  var ME = C + 'my/', SID = ''; try { SID = op.App.m_CMInterface.steamid.ConvertTo64BitString(); } catch (e) { }
  var menus = {
    store: [['Featured', S], ['Discovery Queue', S + 'explore/'], ['Wishlist', S + 'wishlist/'], ['Personal Calendar', S + 'personalcalendar/'], ['Points Shop', S + 'points/shop/'], ['News', S + 'news/'], ['Charts', S + 'charts/']],
    library: [['Games', 'lib:games'], ['Media', 'lib:media'], ['Tools', 'lib:tools'], ['Downloads', 'lib:downloads']],
    community: [['Home', C], ['Discussions', C + 'discussions/'], ['Workshop', C + 'workshop/'], ['Market', C + 'market/'], ['Broadcasts', C + '?subsection=broadcasts']],
    me: [['Activity', ME + 'home/'], ['Profile', ME], ['Friends', ME + 'friends/'], ['Groups', ME + 'groups/'], ['Content', ME + 'screenshots/'], ['Badges', ME + 'badges/'], ['Inventory', ME + 'inventory/'], ['Steam Replay', S + 'replay/' + (SID ? SID + '/' + (new Date().getFullYear() - (new Date().getMonth() < 11 ? 1 : 0)) : '')]]
  };
  var menu = document.createElement('div'), cur = null, hideT = 0;
  menu.id = 'st11nav'; document.body.appendChild(menu);
  function kind(t) { var s = (t.textContent || '').trim().toLowerCase(); return s === 'store' ? 'store' : s === 'library' ? 'library' : s === 'community' ? 'community' : s ? 'me' : null; }
  function show(tab, k) {
    keep(); if (cur === tab && menu.classList.contains('open')) return; cur = tab;
    menu.innerHTML = menus[k].map(function (m, i) { return '<div data-u="' + m[1] + '">' + m[0] + '</div>'; }).join('');
    var r = tab.getBoundingClientRect(); menu.style.left = Math.round(r.left - 8) + 'px'; menu.style.top = '66px'; menu.classList.add('open');
  }
  function hide() { if (hideT) return; hideT = setTimeout(function () { hideT = 0; menu.classList.remove('open'); cur = null; }, 350); }
  function keep() { clearTimeout(hideT); hideT = 0; }
  // the menu stays open while the pointer is anywhere in the tab, the menu, or the strip between them (decided by the pointer's position, not by which element is under it)
  function inside(e) {
    if (!cur || !menu.classList.contains('open')) return false;
    var a = cur.getBoundingClientRect(), m = menu.getBoundingClientRect(), x = e.clientX, y = e.clientY;
    var L = Math.min(a.left, m.left), R = Math.max(a.right, m.right);
    return (x >= a.left - 6 && x <= a.right + 6 && y >= a.top && y <= a.bottom + 8) || (x >= m.left - 2 && x <= m.right + 2 && y >= m.top - 2 && y <= m.bottom + 2) || (x >= L && x <= R && y >= a.bottom - 4 && y <= m.top + 4);
  }
  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest && e.target.closest('._7Ncqx72nJZs-');
    if (t && t.getBoundingClientRect().top < 80) { var k = kind(t); if (k) show(t, k); }
    else if (inside(e)) keep();
    else if (menu.classList.contains('open')) hide();
  });
  document.addEventListener('mousemove', function (e) { if (menu.classList.contains('open')) { if (inside(e)) keep(); else hide(); } });
  document.addEventListener('mouseleave', hide);
  menu.onclick = function (e) {
    var d = e.target.closest('[data-u]'); if (!d) return; var u = d.getAttribute('data-u'); menu.classList.remove('open'); cur = null;
    if (u.indexOf('lib:') === 0) {
      var k = u.slice(4);
      window.__st11skip = true; setTimeout(function () { window.__st11skip = false; }, 1500);
      if (window.__st11gosub) window.__st11gosub(k);
    } else { try { op.MainWindowBrowserManager.ShowURL(u); } catch (x) { } }
  };
})();
// clicks from the Library hover menu (its own window, see supernav_library.js)
(function () {
  if (document.title !== 'Steam' || !window.opener) return;
  var op = window.opener, bc; try { bc = new BroadcastChannel('st11nav'); } catch (e) { return; }
  bc.onmessage = function (e) {
    var k = e.data; if (!window.__st11gosub) return;
    window.__st11skip = true; setTimeout(function () { window.__st11skip = false; }, 1500);
    window.__st11gosub(k);
  };
})();

/* Video fullscreen: leaving it puts the window back in the state it was in BEFORE (windowed stays windowed, maximised is maximised again). Steam leaves fullscreen as a restored window and
   IsWindowMaximized reads false while in fullscreen, so the state is remembered from before. The window is no longer maximised and restored around every fullscreen (that added two more
   resizes while the video was changing size, which was part of the choppiness); the one correction left, re-maximising, waits until the window has stopped resizing. */
(function () {
  var inFs = false, wasMax = false, lastMax = false, lastResize = 0, dbg = (window.__fsdbg = []);
  function W() { return window.SteamClient && SteamClient.Window; }
  function isMax() { var w = W(); return Promise.resolve(w && w.IsWindowMaximized ? w.IsWindowMaximized() : false); }
  function isFull() { return innerWidth === screen.width && innerHeight === screen.height; }
  function track() { if (inFs || isFull()) return; isMax().then(function (m) { if (!inFs && !isFull()) lastMax = !!m; }); }
  function settle(n) {
    var w = W(); if (!w || !w.ToggleMaximize) return;
    if (Date.now() - lastResize < 350 && n < 20) return setTimeout(function () { settle(n + 1); }, 100);
    isMax().then(function (m) { if (!m) w.ToggleMaximize(); });
  }
  window.addEventListener('resize', function () {
    var full = isFull(); lastResize = Date.now();
    dbg.push([Date.now() % 100000, innerWidth, innerHeight, full, inFs, wasMax]); if (dbg.length > 20) dbg.shift();
    if (!full && !inFs) { track(); return; }
    if (full && !inFs) { inFs = true; wasMax = lastMax; }
    else if (!full && inFs) { inFs = false; if (wasMax) setTimeout(function () { settle(0); }, 200); }
  });
  setTimeout(track, 1500); setInterval(track, 4000);
})();

// the window must never scroll as a whole: when focus/scrollIntoView nudged the (overflow hidden) page, the whole UI sat a few pixels too high in its frame
document.addEventListener('scroll', function () {
	var d = document.documentElement;
	if (d.scrollTop || d.scrollLeft) { d.scrollTop = 0; d.scrollLeft = 0; }
	if (document.body && (document.body.scrollTop || document.body.scrollLeft)) { document.body.scrollTop = 0; document.body.scrollLeft = 0; }
}, true);

// Library > game page > Activity: news items open the themed (2010-2013 style) store news page in the Store tab instead of the modern full-screen event viewer
(function () {
	if (document.title !== 'Steam') return;
	function preview(el) {
		var k = Object.keys(el).filter(function (x) { return x.indexOf('__reactFiber') === 0; })[0];
		var f = k && el[k];
		while (f && !(f.memoizedProps && f.memoizedProps.preview)) f = f.return;
		return f && f.memoizedProps.preview;
	}
	function open(e) {
		if (e.type === 'keydown' && e.key !== 'Enter') return;
		var t = e.target && e.target.closest && e.target.closest('[role="button"]');
		if (!t || !t.closest('._7Ul8rpgfZss-')) return;
		var p; try { p = preview(t); } catch (x) { return; }
		var gid = p && (p.gid || p.gidAnnouncement), app = p && p.appid;
		var sc = [window.SteamClient, window.opener && window.opener.SteamClient].filter(function (c) { return c && c.URL; })[0];
		if (!gid || !app || !sc) return;
		e.stopImmediatePropagation(); e.preventDefault();
		sc.URL.ExecuteSteamURL('steam://openurl/https://store.steampowered.com/news/app/' + app + '/view/' + gid);
	}
	document.addEventListener('click', open, true);
	document.addEventListener('keydown', open, true);
})();

// Library game page accent colour, as in the 2014 client (CDetailsGamePage): the strongest of the red, green and blue channels, summed over the game's header art
// (1024x550), picks the red, green or blue heading colour and the matching tint over the art. With no art to measure the client cycled green, blue, red per page.
(function () {
	if (document.title !== 'Steam') return;
	var cache = {}, cycle = 0, shown = '', busy = 0, root = document.documentElement;
	function pick(url, cb) {
		if (cache[url]) return cb(cache[url]);
		var im = new Image();
		im.onload = function () {
			try {
				var c = document.createElement('canvas'); c.width = 1024; c.height = 550;
				var g = c.getContext('2d', { willReadFrequently: true }), s = Math.max(1024 / im.naturalWidth, 550 / im.naturalHeight);
				g.drawImage(im, 0, 0, im.naturalWidth * s, im.naturalHeight * s);
				var d = g.getImageData(0, 0, 1024, 550).data, r = 0, gr = 0, b = 0;
				for (var i = 0; i < d.length; i += 4) { r += d[i]; gr += d[i + 1]; b += d[i + 2]; }
				cache[url] = (r > gr && r > b) ? 'red' : (gr > b ? 'green' : 'blue');
			} catch (e) { cache[url] = ''; }
			cb(cache[url]);
		};
		im.onerror = function () { cache[url] = ''; cb(''); };
		im.src = url;
	}
	window.__st11pick = pick;
	function apply(k) {
		if (k === shown) return; shown = k;
		if (!k) { root.style.removeProperty('--HeaderColor'); root.style.removeProperty('--st11tint'); root.removeAttribute('data-st11acc'); return; }
		var K = k.charAt(0).toUpperCase() + k.slice(1);
		root.style.setProperty('--HeaderColor', 'var(--GameDetails' + K + '-master)');
		root.setAttribute('data-st11acc', k);
	}
	var last = '';
	function scan() {
		busy = 0;
		var hero = document.querySelector('img[src*="/libraryhero/"]');
		var page = document.querySelector('.aqfOaplliDM-');
		if (hero && hero.src) {
			if (hero.src === last) return; last = hero.src;
			pick(hero.src, function (k) { if (last === hero.src || !shown) apply(k || ['green', 'blue', 'red'][cycle++ % 3]); });
		} else if (page) {
			if (last === 'noart') return; last = 'noart'; apply(['green', 'blue', 'red'][cycle++ % 3]);
		} else { last = ''; apply(''); }
	}
	new MutationObserver(function () { if (!busy) { busy = 1; setTimeout(scan, 120); } }).observe(document.body, { childList: true, subtree: true });
	scan();
})();

// Library game page, middle column as the 2010 client laid it out (A Brand New Steam screenshots, strings and layouts from the 2014 client):
//  - headings: "Friends", "Achievements", "Screenshots", "Recent News", "Game Info"
//  - Friends: one list, "You have N Friends who play <game>", at most 12 slots (11 avatars and a "+N" tile), "View All Friends Who Play This Game"
//  - Achievements: "Locked achievements", "You have unlocked X/Y (Z%)", "View All Achievements"
//  - Recent News replaces Activity: the game's news (ISteamNews) as title, "date - feed", a 300 character excerpt and "Read More", then "View All News"
//  - Friends who have the game on their wishlist are kept as a second line under the friends row
//  - the game icon in the title, and the icon frame on grid tiles without art, follow the "Show game icons" setting (read from the client settings)
//  - Play box: "N MINUTES PLAYED" / "LAST PLAYED <date>" as in A Brand New Steam; the cloud status line moves into the tooltip of that text
//  - Game Info for games that are not installed. Notes, DLC, Trading Cards and the post box have no 2010 equivalent and are hidden; Workshop keeps one button, "Browse the Workshop".
(function () {
	if (document.title !== 'Steam') return;
	var ROOT = '.HXrEg6CEJKI-', SEC = '.LcjeGTqjtIs-', timer = 0, cache = {}, drawn = '';
	var HEAD = { 'friends who play': 'Friends', 'recordings and screenshots': 'Screenshots', 'steam workshop': 'Workshop' }, GONE = ['notes', 'dlc', 'additional content', 'trading cards'];
	var BTNCLS = 'd3J8HVSgp8Y- X7iFWcf0VTY- DialogButton _DialogLayout Secondary';
	function fib(el) { var k = Object.keys(el).filter(function (x) { return x.indexOf('__reactFiber') === 0; })[0]; return k && el[k]; }
	function overview() {
		var el = document.querySelector(ROOT); if (!el) return null;
		var f = fib(el), n = 0;
		while (f && n++ < 14) { var p = f.memoizedProps; if (p && p.overview && p.overview.appid) return p.overview; f = f.return; }
		return null;
	}
	function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
	function openUrl(u) {
		var sc = [window.SteamClient, window.opener && window.opener.SteamClient].filter(function (c) { return c && c.URL; })[0];
		if (sc && /^https?:\/\//i.test(u)) sc.URL.ExecuteSteamURL('steam://openurl/' + u);
	}
	function boxOf(head) {
		var hs = document.querySelectorAll(SEC + ' .JGvla4ojsWc-'), i;
		for (i = 0; i < hs.length; i++) if (hs[i].textContent.trim().toLowerCase() === head) return hs[i].closest('.pPDrGEY0Zu4-');
		return null;
	}
	function setT(el, t) { if (!el) return; if (t) { if (el.getAttribute('data-st11t') !== t) el.setAttribute('data-st11t', t); } else el.removeAttribute('data-st11t'); }

	// ---- news ----
	function plain(c) {
		var links = [];
		c = String(c || '');
		c = c.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ');
		function keep(m, h, t) { if (/^https?:\/\//i.test(h)) { links.push(h); return '\u0001' + (links.length - 1) + '\u0002' + t + '\u0003'; } return t; }
		c = c.replace(/<a\s[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, keep).replace(/\[url=([^\]]+)\]([\s\S]*?)\[\/url\]/gi, keep);
		c = c.replace(/\[img\][\s\S]*?\[\/img\]/g, ' ').replace(/\[previewyoutube[^\]]*\][\s\S]*?\[\/previewyoutube\]/g, ' ').replace(/\[\/?[a-z0-9*]+(=[^\]]*)?\]/g, ' ');
		c = c.replace(/<br\s*\/?>|<\/p>|<\/div>|<\/li>|<\/h\d>/gi, ' ').replace(/<[^>]*>/g, ' ');
		var ta = document.createElement('textarea'); ta.innerHTML = c; c = ta.value.replace(/\s+/g, ' ').trim();
		var out = '', used = 0, re = /\u0001(\d+)\u0002([\s\S]*?)\u0003/g, last = 0, m, cut = false, MAX = 300;
		function add(t, h) {
			if (cut || !t) return;
			if (used + t.length > MAX) {
				t = t.slice(0, MAX - used); var sp = t.lastIndexOf(' '); if (sp > 0 && !/ $/.test(t) && !/\s/.test(t.charAt(t.length - 1))) t = t.slice(0, sp); cut = true;
			}
			used += t.length;
			out += h ? '<span class="st11l" data-u="' + esc(h) + '">' + esc(t) + '</span>' : esc(t);
		}
		while ((m = re.exec(c))) { add(c.slice(last, m.index).replace(/[\u0001\u0002\u0003]/g, ''), ''); add(m[2].replace(/[\u0001\u0002\u0003]/g, ''), links[+m[1]]); last = re.lastIndex; }
		add(c.slice(last).replace(/[\u0001\u0002\u0003]/g, ''), '');
		return out.replace(/\s+$/, '') + (cut ? '...' : '');
	}
	function when(t) {
		var d = new Date(t * 1000), n = new Date(), a = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime(), b = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), k = Math.round((a - b) / 864e5);
		if (k <= 0) return 'Today'; if (k === 1) return 'Yesterday';
		return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) + (d.getFullYear() !== n.getFullYear() ? ', ' + d.getFullYear() : '');
	}
	function latin(s) { var l = String(s).replace(/[^A-Za-zÀ-ɏͰ-￿]/g, ''); var a = String(s).replace(/[^A-Za-zÀ-ɏ]/g, ''); return !l.length || a.length / l.length > 0.7; }
	function loadNews(app, cb) {
		if (cache[app]) return cb(cache[app]);
		fetch('https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=' + app + '&count=12&maxlength=1500&format=json').then(function (r) { return r.json(); }).then(function (j) {
			cache[app] = ((j.appnews && j.appnews.newsitems) || []).filter(function (n) { return latin(n.title); }).slice(0, 3); cb(cache[app]);
		}).catch(function () { cb([]); });
	}
	function newsHtml(app, items) {
		var h = '<h2 class="xtBr-L5Owus- dAbleiHmMlo- OhK0egJc6q0-"><div class="bbjIetXoCMA-"><div class="JGvla4ojsWc-">Recent News</div></div></h2><div class="EbDIB4Z1fD4- UYn9R04LdYY- st11nb">';
		items.forEach(function (n) {
			var fl = n.feedlabel || String(n.feedname || '').replace(/_/g, ' '), ann = n.feedname === 'steam_community_announcements';
			var go = ann ? 'https://store.steampowered.com/news/app/' + app + '/' : n.url;
			h += '<div class="st11ni"><div class="st11nt" data-u="' + esc(go) + '">' + esc(n.title) + '</div><div class="st11nd">' + esc(when(n.date) + ' - ' + fl) + '</div><div class="st11nx">' + plain(n.contents) + '</div><div class="st11nm" data-u="' + esc(go) + '">Read More</div></div>';
		});
		return h + '<button type="button" class="' + BTNCLS + ' st11nall" data-u="https://store.steampowered.com/news/app/' + app + '/" data-st11t="View All News">View All News</button></div>';
	}
	function mkWrap(id) { var w = document.getElementById(id); if (!w) { w = document.createElement('div'); w.id = id; w.className = 'r-tPXWVPjIQ- st11inj'; } return w; }
	function news(ov) {
		var sec = document.querySelector(SEC), w = document.getElementById('st11news');
		if (!sec) return;
		if (w && w.getAttribute('data-app') !== String(ov.appid)) { w.remove(); w = null; }
		if (w) { if (sec.lastElementChild !== w) sec.appendChild(w); return; }
		var app = ov.appid;
		loadNews(app, function (items) {
			var o = overview(); if (!o || o.appid !== app || document.getElementById('st11news') || !items.length) return;
			var s = document.querySelector(SEC); if (!s) return;
			var x = mkWrap('st11news'); x.setAttribute('data-app', app);
			x.innerHTML = '<div class="pPDrGEY0Zu4- Panel st11box">' + newsHtml(app, items) + '</div>';
			s.appendChild(x);
		});
	}
	// ---- game info (not installed) ----
	function info(ov) {
		var sec = document.querySelector(SEC), w = document.getElementById('st11info');
		var pc = ov.per_client_data && ov.per_client_data[0], installed = !!(pc && pc.installed) || ov.app_type !== 1;
		if (installed || !sec) { if (w) w.remove(); return; }
		var key = ov.appid + '|' + ov.display_name;
		if (w && w.getAttribute('data-k') === key) { if (sec.firstElementChild !== w) sec.insertBefore(w, sec.firstChild); return; }
		if (w) w.remove();
		w = mkWrap('st11info'); w.setAttribute('data-k', key);
		var g = esc(String(ov.display_name || '').trim());
		w.innerHTML = '<div class="pPDrGEY0Zu4- Panel st11box"><h2 class="xtBr-L5Owus- dAbleiHmMlo- OhK0egJc6q0-"><div class="bbjIetXoCMA-"><div class="JGvla4ojsWc-">Game Info</div></div></h2><div class="EbDIB4Z1fD4- UYn9R04LdYY- st11ib"><p>To install ' + g + ', click the Install button above.</p><p>If you need technical support with this game, check out the <span class="st11l" data-u="https://store.steampowered.com/app/' + ov.appid + '/discussions/">' + g + ' Steam Forums</span> or visit <span class="st11l" data-u="https://help.steampowered.com/">Steam Support</span>.</p></div></div>';
		sec.insertBefore(w, sec.firstChild);
	}
	// ---- friends / achievements / screenshots ----
	function friends(ov) {
		var box = boxOf('friends who play'); if (!box) return;
		var host = box.querySelector('._7Ul8rpgfZss-'); if (!host) return;
		var groups = [].filter.call(host.children, function (c) { return c.classList.contains('oqE06HzhifA-') && !c.classList.contains('KbNgKwrur6A-'); }), main = [], av = [];
		groups.forEach(function (g) {
			var lab = g.querySelector('.Xhjwo1mbHNs-'), wish = /wishlist/i.test(lab ? lab.textContent : '');
			g.classList.toggle('st11wish', wish);
			if (!wish) { main.push(g); [].forEach.call(g.querySelectorAll('.avatarHolder'), function (a) { av.push(a.parentElement); }); }
		});
		main.forEach(function (g, i) { g.classList.toggle('st11sec', i > 0); });
		var n = av.length, name = String(ov.display_name || '').trim();
		if (main[0]) setT(main[0].querySelector('.Xhjwo1mbHNs-'), n === 0 ? "You don't have any Friends who play " + name : (n === 1 ? 'You have 1 Friend who plays ' + name : 'You have ' + n + ' Friends who play ' + name));
		av.forEach(function (a, i) { a.classList.toggle('st11off', n > 12 && i >= 11); });
		var more = host.querySelector('.st11more'), btn = [].filter.call(host.children, function (c) { return c.tagName === 'BUTTON'; })[0];
		if (n > 12) {
			if (!more) { more = document.createElement('div'); more.className = 'st11more'; host.insertBefore(more, btn || null); }
			more.textContent = '+' + (n - 11);
		} else if (more) more.remove();
		setT(btn, 'View All Friends Who Play This Game');
	}
	function achievements() {
		var box = boxOf('achievements'); if (!box) return;
		var host = box.querySelector('._7Ul8rpgfZss-'); if (!host) return;
		var sp = box.querySelector('.XBJQJ9hzHpI- > span'), tn = sp && sp.firstChild;
		if (tn && tn.nodeType === 3 && /You've unlocked/.test(tn.nodeValue)) tn.nodeValue = tn.nodeValue.replace("You've unlocked", 'You have unlocked');
		setT(box.querySelector('.H8XUB95CsZU- > .mMpcOlH36Rc-'), 'Locked achievements');
		var vb = [].filter.call(host.children, function (c) { return c.tagName === 'BUTTON'; })[0];
		setT(vb, 'View All Achievements');
		// every clickable thing in this box (icons, the "+N" tile, the recent achievement) opens the same 2012 page instead of today's modal
		if (!window.__st11achL) {
			window.__st11achL = 1;
			['pointerdown', 'mousedown', 'mouseup', 'click'].forEach(function (ev) {
				window.addEventListener(ev, function (e) {
					var bx = boxOf('achievements'), t = e.target; if (!bx || !t || !bx.contains(t)) return;
					var im = bx.querySelector('img[src*="/achievements/"]'), m = im && /\/achievements\/(\d+)\//.exec(im.src), sc;
					if (!m) return;
					e.preventDefault(); e.stopPropagation();
					if (ev !== 'click') return;
					try { sc = (window.opener || window).SteamClient; } catch (x) { }
					if (sc && sc.URL && sc.URL.ExecuteSteamURL) sc.URL.ExecuteSteamURL('steam://openurl/https://steamcommunity.com/my/achievements/' + m[1]);
				}, true);
			});
		}
		if (vb && !vb.__st11ach) {
			vb.__st11ach = 1;
			vb.addEventListener('click', function (e) {
				var im = null, p = vb; while (p && !(im = p.querySelector('img[src*="/achievements/"]'))) p = p.parentElement; var m = im && /\/achievements\/(\d+)\//.exec(im.src);
				var sc; try { sc = (window.opener || window).SteamClient; } catch (x) { }
				if (!m || !sc || !sc.URL || !sc.URL.ExecuteSteamURL) return;
				e.preventDefault(); e.stopImmediatePropagation();
				sc.URL.ExecuteSteamURL('steam://openurl/https://steamcommunity.com/my/achievements/' + m[1]);
			}, true);
		}
	}
	// Steam draws only 4 screenshot thumbnails in this box; the full list is read from the client (SteamClient.Screenshots, newest first) so the row can hold as many as fit
	var SHOTS = { all: null, at: 0, busy: false };
	function loadShots() {
		if (SHOTS.busy || (SHOTS.all && Date.now() - SHOTS.at < 30000)) return;
		var sc; try { sc = (window.opener || window).SteamClient.Screenshots; } catch (e) { return; }
		if (!sc || !sc.GetAllAppsLocalScreenshotsRange) return;
		SHOTS.busy = true;
		sc.GetAllAppsLocalScreenshotsCount().then(function (n) { return sc.GetAllAppsLocalScreenshotsRange(0, +n); }).then(function (r) { SHOTS.all = r || []; SHOTS.at = Date.now(); SHOTS.busy = false; if (!timer) timer = setTimeout(scan, 50); }).catch(function () { SHOTS.busy = false; });
	}
	function shots(ov) {
		var box = boxOf('recordings and screenshots'); if (!box) return;
		var host = box.querySelector('._7Ul8rpgfZss-'); if (!host) return;
		var btn = [].filter.call(host.children, function (c) { return c.tagName === 'BUTTON'; })[0], m = btn && /(\d+)\s+recordings?\s+and\s+screenshots?|(\d+)/i.exec(btn.textContent), count = m ? +(m[1] || m[2]) : 0;
		var grid = host.querySelector('._0aqDBuJsqt4-'); setT(btn, 'View screenshot library');
		// with no screenshots yet Steam shows "Change My Screenshot Key" (opens Settings) in this place; the relabelled button opens the screenshot library like the others
		// whichever button it is, tell the screenshot window which game's page it was pressed on (it then shows that game instead of All games);
		// one capture listener on the window, because Steam handles this button's click before a listener on the button itself would see it
		if (!window.__st11ssL) {
			window.__st11ssL = 1;
			['pointerdown', 'mousedown', 'click'].forEach(function (ev) {
				window.addEventListener(ev, function (e) {
					if (window.__st11ssSkip) return;
					var t = e.target, op = window.opener || window, m;
					// a thumbnail in the row (Steam's own or one added here): open the window on that very screenshot, in its own game
					// the little upload button on a thumbnail: Steam's own on its four, ours on the others
					if (t && t.closest && t.closest('.lRAhLlqP5yI-')) return;
					var up = t && t.closest && t.closest('.st11up');
					if (up) {
						e.preventDefault(); e.stopPropagation();
						if (ev === 'click' && !up.__busy) {
							up.__busy = 1; var sc2; try { sc2 = op.SteamClient.Screenshots; } catch (x) { }
							if (sc2 && sc2.UploadLocalScreenshot) sc2.UploadLocalScreenshot(up.getAttribute('data-g'), +up.getAttribute('data-h'), 2).then(function () { SHOTS.at = 0; up.remove(); }, function () { up.__busy = 0; });
						}
						return;
					}
					var th = t && t.closest && t.closest('.st11sh, ._0aqDBuJsqt4- > *');
					if (th && !th.classList.contains('st11smore') && th.closest('.pPDrGEY0Zu4-')) {
						e.preventDefault(); e.stopPropagation();
						if (ev !== 'click') return;
						var im = th.tagName === 'IMG' ? th : th.querySelector('img'), src = im ? (im.currentSrc || im.src || '') : '', nm = decodeURIComponent(src.split('?')[0].split('/').pop() || ''), hit = null;
						(SHOTS.all || []).forEach(function (x) { if (!hit && nm && String(x.strUrl).split('/').pop() === nm) hit = x; });
						var bx = th.closest('.pPDrGEY0Zu4-'), bb = bx && [].filter.call(bx.querySelectorAll('button'), function (q) { return /screenshot library/i.test(q.getAttribute('data-st11t') || ''); })[0];
						try { m = /\/library\/app\/(\d+)/.exec(op.MainWindowBrowserManager.m_history.location.pathname || ''); } catch (x) { }
						var app = hit ? +hit.nAppID : m ? +m[1] : 0;
						if (app) try { op.__st11ssReq = { app: app, handle: hit ? String(hit.hHandle) : null, t: Date.now() }; } catch (x) { }
						if (bb) { window.__st11ssSkip = 1; try { bb.click(); } finally { window.__st11ssSkip = 0; } }
						return;
					}
					var b = t && t.closest && t.closest('button[data-st11t="View screenshot library"]'); if (!b) return;
					try { m = /\/library\/app\/(\d+)/.exec(op.MainWindowBrowserManager.m_history.location.pathname || ''); } catch (x) { }
					if (m) try { op.__st11ssReq = { app: +m[1], t: Date.now() }; } catch (x) { }
				}, true);
			});
		}
		if (btn && !btn.__st11lib && /screenshot key/i.test(btn.textContent)) {
			btn.__st11lib = 1;
			btn.addEventListener('click', function (e) {
				var sc; try { sc = (window.opener || window).SteamClient; } catch (x) { }
				if (!sc || !sc.URL || !sc.URL.ExecuteSteamURL) return;
				e.preventDefault(); e.stopImmediatePropagation();
				sc.URL.ExecuteSteamURL('steam://open/screenshots');
			}, true);
		}
		var more = host.querySelector('.st11smore');
		if (!grid) { if (more) more.remove(); return; }
		loadShots();
		var react = [].filter.call(grid.children, function (c) { return !c.classList.contains('st11smore') && !c.classList.contains('st11sh'); });
		var L = ((SHOTS.all || []).filter(function (x) { return String(x.nAppID) === String(ov.appid); })).sort(function (a, b) { return b.nCreated - a.nCreated; });
		// the 2014 client's row (gamespage_details_screenshots_list.layout): thumbnails 108px high, 12px apart, a 46px "+N" tile: all of them when they all fit, otherwise as many as leave room for the tile
		var W = host.clientWidth || 620, G = 12, MORE = 46, total = Math.max(L.length, react.length, SHOTS.all ? 0 : count);
		var wd = []; for (var i = 0; i < total; i++) { var x = L[i]; wd.push(x && x.nWidth && x.nHeight ? Math.round(108 * x.nWidth / x.nHeight) : 192); }
		var sum = function (n) { var t = 0; for (var j = 0; j < n; j++) t += wd[j]; return t + Math.max(0, n - 1) * G; };
		var k = total; if (sum(total) > W) { k = 0; while (k < total && sum(k + 1) + G + MORE <= W) k++; }
		react.forEach(function (c, i) { c.classList.toggle('st11off', i >= k); });
		var extras = [].filter.call(grid.children, function (c) { return c.classList.contains('st11sh'); });
		extras.forEach(function (e) { if (+e.getAttribute('data-i') >= k) e.remove(); });
		for (var q = react.length; q < k && L[q]; q++) {
			if (grid.querySelector('.st11sh[data-i="' + q + '"]')) continue;
			var d = document.createElement('div'); d.className = 'st11sh'; d.setAttribute('data-i', q); d.style.width = wd[q] + 'px';
			var im = document.createElement('img'); im.src = 'https://steamloopback.host/' + String(L[q].strUrl).replace(/^\//, ''); im.draggable = false; d.appendChild(im);
			// the same little upload button Steam draws on its own thumbnails (copied from one of them), for screenshots not uploaded yet
			var nu = react[0] && react[0].querySelector('.lRAhLlqP5yI-');
			if (nu && !L[q].bUploaded) { var u = nu.cloneNode(true); u.classList.add('st11up'); u.setAttribute('data-g', L[q].strGameID); u.setAttribute('data-h', L[q].hHandle); u.removeAttribute('id'); d.appendChild(u); }
			grid.insertBefore(d, more || null);
		}
		if (total > k) {
			if (!more) { more = document.createElement('div'); more.className = 'st11smore'; more.title = 'View screenshot library'; grid.appendChild(more); }
			more.textContent = '+' + (total - k); grid.appendChild(more);
		} else if (more) more.remove();
	}
	function workshop() {
		var wb = boxOf('steam workshop'); if (!wb) return;
		[].forEach.call(wb.querySelectorAll('button.DialogButton'), function (b) {
			if (/subscription/i.test(b.textContent)) b.classList.add('st11hide'); else if (/visit/i.test(b.textContent)) setT(b, 'Browse the Workshop');
		});
	}
	function playbox() {
		var cloud = '', rows = document.querySelectorAll('.Uk-wRb-fCww- .pcJlQbCSw0s-');
		[].forEach.call(rows, function (r) {
			var l = r.querySelector('.uTs6uvkNsJc-'), t = (l ? l.textContent : '').trim().toLowerCase();
			r.classList.remove('st11pt', 'st11lp', 'st11hide');
			if (r.closest('.YvbUiZ0gOVA-')) return;   // the Steam Cloud states live in their own grid, handled below
			if (/play time/.test(t)) r.classList.add('st11pt');
			else if (/last played/.test(t)) r.classList.add('st11lp');
			else r.classList.add('st11hide');
		});
		// Steam Cloud: the grid stacks one row per state and shows the current one. In the best state ("Up to date") nothing is shown; in any other (checking, uploading, downloading,
		// out of sync, ...) the status is shown as one more play line, in the same style, where the cloud row was.
		var cg = document.querySelector('.Aq5NYlWgszU-.xs-pwV5Sklo- .YvbUiZ0gOVA-'), cact = null, cst = '';
		if (cg) {
			[].forEach.call(cg.querySelectorAll('.pcJlQbCSw0s-'), function (r) { if (!cact && getComputedStyle(r).visibility === 'visible') cact = r; });
			var cv = cact && cact.querySelector('._2a1N51LfkC0-'); cst = cv ? cv.textContent.trim() : '';
			cg.classList.toggle('st11cl', !!cst && !/^up to date$/i.test(cst));
			[].forEach.call(cg.children, function (c) { c.classList.toggle('st11act', !!cact && c.contains(cact)); });
		}
		cloud = cst;
		// the copy line under the play lines: "From your Steam Family library" -> "From family library"; "From your Steam library. Change preferred copy" -> "From your library. Change copy" with the last two words a link
		var fam = document.querySelector('.Aq5NYlWgszU-.xs-pwV5Sklo- .NSmu54j2n44-._9qK8flCJvd4-');
		if (fam) {
			var fa = fam.querySelector('a'), ft = (fam.firstChild && fam.firstChild.nodeType === 3 ? fam.firstChild.nodeValue : '').trim();
			if (fa && /steam library/i.test(ft)) { setT(fam, 'From your library. '); fa.title = 'Change preferred copy'; }
			else if (!fa && /family library/i.test(ft)) setT(fam, 'From family library');
			else if (/shared from your steam family member/i.test(ft)) {
				// "Shared by [avatar] Name. Change copy": the friend's avatar is shrunk to a 16px inline icon and the name (from the avatar's hidden hover card) follows it
				setT(fam, 'Shared by '); if (fa) fa.title = 'Change preferred copy';
				var av = [].filter.call(fam.children, function (c) { return c.tagName === 'DIV'; })[0], nm = av && av.querySelector('.DiM-YEuAiRQ-');
				if (av) { var nt = (nm ? nm.textContent.trim() : '') + '. '; if (av.getAttribute('data-st11n') !== nt) av.setAttribute('data-st11n', nt); }
			}
			else setT(fam, '');
		}
		var pbox = document.querySelector('.Aq5NYlWgszU-.xs-pwV5Sklo-');
		if (pbox) { var solo = ![].some.call(rows, function (r) { return (r.classList.contains('st11pt') || r.classList.contains('st11lp')) && r.getClientRects().length; }) && !(cg && cg.classList.contains('st11cl')); pbox.classList.toggle('st11solo', solo); }
		if (cloud) window.__st11cloud = cloud;
		var box = document.querySelector('.Uk-wRb-fCww-'), st = window.__st11cloud;
		if (box && st) { var tip = 'Steam Cloud: ' + st + (/up to date/i.test(st) ? '. Your Steam Cloud files are synchronized for this app.' : ''); if (box.title !== tip) box.title = tip; }
	}
	// "Show game icons in the game list" (Settings > Library): the setting itself decides, it is read from the client settings; the DOM is only the fallback
	function iconAttr() {
		var on = null;
		try { var v = (window.opener || window).settingsStore.m_ClientSettings.library_display_icon_in_game_list; if (typeof v === 'boolean') on = v; } catch (e) { }
		if (on === null) { var g = document.querySelector('.GGW11AtKLLk-'); if (!g) return; on = true; }
		var want = on ? 'on' : 'off'; if (document.documentElement.getAttribute('data-st11icons') !== want) document.documentElement.setAttribute('data-st11icons', want);
	}
	setInterval(iconAttr, 1000); iconAttr();
	function scan() {
		timer = 0;
		iconAttr();
		var ov = overview(); if (!ov || !document.querySelector(SEC)) return;
		[].forEach.call(document.querySelectorAll(SEC + ' .JGvla4ojsWc-'), function (h) { setT(h, HEAD[h.textContent.trim().toLowerCase()] || ''); });
		GONE.forEach(function (g) { var nb = boxOf(g); if (nb && nb.parentElement) nb.parentElement.classList.add('st11hide'); });
		workshop();
		try { playbox(); friends(ov); achievements(); shots(ov); info(ov); news(ov); } catch (e) { }
	}
	if (window.__st11obs) { window.__st11obs.disconnect(); document.removeEventListener('click', window.__st11clk, true); }
	window.__st11obs = new MutationObserver(function () { if (!timer) timer = setTimeout(scan, 150); }); window.__st11obs.observe(document.body, { childList: true, subtree: true });
	window.addEventListener('resize', function () { if (!timer) timer = setTimeout(scan, 150); });
	window.__st11clk = function (e) {
		var sh = e.target && e.target.closest && e.target.closest('.st11sh, .st11smore');
		if (sh) { var bx = sh.closest('.pPDrGEY0Zu4-'), bb = bx && [].filter.call(bx.querySelectorAll('button'), function (b) { return /screenshot library/i.test(b.getAttribute('data-st11t') || ''); })[0]; if (bb) { e.preventDefault(); e.stopPropagation(); bb.click(); return; } }
		var t = e.target && e.target.closest && e.target.closest('.st11ni [data-u], .st11nall, .st11ib [data-u]');
		if (t && t.getAttribute('data-u')) { e.preventDefault(); e.stopPropagation(); openUrl(t.getAttribute('data-u')); return; }
		var l = e.target && e.target.closest && e.target.closest('.st11l');
		if (l) { e.preventDefault(); e.stopPropagation(); openUrl(l.getAttribute('data-u')); }
	};
	document.addEventListener('click', window.__st11clk, true);
	scan();
})();

// Library list grouping as in A Brand New Steam: "Recently Played" is TODAY / THIS WEEK / THIS MONTH / THIS YEAR, then one group per earlier year (A Brand New Steam
// had TODAY, THIS WEEK, THIS MONTH, PREVIOUSLY; PREVIOUSLY is broken down by year here). The list's own rows (visibleRows) are regrouped, the "All" header of the
// All Games view is dropped, and each header after the first gets a 10px gap above it. Counts are not shown on headers (CSS).
(function () {
	if (document.title !== 'Steam' && document.title !== 'Steam Games List') return;
	var collapsed = {}, GAP = 15.9;
	function fib(el) { var k = Object.keys(el).filter(function (x) { return x.indexOf('__reactFiber') === 0; })[0]; return k && el[k]; }
	function findInst() {
		var el = document.querySelector('.ReactVirtualized__Grid__innerScrollContainer'); if (!el) return null;
		var f = fib(el), n = 0;
		while (f && n++ < 40) { var sn = f.stateNode; if (sn && typeof sn.GetRowCount === 'function' && typeof sn.SetRowIsCollapsed === 'function') return sn; f = f.return; }
		return null;
	}
	function bucket(ts, now) {
		var day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 1000, d = new Date(ts * 1000);
		if (ts >= day0) return ['today', 'TODAY'];
		if (ts >= day0 - 6 * 86400) return ['week', 'THIS WEEK'];
		if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) return ['month', 'THIS MONTH'];
		if (d.getFullYear() === now.getFullYear()) return ['year', 'THIS YEAR'];
		return ['y' + d.getFullYear(), String(d.getFullYear())];
	}
	function regroup(rows) {
		if (!rows || !rows.length || !rows[0].bIsCollection) return rows;
		var heads = rows.filter(function (r) { return r.bIsCollection; });
		if (heads.length === 1 && rows[0].rgStrNames[0] === 'All') return rows.slice(1);
		if (!/^recent-/.test(rows[0].strCollectionId)) return rows;
		var now = new Date(), out = [], order = [], by = {}, rest = [], cur = null;
		rows.forEach(function (r) {
			if (r.bIsCollection) { cur = r; if (r.strCollectionId === 'recent-No recorded activity') rest.push(r); return; }
			if (cur && cur.strCollectionId === 'recent-No recorded activity') { rest.push(r); return; }
			var ov = r.appOverview, ts = ov && (ov.rt_recent_activity_time || ov.rt_last_time_played);
			var b = bucket(ts || 0, now);
			if (!by[b[0]]) { by[b[0]] = { name: b[1], rows: [] }; order.push(b[0]); }
			by[b[0]].rows.push(r);
		});
		order.forEach(function (k) {
			var g = by[k], c = !!collapsed[k];
			out.push({ bIsCollection: true, rgStrNames: [g.name], strCollectionId: 'recent-st11-' + k, bIsCollapsed: c, nTotalCollectionSize: g.rows.length, nFilteredSize: g.rows.length });
			if (!c) g.rows.forEach(function (r) { out.push(r); });
		});
		return out.concat(rest);
	}
	function cvOf(inst) {
		var adm = null; Object.getOwnPropertySymbols(inst).forEach(function (sy) { var v = inst[sy]; if (v && v.values_) adm = v; });
		return adm && adm.values_.get && adm.values_.get('visibleRows');
	}
	function refresh(inst) {
		var cv = cvOf(inst); if (cv) cv.dependenciesState_ = 2;
		try { inst.forceUpdate(); var l = inst.m_listRef && (inst.m_listRef.current || inst.m_listRef); if (l && l.recomputeRowHeights) l.recomputeRowHeights(); } catch (e) { }
	}
	function patch() {
		var inst = findInst(); if (!inst || inst.__st11) return;
		var cv = cvOf(inst); if (!cv || typeof cv.derivation !== 'function') return;
		var od = cv.derivation;
		cv.derivation = function () { return regroup(od.apply(this, arguments)); };
		// Steam's index lookup assumes every collection starts with its header row and walks past it by count; with the All header dropped and the Recently Played groups rebuilt that
		// found nothing, so the arrow keys, Page Up/Down and range selection had no current row. Look the row up directly instead.
		inst.GetIndexForApp = function (e) {
			var rows = this.visibleRows, i;
			if (!rows || !rows.length || !e) return -1;
			for (i = 0; i < rows.length; i++) {
				var r = rows[i];
				if (e.appid) { if (!r.bIsCollection && r.strCollectionId == e.strCollectionId && r.appOverview.appid == e.appid) return i; }
				else if (r.bIsCollection && r.strCollectionId == e.strCollectionId) return i;
			}
			if (e.appid) for (i = 0; i < rows.length; i++) if (!rows[i].bIsCollection && rows[i].appOverview.appid == e.appid) return i;
			return -1;
		};
		// Up/Down, Page Up/Down, Home and End must only land on games: Steam also stops on the group headers (TODAY, 2019, ...), which opens that group's page
		var odi = inst.DelayedSelectIndex;
		inst.DelayedSelectIndex = function (i, where) {
			var rows = this.visibleRows, n = rows ? rows.length : 0, dir = where === 'end' ? -1 : 1, j = i;
			if (n && rows[i] && rows[i].bIsCollection) {
				while (j >= 0 && j < n && rows[j].bIsCollection) j += dir;
				if (j < 0 || j >= n) { j = i; while (j >= 0 && j < n && rows[j].bIsCollection) j -= dir; }
				if (j < 0 || j >= n) return;
				i = j;
			}
			return odi.call(this, i, where);
		};
		inst.SelectFirstRow = function () {
			var rows = this.visibleRows, i = 0; if (!rows || !rows.length) return;
			while (i < rows.length && rows[i].bIsCollection) i++;
			this.SelectIndex(i < rows.length ? i : 0);
		};
		inst.SelectLastRow = function () {
			var rows = this.visibleRows, i; if (!rows || !rows.length) return;
			i = rows.length - 1; while (i > 0 && rows[i].bIsCollection) i--;
			this.SelectIndex(i);
		};
		// Steam re-centres the selected row whenever the sort or filter changes; in Tools and Media that threw the list far down after choosing SHOW > Recently Played
		inst.__st11 = 1; refresh(inst);
	}
	function patchGrid() {
		var inst = findInst(); if (!inst || !inst.m_listRef || !inst.m_listRef.current) return;
		// Steam re-centres the selected row whenever the sort or filter changes (EnsureVisible is a locked action, so the list's own scroll calls are wrapped instead); in Tools and Media
		// that threw the list far down after choosing SHOW > Recently Played, so those calls are skipped for a moment after the choice
		var ls = inst.m_listRef.current;
		if (!ls.__st11sp) {
			ls.__st11sp = 1;
			['scrollToPosition', 'scrollToRow'].forEach(function (fn) {
				var of = ls[fn]; if (typeof of !== 'function') return;
				ls[fn] = function () { if (window.__st11src && window.__st11src !== 'games' && Date.now() - (window.__st11pickAt || 0) < 3000) return; return of.apply(this, arguments); };
			});
		}
		var g = inst.m_listRef.current.Grid, c = g && g.state && g.state.instanceProps && g.state.instanceProps.rowSizeAndPositionManager && g.state.instanceProps.rowSizeAndPositionManager._cellSizeAndPositionManager;
		if (!c || c.__st11) return;
		function wrap(og) { var w = function (o) { var h = og.apply(this, arguments), r = inst.visibleRows[o && o.index]; return (r && r.bIsCollection && o.index > 0) ? h + GAP : h; }; w.__w = 1; return w; }
		var oc = c.configure;
		c.configure = function (o) { if (o && typeof o.cellSizeGetter === 'function' && !o.cellSizeGetter.__w) o = { cellCount: o.cellCount, estimatedCellSize: o.estimatedCellSize, cellSizeGetter: wrap(o.cellSizeGetter) }; return oc.call(this, o); };
		c.__st11 = 1; c.configure({ cellCount: c._cellCount, estimatedCellSize: c._estimatedCellSize, cellSizeGetter: c._cellSizeGetter });
		c.resetCell(0); try { g.recomputeGridSize(); inst.m_listRef.current.forceUpdateGrid(); } catch (e) { }
	}
	var lastRows = null;
	function resync() {
		var inst = findInst(); if (!inst || !inst.m_listRef || !inst.m_listRef.current) return;
		var rows = inst.visibleRows, box = document.querySelector('.ReactVirtualized__Grid__innerScrollContainer');
		if (box && rows && rows.length) box.classList.toggle('st11nohdr', !rows[0].bIsCollection);
		if (rows === lastRows) return; lastRows = rows;
		var g = inst.m_listRef.current.Grid, c = g && g.state && g.state.instanceProps && g.state.instanceProps.rowSizeAndPositionManager && g.state.instanceProps.rowSizeAndPositionManager._cellSizeAndPositionManager;
		if (c) { c.resetCell(0); try { g.recomputeGridSize(); inst.m_listRef.current.forceUpdateGrid(); } catch (e) { } }
	}
	function mark() {
		[].forEach.call(document.querySelectorAll('.ReactVirtualized__Grid__innerScrollContainer > .Panel'), function (p) {
			var h = p.querySelector('.MSDmMwRUhl8-'); if (!h) return;
			h.classList.toggle('st11gap', p.getBoundingClientRect().height > 30 / 0.6923 * 0.6923 + 8 && parseFloat(p.style.height) > 30);
		});
	}
	var t = 0;
	new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; patch(); patchGrid(); resync(); mark(); }, 60); }).observe(document.body, { childList: true, subtree: true });
	// Steam's re-render resets the list container's class (and the header classes) without adding or removing any element, so the flags were lost and the rows jumped by a pixel or
	// the header gap vanished until something else changed (Media, Tools, ...); put the flags back as soon as a class on the container or a row changes
	var ct = 0;
	new MutationObserver(function (ms) {
		if (ct || !ms.some(function (m) { var c = m.target.classList; return c && (c.contains('ReactVirtualized__Grid__innerScrollContainer') || c.contains('MSDmMwRUhl8-')); })) return;
		ct = setTimeout(function () { ct = 0; resync(); mark(); }, 0);
	}).observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });
	document.addEventListener('click', function (e) {
		var h = e.target && e.target.closest && e.target.closest('.MSDmMwRUhl8-'); if (!h) return;
		var f = fib(h), n = 0, id = null;
		while (f && n++ < 12) { var p = f.memoizedProps; if (p && typeof p.strId === 'string') { id = p.strId; break; } f = f.return; }
		var m = id && /^recent-st11-(.+)$/.exec(id); if (!m) return;
		e.stopImmediatePropagation(); e.preventDefault();
		collapsed[m[1]] = !collapsed[m[1]];
		var inst = findInst(); if (inst) { refresh(inst); patchGrid(); var g = inst.m_listRef.current.Grid.state.instanceProps.rowSizeAndPositionManager._cellSizeAndPositionManager; g.resetCell(0); inst.m_listRef.current.Grid.recomputeGridSize(); }
	}, true);
	patch(); patchGrid(); mark();
})();

/* Steam's own popups that size themselves to their content (the Settings window opened from the in-game overlay) get squashed by this
   stylesheet: its fill-available heights make the content height depend on the window height, and every refit shrinks the window until it
   is a 2px line. Those popups are left unthemed. */
(function () {
  function check() {
    if (!document.querySelector('.PopupFullWindow.FitToContent')) return false;
    document.querySelectorAll('link[href*="libraryroot.custom.css"]').forEach(function (l) { l.disabled = true; });
    return true;
  }
  if (check()) return;
  var n = 0, iv = setInterval(function () { if (check() || ++n > 40) clearInterval(iv); }, 250);
})();

/* Screenshot manager window: the 2014 layout lives in screenshots2010.css / screenshots2010.js (loaded here because every library window gets this file;
   the script only does anything in the window titled Recordings & Screenshots) */
(function () {
  var B = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/';
  if (document.getElementById('st11ssjs')) return;
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = B + 'screenshots2010.css'; l.id = 'st11sscssl'; (document.head || document.documentElement).appendChild(l);
  var s = document.createElement('script'); s.src = B + 'screenshots2010.js'; s.id = 'st11ssjs'; (document.head || document.documentElement).appendChild(s);
})();

/* Small Mode (View > Small Mode) is the same window with the navigation row removed: mark it, so the stylesheet can lay it out like the 2014 client's mini games list */
(function () {
  if (window.__st11sm) return; window.__st11sm = 1;
  function chk() {
    var h = document.querySelector('.d6lC1DgobB8-');
    var sm = !!h && !h.querySelector('.AvYYV-KXj-0-');
    document.documentElement.classList.toggle('st11small', sm);
    // the narrowest Small Mode window is the 300px the layout is made for (Steam allows 230); the big window keeps its own 1010 x 600
    if (h && window.__st11smw !== sm) { window.__st11smw = sm; try { window.SteamClient.Window.SetMinSize(sm ? 300 : 1010, sm ? 100 : 600); } catch (e) { } }
  }
  setInterval(chk, 400); chk();
})();
