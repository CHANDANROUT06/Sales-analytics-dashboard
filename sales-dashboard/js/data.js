// =============================================
// data.js — All data for BusinessKPI Dashboard
// =============================================

const PERIODS = {
  '7d': {
    kpis: [
      { label: 'Revenue',       value: '$84.2K',  delta: '+11%',   up: true,  action: 'SMB up 18% — allocate more outbound capacity' },
      { label: 'New deals',     value: '34',       delta: '+6',     up: true,  action: 'Highest since Q1 — pipeline is healthy' },
      { label: 'Win rate',      value: '38%',      delta: '-2pp',   up: false, action: 'Proposal stage losing — review objection scripts' },
      { label: 'Avg deal size', value: '$2.47K',   delta: '+$320',  up: true,  action: 'Upsell motion working — scale it now' },
      { label: 'CAC',           value: '$310',     delta: '+$22',   up: false, action: 'Paid search CAC rising — review bid strategy' },
      { label: 'MRR churn',     value: '2.1%',     delta: '-0.3pp', up: true,  action: 'Improved — keep CS engagement cadence' }
    ],
    revenue: [41,38,45,50,43,58,84],
    target:  [45,45,50,52,55,58,62],
    labels:  ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
  },
  '30d': {
    kpis: [
      { label: 'Revenue',       value: '$312K',    delta: '+8%',    up: true,  action: 'On track vs $340K target — push enterprise pipeline' },
      { label: 'New deals',     value: '121',      delta: '+19',    up: true,  action: 'Demo-to-close up — maintain SDR pace' },
      { label: 'Win rate',      value: '36%',      delta: '-4pp',   up: false, action: 'Mid-market losing to Competitor X — address pricing' },
      { label: 'Avg deal size', value: '$2.58K',   delta: '+$410',  up: true,  action: 'Bundling effective — train more reps on it' },
      { label: 'CAC',           value: '$298',     delta: '-$14',   up: true,  action: 'Organic channel improving — invest in SEO' },
      { label: 'MRR churn',     value: '2.4%',     delta: '+0.2pp', up: false, action: 'Enterprise idle accounts — trigger CS alert' }
    ],
    revenue: [62,70,65,80,75,88,92,78,95,102,88,96,99,104,108,96,112,118,110,120,115,125,118,130,128,135,130,142,138,149],
    target:  [70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120,122,124,126,128],
    labels:  Array.from({length:30},(_,i)=>'D'+(i+1))
  },
  '90d': {
    kpis: [
      { label: 'Revenue',       value: '$1.02M',   delta: '+22%',   up: true,  action: 'Best quarter — double down on top 3 channels' },
      { label: 'New deals',     value: '398',      delta: '+71',    up: true,  action: 'Q3 record — hire 2 more AEs for Q4' },
      { label: 'Win rate',      value: '40%',      delta: '+3pp',   up: true,  action: 'Process improvements working — document & share' },
      { label: 'Avg deal size', value: '$2.56K',   delta: '+$490',  up: true,  action: 'Expand enterprise tier pricing test' },
      { label: 'CAC',           value: '$285',     delta: '-$48',   up: true,  action: 'Referral program ROI 4.1x — scale immediately' },
      { label: 'MRR churn',     value: '2.2%',     delta: '-0.8pp', up: true,  action: 'Onboarding overhaul paying off — keep it' }
    ],
    revenue: [210,195,230,260,240,280,310,290,325,355,340,370],
    target:  [220,230,240,250,260,270,280,290,300,310,320,330],
    labels:  ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  }
};

const SEGMENTS = [
  { label: 'Enterprise',  pct: 42, color: '#185FA5', delta: '+9%',  up: true,  revenue: '$430K', deals: 48, avg: '$8.9K', trend: 'Growing steadily — strong upsell pipeline' },
  { label: 'Mid-market',  pct: 31, color: '#0F6E56', delta: '-3%',  up: false, revenue: '$317K', deals: 89, avg: '$3.5K', trend: 'Slipping — competitive pressure from lower-cost rivals' },
  { label: 'SMB',         pct: 18, color: '#534AB7', delta: '+18%', up: true,  revenue: '$184K', deals: 201, avg: '$915', trend: 'Fastest growing — highest volume, lowest ticket' },
  { label: 'Startup',     pct: 9,  color: '#993C1D', delta: '+5%',  up: true,  revenue: '$92K',  deals: 60, avg: '$1.5K', trend: 'Stable — good for product feedback and expansion' }
];

const FUNNEL = [
  { label: 'Leads',       val: 1840, pct: 100, color: '#B5D4F4', action: 'Top-of-funnel healthy — SEO and referral driving volume' },
  { label: 'Qualified',   val: 612,  pct: 33,  color: '#378ADD', action: 'Only 33% qualify — sharpen ICP criteria and SDR scripts' },
  { label: 'Demo booked', val: 294,  pct: 16,  color: '#185FA5', action: 'Half of qualified book demos — email nurture can improve this' },
  { label: 'Proposal',    val: 148,  pct: 8,   color: '#0C447C', action: 'Biggest drop here — proposal quality and pricing friction' },
  { label: 'Closed won',  val: 56,   pct: 3,   color: '#042C53', action: '38% close rate from proposal — above industry average' }
];

const INVEST = [
  { ch: 'Referral program', roi: '4.1x', rec: '↑ Scale',  color: '#3B6D11', type: 'opportunity', detail: 'Highest ROI channel. Increase budget from $8K → $20K/mo and automate reward triggers.' },
  { ch: 'SEO / Content',    roi: '3.4x', rec: '↑ Invest', color: '#185FA5', type: 'opportunity', detail: 'Organic pipeline cost $92 CAC vs $310 paid. Hire one content specialist, 6-month payback.' },
  { ch: 'Outbound SDR',     roi: '2.2x', rec: 'Maintain', color: '#854F0B', type: 'warning',     detail: 'Solid ROI but flat — refresh sequences, add video prospecting.' },
  { ch: 'Events / webinars',roi: '1.8x', rec: 'Maintain', color: '#854F0B', type: 'warning',     detail: 'Decent brand value. Shift to virtual-only to cut cost 60%.' },
  { ch: 'Paid search',      roi: '1.4x', rec: '↓ Reduce', color: '#993C1D', type: 'danger',      detail: 'CAC $310 and rising. Pause bottom 30% keywords, save $4K/mo.' },
  { ch: 'Trade shows',      roi: '0.9x', rec: '✕ Pause',  color: '#993C1D', type: 'danger',      detail: 'Below breakeven. Reallocate full $12K/quarter to referral + SEO.' }
];

const RETENTION = [
  { label: 'Net Revenue Retention',    val: '108%',  good: true  },
  { label: 'Gross Revenue Retention',  val: '94%',   good: true  },
  { label: 'Accounts churned (30d)',   val: '7',     good: true  },
  { label: 'At-risk accounts',         val: '23',    good: false },
  { label: 'Expansion revenue (30d)',  val: '+$22K', good: true  },
  { label: 'Avg health score',         val: '72/100',good: true  },
  { label: 'Support tickets open',     val: '14',    good: true  },
  { label: 'Avg time to resolve',      val: '3.2h',  good: true  }
];

const AT_RISK_ACCOUNTS = [
  { name: 'Apex Logistics',   arr: '$48K', idle: '18d', health: 41, csm: 'Sarah K.' },
  { name: 'NovaTech Corp',    arr: '$38K', idle: '22d', health: 35, csm: 'James L.' },
  { name: 'ClearPath Inc',    arr: '$29K', idle: '15d', health: 52, csm: 'Maria R.' },
  { name: 'Stellar Media',    arr: '$22K', idle: '16d', health: 48, csm: 'David M.' },
  { name: 'OmniGroup',        arr: '$11K', idle: '14d', health: 55, csm: 'Sarah K.' }
];

const ACTIONS = [
  {
    icon: 'ti-bell', iconColor: '#854F0B',
    title: '23 enterprise accounts idle 14+ days',
    desc: 'Trigger CS check-in email sequence + assign success manager follow-up within 24h. $148K ARR at risk.',
    urgency: 'high', urgencyLabel: 'High',
    playbook: [
      'Run "At-risk Enterprise" filter in CRM → export account list',
      'Send personalized check-in email from assigned CSM within 4h',
      'Schedule executive business review (EBR) call within 7 days',
      'Log in CRM and set follow-up reminder in 3 days if no reply',
      'Escalate to VP Customer Success if no response after 7 days'
    ]
  },
  {
    icon: 'ti-trending-down', iconColor: '#993C1D',
    title: 'Win rate dropped 4pp in mid-market this month',
    desc: 'Competitor X pricing advantage. Prepare battlecard, offer 14-day trial extension to stalled deals.',
    urgency: 'high', urgencyLabel: 'High',
    playbook: [
      'Pull all lost deals in mid-market over 30 days from CRM',
      'Identify top objection themes — run loss analysis with AEs',
      'Create competitive battlecard: our strengths vs Competitor X',
      'Brief all mid-market AEs in weekly sync this Friday',
      'Offer trial extension to 8 stalled deals in proposal stage'
    ]
  },
  {
    icon: 'ti-arrow-up-right', iconColor: '#3B6D11',
    title: 'SMB growing 18% — fastest segment',
    desc: 'Reallocate 1 AE from mid-market to SMB for next 30 days to capture momentum.',
    urgency: 'opportunity', urgencyLabel: 'Opportunity',
    playbook: [
      'Identify 1 mid-market AE with capacity and SMB aptitude',
      'Reassign their pipeline: share open leads across remaining team',
      'Set SMB quota and 30-day target for the reassigned AE',
      'Create SMB-specific pitch deck and objection guide',
      'Review impact at end of 30 days and decide on permanent move'
    ]
  },
  {
    icon: 'ti-coin', iconColor: '#3B6D11',
    title: 'Referral program ROI at 4.1x — top performer',
    desc: 'Scale referral budget from $8K to $20K/mo and automate reward triggers via CRM.',
    urgency: 'opportunity', urgencyLabel: 'Opportunity',
    playbook: [
      'Audit current referral sources — identify top 10 referrers',
      'Design tiered reward structure: $200 for SMB, $500 for Enterprise',
      'Integrate referral tracking with CRM (HubSpot / Salesforce)',
      'Send "refer a friend" campaign to all active accounts',
      'Report monthly on referral CAC vs all other channels'
    ]
  },
  {
    icon: 'ti-ad', iconColor: '#854F0B',
    title: 'Paid search CAC rising — now $310, up $22',
    desc: 'Pause bottom 30% keywords and shift $4K/mo budget to content and referrals.',
    urgency: 'medium', urgencyLabel: 'Medium',
    playbook: [
      'Export Google Ads keyword report — sort by Cost/Conversion',
      'Pause all keywords with CPA > $350 (typically bottom 30%)',
      'Reduce max CPC on broad match keywords by 20%',
      'Reallocate $4K/mo to SEO content production and referral budget',
      'Monitor CAC weekly; resume paused terms if CPA improves'
    ]
  },
  {
    icon: 'ti-star', iconColor: '#534AB7',
    title: 'Upsell revenue up 18% — bundling is working',
    desc: 'Train all 12 AEs on the bundle pitch. Document top 5 deal patterns into a reusable playbook.',
    urgency: 'opportunity', urgencyLabel: 'Opportunity',
    playbook: [
      'Interview top 3 AEs who closed bundle deals — capture their approach',
      'Write 1-page bundle pitch guide with pricing tiers and objection answers',
      'Run 45-min enablement session with all 12 AEs this week',
      'Add bundle flag to CRM deal stages to track attach rate',
      'Set target: 25% of new deals include a bundle add-on by next quarter'
    ]
  }
];

const MONTHLY_REVENUE = [
  { month: 'Jan', revenue: 210, target: 220, deals: 28, newCustomers: 12 },
  { month: 'Feb', revenue: 195, target: 230, deals: 24, newCustomers: 9  },
  { month: 'Mar', revenue: 230, target: 240, deals: 31, newCustomers: 14 },
  { month: 'Apr', revenue: 260, target: 250, deals: 36, newCustomers: 18 },
  { month: 'May', revenue: 240, target: 260, deals: 30, newCustomers: 13 },
  { month: 'Jun', revenue: 280, target: 270, deals: 40, newCustomers: 20 },
  { month: 'Jul', revenue: 310, target: 280, deals: 44, newCustomers: 23 },
  { month: 'Aug', revenue: 290, target: 290, deals: 38, newCustomers: 17 },
  { month: 'Sep', revenue: 325, target: 300, deals: 46, newCustomers: 25 },
  { month: 'Oct', revenue: 355, target: 310, deals: 50, newCustomers: 28 },
  { month: 'Nov', revenue: 340, target: 320, deals: 47, newCustomers: 22 },
  { month: 'Dec', revenue: 370, target: 330, deals: 54, newCustomers: 30 }
];
