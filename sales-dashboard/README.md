# BusinessKPI & Insights — Sales Analytics Dashboard

A fully functional, multi-page sales analytics dashboard built with vanilla HTML, CSS, and JavaScript. No build tools or frameworks required — open `index.html` in any browser.

## Project Structure

```
sales-dashboard/
├── index.html              ← Main overview dashboard
├── css/
│   └── main.css            ← Full stylesheet (sidebar, cards, charts, responsive)
├── js/
│   ├── data.js             ← All KPI data, segments, funnel, investment, actions
│   ├── charts.js           ← Chart.js rendering utilities (line, bar, donut)
│   └── dashboard.js        ← Main controller: KPIs, funnel, invest, retention, actions
└── pages/
    ├── revenue.html        ← Full revenue analytics with monthly table
    ├── funnel.html         ← Sales funnel with drop-off analysis
    ├── segments.html       ← Segment performance with donut chart
    ├── retention.html      ← Retention health, at-risk accounts, action triggers
    ├── invest.html         ← Investment intelligence with ROI comparison chart
    └── actions.html        ← All action playbooks with step-by-step guides
```

## Pages & Features

### Overview (`index.html`)
- 6 live KPI cards (Revenue, Deals, Win Rate, Deal Size, CAC, MRR Churn)
- Each KPI includes a micro-insight telling you WHAT TO DO
- Revenue vs Target line chart (7d / 30d / 90d toggle)
- Revenue by Segment donut chart
- Sales Funnel summary
- Investment ROI quick view
- Retention health metrics
- Top 4 action triggers

### Revenue (`pages/revenue.html`)
- YTD revenue, run rate, monthly growth stats
- Monthly bar chart: Revenue vs Target
- Monthly line chart: Deals & New Customers
- Full monthly breakdown table with vs-target comparison

### Sales Funnel (`pages/funnel.html`)
- Visual funnel with stage-by-stage drop-off rates
- Drop-off analysis with specific tactical recommendations
- Biggest bottleneck: Lead → Qualified (67% drop — ICP tightening needed)

### Segments (`pages/segments.html`)
- Revenue cards per segment with trend signals
- Donut + comparison table
- SMB (+18%) vs Mid-market (-3%) highlighted

### Retention (`pages/retention.html`)
- Alert banner for 23 at-risk accounts ($148K ARR)
- Top at-risk accounts table with health scores
- 4 automated retention triggers (check-in, exec escalation, onboarding refresh, expansion)

### Invest Intel (`pages/invest.html`)
- Horizontal ROI bar chart for all 6 channels
- Scale/Invest/Maintain/Reduce/Pause decision with rationale per channel
- Referral (4.1x) → Scale; Trade shows (0.9x) → Pause

### Actions (`pages/actions.html`)
- All 6 prioritized actions with step-by-step playbooks
- Filter by High / Opportunity urgency
- Each action has a 5-step checklist

## Technology

- **HTML5** — semantic, accessible
- **CSS3** — CSS variables, grid, flexbox, responsive at 768px and 480px
- **Vanilla JavaScript** — no framework dependencies
- **Chart.js 4.4.1** — line, bar, donut charts via CDN
- **Tabler Icons** — icon webfont via CDN

## How to Use

1. Download and unzip the project
2. Open `index.html` in any modern browser
3. No server needed — works as static files
4. To connect real data: replace the values in `js/data.js` with your API calls

## Customizing Data

All data lives in `js/data.js`. Key objects to update:
- `PERIODS['7d' | '30d' | '90d']` — KPI values and chart data
- `SEGMENTS` — Segment breakdown
- `FUNNEL` — Stage volumes
- `INVEST` — Channel ROI figures
- `RETENTION` — Health metrics
- `AT_RISK_ACCOUNTS` — Account-level detail
- `ACTIONS` — Playbook content
- `MONTHLY_REVENUE` — Full-year monthly breakdown
