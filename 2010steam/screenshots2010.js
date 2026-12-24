/* Screenshot manager in the layout of the 2014 client's screenshotmanager.layout (strings from its english resources):
   "Show:" game selector top left, the wrap panel of thumbnails on the left, a 335px details panel on the right (333x250 preview, date and size,
   caption, Delete / View Online / Upload), "Select all" and "View online library" bottom left. It replaces Steam's own Recordings & Screenshots page
   in the same window and is driven by SteamClient.Screenshots. */
(function () {
  'use strict';
  if (window.__st11ss) return;
  if (!/Recordings|Screenshot/i.test(document.title || '')) {
    // the window title may arrive after the script; check again shortly
    if (!window.__st11ssWait) { window.__st11ssWait = 1; var tries = 0; var iv = setInterval(function () { if (/Recordings|Screenshot/i.test(document.title || '')) { clearInterval(iv); window.__st11ssWait = 0; boot(); } else if (++tries > 40) clearInterval(iv); }, 250); }
    return;
  }
  boot();

  function boot() {
    if (window.__st11ss) return; window.__st11ss = 1;
    var op = window.opener || window, SC, APPS;
    try { SC = op.SteamClient.Screenshots; APPS = op.SteamClient.Apps; } catch (e) { return; }
    var ST = { all: [], games: [], filter: 0, sel: [], anchor: -1, view: [], sizes: {}, root: null };
    var HOST = 'https://steamloopback.host/';
    function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function key(s) { return s.strGameID + '_' + s.hHandle; }
    function gname(id) { try { var o = op.appStore.GetAppOverviewByAppID(+id); if (o && o.display_name) return o.display_name; } catch (e) { } return 'App ' + id; }
    function thumb(s) { return HOST + s.strUrl.replace(/\/([^\/]+)$/, '/thumbnails/$1'); }
    function full(s) { return HOST + s.strUrl; }
    function fmtDate(t) { var d = new Date(t * 1000), m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()], h = d.getHours(), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return m + ' ' + d.getDate() + ', ' + d.getFullYear() + ' @ ' + h + ':' + ('0' + d.getMinutes()).slice(-2) + ' ' + ap; }
    function fmtSize(n) { if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB'; return Math.max(1, Math.round(n / 1024)) + ' KB'; }
    function openUrl(u) { try { op.SteamClient.URL.ExecuteSteamURL('steam://openurl/' + u); } catch (e) { } }

    // ---------- skeleton
    var root = el('div', 'st11ss'); ST.root = root;
    root.innerHTML =
      '<div class="st11-title">Screenshot Upload</div>' +
      '<div class="st11-sel"><span class="st11-lbl">Show:</span><div class="st11-combo" tabindex="0"><span class="st11-combo-t"></span><i></i></div></div>' +
      '<div class="st11-list"><div class="st11-grid"></div><div class="st11-empty"></div></div>' +
      '<div class="st11-det"></div>' +
      '<div class="st11-bl"><button class="st11-btn" data-a="all">Select all</button><button class="st11-btn" data-a="disk">Show on disk</button><button class="st11-btn" data-a="online">View online library</button></div>' +
      '<div class="st11-menu" hidden></div><div class="st11-modal" hidden></div><div class="st11-light" hidden></div>';
    document.body.appendChild(root);
    document.body.classList.add('st11ss-on');
    var grid = root.querySelector('.st11-grid'), det = root.querySelector('.st11-det'), menu = root.querySelector('.st11-menu'), modal = root.querySelector('.st11-modal'), light = root.querySelector('.st11-light'), combo = root.querySelector('.st11-combo'), empty = root.querySelector('.st11-empty');

    // ---------- data
    function load() {
      return SC.GetAllAppsLocalScreenshotsCount().then(function (n) { return SC.GetAllAppsLocalScreenshotsRange(0, +n); }).then(function (r) {
        ST.all = (r || []).slice().sort(function (a, b) { return b.nCreated - a.nCreated; });
        var seen = {}; ST.games = [];
        ST.all.forEach(function (s) { if (!seen[s.nAppID]) { seen[s.nAppID] = 1; ST.games.push({ id: s.nAppID, name: gname(s.nAppID) }); } });
        ST.games.sort(function (a, b) { return a.name.localeCompare(b.name); });
        applyReq();
        render();
      });
    }
    // pressing View screenshot library on a game page names that game (set by libraryroot.custom.js); it is shown instead of All games, also when the window is already open
    var lastT = 0;
    function applyReq() {
      var r; try { r = op.__st11ssReq; } catch (e) { }
      if (!r || r.t === lastT) return false; lastT = r.t;
      if (Date.now() - r.t > 15000) return false;
      ST.filter = r.app; ST.sel = []; ST.anchor = -1; ST.openH = r.handle ? String(r.handle) : null;
      var l = root.querySelector('.st11-list'); if (l) l.scrollTop = 0;
      return true;
    }
    function visible() { return ST.filter ? ST.all.filter(function (s) { return s.nAppID === ST.filter; }) : ST.all; }
    function selected() { var k = {}; ST.sel.forEach(function (x) { k[x] = 1; }); return ST.view.filter(function (s) { return k[key(s)]; }); }

    // ---------- grid
    function render() {
      ST.view = visible();
      combo.querySelector('.st11-combo-t').textContent = ST.filter ? gname(ST.filter) : 'All games';
      var keep = {}; ST.sel.forEach(function (x) { keep[x] = 1; });
      ST.sel = ST.view.map(key).filter(function (k) { return keep[k]; });
      var h = '';
      ST.view.forEach(function (s, i) { var k = key(s); h += '<div class="st11-th' + (keep[k] ? ' on' : '') + '" data-i="' + i + '"><img loading="lazy" decoding="async" src="' + thumb(s) + '"' + (s.bUploaded ? '' : '') + '>' + (s.bUploaded ? '<b class="up" title="Uploaded"></b>' : '') + '</div>'; });
      grid.innerHTML = h;
      empty.textContent = ST.view.length ? '' : 'No screenshots have been taken for this game.';
      root.querySelector('[data-a=disk]').style.display = ST.filter ? '' : 'none';
      renderDet();
      // a thumbnail pressed in a game page's screenshot row opens that screenshot full size
      if (ST.openH) {
        var oi = -1; ST.view.forEach(function (s, i) { if (oi < 0 && String(s.hHandle) === ST.openH) oi = i; });
        ST.openH = null;
        if (oi >= 0) { ST.sel = [key(ST.view[oi])]; mark(); showLight(oi); var tt = grid.children[oi]; if (tt && tt.scrollIntoView) tt.scrollIntoView({ block: 'nearest' }); }
      }
    }
    function mark() { [].forEach.call(grid.children, function (c) { var s = ST.view[+c.getAttribute('data-i')]; c.classList.toggle('on', ST.sel.indexOf(key(s)) >= 0); }); renderDet(); }
    grid.addEventListener('click', function (e) {
      var t = e.target.closest('.st11-th'); if (!t) return;
      var i = +t.getAttribute('data-i'), k = key(ST.view[i]);
      if (e.shiftKey && ST.anchor >= 0) { var a = Math.min(ST.anchor, i), b = Math.max(ST.anchor, i); ST.sel = ST.view.slice(a, b + 1).map(key); }
      else if (e.ctrlKey || e.metaKey) { var p = ST.sel.indexOf(k); if (p >= 0) ST.sel.splice(p, 1); else ST.sel.push(k); ST.anchor = i; }
      else { ST.sel = [k]; ST.anchor = i; }
      mark();
    });
    grid.addEventListener('dblclick', function (e) { var t = e.target.closest('.st11-th'); if (t) showLight(+t.getAttribute('data-i')); });
    root.querySelector('.st11-list').addEventListener('click', function (e) { if (e.target === e.currentTarget || e.target === grid || e.target === empty) { ST.sel = []; mark(); } });

    // ---------- details
    var upState = {};
    function renderDet() {
      var S = selected(), n = S.length;
      if (!n) {
        det.innerHTML = '<div class="st11-dark"></div><div class="st11-nt">Share screenshots of your favorite games on the web</div><div class="st11-ni">Press F12 while in-game to take a screenshot<br><br>Select the screenshots you want to upload to your library online<br><br>Select multiple screenshots by holding the Shift or Control key<br><br>Set your screenshots’ visibility to Public to share them on the web</div>';
        return;
      }
      if (n > 1) {
        det.innerHTML = '<div class="st11-dark"></div><div class="st11-mimg"></div><div class="st11-mcount">' + n + '</div><div class="st11-msel">You’ve selected ' + n + ' screenshots.</div>' +
          '<div class="st11-mrow"><span>Total size:</span> <span class="st11-sz">…</span></div>' +
          '<div class="st11-mbtns"><button class="st11-btn" data-a="del">Delete</button><button class="st11-btn" data-a="up">Upload</button></div>';
        var tot = 0, left = S.length; S.forEach(function (s) { sizeOf(s, function (b) { tot += b || 0; if (--left === 0) { var z = det.querySelector('.st11-sz'); if (z) z.textContent = fmtSize(tot); } }); });
        return;
      }
      var s = S[0], k = key(s);
      var vis = upState[k] != null ? upState[k] : (s.ePrivacy || 2);
      det.innerHTML = '<div class="st11-dark"></div><div class="st11-pv"><img src="' + full(s) + '"></div>' +
        '<div class="st11-dt"><span class="st11-date">' + fmtDate(s.nCreated) + '</span><span class="st11-size"></span></div>' +
        (s.bUploaded ? '<div class="st11-cap ro">' + (s.strCaption ? esc(s.strCaption) : '') + '</div>' :
          '<textarea class="st11-cap" maxlength="140" placeholder="Add a caption…">' + esc(s.strCaption || '') + '</textarea><div class="st11-left"><span>140</span> chars left</div>') +
        (s.bUploaded ? '' : '<label class="st11-chk"><input type="checkbox"' + (s.bSpoilers ? ' checked' : '') + '><i></i>Tag as potential spoiler</label>') +
        '<div class="st11-vis">Visibility <select>' + [['8', 'Public'], ['4', 'Friends only'], ['2', 'Private']].map(function (o) { return '<option value="' + o[0] + '"' + (+o[0] === +vis ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
        '<div class="st11-btns"><button class="st11-btn" data-a="del">Delete</button>' + (s.bUploaded && +s.publishedFileID ? '<button class="st11-btn" data-a="view">View Online</button>' : '') + (s.bUploaded ? '' : '<button class="st11-btn" data-a="up">Upload</button>') + '</div>';
      sizeOf(s, function (b) { var z = det.querySelector('.st11-size'); if (z && b) z.textContent = '(' + fmtSize(b) + ' on disk)'; });
      var ta = det.querySelector('textarea'); if (ta) { var cl = det.querySelector('.st11-left span'); var upd = function () { cl.textContent = 140 - ta.value.length; }; ta.addEventListener('input', upd); upd(); }
      var sel = det.querySelector('.st11-vis select'); sel.addEventListener('change', function () { upState[k] = +sel.value; });
      det.querySelector('.st11-pv').addEventListener('click', function () { showLight(ST.view.indexOf(s)); });
    }
    function sizeOf(s, cb) {
      var k = key(s); if (ST.sizes[k] != null) return cb(ST.sizes[k]);
      fetch(full(s), { method: 'HEAD' }).then(function (r) { var b = +r.headers.get('content-length') || 0; ST.sizes[k] = b; cb(b); }).catch(function () { cb(0); });
    }

    // ---------- actions
    function dialog(title, body, buttons) {
      modal.innerHTML = '<div class="st11-dlg"><div class="st11-dlg-t">' + title + '</div><div class="st11-dlg-b">' + body + '</div><div class="st11-dlg-f"></div></div>';
      var f = modal.querySelector('.st11-dlg-f');
      buttons.forEach(function (b) { var x = el('button', 'st11-btn', b[0]); x.onclick = function () { modal.hidden = true; if (b[1]) b[1](modal); }; f.appendChild(x); });
      modal.hidden = false;
    }
    function doDelete() {
      var S = selected(); if (!S.length) return;
      var anyUp = S.some(function (s) { return s.bUploaded; });
      dialog('Screenshot Delete', '<div class="st11-warn">!</div><div class="st11-wt">Are you sure you want to permanently delete ' + (S.length > 1 ? 'these ' + S.length + ' screenshots' : 'this screenshot') + ' from your hard disk?</div>' + (anyUp ? '<label class="st11-chk"><input type="checkbox" class="st11-cloud"><i></i>Delete from Steam Cloud as well</label>' : ''),
        [['Delete', function (m) {
          var by = {}; S.forEach(function (s) { (by[s.strGameID] = by[s.strGameID] || []).push(s.hHandle); });
          var req = Object.keys(by).map(function (g) { return { gameID: g, rgHandles: by[g] }; });
          SC.DeleteLocalScreenshots(req).then(function () { ST.sel = []; return load(); });
        }], ['Cancel']]);
    }
    function doUpload() {
      var S = selected().filter(function (s) { return !s.bUploaded; }); if (!S.length) return;
      var btn = det.querySelector('[data-a=up]'); if (btn) { btn.disabled = true; btn.textContent = 'Uploading…'; }
      var ta = det.querySelector('textarea'), chk = det.querySelector('.st11-chk input'), single = S.length === 1;
      var chain = Promise.resolve(), fails = 0;
      S.forEach(function (s) {
        chain = chain.then(function () {
          var p = Promise.resolve();
          if (single && ta) p = p.then(function () { return APPS.SetLocalScreenshotCaption(s.strGameID, s.hHandle, ta.value); });
          if (single && chk) p = p.then(function () { return APPS.SetLocalScreenshotSpoiler(s.strGameID, s.hHandle, chk.checked); });
          return p.then(function () { return SC.UploadLocalScreenshot(s.strGameID, s.hHandle, upState[key(s)] || s.ePrivacy || 2); }).then(function (ok) { if (!ok) fails++; });
        });
      });
      chain.then(function () { return load(); }).then(function () { if (fails) dialog('Screenshot Upload', '<div class="st11-wt">' + fails + ' of ' + S.length + ' screenshots could not be uploaded.</div>', [['OK']]); });
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-a]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-a');
      if (a === 'all') { ST.sel = ST.view.map(key); mark(); }
      else if (a === 'disk') { try { SC.ShowScreenshotsOnDisk(String(ST.filter)); } catch (x) { } }
      else if (a === 'online') openUrl('https://steamcommunity.com/my/screenshots');
      else if (a === 'del') doDelete();
      else if (a === 'up') doUpload();
      else if (a === 'view') { var s = selected()[0]; if (s) openUrl('https://steamcommunity.com/sharedfiles/filedetails/?id=' + s.publishedFileID); }
    });

    // ---------- game selector
    function openMenu() {
      var items = [{ id: 0, name: 'All games' }].concat(ST.games); if (ST.filter && !ST.games.some(function (g) { return g.id === ST.filter; })) items.push({ id: ST.filter, name: gname(ST.filter) });
      menu.innerHTML = items.map(function (g) { return '<div class="st11-mi' + (g.id === ST.filter ? ' on' : '') + '" data-id="' + g.id + '">' + esc(g.name) + '</div>'; }).join('');
      var r = combo.getBoundingClientRect(); menu.style.left = (r.left - root.getBoundingClientRect().left) + 'px'; menu.style.top = (r.bottom - root.getBoundingClientRect().top - 1) + 'px'; menu.style.minWidth = r.width + 'px';
      menu.hidden = false;
    }
    combo.addEventListener('click', function (e) { e.stopPropagation(); if (menu.hidden) openMenu(); else menu.hidden = true; });
    menu.addEventListener('click', function (e) { var m = e.target.closest('.st11-mi'); if (!m) return; ST.filter = +m.getAttribute('data-id'); ST.sel = []; ST.anchor = -1; menu.hidden = true; render(); grid.parentNode.scrollTop = 0; });
    document.addEventListener('click', function () { menu.hidden = true; });

    // ---------- full size view (double-click a thumbnail or click the preview)
    var lightI = -1;
    function showLight(i) { if (i < 0 || i >= ST.view.length) return; lightI = i; light.innerHTML = '<img src="' + full(ST.view[i]) + '"><div class="st11-lc">' + (i + 1) + ' of ' + ST.view.length + '</div>'; light.hidden = false; }
    light.addEventListener('click', function () { light.hidden = true; });
    document.addEventListener('keydown', function (e) {
      if (light.hidden) { if (!modal.hidden && e.key === 'Escape') modal.hidden = true; return; }
      if (e.key === 'Escape') light.hidden = true; else if (e.key === 'ArrowRight') showLight(lightI + 1); else if (e.key === 'ArrowLeft') showLight(lightI - 1);
    });

    // every time the window is opened it takes the default size and sits centred, not the size it was last closed at
    function defSize() {
      var W = null; try { W = window.SteamClient && window.SteamClient.Window; } catch (e) { }
      function go() {
        try {
          var w = 1000, h = 660, sw = screen.availWidth || 1920, sh = screen.availHeight || 1080;
          w = Math.min(w, sw); h = Math.min(h, sh);
          var x = Math.max(0, Math.round((sw - w) / 2)), y = Math.max(0, Math.round((sh - h) / 2));
          if (W && W.ResizeTo) { try { W.ResizeTo(w, h, true); } catch (e) { } }
          window.resizeTo(w, h); if (W && W.MoveTo) { try { W.MoveTo(x, y); } catch (e) { } } window.moveTo(x, y);
        } catch (e) { }
      }
      // a maximised window ignores resizing: restore it first
      try {
        if (W && W.IsWindowMaximized && W.ToggleMaximize) {
          W.IsWindowMaximized().then(function (m) { if (m) { W.ToggleMaximize(); setTimeout(go, 250); } else go(); }, go);
          return;
        }
      } catch (e) { }
      go();
    }
    defSize();
    // right-click on a thumbnail: the actions Steam's own thumbnail menu has that can be done from here
    var ctx = el('div', 'st11-menu st11-ctx'); ctx.hidden = true; root.appendChild(ctx);
    function copyImg(s) {
      return fetch(full(s)).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(function (bm) {
        var c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0);
        return new Promise(function (ok) { c.toBlob(ok, 'image/png'); });
      }).then(function (png) { return navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]); });
    }
    grid.addEventListener('contextmenu', function (e) {
      var th = e.target.closest('.st11-th'); if (!th) return; e.preventDefault();
      var s = ST.view[+th.getAttribute('data-i')]; if (!s) return;
      if (ST.sel.indexOf(key(s)) < 0) { ST.sel = [key(s)]; mark(); }
      var one = ST.sel.length === 1;
      ctx.innerHTML = (s.bUploaded ? '' : '<div class="st11-mi" data-c="up">Share on Steam...</div>') + (one ? '<div class="st11-mi" data-c="copy">Copy to Clipboard</div><div class="st11-mi" data-c="save">Save Image...</div>' : '') + '<div class="st11-mi" data-c="del">Delete...</div>';
      ctx.__s = s; ctx.hidden = false;
      var rr = root.getBoundingClientRect(); ctx.style.left = Math.min(e.clientX - rr.left, rr.width - ctx.offsetWidth - 4) + 'px'; ctx.style.top = Math.min(e.clientY - rr.top, rr.height - ctx.offsetHeight - 4) + 'px';
    });
    ctx.addEventListener('click', function (e) {
      var m = e.target.closest('.st11-mi'); if (!m) return; var c = m.getAttribute('data-c'), s = ctx.__s; ctx.hidden = true;
      if (c === 'up') doUpload(); else if (c === 'del') doDelete();
      else if (c === 'copy') copyImg(s).catch(function () { });
      else if (c === 'save') { var a = document.createElement('a'); a.href = full(s); a.download = String(s.strUrl).split('/').pop(); document.body.appendChild(a); a.click(); a.remove(); }
    });
    document.addEventListener('click', function () { ctx.hidden = true; });
    // no browser context menu in this window (the caption box keeps it for copy and paste)
    document.addEventListener('contextmenu', function (e) { if (!(e.target && e.target.closest && e.target.closest('textarea, input'))) e.preventDefault(); }, true);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) defSize(); });
    load();
    setInterval(function () { if (applyReq()) { render(); defSize(); } }, 300);
    // Steam refreshes its own page when a screenshot is taken; refresh the list now and then
    setInterval(function () { if (!document.hidden && modal.hidden) { SC.GetAllAppsLocalScreenshotsCount().then(function (n) { if (n !== ST.all.length) load(); }); } }, 5000);
  }
})();
