/* ============================================================
   Afet türleri — liste ve detay
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const H = U.H;
  const HA = window.HAZARDS || [];

  function affected(id) {
    return App.cities.filter((c) => c.hazards[id] >= 50).length;
  }
  function criticalAffected(id) {
    return App.cities.filter((c) => c.hazards[id] >= 75).length;
  }

  App.Pages = App.Pages || {};
  App.Pages.hazards = {
    title: "Afet Türleri | Dirençli Şehirler",
    render() {
      return `<div class="page-head"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Afet Türleri" }])}
        <span class="eyebrow">Bilgi merkezi</span>
        <h1>Afet türleri</h1>
        <p>Altı afet türünün oluşum mekanizmasını, etkilediği coğrafyaları, olası etkilerini ve alınabilecek önlemleri inceleyin. Her tür için afet öncesi, sırası ve sonrası davranış rehberi bulunur.</p>
        <div class="page-head-meta">
          ${HA.map((h) => `<a class="chip" href="#/afet-turleri/${h.id}" style="border-color:color-mix(in srgb, ${h.color} 35%, var(--border));color:var(--text-soft)">${U.hzIcon(h.icon)}${App.escape(h.name)}</a>`).join("")}
        </div>
      </div></div>

      <div class="container" style="padding-bottom:56px">
        <div class="grid grid-3">
          ${HA.map((h) => {
            const avg = U.NAT_AVG_H[h.id];
            const r = App.riskLevel(avg);
            return `<article class="card" style="overflow:hidden;display:flex;flex-direction:column">
              <div style="padding:20px;display:flex;gap:14px;align-items:flex-start;background:linear-gradient(135deg,color-mix(in srgb,${h.color} 8%,var(--surface)),var(--surface));border-bottom:1px solid var(--border)">
                <span class="hz-badge" style="--hcolor:${h.color};width:46px;height:46px;border-radius:12px;background:color-mix(in srgb,${h.color} 13%,transparent);color:${h.color};display:grid;place-items:center;flex-shrink:0">${U.hzIcon(h.icon)}</span>
                <div style="flex:1">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                    <h2 style="font-size:16.5px">${App.escape(h.name)}</h2>
                    <span style="font-size:13px;font-weight:700;color:${r.color};font-variant-numeric:tabular-nums">${avg}<small style="font-size:9px;font-weight:600;color:var(--muted-2)">/100</small></span>
                  </div>
                  <div class="small" style="color:${r.color};font-weight:600;margin-top:2px">${App.escape(h.tagline)}</div>
                </div>
              </div>
              <div style="padding:18px 20px;display:flex;flex-direction:column;flex:1">
                <p class="small" style="color:var(--text-soft);line-height:1.6">${App.escape(h.definition.slice(0, 168))}…</p>
                <div class="grid grid-2" style="gap:8px;margin-top:14px">
                  <div class="sc-stat"><div class="v">${affected(h.id)}</div><div class="k">Yüksek/kritik tehlike</div></div>
                  <div class="sc-stat"><div class="v" style="color:${r.color}">${criticalAffected(h.id)}</div><div class="k">Kritik düzeyde il</div></div>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:15px">
                  <span class="chip" style="font-size:9.5px">${App.icon("info")}ORTALAMA GÖSTERGE</span>
                  <a class="btn btn-outline btn-sm" href="#/afet-turleri/${h.id}">İncele ${App.icon("arrow-right")}</a>
                </div>
              </div>
            </article>`;
          }).join("")}
        </div>

        <div class="grid grid-2 mt-24" style="grid-template-columns:1.15fr .85fr">
          <div class="chart-card card">
            <div class="cc-head"><div><h2>Ulusal tehlike ortalamaları</h2><p>81 ilin afet türlerine göre ortalama gösterge puanı</p></div><span class="chip">${App.icon("database")}v1.0</span></div>
            <div class="chart-box sm"><canvas id="hazardAvgChart" role="img" aria-label="Afet türlerine göre ulusal ortalama tehlike puanları"></canvas></div>
            ${U.sourceLine(["AFAD", "MTA", "Meteoroloji Genel Müdürlüğü"], "İl bazlı model tabanlı göstergelerin ortalaması.")}
          </div>
          <div class="card card-pad">
            <h3 style="font-size:15px">Bölgesel örüntüler</h3>
            <p class="small muted mt-8" style="margin-bottom:14px">Tehlikelerin öne çıktığı bölgeler; ayrıntı için afet sayfalarına gidin.</p>
            <div class="region-chip-list">
              ${(window.REGIONS || []).map((r) => `<div class="rc" style="--hcolor:var(--teal)">${App.icon("pin")}<span><strong style="color:var(--text);font-weight:600">${App.escape(r.name)}.</strong> ${App.escape(r.note)}</span></div>`).join("")}
            </div>
          </div>
        </div>

        <div class="method-note mt-24">${App.icon("info")}<div><strong>Nasıl okunmalı?</strong> Tehlike puanı yüksek olan bir il, mutlaka daha az güvenli değildir; dirençlilik kapasitesi bu etkiyi azaltabilir. Afet türü sayfalarındaki bilgiler genel eğitim amaçlıdır, yerel resmî planların yerini almaz.</div></div>
      </div>`;
    },
    after() {
      const t = App.chartTheme();
      App.chart("hazardAvgChart", {
        type: "bar",
        data: {
          labels: HA.map((h) => h.name),
          datasets: [{ label: "Ortalama tehlike", data: HA.map((h) => U.NAT_AVG_H[h.id]), backgroundColor: HA.map((h) => h.color), borderRadius: 6, barThickness: 22 }]
        },
        options: { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: App.axisMax100(), y: { grid: { display: false } } } }
      });
    }
  };

  App.Pages.hazardDetail = {
    render(params) {
      const h = HA.find((x) => x.id === params.id);
      if (!h) return null;
      const avg = U.NAT_AVG_H[h.id];
      const r = App.riskLevel(avg);
      const cities = App.cities.slice().sort((a, b) => b.hazards[h.id] - a.hazards[h.id]).slice(0, 8);
      const others = HA.filter((x) => x.id !== h.id);
      const phases = [
        { id: "before", label: "Öncesinde", icon: "shield", items: h.before, color: h.color },
        { id: "during", label: "Sırasında", icon: "alert", items: h.during, color: "#E2812F" },
        { id: "after", label: "Sonrasında", icon: "rotate", items: h.after, color: "var(--teal-strong)" }
      ];

      return `<section class="hazard-hero" style="--hcolor:${h.color}">
        <div class="container">
          ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Afet Türleri", href: "#/afet-turleri" }, { label: h.name }])}
          <div class="hh-icon">${U.hzIcon(h.icon)}</div>
          <h1>${App.escape(h.name)}</h1>
          <div class="hh-tag">${App.escape(h.tagline)}</div>
          <p>${App.escape(h.definition)}</p>
          <div class="page-head-meta" style="margin-top:16px">
            <span class="chip" style="background:color-mix(in srgb,${h.color} 12%,transparent);color:var(--text-soft)">${App.icon("target")}Ulusal ortalama ${avg}/100 · ${r.label}</span>
            <span class="chip">${affected(h.id)} ilde yüksek/kritik</span>
            <span class="chip">${criticalAffected(h.id)} ilde kritik</span>
          </div>
        </div>
      </section>

      <div class="container" style="padding-top:22px;padding-bottom:56px">
        <h2 class="sr-only">Afet profili, etkiler ve alınacak önlemler</h2>
        <div class="two-col">
          <div class="card content-block">
            <h3>${App.icon("bolt")}Nasıl oluşur?</h3>
            <p>${App.escape(h.how)}</p>
          </div>
          <div class="card content-block">
            <h3>${App.icon("pin")}Nerede etkili?</h3>
            <p>${App.escape(h.where)}</p>
            <div class="region-chip-list">
              ${h.regions.map((r2) => `<div class="rc" style="--hcolor:${h.color}">${App.icon("pin")}<span>${App.escape(r2)}</span></div>`).join("")}
            </div>
          </div>
        </div>

        <div class="two-col mt-16">
          <div class="card content-block">
            <h3>${App.icon("alert")}Olası etkiler</h3>
            <ul>${h.impacts.map((i) => `<li>${App.escape(i)}</li>`).join("")}</ul>
          </div>
          <div class="card content-block">
            <h3>${App.icon("shield")}Risk azaltma önlemleri</h3>
            <div class="measure-grid" style="grid-template-columns:1fr">
              ${h.measures.map((m, i) => `<div class="measure-item"><span class="m-num">${i + 1}</span><span>${App.escape(m)}</span></div>`).join("")}
            </div>
          </div>
        </div>

        <div class="card content-block mt-16">
          <div class="flex items-center justify-between wrap gap-8">
            <h3>${App.icon("book")}Ne yapmalı? — afet öncesi, sırası ve sonrası</h3>
            <span class="chip chip-amber">${App.icon("info")}Genel rehber</span>
          </div>
          <div class="phase-tabs" role="tablist" aria-label="Afet evreleri">
            ${phases.map((p, i) => `<button class="phase-tab ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" data-phase="${p.id}">${App.icon(p.icon)} ${p.label}</button>`).join("")}
          </div>
          ${phases.map((p, i) => `<div class="phase-panel ${i === 0 ? "is-active" : ""}" id="phase-${p.id}" role="tabpanel">
            <ul class="check-list">${p.items.map((it) => `<li><span class="check-ico" style="color:${p.color};background:color-mix(in srgb,${p.color} 12%,transparent)">${App.icon("check")}</span><span>${App.escape(it)}</span></li>`).join("")}</ul>
          </div>`).join("")}
        </div>

        <div class="mt-24">
          ${U.sectionHead("İl bazlı görünüm", `${App.escape(h.name)} göstergesi en yüksek iller`, "Tehlike puanı; yerel jeoloji, iklim ve yerleşim özelliklerine göre modellenmiştir. Kapasite ayrıca değerlendirilmelidir.", "#/harita?m=" + encodeURIComponent(h.id), "Haritada gör")}
          <div class="grid grid-4">
            ${cities.map((c, i) => {
              const v = c.hazards[h.id]; const rr = App.riskLevel(v);
              return `<a href="#/sehir/${c.id}" class="card card-pad" style="display:block">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <span style="display:flex;align-items:center;gap:7px"><span style="font-size:9px;color:var(--muted-2);font-weight:700">#${i + 1}</span><strong style="font-size:13.5px;color:var(--text)">${App.escape(c.name)}</strong></span>
                  <span style="font-weight:700;font-size:13px;color:${rr.color}">${v}</span>
                </div>
                <div class="h-bar" style="margin-top:8px"><span style="width:${v}%;background:${rr.color}"></span></div>
                <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:10px;color:var(--muted-2)"><span>${rr.label} tehlike</span><span>Dirençlilik ${App.num1(c.score)}</span></div>
              </a>`;
            }).join("")}
          </div>
        </div>

        <div class="two-col mt-24">
          <div class="card card-pad">
            <h3 style="font-size:14.5px">Diğer afet türleri</h3>
            <div class="grid grid-2 mt-16" style="gap:8px">
              ${others.map((o) => `<a href="#/afet-turleri/${o.id}" style="display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid var(--border);border-radius:8px;background:var(--surface-2)">
                <span style="color:${o.color};display:grid;place-items:center">${U.hzIcon(o.icon)}</span>
                <span style="font-size:11.8px;font-weight:600;color:var(--text-soft)">${App.escape(o.name)}</span>
              </a>`).join("")}
            </div>
          </div>
          <div class="card card-pad">
            <h3 style="font-size:14.5px">İlgili hazırlık adımları</h3>
            <p class="small muted mt-8">Afet türünden bağımsız olarak her hanenin hazırlaması gereken temel adımlar.</p>
            <div class="mt-16" style="display:flex;flex-direction:column;gap:8px">
              ${(window.GUIDE || []).slice(0, 4).map((g) => `<a href="#/hazirlik" style="display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid var(--border);border-radius:8px;background:var(--surface-2);color:var(--text-soft);font-size:11.8px;font-weight:600"><span style="color:var(--teal-strong)">${App.icon(g.icon)}</span>${App.escape(g.name)}</a>`).join("")}
            </div>
          </div>
        </div>

        ${U.sourceLine(h.sources, "Afet bilgileri genel eğitim amaçlıdır; yerel resmî planlar esas alınmalıdır.")}
      </div>`;
    },
    after() {
      const tabs = document.querySelectorAll(".phase-tab");
      tabs.forEach((tab) => tab.addEventListener("click", () => {
        tabs.forEach((t) => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        document.querySelectorAll(".phase-panel").forEach((p) => p.classList.remove("is-active"));
        document.getElementById("phase-" + tab.getAttribute("data-phase"))?.classList.add("is-active");
      }));
    }
  };
})();
