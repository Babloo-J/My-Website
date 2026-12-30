import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Layers,
  Link2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ConsultingTrack } from '../data/profileData';
import { BusinessIntelligencePage } from './BusinessIntelligencePage';
import { DataLabelingConsultingSection } from './DataLabelingConsultingSection';

export type ConsultingPracticeTab = 'ai' | 'bi';

export const GLOBAL_DATAOPS_LINKEDIN_URL =
  'https://www.linkedin.com/company/global-dataops-delivery-consulting/';
const AI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478165';
const BI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478089';

const GDDC_LOGO_URL =
  '/assets/aistudio/Gemini_Generated_Image_ee0b1b78defeffbc_d3239357.png';
const GDDC_BANNER_URL =
  '/assets/aistudio/Gemini_Generated_Image_b9f967fa6c157025_be50b585.png';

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

type JumpSectionId =
  | 'ai-data-section'
  | 'bi-section'
  | 'industry-dashboards'
  | 'ai-enquiry'
  | 'bi-enquiry';

const JUMP_LINKS: { id: JumpSectionId; label: string }[] = [
  { id: 'ai-data-section', label: 'AI Data Consulting' },
  { id: 'ai-enquiry', label: 'AI Enquiry' },
  { id: 'bi-section', label: 'BI Consulting' },
  { id: 'industry-dashboards', label: '10 Dashboards' },
  { id: 'bi-enquiry', label: 'BI Enquiry' },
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
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [activeJump, setActiveJump] = useState<JumpSectionId>(
    activePractice === 'bi' ? 'bi-section' : 'ai-data-section'
  );

  // Scroll to target section when landing on /consulting/business-intelligence directly
  useEffect(() => {
    const pathname = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (
      activePractice === 'bi' ||
      pathname.includes('business-intelligence') ||
      hash.includes('business-intelligence')
    ) {
      const timer = setTimeout(() => {
        document.getElementById('bi-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
    if (pathname.endsWith('/ai-data') || pathname.endsWith('/ai-data-consulting')) {
      const timer = setTimeout(() => {
        document.getElementById('ai-data-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [activePractice]);

  // Highlight active section in the sticky quick-jump bar while scrolling
  useEffect(() => {
    const elements = JUMP_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveJump(visible[0].target.id as JumpSectionId);
        }
      },
      { rootMargin: '-140px 0px -55% 0px', threshold: [0, 0.15] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToSection = (id: JumpSectionId, practice?: ConsultingPracticeTab) => {
    setActiveJump(id);
    if (practice) {
      onSelectPractice(practice);
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyShareUrl = async () => {
    const shareUrl = `${window.location.origin}/consulting`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-[#050505]">
      {/* Unified Flagship Hero for Global DataOps & Delivery Consulting */}
      <section className="subtle-grid-bg relative overflow-hidden border-b border-white/10 pt-10 pb-14 md:pt-14 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onBackHome();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap transition-colors hover:border-white/35 hover:text-white"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span>Copy Page Link</span>
                  </>
                )}
              </button>

              <a
                href={GLOBAL_DATAOPS_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <span>Company LinkedIn Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Company Banner */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#07111F] shadow-2xl shadow-cyan-950/25">
            <img
              src={GDDC_BANNER_URL}
              alt="Global DataOps & Delivery Consulting — AI Data Operations, HITL Workflows, Fractional BPO Leadership, and Business Intelligence"
              referrerPolicy="no-referrer"
              className="block h-auto w-full object-cover"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-start gap-4 sm:gap-5">
                <img
                  src={GDDC_LOGO_URL}
                  alt="GDDC — Global DataOps & Delivery Consulting logo"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-cyan-400/25 bg-[#081220] object-cover shadow-lg shadow-cyan-950/35 sm:h-20 sm:w-20"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium tracking-wide text-red-400">
                    Consulting Practice · LinkedIn Company
                  </p>

                  <h1
                    className="font-display text-balance mt-1.5 font-bold tracking-tight text-white"
                    style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.25rem)', lineHeight: 1.08 }}
                  >
                    Global DataOps &amp;{' '}
                    <span className="bg-gradient-to-r from-red-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
                      Delivery Consulting.
                    </span>
                  </h1>
                </div>
              </div>

              <p className="mt-5 max-w-[66ch] text-base leading-relaxed text-slate-300 md:text-[17px]">
                Both consulting practices are laid out clearly below—scroll through{' '}
                <strong className="font-semibold text-white">AI Data Consulting</strong> and{' '}
                <strong className="font-semibold text-white">
                  Business Intelligence Consulting
                </strong>
                , or use the quick-jump links to skip directly to what you need.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <a
                href="#ai-enquiry"
                onClick={(event) => {
                  event.preventDefault();
                  jumpToSection('ai-enquiry', 'ai');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
              >
                <span>Send an Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={AI_TOPMATE_BOOKING_URL}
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

          {/* Clear At-a-Glance Overview Cards (Both practices visible — click simply jumps down) */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <a
              href="#ai-data-section"
              onClick={(e) => {
                e.preventDefault();
                jumpToSection('ai-data-section', 'ai');
              }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0C0F] p-6 transition-colors duration-150 hover:border-red-500/50 md:p-7"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-600/15 text-red-400">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-red-400">Section 01</p>
                    <h2 className="font-display text-xl font-bold text-white">
                      AI Data Consulting
                    </h2>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                    <span>2D/3D/4D Computer Vision &amp; 3D HD Mapping setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                    <span>HITL quality calibration pipelines &amp; SOP architecture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                    <span>Multi-site scaling, pricing models &amp; SLA governance</span>
                  </li>
                </ul>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 transition-colors group-hover:text-red-300">
                <span>Jump to AI Data Consulting</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>

            <a
              href="#bi-section"
              onClick={(e) => {
                e.preventDefault();
                jumpToSection('bi-section', 'bi');
              }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0C0F] p-6 transition-colors duration-150 hover:border-cyan-400/50 md:p-7"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-400">
                    <BarChart3 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-cyan-400">Section 02</p>
                    <h2 className="font-display text-xl font-bold text-white">
                      Business Intelligence Consulting
                    </h2>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>Power BI, Tableau &amp; Looker dashboard builds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>10 cross-industry executive dashboard previews</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>DAX/LookML cleanup, audits &amp; platform comparison</span>
                  </li>
                </ul>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 transition-colors group-hover:text-cyan-300">
                <span>Jump to Business Intelligence</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Slim Sticky Quick-Jump Bar */}
      <div className="sticky top-[72px] z-30 border-b border-white/10 bg-[#050505]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 overflow-x-auto px-6 py-2.5">
          <nav
            aria-label="Consulting page sections"
            className="flex items-center gap-1.5"
          >
            {JUMP_LINKS.map((link) => {
              const isActive = activeJump === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() =>
                    jumpToSection(
                      link.id,
                      link.id === 'bi-section' ||
                        link.id === 'industry-dashboards' ||
                        link.id === 'bi-enquiry'
                        ? 'bi'
                        : 'ai'
                    )
                  }
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <span className="hidden text-[11px] font-medium text-slate-500 whitespace-nowrap lg:inline">
            Scroll to explore both practices
          </span>
        </div>
      </div>

      {/* SECTION 01: AI Data Consulting (Always Visible) */}
      <div id="ai-data-section" className="scroll-mt-[132px] bg-[#050505] pt-14 md:pt-18">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-red-400">01 · AI Data Consulting</p>
            <h2
              className="font-display text-balance mt-2 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Data Labeling, 2D/3D/4D CV &amp; 3D HD Mapping
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              End-to-end advisory for founders, AI product teams, and delivery leaders building
              high-accuracy annotation and Human-in-the-Loop (HITL) operations.
            </p>
          </div>

          <a
            href={AI_TOPMATE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
          >
            <span>Book AI Advisory Call</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <DataLabelingConsultingSection
          tracks={tracks}
          email={email}
          topmateUrl={topmateUrl}
          hideHeader
        />
      </div>

      {/* SECTION 02: Business Intelligence Consulting (Always Visible) */}
      <div
        id="bi-section"
        className="scroll-mt-[132px] border-t border-white/10 bg-[#08080B] pt-16 md:pt-22"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-400">
              02 · Business Intelligence Consulting
            </p>
            <h2
              className="font-display text-balance mt-2 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Decision-Ready Dashboards Across Power BI, Tableau &amp; Looker
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Turn raw CRM, ERP, SLA, and workforce data into executive reporting suites that cut
              manual effort by up to 50%—complete with 10 cross-industry dashboard previews below.
            </p>
          </div>

          <a
            href={BI_TOPMATE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
          >
            <span>Book BI Session</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <BusinessIntelligencePage
          email={email}
          topmateUrl={topmateUrl}
          onBackHome={onBackHome}
          embedded
        />
      </div>
    </div>
  );
}
