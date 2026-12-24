/* Brings back Steam's old store trailer player (pre July 2025): the store page still loads Valve's own HighlightPlayer code and v6 CSS,
   so this only rebuilds the old HTML it expects from the page's trailer/screenshot data, then starts it. */
(function () {
  if (window.__stOld) return; window.__stOld = 1;
  if (!/(^|\.)store\.steampowered\.com$/.test(location.hostname)) return;
  var pl = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this.closest && this.closest('.gamehighlight_desktopcarousel')) return Promise.resolve(); return pl.apply(this, arguments); };
  /* Valve's fullscreen button swaps the video to data('hd-src') first; DASH trailers have none, so src became "undefined" and the stream died. Fullscreen the container directly instead. */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.fullscreen_button'); if (!b) return;
    var c = b.closest('.highlight_player_item.highlight_movie'), v = c && c.querySelector('video'); if (!v || !v.__dash) return;
    e.stopImmediatePropagation(); e.preventDefault();
    var fs = document.fullscreenElement || document.webkitFullscreenElement;
    if (fs) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (c.requestFullscreen || c.webkitRequestFullscreen).call(c);
  }, true);
  var DASHURL ='https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/dash.all.min.js';
  function withDash(cb) { if (window.dashjs) return cb(); var s = document.createElement('script'); s.src = DASHURL; s.onload = cb; document.head.appendChild(s); }
  function patchHP() {
    if (HighlightPlayer.prototype.__stDash) return; HighlightPlayer.prototype.__stDash = 1;
    var orig = HighlightPlayer.prototype.LoadMovie;
    HighlightPlayer.prototype.LoadMovie = function ($c, bUser) {
      var mpd = $c.attr('data-dash-mpd'); if (!mpd) return orig.apply(this, arguments);
      var id = this.GetMovieId($c), $t = $JFromIDOrElement('movie_' + id), self = this;
      if ($t.length) { $t.trigger('play'); return; }
      var $v = $J('<video/>', { id: 'movie_' + id, playsinline: true, 'class': 'highlight_player_item highlight_movie', poster: $c.attr('data-poster'), preload: 'none' });
      window.g_bUserSelectedTrailer = bUser; $c.append($v); $v.videoControls();
      $v.on('ended', function () { self.Transition(); });
      withDash(function () { var pl = dashjs.MediaPlayer().create(); pl.initialize($v[0], mpd, document.visibilityState !== 'hidden'); $v[0].__dash = pl; });
    };
  }  var tries = 0;
  function build(el) {
    if (el.__sto) return;
    var p; try { p = JSON.parse(el.dataset.props); } catch (e) { return; }
    if (typeof HighlightPlayer !== 'function' || typeof window.$J !== 'function') { if (tries++ < 200) setTimeout(function () { build(el); }, 100); return; }
    el.__sto = 1; patchHP();
    var app = (/\/app\/(\d+)/.exec(location.pathname) || [])[1];
    var mv = [], ss = [], urls = [], first = '';
    (p.trailers || []).forEach(function (t) { var m = /\/apps\/(\d+)\//.exec(t.thumbnail || ''); if (m) { var d = (t.dashManifests || []).filter(function (u) { return /h264/.test(u); })[0] || (t.dashManifests || [])[0]; mv.push({ id: m[1], thumb: t.thumbnail, poster: t.poster, dash: /\/apps\/\d+\/[0-9a-f]{20,}\//.test(t.thumbnail) ? d : '' }); } });
    (p.screenshots || []).forEach(function (x, i) { var m = /^(.*\/ss_[0-9a-f]+)\./.exec(x.thumbnail || ''); if (m) { urls.push(m[1] + '_SIZE_.jpg'); ss.push({ i: i, thumb: x.thumbnail, full: x.full }); } });
    var B = 'https://cdn.akamai.steamstatic.com/steam/apps/';
    var area = '', strip = '';
    mv.forEach(function (t) {
      area += '<div class="highlight_player_item highlight_movie" style="display:none" data-dash-mpd="' + (t.dash || '') + '" id="highlight_movie_' + t.id + '" data-poster="' + t.poster + '" data-webm-source="' + B + t.id + '/movie480.webm" data-webm-hd-source="' + B + t.id + '/movie_max.webm" data-mp4-source="' + B + t.id + '/movie480.mp4" data-mp4-hd-source="' + B + t.id + '/movie_max.mp4"></div>';
      strip += '<div class="highlight_strip_item highlight_strip_movie" id="thumb_movie_' + t.id + '"><img class="movie_thumb" src="' + t.thumb + '"></div>';
    });
    ss.forEach(function (s, k) {
      area += '<div class="highlight_player_item highlight_screenshot" style="display:none" id="highlight_screenshot_' + k + '"><div class="screenshot_holder"><a class="highlight_screenshot_link" href="' + s.full + '" target="_blank"><img src=""></a></div></div>';
      strip += '<div class="highlight_strip_item highlight_strip_screenshot" id="thumb_screenshot_' + k + '"><img src="' + s.thumb + '"></div>';
    });
    if (!mv.length && !ss.length) { (window.__st11g ? window.__st11g.tok('pl') : (window.__st11q = (window.__st11q || []).concat('pl'))); return; }
    var w = (mv.length + ss.length) * 120 + 2;
    var box = document.createElement('div'); box.id = 'sto-old';
    box.innerHTML = '<div id="highlight_player_area">' + area + '</div>'
      + '<div class="highlight_strip" id="highlight_strip"><div class="highlight_strip_scroll" id="highlight_strip_scroll" style="width:' + w + 'px">' + strip + '</div></div>'
      + '<div class="slider_ctn" id="highlight_slider_area" style="display:none"><div class="slider_left"><span></span></div><div class="slider_right"><span></span></div><div class="slider"><div class="handle"><div class="handle_left"></div><div class="handle_right"></div></div></div></div>';
    el.style.display = 'none'; el.parentNode.insertBefore(box, el);
    [].forEach.call(el.querySelectorAll('video'), function (v) { try { v.pause(); } catch (e) {} });
    try { window.g_HighlightPlayer = new HighlightPlayer({ elemPlayerArea: 'highlight_player_area', elemStrip: 'highlight_strip', elemStripScroll: 'highlight_strip_scroll', elemSlider: 'highlight_slider_area', rgScreenshotURLs: urls }); } catch (e) { console.error('old player failed', e); el.style.display = ''; box.remove(); } (function chk(n) { var it = document.querySelector('#highlight_strip_scroll .highlight_strip_item'), im = it && it.querySelector('img'); var pv = document.querySelector('#highlight_player_area video'), pi = pv && pv.poster ? (pv.__pi || (pv.__pi = (function (u) { var x = new Image(); x.src = u; return x; })(pv.poster))) : null, first = document.querySelector('#highlight_player_area .highlight_player_item[style*=block], #highlight_player_area .highlight_player_item:not([style*=none])'); if ((it && it.offsetWidth > 0 && it.offsetWidth <= 130 && im && im.complete && (pv ? (pi ? pi.complete : true) : !!first)) || n > 36) (window.__st11g ? window.__st11g.tok('pl') : (window.__st11q = (window.__st11q || []).concat('pl'))); else setTimeout(function () { chk(n + 1); }, 50); })(0);
  }
  function scan() { var l = document.querySelectorAll('.gamehighlight_desktopcarousel'); for (var i = 0; i < l.length; i++) build(l[i]); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();
