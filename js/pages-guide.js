/* ============================================================
   Hazırlık rehberi
   ============================================================ */
(function () {
  const App = window.App;
  const U = App.UI;
  const GUIDE = window.GUIDE || [];

  function state() { return App.store.get(App.guideKey, {}); }

  App.Pages = App.Pages || {};
  App.Pages.guide = {
    title: "Hazırlık Rehberi | Dirençli Şehirler",
    render() {
      const st = state();
      const total = GUIDE.reduce((a, g) => a + g.items.length, 0);
      const done = GUIDE.reduce((a, g) => a + g.items.filter((_, i) => st[g.id + "." + i]).length, 0);
      const pct = total ? Math.round((done / total) * 100) : 0;
      const C = 2 * Math.PI * 32;

      return `<div class="guide-hero"><div class="container">
        ${U.breadcrumb([{ label: "Ana Sayfa", href: "#/" }, { label: "Hazırlık Rehberi" }])}
        <div class="guide-progress-card">
          <div class="gpc-text">
            <span class="eyebrow" style="color:#8FE7DC">7 bölüm · ${total} kontrol maddesi</span>
            <h1 class="gpc-title" style="margin-top:7px">Afetlere hazırlanmak için uygulanabilir bir yol haritası</h1>
            <p>Kontrol listelerindeki maddeleri işaretleyerek ilerlemenizi takip edin. İlerleme yalnızca bu tarayıcıda saklanır; hiçbir sunucuya gönderilmez.</p>
            <div class="mt-16" style="display:flex;gap:8px;flex-wrap:wrap">
              <span class="chip" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.14);color:#CDE6EA">${App.icon("check")}${done} / ${total} tamamlandı</span>
              <button class="btn btn-sm" id="guideReset" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#fff">${App.icon("rotate")}İlerlemeyi sıfırla</button>
              <button class="btn btn-sm" id="guidePrint" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#fff">${App.icon("printer")}Yazdır</button>
            </div>
          </div>
          <div class="gpc-ring" role="img" aria-label="Rehber ilerlemesi yüzde ${pct}">
            <svg viewBox="0 0 76 76" width="76" height="76"><circle class="bg" cx="38" cy="38" r="32"></circle><circle class="val" cx="38" cy="38" r="32" style="stroke-dasharray:${(pct / 100) * C} ${C}"></circle></svg>
            <div class="pct"><span id="guidePct">${pct}%</span></div>
          </div>
        </div>
      </div></div>

      <div class="container">
        <div class="guide-layout">
          <nav class="card guide-nav no-print" id="guideNav" aria-label="Rehber bölümleri">
            ${GUIDE.map((g, i) => `<a href="#/hazirlik" data-guide-nav="${g.id}">${App.icon(g.icon)}<span>${App.escape(g.name)}</span></a>${i === 0 ? '<div class="g-divider"></div>' : ""}`).join("")}
            <div class="g-divider"></div>
            <a href="#/afet-turleri">${App.icon("hazard")}<span>Afet türleri</span></a>
            <a href="#/veri">${App.icon("database")}<span>Veri ve kaynaklar</span></a>
          </nav>

          <div class="guide-content">
            ${GUIDE.map((g) => {
              const gDone = g.items.filter((_, i) => st[g.id + "." + i]).length;
              const gp = Math.round((gDone / g.items.length) * 100);
              return `<section class="card guide-section" id="guide-${g.id}" aria-labelledby="guide-h-${g.id}">
                <div class="guide-section-head">
                  <span class="gs-ico">${App.icon(g.icon)}</span>
                  <div style="flex:1">
                    <h2 id="guide-h-${g.id}">${App.escape(g.name)}</h2>
                    <div class="gs-sum">${App.escape(g.summary)}</div>
                  </div>
                  <span class="chip" data-sec-count="${g.id}">${gDone}/${g.items.length}</span>
                </div>
                <p class="gs-intro">${App.escape(g.intro)}</p>
                <div class="gs-progress">
                  <span class="meter"><span data-sec-bar="${g.id}" style="width:${gp}%"></span></span>
                  <span class="gs-count" data-sec-pct="${g.id}">${gp}%</span>
                </div>
                <div class="checklist">
                  ${g.items.map((it, i) => `<label class="check-item">
                    <input type="checkbox" data-guide="${g.id}" data-index="${i}" ${st[g.id + "." + i] ? "checked" : ""} />
                    <span class="check-box">${App.icon("check")}</span>
                    <span class="ci-text">${App.escape(it)}</span>
                  </label>`).join("")}
                </div>
                <div class="gs-actions no-print">
                  <span class="hint">${App.icon("info")} Maddeleri işaretledikçe ilerleme kaydedilir.</span>
                  <span style="display:flex;gap:6px">
                    <button class="btn btn-ghost btn-sm" data-sec-all="${g.id}">Tümünü işaretle</button>
                    <button class="btn btn-ghost btn-sm" data-sec-reset="${g.id}">Sıfırla</button>
                  </span>
                </div>
              </section>`;
            }).join("")}

            <div class="card card-pad" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
              <span class="stat-icon">${App.icon("phone")}</span>
              <div style="flex:1;min-width:220px">
                <h3 style="font-size:14.5px">Gerçek bir acil durumda önce 112</h3>
                <p class="small muted mt-8">Acil çağrı, AFAD (122), orman yangını (177) ve meteoroloji (151) hatlarını yalnızca gerçek ihtiyaçta kullanın. Resmî uyarıları AFAD ve Meteoroloji Genel Müdürlüğü kanallarından takip edin.</p>
              </div>
              <a class="btn btn-outline btn-sm" href="#/hakkinda">Acil numaralar ${App.icon("arrow-right")}</a>
            </div>

            ${U.methodNote("Hazırlık rehberi genel bilgilendirme amaçlıdır. Bina güvenliği, tahliye planı ve yerel riskler için yetkili kurumlara ve uzmanlara başvurun.")}
          </div>
        </div>
      </div>`;
    },
    after() {
      const boxes = Array.from(document.querySelectorAll('input[data-guide]'));
      const state = () => App.store.get(App.guideKey, {});

      function persist() {
        const st = {};
        boxes.forEach((b) => { if (b.checked) st[b.getAttribute("data-guide") + "." + b.getAttribute("data-index")] = true; });
        App.store.set(App.guideKey, st);
        return st;
      }

      function refresh() {
        const st = persist();
        const total = boxes.length;
        const done = boxes.filter((b) => b.checked).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        const pctEl = document.getElementById("guidePct");
        if (pctEl) pctEl.textContent = pct + "%";
        const ring = document.querySelector(".gpc-ring .val");
        if (ring) { const c = 2 * Math.PI * 32; ring.style.strokeDasharray = (pct / 100) * c + " " + c; }
        const card = document.querySelector(".guide-progress-card");
        card?.setAttribute("aria-label", "Rehber ilerlemesi yüzde " + pct);

        (window.GUIDE || []).forEach((g) => {
          const items = boxes.filter((b) => b.getAttribute("data-guide") === g.id);
          const d = items.filter((b) => b.checked).length;
          const p = items.length ? Math.round((d / items.length) * 100) : 0;
          const cnt = document.querySelector(`[data-sec-count="${g.id}"]`);
          if (cnt) cnt.textContent = d + "/" + items.length;
          const bar = document.querySelector(`[data-sec-bar="${g.id}"]`);
          if (bar) bar.style.width = p + "%";
          const pp = document.querySelector(`[data-sec-pct="${g.id}"]`);
          if (pp) pp.textContent = p + "%";
        });
        return { st, done, total };
      }

      boxes.forEach((b) => b.addEventListener("change", refresh));

      document.querySelectorAll("[data-sec-all]").forEach((btn) => btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sec-all");
        boxes.filter((b) => b.getAttribute("data-guide") === id).forEach((b) => { b.checked = true; });
        refresh();
      }));
      document.querySelectorAll("[data-sec-reset]").forEach((btn) => btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sec-reset");
        boxes.filter((b) => b.getAttribute("data-guide") === id).forEach((b) => { b.checked = false; });
        refresh();
      }));
      document.getElementById("guideReset")?.addEventListener("click", () => {
        if (!confirm("Tüm kontrol listesi ilerlemesi silinsin mi?")) return;
        boxes.forEach((b) => { b.checked = false; });
        App.store.del(App.guideKey);
        refresh();
        App.toast("İlerleme sıfırlandı", "rotate");
      });
      document.getElementById("guidePrint")?.addEventListener("click", () => window.print());

      const navLinks = Array.from(document.querySelectorAll("[data-guide-nav]"));
      navLinks.forEach((a) => a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById("guide-" + a.getAttribute("data-guide-nav"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }));

      if ("IntersectionObserver" in window) {
        const sections = Array.from(document.querySelectorAll(".guide-section"));
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("data-guide-nav") === en.target.id.replace("guide-", "")));
            }
          });
        }, { rootMargin: "-96px 0px -70% 0px" });
        sections.forEach((s) => obs.observe(s));
      }

      refresh();
    }
  };
})();
