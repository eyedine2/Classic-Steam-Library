/* 2010 skin loader.
   Millennium can inject only one script and one stylesheet per option value, and this skin is made of many files, each for certain windows.
   So the option "2010 Theme" injects this one file into every window, and it adds the others where Millennium's own patch rules would have:
   a rule matches the window's title or one of the classes on its <html> / <body>, like skin.json "Patches". Nothing here runs unless the
   option is on, so with it off the theme is exactly Classic Steam Library. */
const BASE = new URL('.', import.meta.url).href;

// [match, css, js]   (same meaning as MatchRegexString / TargetCss / TargetJs in a skin.json patch)
const RULES = [
	['.*', 'vars-abs.css', ['storesearch2010.js', 'storehdr2011.js', 'storehome2011.js', 'storeagecheck2010.js', 'storewish2014.js', 'storerec2014.js', 'storedlc2010.js', 'storepromo2010.js', 'communityprof2014.js', 'comm2014lib.js', 'communitygames2014.js', 'steamoldplayer.js']],
	['Supernav$', 'supernav2014.css', 'supernav_items.js'],
	['^SP Overlay', 'overlay2010.css', 'overlay2010.js'],
	['^Friends List$', 'friends.custom.css', null],
	// the windows Millennium's default patches give libraryroot.custom.* (this skin has its own versions of those files)
	['^Steam$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['^Steam Games List$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['^OverlayBrowser_Browser$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['^SP Overlay:', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['Menu$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['Supernav$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['^notificationtoasts_', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['^SteamBrowser_Find$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['^OverlayTab\d+_Find$', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['.ModalDialogPopup', 'libraryroot.custom.css', 'libraryroot.custom.js'],
	['.FullModalOverlay', 'libraryroot.custom.css', 'libraryroot.custom.js'],
];

const done = new Set();
function add(kind, file) {
	const url = BASE + file;
	if (done.has(url)) return;
	done.add(url);
	const head = document.head || document.documentElement;
	if (kind === 'css') head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: url }));
	else head.appendChild(Object.assign(document.createElement('script'), { src: url, type: 'module' }));
}
function classes() {
	return ((document.documentElement.className || '') + ' ' + (document.body ? document.body.className || '' : '')).split(/\s+/).filter(Boolean).map((c) => '.' + c);
}
function hit(pattern, title, cls) {
	try { if (title.match(pattern)) return true; } catch (e) { /* not a valid regex for a title */ }
	return cls.some((c) => c.includes(pattern));
}
function run() {
	// the 2015 colour set is chosen by Classic Steam Library's own option; follow it (see vars-abs.css)
	document.documentElement.classList.toggle('st11-2015', [...document.querySelectorAll('link')].some((l) => /2015steam\/vars2015\.css/.test(l.href)));
	const title = document.title || '', cls = classes();
	for (const [m, css, js] of RULES) {
		if (!hit(m, title, cls)) continue;
		(Array.isArray(css) ? css : css ? [css] : []).forEach((f) => add('css', f));
		(Array.isArray(js) ? js : js ? [js] : []).forEach((f) => add('js', f));
	}
}
run();
// the title and the window's classes can arrive after the first run: look again for a few seconds, and when the title changes
let n = 0;
const iv = setInterval(() => { run(); if (++n > 20) clearInterval(iv); }, 500);
const t = document.querySelector('title');
if (t) new MutationObserver(run).observe(t, { childList: true });
