/* ==========================================================================
   AlFalah Student Gate — Unified Navigation Controller (v1)
   Provides a consistent RTL top navigation bar across all student subpages:
   - Right (RTL start): Back to Student Portal
   - Center: School crest + portal title
   - Left  (RTL end):   Student name (if logged in) + Home + Logout
   ========================================================================== */
(function () {
  "use strict";

  const path = String(location.pathname || "/").toLowerCase();
  if (path === "/" || path === "/index.html") return;

  try {
    if (window.self !== window.top) return;
  } catch (e) {
    return;
  }

  function ensureFont() {
    if (document.querySelector('link[href*="fonts.googleapis.com"][href*="Tajawal"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;600;700;800;900&display=swap";
    document.head.appendChild(link);
  }

  function getSession() {
    try {
      const s = JSON.parse(localStorage.getItem("rased.student.session.v1") || "null");
      if (s && s.code && Number(s.expiresAt) > Date.now()) return s;
    } catch (e) {}
    return null;
  }

  function doLogout() {
    try {
      localStorage.removeItem("rased.student.session.v1");
    } catch (e) {}
    if (typeof window.logout === "function") {
      try {
        window.logout();
        return;
      } catch (e) {}
    }
    location.replace("https://rasededu.online/?logout=1");
  }

  const ICONS = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
  };

  function init() {
    ensureFont();
    if (document.getElementById("alfalahStudentBar")) return;

    const session = getSession();
    const bar = document.createElement("nav");
    bar.id = "alfalahStudentBar";
    bar.setAttribute("aria-label", "شريط التنقل الموحد لبوابة الطالب");

    // Right (RTL start): Back to Student Portal
    const start = document.createElement("div");
    start.className = "afs-group afs-start";
    const back = document.createElement("a");
    back.className = "afs-btn afs-btn-back";
    back.href = "/";
    back.setAttribute("aria-label", "العودة لبوابة الطالب");
    back.innerHTML = ICONS.back + '<span>العودة<span class="afs-label-long"> لبوابة الطالب</span></span>';
    start.appendChild(back);

    // Center: Crest + Title
    const center = document.createElement("a");
    center.className = "afs-center";
    center.href = "/";
    center.innerHTML =
      '<img class="afs-logo" src="/favicon.png" alt="شعار مدارس الفلاح">' +
      '<div class="afs-brand"><strong>بوابة الطالب الرقمية</strong><span>مدارس الفلاح الأهلية</span></div>';

    // Left (RTL end): Student badge + Main Gate + Logout (only if logged in)
    const end = document.createElement("div");
    end.className = "afs-group afs-end";

    if (session && session.name) {
      const pill = document.createElement("span");
      pill.className = "afs-student-pill";
      pill.textContent = session.name;
      pill.title = session.name;
      end.appendChild(pill);
    }

    const home = document.createElement("a");
    home.className = "afs-btn afs-btn-home";
    home.href = "https://rasededu.online/";
    home.setAttribute("aria-label", "البوابة الرئيسية");
    home.innerHTML = ICONS.home + "<span>الرئيسية</span>";
    end.appendChild(home);

    if (session) {
      const out = document.createElement("button");
      out.type = "button";
      out.className = "afs-btn afs-btn-logout";
      out.setAttribute("aria-label", "تسجيل الخروج");
      out.innerHTML = ICONS.logout + '<span class="afs-label-long">خروج</span>';
      out.addEventListener("click", doLogout);
      end.appendChild(out);
    }

    bar.appendChild(start);
    bar.appendChild(center);
    bar.appendChild(end);

    document.body.prepend(bar);
    document.body.classList.add("af-student-subpage");

    if (!document.getElementById("afSchoolsUmbrellaFoot")) {
      const foot = document.createElement("div");
      foot.id = "afSchoolsUmbrellaFoot";
      foot.setAttribute("dir", "rtl");
      foot.style.cssText = "text-align:center;padding:12px 14px 18px;font:700 12px Tajawal,Tahoma,Arial,sans-serif;";
      foot.innerHTML =
        '<a href="https://schoolsedu.web.app" target="_blank" rel="noopener noreferrer" ' +
        'style="display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:999px;' +
        'border:1px solid rgba(201,151,44,.5);background:rgba(255,255,255,.94);color:#004c3f;' +
        'text-decoration:none;box-shadow:0 2px 8px rgba(0,42,34,.08);">' +
        'إحدى بوابات منصة <strong dir="ltr" style="color:#006653">schools</strong> التعليمية</a>';
      const style = document.createElement("style");
      style.textContent = "@media print{#afSchoolsUmbrellaFoot{display:none!important}}";
      document.head.appendChild(style);
      document.body.appendChild(foot);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
