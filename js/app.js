/* ============================================================
   Uygulama — yönlendirme, tema, arama, global etkileşimler
   ============================================================ */
(function () {
  const App = window.App;
  const appEl = document.getElementById("app");
  const mainEl = document.getElementById("main");
  const NAV_KEY = {
    home: ["home"],
    map: ["map"],
    cities: ["cities", "city"],
    hazards: ["hazards", "hazardDetail"],
    compare: ["compare"],
    guide: ["guide"],
    about: ["about"]
  };
  let current = null;

  /* ---------- Rota ayrıştırma ---------- */
  function parse() {
    const raw = location.hash || "#/";
    const [pathPart] = raw.split("?");
    let path = pathPart.replace(/^#/, "");
    if (!path.startsWith("/")) path = "/" + path;
    const segs = path.split("/").filter(Boolean).map((s) => {
      try { return decodeURIComponent(s); } catch { return s; }
    });
    return segs;
  }

  function resolve() {
    const s = parse();
    if (!s.length) return { page: App.Pages.home, params: {}, key: "home" };
    const root = s[0];
    if (root === "harita") return { page: App.Pages.map, params: {}, key: "map" };
    if (root === "sehirler") return { page: App.Pages.cities, params: {}, key: "cities" };
    if (root === "sehir" && s[1]) return { page: App.Pages.city, params: { id: s[1] }, key: "city" };
    if (root === "afet-turleri" && s[1]) return { page: App.Pages.hazardDetail, params: { id: s[1] }, key: "hazardDetail" };
    if (root === "afet-turleri") return { page: App.Pages.hazards, params: {}, key: "hazards" };
    if (root === "karsilastir") return { page: App.Pages.compare, params: {}, key: "compare" };
    if (root === "hazirlik") return { page: App.Pages.guide, params: {}, key: "guide" };
    if (root === "veri") return { page: App.Pages.data, params: {}, key: "data" };
    if (root === "hakkinda") return { page: App.Pages.about, params: {}, key: "about" };
    if (root === "favoriler") return { page: App.Pages.favorites, params: {}, key: "favorites" };
    return { page: App.Pages.notFound, params: {}, key: "404" };
  }

  /* ---------- Navigasyon durumu ---------- */
  function updateNav(key) {
    const active = Object.keys(NAV_KEY).find((k) => NAV_KEY[k].includes(key));
    document.querySelectorAll(".main-nav a[data-nav]").forEach((a) => {
      const on = a.getAttribute("data-nav") === active;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function updateFavBadge() {
    const n = App.getFavorites().length;
    const el = document.getElementById("favCount");
    if (!el) return;
    el.textContent = n;
    el.hidden = n === 0;
    const link = document.getElementById("favBtn");
    if (link) link.setAttribute("aria-label", "Favorilerim" + (n ? " (" + n + ")" : ""));
  }

  /* ---------- Render ---------- */
  function render() {
    const route = resolve();
    const page = route.page;

    try { App.MapView && App.MapView.destroy(); } catch {}
    try { App.destroyCharts && App.destroyCharts(); } catch {}
    if (window.Chart) {
      Chart.defaults.color = App.cssVar("--muted");
      Chart.defaults.borderColor = App.cssVar("--border");
    }

    let html = null;
    try {
      html = page && page.render ? page.render(route.params) : null;
    } catch (e) {
      console.error("Sayfa oluşturulamadı", e);
      html = `<div class="container"><div class="empty-state"><h1>Bir sorun oluştu</h1><p>Sayfa yüklenirken beklenmeyen bir hata meydana geldi.</p><div class="btn-group mt-16" style="justify-content:center"><a class="btn btn-primary btn-sm" href="#/">Ana sayfa</a></div></div></div>`;
    }
    if (html == null) {
      route.page = App.Pages.notFound;
      html = App.Pages.notFound.render();
      route.key = "404";
    }

    appEl.innerHTML = html;
    current = route;
    let pageTitle = page && page.title;
    if (route.key === "404") {
      pageTitle = App.Pages.notFound.title;
    } else if (route.key === "city") {
      const c = App.cityById(route.params.id);
      if (c) pageTitle = `${c.name} Dirençlilik Analizi | Dirençli Şehirler`;
    } else if (route.key === "hazardDetail") {
      const h = (window.HAZARDS || []).find((x) => x.id === route.params.id);
      if (h) pageTitle = `${h.name} | Afet Türleri | Dirençli Şehirler`;
    }
    document.title = pageTitle || "Dirençli Şehirler";
    updateNav(route.key);

    if (route.page.after) {
      try { route.page.after(route.params); } catch (e) { console.error("Sayfa etkileşimi kurulamadı", e); }
    }
    updateFavBadge();
    closeMobileNav();
  }

  App.refresh = render;
  App.render = render;

  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    try { mainEl.focus({ preventScroll: true }); } catch {}
  });

  /* ---------- Tema ---------- */
  function initTheme() {
    const stored = App.store.get(App.themeKey, null);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored || (prefersDark ? "dark" : "light");
    App.applyTheme(theme);
  }

  document.getElementById("themeBtn")?.addEventListener("click", () => {
    App.toggleTheme();
    if (window.Chart) {
      Chart.defaults.color = App.cssVar("--muted");
      Chart.defaults.borderColor = App.cssVar("--border");
    }
    const y = window.scrollY;
    render();
    window.scrollTo({ top: y, behavior: "auto" });
    App.toast(App.getTheme() === "dark" ? "Koyu tema açık" : "Açık tema açık", App.getTheme() === "dark" ? "moon" : "sun");
  });

  /* ---------- Mobil menü ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");

  function closeMobileNav() {
    if (!mainNav || !menuBtn) return;
    mainNav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Menüyü aç");
  }

  menuBtn?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  });
  mainNav?.addEventListener("click", (e) => { if (e.target.closest("a")) closeMobileNav(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileNav();
  });
  document.addEventListener("click", (e) => {
    if (!mainNav || !menuBtn) return;
    if (!mainNav.classList.contains("is-open")) return;
    if (mainNav.contains(e.target) || menuBtn.contains(e.target)) return;
    closeMobileNav();
  });

  /* ---------- Favoriler (global) ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fav]");
    if (!btn) return;
    e.preventDefault();
    const id = btn.getAttribute("data-fav");
    const added = App.toggleFavorite(id);
    const city = App.cityById(id);
    const label = added ? "Favorilere eklendi" : "Favorilerden çıkarıldı";
    App.toast((city ? city.name + " · " : "") + label, "star");
    document.querySelectorAll(`[data-fav="${id}"]`).forEach((b) => {
      b.classList.toggle("is-fav", added);
      b.setAttribute("aria-pressed", String(added));
      const lbl = b.querySelector("[data-fav-label]");
      if (lbl) lbl.textContent = added ? "Favorilerden çıkar" : "Favorilere ekle";
      const aria = b.getAttribute("aria-label");
      if (aria && city) b.setAttribute("aria-label", `${city.name} favorilere ${added ? "eklendi" : "ekle"}`);
    });
    updateFavBadge();
    if (current && current.key === "favorites") render();
  });

  /* ---------- Arama ---------- */
  const modal = document.getElementById("searchModal");
  const input = document.getElementById("searchInput");
  const resultsEl = document.getElementById("searchResults");
  let searchIndex = 0;

  const PAGES = [
    { title: "Ana Sayfa", desc: "Genel bakış ve öne çıkan analizler", href: "#/", icon: "home", group: "Sayfalar" },
    { title: "İnteraktif Harita", desc: "81 il, filtreler ve tehlike katmanları", href: "#/harita", icon: "map", group: "Sayfalar" },
    { title: "Şehir Analizleri", desc: "Tüm illerin tehlike ve dirençlilik profili", href: "#/sehirler", icon: "city", group: "Sayfalar" },
    { title: "Afet Türleri", desc: "Deprem, sel, heyelan, yangın, kuraklık, fırtına", href: "#/afet-turleri", icon: "hazard", group: "Sayfalar" },
    { title: "Şehir Karşılaştırma", desc: "2–4 şehri yan yana inceleyin", href: "#/karsilastir", icon: "compare", group: "Sayfalar" },
    { title: "Hazırlık Rehberi", desc: "Kontrol listeleriyle afet hazırlığı", href: "#/hazirlik", icon: "book", group: "Sayfalar" },
    { title: "Veri ve İstatistikler", desc: "Yöntem, ağırlıklar, kaynaklar, indirmeler", href: "#/veri", icon: "database", group: "Sayfalar" },
    { title: "Hakkında ve Yöntem", desc: "Amaç, kavramsal çerçeve ve SSS", href: "#/hakkinda", icon: "info", group: "Sayfalar" },
    { title: "Favorilerim", desc: "Kaydettiğiniz şehirler", href: "#/favoriler", icon: "star", group: "Sayfalar" }
  ];

  function buildIndex() {
    const items = [];
    App.cities.forEach((c) => items.push({
      title: c.name,
      desc: c.region + " · Dirençlilik " + App.num1(c.score) + "/100",
      href: "#/sehir/" + c.id,
      icon: "city",
      group: "Şehirler",
      score: c.score,
      hay: (c.name + " " + c.region + " " + c.topRisks.map((k) => App.HM[k].name).join(" ")).toLocaleLowerCase("tr-TR")
    }));
    (window.HAZARDS || []).forEach((h) => items.push({
      title: h.name,
      desc: "Afet türü · " + h.tagline,
      href: "#/afet-turleri/" + h.id,
      icon: "hazard",
      group: "Afet türleri",
      hay: (h.name + " " + h.tagline + " " + h.definition).toLocaleLowerCase("tr-TR")
    }));
    (window.GUIDE || []).forEach((g) => items.push({
      title: g.name,
      desc: "Hazırlık rehberi · " + g.summary,
      href: "#/hazirlik",
      icon: g.icon,
      group: "Hazırlık rehberi",
      hay: (g.name + " " + g.summary + " " + g.intro).toLocaleLowerCase("tr-TR")
    }));
    return items;
  }
  const INDEX = buildIndex();

  function resultHTML(it, idx) {
    const icon = it.group === "Şehirler" ? "city" : it.group === "Afet türleri" ? "hazard" : (it.icon || "book");
    return `<button class="search-result" data-href="${it.href}" data-idx="${idx}">
      <span class="sr-ico">${App.icon(icon)}</span>
      <span class="sr-main"><strong>${App.highlight(it.title, input.value.trim())}</strong><small>${App.escape(it.desc)}</small></span>
      ${it.score != null ? `<span class="sr-score">${App.num1(it.score)}</span>` : ""}
    </button>`;
  }

  function renderSearch(q) {
    const query = q.trim().toLocaleLowerCase("tr-TR");
    let groups = [];
    if (!query) {
      const favs = App.getFavorites().map((id) => App.cityById(id)).filter(Boolean).slice(0, 3);
      const popular = ["istanbul", "ankara", "izmir", "hatay"].map((id) => App.cityById(id)).filter(Boolean);
      const cities = favs.concat(popular.filter((c) => !favs.some((f) => f.id === c.id))).slice(0, 6);
      groups = [
        { name: favs.length ? "Favoriler ve öne çıkanlar" : "Öne çıkan şehirler", items: cities.map((c) => INDEX.find((i) => i.href === "#/sehir/" + c.id)).filter(Boolean) },
        { name: "Sayfalar", items: PAGES.slice(1, 6) }
      ];
    } else {
      const matches = INDEX.filter((it) => it.hay.includes(query) || it.title.toLocaleLowerCase("tr-TR").includes(query));
      const pages = PAGES.filter((p) => (p.title + " " + p.desc).toLocaleLowerCase("tr-TR").includes(query));
      const byGroup = {};
      matches.forEach((m) => { (byGroup[m.group] = byGroup[m.group] || []).push(m); });
      if (pages.length) byGroup["Sayfalar"] = pages.concat(byGroup["Sayfalar"] || []);
      groups = Object.keys(byGroup).map((g) => ({ name: g, items: byGroup[g].slice(0, 6) }));
    }

    let i = 0;
    const total = groups.reduce((a, g) => a + g.items.length, 0);
    if (!total) {
      resultsEl.innerHTML = `<div class="search-empty">"${App.escape(q)}" için sonuç bulunamadı.<br><span style="font-size:11px;color:var(--muted-2)">Bir il adı veya afet türü deneyin.</span></div>`;
      searchIndex = 0;
      return;
    }
    resultsEl.innerHTML = groups.map((g) => `<div class="search-group-label">${App.escape(g.name)}</div>${g.items.map((it) => resultHTML(it, i++)).join("")}`).join("");
    searchIndex = 0;
    highlightResult(0);
  }

  function resultButtons() { return Array.from(resultsEl.querySelectorAll(".search-result")); }

  function highlightResult(idx) {
    const btns = resultButtons();
    if (!btns.length) return;
    searchIndex = (idx + btns.length) % btns.length;
    btns.forEach((b, i) => b.classList.toggle("is-active", i === searchIndex));
    btns[searchIndex].scrollIntoView({ block: "nearest" });
  }

  function openSearch() {
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    input.value = "";
    renderSearch("");
    setTimeout(() => input.focus(), 30);
  }

  function closeSearch() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    input.value = "";
  }

  document.getElementById("searchBtn")?.addEventListener("click", openSearch);
  document.querySelectorAll("[data-close-search]").forEach((b) => b.addEventListener("click", closeSearch));
  input?.addEventListener("input", App.debounce(() => renderSearch(input.value), 90));
  resultsEl?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-href]");
    if (!b) return;
    closeSearch();
    location.hash = b.getAttribute("data-href");
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLocaleLowerCase() === "k") {
      e.preventDefault();
      if (modal && modal.hidden) openSearch(); else closeSearch();
      return;
    }
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeSearch(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); highlightResult(searchIndex + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); highlightResult(searchIndex - 1); }
    else if (e.key === "Enter") {
      const btn = resultButtons()[searchIndex];
      if (btn) { e.preventDefault(); closeSearch(); location.hash = btn.getAttribute("data-href"); }
    }
  });

  /* ---------- Başlangıç ---------- */
  initTheme();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  updateFavBadge();
  render();

  window.addEventListener("error", (e) => {
    console.error(e.error || e.message);
  });
})();
