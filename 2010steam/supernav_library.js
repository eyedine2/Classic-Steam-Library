// Library's own hover menu: the client's Home / Collections / Downloads are replaced by the 2010 headings. A click is sent to the main window (BroadcastChannel) which switches section exactly as the headings do.
(function () {
  var items = [['Games', 'games'], ['Media', 'media'], ['Tools', 'tools'], ['Downloads', 'downloads']], bc;
  try { bc = new BroadcastChannel('st11nav'); } catch (e) { return; }
  function fix() {
    var first = document.querySelector('[role=menuitem]'); if (!first) return;
    var box = first.parentElement;
    if (box.querySelectorAll('[data-st11i]').length === items.length && box.children.length === items.length) return;
    var tpl = first.cloneNode(false); tpl.removeAttribute('data-st11i');
    while (box.firstChild) box.removeChild(box.firstChild);
    items.forEach(function (it) {
      var d = tpl.cloneNode(false); d.setAttribute('data-st11i', it[1]); d.textContent = it[0];
      d.onclick = function () { bc.postMessage(it[1]); try { SteamClient.Window.HideWindow(); } catch (e) { } };
      box.appendChild(d);
    });
  }
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
  fix();
})();
