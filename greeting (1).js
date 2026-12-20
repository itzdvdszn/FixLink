// FixLink: header greeting + onboarding links. Needs `supabaseClient` from index.html.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var wanted = q.get("signup") || (q.get("signin") ? "signin" : "") || (q.get("skip") ? "skip" : "");
  if (wanted) { try { localStorage.setItem("fixlink_welcomed", "1"); } catch (e) {} }

  function initials(n) {
    var p = String(n || "").trim().split(/\s+/).filter(Boolean);
    return ((p[0] || "F")[0] + (p[1] ? p[1][0] : "")).toUpperCase();
  }
  function render(session) {
    var box = document.querySelector(".header-actions");
    var el = $("fixlinkGreeting");
    if (!box) return;
    if (!session || !session.user) { if (el) el.remove(); return; }
    var meta = session.user.user_metadata || {};
    var pro = meta.role === "professional";
    var name = meta.full_name || (session.user.email || "there").split("@")[0];
    var shown = pro ? (meta.business_name || name) : name.split(/\s+/)[0];
    if (!el) {
      el = document.createElement("a");
      el.id = "fixlinkGreeting";
      el.className = "fixlink-greeting";
      el.href = "profile.html";
      box.insertBefore(el, box.firstChild);
    }
    el.textContent = "";
    var av = document.createElement("span"); av.className = "fg-av"; av.textContent = initials(shown);
    var t = document.createElement("span"); t.className = "fg-t";
    if (pro) {
      var s = document.createElement("small"); s.textContent = "Welcome to FixLink,";
      var b = document.createElement("strong"); b.textContent = shown;
      t.appendChild(s); t.appendChild(b);
    } else {
      var h = document.createElement("strong"); h.textContent = "Hi, " + shown;
      t.appendChild(h);
    }
    el.appendChild(av); el.appendChild(t);
    el.setAttribute("aria-label", pro ? "Welcome to FixLink, " + shown : "Hi, " + shown);
  }
  function openFlow(session) {
    if (!wanted || wanted === "skip" || (session && session.user)) return;
    var click = function (id) { var b = $(id); if (b) b.click(); };
    if (wanted === "signin") click("accountBtn");
    else {
      click("createAccountBtn");
      if (wanted === "professional") setTimeout(function () { click("professionalSignup"); }, 80);
    }
  }
  function start() {
    if (typeof supabaseClient === "undefined") return;
    supabaseClient.auth.getSession().then(function (r) {
      var s = r && r.data && r.data.session;
      if (s) { try { localStorage.setItem("fixlink_welcomed", "1"); } catch (e) {} }
      render(s);
      setTimeout(function () { openFlow(s); }, 150);
      if (wanted && window.history.replaceState) history.replaceState(null, "", location.pathname);
    });
    supabaseClient.auth.onAuthStateChange(function (_e, s) { render(s); });
  }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
