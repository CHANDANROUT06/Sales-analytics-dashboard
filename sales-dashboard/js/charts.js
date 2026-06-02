// charts.js — Chart rendering utilities

let revenueChartInst = null;
let segmentDonutInst = null;

function getChartColors() {
  return { gridColor: 'rgba(0,0,0,0.05)', textColor: '#888780' };
}

function renderRevenueChart(period) {
  const el = document.getElementById('revenueChart');
  if (!el) return;
  const d = PERIODS[period];
  const c = getChartColors();
  if (revenueChartInst) revenueChartInst.destroy();
  revenueChartInst = new Chart(el, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        { label: 'Revenue', data: d.revenue, borderColor: '#185FA5', backgroundColor: 'rgba(24,95,165,0.07)', borderWidth: 2, pointRadius: d.revenue.length <= 12 ? 4 : 2, pointBackgroundColor: '#185FA5', tension: 0.35, fill: true },
        { label: 'Target',  data: d.target,  borderColor: '#EF9F27', backgroundColor: 'transparent', borderWidth: 1.5, borderDash: [5,3], pointRadius: 0, tension: 0.35 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { mode: 'index', intersect: false, callbacks: { label: ctx => ' ' + ctx.dataset.label + ': $' + ctx.parsed.y + 'K' } }
      },
      scales: {
        x: { ticks: { color: c.textColor, font: { size: 11 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 9 }, grid: { color: c.gridColor, drawTicks: false } },
        y: { ticks: { color: c.textColor, font: { size: 11 }, callback: v => '$' + v + 'K' }, grid: { color: c.gridColor } }
      }
    }
  });
  const leg = document.getElementById('revLegend');
  if (leg) {
    leg.innerHTML = '<span><span style="width:10px;height:3px;border-radius:2px;background:#185FA5;display:inline-block"></span> Revenue</span>' +
                    '<span><span style="width:10px;height:2px;border-top:2px dashed #EF9F27;display:inline-block"></span> Target</span>';
  }
}

function renderSegmentDonut() {
  const el = document.getElementById('segmentDonut');
  if (!el) return;
  if (segmentDonutInst) segmentDonutInst.destroy();
  segmentDonutInst = new Chart(el, {
    type: 'doughnut',
    data: {
      labels: SEGMENTS.map(s => s.label),
      datasets: [{ data: SEGMENTS.map(s => s.pct), backgroundColor: ['#185FA5','#0F6E56','#534AB7','#993C1D'], borderWidth: 2, borderColor: '#fff' }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '62%',
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ' ' + ctx.label + ': ' + ctx.parsed + '%' } } }
    }
  });
}

function renderMonthlyBarChart(canvasId) {
  const el = document.getElementById(canvasId);
  if (!el) return;
  const c = getChartColors();
  return new Chart(el, {
    type: 'bar',
    data: {
      labels: MONTHLY_REVENUE.map(m => m.month),
      datasets: [
        { label: 'Revenue ($K)', data: MONTHLY_REVENUE.map(m => m.revenue), backgroundColor: '#185FA5', borderRadius: 4, barPercentage: 0.6 },
        { label: 'Target ($K)', data: MONTHLY_REVENUE.map(m => m.target), type: 'line', borderColor: '#EF9F27', backgroundColor: 'transparent', borderWidth: 2, borderDash: [5,3], pointRadius: 3, tension: 0.3 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
      scales: {
        x: { ticks: { color: c.textColor, font: { size: 11 } }, grid: { color: c.gridColor } },
        y: { ticks: { color: c.textColor, font: { size: 11 }, callback: v => '$' + v + 'K' }, grid: { color: c.gridColor } }
      }
    }
  });
}

function renderDealsLineChart(canvasId) {
  const el = document.getElementById(canvasId);
  if (!el) return;
  const c = getChartColors();
  return new Chart(el, {
    type: 'line',
    data: {
      labels: MONTHLY_REVENUE.map(m => m.month),
      datasets: [
        { label: 'Total deals', data: MONTHLY_REVENUE.map(m => m.deals), borderColor: '#534AB7', backgroundColor: 'rgba(83,74,183,0.08)', borderWidth: 2, pointRadius: 4, tension: 0.35, fill: true },
        { label: 'New customers', data: MONTHLY_REVENUE.map(m => m.newCustomers), borderColor: '#0F6E56', backgroundColor: 'transparent', borderWidth: 2, pointRadius: 3, borderDash: [4,2], tension: 0.35 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
      scales: {
        x: { ticks: { color: c.textColor, font: { size: 11 } }, grid: { color: c.gridColor } },
        y: { ticks: { color: c.textColor, font: { size: 11 } }, grid: { color: c.gridColor } }
      }
    }
  });
}
