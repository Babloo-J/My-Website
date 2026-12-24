export type ServiceCategory = 'Career & Resume' | 'Interview Prep' | 'Strategy & Advisory';
export type BlogCategory = 'Data Labeling & AI' | 'HD Mapping' | 'Operations & Leadership';

export interface TopmateService {
  id: string;
  index: string;
  title: string;
  category: ServiceCategory;
  duration: string;
  format: string;
  price: string;
  featured?: boolean;
  summary: string;
  focusAreas: string[];
  howToPrepare: string[];
  deliverables: string;
  bookingUrl: string;
}

export interface ConsultingTrack {
  id: string;
  index: string;
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
  benchmark: string;
}

export interface LinkedInBlogPost {
  id: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: string[];
  body: string[];
  linkedinPostUrl: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface QualificationItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  organization: string;
  summary: string;
  keyImpact: string[];
}

export interface ExpertiseGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ClientOutcome {
  id: string;
  name: string;
  role: string;
  organization: string;
  sessionType: string;
  outcomeHeadline: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  fullName: string;
  firstName: string;
  lastName: string;
  roleTitle: string;
  currentOrg: string;
  location: string;
  phone: string;
  kicker: string;
  heroRoleLine: string;
  heroSubheadline: string;
  availabilityNote: string;
  linkedinUrl: string;
  linkedinActivityUrl: string;
  topmateUrl: string;
  cvUrl: string;
  email: string;
  avatarUrl: string;
  aboutHighlightWords: [string, string, string];
  aboutParagraphs: string[];
  aboutCapabilities: {
    index: string;
    title: string;
    description: string;
  }[];
  metrics: ProofMetric[];
  tickerItems: string[];
  qualifications: QualificationItem[];
  experience: ExperienceItem[];
  expertiseGroups: ExpertiseGroup[];
  consultingTracks: ConsultingTrack[];
  services: TopmateService[];
  blogPosts: LinkedInBlogPost[];
  outcomes: ClientOutcome[];
  faqs: FaqItem[];
}

const LEGACY_PLACEHOLDER_AVATAR_URL = '/src/assets/images/hero_babloo_portrait_1795956209332.jpg';
export const DEFAULT_AVATAR_URL =
  '/assets/aistudio/watermarked_img_10567858826198955311_4b87ec60.webp';
export const DEFAULT_CV_URL =
  '/assets/aistudio/Babloo_Jaiswal_CV_Nov_2026_-_DLA_e6941405.pdf';

export const ANNOTATION_2D_URL = '/src/assets/images/annotation_2d_cv_1797263676819.jpg';
export const ANNOTATION_3D_URL = '/src/assets/images/annotation_3d_hdmap_1797263678106.jpg';
export const ANNOTATION_4D_URL = '/src/assets/images/annotation_4d_tracking_1797263678408.jpg';

export const LINKEDIN_ACTIVITY_URL =
  'https://www.linkedin.com/in/babloo-jaiswal-93531899/recent-activity/all/';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  fullName: 'Babloo Jaiswal',
  firstName: 'Babloo',
  lastName: 'Jaiswal',
  roleTitle: 'Global Operations & Delivery Leader',
  currentOrg: 'WNS Global Services',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  phone: '+91 9051039090',
  kicker: 'Global Operations & Delivery Leader · AI Data & HD Mapping',
  heroRoleLine: 'Global Operations & Delivery Leader.',
  heroSubheadline:
    'From BPO to AI Data Operations. Practical guidance from a 20+ year operations leader who has built teams, scaled delivery, and navigated the shift firsthand.',
  availabilityNote: 'Global Operations & Delivery Leader · 1:1 Topmate & Advisory Open',
  linkedinUrl: 'https://www.linkedin.com/in/babloo-jaiswal-93531899/',
  linkedinActivityUrl: LINKEDIN_ACTIVITY_URL,
  topmateUrl: 'https://topmate.io/babloo_jaiswal',
  cvUrl: DEFAULT_CV_URL,
  email: 'connectme@babloojaiswal.com',
  avatarUrl: DEFAULT_AVATAR_URL,
  aboutHighlightWords: ['Precision', 'Scale', 'Governance'],
  aboutParagraphs: [
    "I'm Babloo Jaiswal—Sr. Group Manager Operations (AVP) at WNS Global Services with 20 years of leadership across Operations, Delivery, P&L Management, Quality Governance, and large-scale Digital Transformation.",
    'Over recent years, I have specialized in GIS & 3D High-Definition Map Operations, 2D/4D spatial annotation, Computer Vision datasets, and Human-in-the-Loop (HITL) feedback pipelines for autonomous driving and AI models—scaling multi-site delivery teams across Visakhapatnam, Ranchi, Kolkata, Bhubaneswar, and New Orleans (US).',
    'Beyond enterprise delivery, I advise founders, BPO leaders, and AI teams on building high-accuracy data labeling operations, and mentor working professionals 1:1 on Topmate across resumes, LinkedIn positioning, interviews, and leadership transitions.',
  ],
  aboutCapabilities: [
    {
      index: '01.',
      title: 'Data Labeling & HITL Architecture',
      description:
        'Design end-to-end 2D/4D annotation pipelines, SOP calibration frameworks, and audit loops that lift accuracy from ~87% to 95%+.',
    },
    {
      index: '02.',
      title: '3D HD Mapping & Autonomous Mobility',
      description:
        'Lead Base, Live, and Semantic Map operations plus rare edge-case curation across occlusions, construction zones, and multi-sensor streams.',
    },
    {
      index: '03.',
      title: 'Enterprise Scale, P&L & Mentorship',
      description:
        'Scale 600–700+ HC multi-location centers, automate reporting with Power BI, and mentor operations & AI professionals 1:1 via Topmate.',
    },
  ],
  metrics: [
    {
      value: '20+ Yrs',
      label: 'Operations & AI Leadership',
      context: 'WNS, iMerit, Concentrix, Aegis & more',
    },
    {
      value: '700+ HC',
      label: 'Multi-Site Scale Delivered',
      context: '3X growth from 250 to 700 across 5 centers',
    },
    {
      value: '87%→95%',
      label: 'Annotation Quality Lift',
      context: 'Cut TPT from 25 to 18 mins & hit 88% util.',
    },
    {
      value: '50%',
      label: 'Faster Ops Reporting',
      context: 'Interactive Power BI SLA & QA dashboards',
    },
  ],
  tickerItems: [
    '3D HD Mapping for Autonomous Vehicles',
    'HITL Data Labeling Pipelines',
    '2D/4D Spatial & Semantic Annotation',
    'Computer Vision & Edge-Case Curation',
    '600+ HC Operations Governance',
    'Power BI & Analytics Dashboards',
    'Six Sigma Green Belt & PMP Trained',
    'Data Labeling Opportunity Consulting',
    '1:1 Career Mentorship on Topmate',
  ],
  qualifications: [
    {
      id: 'qual-1',
      period: 'Aug 2022 – May 2024',
      title: 'Post Graduate Program in Data Science & AI',
      institution: 'Accredian',
      subtitle: 'Executive Certification',
      description:
        'Advanced postgraduate program bridging statistical data science, machine & deep learning, computer vision, NLP, and AI business strategy with real-world enterprise operations.',
      highlights: [
        'Machine & Deep Learning',
        'Computer Vision',
        'Natural Language Processing',
        'Data Visualization & Governance',
        'AI & Business Strategy',
      ],
    },
    {
      id: 'qual-2',
      period: 'Jun 1999 – Jun 2002',
      title: 'Bachelor of Commerce (B. Com)',
      institution: 'University of Burdwan',
      subtitle: 'Undergraduate Degree',
      description:
        'Built strong commercial, financial, and business administration fundamentals supporting two decades of P&L ownership, client governance, and multi-site operational scaling.',
      highlights: [
        'Commerce & Finance',
        'P&L Management Foundation',
        'Business Operations',
        'Commercial Governance',
      ],
    },
    {
      id: 'qual-3',
      period: 'Ongoing Leadership',
      title: 'PMP Trained, Six Sigma Green Belt & GenAI for PM',
      institution: 'Executive & Operational Certifications',
      subtitle: 'Professional Trainings',
      description:
        'Specialized cross-functional training in structured project execution, Lean/Six Sigma quality improvement, executive negotiation, and applying Generative AI to project management.',
      highlights: [
        'PMP Trained',
        'Six Sigma Green Belt',
        'OPEC BM & Powerhouse Negotiator',
        'Generative AI for Project Management',
        'Conflict & Operations Management',
      ],
    },
  ],
  experience: [
    {
      id: 'exp-wns',
      period: "Sep 2024 – Nov'26",
      location: 'Visakhapatnam, India',
      role: 'Sr. Group Manager Operations (AVP)',
      organization: 'WNS Global Services',
      summary:
        'Directing a large-scale operations organization of 600+ HC across advanced mapping, data labeling, and semantic annotation pipelines while architecting HITL feedback loops for computer vision and autonomous mobility models.',
      keyImpact: [
        'Architected and scaled HITL feedback pipelines for complex CV, object detection (bounding boxes/class labels), and AI-generated video description validation',
        'Established annotation SOPs, quality calibration frameworks, audit mechanisms, and SLA governance across Model Operations and Analytics teams',
        'Built interactive Power BI dashboards that cut manual reporting time by 50% and accelerated real-time queue & workforce optimization',
      ],
    },
    {
      id: 'exp-imerit',
      period: 'Aug 2022 – Sep 2024',
      location: 'Ranchi, India',
      role: 'Sr. Project Manager & Location Leader',
      organization: 'iMerit Technology Services',
      summary:
        'Account head for a highly complex GIS & Map Operations portfolio spanning Kolkata, Vizag, Bhubaneswar, Ranchi, and New Orleans (US)—delivering 3D HD Maps, 2D/4D multi-sensor labeling, and critical edge-case annotation for autonomous vehicles.',
      keyImpact: [
        'Delivered ~3X business growth within one year, expanding team headcount from 250 to 700 across Semantic, Base, and Live Map workflows',
        'Elevated annotation quality from 87% to 95%, reduced Time per Task (TPT) from 25 to 18 minutes, and raised resource utilization from 70% to 88%',
        'Curated high-risk anomalous edge cases (construction zones, emergency vehicles, occlusions) and earned repeated client accolades in MBRs and QBRs',
      ],
    },
    {
      id: 'exp-concentrix',
      period: 'Oct 2015 – Aug 2022',
      location: 'Ranchi, India',
      role: 'Sr. Manager Operations',
      organization: 'Concentrix Daksh',
      summary:
        'Led multi-client voice, chat, and utility operations across Zomato, CESC, and IDEA Telecom—driving top vendor rankings, rapid multi-hundred headcount ramps, and 10/10 customer satisfaction.',
      keyImpact: [
        'Zomato Blended Process (Dec 2020 – Aug 2022): Managed ~120 HC & 6 Assistant Managers; ranked #1 in Vendor Rankings for 8 of 12 months following a 3-month ramp',
        'CESC Utility Operations (Jan 2018 – Dec 2020): Led ~100 FTEs across inbound, outbound & collections, maintaining perfect 10/10 C-Sat ratings and resilient BCP execution',
        'IDEA Telecom Inbound (Oct 2015 – Dec 2017): Managed a 650-employee operation, driving 3X account growth and sustained top partner rankings',
      ],
    },
    {
      id: 'exp-aegis',
      period: 'Sep 2010 – Oct 2015',
      location: 'Kolkata, India',
      role: 'Manager Operations / Asst. Manager Operations',
      organization: 'Aegis Limited',
      summary:
        'Managed large multi-process telecom and utility delivery teams of up to 400 HC across inbound, outbound, and collection workflows.',
      keyImpact: [
        'Designed and implemented an Interactive Voice Response (IVR) system for BSNL that was replicated pan-India',
        'Owned client relationships and core operational SLAs including Service Level, IVR Utilization, CSAT, Repeat%, and Quality',
      ],
    },
    {
      id: 'exp-minacs',
      period: 'Feb 2009 – Aug 2010',
      location: 'Kolkata, India',
      role: 'Asst. Manager – Operations',
      organization: 'Aditya Birla Minacs',
      summary:
        'Led Idea Cellular inbound customer operations overseeing 100 FTEs with a focus on first-call resolution and audit excellence.',
      keyImpact: [
        'Received organizational recognition for achieving the lowest repeat call rates and highest quality audit scores across the account',
      ],
    },
    {
      id: 'exp-hgs',
      period: 'Oct 2007 – Feb 2009',
      location: 'Durgapur, India',
      role: 'Asst. Manager – Operations / Team Leader',
      organization: 'Hinduja Global Solutions Ltd.',
      summary:
        'Supervised Airtel customer service delivery for 150 FTEs, driving frontline coaching and SLA turnaround.',
      keyImpact: [
        'Fast-track promoted to Assistant Manager within 8 months based on sustained operational and quality performance',
      ],
    },
    {
      id: 'exp-reliance',
      period: 'Dec 2004 – Jul 2007',
      location: 'Mumbai, India',
      role: 'CC Executive – Operations',
      organization: 'Reliance Infostreams Pvt. Ltd.',
      summary:
        'Handled inbound corporate customer relationship interactions, establishing deep frontline mastery of service quality and client empathy.',
      keyImpact: [
        'Consistently maintained a 98% quality audit rating across corporate customer interactions',
      ],
    },
  ],
  expertiseGroups: [
    {
      id: 'exp-group-1',
      index: '01.',
      title: 'Leadership & P&L Management',
      description:
        'End-to-end ownership of multi-site accounts, executive QBRs/MBRs, revenue expansion, and building resilient 600–700+ HC organizations.',
      capabilities: [
        'Strategic & Multi-Site Leadership',
        'SLA, QBR & Client Relationship Management',
        'P&L Ownership & 3X Account Growth',
        'People Development & Cross-Skilling',
        'Enterprise Project Planning & Execution',
        'Workforce Planning & Talent Pipelines',
      ],
    },
    {
      id: 'exp-group-2',
      index: '02.',
      title: 'Operations & Process Excellence',
      description:
        'Transforming complex delivery floors with Lean/Six Sigma rigor, queue engineering, automation, and business continuity governance.',
      capabilities: [
        'Lean & Six Sigma Continuous Improvement',
        'Queue Management & TPT Optimization',
        'SOP Architecture & Quality Calibration',
        'RPA / Workflow Automation & Tooling',
        'Regulatory Compliance & Risk Governance',
        'Business Continuity Planning (BCP)',
      ],
    },
    {
      id: 'exp-group-3',
      index: '03.',
      title: 'Data, AI & HD Map Operations',
      description:
        'Hands-on domain authority in autonomous mobility mapping, multi-sensor data labeling, HITL model feedback, and analytics.',
      capabilities: [
        'Data Labeling & Semantic Annotation',
        '3D HD Maps (Base, Live & Semantic)',
        '2D/4D Spatial & Autonomous Mobility Ops',
        'HITL Feedback Pipelines & CV Audits',
        'Intelligent Document Processing (IDP)',
        'Power BI Dashboards & AI/ML Analytics',
      ],
    },
  ],
  consultingTracks: [
    {
      id: 'consult-opportunity',
      index: '01.',
      title: 'Data Labeling Business & Market Opportunity Advisory',
      audience: 'Founders, BPO Leaders & AI Delivery Ventures',
      summary:
        'Navigate the global AI data labeling and annotation ecosystem—evaluating high-margin niches (autonomous mobility, CV, video/RLHF, IDP), pricing structures, RFP/RFI positioning, and client acquisition strategy.',
      deliverables: [
        'Market opportunity & niche selection blueprint (CV, HD Mapping, Multimodal, IDP)',
        'Unit-economics, pricing model & capacity-planning sheet',
        'Enterprise SLA, RFP readiness & QBR governance playbook',
      ],
      benchmark: 'Backed by 3X account scaling (250 → 700 HC in 12 months)',
    },
    {
      id: 'consult-hitl',
      index: '02.',
      title: 'HITL Pipeline, SOP & Quality Calibration Architecture',
      audience: 'AI Startups & Model Operations Teams',
      summary:
        'Eliminate noisy labels and model regressions by building structured SOPs, golden-set calibration loops, multi-tier consensus audits, and tight feedback cycles between annotators and ML engineers.',
      deliverables: [
        'Annotation taxonomy, edge-case guidelines & decision-rationale SOPs',
        'Multi-tier QA calibration & discrepancy resolution workflow',
        'AI-generated video & object-detection audit methodology',
      ],
      benchmark: 'Proven lift from 87% → 95% quality accuracy',
    },
    {
      id: 'consult-hdmap',
      index: '03.',
      title: '2D/4D Spatial & 3D HD Mapping Operations Setup',
      audience: 'Autonomous Mobility & Geospatial Platforms',
      summary:
        'Structure high-precision spatial pipelines covering Base Maps, Live Maps, Semantic Maps, bounding box/polygon/polyline/keypoint workflows, and rare edge-case curation for safe AV navigation.',
      deliverables: [
        'End-to-end Base, Live & Semantic Map workflow design',
        'Edge-case taxonomy (occlusions, construction zones, emergency vehicles)',
        'Tool enhancement & TPT reduction recommendations',
      ],
      benchmark: 'Cut Time per Task (TPT) from 25 to 18 minutes',
    },
    {
      id: 'consult-scale',
      index: '04.',
      title: 'Center Scaling, Queue Optimization & Power BI Governance',
      audience: 'Operations Heads & Delivery Directors',
      summary:
        'Scale annotation centers across India or global sites without losing margin—optimizing queue routing, annotator cross-skilling, utilization, and automated Power BI executive visibility.',
      deliverables: [
        'Queue balancing, ramp plan & annotator cross-skilling matrix',
        'Utilization optimization playbook (targeting 85–88%+)',
        'Interactive Power BI SLA, throughput & QA dashboard architecture',
      ],
      benchmark: 'Lifted utilization 70% → 88% & cut reporting time by 50%',
    },
  ],
  services: [
    {
      id: 'dla-consulting-call',
      index: '01.',
      title: 'Data Labeling & Annotation Opportunity Consultation',
      category: 'Strategy & Advisory',
      duration: '60 mins',
      format: '1:1 Executive Consulting',
      price: 'Book on Topmate',
      featured: true,
      summary:
        'Dedicated advisory session for founders, delivery heads, and entrepreneurs exploring data labeling, CV annotation, or HD mapping opportunities—covering pipeline setup, QA governance, pricing, and scaling.',
      focusAreas: [
        'Evaluating high-demand data labeling & HITL niches for your team',
        'Designing SOPs, QA calibration, and SLA metrics enterprise clients expect',
        'Workforce sizing, utilization targets, and TPT optimization levers',
        'Avoiding costly delivery bottlenecks during rapid 50 → 500+ HC ramps',
      ],
      howToPrepare: [
        'Share whether you are launching a new practice, bidding on an RFP, or scaling an active team',
        'Note your target data modality (2D/4D CV, Video, HD Maps, NLP/IDP)',
        'List your top 3 operational or commercial questions',
      ],
      deliverables:
        'Clear operational roadmap covering workflow architecture, QA governance benchmarks, and immediate execution priorities.',
      bookingUrl: 'https://topmate.io/babloo_jaiswal/2428146',
    },
    {
      id: 'resume-review',
      index: '02.',
      title: 'Resume & Leadership Impact Narrative Review',
      category: 'Career & Resume',
      duration: '45 mins',
      format: '1:1 Video Call',
      price: 'Book on Topmate',
      featured: true,
      summary:
        'A line-by-line review tailored for operations, delivery, analytics, and AI professionals—turning task-heavy resumes into quantified leadership stories that clear ATS filters and hiring panels.',
      focusAreas: [
        'ATS structure and 10-second executive readability audit',
        'Quantifying P&L, headcount scale, SLA, TPT, and quality impact',
        'Positioning traditional ops experience for AI, Data & GIS leadership roles',
        'Live editing feedback during the call so you leave with concrete upgrades',
      ],
      howToPrepare: [
        'Share your latest resume (PDF or Doc) 24 hours before the call',
        'Include 2–3 target job descriptions you are aiming for next',
        'Note key metrics (team size, SLA improvements, growth) you want highlighted',
      ],
      deliverables:
        'Annotated resume feedback notes plus a prioritized rewrite checklist you can apply immediately.',
      bookingUrl: 'https://topmate.io/babloo_jaiswal/2399180',
    },
    {
      id: 'linkedin-audit',
      index: '03.',
      title: 'LinkedIn Profile & Inbound Positioning Audit',
      category: 'Career & Resume',
      duration: '45 mins',
      format: '1:1 Video Call',
      price: 'Book on Topmate',
      summary:
        'Upgrade your LinkedIn headline, About section, and Experience framing so recruiters, founders, and enterprise peers immediately recognize your domain authority.',
      focusAreas: [
        'Headline and About section positioning for leadership visibility',
        'Keyword alignment for recruiter search across Ops, AI Data & Delivery',
        'Featured section curation and credibility proof points',
        'Warm networking and outreach scripts that earn replies',
      ],
      howToPrepare: [
        'Share your LinkedIn URL when booking on Topmate',
        'Clarify whether your priority is job search, consulting leads, or authority building',
      ],
      deliverables:
        'Section-by-section LinkedIn optimization blueprint with rewritten headline angles and outreach templates.',
      bookingUrl: 'https://topmate.io/babloo_jaiswal/2478808',
    },
    {
      id: 'mock-interview',
      index: '04.',
      title: 'Leadership & Operations Mock Interview + Debrief',
      category: 'Interview Prep',
      duration: '60 mins',
      format: '1:1 Live Simulation',
      price: 'Book on Topmate',
      summary:
        'Simulate a realistic hiring-manager or AVP/Director-level panel covering SLA turnaround, P&L trade-offs, stakeholder escalation, and data-driven decision making.',
      focusAreas: [
        '35-minute realistic round calibrated to Manager, Sr. Manager, or AVP scope',
        'Structuring high-impact stories around scale, quality, and turnaround',
        'Handling tough QBR, attrition, BCP, and executive pushback questions',
        '25-minute candid debrief with concrete phrasing refinements',
      ],
      howToPrepare: [
        'Send your resume and the specific job description or company stage',
        'Highlight which interview competencies make you most hesitant',
      ],
      deliverables:
        'Structured feedback scorecard across executive signal, depth, and clarity—plus a targeted prep plan.',
      bookingUrl: 'https://topmate.io/babloo_jaiswal/2419087',
    },
    {
      id: 'career-strategy',
      index: '05.',
      title: 'Career Transition into AI, Data Ops & AVP Roles',
      category: 'Strategy & Advisory',
      duration: '60 mins',
      format: '1:1 Strategy Call',
      price: 'Book on Topmate',
      summary:
        'Practical roadmap for BPO, BPM, and operations managers transitioning into AI Data Operations, HITL delivery, GIS/Mapping, or stepping up to Group Manager / AVP leadership.',
      focusAreas: [
        'Mapping transferable ops strengths into high-growth AI data ecosystems',
        'Bridging technical fluency (Data Science, Power BI, CV/NLP workflows)',
        '90-day execution roadmap across upskilling, referrals, and applications',
        'Offer evaluation and compensation negotiation framing',
      ],
      howToPrepare: [
        'Write down your current scope and 12–24 month career target',
        'Share any constraints around location, domain, or timelines',
      ],
      deliverables:
        'A realistic 30-60-90 day career transition blueprint with concrete weekly milestones.',
      bookingUrl: 'https://topmate.io/babloo_jaiswal/2399090',
    },
    {
      id: 'ama-clarity',
      index: '06.',
      title: '1:1 Priority Ask Me Anything',
      category: 'Strategy & Advisory',
      duration: '30 mins',
      format: 'Quick Clarity Call',
      price: 'Book on Topmate',
      summary:
        'A focused 30-minute sounding board for urgent questions—comparing offers, handling a tough client QBR, troubleshooting an annotation quality dip, or planning your next career move.',
      focusAreas: [
        'Direct second opinion on a high-stakes operational or career decision',
        'Rapid diagnosis of SLA, utilization, or team ramp challenges',
        'Unfiltered advice drawn from 20+ years on the delivery floor',
      ],
      howToPrepare: [
        'Send 2–3 focused questions when booking so we start immediately',
      ],
      deliverables:
        'Clear, candid answers during the call and a crisp set of immediate next steps.',
      bookingUrl: 'https://topmate.io/babloo_jaiswal/2399129',
    },
  ],
  blogPosts: [
    {
      id: 'post-hitl-scale',
      category: 'Data Labeling & AI',
      date: 'LinkedIn Highlight',
      readTime: '4 min read',
      title: 'Scaling HITL Data Labeling from 250 to 700+ Annotators Without Breaking Quality',
      excerpt:
        'Rapid headcount ramps usually destroy annotation accuracy first. Here is the calibration, SOP governance, and queue architecture that lifted quality from 87% to 95% during a 3X scale-up.',
      takeaways: [
        'Lock golden-set calibration benchmarks before doubling annotator seats',
        'Separate onboarding sandboxes from live client queues until accuracy crosses threshold',
        'Tie Team Lead audits directly to edge-case discrepancy patterns instead of random sampling',
      ],
      body: [
        'When an AI or autonomous mobility account triples in headcount within twelve months, traditional BPO ramp playbooks break down fast. Unlike scripted voice queues, semantic annotation and computer vision labeling require consistent spatial judgment across hundreds of annotators working across multiple cities.',
        'The turning point in moving quality from 87% to 95% while cutting Time per Task from 25 minutes to 18 minutes came from treating annotation guidelines as living engineering specs—not static PDFs. Every recurring discrepancy was documented with clear visual rationale, turned into targeted calibration drills, and fed straight back into queue routing.',
        'Combined with structured cross-skilling and daily Power BI visibility at the annotator and reviewer level, utilization climbed from 70% to 88% without sacrificing client SLA commitments.',
      ],
      linkedinPostUrl: LINKEDIN_ACTIVITY_URL,
    },
    {
      id: 'post-hd-mapping',
      category: 'HD Mapping',
      date: 'LinkedIn Highlight',
      readTime: '5 min read',
      title: 'Inside 3D High-Definition Mapping: Why Rare Edge Cases Decide Autonomous Safety',
      excerpt:
        'Clean highway lanes are the easy part of Base and Semantic Maps. Real autonomous navigation reliability is won in occlusions, temporary construction zones, and emergency-vehicle edge cases.',
      takeaways: [
        'Base Maps, Live Maps, and Semantic Maps require distinct QA tolerances and update cadences',
        'Curating anomalous edge cases delivers disproportionately higher model robustness than bulk volume',
        'Tight feedback loops with Model Operations turn raw annotation discrepancies into algorithm gains',
      ],
      body: [
        'Autonomous vehicles rely on far more than road centerlines—they depend on centimeter-level spatial context across lane boundaries, static infrastructure, traffic controls, and dynamic obstacles across 2D and 4D multi-sensor streams.',
        'Across multi-site GIS & Map Operations spanning Kolkata, Visakhapatnam, Bhubaneswar, Ranchi, and New Orleans, the highest-leverage work happens when teams move beyond routine bounding boxes and polygons to systematically curate rare anomalies: partially occluded signs, shifting construction zones, and unpredictable urban intersections.',
        'When operations leaders partner closely with ML teams during QBRs to align annotation rationales with downstream model failures, data operations evolves from a cost center into a genuine AI accuracy engine.',
      ],
      linkedinPostUrl: LINKEDIN_ACTIVITY_URL,
    },
    {
      id: 'post-dla-opportunity',
      category: 'Data Labeling & AI',
      date: 'LinkedIn Highlight',
      readTime: '4 min read',
      title: 'Where the Real Data Labeling & Annotation Opportunities Sit in 2026',
      excerpt:
        'Commodity image tagging is shrinking—while multimodal video validation, AI-generated description auditing, 4D spatial mapping, and Intelligent Document Processing (IDP) are surging.',
      takeaways: [
        'Enterprise buyers now pay for domain-calibrated HITL workflows, not raw seat count',
        'Auditing AI-generated video descriptions and multimodal outputs requires strong analytical SOPs',
        'Delivery leaders who pair Six Sigma QA rigor with AI fluency hold a clear competitive edge',
      ],
      body: [
        'Many founders and BPM operators ask whether automation has ended the data labeling opportunity. On the ground leading 600+ HC pipelines, the opposite is true: simple labeling is automated, while high-judgment Human-in-the-Loop (HITL) evaluation is more critical than ever.',
        'Modern computer vision, autonomous mobility, and generative video models constantly require human experts to review AI-generated descriptions, validate spatial consistency across frames, catch subtle hallucinations, and articulate structured feedback that directly improves model algorithms.',
        'Organizations looking to enter or expand in this space win by building audit-ready governance, transparent Power BI SLA reporting, and trained specialist pods rather than competing on generic low-cost volume.',
      ],
      linkedinPostUrl: LINKEDIN_ACTIVITY_URL,
    },
    {
      id: 'post-powerbi-ops',
      category: 'Operations & Leadership',
      date: 'LinkedIn Highlight',
      readTime: '3 min read',
      title: 'Cutting Manual Operations Reporting Time by 50% with Power BI Governance',
      excerpt:
        'When managers spend half their morning stitching Excel trackers together, they are managing yesterday’s bottlenecks. Here is how live Power BI dashboards transform 600+ HC delivery floors.',
      takeaways: [
        'Track queue aging, TPT variance, calibration drift, and utilization in one unified view',
        'Automate recurring MBR/QBR scorecards to free leaders for floor coaching and client strategy',
        'Surface quality dips by shift and workflow before they threaten contractual SLAs',
      ],
      body: [
        'In high-velocity mapping and annotation environments, deadlines shift daily and queue volumes spike unexpectedly. Relying on static spreadsheets creates a 24-to-48 hour blind spot that hurts both throughput and margin.',
        'By building interactive Power BI governance dashboards directly across labeling queues, audit outcomes, and annotator utilization, our leadership teams cut manual reporting effort by 50%—giving managers back hours every week to focus on coaching, cross-skilling, and proactive bottleneck removal.',
      ],
      linkedinPostUrl: LINKEDIN_ACTIVITY_URL,
    },
    {
      id: 'post-ops-to-ai',
      category: 'Operations & Leadership',
      date: 'LinkedIn Highlight',
      readTime: '4 min read',
      title: 'From Traditional BPM Operations to AI & Data Delivery Leadership: A 20-Year Lens',
      excerpt:
        'How core disciplines from telecom, utility, and blended CX operations—SLA governance, P&L rigor, BCP, and people development—become superpowers in AI data operations.',
      takeaways: [
        'Managing 650+ HC telecom or utility floors builds unmatched muscle for ramp speed and SLA discipline',
        'Combining operational maturity with formal Data Science & AI upskilling bridges business and engineering',
        'Great operations leaders translate client business outcomes into daily frontline clarity',
      ],
      body: [
        'After leading large-scale customer and utility operations across Concentrix, Aegis, Aditya Birla Minacs, and HGS, transitioning into GIS, HD Mapping, and AI Data Labeling showed me how deeply foundational operational excellence matters in modern AI.',
        'Models may be cutting-edge, yet enterprise AI delivery still lives or dies by workforce planning, structured training, clear SOPs, shrinkage control, and transparent client trust. Pairing that operational backbone with formal training in Data Science, Computer Vision, and NLP opens extraordinary leadership paths.',
      ],
      linkedinPostUrl: LINKEDIN_ACTIVITY_URL,
    },
    {
      id: 'post-video-annotation',
      category: 'Data Labeling & AI',
      date: 'LinkedIn Highlight',
      readTime: '4 min read',
      title: 'Auditing AI-Generated Video Descriptions & Object Detection at Enterprise Scale',
      excerpt:
        'What it takes to maintain frame-to-frame consistency across video annotation pipelines and turn human validation notes into actionable model feedback.',
      takeaways: [
        'Frame-level object tracking demands strict rules for temporal consistency and partial occlusions',
        'Reviewer rationale matters as much as the corrected label when feeding signals back to ML teams',
        'Rapid standard adaptation separates resilient annotation teams from brittle workflows',
      ],
      body: [
        'Validating AI-generated video descriptions alongside bounding-box object detection sits at the intersection of computer vision and natural language understanding. Small ambiguities in class labels or temporal phrasing quickly compound across thousands of clips.',
        'High-performing HITL teams maintain tight calibration cycles, clear visual edge-case libraries, and structured feedback channels with project stakeholders so evolving annotation standards roll out across hundreds of annotators in hours rather than weeks.',
      ],
      linkedinPostUrl: LINKEDIN_ACTIVITY_URL,
    },
  ],
  outcomes: [
    {
      id: 'outcome-1',
      name: 'Rohan Deshmukh',
      role: 'Operations Manager — AI Data Services',
      organization: 'Data & Annotation Delivery, Bengaluru',
      sessionType: 'Data Labeling & Annotation Consulting',
      outcomeHeadline: 'Structured QA calibration & cut annotation rework by 31% in 6 weeks',
      quote:
        'Our team was struggling with recurring bounding-box discrepancies during a rapid client ramp. Babloo broke down our SOP gaps, showed us how to run golden-set calibration, and helped redesign our queue audit flow—client QBR scores turned around within the quarter.',
    },
    {
      id: 'outcome-2',
      name: 'Ananya Verma',
      role: 'Senior Delivery Manager',
      organization: 'Global BPM & Tech Operations, Gurugram',
      sessionType: 'Career Transition into AI & Data Ops',
      outcomeHeadline: 'Transitioned from traditional CX ops to AI Data Operations leadership',
      quote:
        'I had 12 years in operations but struggled to position my P&L and SLA background for AI data roles. Babloo helped rewrite my narrative around scale, governance, and analytics—and coached me through the final leadership panel.',
    },
    {
      id: 'outcome-3',
      name: 'Siddharth Kulkarni',
      role: 'Founder & Managing Partner',
      organization: 'Boutique Annotation & GIS Venture, Pune',
      sessionType: 'Data Labeling Opportunity Advisory',
      outcomeHeadline: 'Sharpened RFP pricing & delivery governance to win first enterprise pilot',
      quote:
        'Instead of generic advice, Babloo walked us through real unit economics, utilization benchmarks, and how global AV and CV clients evaluate vendors during audits. That single consulting session saved us months of costly trial and error.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Who is the Data Labeling & Annotation Opportunity Consulting service designed for?',
      answer:
        'It is built for founders, BPO/BPM executives, AI startups, and delivery leaders looking to launch, pitch, or scale data labeling, 2D/4D spatial annotation, 3D HD mapping, or HITL model evaluation operations. We cover opportunity sizing, SOP & QA calibration, workforce scaling, TPT reduction, and SLA/Power BI governance.',
    },
    {
      id: 'faq-2',
      question: 'How do I choose between Consulting and 1:1 Career Mentorship on Topmate?',
      answer:
        'If you represent a business, startup, or delivery team building or optimizing annotation/mapping pipelines, choose the Data Labeling & Annotation Opportunity Consultation or submit an inquiry in the Contact section. If you are an individual professional working on your resume, LinkedIn profile, interview prep, or transition into AI/Operations leadership, book one of the 1:1 career sessions on Topmate.',
    },
    {
      id: 'faq-3',
      question: 'What happens immediately after I book a slot on Topmate?',
      answer:
        'Topmate sends an instant calendar invite and video link along with an intake prompt. Sharing your resume, LinkedIn URL, or operational brief 24 hours beforehand allows me to review your context ahead of time so the entire session focuses on live, actionable solutions.',
    },
    {
      id: 'faq-4',
      question: 'Can I view all of your latest LinkedIn posts and thought leadership?',
      answer:
        'Yes—the Blog & LinkedIn Insights section highlights key themes across HITL data labeling, 3D HD mapping, and Power BI operations governance, and links directly to my live LinkedIn Recent Activity feed so you can read and engage with every post.',
    },
    {
      id: 'faq-5',
      question: 'Do you work with international clients and remote professionals?',
      answer:
        'Yes. Having led multi-site delivery spanning Indian centers and New Orleans (US), I conduct consulting and 1:1 mentorship remotely worldwide with automatic timezone conversion via Topmate.',
    },
  ],
};

const STORAGE_KEY = 'babloo_jaiswal_portfolio_v3';

export function loadSiteConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    const avatarUrl =
      !parsed.avatarUrl || parsed.avatarUrl === LEGACY_PLACEHOLDER_AVATAR_URL
        ? DEFAULT_AVATAR_URL
        : parsed.avatarUrl;

    const normalizedExperience = (
      parsed.experience?.length ? parsed.experience : DEFAULT_SITE_CONFIG.experience
    ).map((item) =>
      item.id === 'exp-wns' && item.period === 'Sep 2024 – Present'
        ? { ...item, period: "Sep 2024 – Nov'26" }
        : item
    );

    const normalizedEmail =
      !parsed.email || parsed.email === 'babloojaiswal2013@gmail.com'
        ? DEFAULT_SITE_CONFIG.email
        : parsed.email;

    const normalizedHeroRole =
      !parsed.heroRoleLine || parsed.heroRoleLine === 'AI Data & Map Ops Leader.'
        ? DEFAULT_SITE_CONFIG.heroRoleLine
        : parsed.heroRoleLine;

    const normalizedRoleTitle =
      !parsed.roleTitle ||
      parsed.roleTitle === 'Sr. Group Manager Operations (AVP) · AI Data & HD Mapping Leader'
        ? DEFAULT_SITE_CONFIG.roleTitle
        : parsed.roleTitle;

    const normalizedKicker =
      !parsed.kicker ||
      parsed.kicker === 'AVP Operations · GIS, Autonomous Mobility & AI Data Labeling Leader'
        ? DEFAULT_SITE_CONFIG.kicker
        : parsed.kicker;

    const normalizedAvailability =
      !parsed.availabilityNote ||
      parsed.availabilityNote === 'Sr. Group Manager Operations (AVP) at WNS · 1:1 Topmate & Advisory Open'
        ? DEFAULT_SITE_CONFIG.availabilityNote
        : parsed.availabilityNote;

    const normalizedSubheadline =
      !parsed.heroSubheadline ||
      parsed.heroSubheadline.startsWith('20+ years spearheading large-scale operations') ||
      parsed.heroSubheadline.startsWith('20+ years leading enterprise global operations')
        ? DEFAULT_SITE_CONFIG.heroSubheadline
        : parsed.heroSubheadline;

    const defaultServiceUrlById = new Map(
      DEFAULT_SITE_CONFIG.services.map((service) => [service.id, service.bookingUrl])
    );

    const normalizedServices = (
      parsed.services?.length ? parsed.services : DEFAULT_SITE_CONFIG.services
    ).map((service) => {
      const updatedUrl = defaultServiceUrlById.get(service.id);
      if (
        updatedUrl &&
        (!service.bookingUrl || service.bookingUrl === 'https://topmate.io/babloo_jaiswal')
      ) {
        return { ...service, bookingUrl: updatedUrl };
      }
      return service;
    });

    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      email: normalizedEmail,
      heroRoleLine: normalizedHeroRole,
      heroSubheadline: normalizedSubheadline,
      roleTitle: normalizedRoleTitle,
      kicker: normalizedKicker,
      availabilityNote: normalizedAvailability,
      avatarUrl,
      cvUrl: parsed.cvUrl || DEFAULT_CV_URL,
      linkedinActivityUrl: parsed.linkedinActivityUrl || LINKEDIN_ACTIVITY_URL,
      metrics: parsed.metrics?.length ? parsed.metrics : DEFAULT_SITE_CONFIG.metrics,
      qualifications: parsed.qualifications?.length
        ? parsed.qualifications
        : DEFAULT_SITE_CONFIG.qualifications,
      experience: normalizedExperience,
      expertiseGroups: parsed.expertiseGroups?.length
        ? parsed.expertiseGroups
        : DEFAULT_SITE_CONFIG.expertiseGroups,
      consultingTracks: parsed.consultingTracks?.length
        ? parsed.consultingTracks
        : DEFAULT_SITE_CONFIG.consultingTracks,
      services: normalizedServices,
      blogPosts: parsed.blogPosts?.length ? parsed.blogPosts : DEFAULT_SITE_CONFIG.blogPosts,
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfig(config: SiteConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetSiteConfig(): SiteConfig {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_SITE_CONFIG;
}
