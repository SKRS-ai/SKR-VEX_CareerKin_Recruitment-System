/* KinIDIndex — shared site behaviour: mobile nav overlay + session-aware header. */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var overlay = document.getElementById("navOverlay");
  var closeBtn = document.querySelector(".nav-close");

  function setOverlay(open) {
    if (!overlay) return;
    overlay.classList.toggle("open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle) toggle.addEventListener("click", function () { setOverlay(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setOverlay(false); });
  if (overlay) {
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOverlay(false); });
    });
  }

  /* Session-aware header: signed-in members get a Dashboard link. */
  function applySession(session) {
    var link = document.getElementById("navLogin");
    if (link && session) {
      link.textContent = "My Vault";
      link.setAttribute("href", "dashboard.html");
    }
  }
  if (window.KIN_AUTH && window.KIN_AUTH.getSession) {
    window.KIN_AUTH.getSession().then(applySession).catch(function () {});
  }
})();
