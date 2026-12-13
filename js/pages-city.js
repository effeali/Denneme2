/* ============================================================
   Şehir analizi — detay
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const H = U.H;
  const R = U.R;
  const HK = App.HAZARD_KEYS;
  const RK = App.RES_KEYS;
  const IND = window.INDICATOR_META || {};

  function related(city) {
    return App.cities
      .filter((c) => c.id !== city.id)
      .map((c) => ({ c, d: Math.abs(c.score - city.score) + (c.region === city.region ? 0 : 4) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .map((x) => x.c);
  }

  App.Pages = App.Pages || {};
  App.Pages.city = {
    render(params) {
      const city = App.cityById(params.id);
      if (!city) return null;
      const g = App.scoreGrade(city.score);
      const top = App.HAZARD_KEYS.map((k) => ({ k, v: city.hazards[k] })).sort((a, b) => b.v - a.v);
      const fav = App.isFavorite(city.id);
      const avgH = city.hazardAvg;
      const regionCities = App.cities.filter((c) => c.region === city.region);
      const regionAvgScore = App.avg(regionCities.map((c) => c.score));
      const rel = related(city);

      return `<div class="city-hero"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Şehir Analizleri", href: "#/sehirler" }, { label: city.name }])}
        <div class="city-hero-card">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <span class="chip">${city.plate}. il</span>
              <span class="chip">${App.escape(city.region)} Bölgesi</span>
              <span class="chip ${top[0].v >= 75 ? "chip-red" : top[0].v >= 50 ? "chip-orange" : "chip-teal"}">${App.icon("hazard")}Baskın tehlike: ${App.escape(H[top[0].k].name)}</span>
            </div>
            <h1 style="margin-top:12px">${App.escape(city.name)}</h1>
            <p class="geo-note">${App.escape(city.geoNote)}</p>
            <div class="page-head-meta" style="margin-top:14px">
              <span class="chip chip-teal">${App.icon("layers")}Dirençlilik ${App.num1(city.score)}/100 · ${g.label}</span>
              <span class="chip">${App.icon("hazard")}Ortalama tehlike ${App.num1(avgH)}/100</span>
              <span class="chip chip-amber">${App.icon("info")}Gösterge veri</span>
            </div>
          </div>
          <div class="city-hero-right">
            ${App.scoreRing(city.score, "lg")}
            <div class="city-hero-actions no-print">
              <a class="btn btn-primary btn-sm" href="#/karsilastir?cities=${city.id}">${App.icon("compare")}Karşılaştır</a>
              <button class="btn btn-outline btn-sm" data-share-city="${city.id}">${App.icon("share")}Paylaş</button>
              <button class="btn btn-outline btn-sm" data-print>${App.icon("printer")}PDF / Yazdır</button>
              <button class="btn btn-outline btn-sm fav-toggle ${fav ? "is-fav" : ""}" data-fav="${city.id}" aria-pressed="${fav}" style="justify-content:flex-start;width:auto">${App.icon("star")}<span data-fav-label>${fav ? "Favorilerden çıkar" : "Favorilere ekle"}</span></button>
            </div>
          </div>
        </div>
        <div class="city-kpis">
          <div class="kpi"><div class="k">Nüfus (yaklaşık)</div><div class="v">${App.compact(city.population)}</div><div class="sub">TÜİK 2023 referanslı tahmin</div></div>
          <div class="kpi"><div class="k">Yüzölçümü</div><div class="v">${App.num(city.area)}<small>km²</small></div><div class="sub">Yaklaşık değer</div></div>
          <div class="kpi"><div class="k">Nüfus yoğunluğu</div><div class="v">${App.num(city.density)}<small>/km²</small></div><div class="sub">${App.densityBand(city.density).label} yoğunluk</div></div>
          <div class="kpi"><div class="k">Bölge ortalaması</div><div class="v">${App.num1(regionAvgScore)}<small>/100</small></div><div class="sub">${App.escape(city.region)} · ${regionCities.length} il</div></div>
        </div>
      </div></div>

      <div class="container" style="padding-bottom:56px">
        <div class="col-60-40">
          <div class="chart-card card">
            <div class="cc-head">
              <div><h2>Tehlike profili</h2><p>Altı afet türü için gösterge puanı (0 düşük – 100 kritik)</p></div>
              <span class="chip ${top[0].v >= 75 ? "chip-red" : top[0].v >= 50 ? "chip-orange" : "chip-teal"}">${App.riskLevel(top[0].v).label} baskın risk</span>
            </div>
            <div class="chart-box"><canvas id="cityHazardChart" role="img" aria-label="${App.escape(city.name)} afet tehlike puanları"></canvas></div>
            ${U.sourceLine(["AFAD", "MTA", "Meteoroloji Genel Müdürlüğü"], "Model tabanlı gösterge; resmî skor değildir.")}
          </div>
          <div class="card card-pad">
            <div class="flex items-center justify-between"><h3 style="font-size:14.5px">Öne çıkan bulgular</h3><span class="chip">${App.icon("target")}Otomatik özet</span></div>
            <p class="small muted mt-8" style="margin-bottom:14px">Aşağıdaki ifadeler veri setindeki göstergelerden türetilmiştir.</p>
            ${U.insightList(city)}
          </div>
        </div>

        <div class="grid grid-2 mt-24">
          <div class="chart-card card">
            <div class="cc-head"><div><h2>Dirençlilik kategorileri</h2><p>${App.escape(city.name)} ve Türkiye ortalaması (0–100)</p></div></div>
            <div class="chart-box"><canvas id="cityRadar" role="img" aria-label="${App.escape(city.name)} ve Türkiye ortalaması dirençlilik karşılaştırması"></canvas></div>
            <div class="legend-inline mt-8"><span><i style="background:var(--teal)"></i>${App.escape(city.name)}</span><span><i style="background:var(--muted-2)"></i>Türkiye ortalaması</span></div>
            ${U.sourceLine(["UNDRR", "Dünya Bankası"], "Ağırlıklı yedi kategori; yöntem Hakkında sayfasında.")}
          </div>
          <div class="card card-pad">
            <div class="flex items-center justify-between"><h3 style="font-size:14.5px">Ağırlıklı kapasite dağılımı</h3><span class="chip">${App.icon("layers")}Toplam ${App.num1(city.score)}</span></div>
            <p class="small muted mt-8" style="margin-bottom:14px">Her kategori 100 üzerinden puanlanır; genel puan ağırlıklarla hesaplanır.</p>
            <div class="category-grid">
              ${RK.map((k) => `<div class="cat-card">
                <div class="cc-top">
                  <span class="cc-name">${App.icon(R[k].icon)}${App.escape(R[k].name)}</span>
                  <span class="cc-val" style="color:${App.capacityLevel(city.resilience[k]).color}">${city.resilience[k]}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center"><span class="cc-weight">Ağırlık %${R[k].weight}</span><span class="cc-weight">${App.capacityLevel(city.resilience[k]).label}</span></div>
                ${App.meter(city.resilience[k], App.capacityLevel(city.resilience[k]).color, 5)}
              </div>`).join("")}
            </div>
          </div>
        </div>

        <div class="card card-pad mt-24">
          <div class="flex items-center justify-between wrap gap-8"><h3 style="font-size:15px">Tehlike ayrıntıları</h3><span class="small muted">Yüksek değer, daha yüksek tehlike potansiyeli</span></div>
          <div class="two-col mt-16" style="gap:26px">
            ${U.metricBars(city, HK, "hazard")}
            <div>
              <div class="risk-tags" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${top.map((t) => U.tagHazard(t.k, t.v)).join("")}</div>
              <ul class="check-list">
                <li><span class="check-ico">${App.icon("info")}</span><span>Tehlike puanı, afetin oluşma ve zarar verme potansiyelini anlatır; şehrin hazırlığını ölçmez.</span></li>
                <li><span class="check-ico">${App.icon("shield")}</span><span>Aynı tehlike düzeyindeki iki şehir, farklı dirençlilik kapasitesi nedeniyle farklı sonuçlar üretebilir.</span></li>
                <li><span class="check-ico">${App.icon("target")}</span><span>${App.escape(H[top[0].k].name)} için hazırlık adımlarını <a href="#/afet-turleri/${top[0].k}">afet rehberinde</a> inceleyin.</span></li>
              </ul>
              <div class="method-note mt-16">${App.icon("info")}<div>Tehlike puanları bölgesel afet profilleri, jeolojik/topografik özellikler ve yerleşim desenine dayalı model tahminleridir.</div></div>
            </div>
          </div>
        </div>

        <div class="mt-24">
          ${U.sectionHead("Temel göstergeler", "Dirençlilik kapasitesini besleyen dört gösterge", "Acil erişim, altyapı sürekliliği, haberleşme ve toplanma alanı yeterliliği.")}
          <div class="indicator-grid">
            ${Object.keys(IND).map((k) => `<div class="indicator-card">
              <div class="ic-top"><span class="ic-ico">${App.icon(IND[k].icon)}</span><span class="ic-val" style="color:${App.capacityLevel(city.indicators[k]).color}">${city.indicators[k]}</span></div>
              <div class="ic-name">${App.escape(IND[k].name)}</div>
              ${App.meter(city.indicators[k], App.capacityLevel(city.indicators[k]).color, 4)}
            </div>`).join("")}
          </div>
        </div>

        <div class="grid grid-2 mt-24">
          <div class="card card-pad">
            <span class="eyebrow">Karşılaştırma</span>
            <h3 style="font-size:16px;margin-top:8px">${App.escape(city.name)} nerede duruyor?</h3>
            <p class="small muted mt-8">Genel dirençlilik puanı ve iki temel gösterge, ulusal ortalama ile karşılaştırıldığında:</p>
            <div class="mt-16" style="display:flex;flex-direction:column;gap:12px">
              ${[["Genel dirençlilik", city.score, App.meta.avgScore], ["Yapı güvenliği", city.resilience.building, U.NAT_AVG_R.building], ["Acil hizmetlere erişim", city.indicators.emergencyAccess, Math.round(App.avg(App.cities.map((c) => c.indicators.emergencyAccess)))]].map(([label, v, avg]) => {
                const diff = v - avg;
                return `<div><div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted);margin-bottom:4px"><span>${label}</span><span><strong style="color:var(--text-soft)">${App.num1(v)}</strong> · ortalama ${App.num1(avg)} · <strong style="color:${diff >= 0 ? "var(--teal-strong)" : "var(--red)"}">${diff >= 0 ? "+" : ""}${App.num1(diff)}</strong></span></div><div class="h-bar" style="margin:0"><span style="width:${v}%;background:${diff >= 0 ? "var(--teal)" : "var(--orange)"}"></span></div></div>`;
              }).join("")}
            </div>
            <a class="btn btn-outline btn-sm mt-24" href="#/karsilastir?cities=${city.id}">Bu şehri karşılaştır ${App.icon("arrow-right")}</a>
          </div>
          <div class="card card-pad">
            <span class="eyebrow">Benzer profiller</span>
            <h3 style="font-size:16px;margin-top:8px">Yakın puanlı iller</h3>
            <p class="small muted mt-8">Genel puana göre en yakın üç il; karşılaştırma için başlangıç noktası olabilir.</p>
            <div class="mt-16" style="display:flex;flex-direction:column;gap:8px">
              ${rel.map((c) => `<a href="#/sehir/${c.id}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface-2)">
                <span style="display:flex;align-items:center;gap:8px"><span class="plate" style="font-size:10px;font-weight:800;color:var(--muted-2);background:var(--surface-3);border:1px solid var(--border);border-radius:5px;padding:2px 5px">${String(c.plate).padStart(2, "0")}</span><strong style="font-size:13px;color:var(--text)">${App.escape(c.name)}</strong><span class="small muted">${App.escape(c.region)}</span></span>
                <span style="display:flex;align-items:center;gap:8px"><span style="font-weight:700;font-size:12.5px;color:${App.scoreGrade(c.score).color}">${App.num1(c.score)}</span>${App.icon("arrow-right")}</span>
              </a>`).join("")}
            </div>
            <a class="btn btn-ghost btn-sm mt-16" href="#/sehirler">Tüm illeri görüntüle ${App.icon("arrow-right")}</a>
          </div>
        </div>

        ${U.methodNote("Bu sayfadaki değerler; kamuya açık bölgesel afet profilleri ve yerleşim özelliklerinden üretilmiş gösterge niteliğindeki tahminlerdir. Resmî yapı denetimi, afet planı veya acil durum değerlendirmesi yerine geçmez. Acil durumlarda 112'yi arayın.")}
      </div>`;
    },
    after(params) {
      const city = App.cityById(params.id);
      if (!city) return;
      const t = App.chartTheme();
      const HK = App.HAZARD_KEYS;

      App.chart("cityHazardChart", {
        type: "bar",
        data: {
          labels: HK.map((k) => App.HM[k].name),
          datasets: [{
            label: "Tehlike puanı",
            data: HK.map((k) => city.hazards[k]),
            backgroundColor: HK.map((k) => App.HM[k].color),
            borderRadius: 5,
            barThickness: 16
          }]
        },
        options: {
          indexAxis: "y",
          plugins: { legend: { display: false } },
          scales: { x: Object.assign({}, App.axisMax100()), y: { grid: { display: false } } }
        }
      });

      App.chart("cityRadar", {
        type: "radar",
        data: {
          labels: App.RES_KEYS.map((k) => App.RM[k].name),
          datasets: [
            {
              label: city.name,
              data: App.RES_KEYS.map((k) => city.resilience[k]),
              borderColor: t.teal,
              backgroundColor: "color-mix" in window ? "rgba(23,195,178,.16)" : "rgba(23,195,178,.16)",
              pointBackgroundColor: t.teal,
              pointBorderColor: t.teal,
              pointRadius: 3,
              borderWidth: 2
            },
            {
              label: "Türkiye ortalaması",
              data: App.RES_KEYS.map((k) => U.NAT_AVG_R[k]),
              borderColor: t.faint,
              backgroundColor: "rgba(132,150,165,.08)",
              pointBackgroundColor: t.faint,
              pointRadius: 2,
              borderWidth: 1.6,
              borderDash: [4, 4]
            }
          ]
        },
        options: {
          plugins: { legend: { display: false } },
          scales: { r: { min: 0, max: 100, ticks: { stepSize: 25, backdropColor: "transparent", color: t.faint, font: { size: 9 } }, grid: { color: t.grid }, angleLines: { color: t.grid }, pointLabels: { color: t.muted, font: { size: 10 } } } }
        }
      });

      document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));
      document.querySelectorAll("[data-share-city]").forEach((b) => b.addEventListener("click", () => {
        App.share(city.name + " dirençlilik analizi", city.name + " için tehlike ve dirençlilik göstergeleri", location.href);
      }));
    }
  };
})();
