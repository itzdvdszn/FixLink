// FixLink line icons (service categories + small UI glyphs). Loaded before script.js.
(function () {
  var wrap = function (p, s) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var P = {
    plumb: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
    carpent: '<path d="M14 4l6 6-3 3-6-6zM12 9L4 17l3 3 8-8"/>',
    electric: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    paint: '<rect x="4" y="3" width="14" height="6" rx="1"/><path d="M18 6h2v5h-8v3M10 14h4v7h-4z"/>',
    brick: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>',
    ac: '<path d="M12 3v18M4 7.5l16 9M4 16.5l16-9"/>',
    weld: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    glass: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
    tile: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
    clean: '<path d="M14 3l-3 8M9 11h8l-1 4H8zM8 15l-2 6M12 15v6M16 15l2 6"/>',
    mechanic: '<path d="M3 15v-3l2-5h14l2 5v3zM3 15v3h3v-3M18 15v3h3v-3"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/>',
    furniture: '<path d="M7 4h10v8H7zM6 12h12v3H6zM8 15v5M16 15v5"/>',
    build: '<path d="M3 11l9-8 9 8v10H3zM9 21v-6h6v6"/>',
    land: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>',
    gen: '<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 7V5M17 7V5M12 10l-2 3h4l-2 3"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'
  };
  var KEYS = [['plumb','plumb'],['carpent','carpent'],['electric','electric'],['paint','paint'],['brick','brick'],['weld','weld'],['glass','glass'],['tile','tile'],['clean','clean'],['mechanic','mechanic'],['furniture','furniture'],['landscap','land'],['generator','gen'],['phone','phone'],['build','build'],['mason','build'],['ac ','ac'],['air','ac']];
  window.fixlinkIcon = function (name) {
    var n = String(name || "").toLowerCase() + " ";
    if (n.indexOf("ac ") === 0) return wrap(P.ac);
    for (var i = 0; i < KEYS.length; i++) if (n.indexOf(KEYS[i][0]) !== -1) return wrap(P[KEYS[i][1]]);
    return "";
  };
  window.fixlinkUI = {
    star: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#f5a900" stroke="#f5a900" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    pin: wrap(P.plumb.replace(/.*/, '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'), 14),
    clock: wrap('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 14),
    arrow: wrap('<path d="M5 12h14M13 6l6 6-6 6"/>', 16)
  };
})();
