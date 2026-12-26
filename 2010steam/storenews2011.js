/* Steam News page in the July 2011 layout (archived store.steampowered.com/news/, styles_storev5.css + styles_newsv5.css, captures of 4 June and 1 July 2011).
   Posts, channels and archive links come from the store's own server-rendered /oldnews/ page, so unread data, channel list and paging follow the live store. */
(function () {
  if (window.__st11n) return;
  var P = location.pathname;
  if (/^\/newshub(\/|$)/.test(P)) { location.replace('/news/'); return; }
  var VIEW = /^\/news\/app\/(\d+)\/view\/(\d+)\/?$/.exec(P), APP = /^\/news\/app\/(\d+)\/?$/.exec(P) || VIEW, FEEDS = { steam_client: ['Client Updates', '&feeds=steam_community_announcements&tags=patchnotes'], steam_blog: ['Steam Blog', '&feeds=steam_community_blog'] }, FM = /^\/(news|oldnews)\/?$/.test(P) && /[?&]st11=(steam_client|steam_blog)(&|$)/.exec(location.search), FEED = FM ? FEEDS[FM[1]] : null; if (FEED) APP = ['', '593110']; if (APP && APP[1] === '593110' && !FEED && !VIEW) APP = null; if (!APP && !/^\/(news|oldnews)\/?$/.test(P) && !/^\/news\/app\/593110\/?$/.test(P) && !VIEW) return;
  window.__st11n = 1;
  var B = 'https://millennium.host/v1/themes/Classic-Steam-Library/2010steam/img2011/news/';
  var CSS = String.raw`
html,body{overflow-x:hidden!important;overflow-y:auto!important;height:auto!important;position:static!important}
.FullModalOverlay,.page_header_ctn,.page_content_ctn,#application_root,.newspage_labsbanner,#news_hub_root,.responsive_page_frame>.responsive_page_content>.page_content_ctn{display:none!important}
body.partner_events,body{background:#000 linear-gradient(#3b3a38 0,#393836 70px,#31302e 110px,#1e1e1e 190px,#080808 290px,#000 390px) no-repeat!important}
#st11news{font:12px Arial,Helvetica,sans-serif;color:#fff;min-height:500px;padding:0 16px}
#st11news a{text-decoration:none;color:#fff}
#st11news a:hover{text-decoration:underline}
#st11news #main_content{width:940px;margin:0 auto;padding-top:6px;position:relative;z-index:2;text-align:left;height:auto;min-height:500px}
#st11news h1{font-size:30px;font-weight:normal;margin:0;color:#fff}
#st11news .block{margin-bottom:16px}
#st11news .block .block_header{position:relative;height:25px;line-height:25px;color:#d6d7d8;border-bottom:1px solid #000;font-weight:bold;font-size:12px;background-color:#292F35;background-image:url(${B}rightcol_bg_blue.png);background-repeat:no-repeat}
#st11news .block .block_header div{padding:0 16px;font-weight:bold;font-size:12px}
#st11news .block_content{border:none;border-left:1px solid #262626;background-color:#262626;background-image:url(${B}rightcol_bg_block.png);background-position:bottom right;background-repeat:no-repeat;font-size:12px;color:#b0aeac}
#st11news .block_content_inner{padding:16px;padding-right:8px}
#st11news a.linkbar{display:block;position:relative;height:22px;background-image:url(${B}bg_link_bar_news.png);background-repeat:no-repeat;background-position:right center;padding-top:8px;color:#B0AEAC;margin-bottom:2px;text-decoration:none;padding-left:4px;margin-right:8px;width:204px}
#st11news a.linkbar:hover{text-decoration:none;color:#fff}
#st11news a.linkbar_active,#st11news a.linkbar_active:hover{color:#000;background-color:#aeadab;background-image:none;margin-left:0;width:204px}
#st11news .page_title_area{padding-top:7px;margin-bottom:0}
#st11news .newsrightcol{float:left;width:670px}
#st11news .newsleftcol{float:right;margin-left:30px;width:238px;margin-top:10px}
#st11news .newsleftcol .block{margin-bottom:16px}
#st11news #main_header{float:left;margin-bottom:12px;margin-top:6px}
#st11news #viewmodelinks{float:right;margin-top:8px;margin-left:50px;font-size:10px;text-transform:uppercase}
#st11news .view_inactive{padding:2px 5px}
#st11news a.view_inactive,#st11news a.view_inactive:hover{color:#cbcac5}
#st11news .view_active{background-color:#5178a4;padding:2px 5px;color:#fff}
#st11news .block_sub_region{margin-bottom:12px}
#st11news .block_sub_region a{color:#B0AEAC}
#st11news .block_sub_region a:hover{text-decoration:underline;color:#fff}
#st11news .block_sub_header,#st11news .block_sub_header_channels{font-size:11px;color:#666465;margin-bottom:4px;text-transform:uppercase}
#st11news .block_sub_header_channels{margin-top:14px}
#st11news .searchbox_news{border:1px solid #82807c;background-color:#4d4b49;color:#a6a5a2;height:23px;padding-left:4px;margin-right:8px}
#st11news .searchbox_news input{border:none;background-color:#4d4b49;color:#b0aeac;margin-top:2px;white-space:nowrap;outline:none;width:163px;font:12px Arial,Helvetica,sans-serif}
#st11news .searchbox_news input.default{font-style:italic}
#st11news .searchbox_news img{vertical-align:middle}
#st11news .newshr{height:1px;width:100%;background-color:#383838;clear:left}
#st11news .newsHeadlineBlock{margin-top:6px}
#st11news .newsHeadlineBlock .feed{text-align:right;float:right;color:#666465;width:140px;overflow:hidden}
#st11news .newsHeadlineBlock .title a{color:#d4d4d4;text-decoration:none;outline:none}
#st11news .newsHeadlineBlock .title{float:left;clear:left;margin-left:0;width:440px;overflow:hidden;margin-bottom:6px;font-weight:normal;font-size:13px}
#st11news .newsHeadlineBlock .title:hover{color:#fff;text-decoration:underline}
#st11news .newsHeadlineBlock .date{float:left;margin-left:15px;color:#666465}
#st11news .newsPostBlock{margin-top:12px;margin-bottom:12px;clear:left;vertical-align:top}
#st11news .newsPostBlock .feed{margin-top:2px;clear:left;float:left;color:#666465;height:14px}
#st11news .newsPostBlock .headline{margin-bottom:1px}
#st11news .newsPostBlock .headline .date{margin-left:15px;float:right;clear:right;color:#666465}
#st11news .newsPostBlock .headline .posttitle{float:left;font-weight:normal;font-size:24px;width:562px}
#st11news .newsPostBlock .headline .posttitle a{color:#d4d4d4;text-decoration:none}
#st11news .newsPostBlock .headline .posttitle a:hover{text-decoration:underline}
#st11news .newsPostBlock .body{color:#BBB;margin-top:10px;line-height:17px;clear:left;margin-bottom:10px;font-size:12px;overflow:hidden}
#st11news .body img{float:left;clear:left;margin-right:12px;margin-bottom:12px;border-style:none;width:224px}
#st11news .body p img,#st11news .body .bb_paragraph img,#st11news .body img.emoticon{float:none;clear:both;width:auto;max-width:100%;margin-right:0}
#st11news .body p{margin:0 0 12px}
#st11news .body a{color:#fff;text-decoration:none}
#st11news .body a:hover{text-decoration:underline}
#st11news .body iframe,#st11news .body video{max-width:100%} #st11news .st11yt{margin:12px 0;padding:0;background:#000;border:1px solid #4d4b49;width:640px;max-width:100%;height:360px} #st11news .st11yt iframe{display:block;width:100%;height:100%;border:0}
#st11news .share{color:#666465;margin-top:5px;margin-bottom:0;float:left;font-size:10px;text-transform:uppercase;clear:both;line-height:14px}
#st11news .share img{vertical-align:middle}
#st11news .share a{color:#666465}
#st11news .newsPostBlock .body li{margin-left:32px;margin-top:8px;list-style-image:url(${B}dash1.gif);color:#999}
#st11news #more_posts{clear:both;color:#666465;text-align:center;padding:12px 0}
#st11news #st11nmore{display:block;clear:both;height:1px}
#st11news [id^=postcontent_]{clear:both;color:#BBB;line-height:17px;margin:6px 0 12px;overflow:hidden}
#st11news [id^=postcontent_] p{margin:0 0 12px}
#st11news .st11nempty{clear:both;color:#b0aeac;padding:24px 0}
`;
  /* the modern post pop-up is a modal <dialog>: while it is open the rest of the page is inert (no clicks), so close it whenever it appears */
  function killModal() { try { [].forEach.call(document.querySelectorAll('dialog'), function (d) { if (d.open) d.close(); }); var o = document.querySelector('.FullModalOverlay'); if (o && o.parentNode) o.parentNode.removeChild(o); } catch (e) { } }
  killModal(); new MutationObserver(killModal).observe(document.documentElement, { childList: true, subtree: true });
  var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function done() { window.__st11g ? window.__st11g.tok('news') : (window.__st11q = (window.__st11q || []).concat('news')); }
  var src = APP || /^\/news\/app\//.test(P) ? '/oldnews/' : '/oldnews/' + location.search;
  function bb(s) {
    s = String(s || '').replace(/\{STEAM_CLAN_IMAGE\}/g, 'https://clan.fastly.steamstatic.com/images').replace(/\{STEAM_CLAN_LOC_IMAGE\}/g, 'https://clan.fastly.steamstatic.com/images');
    if (/<(p|img|a|br|div|span|ul|li|strong|em|b|i)[\s>\/]/i.test(s) && !/\[(p|img|url|list)[\]= ]/i.test(s)) { return s.replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '').replace(/javascript:/gi, ''); }
    s = esc(s).replace(/&quot;/g, '"');
    var T = [[/\[img src=\\?"([^"\\]+)\\?"[^\]]*\]\s*\[\/img\]/gi, '<img src="$1">'], [/\[img\]([\s\S]*?)\[\/img\]/gi, '<img src="$1">'], [/\[p(?:\s[^\]]*)?\]/gi, '<p class="bb_paragraph">'], [/\[\/p\]/gi, '</p>'], [/\[(\/?)(b|i|u|h1|h2|h3)(?:\s[^\]]*)?\]/gi, '<$1$2>'], [/\[list\]/gi, '<ul>'], [/\[olist\]/gi, '<ol>'], [/\[\/list\]/gi, '</ul>'], [/\[\/olist\]/gi, '</ol>'], [/\[\/\*\]/g, ''], [/\[\*\]/g, '<li>'], [/\[url=\\?"?([^\]"\\]+)\\?"?\]/gi, '<a href="$1">'], [/\[\/url\]/gi, '</a>'], [/\[strike\]/gi, '<s>'], [/\[\/strike\]/gi, '</s>'], [/\[hr\]\[\/hr\]/gi, '<hr>'], [/\[previewyoutube=\\?"?([\w-]{6,16})[^\]]*\]\s*\[\/previewyoutube\]/gi, '<div class="st11yt"><iframe src="https://www.youtube-nocookie.com/embed/$1?rel=0&modestbranding=1" width="640" height="360" frameborder="0" allowfullscreen></iframe></div>'], [/\[(\/?)(previewyoutube|video|code|quote|spoiler|noparse|table|tr|td|th|h4|center|expand|dynamiclink|tabs|tab|carousel|gif|giphy|trailer|sticker)[^\]]*\]/gi, ''], [/\n/g, '<br>']];
    T.forEach(function (r) { s = s.replace(r[0], r[1]); });
    return s.replace(/<p class="bb_paragraph">\s*<\/p>/g, '');
  }
  var HB = {}, HL = /[?&]headlines=1/.test(location.search);
  function mkPost(n) {
    if (HL && !VIEW) return mkHead(n);
    var dt = new Date(n.date * 1000), now = new Date(), hm = ('0' + dt.getHours()).slice(-2) + ':' + ('0' + dt.getMinutes()).slice(-2);
    var ds = dt.toDateString() === now.toDateString() ? hm : dt.getDate() + ' ' + dt.toLocaleString('en', { month: 'short' }) + (dt.getFullYear() !== now.getFullYear() ? ' ' + dt.getFullYear() : '');
    var body = bb(n.contents), fl = n.feedlabel || (n.feedname === 'steam_community_blog' ? 'Steam News' : String(n.feedname || '').replace(/_/g, ' '));
    return '<div class="newshr"></div><div id="post_' + esc(n.gid) + '"><div class="newsPostBlock ' + esc(n.feedname) + '"><div class="headline"><div class="date">' + esc(ds) + '</div><div class="posttitle"><a href="' + esc(n.url) + '">' + esc(n.title) + '</a></div></div><div class="feed">' + esc(fl) + '</div><div style="clear:both"></div><div class="body">' + body + '</div><div style="clear:both"></div></div></div>';
  }
  function mkHead(n) {
    var dt = new Date(n.date * 1000), now = new Date(), ds = dt.toDateString() === now.toDateString() ? ('0' + dt.getHours()).slice(-2) + ':' + ('0' + dt.getMinutes()).slice(-2) : dt.getDate() + ' ' + dt.toLocaleString('en', { month: 'short' }) + (dt.getFullYear() !== now.getFullYear() ? ', ' + dt.getFullYear() : '');
    HB[n.gid] = n;
    var plain = String(n.contents || '').replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
    return '<div class="newshr"></div><div id="post_' + esc(n.gid) + '"><div class="newsHeadlineBlock" id="posthead_' + esc(n.gid) + '" title="' + esc(plain) + '"><div class="feed">' + esc(n.feedlabel || '') + '</div><div class="title"><a href="#">' + esc(n.title) + '</a></div><div class="date">' + esc(ds) + '</div></div><div id="postcontent_' + esc(n.gid) + '" style="display:none"></div></div>';
  }
  function viewItem(app, gid) { return fetch('/events/ajaxgetpartnerevent/?appid=' + app + '&event_gid=' + gid + '&l=english', { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (j) { var e = j && j.event; if (!e || !e.announcement_body) return []; return [{ gid: e.gid, date: e.rtime32_start_time || e.announcement_body.posttime, contents: e.announcement_body.body, title: String(e.event_name || '').trim(), url: location.href, feedname: 'steam_community_blog', feedlabel: 'Steam News' }]; }).catch(function () { return []; }); }
  function appNews(app, end) { return fetch('https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=' + app + '&count=10&maxlength=0&format=json' + (FEED ? FEED[1] : '') + (end ? '&enddate=' + end : '')).then(function (r) { return r.json(); }).then(function (j) { return (j.appnews && j.appnews.newsitems) || []; }); }
  Promise.all([fetch(src, { credentials: 'include' }).then(function (r) { return r.text(); }), APP ? (VIEW ? viewItem(VIEW[1], VIEW[2]) : appNews(APP[1])) : Promise.resolve(null), APP ? fetch('/api/appdetails?appids=' + APP[1] + '&filters=basic', { credentials: 'include' }).then(function (r) { return r.json(); }).catch(function () { return {}; }) : Promise.resolve(null)]).then(function (arr) {
    var t = arr[0], appItems = arr[1], ad = arr[2];
    var d = new DOMParser().parseFromString(t, 'text/html');
    var title = (d.querySelector('h2.pageheader') || {}).textContent || 'All News'; if (APP) { var an = ad && ad[APP[1]] && ad[APP[1]].data && ad[APP[1]].data.name; title = an ? (/news$/i.test(an) ? an : an + ' News') : 'News'; if (FEED) title = FEED[0]; }
    var headlines = /[?&]headlines=1/.test(location.search);
    var rc = d.querySelector('.newsrightcol');
    var news = d.getElementById('news'); if (APP) { news = document.createElement('div'); news.innerHTML = appItems.map(mkPost).join(''); }
    var more = APP ? null : d.getElementById('more_posts_url'); var lastD = APP && appItems.length ? appItems[appItems.length - 1].date : 0;
    var root = document.createElement('div'); root.id = 'st11news';
    var side = '';
    if (rc) {
      [].forEach.call(rc.querySelectorAll('.block'), function (b) {
        var hd = ((b.querySelector('.block_header') || {}).textContent || '').trim();
        if (/^Search/i.test(hd)) {
          side += '<div class="block"><div class="block_header"><div>Search</div></div><div class="block_content"><div class="block_content_inner"><div id="news_search"><form id="st11nsf" method="get" action="/news/search/"><div class="searchbox_news"><input name="term" type="text" class="default" value="enter search term" autocomplete="off"> | <a href="#" id="st11nsb"><img src="' + B + 'ico_search.gif" width="18" height="18" border="0"></a></div></form></div></div></div></div>';
        } else {
          var c = b.cloneNode(true);
          [].forEach.call(c.querySelectorAll('script,[onclick]'), function (x) { x.removeAttribute('onclick'); });
          side += c.outerHTML;
        }
      });
    }
    if (VIEW) headlines = false; var vm = headlines ? ['view_inactive', 'view_active'] : ['view_active', 'view_inactive'];
    var q = location.search.replace(/^\?/, '').replace(/(^|&)(headlines|emclan|emgid|patchnotes)=[^&]*/g, '').replace(/^&/, '');
    function vl(h) { return (APP ? P : '/news/') + '?' + (q ? q + '&' : '') + 'headlines=' + h; }
    var head = '<div class="page_title_area"><div id="main_header"><h1>' + esc(title) + '</h1></div>' + (VIEW ? '<div id="viewmodelinks"><a class="view_inactive" href="/news/">&#9668; All News</a></div></div>' : '<div id="viewmodelinks"><a class="' + vm[0] + '" href="' + vl(0) + '">Full Stories</a><a class="' + vm[1] + '" href="' + vl(1) + '">Headlines</a></div></div>');
    root.innerHTML = '<div id="main_content"><div class="newsrightcol">' + head + '<div style="clear:both"></div><div id="mainBlock"><div id="news"></div><br><div id="more_posts" style="display:none">...</div><span id="st11nmore"></span></div></div><div class="newsleftcol">' + side + '</div><div style="clear:both"></div></div>';
    [].forEach.call(root.querySelectorAll('.newsleftcol a.linkbar'), function (a) { var m = /[?&]feed=(steam_client|steam_blog)(&|$)/.exec(a.getAttribute('href') || ''); if (m) a.setAttribute('href', '/news/?st11=' + m[1]); if (FM) a.classList.toggle('linkbar_active', m && m[1] === FM[1]); });
    var nb = root.querySelector('#news');
    function share(url, ttl) {
      var u = encodeURIComponent(url), tt = encodeURIComponent(ttl), I = B;
      return '<div class="share">Share: &nbsp; <a href="https://www.facebook.com/sharer.php?u=' + u + '&t=' + tt + '" title="Share on Facebook" target="_blank"><img src="' + I + 'facebook.gif"></a> &nbsp; <a href="https://twitter.com/home?status=' + tt + '%20' + u + '" title="Share on Twitter" target="_blank"><img src="' + I + 'twitter.gif"></a> &nbsp; <a href="https://reddit.com/r/gaming/submit?url=' + u + '&title=' + tt + '" title="Submit to Reddit" target="_blank"><img src="' + I + 'reddit.gif"></a> &nbsp; <a href="https://digg.com/submit?url=' + u + '&title=' + tt + '" title="Share on Digg" target="_blank"><img src="' + I + 'digg.gif"></a> &nbsp; <a href="https://www.google.com/reader/link?url=' + u + '&title=' + tt + '" title="Share on Google Buzz" target="_blank"><img src="' + I + 'buzz_news.gif"></a></div>';
    }
    function fixPost(blk) {
      var dd = blk.querySelector('.date'); if (dd) { var tm = /^\s*(\d+):(\d+)\s*(am|pm)\s*$/i.exec(dd.textContent); if (tm) { var hh = +tm[1] % 12 + (/pm/i.test(tm[3]) ? 12 : 0); dd.textContent = ('0' + hh).slice(-2) + ':' + tm[2]; } }
      [].forEach.call(blk.querySelectorAll('img.capsule,.share,script'), function (x) { x.remove(); });
      var a = blk.querySelector('.posttitle a');
      if (a && blk.classList.contains('newsPostBlock')) { var sh = document.createElement('div'); sh.innerHTML = share(a.href, a.textContent); blk.appendChild(sh.firstChild); }
      var ta = blk.querySelector('.posttitle a'), tm2 = ta && /steamcommunity\.com\/ogg\/(\d+)\/announcements\/detail\/(\d+)/.exec(ta.getAttribute('href') || ''); if (tm2) { try { ta.setAttribute('href', '/news/app/' + tm2[1] + '/view/' + (BigInt(tm2[2]) - 1n).toString()); } catch (e) { } }
      [].forEach.call(blk.querySelectorAll('.body a'), function (x) { x.removeAttribute('target'); var h = x.getAttribute('href') || ''; var m = /^steam:\/\/openurl\/(.+)$/.exec(h); if (m) x.setAttribute('href', m[1]); });
    }
    function add(container) {
      [].forEach.call(container.children, function (ch) {
        if (!ch.id || ch.id.indexOf('post_') !== 0) { if (ch.classList && ch.classList.contains('newshr')) nb.appendChild(ch.cloneNode()); return; }
        var c = ch.cloneNode(true);
        [].forEach.call(c.querySelectorAll('.newsPostBlock,.newsHeadlineBlock'), fixPost);
        nb.appendChild(c);
      });
    }
    if (news) add(news);
    if (!nb.querySelector('[id^="post_"]')) nb.innerHTML = '<div class="st11nempty">There are no news items to display.</div>';
    // Headlines: expand a story in place
    nb.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.newsHeadlineBlock .title a'); if (!a) return;
      e.preventDefault();
      var id = a.closest('[id^="post_"]').id.replace('post_', ''), box = document.getElementById('postcontent_' + id);
      if (!box) return;
      if (box.getAttribute('data-ld')) { box.style.display = box.style.display === 'none' ? '' : 'none'; return; }
      box.setAttribute('data-ld', 1); box.style.display = '';
      if (HB[id]) { var nn = HB[id]; box.innerHTML = '<div class="body">' + bb(nn.contents) + '</div>'; box.insertAdjacentHTML('beforeend', share(nn.url, nn.title)); [].forEach.call(box.querySelectorAll('a'), function (x) { x.removeAttribute('target'); }); return; }
      box.innerHTML = '<div class="st11nempty">Loading...</div>';
      fetch('/news/post/' + id, { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (h) {
        var dd = new DOMParser().parseFromString('<div>' + h + '</div>', 'text/html'); var p = dd.querySelector('.newsPostBlock') || dd.body;
        [].forEach.call(p.querySelectorAll('img.capsule,.share,script'), function (x) { x.remove(); });
        box.innerHTML = p.innerHTML; var ts = box.querySelector('.posttitle a'); if (ts) box.insertAdjacentHTML('beforeend', share(ts.href, ts.textContent));
      }).catch(function () { box.innerHTML = ''; box.removeAttribute('data-ld'); });
    });
    // search box
    var inp = root.querySelector('#st11news input[name=term]'), form = root.querySelector('#st11nsf');
    if (inp) {
      inp.addEventListener('focus', function () { if (inp.classList.contains('default')) { inp.value = ''; inp.classList.remove('default'); } });
      inp.addEventListener('blur', function () { if (!inp.value) { inp.value = 'enter search term'; inp.classList.add('default'); } });
      root.querySelector('#st11nsb').addEventListener('click', function (e) { e.preventDefault(); if (!inp.classList.contains('default')) form.submit(); });
      form.addEventListener('submit', function (e) { if (inp.classList.contains('default')) e.preventDefault(); });
    }
    // endless paging, as in 2011: more stories load when the page end comes into view
    var next = more ? more.getAttribute('href') : (APP && appItems.length >= 10 ? 'app' : ''), busy = 0, sentinel = root.querySelector('#st11nmore'), mp = root.querySelector('#more_posts');
    function loadMore() {
      if (!next || busy) return; busy = 1; mp.style.display = '';
      (APP ? appNews(APP[1], lastD - 1).then(function (it) { return it.map(mkPost).join('') + (it.length >= 10 ? '<a id="more_posts_url" href="app"></a>' : '') + '<!--' + (it.length ? it[it.length - 1].date : 0) + '-->'; }) : fetch(next, { credentials: 'include' }).then(function (r) { return r.text(); })).then(function (h) {
        if (APP) { var mm = /<!--(\d+)-->/.exec(h); lastD = mm ? +mm[1] : 0; }
        var dd = new DOMParser().parseFromString('<div id="x">' + h + '</div>', 'text/html'); var x = dd.getElementById('x');
        var m = x.querySelector('#more_posts_url'); next = m ? m.getAttribute('href') : '';
        add(x); busy = 0; mp.style.display = 'none'; if (!next) io && io.disconnect();
      }).catch(function () { busy = 0; mp.style.display = 'none'; });
    }
    var io = window.IntersectionObserver ? new IntersectionObserver(function (en) { if (en[0].isIntersecting) loadMore(); }, { rootMargin: '600px' }) : null;
    if (io && next) io.observe(sentinel);
    // mount under the 2011 store header
    (function mount(n) {
      var nav = document.getElementById('st11nav');
      if (nav) { nav.parentNode.insertBefore(root, nav.nextSibling); done(); return; }
      if (n > 40) { document.body.insertBefore(root, document.body.firstChild); done(); return; }
      setTimeout(function () { mount(n + 1); }, 100);
    })(0);
  }).catch(function () { done(); });
})();
