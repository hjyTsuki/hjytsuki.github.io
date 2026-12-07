(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-navigation");
  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", open);
  });
  navigation?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  window.matchMedia("(min-width: 701px)").addEventListener("change", closeMenu);

  const filter = document.querySelector("#publication-filter");
  const works = Array.from(document.querySelectorAll(".paper[data-area]"));
  const count = document.querySelector("#result-count");
  if (filter && works.length) {
    filter.closest("label").hidden = false;
    filter.addEventListener("change", () => {
      let visible = 0;
      works.forEach(work => {
        work.hidden = filter.value !== "all" && work.dataset.area !== filter.value;
        if (!work.hidden) visible++;
      });
      if (count) count.textContent = `${visible} research works shown.`;
    });
  }
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navigation?.querySelectorAll("a").forEach(a => {
          if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-10% 0px -65% 0px", threshold: 0 });
    document.querySelectorAll("main > section[id]").forEach(s => sectionObserver.observe(s));
  }

  const dialog = document.querySelector("#figure-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const image = dialog.querySelector("#figure-image");
  const caption = dialog.querySelector("#figure-caption");
  const source = dialog.querySelector("#figure-source");
  let trigger = null;
  document.querySelectorAll(".paper-figure").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      caption.textContent = link.dataset.caption;
      source.href = link.dataset.source;
      dialog.showModal();
      document.body.classList.add("figure-open");
    });
  });
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("figure-open");
    image.removeAttribute("src");
    trigger?.focus({ preventScroll: true });
  });
})();
