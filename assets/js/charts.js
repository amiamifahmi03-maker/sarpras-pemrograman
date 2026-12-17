/**
 * SARPRAS Asset Management - Dashboard Charts Configuration
 * High-performance, theme-adaptive charts powered by Chart.js
 */

let lineChartInstance = null;
let donutChartInstance = null;

function getChartColors(theme) {
  const isDark = theme === "dark";
  return {
    textColor: isDark ? "#94A3B8" : "#64748B",
    titleColor: isDark ? "#F8FAFC" : "#0F172A",
    gridColor: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(226, 232, 240, 0.8)",
    tooltipBg: isDark ? "#1E293B" : "#FFFFFF",
    tooltipTitle: isDark ? "#F8FAFC" : "#0F172A",
    tooltipBody: isDark ? "#94A3B8" : "#475569",
    tooltipBorder: isDark ? "rgba(255, 255, 255, 0.1)" : "#E2E8F0"
  };
}

function initDashboardCharts() {
  const lineCtx = document.getElementById("assetTrendChart");
  const donutCtx = document.getElementById("assetDonutChart");
  if (!lineCtx || !donutCtx) return;

  const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
  const colors = getChartColors(currentTheme);

  // 1. Line Chart: Statistik Kondisi Aset
  const lineGradient = lineCtx.getContext("2d").createLinearGradient(0, 0, 0, 260);
  lineGradient.addColorStop(0, "rgba(59, 130, 246, 0.35)");
  lineGradient.addColorStop(1, "rgba(59, 130, 246, 0.01)");

  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const assetCounts = [210, 228, 222, 235, 230, 244, 240, 248, 242, 255, 250, 265];

  lineChartInstance = new Chart(lineCtx, {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Jumlah Aset Aktif",
          data: assetCounts,
          borderColor: "#3B82F6",
          borderWidth: 3,
          pointBackgroundColor: "#3B82F6",
          pointBorderColor: "#FFFFFF",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7,
          fill: true,
          backgroundColor: lineGradient,
          tension: 0.38
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.tooltipTitle,
          bodyColor: colors.tooltipBody,
          borderColor: colors.tooltipBorder,
          borderWidth: 1,
          padding: 12,
          boxPadding: 6,
          usePointStyle: true,
          callbacks: {
            label: (context) => ` ${context.parsed.y} Unit Tercatat`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false, drawBorder: false },
          ticks: { color: colors.textColor, font: { family: "Plus Jakarta Sans", size: 11 } }
        },
        y: {
          grid: { color: colors.gridColor, drawBorder: false },
          ticks: { color: colors.textColor, font: { family: "Plus Jakarta Sans", size: 11 }, stepSize: 20 },
          min: 190
        }
      }
    }
  });

  // Calculate live counts from store
  const allSarana = typeof getAllSarana === "function" ? getAllSarana() : [];
  let baikCount = 0;
  let rusakRinganCount = 0;
  let rusakBeratCount = 0;

  if (allSarana.length > 0) {
    allSarana.forEach(item => {
      const k = (item.kondisi || "").toLowerCase();
      const qty = parseInt(item.jumlah) || 1;
      if (k.includes("rusak berat")) rusakBeratCount += qty;
      else if (k.includes("rusak")) rusakRinganCount += qty;
      else baikCount += qty;
    });
  } else {
    baikCount = 520;
    rusakRinganCount = 42;
    rusakBeratCount = 18;
  }

  const totalAsset = baikCount + rusakRinganCount + rusakBeratCount;

  // Custom center text plugin for Donut Chart
  const centerTextPlugin = {
    id: "centerTextPlugin",
    afterDraw(chart) {
      const { ctx, chartArea: { width, height, top, left } } = chart;
      ctx.save();
      const currentTh = document.documentElement.getAttribute("data-theme") || "light";
      const isDark = currentTh === "dark";

      const centerX = left + width / 2;
      const centerY = top + height / 2;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Count Number
      ctx.font = "800 28px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isDark ? "#F8FAFC" : "#0F172A";
      ctx.fillText(totalAsset, centerX, centerY - 8);

      // Subtitle
      ctx.font = "500 12px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = isDark ? "#94A3B8" : "#64748B";
      ctx.fillText("Total Aset", centerX, centerY + 18);

      ctx.restore();
    }
  };

  donutChartInstance = new Chart(donutCtx, {
    type: "doughnut",
    data: {
      labels: ["Baik", "Rusak Ringan", "Rusak Berat"],
      datasets: [
        {
          data: [baikCount, rusakRinganCount, rusakBeratCount],
          backgroundColor: ["#3B82F6", "#8B5CF6", "#EF4444"],
          borderWidth: 2,
          borderColor: currentTheme === "dark" ? "#121C31" : "#FFFFFF",
          hoverOffset: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "76%",
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.tooltipTitle,
          bodyColor: colors.tooltipBody,
          borderColor: colors.tooltipBorder,
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.raw} unit (${Math.round((ctx.raw / totalAsset) * 100)}%)`
          }
        }
      }
    },
    plugins: [centerTextPlugin]
  });

  // Listen for theme change event to update chart appearance
  window.addEventListener("sarpras-theme-changed", (e) => {
    const updatedColors = getChartColors(e.detail.theme);
    if (lineChartInstance) {
      lineChartInstance.options.scales.x.ticks.color = updatedColors.textColor;
      lineChartInstance.options.scales.y.ticks.color = updatedColors.textColor;
      lineChartInstance.options.scales.y.grid.color = updatedColors.gridColor;
      lineChartInstance.options.plugins.tooltip.backgroundColor = updatedColors.tooltipBg;
      lineChartInstance.options.plugins.tooltip.titleColor = updatedColors.tooltipTitle;
      lineChartInstance.options.plugins.tooltip.bodyColor = updatedColors.tooltipBody;
      lineChartInstance.options.plugins.tooltip.borderColor = updatedColors.tooltipBorder;
      lineChartInstance.update();
    }
    if (donutChartInstance) {
      donutChartInstance.data.datasets[0].borderColor = e.detail.theme === "dark" ? "#121C31" : "#FFFFFF";
      donutChartInstance.options.plugins.tooltip.backgroundColor = updatedColors.tooltipBg;
      donutChartInstance.options.plugins.tooltip.titleColor = updatedColors.tooltipTitle;
      donutChartInstance.options.plugins.tooltip.bodyColor = updatedColors.tooltipBody;
      donutChartInstance.options.plugins.tooltip.borderColor = updatedColors.tooltipBorder;
      donutChartInstance.update();
    }
  });

  // Filter dropdown interactivity
  const periodSelect = document.getElementById("chartPeriodSelect");
  if (periodSelect) {
    periodSelect.addEventListener("change", (e) => {
      const val = e.target.value;
      if (val === "6") {
        lineChartInstance.data.labels = months.slice(6);
        lineChartInstance.data.datasets[0].data = assetCounts.slice(6);
      } else if (val === "3") {
        lineChartInstance.data.labels = months.slice(9);
        lineChartInstance.data.datasets[0].data = assetCounts.slice(9);
      } else {
        lineChartInstance.data.labels = months;
        lineChartInstance.data.datasets[0].data = assetCounts;
      }
      lineChartInstance.update();
    });
  }
}
