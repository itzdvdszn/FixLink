# FixLink redesign, round 3: new homepage layout

Upload to the repo root (replace the old ones):
index.html, app.css, script.js, live.js, sw.js
New file: icons.js
(Also needed if you have not uploaded them yet: greeting.js, welcome.html, settings.html)

- Homepage: header nav, hero with the technician photo, Our Services photo grid with line icons, trust strip, Featured Professionals cards, "Join FixLink today" panel, 5-tab bottom bar.
- Works in light and dark mode.
- Professional cards now have a "View Profile" button. Message and Request are inside the profile window.
- live.js: fixed a missing function line (loadLivePros) and a variable name clash with script.js. Before this, live.js crashed on load, so real professionals and booking requests did not work.
