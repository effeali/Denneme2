/* ============================================================
   Şehir karşılaştırma
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const H = U.H;
  const R = U.R;
  const HK = App.HAZARD_KEYS;
  const RK = App.RES_KEYS;
  const COLORS = U.CMP_COLORS;
  const IND = window.INDICATOR_META || {};
  const MAX = 4;

  function selectedCities() {
    const raw = App.qs("cities") || "";
    let ids = raw.split(",").map((s) => s.trim()).filter(Boolean).filter((id, i, arr) => arr.indexOf(id) === i && App.cityById(id));
    ids = ids.slice(0, MAX);
    if (!ids.length) ids = ["istanbul", "ankara"];
    return ids.map((id) => App.cityById(id));
  }

  function compareTable(cities) {
    const rows = [
      { label: "Genel dirençlilik puanı", get: (c) => c.score, fmt: (v) => App.num1(v), best: "high" },
      { label: "Dirençlilik düzeyi", get: (c) => c.score, fmt: (v) => App.scoreGrade(v).label, best: "high", raw: true },
      { label: "Ortalama tehlike", get: (c) => c.hazardAvg, fmt: (v) => App.num1(v), best: "low" },
      { label: "Nüfus (yaklaşık)", get: (c) => c.population, fmt: (v) => App.compact(v), best: null },
      { label: "Nüfus yoğunluğu (kişi/km²)", get: (c) => c.density, fmt: (v) => App.num(v), best: null },
      { section: "Afet tehlikeleri (0–100, düşük daha iyi)" },
      ...HK.map((k) => ({ label: H[k].name, get: (c) => c.hazards[k], fmt: (v) => String(v), best: "low", hazard: k })),
      { section: "Dirençlilik kategorileri (0–100, yüksek daha iyi)" },
      ...RK.map((k) => ({ label: R[k].name + " · %" + R[k].weight, get: (c) => c.resilience[k], fmt: (v) => String(v), best: "high" })),
      { section: "Temel göstergeler (0–100, yüksek daha iyi)" },
      ...Object.keys(IND).map((k) => ({ label: IND[k].name, get: (c) => c.indicators[k], fmt: (v) => String(v), best: "high" }))
    ];

    return `<div class="table-scroll"><table class="comparison-table">
      <thead><tr><th>Ölçüt</th>${cities.map((c) => `<th><span class="t-city">${App.escape(c.name)}<small>${c.plate}. il · ${App.escape(c.region)}</small></span></th>`).join("")}</tr></thead>
      <tbody>
        ${rows.map((row) => {
          if (row.section) return `<tr><td colspan="${cities.length + 1}" style="background:var(--surface-2);font-size:10px;text-transform:uppercase;letter-spacing:.07em;font-weight:700;color:var(--muted-2);padding:7px 12px">${App.escape(row.section)}</td></tr>`;
          const vals = cities.map(row.get);
          let bestIdx = -1;
          if (row.best) {
            const target = row.best === "high" ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
            bestIdx = vals.indexOf(target);
          }
          return `<tr><td>${App.escape(row.label)}</td>${cities.map((c, i) => {
            const v = vals[i];
            const isBest = i === bestIdx && cities.length > 1;
            const color = row.hazard ? App.riskLevel(v).color : "";
            return `<td class="${isBest ? "best" : ""}" style="${row.hazard ? "color:" + color : ""}">${row.fmt(v)}${isBest ? " ★" : ""}</td>`;
          }).join("")}</tr>`;
        }).join("")}
      </tbody>
    </table></div>`;
  }

  App.Pages = App.Pages || {};
  App.Pages.compare = {
    title: "Şehir Karşılaştırma | Dirençli Şehirler",
    render() {
      const cities = selectedCities();
      const canCompare = cities.length >= 2;
      const all = App.cities.slice().sort((a, b) => a.name.localeCompare(b.name, "tr"));

      const chips = cities.map((c, i) => `<span class="compare-chip">
        <span class="dot" style="background:${COLORS[i % COLORS.length]}"></span>${App.escape(c.name)}
        <button data-remove="${c.id}" aria-label="${App.escape(c.name)} şehrini çıkar">×</button>
      </span>`).join("");

      return `<div class="page-head"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Şehir Karşılaştırma" }])}
        <span class="eyebrow">2–4 şehir</span>
        <h1>Şehir karşılaştırma</h1>
        <p>En az iki, en fazla dört şehri; genel dirençlilik, yedi kapasite kategorisi, altı afet tehlikesi ve temel göstergeler üzerinden yan yana inceleyin.</p>
      </div></div>

      <div class="container" style="padding-bottom:56px">
        <div class="compare-builder card no-print">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div><h2 style="font-size:14px">Karşılaştırmaya şehir ekle</h2><p class="small muted mt-8">En fazla ${MAX} şehir seçebilirsiniz. Seçimler bağlantıda saklanır.</p></div>
            <button class="btn btn-ghost btn-sm" id="compareClear">${App.icon("rotate")}Temizle</button>
          </div>
          <div class="compare-selects">
            <div class="select-field" style="max-width:360px">
              <label for="compareSelect">Şehir</label>
              <select id="compareSelect" ${cities.length >= MAX ? "disabled" : ""}>${U.cityOptions("")}</select>
            </div>
            <button class="btn btn-primary" id="compareAdd" ${cities.length >= MAX ? "disabled" : ""}>${App.icon("compare")}Ekle</button>
            <div class="btn-group" style="margin-left:auto">
              <button class="btn btn-outline btn-sm" id="comparePrint">${App.icon("printer")}PDF / Yazdır</button>
              <button class="btn btn-outline btn-sm" id="compareCsv">${App.icon("download")}CSV</button>
              <button class="btn btn-outline btn-sm" id="compareShare">${App.icon("share")}Paylaş</button>
            </div>
          </div>
          ${cities.length ? `<div class="compare-chips" aria-label="Seçili şehirler">${chips}</div>` : ""}
        </div>

        ${!canCompare ? `<div class="card compare-empty">
          ${App.icon("compare")}
          <h2 style="font-size:1.15rem">En az iki şehir seçin</h2>
          <p class="small muted" style="margin-top:6px">Karşılaştırma grafikleri iki şehir seçildiğinde oluşturulur.</p>
          <div class="btn-group mt-16" style="justify-content:center"><button class="btn btn-primary btn-sm" id="compareDemo">İstanbul ve Ankara'yı karşılaştır</button></div>
        </div>` : `
        <div class="grid grid-4 mt-16" style="gap:10px">
          ${cities.map((c, i) => `<div class="card card-pad" style="border-top:3px solid ${COLORS[i % COLORS.length]}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <div><div style="font-family:var(--display);font-weight:600;font-size:15px">${App.escape(c.name)}</div><div class="small muted">${App.escape(c.region)}</div></div>
              <span class="ring-score" style="font-family:var(--display);font-size:24px;font-weight:600;color:${App.scoreGrade(c.score).color}">${App.num1(c.score)}</span>
            </div>
            <div class="h-bar" style="margin-top:10px"><span style="width:${c.score}%;background:${COLORS[i % COLORS.length]}"></span></div>
            <div style="display:flex;justify-content:space-between;font-size:9.5px;color:var(--muted-2);margin-top:5px"><span>Dirençlilik puanı</span><span>${App.scoreGrade(c.score).label}</span></div>
          </div>`).join("")}
        </div>

        <div class="two-col mt-16">
          <div class="chart-card card">
            <div class="cc-head"><div><h2>Dirençlilik kategorileri</h2><p>Yedi kapasite boyutu, 0–100</p></div></div>
            <div class="chart-box lg"><canvas id="cmpRadar" role="img" aria-label="Şehirlerin dirençlilik kategorileri radar grafiği"></canvas></div>
            ${U.sourceLine(["UNDRR"], "Ağırlıklı yedi kategori.")}
          </div>
          <div class="chart-card card">
            <div class="cc-head"><div><h2>Afet tehlikeleri</h2><p>Düşük değer daha az tehlike potansiyeli anlamına gelir</p></div></div>
            <div class="chart-box lg"><canvas id="cmpHazard" role="img" aria-label="Şehirlerin afet tehlike puanları çubuk grafiği"></canvas></div>
            ${U.sourceLine(["AFAD", "MTA"], "Model tabanlı gösterge.")}
          </div>
        </div>

        <div class="card mt-16" style="overflow:hidden">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 18px;border-bottom:1px solid var(--border);flex-wrap:wrap">
            <div><h3 style="font-size:14.5px">Ayrıntılı karşılaştırma tablosu</h3><p class="small muted" style="margin-top:2px">★ ilgili satırdaki en iyi değeri gösterir; tehlike satırlarında düşük değer iyidir.</p></div>
            <span class="chip">${App.icon("table")}${cities.length} şehir</span>
          </div>
          <div style="padding:0 6px 6px">${compareTable(cities)}</div>
        </div>

        <div class="method-note mt-16">${App.icon("info")}<div><strong>Yorumlama notu.</strong> Farklı nüfus ve yüzölçümüne sahip şehirler için mutlak göstergeler tek başına yeterli değildir. Karşılaştırma; kapasite, tehlike ve bağlam birlikte okunduğunda anlam kazanır. Tüm değerler gösterge niteliğindedir.</div></div>`}
      </div>`;
    },
    after() {
      const cities = selectedCities();
      const list = cities.map((c) => c.id);

      const go = (ids) => {
        location.hash = "#/karsilastir?cities=" + ids.join(",");
      };

      document.getElementById("compareAdd")?.addEventListener("click", () => {
        const sel = document.getElementById("compareSelect");
        const id = sel && sel.value;
        if (!id) { App.toast("Önce bir şehir seçin", "info"); return; }
        if (list.includes(id)) { App.toast("Bu şehir zaten listede", "info"); return; }
        if (list.length >= MAX) { App.toast("En fazla " + MAX + " şehir karşılaştırılabilir", "info"); return; }
        const next = list.concat(id);
        if (next.length === 1) next.push(id === "ankara" ? "istanbul" : "ankara");
        go(next.slice(0, MAX));
      });
      document.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => {
        const id = b.getAttribute("data-remove");
        go(list.filter((x) => x !== id));
      }));
      document.getElementById("compareClear")?.addEventListener("click", () => { location.hash = "#/karsilastir"; });
      document.getElementById("compareDemo")?.addEventListener("click", () => go(["istanbul", "ankara"]));
      document.getElementById("comparePrint")?.addEventListener("click", () => window.print());
      document.getElementById("compareShare")?.addEventListener("click", () => {
        App.share("Şehir karşılaştırması", cities.map((c) => c.name).join(" · "), location.href);
      });
      document.getElementById("compareCsv")?.addEventListener("click", () => {
        const rows = [["Şehir", "Puan", "Bölge", "Nüfus"].concat(HK.map((k) => H[k].name)).concat(RK.map((k) => R[k].name))];
        cities.forEach((c) => rows.push([c.name, c.score, c.region, c.population].concat(HK.map((k) => c.hazards[k])).concat(RK.map((k) => c.resilience[k]))));
        App.download("sehir-karsilastirma.csv", App.toCSV(rows), "text/csv;charset=utf-8");
        App.toast("Karşılaştırma CSV olarak indirildi", "download");
      });

      if (cities.length < 2) return;
      const t = App.chartTheme();

      App.chart("cmpRadar", {
        type: "radar",
        data: {
          labels: RK.map((k) => R[k].name),
          datasets: cities.map((c, i) => ({
            label: c.name,
            data: RK.map((k) => c.resilience[k]),
            borderColor: COLORS[i % COLORS.length],
            backgroundColor: COLORS[i % COLORS.length] + "22",
            pointBackgroundColor: COLORS[i % COLORS.length],
            pointRadius: 2.6,
            borderWidth: 2
          }))
        },
        options: {
          plugins: { legend: { display: true } },
          scales: { r: { min: 0, max: 100, ticks: { stepSize: 25, backdropColor: "transparent", color: t.faint, font: { size: 9 } }, grid: { color: t.grid }, angleLines: { color: t.grid }, pointLabels: { color: t.muted, font: { size: 9.5 } } } }
        }
      });

      App.chart("cmpHazard", {
        type: "bar",
        data: {
          labels: HK.map((k) => H[k].short),
          datasets: cities.map((c, i) => ({
            label: c.name,
            data: HK.map((k) => c.hazards[k]),
            backgroundColor: COLORS[i % COLORS.length],
            borderRadius: 4,
            maxBarThickness: 18
          }))
        },
        options: {
          plugins: { legend: { display: true } },
          scales: { x: { grid: { display: false } }, y: App.axisMax100() }
        }
      });
    }
  };
})();
