/* ============================================================
   Şehir analizleri — liste
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const C = App.cities;
  const META = App.meta;
  const REGIONS = (window.REGIONS || []).map((r) => r.name);

  const topHazardValue = (c) => Math.max.apply(null, App.HAZARD_KEYS.map((k) => c.hazards[k]));

  App.Pages = App.Pages || {};
  App.Pages.cities = {
    title: "Şehir Analizleri | Dirençli Şehirler",
    render() {
      return `<div class="page-head"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Şehir Analizleri" }])}
        <span class="eyebrow">81 il</span>
        <h1>Şehir analizleri</h1>
        <p>Türkiye'nin 81 ilini tehlike profili, dirençlilik kapasitesi ve temel göstergeler üzerinden inceleyin. Arama, bölge ve risk filtrelerini birlikte kullanabilirsiniz.</p>
        <div class="page-head-meta">
          <span class="chip chip-teal">${App.icon("city")}${C.length} il</span>
          <span class="chip">${App.icon("layers")}7 kapasite kategorisi</span>
          <span class="chip">${App.icon("hazard")}6 afet türü</span>
          <span class="chip chip-amber">${App.icon("info")}Gösterge veri</span>
        </div>
      </div></div>
      <div class="container" style="padding-bottom:56px">
        <div class="card card-pad" style="margin-bottom:18px">
          <div class="map-toolbar" style="padding:0;border:0;gap:10px">
            <label class="field" style="max-width:340px">
              ${App.icon("search")}
              <input id="citySearch" type="search" placeholder="İl, bölge veya afet adı ara…" autocomplete="off" aria-label="Şehir ara" />
            </label>
            <div class="select-wrap"><select id="cityRegion" aria-label="Bölge filtresi"><option value="all">Tüm bölgeler</option>${REGIONS.map((r) => `<option value="${App.escape(r)}">${App.escape(r)}</option>`).join("")}</select></div>
            <div class="select-wrap"><select id="cityRisk" aria-label="Risk düzeyi filtresi">
              <option value="all">Tüm risk düzeyleri</option>
              <option value="critical">Kritik tehlike (75+)</option>
              <option value="high">Yüksek tehlike (50+)</option>
              <option value="mid">Orta tehlike (25–49)</option>
              <option value="low">Düşük tehlike (0–24)</option>
            </select></div>
            <div class="select-wrap"><select id="citySort" aria-label="Sıralama">
              <option value="score-desc">Puan: yüksekten düşüğe</option>
              <option value="score-asc">Puan: düşükten yükseğe</option>
              <option value="hazard-desc">Tehlike: yüksekten düşüğe</option>
              <option value="name-asc">İsim: A–Z</option>
              <option value="pop-desc">Nüfus: büyükten küçüğe</option>
            </select></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;font-size:11.5px;color:var(--muted-2);flex-wrap:wrap">
            <span id="cityCount" aria-live="polite"><strong>${C.length}</strong> il gösteriliyor</span>
            <span>Ortalama dirençlilik: <strong style="color:var(--text-soft)">${App.num1(META.avgScore)}</strong> · Ortalama tehlike: <strong style="color:var(--text-soft)">${App.num1(META.avgHazard)}</strong></span>
          </div>
        </div>

        <h2 class="sr-only">Şehir listesi ve sonuçları</h2>
        <div class="grid grid-3" id="cityResults">
          ${C.slice().sort((a, b) => b.score - a.score).map((c) => U.cityCard(c)).join("")}
        </div>
        <div id="cityNoResults" hidden class="empty-state card" style="margin-top:10px">
          ${App.icon("search")}
          <h2>Eşleşen il bulunamadı</h2>
          <p>Arama terimini kısaltın veya filtreleri sıfırlayın.</p>
          <button class="btn btn-outline btn-sm mt-16" id="cityClear">Filtreleri temizle ${App.icon("rotate")}</button>
        </div>

        <div class="method-note mt-24">${App.icon("info")}<div><strong>Veri notu.</strong> Bu sayfadaki puanlar model tabanlı göstergelerdir; resmî kurum skorları değildir. Nüfus ve yüzölçümü değerleri yaklaşık referans değerlerdir. Ayrıntılı yöntem ve ağırlıklar <a href="#/hakkinda">Hakkında</a> sayfasındadır.</div></div>
      </div>`;
    },
    after() {
      const grid = document.getElementById("cityResults");
      const search = document.getElementById("citySearch");
      const region = document.getElementById("cityRegion");
      const risk = document.getElementById("cityRisk");
      const sort = document.getElementById("citySort");
      const count = document.getElementById("cityCount");
      const empty = document.getElementById("cityNoResults");
      if (!grid) return;

      const cards = Array.from(grid.children);

      function apply() {
        const q = (search.value || "").trim().toLocaleLowerCase("tr-TR");
        const reg = region.value;
        const rk = risk.value;
        const sk = sort.value;
        let visible = 0;

        cards.forEach((card) => {
          const id = card.querySelector("[data-fav]").getAttribute("data-fav");
          const c = App.cityById(id);
          if (!c) return;
          let ok = true;
          if (q) {
            const hay = (c.name + " " + c.region + " " + c.topRisks.map((k) => App.HM[k].name).join(" ") + " " + c.geoNote).toLocaleLowerCase("tr-TR");
            if (!hay.includes(q)) ok = false;
          }
          if (ok && reg !== "all" && c.region !== reg) ok = false;
          if (ok && rk !== "all") {
            const lvl = App.riskLevel(topHazardValue(c)).key;
            if (rk === "high") { if (!(lvl === "high" || lvl === "critical")) ok = false; }
            else if (lvl !== rk) ok = false;
          }
          card.hidden = !ok;
          if (ok) visible++;
        });

        const sorted = cards.slice().sort((a, b) => {
          const ca = App.cityById(a.querySelector("[data-fav]").getAttribute("data-fav"));
          const cb = App.cityById(b.querySelector("[data-fav]").getAttribute("data-fav"));
          if (sk === "score-asc") return ca.score - cb.score;
          if (sk === "hazard-desc") return topHazardValue(cb) - topHazardValue(ca);
          if (sk === "name-asc") return ca.name.localeCompare(cb.name, "tr");
          if (sk === "pop-desc") return cb.population - ca.population;
          return cb.score - ca.score;
        });
        sorted.forEach((card) => grid.appendChild(card));

        if (count) count.innerHTML = `<strong>${visible}</strong> / ${C.length} il gösteriliyor`;
        if (empty) empty.hidden = visible !== 0;
        grid.style.display = visible ? "" : "none";
      }

      const deb = App.debounce(apply, 120);
      search.addEventListener("input", deb);
      region.addEventListener("change", apply);
      risk.addEventListener("change", apply);
      sort.addEventListener("change", apply);
      document.getElementById("cityClear")?.addEventListener("click", () => {
        search.value = ""; region.value = "all"; risk.value = "all"; sort.value = "score-desc";
        apply();
      });
      apply();
    }
  };
})();
