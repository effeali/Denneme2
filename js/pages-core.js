/* ============================================================
   Paylaşılan arayüz bileşenleri
   ============================================================ */
(function () {
  const App = window.App;
  const C = App.cities;
  const H = App.HM;
  const R = App.RM;
  const HK = App.HAZARD_KEYS;
  const RK = App.RES_KEYS;
  const SOURCES = window.SOURCES || [];
  const HAZARDS = window.HAZARDS || [];
  const GUIDE = window.GUIDE || [];
  const FEATURED = ["istanbul", "ankara", "izmir", "bursa", "hatay", "van"];
  const CMP_COLORS = ["#0E8F86", "#2E7FB8", "#E2812F", "#8B6FC4"];

  const NAT_AVG_H = {};
  HK.forEach((k) => { NAT_AVG_H[k] = Math.round(App.avg(C.map((c) => c.hazards[k]))); });
  const NAT_AVG_R = {};
  RK.forEach((k) => { NAT_AVG_R[k] = Math.round(App.avg(C.map((c) => c.resilience[k]))); });

  const ICON_ALIAS = { fire: "flame" };
  function hzIcon(name, cls) {
    return App.icon(ICON_ALIAS[name] || name, cls);
  }

  function src(name) { return SOURCES.find((s) => s.name === name); }

  function sourceLine(names, extra) {
    const links = (names || []).map((n) => {
      const s = src(n);
      if (!s) return App.escape(n);
      return `<a href="${s.url}" target="_blank" rel="noopener">${App.escape(s.name)}</a>`;
    }).join(", ");
    return `<div class="source-line">${App.icon("info")}<span>Kaynaklar: ${links || "Platform veri seti"}${extra ? " · " + App.escape(extra) : ""} · <strong style="font-weight:600">Gösterge veri</strong></span></div>`;
  }

  function sectionHead(eyebrow, title, desc, link, linkText) {
    return `<div class="section-head">
      <div>
        <span class="eyebrow">${App.escape(eyebrow)}</span>
        <h2>${title}</h2>
        ${desc ? `<p>${desc}</p>` : ""}
      </div>
      ${link ? `<a class="head-link" href="${link}">${linkText || "Tümünü gör"} ${App.icon("arrow-right")}</a>` : ""}
    </div>`;
  }

  function tagHazard(k, value) {
    const r = App.riskLevel(value);
    return `<span class="tag" style="color:${r.color};background:color-mix(in srgb, ${r.color} 11%, transparent)">
      <span class="dot" style="background:${r.color}"></span>${App.escape(H[k].short)} · ${value}</span>`;
  }

  function cityCard(city) {
    const g = App.scoreGrade(city.score);
    const top = App.HAZARD_KEYS.map((k) => ({ k, v: city.hazards[k] })).sort((a, b) => b.v - a.v).slice(0, 2);
    const fav = App.isFavorite(city.id);
    return `<article class="city-card">
      <div class="city-card-top">
        <div>
          <div class="city-card-name">
            <span class="plate">${String(city.plate).padStart(2, "0")}</span>
            <h3><a href="#/sehir/${city.id}">${App.escape(city.name)}</a></h3>
          </div>
          <div class="region">${App.escape(city.region)} Bölgesi</div>
        </div>
        <div style="display:flex;align-items:center;gap:4px">
          <button class="fav-toggle ${fav ? "is-fav" : ""}" data-fav="${city.id}" aria-label="${App.escape(city.name)} favorilere ${fav ? "eklendi" : "ekle"}" aria-pressed="${fav}">${App.icon("star")}</button>
          <div class="score-mini">
            <span class="val" style="color:${g.color}">${App.num1(city.score)}</span>
            <span class="of">/ 100</span>
            <span class="lvl" style="color:${g.color}">${g.label}</span>
          </div>
        </div>
      </div>
      <div class="risk-tags">${top.map((t) => tagHazard(t.k, t.v)).join("")}</div>
      <div class="mini-meters">
        <div class="mini-meter">
          <div class="mm-top"><span>Yapı güvenliği</span><strong>${city.resilience.building}</strong></div>
          <div class="bar"><span style="width:${city.resilience.building}%"></span></div>
        </div>
        <div class="mini-meter">
          <div class="mm-top"><span>Acil erişim</span><strong>${city.indicators.emergencyAccess}</strong></div>
          <div class="bar"><span style="width:${city.indicators.emergencyAccess}%;background:var(--blue)"></span></div>
        </div>
      </div>
      <div class="card-foot">
        <span>${App.compact(city.population)} kişi · ${App.num(city.density)}/km²</span>
        <span class="go">Analiz ${App.icon("arrow-right")}</span>
      </div>
    </article>`;
  }

  function breadcrumb(items) {
    return `<nav class="breadcrumb" aria-label="Sayfa yolu">${items.map((it, i) => {
      const isLast = i === items.length - 1;
      const node = isLast || !it.href ? `<span${isLast ? ' aria-current="page"' : ""}>${App.escape(it.label)}</span>` : `<a href="${it.href}">${App.escape(it.label)}</a>`;
      return node + (isLast ? "" : `<span class="sep">/</span>`);
    }).join("")}</nav>`;
  }

  function pageHead(opts) {
    return `<div class="page-head"><div class="container">
      ${opts.crumbs ? breadcrumb(opts.crumbs) : ""}
      ${opts.eyebrow ? `<span class="eyebrow">${App.escape(opts.eyebrow)}</span>` : ""}
      <h1>${opts.title}</h1>
      ${opts.desc ? `<p>${opts.desc}</p>` : ""}
      ${opts.meta ? `<div class="page-head-meta">${opts.meta}</div>` : ""}
    </div></div>`;
  }

  function metricBars(city, keys, meta, colors) {
    return `<div class="risk-bars">${keys.map((k) => {
      const v = meta === "hazard" ? city.hazards[k] : city.resilience[k];
      const lvl = meta === "hazard" ? App.riskLevel(v) : App.capacityLevel(v);
      const color = colors ? colors[k] : (meta === "hazard" ? H[k].color : "var(--teal)");
      const label = meta === "hazard" ? H[k].name : R[k].name;
      const icon = meta === "hazard" ? hzIcon(H[k].icon) : App.icon(R[k].icon);
      return `<div class="risk-bar-row">
        <span class="risk-bar-label">${icon}${App.escape(label)}</span>
        <span class="risk-track"><span style="width:${v}%;background:${color}"></span></span>
        <span class="val" style="color:${lvl.color}">${v}</span>
        <span class="lvl">${lvl.label}${meta === "hazard" ? " tehlike" : " kapasite"}</span>
      </div>`;
    }).join("")}</div>`;
  }

  function methodNote(text) {
    return `<div class="method-note">${App.icon("info")}<div><strong>Yöntem notu.</strong> ${text || "Tehlike ve dirençlilik puanları model tabanlı göstergelerdir; resmî AFAD, TÜİK veya başka bir kurum skoru değildir. Şehirler arasında resmî karşılaştırma amacıyla kullanılamaz."}</div></div>`;
  }

  function statCard(icon, num, label, tone, small) {
    return `<div class="stat-card">
      <span class="stat-icon ${tone || ""}">${App.icon(icon)}</span>
      <div><div class="num">${num}${small ? `<small>${small}</small>` : ""}</div><div class="lbl">${label}</div></div>
    </div>`;
  }

  function insightList(city) {
    const top = App.topHazard(city);
    const weakestKey = RK.slice().sort((a, b) => city.resilience[a] - city.resilience[b])[0];
    const strongestKey = RK.slice().sort((a, b) => city.resilience[b] - city.resilience[a])[0];
    const emergency = city.indicators.emergencyAccess;
    const density = App.densityBand(city.density);
    const items = [
      {
        icon: top.value >= 75 ? "alert" : "hazard",
        color: App.riskLevel(top.value).color,
        text: `<strong>${App.escape(H[top.key].name)}</strong>, bu ilin en yüksek tehlike göstergesi (<strong>${top.value}/100</strong> · ${App.riskLevel(top.value).label}). Tehlike profili, dirençlilik kapasitesinden bağımsız okunmalıdır.`
      },
      {
        icon: R[weakestKey].icon,
        color: "var(--amber)",
        text: `<strong>${App.escape(R[weakestKey].name)}</strong> en düşük kapasite kategorisi (<strong>${city.resilience[weakestKey]}/100</strong>, ağırlık %${R[weakestKey].weight}). Öncelikli iyileştirme alanı olarak değerlendirilebilir.`
      },
      {
        icon: R[strongestKey].icon,
        color: "var(--teal-strong)",
        text: `<strong>${App.escape(R[strongestKey].name)}</strong> görece güçlü (<strong>${city.resilience[strongestKey]}/100</strong>). Bu kapasitenin afet senaryolarında sürdürülebilirliği ayrıca test edilmelidir.`
      },
      {
        icon: "users",
        color: "var(--blue)",
        text: `Nüfus yoğunluğu <strong>${App.num(city.density)} kişi/km²</strong> (${density.label}); acil hizmetlere erişim göstergesi <strong>${emergency}/100</strong>. Yoğunluk arttıkça tahliye ve lojistik planlaması kritikleşir.`
      }
    ];
    return `<div class="insight-list">${items.map((i) =>
      `<div class="insight-item"><span class="ins-ico" style="color:${i.color}">${App.icon(i.icon)}</span><div>${i.text}</div></div>`
    ).join("")}</div>`;
  }

  function hazardTiles(limit) {
    const list = (window.HAZARDS || []).slice(0, limit || 6);
    return list.map((h) => {
      const avg = NAT_AVG_H[h.id];
      const affected = C.filter((c) => c.hazards[h.id] >= 50).length;
      const r = App.riskLevel(avg);
      return `<article class="hazard-tile" style="--hcolor:${h.color}">
        <div class="ht-top">
          <span class="hz-badge">${hzIcon(h.icon)}</span>
          <span class="avg" style="color:${r.color}">${avg}<small style="font-size:9px;color:var(--muted-2);font-weight:600"> /100</small></span>
        </div>
        <h3><a href="#/afet-turleri/${h.id}">${App.escape(h.name)}</a></h3>
        <p>${App.escape(h.tagline)}</p>
        <div class="ht-foot"><span><strong>${affected}</strong> ilde yüksek/kritik</span><span>Ortalama risk</span></div>
      </article>`;
    }).join("");
  }

  function guideCards(limit) {
    return GUIDE.slice(0, limit || 7).map((g) => `<a class="prep-card" href="#/hazirlik">
      <span class="p-ico">${App.icon(g.icon)}</span>
      <div><h3>${App.escape(g.name)}</h3><p>${App.escape(g.summary)}</p><span class="go">Rehbere git ${App.icon("arrow-right")}</span></div>
    </a>`).join("");
  }

  function cityOptions(selected) {
    return `<option value="">Şehir seçin…</option>` + C.slice().sort((a, b) => a.name.localeCompare(b.name, "tr")).map((c) =>
      `<option value="${c.id}" ${selected === c.id ? "selected" : ""}>${c.plate}. ${App.escape(c.name)}</option>`
    ).join("");
  }

  function miniCityStats(city) {
    return `<div class="sc-stats">
      <div class="sc-stat"><div class="v">${App.compact(city.population)}</div><div class="k">Nüfus (yaklaşık)</div></div>
      <div class="sc-stat"><div class="v">${App.num(city.density)}</div><div class="k">Kişi / km²</div></div>
      <div class="sc-stat"><div class="v" style="color:${App.scoreGrade(city.score).color}">${App.scoreGrade(city.score).label}</div><div class="k">Dirençlilik düzeyi</div></div>
      <div class="sc-stat"><div class="v">${App.num(city.area)}</div><div class="k">Yüzölçümü km²</div></div>
    </div>`;
  }

  App.UI = {
    hzIcon, sourceLine, sectionHead, tagHazard, cityCard, breadcrumb, pageHead,
    metricBars, methodNote, statCard, insightList, hazardTiles, guideCards,
    cityOptions, miniCityStats,
    NAT_AVG_H, NAT_AVG_R, FEATURED, CMP_COLORS, SOURCES, HAZARDS, GUIDE, H, R, HK, RK
  };
})();
