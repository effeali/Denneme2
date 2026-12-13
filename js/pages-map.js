/* ============================================================
   İnteraktif harita sayfası
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const METRICS = App.MAP_METRICS || {};

  App.Pages = App.Pages || {};
  App.Pages.map = {
    title: "İnteraktif Harita | Dirençli Şehirler",
    render() {
      return `<div class="map-page">
        <div class="container">
          <div class="map-titlebar">
            <div>
              ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "İnteraktif Harita" }])}
              <h1>Türkiye afet ve dirençlilik haritası</h1>
              <p>81 ili tehlike, kapasite ve nüfus yoğunluğuna göre inceleyin. Bir ile tıklayarak özet istatistikleri görüntüleyin.</p>
            </div>
            <div class="btn-group no-print">
              <a class="btn btn-outline btn-sm" href="#/sehirler">${App.icon("city")}Liste görünümü</a>
              <button class="btn btn-outline btn-sm" id="mapFullscreen">${App.icon("grid")}Tam ekran</button>
            </div>
          </div>

          <div class="map-layout">
            <div class="map-panel">
              <div class="map-toolbar no-print">
                <label class="field">
                  ${App.icon("search")}
                  <input id="mapSearch" type="search" placeholder="İl, bölge veya afet ara…" autocomplete="off" aria-label="Haritada il ara" />
                </label>
                <div class="select-wrap">
                  <select id="mapMetric" aria-label="Harita ölçütü">
                    <optgroup label="Afet tehlikeleri">
                      <option value="deprem">Deprem riski</option>
                      <option value="sel">Sel ve taşkın riski</option>
                      <option value="heyelan">Heyelan riski</option>
                      <option value="yangin">Orman yangını riski</option>
                      <option value="kuraklik">Kuraklık riski</option>
                      <option value="firtina">Fırtına riski</option>
                    </optgroup>
                    <optgroup label="Dirençlilik kapasitesi">
                      <option value="score">Genel dirençlilik puanı</option>
                      <option value="infra">Altyapı dayanıklılığı</option>
                      <option value="emergencyAccess">Acil hizmetlere erişim</option>
                    </optgroup>
                    <optgroup label="Bağlam">
                      <option value="density">Nüfus yoğunluğu</option>
                    </optgroup>
                  </select>
                </div>
                <button class="icon-btn" id="mapReset" title="Filtreleri sıfırla" aria-label="Filtreleri sıfırla">${App.icon("rotate")}</button>
              </div>
              <div class="map-stage">
                <div class="map-canvas" id="mapCanvas" role="application" aria-label="Türkiye il bazlı etkileşimli harita"></div>
                <div class="map-legend" id="mapLegend" aria-live="polite"></div>
                <div class="map-hint">${App.icon("pin")} İle tıklayın · tekerlekle yakınlaştırın</div>
              </div>
            </div>

            <aside class="map-side no-print">
              <div class="card filter-card">
                <h2>${App.icon("filter")}Harita filtreleri</h2>
                <div class="filter-block" id="riskLevelBlock">
                  <label for="mapRisk">Tehlike düzeyi</label>
                  <select id="mapRisk">
                    <option value="all">Tüm düzeyler</option>
                    <option value="critical">Kritik (75–100)</option>
                    <option value="high">Yüksek (50–74)</option>
                    <option value="mid">Orta (25–49)</option>
                    <option value="low">Düşük (0–24)</option>
                  </select>
                </div>
                <div class="filter-block">
                  <label for="mapScore">En düşük dirençlilik puanı <output id="mapScoreOut" for="mapScore">0</output></label>
                  <div class="range-row"><input type="range" id="mapScore" min="0" max="80" step="5" value="0" aria-valuetext="0" /></div>
                </div>
                <div class="filter-block">
                  <label for="mapInfra">En düşük altyapı puanı <output id="mapInfraOut" for="mapInfra">0</output></label>
                  <div class="range-row"><input type="range" id="mapInfra" min="0" max="90" step="5" value="0" aria-valuetext="0" /></div>
                </div>
                <div class="filter-block">
                  <label for="mapEmergency">En düşük acil erişim <output id="mapEmergencyOut" for="mapEmergency">0</output></label>
                  <div class="range-row"><input type="range" id="mapEmergency" min="0" max="90" step="5" value="0" aria-valuetext="0" /></div>
                </div>
                <div class="filter-block">
                  <label for="mapDensity">Nüfus yoğunluğu</label>
                  <select id="mapDensity">
                    <option value="all">Tüm yoğunluklar</option>
                    <option value="low">Düşük (0–74)</option>
                    <option value="mid">Orta (75–149)</option>
                    <option value="high">Yüksek (150–299)</option>
                    <option value="very-high">Çok yüksek (300+)</option>
                  </select>
                </div>
                <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:8px">
                  <div class="switch-row"><span>Fay hatları</span><label class="switch"><input type="checkbox" id="mapFaults" aria-label="Fay hatlarını göster" /><span></span></label></div>
                  <div class="switch-row"><span>Risk odakları</span><label class="switch"><input type="checkbox" id="mapFocus" aria-label="Risk odaklarını göster" /><span></span></label></div>
                </div>
                <button class="btn btn-outline btn-sm filter-reset" id="mapReset2">${App.icon("rotate")}Filtreleri sıfırla</button>
                <div class="map-result-line mt-16" id="mapCount"></div>
                <div class="map-result-line" style="margin:0"><span>${App.icon("info")}Filtreler haritayı ve listeyi günceller.</span></div>
              </div>

              <div id="selectedPanel" aria-live="polite"></div>

              <div class="card filter-card">
                <h2>${App.icon("target")}Öne çıkan iller</h2>
                <p class="filter-note" style="border-top:0;padding-top:4px;margin-top:6px">Seçili ölçüte göre en yüksek değerli beş il.</p>
                <div id="mapTopList"></div>
              </div>

              <div class="method-note" style="font-size:10.5px">${App.icon("info")}<div>Fay hatları basitleştirilmiş temsillerdir; parsel ölçeğinde planlama için MTA verileri kullanılmalıdır. Tüm puanlar gösterge niteliğindedir.</div></div>
            </aside>
          </div>
        </div>
      </div>`;
    },
    after() {
      if (!window.L) {
        const el = document.getElementById("mapCanvas");
        if (el) el.innerHTML = `<div class="empty-state"><p>Harita kütüphanesi yüklenemedi.</p></div>`;
        return;
      }
      try {
        App.MapView.init("mapCanvas");
      } catch (e) {
        console.error("Harita başlatılamadı", e);
        App.toast("Harita yüklenirken bir sorun oluştu", "alert");
      }
      const fs = document.getElementById("mapFullscreen");
      document.getElementById("mapReset2")?.addEventListener("click", () => document.getElementById("mapReset")?.click());
      fs?.addEventListener("click", () => {
        const panel = document.querySelector(".map-panel");
        if (!panel) return;
        if (!document.fullscreenElement) {
          panel.requestFullscreen?.().then(() => setTimeout(() => window.dispatchEvent(new Event("resize")), 120)).catch(() => App.toast("Tam ekran desteklenmiyor", "info"));
        } else {
          document.exitFullscreen?.();
        }
      });
    }
  };
})();
