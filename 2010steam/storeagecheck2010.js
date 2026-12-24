// Age check page ("Please enter your birth date to continue") as the store showed it in August 2010, rebuilt from the Wayback Machine capture of
// store.steampowered.com/agecheck/app/22330/ (15 Aug 2010): its markup, and the rules it used from styles_storev5.css / styles_gamev5.css (#agegate_box, #agegate_disclaim,
// .btn_checkout_green, div#main / div#main_content). The modern page stays in the document, hidden, and does the real work: the 2010 form fills in its own birth date
// controls and presses its View Page button, so Steam's current age check, cookies and redirect all still happen.
(function () {
  if (window.__st11age) return;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname) || !/^\/agecheck\/(app|sub|bundle)\/\d+\/?/.test(location.pathname)) return;
  window.__st11age = 1;
  var IMG = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/';
  var CSS = String.raw`
html.st11age body { background: #000 linear-gradient(#3b3a38 0, #393836 70px, #31302e 110px, #1e1e1e 190px, #080808 290px, #000 390px) no-repeat !important; }
html.st11age body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #ffffff; font-size: 12px; overflow-y: scroll; }
html.st11age body > #StoreTemplate, html.st11age body > .FullModalOverlay, html.st11age body > div[class*="Modal"], html.st11age #st11agesrc { display: none !important; }
#st11agepage #main_content, #st11agepage #main_content * { box-sizing: content-box; margin: 0px; padding: 0px; }
#st11agepage #main_content a { text-decoration: none; color: #ffffff; }
#st11agepage #main_content a:hover { text-decoration: underline; }
#st11agepage img { border: none; }
#st11agepage div#main { background: none; }
#st11agepage div#main_content { width: 940px; margin: 0px auto; min-height: 100%; height: 100%; padding-top: 16px; position: relative; z-index: 2; text-align: left; }
#st11agepage h2 { font-size: 24px; font-weight: normal; color: #ffffff; }
#st11agepage #agegate_box { background-color: #262626; border: 1px solid #4d4b49; text-align: center; padding: 35px 0px 35px 0px; }
#st11agepage #agegate_box h2 { font-size: 14px; margin: 35px 0px 20px 0px; }
#st11agepage #agegate_disclaim { font-size: 11px; color: #626366; text-align: center; margin-top: 6px; }
#st11agepage #agegate_box select { background-color: #4d4b49; border: solid #82807c 1px; padding: 2px; color: #ffffff; font: 13.3333px Arial; }
#st11agepage #agegate_err { color: #c15755; font-size: 12px; margin-top: 14px; min-height: 0; }
#st11agepage #main_content .btn_checkout_green { display: inline-block; position: relative; height: 28px; background-repeat: repeat-x; padding: 0px 17px; text-transform: uppercase; font-size: 11px; color: #ffffff; line-height: 24px; text-align: center; background-image: url(IMGimg2011/btn_checkout_active_bg.png); cursor: pointer; }
#st11agepage #main_content a.btn_checkout_green, #st11agepage #main_content a.btn_checkout_green:hover { text-decoration: none; color: #ffffff !important; }
#st11agepage .btn_checkout_green .leftcap, #st11agepage .btn_checkout_green .rightcap { position: absolute; top: 0px; height: 28px; width: 4px; background-image: url(IMGimg2011/btn_checkout_active_corners.png); }
#st11agepage .btn_checkout_green .leftcap { left: 0px; background-position: left; }
#st11agepage .btn_checkout_green .rightcap { right: 0px; background-position: right; }
#st11agepage .btn_checkout_green.disabled { cursor: default; filter: grayscale(1) brightness(.7); }
#st11agepage footer#footer { margin-top: 0; }
`.replace(/IMG/g, IMG);
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var sleep = function (t) { return new Promise(function (r) { setTimeout(r, t); }); };
  function tok() { try { window.__st11g.tok('age'); } catch (e) { } }
  function press(e) {
    var r = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, view: window, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, button: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true };
    ['pointerover', 'pointerenter', 'mouseover', 'pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(function (t) {
      var C = /^pointer/.test(t) ? PointerEvent : MouseEvent; e.dispatchEvent(new C(t, Object.assign({}, o, { buttons: /down/.test(t) ? 1 : 0 })));
    });
  }
  function sourceBits() {
    var sec = document.querySelector('#StoreTemplate section') || document.querySelector('section');
    if (!sec) return null;
    var img = sec.querySelector('img[width="460"]') || sec.querySelector('img');
    var cbs = [].slice.call(sec.querySelectorAll('[role=combobox]'));
    var btn = [].slice.call(sec.querySelectorAll('button')).filter(function (b) { return /view page/i.test(b.textContent); })[0];
    if (!img || cbs.length < 3 || !btn) return null;
    return { img: img, cbs: cbs, btn: btn };
  }
  async function setCombo(cb, text) {
    if (cb.textContent.trim() === text) return true;
    press(cb);
    for (var i = 0; i < 12; i++) {
      await sleep(80);
      var o = [].slice.call(document.querySelectorAll('[role=option]')).filter(function (x) { return x.textContent.trim() === text; })[0];
      if (o) { press(o); await sleep(120); return cb.textContent.trim() === text; }
    }
    return false;
  }
  function build(src) {
    var name = (src.img.getAttribute('alt') || '').replace(/\s*\(\d{4}\)\s*$/, '');
    if (name) document.title = name + ' on Steam';
    [].forEach.call(document.querySelectorAll('link[rel=stylesheet],style'), function (n) { if (!/millennium\.host/.test(n.href || '') && !n.hasAttribute('data-st11keep') && !/st11/.test(n.textContent || '')) n.remove(); });
    var st = document.createElement('style'); st.setAttribute('data-st11keep', '1'); st.textContent = CSS; document.head.appendChild(st);
    document.documentElement.classList.add('st11age', 'st11fr');
    var orig = document.getElementById('footer'); if (orig) orig.id = 'footer_modern';
    var y = new Date().getFullYear(), days = '', yrs = '', mon = '';
    for (var d = 1; d <= 31; d++) days += '\n\t\t\t<option value="' + d + '">' + d + '</option>';
    MONTHS.forEach(function (m) { mon += '\n\t\t\t<option value="' + m + '">' + m + '</option>'; });
    for (var k = 1900; k <= y; k++) yrs += '\n\t\t\t<option value="' + k + '"' + (k === y ? ' selected="true"' : '') + '>' + k + '</option>';
    var w = document.createElement('div'); w.id = 'st11agepage';
    w.innerHTML = '<div id="responsive_page_template_content"><div id="main"><div id="main_content"><div id="agegate_box">\n' +
      '<form id="st11ageform" style="margin:0;padding:0;">\n<img src="' + src.img.src + '" width="460" height="215">\n<h2>Please enter your birth date to continue:</h2>\n\n' +
      '<select name="ageDay">' + days + '\n</select>\n\n<select name="ageMonth">' + mon + '\n</select>\n\n<select name="ageYear">' + yrs + '\n</select>\n' +
      '<a class="btn_checkout_green" id="st11ageenter" href="#"><div class="leftcap"></div><div class="rightcap"></div>Enter</a>\n</form>\n<div id="agegate_err"></div></div>\n' +
      '<div id="agegate_disclaim">This data is for verification purposes only and will not be stored.</div>\n<br clear="all"></div></div>' +
      '<footer id="footer"></footer></div>';
    document.body.appendChild(w);
    var f = document.getElementById('st11ageform'), sel = f.querySelectorAll('select'), btn = document.getElementById('st11ageenter'), err = document.getElementById('agegate_err'), busy = 0;
    async function submit() {
      if (busy) return; busy = 1; btn.classList.add('disabled'); err.textContent = '';
      var s = sourceBits();
      try {
        if (!s) throw 0;
        var ok = await setCombo(s.cbs[0], sel[0].value) && await setCombo(s.cbs[1], sel[1].value) && await setCombo(s.cbs[2], sel[2].value);
        if (!ok) throw 0;
        press(s.btn);
        await sleep(2500);
        // still here: the age check was refused; show whatever Steam said
        var msg = '';
        [].forEach.call(document.querySelectorAll('[role=dialog], .FullModalOverlay, [class*="Modal"]'), function (n) { if (!msg && n.id !== 'st11agepage' && /\w/.test(n.textContent)) msg = n.textContent.trim().replace(/\s+/g, ' ').slice(0, 160); });
        err.textContent = msg || 'Please enter a valid birth date.';
        var close = [].slice.call(document.querySelectorAll('button')).filter(function (b) { return /^(ok|close|cancel)$/i.test(b.textContent.trim()) && !b.closest('#st11agepage'); })[0]; if (close) press(close);
      } catch (e) { err.textContent = 'Please enter a valid birth date.'; }
      busy = 0; btn.classList.remove('disabled');
    }
    btn.addEventListener('click', function (e) { e.preventDefault(); submit(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
    tok();
  }
  // The modern page is a server-rendered React page that hydrates a moment after load; if it hydrates after we've built, React rewrites <html>/<body> and drops our page.
  // So wait for the form's button to be live (React props attached), and rebuild if anything removes the page afterwards.
  var tries = 0, builds = 0, mq = 0;
  function live(s) { return Object.keys(s.btn).some(function (k) { return /^__reactProps\$/.test(k); }); }
  (function wait() {
    var s = sourceBits();
    if (s && s.img.src && (live(s) || tries > 40)) { guard(); return; }
    if (++tries > 120) { tok(); return; }
    setTimeout(wait, 50);
  })();
  function guard() {
    function ensure() {
      mq = 0;
      if (document.getElementById('st11agepage') && document.documentElement.classList.contains('st11age') && document.documentElement.classList.contains('st11fr')) return;
      if (builds >= 12) return;
      var s = sourceBits(); if (!s) return;
      var old = document.getElementById('st11agepage'); if (old) old.remove();
      builds++; build(s);
    }
    ensure();
    new MutationObserver(function () { if (!mq) { mq = 1; setTimeout(ensure, 30); } }).observe(document.documentElement, { childList: true, subtree: false, attributes: true, attributeFilter: ['class'] });
    new MutationObserver(function () { if (!mq) { mq = 1; setTimeout(ensure, 30); } }).observe(document.body, { childList: true });
  }
})();
