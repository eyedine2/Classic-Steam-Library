// The hover menus under STORE / LIBRARY / COMMUNITY / profile with the 2013/2014 client's entries (the #steam_subnav_* strings in its SteamUI.dll, grouped as they sit in the binary) in place of today's:
//   today's Store: Featured, Discovery Queue, Wishlist, Personal Calendar, Points Shop, News, Charts      -> 2014: Featured, News, Recommended, Wishlist, Stats
//   today's Library: Home, Collections, Downloads                                                         -> Games, Media, Tools, Downloads (the 2010 headings)
//   today's Community: Home, Discussions, Workshop, Market, Broadcasts                                    -> 2014: Home, Discussions, Workshop, Market (Greenlight, which the 2014 client had, is removed: the program is gone)
//   today's Profile: Activity, Profile, Friends, Groups, Content, Badges, Inventory, Steam Replay          -> 2014: Activity, Profile, Friends, Groups, Content, Badges, Inventory
// To go back to today's lists, remove the "supernav_items.js" entry from skin.json.
(function () {
  var S = 'https://store.steampowered.com/', C = 'https://steamcommunity.com/', ME = C + 'my/';
  var lists = {
    'Store Supernav': [['Featured', S], ['News', S + 'news/'], ['Recommended', S + 'recommended/'], ['Wishlist', S + 'wishlist/'], ['Stats', S + 'charts/?st11stats=1']],
    'Library Supernav': [['Games', 'lib:games'], ['Media', 'lib:media'], ['Tools', 'lib:tools'], ['Downloads', 'lib:downloads']],
    'Community Supernav': [['Home', C], ['Discussions', C + 'discussions/'], ['Workshop', C + 'workshop/'], ['Market', C + 'market/']],
    'Profile Supernav': [['Activity', ME + 'home/'], ['Profile', ME], ['Friends', ME + 'friends/'], ['Groups', ME + 'groups/'], ['Content', ME + 'screenshots/'], ['Badges', ME + 'badges/'], ['Inventory', ME + 'inventory/']]
  };
  var items = lists[document.title]; if (!items) return;
  var bc; try { bc = new BroadcastChannel('st11nav'); } catch (e) { }
  function fix() {
    var first = document.querySelector('[role=menuitem]'); if (!first) return;
    var box = first.parentElement;
    if (box.querySelectorAll('[data-st11i]').length === items.length && box.children.length === items.length) return;
    var tpl = first.cloneNode(false); tpl.removeAttribute('data-st11i');
    while (box.firstChild) box.removeChild(box.firstChild);
    items.forEach(function (it) {
      var d = tpl.cloneNode(false); d.setAttribute('data-st11i', it[0]); d.textContent = it[0];
      d.onclick = function () {
        if (it[1].indexOf('lib:') === 0) { if (bc) bc.postMessage(it[1].slice(4)); }
        else { try { window.opener.MainWindowBrowserManager.ShowURL(it[1]); } catch (e) { } }
        try { SteamClient.Window.HideWindow(); } catch (e) { }
      };
      box.appendChild(d);
    });
  }
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
  fix();
})();
