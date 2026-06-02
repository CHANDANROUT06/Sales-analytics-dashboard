// =============================================
// dashboard.js — Main dashboard controller
// =============================================

let activePeriod = '7d';

function setPeriod(p, btn) {
  activePeriod = p;
  document.querySelectorAll('.period-tabs button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderKPIs();
  renderRevenueChart(activePeriod);
}

function renderKPIs() {
  const grid = document.getElementById('kpiGrid');
  if (!grid) return;
  const d = PERIODS[activePeriod];
  grid.innerHTML = d.kpis.map(k => `
    <div class="kpi-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-delta ${k.up ? 'delta-up' : 'delta-down'}">
        <i class="ti ${k.up ? 'ti-arrow-up-right' : 'ti-arrow-down-right'}"></i>${k.delta}
      </div>
      <div class="kpi-action">${k.action}</div>
    </div>
  `).join('');
}

function renderFunnel() {
  const el = document.getElementById('funnelViz');
  if (!el) return;
  el.innerHTML = FUNNEL.map(f => `
    <div class="funnel-step">
      <div class="funnel-label">${f.label}</div>
      <div class="funnel-bar-bg">
        <div class="funnel-bar-fill" style="width:${f.pct}%;background:${f.color}"></div>
      </div>
      <div class="funnel-count">${f.val.toLocaleString()}</div>
      <div class="funnel-pct">${f.pct}%</div>
    </div>
  `).join('');
}

function renderInvest() {
  const el = document.getElementById('investViz');
  if (!el) return;
  const colors = { opportunity: { text: '#3B6D11', bg: '#EAF3DE', border: '#C0DD97' }, warning: { text: '#854F0B', bg: '#FAEEDA', border: '#FAC775' }, danger: { text: '#993C1D', bg: '#FAECE7', border: '#F5C4B3' } };
  el.innerHTML = INVEST.map(r => {
    const c = colors[r.type];
    return `
      <div class="invest-row">
        <div class="invest-ch">${r.ch}</div>
        <div class="invest-roi" style="color:${r.color}">${r.roi}</div>
        <button class="invest-rec-btn" style="color:${c.text};border-color:${c.border};background:${c.bg}" title="${r.detail}">${r.rec}</button>
      </div>`;
  }).join('');
}

function renderRetention() {
  const el = document.getElementById('retentionViz');
  if (!el) return;
  el.innerHTML = RETENTION.slice(0, 6).map(r => `
    <div class="churn-row">
      <div class="churn-label">${r.label}</div>
      <div class="churn-val" style="color:${r.good ? '#3B6D11' : '#993C1D'}">${r.val}</div>
    </div>
  `).join('');
}

function renderTopActions() {
  const el = document.getElementById('topActionList');
  if (!el) return;
  el.innerHTML = ACTIONS.slice(0, 4).map(a => `
    <li class="action-item">
      <i class="ti ${a.icon} action-icon" style="color:${a.iconColor}"></i>
      <div class="action-body">
        <div class="action-header">
          <span class="action-title">${a.title}</span>
          <span class="badge badge-${a.urgency}">${a.urgencyLabel}</span>
        </div>
        <div class="action-desc">${a.desc}</div>
      </div>
    </li>
  `).join('');
}

function setLastUpdated() {
  const el = document.getElementById('lastUpdated');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  setLastUpdated();
  renderKPIs();
  renderFunnel();
  renderInvest();
  renderRetention();
  renderTopActions();
  setTimeout(() => {
    renderRevenueChart(activePeriod);
    renderSegmentDonut();
  }, 50);
});
