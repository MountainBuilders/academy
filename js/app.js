// app.js = starts everything. It is the last file to load, so all the pieces are ready.
window.MB = window.MB || {};

(() => {
  const { el, icon } = MB;

  // ---------- THE MENU ----------
  // To add a page: write it in js/pages/, give it an address in js/core/router.js,
  // load the file in index.html, and add a line here.
  const menu = [
    ["dashboard", "#/", "layout-dashboard", "Dashboard"],
    ["search", "#/search", "search", "Search"],
    ["courses", "#/courses", "book-open", "Courses"],
    ["challenge", "#/challenge", "target", "Weekly Challenge"],
    ["code", "#/code", "square-terminal", "Coding"],
    ["lab", "#/lab", "zap", "Circuit Lab"], // practice electronics on the screen
    ["chat", "#/chat", "message-square", "AI Chat"],
    ["toolkit", "#/toolkit", "layers", "Prompt Toolkit"],
    ["tools", "#/tools", "compass", "AI Tools"],
    ["fitness", "#/fitness", "dumbbell", "Health and Fitness"],
    ["projects", "#/projects", "folder-kanban", "Projects"],
    ["showcase", "#/showcase", "star", "Showcase"],
    ["join", "#/join", "users", "Join the Team"],
    ["progress", "#/progress", "mountain", "Progress"],
    ["performance", "#/performance", "gauge", "My Performance"], // tests and results of every course
    ["profile", "#/profile", "user", "Skill Profile"],
    ["background", "#/background", "wallpaper", "Background Editor"],
    MB.account.on && ["account", "#/account", "shield", "Account"], // only when accounts are switched on in js/config.js
    ["settings", "#/settings", "settings", "Settings"]
  ].filter(Boolean);
  const links = menu.map(([page, href, picture, label]) => el("a", { href, "data-page": page }, icon(picture, 20), el("span", null, label)));
  MB.fill(document.getElementById("menu-links"), links.map((link) => el("li", null, link)));

  // The small social media links at the bottom of the menu
  MB.fill(document.getElementById("menu-socials"), MB.config.socials.map(([picture, name, href]) =>
    el("li", null, el("a", { href, target: "_blank", rel: "noopener", title: name, "aria-label": name }, icon(picture, 21)))));

  // The router calls this every time a page opens
  MB.markMenu = (page) => links.forEach((link) => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  // ---------- THE MENU ON PHONES ----------
  const menuButton = document.getElementById("menu-button");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    MB.fill(menuButton, icon(open ? "x" : "menu", 24), el("span", { class: "only-for-screen-readers" }, open ? "Close menu" : "Open menu"));
  };
  setMenu(false);
  menuButton.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.getElementById("menu-shade").addEventListener("click", () => setMenu(false));
  document.getElementById("menu").addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !document.body.classList.contains("menu-open")) return;
    setMenu(false);
    menuButton.focus();
  });

  // For people who use a keyboard: jump over the menu
  document.getElementById("skip").addEventListener("click", () => document.getElementById("page").focus());

  // ---------- TWO TABS AT ONCE ----------
  // If another tab saved something, show the newest version when this tab is used again
  let outdated = false;
  window.addEventListener("storage", () => { outdated = true; });
  window.addEventListener("focus", () => {
    if (!outdated || document.querySelector("dialog[open]")) return; // don't change the page behind an open window
    outdated = false;
    MB.backgrounds.show();
    MB.refresh();
  });

  // ---------- GO ----------
  MB.backgrounds.show();
  MB.ai.check();
  MB.startRouter();
  MB.account.start();
})();
