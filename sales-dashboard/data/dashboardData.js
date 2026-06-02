/* ============================================================
   BusinessKPI — Sales Analytics Dashboard
   data/dashboardData.js  —  All mock data & configuration
   ============================================================ */

const DASHBOARD_DATA = {

  /* ── Period-aware KPIs & Revenue data ─────────────────── */
  periods: {
    '7d': {
      kpis: [
        { label: 'Revenue',       value: '$84.2K',  delta: '+11%',   up: true,  action: 'SMB up 18% — allocate more outbound capacity this week' },
        { label: 'New deals',     value: '34',      delta: '+6',     up: true,  action: 'Highest weekly count since Q1 — pipeline is healthy' },
        { label: 'Win rate',      value: '38%',     delta: '−2pp',   up: false, action: 'Proposal stage losing deals — review objection scripts' },
        { label: 'Avg deal size', value: '$2.47K',  delta: '+$320',  up: true,  action: 'Upsell bundling is working — scale to more reps now' },
        { label: 'CAC',           value: '$310',    delta: '+$22',   up: false, action: 'Paid search CAC rising — review bid strategy today' },
        { label: 'MRR churn',     value: '2.1%',    delta: '−0.3pp', up: true,  action: 'Improving — maintain CS engagement cadence, do not cut' }
      ],
      revenue: [41, 38, 45, 50, 43, 58, 84],
      target:  [45, 45, 50, 52, 55, 58, 62],
      labels:  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    '30d': {
      kpis: [
        { label: 'Revenue',       value: '$312K',   delta: '+8%',    up: true,  action: 'On track vs $340K target — push enterprise pipeline hard' },
        { label: 'New deals',     value: '121',     delta: '+19',    up: true,  action: 'Demo-to-close rate up 6pp — maintain SDR pace' },
        { label: 'Win rate',      value: '36%',     delta: '−4pp',   up: false, action: 'Mid-market losing to Competitor X — address pricing gap' },
        { label: 'Avg deal size', value: '$2.58K',  delta: '+$410',  up: true,  action: 'Bundle pricing effective — train all 12 AEs on it' },
        { label: 'CAC',           value: '$298',    delta: '−$14',   up: true,  action: 'Organic improving — invest more in SEO content now' },
        { label: 'MRR churn',     value: '2.4%',    delta: '+0.2pp', up: false, action: 'Enterprise idle accounts rising — trigger CS alert' }
      ],
      revenue: [62,70,65,80,75,88,92,78,95,102,88,96,99,104,108,96,112,118,110,120,115,125,118,130,128,135,130,142,138,149],
      target:  [70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120,122,124,126,128],
      labels:  Array.from({ length: 30 }, (_, i) => `D${i + 1}`)
    },
    '90d': {
      kpis: [
        { label: 'Revenue',       value: '$1.02M',  delta: '+22%',   up: true,  action: 'Best quarter ever — double down on top 3 channels' },
        { label: 'New deals',     value: '398',     delta: '+71',    up: true,  action: 'Q3 record — hire 2 more AEs immediately for Q4' },
        { label: 'Win rate',      value: '40%',     delta: '+3pp',   up: true,  action: 'Process improvements working — document & share playbook' },
        { label: 'Avg deal size', value: '$2.56K',  delta: '+$490',  up: true,  action: 'Expand enterprise tier pricing experiment this quarter' },
        { label: 'CAC',           value: '$285',    delta: '−$48',   up: true,  action: 'Referral program ROI 4.1x — scale budget immediately' },
        { label: 'MRR churn',     value: '2.2%',    delta: '−0.8pp', up: true,  action: 'Onboarding overhaul paying off — keep current CS team' }
      ],
      revenue: [210, 195, 230, 260, 240, 280, 310, 290, 325, 355, 340, 370],
      target:  [220, 230, 240, 250, 260, 270, 280, 290, 300, 310, 320, 330],
      labels:  ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    }
  },

  /* ── Sales funnel ──────────────────────────────────────── */
  funnel: [
    { label: 'Leads',       val: 1840, pct: 100, color: '#B5D4F4', conv: '100%' },
    { label: 'Qualified',   val: 612,  pct: 33,  color: '#378ADD', conv: '33%'  },
    { label: 'Demo booked', val: 294,  pct: 16,  color: '#185FA5', conv: '48%'  },
    { label: 'Proposal',    val: 148,  pct: 8,   color: '#0C447C', conv: '50%'  },
    { label: 'Closed won',  val: 56,   pct: 3,   color: '#042C53', conv: '38%'  }
  ],

  /* ── Segment performance ───────────────────────────────── */
  segments: [
    { label: 'Enterprise', pct: 42, color: '#185FA5', delta: '+9%',  up: true  },
    { label: 'Mid-market', pct: 31, color: '#0F6E56', delta: '−3%',  up: false },
    { label: 'SMB',        pct: 18, color: '#534AB7', delta: '+18%', up: true  },
    { label: 'Startup',    pct: 9,  color: '#993C1D', delta: '+5%',  up: true  }
  ],

  /* ── Monthly stacked bar data (last 6 months) ──────────── */
  monthlySegments: {
    labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    enterprise: [180, 195, 210, 200, 225, 240],
    midmarket:  [120, 115, 130, 125, 118, 140],
    smb:        [60,  72,  78,  85,  92,  105],
    startup:    [30,  35,  38,  42,  45,   50]
  },

  /* ── Channel & Region donut ────────────────────────────── */
  channelDonut: {
    labels: ['Referral', 'SEO / Organic', 'Outbound', 'Paid Search', 'Events'],
    data:   [28, 22, 20, 18, 12],
    colors: ['#185FA5', '#0F6E56', '#534AB7', '#854F0B', '#993C1D']
  },
  regionDonut: {
    labels: ['North India', 'South India', 'West India', 'East India', 'International'],
    data:   [35, 24, 20, 12, 9],
    colors: ['#185FA5', '#0F6E56', '#534AB7', '#993C1D', '#888780']
  },

  /* ── Investment recommendations ────────────────────────── */
  invest: [
    {
      ch: 'Referral program', roi: '4.1x', rec: '↑ Scale', roiColor: '#3B6D11', btnColor: '#3B6D11',
      prompt: 'Build a referral program scaling plan. Current spend $8K/mo, target CAC under $200.'
    },
    {
      ch: 'SEO / Content',    roi: '3.4x', rec: '↑ Invest', roiColor: '#185FA5', btnColor: '#185FA5',
      prompt: 'Give me a 90-day SEO investment plan to double organic pipeline from current levels.'
    },
    {
      ch: 'Outbound SDR',     roi: '2.2x', rec: 'Maintain', roiColor: '#854F0B', btnColor: '#854F0B',
      prompt: 'Analyze our outbound SDR efficiency and give 3 optimizations to improve ROI above 3x.'
    },
    {
      ch: 'Paid search',      roi: '1.4x', rec: '↓ Reduce', roiColor: '#993C1D', btnColor: '#993C1D',
      prompt: 'Which paid search campaigns should we cut to reduce CAC? Budget is $12K/mo currently.'
    },
    {
      ch: 'Trade shows',      roi: '0.9x', rec: '✕ Pause',  roiColor: '#E24B4A', btnColor: '#E24B4A',
      prompt: 'Should we replace trade show budget with digital events? Analyze ROI and propose alternative.'
    }
  ],

  /* ── Retention health metrics ──────────────────────────── */
  retention: [
    { label: 'Net revenue retention', val: '108%',   good: true  },
    { label: 'Accounts churned (30d)', val: '7',     good: true  },
    { label: 'At-risk accounts',       val: '23',    good: false },
    { label: 'Expansion revenue',      val: '+$22K', good: true  },
    { label: 'Avg health score',        val: '72/100', good: true },
    { label: 'Open support tickets',    val: '14',   good: true  }
  ],

  /* ── Actionable triggers ───────────────────────────────── */
  actions: [
    {
      icon: 'ti-bell', iconColor: '#854F0B',
      urgency: 'badge-warn', urgencyLabel: 'High',
      title: 'Churn risk: 23 enterprise accounts idle 14+ days',
      desc: 'Estimated revenue at risk: $148K. Trigger CS check-in email + assign success manager within 24 hours.',
      playbook: {
        title: 'Enterprise Churn Win-Back Playbook',
        steps: [
          { title: 'Identify & score accounts', desc: 'Pull all enterprise accounts with 0 logins in 14+ days. Score by contract value × months remaining.' },
          { title: 'Assign CSM within 4 hours', desc: 'Each at-risk account gets a dedicated CSM. High-value ($50K+) accounts go to senior CSMs only.' },
          { title: 'Send personalised email (Day 1)', desc: '"We noticed you haven\'t logged in recently. Your dedicated CSM [Name] will reach out today." Keep it warm, not salesy.' },
          { title: 'Discovery call (Day 2–3)', desc: 'Goal: uncover blocker. Is it technical? Onboarding? Value unclear? Budget? Document and escalate accordingly.' },
          { title: 'Value-add follow-up (Day 5)', desc: 'Share 1 ROI case study relevant to their industry + offer a free 30-min strategy session.' },
          { title: 'Executive escalation (Day 7)', desc: 'If no response after 2 touches, escalate to VP/Director level. Personal video from your VP of CS works well.' }
        ]
      }
    },
    {
      icon: 'ti-trending-down', iconColor: '#993C1D',
      urgency: 'badge-alert', urgencyLabel: 'Critical',
      title: 'Win rate dropped 4pp in mid-market this month',
      desc: 'Competitor X pricing advantage identified. Prepare battlecard + offer trial extensions to deals in proposal stage.',
      playbook: {
        title: 'Mid-Market Win Rate Recovery Plan',
        steps: [
          { title: 'Audit last 20 lost deals', desc: 'Pull CRM notes. Classify loss reasons: price, features, timing, champion left, competitor win. Quantify each bucket.' },
          { title: 'Build competitive battlecard', desc: 'For Competitor X: list their 3 weaknesses your product solves. Create a "why us vs them" one-pager for AEs.' },
          { title: 'Offer trial extension tactic', desc: 'For active proposals: offer 30-day extended trial with no commitment. Reduces buying risk and buys time for champions to build internal consensus.' },
          { title: 'Pricing flexibility protocol', desc: 'Give AEs a pre-approved 15% discretionary discount for deals $15K–$40K ARR at proposal stage. No approval needed under this threshold.' },
          { title: 'Weekly deal review cadence', desc: 'Every Monday, review all mid-market deals stalled 10+ days. Manager + AE joint call for each. Set clear next action with a date.' }
        ]
      }
    },
    {
      icon: 'ti-arrow-up-right', iconColor: '#3B6D11',
      urgency: 'badge-ok', urgencyLabel: 'Opportunity',
      title: 'SMB segment growing 18% — fastest channel this period',
      desc: 'Reallocate 1 AE from mid-market to SMB for the next 30 days. Self-serve trial conversion is up 12%.',
      playbook: {
        title: 'SMB Growth Acceleration Plan',
        steps: [
          { title: 'Reassign 1 AE immediately', desc: 'Move your lowest-performing mid-market AE to SMB. Set a 30-day trial with clear revenue targets. If SMB outperforms, make it permanent.' },
          { title: 'Launch product-led growth loop', desc: 'Enable free trial with a 14-day limit. Add in-app prompts at Day 3, Day 7, Day 12 nudging upgrade. Target: 20% trial-to-paid.' },
          { title: 'Build SMB-specific deck', desc: 'SMB buyers care about speed and simplicity. Create a 5-slide deck: problem, solution, proof, pricing, next step. No fluff.' },
          { title: 'Automate onboarding', desc: 'Build a 5-email drip for SMB signups: welcome, first win, feature tip, case study, upgrade prompt. Reduces CSM load while accelerating activation.' },
          { title: 'Set up a referral loop', desc: 'Ask satisfied SMB customers for 1 referral at the 30-day mark. Offer 1 free month for each qualified referral. Low cost, high ROI.' }
        ]
      }
    },
    {
      icon: 'ti-coin', iconColor: '#185FA5',
      urgency: 'badge-ok', urgencyLabel: 'Opportunity',
      title: 'Referral program ROI at 4.1x — top performing channel',
      desc: 'Scale referral budget from $8K to $20K/mo. Automate reward triggers via CRM integration.',
      playbook: {
        title: 'Referral Program Scaling Plan',
        steps: [
          { title: 'Increase budget to $20K/mo', desc: 'At 4.1x ROI, every $1 invested returns $4.10. Shift $12K from paid search (1.4x ROI) to referral immediately.' },
          { title: 'Automate reward triggers', desc: 'Integrate referral tracking with your CRM. Auto-trigger reward when referred deal closes. Remove manual bottleneck that\'s slowing program velocity.' },
          { title: 'Expand reward tiers', desc: 'Current: 1 month free. Add: 3-month discount for 3+ referrals, revenue share for 10+ referrals. Power referrers need bigger incentives.' },
          { title: 'Identify top 20 referrers', desc: 'Segment customers who\'ve already referred. Give them VIP status, early access to features, and a dedicated CSM. They\'re your unpaid sales team.' },
          { title: 'Add referral CTA at key moments', desc: 'Trigger referral ask: after NPS 9-10 response, at 90-day renewal, after a support ticket resolved positively. Timing is everything.' }
        ]
      }
    },
    {
      icon: 'ti-receipt', iconColor: '#993C1D',
      urgency: 'badge-warn', urgencyLabel: 'Medium',
      title: 'Paid search CAC rising — now $310, up $22 this month',
      desc: 'Pause bottom 30% of keywords by conversion rate. Shift $4K/mo to content and referral channels.',
      playbook: {
        title: 'Paid Search Optimization Plan',
        steps: [
          { title: 'Audit keyword performance', desc: 'Export all active keywords. Sort by CAC. Bottom 30% (typically brand-adjacent and broad match) are likely the culprits. Pause them this week.' },
          { title: 'Cut $4K from paid, shift to referral', desc: 'Referral at 4.1x ROI vs paid at 1.4x ROI. Moving $4K/mo generates an estimated $11K more revenue per month at same spend.' },
          { title: 'Add negative keywords', desc: 'Review search term reports. Add irrelevant queries as negative keywords. Reduces wasted spend by an average of 15–20%.' },
          { title: 'Test RLSA campaigns', desc: 'Remarketing lists for search ads (RLSA) target people who already visited your site. Typically 40% lower CAC than cold audiences.' },
          { title: 'Set CAC-based bid caps', desc: 'Configure target CPA bidding at $260 (your target CAC). Google will auto-optimize bids to stay within that threshold.' }
        ]
      }
    },
    {
      icon: 'ti-star', iconColor: '#534AB7',
      urgency: 'badge-ok', urgencyLabel: 'Opportunity',
      title: 'Bundle upsell revenue up 18% — the pitch is working',
      desc: 'Train all 12 AEs on the bundle pitch. Document the top 5 deals as case studies for internal playbook.',
      playbook: {
        title: 'Bundle Upsell Scaling Playbook',
        steps: [
          { title: 'Document top 5 bundle deals', desc: 'Interview the AEs who closed them. What objection did they overcome? What framing worked? What was the exact value prop? Write it up.' },
          { title: 'Build a 15-min training module', desc: 'Record a Loom walkthrough of the bundle pitch. Include: when to introduce it, how to position ROI, how to handle "I only need X" objection.' },
          { title: 'Set bundle targets for all AEs', desc: 'Add "bundle attach rate" as a KPI for each AE. Target: 35% of new deals include a bundle. Track weekly in the CRM dashboard.' },
          { title: 'Add bundle to proposal template', desc: 'Every proposal should default to showing the bundle option first, with single-product as the fallback. Anchoring on the bundle increases attach rate by ~22%.' },
          { title: 'Incentivize with SPIFF', desc: 'Run a 60-day bundle SPIFF: $200 bonus per bundle deal closed. Small cost, outsized motivation effect for a new motion.' }
        ]
      }
    }
  ],

  /* ── Top sales reps ────────────────────────────────────── */
  reps: [
    { name: 'Priya Sharma',    initials: 'PS', color: '#EBF3FD', textColor: '#185FA5', deals: 18, revenue: '$44.2K', winRate: '52%', avgDeal: '$2.46K', trend: 'up'   },
    { name: 'Arjun Kapoor',    initials: 'AK', color: '#E1F5EE', textColor: '#0F6E56', deals: 15, revenue: '$38.7K', winRate: '48%', avgDeal: '$2.58K', trend: 'up'   },
    { name: 'Sneha Reddy',     initials: 'SR', color: '#EEEDFE', textColor: '#534AB7', deals: 14, revenue: '$35.1K', winRate: '44%', avgDeal: '$2.51K', trend: 'flat' },
    { name: 'Vikram Singh',    initials: 'VS', color: '#FAEEDA', textColor: '#854F0B', deals: 12, revenue: '$30.4K', winRate: '40%', avgDeal: '$2.53K', trend: 'up'   },
    { name: 'Ananya Iyer',     initials: 'AI', color: '#FAECE7', textColor: '#993C1D', deals: 10, revenue: '$24.8K', winRate: '36%', avgDeal: '$2.48K', trend: 'down' },
    { name: 'Rohan Malhotra',  initials: 'RM', color: '#EAF3DE', textColor: '#3B6D11', deals: 9,  revenue: '$22.3K', winRate: '35%', avgDeal: '$2.48K', trend: 'up'   }
  ]
};
