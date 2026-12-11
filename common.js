// Shared helpers and behaviour for every page.
window.TKB = (function () {
  const site = window.SITE;
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), site);
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const initials = (name) =>
    name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // Simple text slots: <span data-text="event.title"></span>
  document.querySelectorAll("[data-text]").forEach((node) => {
    const value = get(node.dataset.text);
    if (value) node.textContent = value;
  });

  // Mobile nav
  const nav = $(".nav");
  const toggle = $(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  return { site, get, $, el, initials };
})();
