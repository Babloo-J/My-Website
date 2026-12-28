import { ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Layers } from 'lucide-react';
import { ConsultingTrack } from '../data/profileData';
import { BusinessIntelligencePage } from './BusinessIntelligencePage';
import { DataLabelingConsultingSection } from './DataLabelingConsultingSection';

export type ConsultingPracticeTab = 'ai' | 'bi';

export const GLOBAL_DATAOPS_LINKEDIN_URL =
  'https://www.linkedin.com/company/global-dataops-delivery-consulting/';
const AI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478165';
const BI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478089';

const COMBINED_PROOF_METRICS = [
  {
    value: '600–700+ HC',
    label: 'Global Delivery Scale',
    context: 'Multi-site AI Data & Ops teams',
  },
  {
    value: '87% → 95%',
    label: 'Quality Accuracy Lift',
    context: 'HITL calibration pipelines & SOPs',
  },
  {
    value: '50%',
    label: 'Faster BI Reporting',
    context: 'Automated KPI & SLA dashboards',
  },
  {
    value: '3 BI Stacks',
    label: 'Enterprise Analytics',
    context: 'Power BI, Tableau & Looker',
  },
];

interface GlobalDataOpsConsultingPageProps {
  activePractice: ConsultingPracticeTab;
  tracks: ConsultingTrack[];
  email: string;
  topmateUrl: string;
  onSelectPractice: (tab: ConsultingPracticeTab) => void;
  onBackHome: () => void;
}

export function GlobalDataOpsConsultingPage({
  activePractice,
  tracks,
  email,
  topmateUrl,
  onSelectPractice,
  onBackHome,
}: GlobalDataOpsConsultingPageProps) {
  const activeBookingUrl =
    activePractice === 'bi' ? BI_TOPMATE_BOOKING_URL : AI_TOPMATE_BOOKING_URL;
  const activeEnquiryAnchor = activePractice === 'bi' ? 'bi-enquiry' : 'ai-enquiry';

  return (
    <div className="min-h-[85vh] bg-[#050505]">
      {/* Unified Flagship Hero for Global DataOps & Delivery Consulting */}
      <section className="subtle-grid-bg relative overflow-hidden border-b border-white/10 pt-10 pb-14 md:pt-14 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                onBackHome();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>

            <a
              href={GLOBAL_DATAOPS_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap transition-colors hover:border-red-500/50 hover:text-white"
            >
              <span>Company LinkedIn Page</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium tracking-wide text-red-400">
                Consulting Practice · LinkedIn Company
              </p>

              <h1
                className="font-display text-balance mt-3 font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.6rem)', lineHeight: 1.07 }}
              >
                Global DataOps &amp;{' '}
                <span className="bg-gradient-to-r from-red-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
                  Delivery Consulting.
                </span>
              </h1>

              <p className="mt-5 max-w-[66ch] text-base leading-relaxed text-slate-300 md:text-[17px]">
                Two specialized advisory practices under one roof—scaling 2D/3D/4D AI data labeling
                and 3D HD mapping operations alongside decision-ready Power BI, Tableau, and Looker
                executive dashboards.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={`#${activeEnquiryAnchor}`}
                onClick={(event) => {
                  event.preventDefault();
                  document
                    .getElementById(activeEnquiryAnchor)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
              >
                <span>Send an Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={activeBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.07]"
              >
                <span>Book Advisory Call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4-Column Unified Proof Strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0C0C0F] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {COMBINED_PROOF_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between px-6 py-5 sm:border-b sm:border-white/10 lg:border-b-0"
              >
                <span className="font-display tabular-nums text-2xl font-bold text-white md:text-3xl">
                  {metric.value}
                </span>
                <div className="mt-2">
                  <p className="text-sm font-semibold text-slate-200">{metric.label}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{metric.context}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Practice Switcher Cards */}
          <div
            role="tablist"
            aria-label="Select consulting practice"
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePractice === 'ai'}
              onClick={() => onSelectPractice('ai')}
              className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-150 md:p-6 ${
                activePractice === 'ai'
                  ? 'border-red-500/70 bg-red-600/10'
                  : 'border-white/10 bg-[#0C0C0F] hover:border-white/25 hover:bg-white/[0.03]'
              }`}
            >
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  activePractice === 'ai'
                    ? 'border-red-500/50 bg-red-600 text-white'
                    : 'border-white/10 bg-[#141418] text-red-400 group-hover:border-red-500/40'
                }`}
              >
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-red-400">Practice 01</p>
                <h2 className="font-display mt-0.5 text-lg font-bold text-white">
                  AI Data Consulting
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  2D/3D/4D data labeling, 3D HD mapping, HITL quality calibration pipelines, and
                  multi-site delivery scaling.
                </p>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activePractice === 'bi'}
              onClick={() => onSelectPractice('bi')}
              className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-150 md:p-6 ${
                activePractice === 'bi'
                  ? 'border-red-500/70 bg-red-600/10'
                  : 'border-white/10 bg-[#0C0C0F] hover:border-white/25 hover:bg-white/[0.03]'
              }`}
            >
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  activePractice === 'bi'
                    ? 'border-red-500/50 bg-red-600 text-white'
                    : 'border-white/10 bg-[#141418] text-red-400 group-hover:border-red-500/40'
                }`}
              >
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-red-400">Practice 02</p>
                <h2 className="font-display mt-0.5 text-lg font-bold text-white">
                  Business Intelligence Consulting
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  Power BI, Tableau &amp; Looker offerings, 10 cross-industry dashboard previews,
                  and custom KPI governance.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Active Practice Content */}
      {activePractice === 'ai' ? (
        <DataLabelingConsultingSection
          tracks={tracks}
          email={email}
          topmateUrl={topmateUrl}
          hideHeader
        />
      ) : (
        <BusinessIntelligencePage
          email={email}
          topmateUrl={topmateUrl}
          onBackHome={onBackHome}
          embedded
        />
      )}
    </div>
  );
}
