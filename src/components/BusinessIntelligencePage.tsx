import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Mail,
  Maximize2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BI_ADDITIONAL_DASHBOARD,
  BI_COMPARISON_ROWS,
  BI_ENQUIRY_OPTIONS,
  BI_INDUSTRY_DASHBOARDS,
  BI_OFFERINGS,
  BI_PROOF_METRICS,
  BIIndustryDashboard,
  BIOffering,
  BIPlatformId,
} from '../data/biConsultingData';
import { BIIndustryMarquee } from './BIIndustryMarquee';

interface LightboxPreviewItem {
  eyebrow: string;
  dashboardTitle: string;
  imageUrl: string;
  imageAlt: string;
  caption: string;
  enquiryLabel: string;
  enquiryValue: string;
}

interface BusinessIntelligencePageProps {
  email: string;
  topmateUrl: string;
  onBackHome: () => void;
  embedded?: boolean;
}

const BI_TOPMATE_BOOKING_URL = 'https://topmate.io/babloo_jaiswal/2478089';

type PlatformFilter = 'all' | BIPlatformId;

const PLATFORM_TABS: { id: PlatformFilter; label: string }[] = [
  { id: 'all', label: 'All Platforms (3)' },
  { id: 'power-bi', label: 'Power BI' },
  { id: 'tableau', label: 'Tableau' },
  { id: 'looker', label: 'Looker' },
];

function DashboardPreview({
  offering,
  onExpand,
}: {
  offering: BIOffering;
  onExpand: (offering: BIOffering) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-full flex-col justify-between">
      <button
        type="button"
        onClick={() => onExpand(offering)}
        aria-label={`Expand ${offering.title} sample dashboard screenshot`}
        className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#101217] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {!failed ? (
            <img
              src={offering.imageUrl}
              alt={offering.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14171F] to-[#0A0B0E] p-8 text-center">
              <BarChart3 className="h-10 w-10 text-red-400" aria-hidden="true" />
              <p className="font-display mt-3 text-lg font-semibold text-white">
                {offering.dashboardTitle}
              </p>
              <p className="mt-1 text-xs text-slate-400">{offering.platformName}</p>
            </div>
          )}

          {/* Subtle bottom-right expand affordance on hover/focus */}
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-opacity duration-150 group-hover:bg-red-600">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Expand Preview</span>
          </span>
        </div>
      </button>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>{offering.dashboardTitle}</span>
        <span>{offering.dashboardCaption}</span>
      </div>
    </div>
  );
}

export function BusinessIntelligencePage({
  email: contactEmail,
  topmateUrl,
  onBackHome,
  embedded = false,
}: BusinessIntelligencePageProps) {
  const [activeFilter, setActiveFilter] = useState<PlatformFilter>('all');
  const [lightboxItem, setLightboxItem] = useState<LightboxPreviewItem | null>(null);

  const openOfferingLightbox = (offering: BIOffering) => {
    setLightboxItem({
      eyebrow: `${offering.platformName} · Sample Dashboard Preview`,
      dashboardTitle: offering.dashboardTitle,
      imageUrl: offering.imageUrl,
      imageAlt: offering.imageAlt,
      caption:
        'Illustrative layout demonstrating KPI hierarchy, visual density, and drill-down design.',
      enquiryLabel: `Enquire About ${offering.title}`,
      enquiryValue: offering.title,
    });
  };

  const openIndustryLightbox = (dashboard: BIIndustryDashboard) => {
    setLightboxItem({
      eyebrow: `${dashboard.industry} · ${dashboard.platformName}`,
      dashboardTitle: dashboard.dashboardTitle,
      imageUrl: dashboard.imageUrl,
      imageAlt: dashboard.imageAlt,
      caption: `${dashboard.description} Key KPIs: ${dashboard.keyMetrics.join(' · ')}.`,
      enquiryLabel: `Request ${dashboard.industry} Dashboard`,
      enquiryValue: dashboard.enquiryValue,
    });
  };

  // Enquiry Form State
  const [selectedService, setSelectedService] = useState<string>(BI_ENQUIRY_OPTIONS[0]);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const recipientEmail = (contactEmail || 'connectme@babloojaiswal.com').trim();
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'handoff' | 'error';
    text: string;
    subject?: string;
    body?: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const visibleOfferings =
    activeFilter === 'all'
      ? BI_OFFERINGS
      : BI_OFFERINGS.filter((item) => item.id === activeFilter);

  const handleEnquireForOffering = (offeringTitle: string) => {
    setSelectedService(offeringTitle);
    setFeedback(null);
    document.getElementById('bi-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  async function handleCopyEnquiry(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setCopied(false);
    setFeedback(null);

    const enquirySubject = `Business Intelligence Consulting Enquiry — ${selectedService}`;
    const formattedMessage = [
      `Requested Offering: ${selectedService}`,
      company.trim() ? `Company / Role: ${company.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    const fullEmailBody = [
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      company.trim() ? `Company / Role: ${company.trim()}` : null,
      `Offering: ${selectedService}`,
      '',
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          phone: phone.trim(),
          message: formattedMessage,
          subject: enquirySubject,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const result = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok) {
        setFeedback({
          type: 'success',
          text: `Thank you, ${name.trim()}. Your ${selectedService} enquiry has been sent to ${result?.to || recipientEmail}.`,
        });
        setName('');
        setSenderEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
        return;
      }

      // If SMTP isn't configured yet or server route isn't reachable, present a clean direct email handoff
      if (response.status === 503 || response.status === 404 || result?.code === 'SMTP_NOT_CONFIGURED') {
        setFeedback({
          type: 'handoff',
          text: `Your enquiry for ${selectedService} is ready to send directly to ${recipientEmail}. Click below to open your pre-filled email or copy the details.`,
          subject: enquirySubject,
          body: fullEmailBody,
        });
        return;
      }

      throw new Error(
        result?.error ||
          `Unable to deliver your enquiry automatically right now. Please send it directly to ${recipientEmail}.`
      );
    } catch (error) {
      // Network error or non-JSON proxy response — still offer clean direct handoff to connectme@babloojaiswal.com
      const messageText =
        error instanceof Error && error.message && !error.message.includes('fetch')
          ? error.message
          : `Your enquiry for ${selectedService} is ready to send directly to ${recipientEmail}.`;
      setFeedback({
        type: 'handoff',
        text: messageText,
        subject: enquirySubject,
        body: fullEmailBody,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={embedded ? 'bg-[#050505]' : 'min-h-[85vh] bg-[#050505]'}>
      {/* Hero Section (omitted when embedded inside Global DataOps & Delivery Consulting) */}
      {!embedded && (
        <section className="subtle-grid-bg relative overflow-hidden border-b border-white/10 pt-10 pb-16 md:pt-14 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]"
          />

          <div className="relative mx-auto max-w-[1200px] px-6">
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

            <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium tracking-wide text-red-400">
                  Business Intelligence &amp; Analytics Advisory
                </p>

                <h1
                  className="font-display text-balance mt-3 font-bold tracking-tight text-white"
                  style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)', lineHeight: 1.07 }}
                >
                  Decision-Ready Dashboards Across{' '}
                  <span className="bg-gradient-to-r from-red-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
                    Power BI, Tableau &amp; Looker.
                  </span>
                </h1>

                <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-300 md:text-[17px]">
                  Built from 20+ years running high-accountability operations floors—turning raw CRM,
                  ERP, SLA, and workforce data into executive reporting systems that cut manual effort
                  by half and keep leadership aligned on real metrics.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href="#bi-enquiry"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById('bi-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
                >
                  <span>Send a BI Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={BI_TOPMATE_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.07]"
                >
                  <span>Book a Session</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Full-Width 4-Column Proof Strip */}
            <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0C0C0F] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {BI_PROOF_METRICS.map((metric) => (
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
          </div>
        </section>
      )}

      {/* Consulting Offerings & Dashboard Screenshots */}
      <section id="bi-offerings" className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">Core BI Practice</p>
            <h2
              className="font-display text-balance mt-2 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', lineHeight: 1.15 }}
            >
              Consulting Offerings &amp; Dashboard Previews
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Select a platform to focus or review all three capabilities below—each paired with a
              sample executive dashboard preview you can expand in full screen.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter Business Intelligence platforms"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D11] p-1"
          >
            {PLATFORM_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacked Editorial Offering Blocks */}
        <div className="mt-12 space-y-12">
          {visibleOfferings.map((offering, idx) => {
            const imageOnLeft = idx % 2 === 1;
            return (
              <article
                key={offering.id}
                className="rounded-2xl border border-white/10 bg-[#0D0D11] p-6 md:p-9"
              >
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Text & Deliverables Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                        <span className="font-display tabular-nums text-red-400">
                          {offering.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{offering.platformName}</span>
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold text-white md:text-[28px]">
                        {offering.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-slate-300">{offering.tagline}</p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-400">
                        {offering.summary}
                      </p>

                      <p className="mt-4 text-xs text-slate-400">
                        <span className="font-semibold text-slate-200">Designed for:</span>{' '}
                        {offering.audience}
                      </p>

                      {/* Deliverables List */}
                      <div className="mt-6 border-t border-white/10 pt-5">
                        <h4 className="font-display text-xs font-semibold tracking-wide text-slate-200">
                          What You Get
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {offering.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-snug text-slate-300"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Key Metrics Modeled (quiet unboxed text separated by middots) */}
                      <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                        <span className="font-semibold text-slate-200">Typical KPIs:</span>{' '}
                        {offering.metricsModeled.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <span className="text-xs text-slate-400">{offering.typicalEngagement}</span>

                      <button
                        type="button"
                        onClick={() => handleEnquireForOffering(offering.title)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
                      >
                        <span>Enquire for {offering.platformName.replace('Microsoft ', '').replace('Google Cloud ', '')}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Screenshot Showcase Column */}
                  <div
                    className={`lg:col-span-7 ${imageOnLeft ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <DashboardPreview
                      offering={offering}
                      onExpand={openOfferingLightbox}
                    />
                  </div>
                </div>
              </article>
            );
          })}

          {/* 4th Additional Sample Dashboard Showcase */}
          <article className="rounded-2xl border border-white/10 bg-[#0D0D11] p-6 md:p-9">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <DashboardPreview
                  offering={BI_ADDITIONAL_DASHBOARD}
                  onExpand={openOfferingLightbox}
                />
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="font-display tabular-nums text-red-400">
                      {BI_ADDITIONAL_DASHBOARD.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Additional Dashboard Sample</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold text-white md:text-[26px]">
                    {BI_ADDITIONAL_DASHBOARD.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-300">
                    {BI_ADDITIONAL_DASHBOARD.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {BI_ADDITIONAL_DASHBOARD.summary}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <h4 className="font-display text-xs font-semibold tracking-wide text-slate-200">
                      Key Operational Views Included
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {BI_ADDITIONAL_DASHBOARD.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-slate-300"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                    <span className="font-semibold text-slate-200">Typical KPIs:</span>{' '}
                    {BI_ADDITIONAL_DASHBOARD.metricsModeled.join(' · ')}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-400">
                    {BI_ADDITIONAL_DASHBOARD.typicalEngagement}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleEnquireForOffering('Multi-Platform BI Advisory')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
                  >
                    <span>Request Similar Build</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Cross-Industry Continuous Marquee & Filterable Gallery (10 Dashboards) */}
      <BIIndustryMarquee
        dashboards={BI_INDUSTRY_DASHBOARDS}
        onSelectDashboard={openIndustryLightbox}
      />

      {/* Platform Comparison Matrix */}
      <section className="border-t border-white/10 bg-[#050505] py-16 md:py-22">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">Platform Guide</p>
            <h2
              className="font-display text-balance mt-2 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', lineHeight: 1.15 }}
            >
              Choosing the Right BI Stack
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
              A concise comparison to align your data ecosystem, reporting goals, and delivery
              timeline before kicking off implementation.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D0D11]">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold text-slate-300">
                  <th className="px-6 py-4">Dimension</th>
                  <th className="px-6 py-4 text-white">Power BI</th>
                  <th className="px-6 py-4 text-white">Tableau</th>
                  <th className="px-6 py-4 text-white">Looker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                {BI_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.criterion}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-200 whitespace-nowrap">
                      {row.criterion}
                    </td>
                    <td className="px-6 py-4 tabular-nums">{row.powerBi}</td>
                    <td className="px-6 py-4 tabular-nums">{row.tableau}</td>
                    <td className="px-6 py-4 tabular-nums">{row.looker}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dedicated BI Enquiry Section */}
      <section id="bi-enquiry" className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-red-400">Start a Conversation</p>
              <h2
                className="font-display text-balance mt-2 font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
              >
                Send a Business Intelligence Enquiry
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Share which platform you use—or what reporting bottleneck you want to eliminate.
                You will receive a practical response covering scope, recommended architecture, and
                next steps.
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>New dashboard builds &amp; executive KPI suites</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>Slow workbook audits, DAX/LookML cleanup &amp; automation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>Migration across Excel, Power BI, Tableau &amp; Looker</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-sm text-slate-400">
              <p>
                Direct Email:{' '}
                <a
                  href={`mailto:${recipientEmail}?subject=${encodeURIComponent(
                    `Business Intelligence Consulting Enquiry — ${selectedService}`
                  )}`}
                  className="font-medium text-white underline decoration-white/20 underline-offset-4 transition-colors hover:text-red-400 hover:decoration-red-400"
                >
                  {recipientEmail}
                </a>
              </p>
              <p>
                Prefer a live call first?{' '}
                <a
                  href={BI_TOPMATE_BOOKING_URL || topmateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-red-400 transition-colors hover:text-red-300"
                >
                  Book a 1:1 discovery slot on Topmate
                </a>
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-white/10 bg-[#0D0D11] p-6 md:p-8 lg:col-span-7"
          >
            {/* Platform Selection */}
            <div>
              <label
                htmlFor="bi-service"
                className="block text-xs font-semibold text-slate-300"
              >
                BI Offering
              </label>
              <select
                id="bi-service"
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-red-500"
              >
                {BI_ENQUIRY_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#0D0D11] text-white">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bi-name"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Full Name *
                </label>
                <input
                  id="bi-name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="bi-email"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Work Email *
                </label>
                <input
                  id="bi-email"
                  required
                  type="email"
                  value={senderEmail}
                  onChange={(event) => setSenderEmail(event.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bi-phone"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Phone (Optional)
                </label>
                <input
                  id="bi-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+91 98XXXXXX10"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="bi-company"
                  className="block text-xs font-semibold text-slate-300"
                >
                  Company / Role (Optional)
                </label>
                <input
                  id="bi-company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  placeholder="e.g. Ops Head, Acme Logistics"
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="bi-message"
                className="block text-xs font-semibold text-slate-300"
              >
                Project Scope &amp; Reporting Goals *
              </label>
              <textarea
                id="bi-message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell us about your current data sources, target KPIs, number of dashboards, or timeline..."
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#07070A] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-slate-500 outline-none transition-colors focus:border-red-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500 disabled:opacity-60"
                >
                  <span>{sending ? 'Sending Enquiry…' : 'Send BI Enquiry'}</span>
                  {!sending && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>

                <a
                  href={BI_TOPMATE_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span>Book a Session</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <span className="text-xs text-slate-500">Mapped to {recipientEmail}</span>
            </div>

            {feedback && (
              <div
                role="status"
                className={`rounded-xl border p-4 text-sm leading-relaxed ${
                  feedback.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                    : feedback.type === 'handoff'
                      ? 'border-white/15 bg-[#07070A] text-slate-200'
                      : 'border-red-500/30 bg-red-500/10 text-red-200'
                }`}
              >
                <p>{feedback.text}</p>
                {feedback.type !== 'success' && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${recipientEmail}?subject=${encodeURIComponent(
                        feedback.subject ||
                          `Business Intelligence Consulting Enquiry — ${selectedService}`
                      )}&body=${encodeURIComponent(
                        feedback.body ||
                          `Name: ${name}\nEmail: ${senderEmail}\nPhone: ${phone}\nCompany: ${company}\n\n${message}`
                      )}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email {recipientEmail}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyEnquiry(
                          `To: ${recipientEmail}\nSubject: ${
                            feedback.subject ||
                            `Business Intelligence Consulting Enquiry — ${selectedService}`
                          }\n\n${
                            feedback.body ||
                            `Name: ${name}\nEmail: ${senderEmail}\nPhone: ${phone}\nCompany: ${company}\n\n${message}`
                          }`
                        )
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-white/35"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied Details</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Enquiry Details</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Fullscreen Dashboard Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bi-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs md:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D11] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-xs font-medium text-red-400">{lightboxItem.eyebrow}</p>
                <h3
                  id="bi-lightbox-title"
                  className="font-display mt-0.5 text-lg font-bold text-white"
                >
                  {lightboxItem.dashboardTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close dashboard preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-[#050507] p-3 md:p-5">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
              <p className="max-w-3xl text-xs leading-relaxed text-slate-400">
                {lightboxItem.caption}
              </p>

              <button
                type="button"
                onClick={() => {
                  const target = lightboxItem.enquiryValue;
                  setLightboxItem(null);
                  handleEnquireForOffering(target);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-red-500"
              >
                <span>{lightboxItem.enquiryLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
