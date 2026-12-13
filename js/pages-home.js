/* ============================================================
   Ana sayfa
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const C = App.cities;
  const H = U.H;
  const R = U.R;
  const HK = App.HAZARD_KEYS;
  const RK = App.RES_KEYS;
  const META = App.meta;

  const levels = { low: 0, mid: 0, high: 0, critical: 0 };
  C.forEach((c) => {
    const top = Math.max.apply(null, HK.map((k) => c.hazards[k]));
    levels[App.riskLevel(top).key]++;
  });
  const pct = (n) => Math.round((n / C.length) * 100);

  const strongest = C.slice().sort((a, b) => b.score - a.score)[0];
  const weakest = C.slice().sort((a, b) => a.score - b.score)[0];
  const criticalCities = C.filter((c) => Math.max.apply(null, HK.map((k) => c.hazards[k])) >= 75).length;

  function hero() {
    return `<section class="hero">
      <div class="container hero-inner">
        <div>
          <span class="hero-badge"><span class="dot"></span>81 il · 6 afet türü · 7 dirençlilik kategorisi</span>
          <h1>Daha Güvenli Şehirler,<br><span class="accent">Daha Dirençli Bir Gelecek.</span></h1>
          <p class="hero-lead">Türkiye'nin 81 ilinde afet tehlikelerini harita üzerinde keşfedin, şehirlerin dirençlilik kapasitesini karşılaştırın ve afetlere karşı somut hazırlık adımları atın.</p>
          <div class="hero-cta">
            <a class="btn btn-teal" href="#/harita">${App.icon("map")}Haritayı Keşfet</a>
            <a class="btn btn-light" href="#/sehirler">${App.icon("city")}Şehirleri İncele</a>
          </div>
          <div class="hero-trust">
            <strong>${C.length} il</strong><span class="sep"></span>
            <strong>6</strong> afet türü<span class="sep"></span>
            <strong>7</strong> kapasite kategorisi<span class="sep"></span>
            <span>Gösterge veri · resmî skor değildir</span>
          </div>
        </div>
        <aside class="hero-panel" aria-label="Veri seti özeti">
          <div class="hp-head">
            <span class="label">Ulusal görünüm</span>
            <span class="hp-live"><span class="dot"></span>Veri seti v1.0</span>
          </div>
          <div class="hp-grid">
            <div class="hp-stat">
              <div class="num">${App.num1(META.avgScore)}<small>/100</small></div>
              <div class="lbl">Ortalama dirençlilik puanı</div>
            </div>
            <div class="hp-stat">
              <div class="num">${App.num1(META.avgHazard)}<small>/100</small></div>
              <div class="lbl">Ortalama tehlike göstergesi</div>
            </div>
            <div class="hp-stat">
              <div class="num">${criticalCities}<small>il</small></div>
              <div class="lbl">En az bir afette kritik tehlike</div>
            </div>
            <div class="hp-stat">
              <div class="num">${strongest.score.toFixed(1)}<small>/100</small></div>
              <div class="lbl">En yüksek puan · ${App.escape(strongest.name)}</div>
            </div>
          </div>
          <div class="hp-scale">
            <div class="hp-scale-top"><span>İllerin en yüksek tehlike düzeyine göre dağılımı</span><strong>${levels.critical} kritik</strong></div>
            <div class="hp-bar" role="img" aria-label="Risk dağılımı: ${levels.low} düşük, ${levels.mid} orta, ${levels.high} yüksek, ${levels.critical} kritik">
              <span style="width:${pct(levels.low)}%;background:#17A398"></span>
              <span style="width:${pct(levels.mid)}%;background:#E0B22E"></span>
              <span style="width:${pct(levels.high)}%;background:#E2812F"></span>
              <span style="width:${pct(levels.critical)}%;background:#CF4A4A"></span>
            </div>
            <div class="hp-legend">
              <span><i style="background:#17A398"></i>Düşük ${levels.low}</span>
              <span><i style="background:#E0B22E"></i>Orta ${levels.mid}</span>
              <span><i style="background:#E2812F"></i>Yüksek ${levels.high}</span>
              <span><i style="background:#CF4A4A"></i>Kritik ${levels.critical}</span>
            </div>
          </div>
          <div class="hp-foot">
            <span>Tehlike ve kapasite ayrı okunur</span>
            <a href="#/hakkinda">Yöntemi gör ${App.icon("arrow-right")}</a>
          </div>
        </aside>
      </div>
    </section>`;
  }

  function stats() {
    return `<div class="container stats-band">
      <div class="stats-grid">
        ${U.statCard("city", C.length, "il için tehlike ve kapasite profili")}
        ${U.statCard("hazard", "6", "afet türü: depremden kuraklığa", "orange")}
        ${U.statCard("layers", "7", "ağırlıklı dirençlilik kategorisi", "blue")}
        ${U.statCard("users", App.compact(C.reduce((a, c) => a + c.population, 0)), "kişilik yaklaşık nüfus kapsamı", "amber")}
      </div>
    </div>`;
  }

  function overview() {
    return `<section class="section">
      <div class="container">
        ${U.sectionHead("Kavramsal çerçeve", "İki ayrı soru: ne olabilir, ne kadar hazırız?", "Bir şehrin dirençliliği tek bir puana indirgenemez. Tehlike, afetin o yerdeki potansiyelini; dirençlilik ise bu tehlikeye karşı hazırlık ve toparlanma kapasitesini anlatır.", "#/hakkinda", "Yöntemi oku")}
        <div class="overview-grid">
          <div class="card overview-card">
            <h3>Afet tehlikeleri — ulusal ortalama</h3>
            <p class="small muted mt-8">81 ilin tehlike göstergelerinin ortalaması. Bir ile tıklayarak haritada o afet katmanını açın.</p>
            <div class="hazard-list">
              ${HK.map((k) => {
                const v = U.NAT_AVG_H[k];
                const r = App.riskLevel(v);
                return `<button class="hazard-row" data-goto-map="${k}">
                  <span class="hz-ico" style="background:color-mix(in srgb, ${H[k].color} 13%, transparent);color:${H[k].color}">${U.hzIcon(H[k].icon)}</span>
                  <span><span class="h-name">${App.escape(H[k].name)}<small>${r.label}</small></span>
                  <span class="h-bar"><span style="width:${v}%;background:${H[k].color}"></span></span></span>
                  <span class="h-val" style="color:${r.color}">${v}</span>
                </button>`;
              }).join("")}
            </div>
            <div class="method-note mt-16">${App.icon("info")}<div>Ortalamalar illerin kendi profillerinden hesaplanır. Yüksek tehlike, düşük dirençlilik anlamına gelmez; iki eksen birlikte değerlendirilmelidir.</div></div>
          </div>
          <div class="card mini-map-card">
            <h3>Türkiye dirençlilik haritası</h3>
            <p>İllerin genel dirençlilik puanı. Haritayı büyütmek için üzerine tıklayın.</p>
            <div class="mini-map-live" id="miniMap"></div>
            <div class="mini-map-note">
              <span>Renk: dirençlilik puanı (düşükten güçlüye)</span>
              <a href="#/harita">Tam harita ${App.icon("arrow-right")}</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function featured() {
    const cities = U.FEATURED.map((id) => App.cityById(id)).filter(Boolean);
    const cards = cities.map((c, i) => {
      if (i === 0) {
        return `<article class="card featured-city-card" style="grid-column:span 2;display:grid;grid-template-columns:1.05fr .95fr;overflow:hidden">
          <div style="padding:26px;display:flex;flex-direction:column;justify-content:space-between;gap:18px">
            <div>
              <span class="eyebrow">Öne çıkan analiz</span>
              <h3 style="font-size:1.45rem;margin-top:10px"><a href="#/sehir/${c.id}" style="color:var(--text)">${App.escape(c.name)}</a></h3>
              <p class="small muted mt-8">${App.escape(c.geoNote)}</p>
              <div class="risk-tags" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:13px">${App.HAZARD_KEYS.map((k) => U.tagHazard(k, c.hazards[k])).slice(0, 3).join("")}</div>
            </div>
            <div class="flex items-center gap-16 wrap">
              ${App.scoreRing(c.score, "md")}
              <div style="flex:1;min-width:150px">
                ${RK.map((k) => `<div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-bottom:4px"><span>${App.escape(R[k].name)}</span><strong style="color:var(--text-soft)">${c.resilience[k]}</strong></div><div class="h-bar" style="margin:0 0 5px"><span style="width:${c.resilience[k]}%;background:var(--teal)"></span></div>`).join("")}
              </div>
            </div>
            <a class="btn btn-outline btn-sm" href="#/sehir/${c.id}" style="align-self:flex-start">Detaylı analiz ${App.icon("arrow-right")}</a>
          </div>
          <div style="background:linear-gradient(150deg,var(--navy),#0D2B45);padding:24px;color:#fff;display:flex;flex-direction:column;justify-content:center;gap:14px;position:relative;overflow:hidden">
            <div style="position:absolute;inset:0;background:radial-gradient(260px 200px at 80% 10%,rgba(23,195,178,.22),transparent 70%)"></div>
            <div style="position:relative;font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#93AABB;font-weight:700">Tehlike profili</div>
            ${App.HAZARD_KEYS.map((k) => {
              const v = c.hazards[k]; const r = App.riskLevel(v);
              return `<div style="position:relative">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:#C9DCE7;margin-bottom:4px"><span>${App.escape(H[k].name)}</span><strong style="color:${r.color}">${v}</strong></div>
                <div style="height:5px;background:rgba(255,255,255,.1);border-radius:99px;overflow:hidden"><span style="display:block;height:100%;width:${v}%;background:${r.color};border-radius:99px"></span></div>
              </div>`;
            }).join("")}
            <div style="position:relative;display:flex;justify-content:space-between;margin-top:4px;font-size:10px;color:#8FAABC"><span>Tehlike göstergesi</span><span>0–100</span></div>
          </div>
        </article>`;
      }
      return U.cityCard(c);
    }).join("");
    return `<section class="section band">
      <div class="container">
        ${U.sectionHead("Öne çıkan şehirler", "Farklı risk profilleri, farklı kapasiteler", "Metropollerden sınır illerine; her şehir kendi tehlike ve kapasite dengesiyle okunmalı.", "#/sehirler", "81 ili görüntüle")}
        <div class="grid grid-3">${cards}</div>
      </div>
    </section>`;
  }

  function hazards() {
    return `<section class="section">
      <div class="container">
        ${U.sectionHead("Afet türleri", "Altı tehlike, altı farklı hazırlık gündemi", "Her afetin oluşum biçimi, etkilediği coğrafya ve alınması gereken önlemler farklıdır.", "#/afet-turleri", "Tüm afet türleri")}
        <div class="grid grid-3">${U.hazardTiles(6)}</div>
      </div>
    </section>`;
  }

  function split() {
    return `<section class="section band">
      <div class="container feature-row">
        <div>
          ${U.sectionHead("Hazırlık rehberi", "Afet öncesi atılacak somut adımlar", "Kontrol listeleriyle ilerlemenizi tarayıcınızda saklayın.")}
          <div style="display:flex;flex-direction:column;gap:10px">${U.guideCards(7)}</div>
        </div>
        <div>
          <div class="card overview-card" style="height:100%;display:flex;flex-direction:column;justify-content:center">
            <span class="eyebrow">Karşılaştırma</span>
            <h2 style="font-size:1.5rem;margin-top:9px">Şehirleri yan yana okuyun</h2>
            <p class="small muted mt-8">İki ila dört şehri; genel puan, yedi kapasite kategorisi, tehlike profili ve göstergeler üzerinden karşılaştırın. Radar ve çubuk grafikler farkları görünür kılar.</p>
            <div class="grid grid-2 mt-16">
              <div class="sc-stat"><div class="v">${App.num1(strongest.score)}</div><div class="k">En yüksek puan · ${App.escape(strongest.name)}</div></div>
              <div class="sc-stat"><div class="v" style="color:${App.scoreGrade(weakest.score).color}">${App.num1(weakest.score)}</div><div class="k">En düşük puan · ${App.escape(weakest.name)}</div></div>
            </div>
            <div class="mt-24" style="display:flex;flex-direction:column;gap:8px">
              ${RK.slice(0, 3).map((k) => `<div class="mini-meter"><div class="mm-top"><span>${App.escape(R[k].name)} · ulusal ortalama</span><strong>${U.NAT_AVG_R[k]}</strong></div><div class="bar"><span style="width:${U.NAT_AVG_R[k]}%"></span></div></div>`).join("")}
            </div>
            <a class="btn btn-primary mt-24" href="#/karsilastir" style="align-self:flex-start">Karşılaştırma aracını aç ${App.icon("arrow-right")}</a>
          </div>
        </div>
      </div>
    </section>`;
  }

  function updates() {
    const list = (window.UPDATES || []).slice(0, 4);
    return `<section class="section-sm">
      <div class="container">
        <div class="grid grid-2" style="grid-template-columns:1.1fr .9fr">
          <div class="card card-pad">
            <div class="flex items-center justify-between"><h3 style="font-size:16px">Veri seti güncellemeleri</h3><span class="chip chip-teal">${App.icon("calendar")}v1.0</span></div>
            <div class="update-list mt-16">
              ${list.map((u) => `<div class="update-row">
                <div class="update-date">${App.icon("calendar")}${App.formatDate(u.date)}</div>
                <div><h4>${App.escape(u.title)}</h4><p>${App.escape(u.text)}</p></div>
              </div>`).join("")}
            </div>
          </div>
          <div class="card card-pad" style="display:flex;flex-direction:column;justify-content:center">
            <span class="eyebrow">Şeffaflık</span>
            <h3 style="font-size:17px;margin-top:9px">Puanlar ne anlama geliyor?</h3>
            <p class="small muted mt-8">Platformdaki tüm tehlike ve dirençlilik değerleri, kamuya açık bölgesel afet profilleri ve yerleşim özelliklerinden üretilen <strong style="color:var(--text)">model tabanlı göstergelerdir</strong>. AFAD, TÜİK veya başka bir kurumun resmî skoru değildir.</p>
            <div class="mt-16" style="display:flex;gap:7px;flex-wrap:wrap">
              <span class="chip">${App.icon("database")}Açık yöntem</span>
              <span class="chip">${App.icon("shield")}Resmî skor değil</span>
              <span class="chip">${App.icon("info")}Yıllık revizyon</span>
            </div>
            <a class="btn btn-outline btn-sm mt-24" href="#/veri" style="align-self:flex-start">Veri ve kaynaklar ${App.icon("arrow-right")}</a>
          </div>
        </div>
      </div>
    </section>`;
  }

  App.Pages = App.Pages || {};
  App.Pages.home = {
    title: "Dirençli Şehirler | Afetlere Karşı Şehir Dirençliliği Platformu",
    render() {
      return hero() + stats() + overview() + featured() + hazards() + split() + updates();
    },
    after() {
      if (window.L) {
        try { App.MapView.init("miniMap", { mini: true }); } catch (e) { console.warn(e); }
      }
      document.querySelectorAll("[data-goto-map]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-goto-map");
          location.hash = "#/harita?m=" + encodeURIComponent(k);
        });
      });
    }
  };
})();
