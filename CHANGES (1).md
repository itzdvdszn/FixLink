# FixLink redesign, phase 1

New: welcome.html, app.css, greeting.js
Changed: index.html, script.js, sw.js, settings.html

- welcome.html: "Welcome to FixLink" with Individual / Organization cards. Opens the existing customer or professional sign-up (index.html?signup=customer|professional). First-time visitors are sent here once (flag: fixlink_welcomed).
- greeting.js: top-right greeting. Individuals see "Hi, <first name>". Organizations see "Welcome to FixLink, <business name>".
- index.html: adds app.css, greeting.js, the first-visit redirect and an optional "Business name" field on the professional sign-up form.
- script.js: saves business_name in the sign-up metadata. Also fixes a syntax error in getRenderedPros (line 34) that stopped the whole file from running.
- settings.html: larger grouped rows, profile card, Business section for organizations, working Sign out.
- sw.js: cache version v13 and the new files added.
- Upload all files in this folder to the repo root, replacing the old ones.
