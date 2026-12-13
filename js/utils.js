/* ============================================================
   Yardımcılar — global App nesnesi
   ============================================================ */
(function () {
  const App = (window.App = window.App || {});
  const NF = new Intl.NumberFormat("tr-TR");
  const NF1 = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  App.cities = window.CITY_DATA || [];
  App.meta = window.CITY_META || {};
  App.geo = window.TR_GEO || null;
  App.HM = window.HAZARD_META || {};
  App.RM = window.RES_META || {};
  App.HAZARD_KEYS = window.HAZARD_KEYS || Object.keys(App.HM);
  App.RES_KEYS = window.RESILIENCE_KEYS || Object.keys(App.RM);
  App.charts = [];
  App.chartsById = {};
  App.favoritesKey = "ds.favorites.v1";
  App.themeKey = "ds.theme";
  App.guideKey = "ds.guide.v1";

  App.byId = Object.create(null);
  App.byGeo = Object.create(null);
  App.cities.forEach((c) => {
    App.byId[c.id] = c;
    App.byGeo[normalizeGeo(c.geo)] = c;
  });

  function normalizeGeo(name) {
    return String(name).toLocaleLowerCase("tr-TR").replace(/\s+/g, "");
  }

  App.num = (n) => NF.format(Math.round(n));
  App.num1 = (n) => NF1.format(n);
  App.compact = (n) => {
    if (n >= 1e6) return NF1.format(n / 1e6) + " milyon";
    if (n >= 1e3) return NF.format(Math.round(n / 1e3)) + " bin";
    return NF.format(n);
  };
  App.escape = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  App.slug = (s) =>
    String(s).toLocaleLowerCase("tr-TR").replace(/ı/g, "i").replace(/ş/g, "s")
      .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  App.icon = (name, cls) =>
    `<svg class="icon ${cls || ""}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  App.cityById = (id) => App.byId[id] || null;
  App.cityByGeo = (name) => App.byGeo[normalizeGeo(name)] || null;

  App.riskLevel = (v) => {
    if (v >= 75) return { key: "critical", label: "Kritik", color: "var(--risk-critical)", cls: "risk-critical", soft: "soft-risk-critical", bg: "bg-risk-critical" };
    if (v >= 50) return { key: "high", label: "Yüksek", color: "var(--risk-high)", cls: "risk-high", soft: "soft-risk-high", bg: "bg-risk-high" };
    if (v >= 25) return { key: "mid", label: "Orta", color: "var(--risk-mid)", cls: "risk-mid", soft: "soft-risk-mid", bg: "bg-risk-mid" };
    return { key: "low", label: "Düşük", color: "var(--risk-low)", cls: "risk-low", soft: "soft-risk-low", bg: "bg-risk-low" };
  };

  App.scoreGrade = (s) => {
    if (s >= 75) return { label: "Güçlü", color: "var(--risk-low)", cls: "risk-low" };
    if (s >= 60) return { label: "İyi", color: "var(--risk-low)", cls: "risk-low" };
    if (s >= 45) return { label: "Orta", color: "var(--risk-mid)", cls: "risk-mid" };
    return { label: "Geliştirilmeli", color: "var(--risk-critical)", cls: "risk-critical" };
  };

  App.capacityLevel = (v) => {
    if (v >= 70) return { key: "strong", label: "Güçlü", color: "var(--risk-low)" };
    if (v >= 55) return { key: "good", label: "İyi", color: "var(--risk-low)" };
    if (v >= 40) return { key: "mid", label: "Orta", color: "var(--risk-mid)" };
    return { key: "low", label: "Sınırlı", color: "var(--risk-critical)" };
  };

  App.densityBand = (d) => {
    if (d >= 300) return { key: "very-high", label: "Çok yüksek", color: "var(--risk-critical)" };
    if (d >= 150) return { key: "high", label: "Yüksek", color: "var(--risk-high)" };
    if (d >= 75) return { key: "mid", label: "Orta", color: "var(--risk-mid)" };
    return { key: "low", label: "Düşük", color: "var(--risk-low)" };
  };

  App.topHazard = (city) =>
    App.HAZARD_KEYS.map((k) => ({ key: k, value: city.hazards[k] })).sort((a, b) => b.value - a.value)[0];

  App.avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

  App.scoreRing = (score, size = "") => {
    const g = App.scoreGrade(score);
    const p = Math.max(0, Math.min(100, score));
    return `<div class="score-ring ${size}" style="--p:${p};--ring:${g.color}" role="img" aria-label="Dirençlilik puanı ${App.num1(score)} / 100, ${g.label}">
      <div><span class="ring-score">${App.num1(score)}</span><span class="ring-sub">${g.label}</span></div>
    </div>`;
  };

  App.meter = (value, color, height) => {
    const v = Math.max(0, Math.min(100, value));
    return `<div class="meter" style="height:${height || 5}px;background:var(--surface-3);border-radius:99px;overflow:hidden"><span style="display:block;height:100%;width:${v}%;background:${color || "var(--teal)"};border-radius:99px"></span></div>`;
  };

  App.riskChip = (value, opts = {}) => {
    const r = App.riskLevel(value);
    return `<span class="chip ${opts.plain ? "" : r.soft}" title="${r.label} risk"><span class="dot" style="width:6px;height:6px;border-radius:50%;background:${r.color}"></span>${opts.text || r.label}${opts.withValue ? " · " + value : ""}</span>`;
  };

  App.formatPopulation = (n) => App.compact(n) + " kişi";
  App.formatArea = (n) => App.num(n) + " km²";
  App.formatDate = (s) => {
    const [y, m] = s.split("-");
    const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    return (months[Number(m) - 1] || m) + " " + y;
  };

  /* localStorage */
  App.store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch { return false; }
    },
    del(key) { try { localStorage.removeItem(key); } catch {} }
  };

  /* Tema */
  App.getTheme = () => document.documentElement.getAttribute("data-theme") || "light";
  App.applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#07131F" : "#0B1F33");
    const btn = document.getElementById("themeBtn");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
      btn.setAttribute("title", theme === "dark" ? "Açık tema" : "Koyu tema");
    }
  };
  App.toggleTheme = () => {
    const next = App.getTheme() === "dark" ? "light" : "dark";
    App.store.set(App.themeKey, next);
    App.applyTheme(next);
    return next;
  };

  /* Favoriler */
  App.getFavorites = () => {
    const arr = App.store.get(App.favoritesKey, []);
    return Array.isArray(arr) ? arr.filter((id) => App.byId[id]) : [];
  };
  App.isFavorite = (id) => App.getFavorites().includes(id);
  App.toggleFavorite = (id) => {
    if (!App.byId[id]) return false;
    const list = App.getFavorites();
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1); else list.push(id);
    App.store.set(App.favoritesKey, list);
    document.dispatchEvent(new CustomEvent("favorites:changed", { detail: { id, favorites: list } }));
    return i < 0;
  };

  /* Toast */
  App.toast = (message, icon = "check") => {
    const region = document.getElementById("toastRegion");
    if (!region) return;
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = App.icon(icon) + `<span>${App.escape(message)}</span>`;
    region.appendChild(t);
    setTimeout(() => { t.classList.add("is-out"); setTimeout(() => t.remove(), 260); }, 2800);
  };

  /* Dosya indirme */
  App.download = (filename, content, mime = "text/plain;charset=utf-8") => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  App.toCSV = (rows) => {
    const esc = (v) => {
      const s = String(v == null ? "" : v);
      return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    return "\uFEFF" + rows.map((r) => r.map(esc).join(";")).join("\r\n");
  };

  App.copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return !!ok;
      } catch {
        return false;
      }
    }
  };

  App.share = async (title, text, url) => {
    const shareUrl = url || location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: shareUrl });
        return;
      }
      const ok = await App.copyText(shareUrl);
      if (ok) App.toast("Bağlantı panoya kopyalandı", "share");
      else App.toast("Bağlantı: " + shareUrl, "share");
    } catch (e) {
      const ok = await App.copyText(shareUrl);
      if (ok) App.toast("Bağlantı panoya kopyalandı", "share");
      else App.toast("Bağlantı: " + shareUrl, "share");
    }
  };

  App.debounce = (fn, wait = 180) => {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
  };

  App.qs = (k) => {
    const hash = location.hash || "";
    const qi = hash.indexOf("?");
    if (qi < 0) return null;
    return new URLSearchParams(hash.slice(qi + 1)).get(k);
  };

  App.setQuery = (params) => {
    const base = (location.hash.split("?")[0]) || "#/";
    const qs = new URLSearchParams(params).toString();
    history.replaceState(null, "", base + (qs ? "?" + qs : ""));
  };

  App.scrollTop = () => window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  App.escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  App.highlight = (text, q) => {
    if (!q) return App.escape(text);
    try {
      const re = new RegExp("(" + App.escapeRe(q) + ")", "ig");
      return App.escape(text).replace(re, "<mark>$1</mark>");
    } catch { return App.escape(text); }
  };

  App.guideProgress = () => {
    const state = App.store.get(App.guideKey, {});
    let done = 0, total = 0;
    (window.GUIDE || []).forEach((g) => {
      total += g.items.length;
      done += g.items.filter((_, i) => state[g.id + "." + i]).length;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, state };
  };
})();
