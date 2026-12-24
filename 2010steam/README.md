# 2010 skin

An optional skin for Classic Steam Library that restyles the Library, store, community pages, profiles, in-game overlay and screenshot manager after Valve's 2010 client ("A Brand New Steam") and the 2014 client's own layout files.

It is off by default. Turn it on in Steam Settings > Millennium > Themes > Classic Steam Library (the cog), option **2010 Theme**. With it off, nothing in this folder is loaded and the theme is exactly as before.

## How it fits in

- Nothing outside this folder was changed, except `skin.json`: it gets the options **2010 Theme** and **2010 Game page colour base** (conditions and configuration entries only).
- Millennium can inject one script and one stylesheet per option value, so the option injects `loader.js`. It adds the other files of this folder for the same windows that skin.json patches would match (title or window classes), and the 2010 files go in after the ones from the main theme, so they override them.
- The 2013/2015 colour option still works with the skin. `vars-abs.css` repeats the colour sets' image variables with full addresses, because relative image paths in them point into the theme root and would break when used from a stylesheet in this folder. It is generated from `2013steam/vars2013.css` and `2015steam/vars2015.css`; if images are added there, add them to `vars-abs.css` too.
- With the skin on, the main theme's own files still load first (`libraryroot.custom.*`, `webkit.css`, the colour set). The skin's files replace its rules, but rules of the main theme that the skin does not redefine stay active.
- Web addresses of the skin's files contain the theme folder name (`Classic-Steam-Library`), which is how Millennium installs this theme.

## Credits and notices

- Built on Classic Steam Library by naii_ (eyedine2).
- Steam, the Steam logo and the 2010 and 2014 client artwork and layouts are the property of Valve Corporation. This project is not affiliated with or endorsed by Valve. Valve artwork is included only to recreate the old look and will be removed on request.
