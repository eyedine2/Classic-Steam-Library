/* Store page background: for games without the 2010-style page_bg_generated.jpg, pick a screenshot that has no text/HUD.
   Starts from the last screenshot (usually the best) and reads each one with Tesseract.js (bundled in ./ocr). Result is cached per game. */
(function () {
  if (window.__st11pick) return;
  var m = /^\/app\/(\d+)/.exec(location.pathname); if (!m) return; var APP = m[1];
  var T = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/ocr/', MAXTEXT = 0, TRY = 8;
  function apply(u) { var im = new Image(); im.onload = im.onerror = function () { document.documentElement.style.setProperty('--st11shot', 'url(' + u + ')'); document.documentElement.classList.add('st11fade'); }; im.src = u; }
  function ld(u) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = u; s.onload = res; s.onerror = function () { rej(new Error('load ' + u)); }; document.head.appendChild(s); }); }
  function worker() {
    return Promise.all([window.Tesseract ? 0 : ld(T + 'tesseract.min.js?v=1'), window.__ST11_ENG ? 0 : ld(T + 'eng.b64.js?v=1'), fetch(T + 'worker.min.js').then(function (r) { return r.text(); })]).then(function (a) {
      var pre = "var __b=atob('" + window.__ST11_ENG + "');var __u=new Uint8Array(__b.length);for(var __i=0;__i<__b.length;__i++)__u[__i]=__b.charCodeAt(__i);var __f=self.fetch;self.fetch=function(u,o){if(/traineddata/.test(String(u)))return Promise.resolve(new Response(__u,{status:200}));return __f.apply(self,arguments)};\n";
      var blob = URL.createObjectURL(new Blob([pre + a[2]], { type: 'text/javascript' }));
      return Tesseract.createWorker('eng', 1, { workerPath: blob, workerBlobURL: false, corePath: T + 'tesseract-core-simd-lstm.wasm.js', langPath: 'https://x.invalid', gzip: true, cacheMethod: 'none', logger: function () { } });
    }).then(function (w) { return w.setParameters({ tessedit_pageseg_mode: '11' }).then(function () { return w; }); });
  }
  /* confident words (3+ letters, or 2+ digits, at 75%+ confidence): menus, HUD labels, timers and captions produce these; grain and foliage only produce low-confidence noise */
  function textCount(w, url) { return w.recognize(url).then(function (r) { return (r.data.words || []).filter(function (x) { return x.confidence >= 75 && (/[A-Za-z]{3,}/.test(x.text) || /\d{2,}/.test(x.text)); }).length; }); }
  /* the developer's page background is dim and soft: enlarge it and stretch its levels so any text in it becomes readable, then count confident words */
  function genText(w, url) {
    return new Promise(function (res, rej) { var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { res(i); }; i.onerror = function () { rej(new Error('img')); }; i.src = url; }).then(function (im) {
      var c = document.createElement('canvas'); c.width = im.naturalWidth * 2; c.height = im.naturalHeight * 2; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
      var d = x.getImageData(0, 0, c.width, c.height), p = d.data, h = new Uint32Array(256), k, tot = c.width * c.height, acc = 0, hi = 255, v;
      for (k = 0; k < p.length; k += 4) h[(p[k] * 0.3 + p[k + 1] * 0.59 + p[k + 2] * 0.11) | 0]++;
      for (v = 255; v >= 0; v--) { acc += h[v]; if (acc > tot * 0.01) { hi = v; break; } }
      var g = 255 / Math.max(hi, 40); for (k = 0; k < p.length; k += 4) { p[k] = Math.min(255, p[k] * g); p[k + 1] = Math.min(255, p[k + 1] * g); p[k + 2] = Math.min(255, p[k + 2] * g); }
      x.putImageData(d, 0, 0); return w.recognize(c);
    }).then(function (r) { var ws = r.data.words || []; return ws.filter(function (q) { return q.confidence >= 70 && /[A-Za-z]{3,}/.test(q.text); }).length; });
  }  window.__st11pick = function (sh, genOK) {
    var key = 'st11bg_' + APP, root = document.documentElement, fb = sh && sh.length ? sh[Math.max(0, sh.length - 2)].path_full : null;
    var GEN = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + APP + '/page_bg_generated.jpg';
    var done = false, w = null;
    function show() { root.classList.remove('st11hold'); root.classList.add('st11fade'); }
    function fin(u, cache) {
      if (done) return; done = true;
      if (w) try { w.terminate(); } catch (e) { }
      if (!u) { try { if (cache) localStorage.setItem(key, 'g'); } catch (e) { } show(); return; }
      if (u === 'NONE') { try { if (cache) localStorage.setItem(key, 'n'); } catch (e) { } root.style.setProperty('--st11gen', 'none'); root.style.setProperty('--st11shot', 'none'); show(); return; }
      try { if (cache) localStorage.setItem(key, sh.length + '|' + u); } catch (e) { }
      var im = new Image(); im.onload = im.onerror = function () { root.style.setProperty('--st11gen', 'none'); root.style.setProperty('--st11shot', 'url(' + u + ')'); show(); }; im.src = u;
    }
    setTimeout(function () { fin(genOK ? null : fb, false); }, 14000);
    worker().then(function (wk) {
      w = wk; if (done) { wk.terminate(); return; }
      function shots() {
        var best = null, bestN = 1e9, i = sh.length - 1, stop = Math.max(0, sh.length - TRY);
        (function next() {
          if (done) return;
          if (i < stop) { fin('NONE', true); return; }
          var u = sh[i].path_full; i--;
          textCount(wk, u).then(function (n) { if (n < bestN) { bestN = n; best = u; } if (n <= MAXTEXT) fin(u, true); else next(); }).catch(function () { next(); });
        })();
      }
      if (genOK) genText(wk, GEN).then(function (n) { if (n < 3) fin(null, true); else if (sh.length) shots(); else fin('NONE', true); }).catch(function () { fin(null, false); });
      else if (sh.length) shots(); else fin(null, false);
    }).catch(function () { fin(genOK ? null : fb, false); });
  };
})();




