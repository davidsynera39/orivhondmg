(function () {
  if (window.__orivonDesktop) return;
  window.__orivonDesktop = true;

  // No landing page: anything that would show it goes to login (or the dashboard if signed in).
  function fixHash() {
    if (!location.hash || location.hash === "#" || location.hash === "#/") location.hash = "#/login";
  }
  window.addEventListener("hashchange", fixHash);
  fixHash();

  // Retractable side panel, remembered between launches.
  var KEY = "orivon-sidebar-collapsed";
  function saved() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function save(v) { try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) {} }

  function ensure() {
    var shell = document.querySelector(".app-shell");
    var head = shell && shell.querySelector(".sidebar-head");
    if (!shell || !head || shell.dataset.od) return;
    shell.dataset.od = "1";
    var hide = document.createElement("button");
    hide.className = "od-collapse"; hide.title = "Hide side panel"; hide.setAttribute("aria-label", "Hide side panel"); hide.innerHTML = "&#171;";
    var show = document.createElement("button");
    show.className = "od-expand"; show.title = "Show side panel"; show.setAttribute("aria-label", "Show side panel"); show.innerHTML = "&#187;";
    function set(on) { shell.classList.toggle("od-collapsed", on); save(on); }
    hide.addEventListener("click", function () { set(true); });
    show.addEventListener("click", function () { set(false); });
    head.appendChild(hide);
    shell.appendChild(show);
    if (saved()) shell.classList.add("od-collapsed");
  }
  new MutationObserver(ensure).observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
