/* ============================================================
   Grafik altyapısı (Chart.js)
   ============================================================ */
(function () {
  const App = window.App;
  if (!window.Chart) return;

  App.cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  App.chartTheme = () => ({
    text: App.cssVar("--text"),
    muted: App.cssVar("--muted"),
    faint: App.cssVar("--muted-2"),
    grid: App.cssVar("--border"),
    surface: App.cssVar("--surface"),
    surface2: App.cssVar("--surface-2"),
    teal: App.cssVar("--teal"),
    tealBright: App.cssVar("--teal-bright"),
    amber: App.cssVar("--amber"),
    orange: App.cssVar("--orange"),
    red: App.cssVar("--red"),
    blue: App.cssVar("--blue"),
    navy: "#12314D"
  });

  App.hazardColor = (key) => (App.HM[key] ? App.HM[key].color : App.cssVar("--teal"));

  App.destroyCharts = () => {
    App.charts.forEach((c) => { try { c.destroy(); } catch {} });
    App.charts = [];
  };

  App.chartFont = "'Inter', -apple-system, 'Segoe UI', sans-serif";
  Chart.defaults.font.family = App.chartFont;
  Chart.defaults.font.size = 11;
  Chart.defaults.color = App.cssVar("--muted");
  Chart.defaults.borderColor = App.cssVar("--border");

  App.chart = (canvasId, config) => {
    const canvas = typeof canvasId === "string" ? document.getElementById(canvasId) : canvasId;
    if (!canvas) return null;
    const t = App.chartTheme();
    const tooltip = {
      backgroundColor: t.surface,
      titleColor: t.text,
      bodyColor: t.muted,
      borderColor: t.grid,
      borderWidth: 1,
      padding: 10,
      cornerRadius: 8,
      boxPadding: 4,
      titleFont: { size: 11.5, weight: "600", family: App.chartFont },
      bodyFont: { size: 11, family: App.chartFont },
      displayColors: true,
      boxWidth: 8,
      boxHeight: 8,
      usePointStyle: true
    };
    const merged = Object.assign({}, config);
    merged.options = Object.assign({
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 550 },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          display: true,
          position: "bottom",
          labels: {
            color: t.muted, usePointStyle: true, pointStyle: "circle",
            boxWidth: 7, boxHeight: 7, padding: 14, font: { size: 10.5 }
          }
        },
        tooltip
      }
    }, config.options || {});
    merged.options.plugins = Object.assign({ tooltip, legend: merged.options.plugins.legend || { display: false } }, merged.options.plugins);
    if (merged.options.plugins.legend) {
      merged.options.plugins.legend.labels = Object.assign(
        { color: t.muted, usePointStyle: true, pointStyle: "circle", boxWidth: 7, boxHeight: 7, padding: 14, font: { size: 10.5 } },
        merged.options.plugins.legend.labels || {}
      );
    }
    merged.options.plugins.tooltip = Object.assign({}, tooltip, merged.options.plugins.tooltip || {});
    if (merged.options.scales) {
      Object.keys(merged.options.scales).forEach((k) => {
        const sc = merged.options.scales[k];
        if (!sc) return;
        if (sc.grid !== false) {
          sc.grid = Object.assign({
            color: t.grid, drawBorder: false, tickLength: 0, lineWidth: 1
          }, sc.grid || {});
          if (sc.grid.color === "transparent") sc.grid.color = "transparent";
        }
        if (sc.ticks !== false) {
          sc.ticks = Object.assign({ color: t.faint, font: { size: 9.8 }, maxRotation: 0, padding: 6 }, sc.ticks || {});
        }
        if (sc.angleLines) sc.angleLines = Object.assign({ color: t.grid }, sc.angleLines);
        if (sc.pointLabels) sc.pointLabels = Object.assign({
          color: t.muted, font: { size: 9.6, family: App.chartFont }, padding: 4
        }, sc.pointLabels);
        if (sc.border) sc.border.color = sc.border.color || t.grid;
      });
    }
    const chart = new Chart(canvas.getContext("2d"), merged);
    App.charts.push(chart);
    if (canvas.id) App.chartsById[canvas.id] = chart;
    return chart;
  };

  App.axisMax100 = () => ({ min: 0, max: 100, ticks: { stepSize: 25 } });
  App.barValueLabel = (suffix) => ({
    id: "valueLabel",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      ctx.save();
      ctx.font = "600 9.5px 'Inter', sans-serif";
      ctx.fillStyle = App.chartTheme().muted;
      chart.data.datasets.forEach((ds, di) => {
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden) return;
        meta.data.forEach((el, i) => {
          const v = Array.isArray(ds.data[i]) ? ds.data[i][0] : ds.data[i];
          if (v == null) return;
          ctx.fillText(Math.round(v) + (suffix || ""), el.x + 5, el.y + 3.2);
        });
      });
      ctx.restore();
    }
  });
})();
