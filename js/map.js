/* ============================================================
   İnteraktif Türkiye haritası (Leaflet)
   ============================================================ */
(function () {
  const App = window.App;
  if (!window.L || !App) return;

  const RISK = { low: "#17A398", mid: "#E0B22E", high: "#E2812F", critical: "#CF4A4A" };
  const CAP = { strong: "#0E8F86", good: "#17A398", mid: "#E0B22E", low: "#CF4A4A" };
  const DENS = { low: "#17A398", mid: "#E0B22E", high: "#E2812F", "very-high": "#CF4A4A" };

  const METRICS = {
    deprem:   { label: "Deprem riski", kind: "hazard", key: "deprem" },
    sel:      { label: "Sel ve taşkın riski", kind: "hazard", key: "sel" },
    heyelan:  { label: "Heyelan riski", kind: "hazard", key: "heyelan" },
    yangin:   { label: "Orman yangını riski", kind: "hazard", key: "yangin" },
    kuraklik: { label: "Kuraklık riski", kind: "hazard", key: "kuraklik" },
    firtina:  { label: "Fırtına riski", kind: "hazard", key: "firtina" },
    score:    { label: "Genel dirençlilik puanı", kind: "capacity" },
    infra:    { label: "Altyapı dayanıklılığı", kind: "capacity" },
    emergencyAccess: { label: "Acil hizmetlere erişim", kind: "capacity" },
    density:  { label: "Nüfus yoğunluğu", kind: "density" }
  };

  function valueOf(city, metric) {
    const m = METRICS[metric];
    if (!m) return 0;
    if (m.kind === "hazard") return city.hazards[m.key];
    if (metric === "score") return city.score;
    if (metric === "infra") return city.resilience.infra;
    if (metric === "emergencyAccess") return city.indicators.emergencyAccess;
    if (metric === "density") return city.density;
    return 0;
  }

  function colorOf(v, kind) {
    if (kind === "hazard") {
      if (v >= 75) return RISK.critical;
      if (v >= 50) return RISK.high;
      if (v >= 25) return RISK.mid;
      return RISK.low;
    }
    if (kind === "capacity") {
      if (v >= 70) return CAP.strong;
      if (v >= 55) return CAP.good;
      if (v >= 40) return CAP.mid;
      return CAP.low;
    }
    if (v >= 300) return DENS["very-high"];
    if (v >= 150) return DENS.high;
    if (v >= 75) return DENS.mid;
    return DENS.low;
  }

  function textColorOf(v, kind) {
    if (kind === "hazard") return App.riskLevel(v).color;
    if (kind === "capacity") return App.capacityLevel(v).color;
    return App.densityBand(v).color;
  }

  function fmtValue(v, metric) {
    if (metric === "density") return App.num(v) + " kişi/km²";
    return App.num1(v) + " / 100";
  }

  function valueLabel(v, metric) {
    const m = METRICS[metric];
    if (m.kind === "hazard") return App.riskLevel(v).label;
    if (m.kind === "capacity") return App.capacityLevel(v).label;
    return App.densityBand(v).label;
  }

  function legendItems(metric) {
    const m = METRICS[metric];
    if (m.kind === "hazard") {
      return [
        { color: RISK.low, label: "Düşük · 0–24" },
        { color: RISK.mid, label: "Orta · 25–49" },
        { color: RISK.high, label: "Yüksek · 50–74" },
        { color: RISK.critical, label: "Kritik · 75–100" }
      ];
    }
    if (m.kind === "capacity") {
      return [
        { color: CAP.strong, label: "Güçlü · 70–100" },
        { color: CAP.good, label: "İyi · 55–69" },
        { color: CAP.mid, label: "Orta · 40–54" },
        { color: CAP.low, label: "Sınırlı · 0–39" }
      ];
    }
    return [
      { color: DENS.low, label: "Düşük · 0–74" },
      { color: DENS.mid, label: "Orta · 75–149" },
      { color: DENS.high, label: "Yüksek · 150–299" },
      { color: DENS["very-high"], label: "Çok yüksek · 300+" }
    ];
  }

  function legendHTML(metric) {
    return `<div class="lg-title">${App.escape(METRICS[metric].label)}</div>` +
      legendItems(metric).map((i) =>
        `<div class="lg-row"><span class="lg-swatch" style="background:${i.color}"></span>${App.escape(i.label)}</div>`
      ).join("");
  }

  const State = {
    map: null,
    mini: false,
    layers: {},
    selectedId: null,
    state: {
      metric: "deprem", risk: "all", minScore: 0, minInfra: 0, minEmergency: 0,
      density: "all", search: "", showFaults: false, showFocus: false
    },
    faultLayer: null,
    focusLayer: null
  };

  function cityOfFeature(f) {
    return App.cityByGeo(f.properties && f.properties.name);
  }

  function isVisible(city) {
    const s = State.state;
    if (!city) return false;
    if (s.search) {
      const q = s.search.toLocaleLowerCase("tr-TR");
      if (!(city.name.toLocaleLowerCase("tr-TR").includes(q) ||
            city.region.toLocaleLowerCase("tr-TR").includes(q) ||
            city.topRisks.some((k) => App.HM[k].name.toLocaleLowerCase("tr-TR").includes(q)))) return false;
    }
    if (city.score < s.minScore) return false;
    if (city.resilience.infra < s.minInfra) return false;
    if (city.indicators.emergencyAccess < s.minEmergency) return false;
    if (s.density !== "all" && App.densityBand(city.density).key !== s.density) return false;
    if (METRICS[s.metric].kind === "hazard" && s.risk !== "all") {
      if (App.riskLevel(valueOf(city, s.metric)).key !== s.risk) return false;
    }
    return true;
  }

  function baseStyle(city) {
    const visible = isVisible(city);
    const v = valueOf(city, State.state.metric);
    const kind = METRICS[State.state.metric].kind;
    return {
      className: "province-path",
      fillColor: visible ? colorOf(v, kind) : App.cssVar("--surface-3") || "#E8EEF3",
      fillOpacity: visible ? (State.mini ? 0.85 : 0.8) : 0.18,
      color: App.cssVar("--surface") || "#fff",
      weight: 0.8,
      opacity: visible ? 1 : 0.35,
      dashArray: null
    };
  }

  function applyStyle(layer, city) {
    if (!layer || !city) return;
    layer.setStyle(baseStyle(city));
    const el = layer.getElement && layer.getElement();
    if (el) {
      el.classList.toggle("is-muted", !isVisible(city));
      el.classList.toggle("is-selected", State.selectedId === city.id);
    }
  }

  function refreshStyles() {
    Object.values(State.layers).forEach((layer) => applyStyle(layer, layer.city));
    updateCount();
    updateTopList();
  }

  function tooltipHTML(city) {
    const m = State.state.metric;
    const v = valueOf(city, m);
    const lvl = valueLabel(v, m);
    const r = App.riskLevel(city.hazards[m] != null ? city.hazards[m] : 0);
    const dotColor = METRICS[m].kind === "hazard" ? r.color : App.scoreGrade(city.score).color;
    return `<div style="display:flex;align-items:center;gap:6px"><span style="width:7px;height:7px;border-radius:50%;background:${dotColor};display:inline-block"></span><b>${App.escape(city.name)}</b><span style="opacity:.65">· ${city.plate}</span></div>
      <div style="margin-top:4px;opacity:.85">${App.escape(METRICS[m].label)}: <b>${fmtValue(v, m)}</b></div>
      <div style="margin-top:2px;opacity:.7">Dirençlilik: ${App.num1(city.score)}/100 · ${App.escape(lvl)}</div>`;
  }

  function onEachFeature(feature, layer) {
    const city = cityOfFeature(feature);
    if (!city) return;
    layer.city = city;
    layer.bindTooltip(() => tooltipHTML(city), { sticky: true, className: "map-tooltip", direction: "top", opacity: 1 });
    layer.on("click", () => selectCity(city.id, true));
    layer.on("add", () => {
      const el = layer.getElement();
      if (!el) return;
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", `${city.name} ili, dirençlilik puanı ${App.num1(city.score)}`);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCity(city.id, true); }
      });
    });
  }

  function selectedHTML(city) {
    if (!city) {
      return `<div class="selected-empty">
        <svg class="icon"><use href="#i-pin"/></svg>
        <h3>Bir il seçin</h3>
        <p>Haritadaki illere tıklayarak kısa istatistikleri görüntüleyin.</p>
      </div>`;
    }
    const g = App.scoreGrade(city.score);
    const top = App.HAZARD_KEYS.map((k) => ({ k, v: city.hazards[k] })).sort((a, b) => b.v - a.v).slice(0, 3);
    return `<div class="selected-card card">
      <div class="sc-head">
        <div>
          <h3>${App.escape(city.name)}</h3>
          <div class="sc-region">${App.escape(city.region)} · ${city.plate}. il</div>
        </div>
        ${App.scoreRing(city.score)}
      </div>
      <div class="sc-stats">
        <div class="sc-stat"><div class="v">${App.compact(city.population)}</div><div class="k">Nüfus (yaklaşık)</div></div>
        <div class="sc-stat"><div class="v">${App.num(city.density)}</div><div class="k">Kişi / km²</div></div>
        <div class="sc-stat"><div class="v" style="color:${g.color}">${g.label}</div><div class="k">Dirençlilik düzeyi</div></div>
        <div class="sc-stat"><div class="v">${App.num(city.area)}</div><div class="k">Yüzölçümü km²</div></div>
      </div>
      <div class="sc-risks">
        ${top.map((t) => {
          const r = App.riskLevel(t.v);
          return `<div class="sc-risk-row"><span>${App.escape(App.HM[t.k].name)}</span>
            <span class="track"><span style="width:${t.v}%;background:${r.color}"></span></span>
            <b style="color:${r.color}">${t.v}</b></div>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:7px;margin-top:14px">
        <a class="btn btn-primary btn-sm" style="flex:1" href="#/sehir/${city.id}">Detaylı analiz ${App.icon("arrow-right")}</a>
        <button class="icon-btn fav-toggle ${App.isFavorite(city.id) ? "is-fav" : ""}" data-fav="${city.id}" aria-label="Favorilere ekle" style="border:1px solid var(--border);width:36px;height:36px">${App.icon("star")}</button>
      </div>
    </div>`;
  }

  function renderSelected() {
    const panel = document.getElementById("selectedPanel");
    if (!panel) return;
    const city = App.cityById(State.selectedId);
    panel.innerHTML = selectedHTML(city);
  }

  function selectCity(id, pan) {
    const city = App.cityById(id);
    if (!city) return;
    if (State.mini) { location.hash = "#/sehir/" + id; return; }
    State.selectedId = id;
    Object.values(State.layers).forEach((layer) => {
      const el = layer.getElement && layer.getElement();
      if (el) el.classList.toggle("is-selected", layer.city.id === id);
      if (layer.city.id === id) layer.setStyle(Object.assign(baseStyle(layer.city), { weight: 2.4, color: App.cssVar("--text") || "#12212E" }));
      else layer.setStyle(baseStyle(layer.city));
    });
    renderSelected();
    updateTopActive();
    if (pan && State.map && !State.mini) {
      const layer = State.layers[id];
      if (layer && layer.getBounds) {
        const b = layer.getBounds();
        State.map.fitBounds(b.pad(0.35), { maxZoom: 7, animate: true, duration: 0.5 });
      }
    }
    if (!State.mini) {
      App.setQuery({ m: State.state.metric, city: id });
    }
  }

  function updateCount() {
    const el = document.getElementById("mapCount");
    if (!el) return;
    const n = App.cities.filter(isVisible).length;
    el.innerHTML = `<span><strong>${n}</strong> / 81 il gösteriliyor</span><span>${App.escape(METRICS[State.state.metric].label)}</span>`;
  }

  function topCities() {
    return App.cities.filter(isVisible)
      .map((c) => ({ c, v: valueOf(c, State.state.metric) }))
      .sort((a, b) => b.v - a.v)
      .slice(0, 5);
  }

  function updateTopList() {
    const el = document.getElementById("mapTopList");
    if (!el) return;
    const kind = METRICS[State.state.metric].kind;
    const metric = State.state.metric;
    const items = topCities();
    if (!items.length) {
      el.innerHTML = `<div class="empty-state" style="padding:18px 8px"><p>Bu filtrelerle eşleşen il yok.</p></div>`;
      return;
    }
    el.innerHTML = items.map((x, i) => {
      const v = x.v;
      const col = colorOf(v, kind);
      const tcol = textColorOf(v, kind);
      return `<button class="map-top-row" data-city="${x.c.id}" style="display:grid;grid-template-columns:18px 1fr 50px;gap:8px;align-items:center;width:100%;border:0;background:transparent;padding:6px 2px;text-align:left;border-radius:6px">
        <span style="font-size:9px;color:var(--muted-2);font-weight:700">${i + 1}</span>
        <span><span style="font-size:11px;font-weight:600;color:var(--text-soft)">${App.escape(x.c.name)}</span>
        <span class="track" style="display:block;height:3px;background:var(--surface-3);border-radius:99px;margin-top:3px;overflow:hidden"><span style="display:block;height:100%;width:${Math.min(100, metric === "density" ? v / 6 : v)}%;background:${col};border-radius:99px"></span></span></span>
        <span style="font-size:10px;font-weight:700;color:${tcol};text-align:right;font-variant-numeric:tabular-nums">${metric === "density" ? App.num(v) : v}</span>
      </button>`;
    }).join("");
    updateTopActive();
  }

  function updateTopActive() {
    document.querySelectorAll("[data-city]").forEach((b) => {
      b.style.background = b.getAttribute("data-city") === State.selectedId ? "var(--surface-3)" : "transparent";
    });
  }

  function updateLegend() {
    const el = document.getElementById("mapLegend");
    if (el) el.innerHTML = legendHTML(State.state.metric);
    const riskBlock = document.getElementById("riskLevelBlock");
    if (riskBlock) riskBlock.style.display = METRICS[State.state.metric].kind === "hazard" ? "" : "none";
  }

  function syncControls() {
    const set = (id, val) => { const e = document.getElementById(id); if (e) e.value = val; };
    set("mapMetric", State.state.metric);
    set("mapRisk", State.state.risk);
    set("mapScore", State.state.minScore);
    set("mapInfra", State.state.minInfra);
    set("mapEmergency", State.state.minEmergency);
    set("mapDensity", State.state.density);
    set("mapSearch", State.state.search);
    const so = document.getElementById("mapScoreOut"); if (so) so.textContent = State.state.minScore;
    const io = document.getElementById("mapInfraOut"); if (io) io.textContent = State.state.minInfra;
    const eo = document.getElementById("mapEmergencyOut"); if (eo) eo.textContent = State.state.minEmergency;
    const fc = document.getElementById("mapFaults"); if (fc) fc.checked = State.state.showFaults;
    const fo = document.getElementById("mapFocus"); if (fo) fo.checked = State.state.showFocus;
    updateLegend();
    updateCount();
  }

  function initContainer(id) {
    const el = document.getElementById(id);
    if (!el) return null;
    const theme = App.getTheme();
    return el;
  }

  function init(id, opts = {}) {
    const el = initContainer(id);
    if (!el || !App.geo) return null;
    if (State.map) { try { State.map.remove(); } catch {} }
    State.layers = {};
    State.mini = !!opts.mini;
    if (opts.cityId) State.selectedId = opts.cityId;
    if (opts.mini) State.state.metric = "score";
    if (opts.metric && METRICS[opts.metric]) State.state.metric = opts.metric;

    const map = L.map(el, {
      zoomControl: !opts.mini,
      attributionControl: !opts.mini,
      dragging: !opts.mini,
      scrollWheelZoom: !opts.mini,
      doubleClickZoom: !opts.mini,
      boxZoom: !opts.mini,
      keyboard: !opts.mini,
      touchZoom: !opts.mini,
      tap: !opts.mini,
      minZoom: 5,
      maxZoom: 9,
      zoomSnap: 0.25,
      preferCanvas: false
    });
    State.map = map;
    if (!opts.mini) {
      map.zoomControl.setPosition("bottomright");
      const tile = App.getTheme() === "dark"
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
      L.tileLayer(tile, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a> · Sınırlar: <a href="https://github.com/cihadturhan/tr-geojson">tr-geojson</a>',
        subdomains: "abcd", maxZoom: 19, opacity: 0.9
      }).addTo(map);
      setTimeout(() => { try { map.invalidateSize(); } catch {} }, 60);
    }

    const geoLayer = L.geoJSON(App.geo, {
      style: (feature) => baseStyle(cityOfFeature(feature) || {}),
      onEachFeature
    }).addTo(map);

    geoLayer.eachLayer((layer) => {
      if (layer.city) {
        State.layers[layer.city.id] = layer;
        layer.setStyle(baseStyle(layer.city));
      }
    });

    try {
      map.fitBounds(geoLayer.getBounds(), { padding: opts.mini ? [0, 0] : [14, 14], animate: false });
    } catch {}

    if (opts.mini) {
      map.fitBounds(geoLayer.getBounds(), { padding: [0, 0] });
      setTimeout(() => { try { map.invalidateSize(); } catch {} }, 80);
      return { map, selectCity, state: State.state };
    }

    map.on("click", (e) => {
      // boş alana tıklanınca seçim korunur
    });

    // fay hatları / risk odakları katmanları
    if (window.FAULTS) {
      State.faultLayer = L.layerGroup(window.FAULTS.map((f) =>
        L.polyline(f.coords, { color: f.color, weight: 2, opacity: 0.85, dashArray: "5 5" })
          .bindTooltip(f.name, { className: "map-tooltip", sticky: true })
      ));
    }
    if (window.FOCUS_AREAS) {
      State.focusLayer = L.layerGroup(window.FOCUS_AREAS.map((f) => {
        const color = App.HM[f.hazard] ? App.HM[f.hazard].color : "#CF4A4A";
        return L.circleMarker([f.lat, f.lon], {
          radius: 7, color: "#fff", weight: 2, fillColor: color, fillOpacity: 0.95
        }).bindPopup(`<b>${App.escape(f.name)}</b><br><span style="color:var(--muted)">${App.escape(f.text)}</span>`)
          .bindTooltip(f.name, { className: "map-tooltip", direction: "top" });
      }));
    }

    // İlk görünüm
    State.selectedId = opts.cityId && App.cityById(opts.cityId) ? opts.cityId
      : (App.qs("city") && App.cityById(App.qs("city")) ? App.qs("city") : "istanbul");
    const m = opts.metric || (App.qs("m") && METRICS[App.qs("m")] ? App.qs("m") : "deprem");
    State.state.metric = m;
    syncControls();
    renderSelected();
    refreshStyles();
    updateLegend();
    Object.values(State.layers).forEach((layer) => {
      const el2 = layer.getElement && layer.getElement();
      if (el2) el2.classList.toggle("is-selected", layer.city.id === State.selectedId);
      if (layer.city.id === State.selectedId) layer.setStyle(Object.assign(baseStyle(layer.city), { weight: 2.4, color: App.cssVar("--text") || "#12212E" }));
    });
    updateTopActive();
    bindControls();
    return { map, selectCity, state: State.state };
  }

  function bindControls() {
    if (State.bound) return;
    State.bound = true;
    const on = (id, evt, fn) => { const e = document.getElementById(id); if (e) e.addEventListener(evt, fn); };

    on("mapMetric", "change", (e) => {
      State.state.metric = e.target.value;
      State.state.risk = "all";
      const rs = document.getElementById("mapRisk"); if (rs) rs.value = "all";
      updateLegend(); refreshStyles();
      App.setQuery({ m: State.state.metric, city: State.selectedId });
    });
    on("mapRisk", "change", (e) => { State.state.risk = e.target.value; refreshStyles(); });
    on("mapScore", "input", (e) => {
      State.state.minScore = Number(e.target.value);
      const o = document.getElementById("mapScoreOut"); if (o) o.textContent = State.state.minScore;
      refreshStyles();
    });
    on("mapInfra", "input", (e) => {
      State.state.minInfra = Number(e.target.value);
      const o = document.getElementById("mapInfraOut"); if (o) o.textContent = State.state.minInfra;
      refreshStyles();
    });
    on("mapEmergency", "input", (e) => {
      State.state.minEmergency = Number(e.target.value);
      const o = document.getElementById("mapEmergencyOut"); if (o) o.textContent = State.state.minEmergency;
      refreshStyles();
    });
    on("mapDensity", "change", (e) => { State.state.density = e.target.value; refreshStyles(); });
    const deb = App.debounce((v) => { State.state.search = v; refreshStyles(); }, 140);
    on("mapSearch", "input", (e) => deb(e.target.value.trim()));
    on("mapFaults", "change", (e) => {
      State.state.showFaults = e.target.checked;
      if (!State.map || !State.faultLayer) return;
      if (e.target.checked) State.faultLayer.addTo(State.map); else State.map.removeLayer(State.faultLayer);
    });
    on("mapFocus", "change", (e) => {
      State.state.showFocus = e.target.checked;
      if (!State.map || !State.focusLayer) return;
      if (e.target.checked) State.focusLayer.addTo(State.map); else State.map.removeLayer(State.focusLayer);
    });
    document.getElementById("mapReset")?.addEventListener("click", () => {
      State.state = { metric: "deprem", risk: "all", minScore: 0, minInfra: 0, minEmergency: 0, density: "all", search: "", showFaults: false, showFocus: false };
      if (State.map) {
        if (State.faultLayer && State.map.hasLayer(State.faultLayer)) State.map.removeLayer(State.faultLayer);
        if (State.focusLayer && State.map.hasLayer(State.focusLayer)) State.map.removeLayer(State.focusLayer);
        try { State.map.fitBounds(L.geoJSON(App.geo).getBounds(), { padding: [14, 14] }); } catch {}
      }
      syncControls(); refreshStyles();
      App.setQuery({ m: "deprem", city: State.selectedId });
      App.toast("Filtreler sıfırlandı", "rotate");
    });
    document.getElementById("mapTopList")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-city]");
      if (b) selectCity(b.getAttribute("data-city"), true);
    });
  }

  App.MAP_METRICS = METRICS;
  App.MapView = {
    init,
    selectCity,
    destroy() {
      if (State.map) { try { State.map.remove(); } catch {} State.map = null; }
      State.bound = false;
      State.layers = {};
    }
  };
})();


