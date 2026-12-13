/* ============================================================
   Favoriler, veri, hakkında, 404
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const H = U.H;
  const R = U.R;
  const HK = App.HAZARD_KEYS;
  const RK = App.RES_KEYS;

  /* ---------------- Favoriler ---------------- */
  App.Pages = App.Pages || {};
  App.Pages.favorites = {
    title: "Favorilerim | Dirençli Şehirler",
    render() {
      const favs = App.getFavorites().map((id) => App.cityById(id)).filter(Boolean);
      return `<div class="page-head"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Favorilerim" }])}
        <span class="eyebrow">Kişisel liste</span>
        <h1>Favori şehirlerim</h1>
        <p>Takip etmek istediğiniz illeri favorilere ekleyin. Liste tarayıcınızda saklanır; hesap oluşturmanız gerekmez.</p>
      </div></div>
      <div class="container" style="padding-bottom:56px">
        ${favs.length ? `<div class="grid grid-3" id="favGrid">${favs.map((c) => U.cityCard(c)).join("")}</div>` : `<div class="card empty-state">
          ${App.icon("star")}
          <h2>Henüz favori şehir yok</h2>
          <p>Şehir kartlarındaki yıldız simgesine dokunarak il ekleyebilirsiniz.</p>
          <div class="btn-group mt-16" style="justify-content:center">
            <a class="btn btn-primary btn-sm" href="#/sehirler">${App.icon("city")}Şehirleri keşfet</a>
            <a class="btn btn-outline btn-sm" href="#/harita">${App.icon("map")}Haritayı aç</a>
          </div>
        </div>`}
        <div class="method-note mt-24">${App.icon("info")}<div><strong>Gizlilik.</strong> Favoriler ve rehber ilerlemesi yalnızca bu tarayıcıda (localStorage) tutulur. Sunucuya gönderilmez; tarayıcı verilerinizi temizlerseniz silinir.</div></div>
      </div>`;
    },
    after() {
      document.addEventListener("favorites:changed", () => {
        if (location.hash.startsWith("#/favoriler") && App.refresh) App.refresh();
      }, { once: true });
    }
  };

  /* ---------------- Veri ---------------- */
  App.Pages.data = {
    title: "Veri ve İstatistikler | Dirençli Şehirler",
    render() {
      const meta = App.meta;
      const sorted = App.cities.slice().sort((a, b) => a.name.localeCompare(b.name, "tr"));
      return `<div class="page-head"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Veri ve İstatistikler" }])}
        <span class="eyebrow">Açık metodoloji</span>
        <h1>Veri ve istatistikler</h1>
        <p>Veri setinin kapsamını, ağırlıkları, kaynak yaklaşımını ve indirilebilir tabloları inceleyin. Tüm puanlar gösterge niteliğindedir; resmî kurum verisi değildir.</p>
        <div class="page-head-meta">
          <span class="chip chip-teal">${App.icon("database")}v${meta.version || "1.0"} · ${meta.datasetDate || "2026-12"}</span>
          <span class="chip">${App.icon("city")}${App.cities.length} il</span>
          <span class="chip">${App.icon("calendar")}Yıllık revizyon</span>
        </div>
      </div></div>

      <div class="container" style="padding-bottom:56px">
        <div class="data-note">${App.icon("info")}<div><strong>Önemli.</strong> Bu platformdaki tehlike ve dirençlilik değerleri; kamuya açık bölgesel afet profilleri, yerleşim özellikleri ve gösterge niteliğindeki varsayımlardan üretilmiş <strong>model tabanlı tahminlerdir</strong>. AFAD, TÜİK, MTA veya başka bir kurumun resmî skoru değildir ve resmî karşılaştırma amacıyla kullanılamaz. Acil durumlarda 112'yi arayın.</div></div>

        <div class="grid grid-4 mt-16" style="gap:10px">
          ${U.statCard("city", App.cities.length, "il kapsamı")}
          ${U.statCard("layers", RK.length, "dirençlilik kategorisi", "blue")}
          ${U.statCard("hazard", HK.length, "afet türü", "orange")}
          ${U.statCard("database", (window.SOURCES || []).length, "referans kaynak", "amber")}
        </div>

        <div class="two-col mt-24">
          <div class="card" style="overflow:hidden">
            <div style="padding:16px 18px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px"><div><h2 style="font-size:14.5px">Dirençlilik ağırlıkları</h2><p class="small muted" style="margin-top:2px">${App.escape(window.SCORE_METHOD ? window.SCORE_METHOD.formula : "")}</p></div><span class="chip">100%</span></div>
            <div class="card-pad">
              <table class="method-table">
                <thead><tr><th>Kategori</th><th>Ağırlık</th></tr></thead>
                <tbody>
                  ${RK.map((k) => `<tr><td><span style="display:inline-flex;align-items:center;gap:7px">${App.icon(R[k].icon)}${App.escape(R[k].name)}</span></td><td><span style="display:flex;align-items:center;gap:8px;justify-content:flex-end"><span style="display:inline-block;width:${R[k].weight * 2.2}px;height:5px;border-radius:99px;background:var(--teal)"></span><strong>%${R[k].weight}</strong></span></td></tr>`).join("")}
                  <tr><td><strong>Toplam</strong></td><td><strong>%100</strong></td></tr>
                </tbody>
              </table>
              <div class="method-note mt-16">${App.icon("info")}<div>Genel puan, kategori puanlarının ağırlıklı toplamıdır. Tehlike puanları bu hesaba dahil edilmez; tehlike ile kapasite ayrı eksenlerdir.</div></div>
            </div>
          </div>
          <div class="card card-pad">
            <h2 style="font-size:14.5px">Düzey eşikleri</h2>
            <p class="small muted mt-8">Dirençlilik ve tehlike için kullanılan aralıklar.</p>
            <div class="grid grid-2 mt-16" style="gap:10px">
              <div>
                <div class="small" style="font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted-2);font-size:9.5px;margin-bottom:7px">Dirençlilik</div>
                ${(window.SCORE_METHOD || { grades: [] }).grades.map((g) => `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;font-size:11.5px"><span style="width:9px;height:9px;border-radius:2px;background:${g.color}"></span><strong style="color:var(--text-soft);min-width:82px">${App.escape(g.label)}</strong><span class="muted">${g.min}${g.label === "Güçlü" ? "–100" : "+"}</span></div>`).join("")}
              </div>
              <div>
                <div class="small" style="font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted-2);font-size:9.5px;margin-bottom:7px">Tehlike</div>
                ${(window.SCORE_METHOD || { hazardGrades: [] }).hazardGrades.map((g) => `<div style="display:flex;align-items:center;gap:8px;padding:6px 0;font-size:11.5px"><span style="width:9px;height:9px;border-radius:2px;background:${g.color}"></span><strong style="color:var(--text-soft);min-width:82px">${App.escape(g.label)}</strong><span class="muted">${g.min}–${g.max}</span></div>`).join("")}
              </div>
            </div>
            <div class="data-actions mt-24">
              <button class="btn btn-primary btn-sm" id="downloadCsv">${App.icon("download")}CSV indir</button>
              <button class="btn btn-outline btn-sm" id="downloadJson">${App.icon("download")}JSON indir</button>
              <button class="btn btn-outline btn-sm" data-print>${App.icon("printer")}Yazdır</button>
            </div>
            <p class="small muted mt-16">Dosyalar tüm 81 ili; tehlike, kapasite, gösterge, nüfus ve yüzölçümü alanlarıyla içerir. Alan açıklamaları için yöntem notlarını okuyun.</p>
          </div>
        </div>

        <div class="card mt-24" style="overflow:hidden">
          <div style="padding:16px 18px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div><h2 style="font-size:14.5px">İl veri tablosu</h2><p class="small muted" style="margin-top:2px">Tüm değerler 0–100 aralığındadır (nüfus ve yoğunluk hariç).</p></div>
            <label class="field" style="display:flex;align-items:center;gap:8px;background:var(--surface-2);border:1px solid var(--border);border-radius:9px;height:34px;padding:0 10px;min-width:220px">
              ${App.icon("search")}<input id="dataSearch" type="search" placeholder="İl ara…" aria-label="Tabloda il ara" style="border:0;background:transparent;outline:0;font-size:12px;width:100%" />
            </label>
          </div>
          <div class="table-scroll" style="max-height:520px;overflow-y:auto">
            <table class="comparison-table" style="font-size:11px">
              <thead style="position:sticky;top:0;z-index:2"><tr>
                <th style="text-align:left">İl</th><th>Bölge</th><th>Puan</th><th>Düzey</th><th>Ort. tehlike</th>
                ${HK.map((k) => `<th title="${App.escape(H[k].name)}">${App.escape(H[k].short)}</th>`).join("")}
                <th>Nüfus</th><th>Yoğunluk</th>
              </tr></thead>
              <tbody id="dataTableBody">
                ${sorted.map((c) => `<tr data-row="${App.escape((c.name + " " + c.region).toLocaleLowerCase("tr-TR"))}">
                  <td><a href="#/sehir/${c.id}" style="font-weight:600">${App.escape(c.name)}</a></td>
                  <td>${App.escape(c.region)}</td>
                  <td><strong style="color:${App.scoreGrade(c.score).color}">${App.num1(c.score)}</strong></td>
                  <td>${App.scoreGrade(c.score).label}</td>
                  <td>${App.num1(c.hazardAvg)}</td>
                  ${HK.map((k) => `<td style="color:${App.riskLevel(c.hazards[k]).color};font-weight:600">${c.hazards[k]}</td>`).join("")}
                  <td>${App.compact(c.population)}</td>
                  <td>${App.num(c.density)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="mt-24">
          ${U.sectionHead("Kaynaklar", "Yararlanılan kurum ve veri kaynakları", "Bağlantılar ilgili kurumların resmî sitelerine gider. Platform bağımsızdır; kurumlarla bağlantılı değildir.")}
          <div class="source-grid">
            ${(window.SOURCES || []).map((s) => `<div class="source-item">
              <div class="s-name"><span>${App.escape(s.full)}</span>${App.icon("external")}</div>
              <div class="s-desc">${App.escape(s.desc)}</div>
              <a href="${s.url}" target="_blank" rel="noopener" aria-label="${App.escape(s.full)} sitesini aç"></a>
            </div>`).join("")}
          </div>
        </div>

        <div class="card card-pad mt-24">
          <h2 style="font-size:14.5px">Güncelleme geçmişi</h2>
          <div class="update-list mt-16">
            ${(window.UPDATES || []).map((u) => `<div class="update-row"><div class="update-date">${App.icon("calendar")}${App.formatDate(u.date)}</div><div><h3>${App.escape(u.title)}</h3><p>${App.escape(u.text)}</p></div></div>`).join("")}
          </div>
        </div>

        ${U.methodNote("Veri seti eğitim ve farkındalık amacıyla hazırlanmıştır. Karar destek, sigorta, imar veya resmî risk değerlendirmesi için yetkili kurumların güncel verileri ve uzman değerlendirmesi kullanılmalıdır.")}
      </div>`;
    },
    after() {
      const search = document.getElementById("dataSearch");
      const rows = Array.from(document.querySelectorAll("#dataTableBody tr"));
      search?.addEventListener("input", App.debounce(() => {
        const q = search.value.trim().toLocaleLowerCase("tr-TR");
        rows.forEach((row) => { row.hidden = !!q && !row.getAttribute("data-row").includes(q); });
      }, 100));

      function csv() {
        const header = ["id", "il", "bölge", "plaka", "nüfus", "yüzölçümü_km2", "yoğunluk"]
          .concat(HK.map((k) => "tehlike_" + k)).concat(RK.map((k) => "dirençlilik_" + k))
          .concat(["dirençlilik_puanı", "ortalama_tehlike", "toplanma", "altyapı", "haberleşme", "acil_erişim"]);
        const rows = App.cities.slice().sort((a, b) => a.plate - b.plate).map((c) =>
          [c.id, c.name, c.region, c.plate, c.population, c.area, c.density]
            .concat(HK.map((k) => c.hazards[k])).concat(RK.map((k) => c.resilience[k]))
            .concat([c.score, c.hazardAvg, c.indicators.assembly, c.indicators.utilities, c.indicators.communication, c.indicators.emergencyAccess])
        );
        return App.toCSV([header].concat(rows));
      }

      document.getElementById("downloadCsv")?.addEventListener("click", () => {
        App.download("direncli-sehirler-81-il.csv", csv(), "text/csv;charset=utf-8");
        App.toast("CSV dosyası indirildi", "download");
      });
      document.getElementById("downloadJson")?.addEventListener("click", () => {
        const payload = {
          meta: App.meta,
          weights: App.meta.weights,
          hazards: HK,
          resilience: RK,
          disclaimer: App.meta.disclaimer,
          cities: App.cities.map((c) => ({
            id: c.id, name: c.name, region: c.region, plate: c.plate,
            population: c.population, area: c.area, density: c.density,
            hazards: c.hazards, resilience: c.resilience, score: c.score,
            hazardAvg: c.hazardAvg, indicators: c.indicators, geoNote: c.geoNote
          }))
        };
        App.download("direncli-sehirler-veri.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
        App.toast("JSON dosyası indirildi", "download");
      });
      document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));
    }
  };

  /* ---------------- Hakkında ---------------- */
  App.Pages.about = {
    title: "Hakkında ve Yöntem | Dirençli Şehirler",
    render() {
      return `<div class="container">
        <div class="about-hero">
          ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Hakkında" }])}
          <span class="eyebrow">Amaç ve yöntem</span>
          <h1>Şehirlerin afet direncini birlikte okumak için bağımsız bir platform.</h1>
          <p>Dirençli Şehirler; Türkiye'nin 81 ilinde afet tehlikelerini ve dirençlilik kapasitesini tek bir bakışta görünür kılmayı amaçlar. Platform, afet riskini basitleştirmeden anlaşılır kılmayı; tehlike ile hazırlık arasındaki farkı netleştirmeyi hedefler.</p>
          <div class="page-head-meta">
            <span class="chip chip-teal">${App.icon("shield")}Bağımsız bilgi platformu</span>
            <span class="chip">${App.icon("database")}Model tabanlı gösterge</span>
            <span class="chip chip-amber">${App.icon("info")}Resmî kurum skoru değil</span>
          </div>
        </div>

        <section class="section-sm">
          <h2 class="sr-only">Platform ilkeleri</h2>
          <div class="value-grid">
            <div class="card value-card"><span class="v-ico">${App.icon("target")}</span><h3>Tehlike ile kapasiteyi ayır</h3><p>Yüksek tehlike, düşük güvenlik anlamına gelmez. Bir şehrin yüksek deprem tehlikesi ile güçlü yapı stoğu aynı anda var olabilir. İki kavram ayrı puanlanır.</p></div>
            <div class="card value-card"><span class="v-ico">${App.icon("info")}</span><h3>Belirsizliği gizleme</h3><p>Tüm değerler gösterge niteliğindedir. Puanların resmî olmadığını, yaklaşık nüfus kullandığımızı ve yöntemin sınırlarını açıkça belirtiriz.</p></div>
            <div class="card value-card"><span class="v-ico">${App.icon("book")}</span><h3>Eyleme dönük bilgi</h3><p>Analizler, hazırlık kontrol listeleri ve afet türü rehberleriyle desteklenir. Amaç yalnızca farkındalık değil, somut hazırlık adımıdır.</p></div>
          </div>
        </section>

        <div class="two-col">
          <div class="card card-pad">
            <h2 style="font-size:18px">Dirençlilik puanı nasıl hesaplanır?</h2>
            <p class="small muted mt-8">Yedi kategori 0–100 arasında puanlanır ve ağırlıklarla toplanır. Ağırlıklar; altyapı, yapı güvenliği, sağlık/acil müdahale, ulaşım, çevre, kurumsal hazırlık ve toplumsal bilinç arasında dağıtılır.</p>
            <div class="mt-16" style="font-size:12.5px;font-family:var(--display);background:var(--surface-2);border:1px solid var(--border);padding:12px 14px;border-radius:9px">${App.escape((window.SCORE_METHOD || {}).formula || "")}</div>
            <table class="method-table mt-16">
              <thead><tr><th>Kategori</th><th>Açıklama</th><th>Ağırlık</th></tr></thead>
              <tbody>${RK.map((k) => `<tr><td style="white-space:nowrap">${App.escape(R[k].name)}</td><td style="font-size:10.5px;color:var(--muted)">${App.escape(R[k].desc)}</td><td><strong>%${R[k].weight}</strong></td></tr>`).join("")}</tbody>
            </table>
            <div class="method-note mt-16">${App.icon("alert")}<div>Puanlar AFAD, TÜİK veya başka bir kurumun resmî skoru değildir. Model; bölgesel afet profilleri, yerleşim özellikleri ve gösterge varsayımlarına dayanır.</div></div>
          </div>
          <div class="card card-pad">
            <h2 style="font-size:18px">Tehlike ve dirençlilik</h2>
            <p class="small muted mt-8">İki kavramı karıştırmamak, doğru yorumun temelidir.</p>
            <div class="mt-16" style="display:flex;flex-direction:column;gap:10px">
              <div class="insight-item" style="padding:14px"><span class="ins-ico" style="color:var(--orange)">${App.icon("hazard")}</span><div><strong>Tehlike</strong><br>Bir afetin o yerde meydana gelme ve zarar verme potansiyeli. Fay hatları, topografya, iklim ve yerleşim deseni belirler. Bu platformda 6 afet türü için ayrı gösterge olarak sunulur.</div></div>
              <div class="insight-item" style="padding:14px"><span class="ins-ico" style="color:var(--teal-strong)">${App.icon("shield")}</span><div><strong>Dirençlilik</strong><br>Şehrin tehlikeye karşı hazırlıklı olma, direnme, uyum sağlama ve toparlanma kapasitesi. Altyapı, yapı güvenliği, sağlık, ulaşım, çevre, kurumlar ve toplum birlikte belirler.</div></div>
              <div class="insight-item" style="padding:14px"><span class="ins-ico" style="color:var(--blue)">${App.icon("users")}</span><div><strong>Neden ayrı?</strong><br>Yüksek tehlikeye sahip bir metropol, güçlü kapasitesiyle yüksek dirençliliğe ulaşabilir. Düşük tehlikeye sahip bir il ise zayıf kapasite nedeniyle kırılgan kalabilir.</div></div>
            </div>
            <a class="btn btn-outline btn-sm mt-16" href="#/afet-turleri">Afet türlerini incele ${App.icon("arrow-right")}</a>
          </div>
        </div>

        <div class="card card-pad mt-16">
          <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div><h2 style="font-size:18px">Sık sorulan sorular</h2><p class="small muted mt-8">Veri, yöntem ve kullanım hakkında temel sorular.</p></div>
            <a class="btn btn-ghost btn-sm" href="#/veri">Veri sayfası ${App.icon("arrow-right")}</a>
          </div>
          <div class="accordion mt-16">
            ${(window.FAQ || []).map((f, i) => `<div class="accordion-item">
              <button class="accordion-btn" aria-expanded="${i === 0}" aria-controls="faq-p-${i}" id="faq-b-${i}">${App.escape(f.q)}${App.icon("chevron")}</button>
              <div class="accordion-panel ${i === 0 ? "is-open" : ""}" id="faq-p-${i}" role="region" aria-labelledby="faq-b-${i}">${App.escape(f.a)}</div>
            </div>`).join("")}
          </div>
        </div>

        <div class="grid grid-2 mt-16" style="grid-template-columns:.9fr 1.1fr">
          <div class="card card-pad">
            <h3 style="font-size:14.5px">${App.icon("phone")} Acil numaralar</h3>
            <p class="small muted mt-8">Gerçek acil durumlarda resmî hatları arayın. Bu platform canlı afet verisi sunmaz.</p>
            <ul class="emergency-list mt-16" style="grid-template-columns:1fr 1fr;list-style:none;padding:0;margin:0">
              ${(window.EMERGENCY_NUMBERS || []).map((n) => `<li style="background:var(--surface-2);border:1px solid var(--border)"><span style="color:var(--text);font-family:var(--display);font-size:17px;font-weight:600">${App.escape(n.number)}</span><small style="color:var(--muted);font-size:9.5px">${App.escape(n.name)}</small></li>`).join("")}
            </ul>
          </div>
          <div class="card card-pad">
            <h3 style="font-size:14.5px">${App.icon("external")} Kaynaklar ve şeffaflık</h3>
            <p class="small muted mt-8">Platform; AFAD, MTA, TÜİK, Meteoroloji Genel Müdürlüğü, DSİ, Kandilli Rasathanesi, UNDRR, Dünya Bankası ve Copernicus gibi kamuya açık kaynaklardan yararlanılarak hazırlanmıştır. Bağlantılı kurumlarla resmî bir bağ yoktur.</p>
            <div class="data-actions mt-16">
              <a class="btn btn-outline btn-sm" href="#/veri">Kaynak listesi ${App.icon("arrow-right")}</a>
              <button class="btn btn-outline btn-sm" data-print>${App.icon("printer")}Yöntemi yazdır</button>
            </div>
          </div>
        </div>

        ${U.methodNote("Bu platform bir afet erken uyarı sistemi değildir. Güncel uyarılar için AFAD ve Meteoroloji Genel Müdürlüğü resmî kanallarını takip edin. Acil durumlarda 112'yi arayın.")}
        <div style="height:48px"></div>
      </div>`;
    },
    after() {
      document.querySelectorAll(".accordion-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const open = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!open));
          const panel = document.getElementById(btn.getAttribute("aria-controls"));
          if (panel) panel.classList.toggle("is-open", !open);
        });
      });
      document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));
    }
  };

  /* ---------------- 404 ---------------- */
  App.Pages.notFound = {
    title: "Sayfa bulunamadı | Dirençli Şehirler",
    render() {
      return `<div class="container"><div class="empty-state" style="min-height:52vh;display:flex;flex-direction:column;justify-content:center">
        ${App.icon("alert")}
        <h1>Sayfa bulunamadı</h1>
        <p>Aradığınız sayfa taşınmış veya adres hatalı olabilir.</p>
        <div class="btn-group mt-16" style="justify-content:center">
          <a class="btn btn-primary btn-sm" href="#/">${App.icon("home")}Ana sayfa</a>
          <a class="btn btn-outline btn-sm" href="#/harita">${App.icon("map")}Haritayı aç</a>
          <a class="btn btn-outline btn-sm" href="#/sehirler">${App.icon("city")}Şehirler</a>
        </div>
      </div></div>`;
    }
  };
})();
