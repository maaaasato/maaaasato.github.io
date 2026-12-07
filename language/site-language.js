(() => {
  const page = document.documentElement;
  const nav = document.querySelector("[data-language-nav]");
  if (!nav) return;
  const links = Array.from(document.querySelectorAll("a[data-english-href]"));
  const japaneseHref = new Map(links.map(link => [link, link.getAttribute("href")]));
  function updateLanguage() {
    const en = location.hash === "#en";
    page.lang = en ? "en" : "ja";
    page.dataset.activeLanguage = page.lang;
    document.title = en ? page.dataset.titleEn : page.dataset.titleJa;
    nav.setAttribute("aria-label", en ? "Language" : "表示言語");
    for (const link of nav.querySelectorAll("[data-language]")) {
      if (link.dataset.language === page.lang) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    for (const link of links) link.setAttribute("href", en ? link.dataset.englishHref : japaneseHref.get(link));
  }
  nav.addEventListener("click", event => {
    const link = event.target.closest("a[data-language]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    updateLanguage();
    window.scrollTo(0, 0);
  });
  addEventListener("hashchange", updateLanguage);
  addEventListener("popstate", updateLanguage);
  updateLanguage();
})();
