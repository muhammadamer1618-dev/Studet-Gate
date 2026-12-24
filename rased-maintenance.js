/* نظام راصد — محرك قفل البوابات ووضع الصيانة المركزي v2 (قفل مستقل لكل بوابة + حماية الصفحات الفرعية + توفير قراءات Spark) */
(function () {
  "use strict";
  if (window.__RASED_MAINT_LOADED) return;
  window.__RASED_MAINT_LOADED = true;

  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyAfgSV-6IMkXncgPWxY69omKfvFtGakgk",
    authDomain: "results2026-7c0dd.firebaseapp.com",
    projectId: "results2026-7c0dd",
    storageBucket: "results2026-7c0dd.firebasestorage.app",
    messagingSenderId: "241421115694",
    appId: "1:241421115694:web:96f55fd9fd1d5b18b31abf"
  };
  const COLLECTION = "systemSettings";
  const DOCUMENT = "maintenance";
  const OVERLAY_ID = "rasedMaintenanceOverlay";
  const CACHE_KEY = "rased.maintenance.v2";

  let lastKnownState = null;

  function getRole() {
    try {
      return String(
        sessionStorage.getItem("currentUserRole") ||
        localStorage.getItem("currentUserRole") ||
        ""
      ).trim().toLowerCase();
    } catch (_) { return ""; }
  }

  function isAdminPath() {
    const p = String(location.pathname || "").toLowerCase();
    return /(?:^|\/)(?:admin|audit-log|control-center|settings|executive-dashboard)\.html$/i.test(p);
  }

  function isBypassed() {
    const r = getRole();
    return window.RASED_MAINTENANCE_BYPASS === true ||
      r === "admin" || r === "superadmin" ||
      isAdminPath();
  }

  function detectPortal() {
    if (window.RASED_PORTAL) return String(window.RASED_PORTAL).toLowerCase();
    const ws = String(document.body?.dataset?.rasedWorkspace || "").toLowerCase();
    if (ws === "teacher" || ws === "supervisor" || ws === "student") return ws;
    if (ws === "admin") return "admin";

    const path = String(location.pathname || "").toLowerCase();
    if (/\/student-gate\//.test(path) || /(?:student|exam-schedule|parent-activities|parent-guidance|interactive-play)\.html$/.test(path)) {
      return "student";
    }
    if (/(?:supervisor|comparison|monitoring|teacher-performance|data-quality|exam-monitoring|academic-development|top10)\.html$/.test(path)) {
      return "supervisor";
    }
    if (/(?:teacher|activities-teacher|blank-grade-sheet|grade-improvement|retest-notices|student-followup|students-without-marks|question-banks|remote-learning|staff-files|teacher-training|english-activities|interactive-activities|student-achievements|student-portfolio|virtual-classroom|weekly)\.html$/.test(path)) {
      return "teacher";
    }
    const r = getRole();
    if (r === "student" || r === "parent") return "student";
    if (r === "supervisor") return "supervisor";
    if (r === "teacher") return "teacher";
    return "portal";
  }

  function portalLockedInfo(data) {
    if (!data || typeof data !== "object") return { locked: false, portal: detectPortal(), message: "" };
    // Ignore legacy stale scheduled flags only if global enabled wasn't manually set
    const globalLocked = data.enabled === true && data.scheduled !== true && !data.startAt;
    const portal = detectPortal();
    const portals = (data.portals && typeof data.portals === "object") ? data.portals : {};
    const portalLocked = portal !== "admin" && portal !== "portal" && portals[portal] === true;
    const locked = globalLocked || portalLocked;
    const customMsgs = (data.portalMessages && typeof data.portalMessages === "object") ? data.portalMessages : {};
    const msg = String(
      (!globalLocked && customMsgs[portal] && String(customMsgs[portal]).trim()) ||
      data.message ||
      "المنصة مغلقة مؤقتًا للتحديث أو الصيانة — نعتذر عن أي إزعاج ونعود إليكم قريبًا."
    ).trim();
    return { locked, globalLocked, portalLocked, portal, message: msg };
  }

  function isMaintenanceActive(data) {
    return portalLockedInfo(data).locked;
  }

  function portalBadgeTitle(info) {
    if (info.globalLocked) return { chip: "🛠️ صيانة شاملة للمنصة", heading: "المنصة مغلقة مؤقتًا" };
    if (info.portal === "student") return { chip: "🔒 بوابة الطالب وولي الأمر", heading: "بوابة الطالب مغلقة مؤقتًا" };
    if (info.portal === "teacher") return { chip: "🔒 بوابة المعلم", heading: "بوابة المعلم مغلقة مؤقتًا" };
    if (info.portal === "supervisor") return { chip: "🔒 بوابة المشرف", heading: "بوابة المشرف مغلقة مؤقتًا" };
    return { chip: "🛠️ صيانة مؤقتة", heading: "البوابة مغلقة مؤقتًا" };
  }

  function resolveLogoUrl() {
    try { return new URL("logo.jpeg", location.href).href; }
    catch (_) { return "logo.jpeg"; }
  }

  function ensureStyles() {
    if (document.getElementById("rasedMaintenanceStyles")) return;
    const style = document.createElement("style");
    style.id = "rasedMaintenanceStyles";
    style.textContent = `
      @import url("https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap");
      #rasedMaintenanceOverlay{
        position:fixed;inset:0;z-index:2147483647;
        display:flex;align-items:center;justify-content:center;padding:20px;
        background:radial-gradient(circle at top,#0a6d5c 0%,#004c3f 48%,#002922 100%);
        font-family:"Cairo","Tajawal",Tahoma,Arial,sans-serif !important;
        direction:rtl;text-align:center;color:#fff;
      }
      #rasedMaintenanceOverlay *{box-sizing:border-box;font-family:"Cairo","Tajawal",Tahoma,Arial,sans-serif !important}
      #rasedMaintenanceOverlay .rm-box{
        width:min(620px,95vw);padding:38px 28px 26px;
        border:1.5px solid rgba(201,151,44,.6);border-radius:24px;
        background:rgba(0,30,25,.42);backdrop-filter:blur(8px);
        box-shadow:0 24px 70px rgba(0,0,0,.38);
      }
      #rasedMaintenanceOverlay .rm-logo-ring{
        width:94px;height:94px;margin:0 auto 14px;padding:5px;border-radius:50%;
        background:#fff;border:3px solid #c9972c;
        box-shadow:0 0 0 6px rgba(201,151,44,.16),0 10px 26px rgba(0,0,0,.28);
        display:flex;align-items:center;justify-content:center;
      }
      #rasedMaintenanceOverlay .rm-logo-ring img{width:100%;height:100%;object-fit:contain;border-radius:50%}
      #rasedMaintenanceOverlay .rm-school{font-size:14px;font-weight:800;color:#f3dea0;margin-bottom:8px}
      #rasedMaintenanceOverlay .rm-chip{
        display:inline-block;padding:5px 14px;border-radius:999px;
        background:rgba(201,151,44,.18);border:1px solid rgba(243,222,160,.45);
        color:#fae8b0;font-size:12.5px;font-weight:800;margin-bottom:10px;
      }
      #rasedMaintenanceOverlay h1{margin:0 0 12px;font-size:clamp(24px,4.5vw,34px);font-weight:900;color:#fff;line-height:1.25}
      #rasedMaintenanceOverlay .rm-msg{
        margin:0 auto 22px;padding:15px 18px;border-radius:14px;
        background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);
        white-space:pre-wrap;font-size:clamp(16px,2.8vw,20px);line-height:1.7;
        color:#fff !important;font-weight:700;text-shadow:none !important;
      }
      #rasedMaintenanceOverlay .rm-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:20px}
      #rasedMaintenanceOverlay .rm-btn{
        border:0;border-radius:12px;padding:10px 20px;font-size:13.5px;font-weight:800;
        cursor:pointer;background:#c9972c;color:#fff;
        box-shadow:0 6px 18px rgba(0,0,0,.22);transition:transform .14s ease,filter .14s ease;
      }
      #rasedMaintenanceOverlay .rm-btn:hover{transform:translateY(-1px);filter:brightness(1.06)}
      #rasedMaintenanceOverlay .rm-btn.ghost{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28)}
      #rasedMaintenanceOverlay .rm-credit{
        padding-top:14px;border-top:1px solid rgba(255,255,255,.18);
        font-size:12px;font-weight:700;color:rgba(255,255,255,.8);
      }
      body.rased-maintenance-active{overflow:hidden !important}
    `;
    document.head.appendChild(style);
  }

  function removeOverlay() {
    document.getElementById(OVERLAY_ID)?.remove();
    document.body?.classList.remove("rased-maintenance-active");
  }

  function showOverlay(info) {
    if (isBypassed()) { removeOverlay(); return; }
    ensureStyles();
    const meta = portalBadgeTitle(info);
    let overlay = document.getElementById(OVERLAY_ID);
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = OVERLAY_ID;
      overlay.setAttribute("role", "alertdialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.innerHTML = `
        <div class="rm-box">
          <div class="rm-logo-ring"><img src="${resolveLogoUrl()}" alt="شعار مدارس الفلاح الأهلية"></div>
          <div class="rm-school">مدارس الفلاح الأهلية — نظام راصد</div>
          <div class="rm-chip"></div>
          <h1></h1>
          <div class="rm-msg"></div>
          <div class="rm-actions">
            <button type="button" class="rm-btn" id="rmReloadBtn">🔄 إعادة المحاولة</button>
            <button type="button" class="rm-btn ghost" id="rmHomeBtn">🏠 الرئيسية</button>
          </div>
          <div class="rm-credit">تصميم محمد عامر أحمد</div>
        </div>`;
      document.body.appendChild(overlay);
      overlay.querySelector("#rmReloadBtn")?.addEventListener("click", () => location.reload());
      overlay.querySelector("#rmHomeBtn")?.addEventListener("click", () => { location.href = "index.html"; });
    }
    overlay.querySelector(".rm-chip").textContent = meta.chip;
    overlay.querySelector("h1").textContent = meta.heading;
    overlay.querySelector(".rm-msg").textContent = info.message;
    document.body.classList.add("rased-maintenance-active");
  }

  function render(data) {
    lastKnownState = data || null;
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data: lastKnownState, at: Date.now() })); } catch (_) {}
    const info = portalLockedInfo(data);
    if (info.locked) showOverlay(info);
    else removeOverlay();
    window.dispatchEvent(new CustomEvent("rased:maintenance", { detail: { active: info.locked, info, data: data || null } }));
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = [...document.scripts].find(s => s.src === src);
      if (existing) {
        if (window.firebase) return resolve();
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const tag = document.createElement("script");
      tag.src = src;
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.appendChild(tag);
    });
  }

  async function start() {
    if (isBypassed()) return;
    // Fast paint from current tab session only (never stale cross-day localStorage!)
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && cached.data && Date.now() - cached.at < 5 * 60 * 1000) {
        lastKnownState = cached.data;
        const info = portalLockedInfo(cached.data);
        if (info.locked) showOverlay(info);
      }
    } catch (_) {}

    try {
      if (!window.firebase) {
        await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js");
      } else if (!firebase.firestore) {
        await loadScript("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js");
      }
      if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      const store = firebase.firestore();
      store.collection(COLLECTION).doc(DOCUMENT).onSnapshot(
        snap => render(snap.exists ? snap.data() : null),
        err => {
          console.warn("[Rased maintenance] snapshot error (keeping last state):", err?.code || err);
          // Do NOT blindly unlock a locked portal on temporary quota/network error
          if (lastKnownState && portalLockedInfo(lastKnownState).locked) {
            showOverlay(portalLockedInfo(lastKnownState));
          }
        }
      );
    } catch (error) {
      console.warn("[Rased maintenance] init error (keeping last state):", error?.message || error);
    }
  }

  window.rasedMaintenanceIsActive = isMaintenanceActive;
  window.rasedMaintenancePortalInfo = portalLockedInfo;
  window.rasedMaintenanceRender = render;

  const boot = () => {
    if (document.body) start();
    else setTimeout(boot, 80);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();