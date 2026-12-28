export type BIPlatformId = 'power-bi' | 'tableau' | 'looker';

export interface BIOffering {
  id: BIPlatformId;
  index: string;
  platformName: string;
  title: string;
  tagline: string;
  audience: string;
  imageUrl: string;
  imageAlt: string;
  dashboardTitle: string;
  dashboardCaption: string;
  summary: string;
  deliverables: string[];
  metricsModeled: string[];
  typicalEngagement: string;
  accentHex: string;
}

export interface BIComparisonRow {
  criterion: string;
  powerBi: string;
  tableau: string;
  looker: string;
}

export const BI_PROOF_METRICS = [
  {
    value: '50%',
    label: 'Faster Ops Reporting',
    context: 'Interactive KPI & SLA automation',
  },
  {
    value: '3',
    label: 'Enterprise BI Platforms',
    context: 'Power BI, Tableau & Looker advisory',
  },
  {
    value: '700+ HC',
    label: 'Delivery Scale Governed',
    context: 'Multi-site utilization & QA visibility',
  },
  {
    value: 'End-to-End',
    label: 'Strategy to Adoption',
    context: 'Data modeling, UX & executive reviews',
  },
];

export const BI_OFFERINGS: BIOffering[] = [
  {
    id: 'power-bi',
    index: '01.',
    platformName: 'Microsoft Power BI',
    title: 'Power BI Consulting',
    tagline: 'Executive SLA governance, DAX semantic modeling, and automated Microsoft 365 reporting.',
    audience: 'Operations Heads, Finance Teams & Microsoft-Stack Enterprises',
    imageUrl: '/src/assets/images/bi_powerbi_dashboard_1797954564636.jpg',
    imageAlt:
      'Power BI Executive Operations Dashboard screenshot showing KPI summary strip, sales trend and forecast chart, global site performance bars, donut breakdown, and site table.',
    dashboardTitle: 'Executive Operations & Site Performance Dashboard',
    dashboardCaption: 'Representative Power BI layout · Click preview to inspect full size',
    summary:
      'Replace fragile spreadsheet trackers with governed Power BI workspaces that refresh automatically and give leadership real-time visibility into throughput, SLA compliance, cost, and site-level performance—reducing manual reporting cycles by up to 50%.',
    deliverables: [
      'Star-schema data modeling, Power Query ETL, and optimized DAX measures',
      'Executive SLA, P&L, workforce utilization, and quality scorecards',
      'Row-Level Security (RLS), workspace governance, and scheduled refresh setup',
      'Microsoft Teams, Excel, and Power Automate distribution workflows',
    ],
    metricsModeled: [
      'Revenue & Margin Variance',
      'SLA Compliance & Turnaround (TPT)',
      'Site Utilization & Shrinkage',
      'Quality Audit Accuracy Trends',
    ],
    typicalEngagement: 'Dashboard build, audit & optimization, or ongoing governance retainer',
    accentHex: '#EAB308',
  },
  {
    id: 'tableau',
    index: '02.',
    platformName: 'Tableau',
    title: 'Tableau Consulting',
    tagline: 'High-impact visual storytelling, geospatial mapping, and interactive executive exploration.',
    audience: 'Analytics Leaders, Regional Directors & Multi-Market Operations',
    imageUrl: '/src/assets/images/bi_tableau_dashboard_1797954561833.jpg',
    imageAlt:
      'Tableau Executive Performance Overview dashboard screenshot featuring filter sidebar, multi-series area trend, global regional bubble map, performance heatmap matrix, and stacked segment bar chart.',
    dashboardTitle: 'Regional Performance, Heatmap & Segment Explorer',
    dashboardCaption: 'Representative Tableau layout · Click preview to inspect full size',
    summary:
      'Turn dense operational, customer, and geospatial datasets into intuitive Tableau views designed for live MBRs and QBRs—helping managers slice trends across regions, segments, and time windows in seconds without waiting on ad-hoc analyst pulls.',
    deliverables: [
      'Interactive executive dashboards with dynamic parameters and drill-down filters',
      'Geospatial regional maps, heatmaps, and multi-dimensional variance analysis',
      'Extract optimization, Tableau Server/Cloud performance tuning, and LOD calculations',
      'Guided team enablement workshops for self-service adoption',
    ],
    metricsModeled: [
      'Gross Margin & Regional Revenue',
      'Cohort & Product Line Heatmaps',
      'Workforce Distribution by Site',
      'Segment Mix & Target Attainment',
    ],
    typicalEngagement: 'Executive QBR suite, performance tuning, or self-service rollout',
    accentHex: '#38BDF8',
  },
  {
    id: 'looker',
    index: '03.',
    platformName: 'Google Cloud Looker',
    title: 'Looker Consulting',
    tagline: 'Governed LookML semantic layers, single-source-of-truth KPIs, and cloud-native BI.',
    audience: 'Product Teams, Data-Mature SaaS & Google Cloud Organizations',
    imageUrl: '/src/assets/images/bi_looker_dashboard_1797954565507.jpg',
    imageAlt:
      'Google Cloud Looker Executive Performance Dashboard screenshot showing KPI tiles with sparklines, sales conversion funnel, dual-axis revenue and margin trend, retention cohort bars, and product performance table.',
    dashboardTitle: 'Executive Conversion, Cohort & Margin Dashboard',
    dashboardCaption: 'Representative Looker layout · Click preview to inspect full size',
    summary:
      'Eliminate conflicting metric definitions across teams with a clean, version-controlled LookML semantic layer on BigQuery or Snowflake—delivering trusted conversion funnels, retention cohorts, and margin dashboards directly in browser or embedded workflows.',
    deliverables: [
      'Modular LookML modeling, explores, and reusable KPI metric definitions',
      'Executive conversion funnels, retention cohorts, and unit-economics boards',
      'PDT caching strategy, BigQuery/Snowflake query cost hygiene, and permissions',
      'Scheduled executive alerts, Slack/email digests, and stakeholder training',
    ],
    metricsModeled: [
      'Total Revenue & Gross Margin %',
      'Funnel Conversion & Drop-Off',
      'Customer Acquisition Cost (CAC)',
      '12-Month Retention Cohorts',
    ],
    typicalEngagement: 'LookML architecture setup, metric standardization, or executive reporting suite',
    accentHex: '#34D399',
  },
];

export const BI_COMPARISON_ROWS: BIComparisonRow[] = [
  {
    criterion: 'Best Fit For',
    powerBi: 'Microsoft 365, Finance & Ops SLA governance',
    tableau: 'Visual exploration, QBR storytelling & geo maps',
    looker: 'Cloud-native SaaS & governed semantic metrics',
  },
  {
    criterion: 'Core Modeling Layer',
    powerBi: 'DAX, Power Query & star-schema semantic models',
    tableau: 'Calculated fields, LOD expressions & extracts',
    looker: 'Git-versioned LookML semantic layer',
  },
  {
    criterion: 'Warehouse Ecosystem',
    powerBi: 'Azure Synapse, Fabric, SQL Server & Excel',
    tableau: 'Snowflake, Redshift, SQL & flat multi-source feeds',
    looker: 'BigQuery, Snowflake & modern cloud warehouses',
  },
  {
    criterion: 'Distribution & Sharing',
    powerBi: 'Power BI Service, Teams & embedded Excel exports',
    tableau: 'Tableau Cloud/Server interactive workbooks',
    looker: 'Browser explores, Slack/email digests & APIs',
  },
  {
    criterion: 'Typical Engagement',
    powerBi: '2–6 weeks build & automation sprint',
    tableau: '2–5 weeks executive visualization suite',
    looker: '3–8 weeks LookML & KPI foundation',
  },
];

export const BI_ENQUIRY_OPTIONS = [
  'Power BI Consulting',
  'Tableau Consulting',
  'Looker Consulting',
  'Multi-Platform BI Advisory',
  'Industry-Specific Dashboard Build',
  'Dashboard Audit & Optimization',
];

export const BI_ADDITIONAL_DASHBOARD: BIOffering = {
  id: 'power-bi',
  index: '04.',
  platformName: 'Multi-Platform Operations',
  title: 'Operations, SLA & Quality Calibration Dashboard',
  tagline:
    'Unified throughput, center-wise efficiency, shift-level calibration heatmaps, and live SLA exception tracking.',
  audience: 'Delivery Directors, Operations AVPs & Quality Heads',
  imageUrl: '/src/assets/images/bi_operations_qa_dashboard_1797955289697.jpg',
  imageAlt:
    'Enterprise Operations SLA & Quality Calibration BI Dashboard screenshot showing throughput and accuracy KPI tiles, monthly SLA compliance chart, delivery center efficiency bars, shift-wise quality calibration heatmap, and SLA metrics table.',
  dashboardTitle: 'Workforce Operations, SLA Compliance & Quality Heatmap',
  dashboardCaption: 'Additional sample BI layout · Click preview to inspect full size',
  summary:
    'Designed for high-volume delivery centers running across multiple sites and shifts—consolidating hourly throughput, order/annotation accuracy, utilization against target, and shift-by-shift calibration heatmaps into one executive review screen.',
  deliverables: [
    'Multi-site SLA compliance, throughput, and utilization tracking view',
    'Shift-wise quality calibration heatmap to flag drift early',
    'Delivery center comparison bars for MBR and QBR leadership decks',
    'Drill-through exception table highlighting queue bottlenecks',
  ],
  metricsModeled: [
    'Throughput (Units/hr)',
    'Accuracy & Calibration Rate',
    'Overall Utilization vs. Target',
    'SLA % & Avg Handle Time',
  ],
  typicalEngagement: 'Custom multi-site operations command dashboard (Power BI, Tableau, or Looker)',
  accentHex: '#EF4444',
};

export interface BIIndustryDashboard {
  id: string;
  industry: string;
  platformName: string;
  enquiryValue: string;
  dashboardTitle: string;
  imageUrl: string;
  imageAlt: string;
  keyMetrics: string[];
  description: string;
  row: 1 | 2;
}

export const BI_INDUSTRY_DASHBOARDS: BIIndustryDashboard[] = [
  {
    id: 'healthcare-ops',
    industry: 'Healthcare',
    platformName: 'Power BI',
    enquiryValue: 'Power BI Consulting',
    dashboardTitle: 'Clinical Operations & Patient Flow',
    imageUrl: '/src/assets/images/bi_healthcare_dashboard_1798289174843.jpg',
    imageAlt:
      'Healthcare & Clinical Operations Power BI dashboard screenshot showing bed occupancy, ER wait time, readmission rate, admissions vs discharges trend, department SLA compliance, and shift staffing heatmap.',
    keyMetrics: ['Bed Occupancy', 'Avg ER Wait', 'Readmission %', 'Dept SLA'],
    description:
      'Track hospital capacity, emergency turnaround, discharge velocity, and shift-level clinical staffing across departments.',
    row: 1,
  },
  {
    id: 'supply-chain-logistics',
    industry: 'Supply Chain',
    platformName: 'Tableau',
    enquiryValue: 'Tableau Consulting',
    dashboardTitle: 'Global Freight & OTIF Logistics',
    imageUrl: '/src/assets/images/bi_logistics_dashboard_1798289176637.jpg',
    imageAlt:
      'Supply Chain & Logistics Tableau dashboard screenshot featuring freight route hub map, OTIF delivery KPI, daily on-time vs delayed shipment trend, warehouse capacity bars, and carrier performance scorecard.',
    keyMetrics: ['OTIF Delivery', 'Fleet Utilization', 'Freight Cost/Mi', 'Carrier SLA'],
    description:
      'Monitor global corridors, carrier reliability, delay exceptions, and warehouse capacity utilization in real time.',
    row: 1,
  },
  {
    id: 'ecommerce-retail',
    industry: 'Retail & E-Commerce',
    platformName: 'Looker',
    enquiryValue: 'Looker Consulting',
    dashboardTitle: 'Retail Funnel, Margin & Cohorts',
    imageUrl: '/src/assets/images/bi_ecommerce_dashboard_1798289178525.jpg',
    imageAlt:
      'E-Commerce & Retail Analytics Looker dashboard screenshot displaying GMV, conversion rate, shopping funnel, revenue vs gross margin trend, category margin breakdown, and customer retention cohort matrix.',
    keyMetrics: ['GMV', 'Conversion Rate', 'Avg Order Value', 'Retention Cohorts'],
    description:
      'Connect browsing drop-offs, SKU profitability, return rates, and repeat-buyer retention into one governed LookML view.',
    row: 1,
  },
  {
    id: 'enterprise-ops-pbi',
    industry: 'Operations',
    platformName: 'Power BI',
    enquiryValue: 'Power BI Consulting',
    dashboardTitle: 'Executive Ops & Site Performance',
    imageUrl: '/src/assets/images/bi_powerbi_dashboard_1797954564636.jpg',
    imageAlt:
      'Power BI Executive Operations Dashboard screenshot showing KPI summary strip, sales trend and forecast chart, global site performance bars, donut breakdown, and site table.',
    keyMetrics: ['Margin Variance', 'SLA Compliance', 'Site Utilization', 'Forecast'],
    description:
      'Multi-site leadership scorecard unifying P&L variance, SLA attainment, and automated Microsoft 365 distribution.',
    row: 1,
  },
  {
    id: 'regional-tableau',
    industry: 'Multi-Market',
    platformName: 'Tableau',
    enquiryValue: 'Tableau Consulting',
    dashboardTitle: 'Regional Heatmap & Segment Explorer',
    imageUrl: '/src/assets/images/bi_tableau_dashboard_1797954561833.jpg',
    imageAlt:
      'Tableau Executive Performance Overview dashboard screenshot featuring filter sidebar, multi-series area trend, global regional bubble map, performance heatmap matrix, and stacked segment bar chart.',
    keyMetrics: ['Gross Margin', 'Regional Mix', 'Segment Heatmaps', 'Target %'],
    description:
      'Interactive MBR/QBR exploration across geographies, customer segments, and product lines with instant drill-downs.',
    row: 1,
  },
  {
    id: 'bfsi-risk',
    industry: 'BFSI',
    platformName: 'Power BI',
    enquiryValue: 'Power BI Consulting',
    dashboardTitle: 'Banking Risk, AUM & Revenue Waterfall',
    imageUrl: '/src/assets/images/bi_bfsi_dashboard_1798289178568.jpg',
    imageAlt:
      'Banking & Financial Services Power BI dashboard screenshot showing portfolio AUM, net interest margin, NPA delinquency, revenue waterfall chart, loan risk tier donut, branch performance, and credit approval TAT.',
    keyMetrics: ['Portfolio AUM', 'NIM %', 'NPA Delinquency', 'Loan Approval TAT'],
    description:
      'Executive visibility across loan risk tiers, quarterly profit bridges, branch contribution, and regulatory turnaround SLAs.',
    row: 2,
  },
  {
    id: 'manufacturing-oee',
    industry: 'Manufacturing',
    platformName: 'Tableau',
    enquiryValue: 'Tableau Consulting',
    dashboardTitle: 'Plant OEE & Downtime Root-Cause',
    imageUrl: '/src/assets/images/bi_manufacturing_dashboard_1798289178629.jpg',
    imageAlt:
      'Manufacturing & Plant OEE Tableau dashboard screenshot featuring plant OEE, availability, first-pass yield, downtime Pareto chart, production line comparison, shift throughput, and plant defect heatmap.',
    keyMetrics: ['Plant OEE', 'First-Pass Yield', 'Downtime Pareto', 'Defect Rate'],
    description:
      'Pinpoint unplanned downtime drivers, compare production lines, and monitor quality defects across global manufacturing sites.',
    row: 2,
  },
  {
    id: 'hr-workforce',
    industry: 'HR & Talent',
    platformName: 'Looker',
    enquiryValue: 'Looker Consulting',
    dashboardTitle: 'Workforce, Attrition & Hiring Analytics',
    imageUrl: '/src/assets/images/bi_hr_dashboard_1798289175018.jpg',
    imageAlt:
      'HR & Workforce Talent Analytics Looker dashboard screenshot showing active headcount, voluntary attrition, time-to-fill, utilization rate, recruiting funnel, absenteeism heatmap, and cost-per-hire chart.',
    keyMetrics: ['Active HC', 'Attrition %', 'Time-to-Fill', 'Absenteeism'],
    description:
      'Align talent acquisition funnels, shrinkage heatmaps, training compliance, and retention trends for workforce planning.',
    row: 2,
  },
  {
    id: 'saas-looker',
    industry: 'SaaS & Product',
    platformName: 'Looker',
    enquiryValue: 'Looker Consulting',
    dashboardTitle: 'SaaS Conversion, Cohort & Margin',
    imageUrl: '/src/assets/images/bi_looker_dashboard_1797954565507.jpg',
    imageAlt:
      'Google Cloud Looker Executive Performance Dashboard screenshot showing KPI tiles with sparklines, sales conversion funnel, dual-axis revenue and margin trend, retention cohort bars, and product performance table.',
    keyMetrics: ['Total Revenue', 'Funnel Drop-Off', 'CAC', '12-Mo Retention'],
    description:
      'Governed cloud-native unit economics dashboard built on BigQuery or Snowflake with reusable LookML definitions.',
    row: 2,
  },
  {
    id: 'delivery-qa-ops',
    industry: 'BPO & AI Ops',
    platformName: 'Multi-Platform',
    enquiryValue: 'Multi-Platform BI Advisory',
    dashboardTitle: 'SLA Compliance & Quality Calibration',
    imageUrl: '/src/assets/images/bi_operations_qa_dashboard_1797955289697.jpg',
    imageAlt:
      'Enterprise Operations SLA & Quality Calibration BI Dashboard screenshot showing throughput and accuracy KPI tiles, monthly SLA compliance chart, delivery center efficiency bars, shift-wise quality calibration heatmap, and SLA metrics table.',
    keyMetrics: ['Throughput/hr', 'QA Accuracy', 'Utilization %', 'Avg Handle Time'],
    description:
      'Command center for multi-site annotation and delivery teams tracking shift drift, queue SLA, and calibration health.',
    row: 2,
  },
];
