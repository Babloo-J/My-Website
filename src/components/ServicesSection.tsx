import { ArrowUpRight, Check, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useState } from 'react';
import { ServiceCategory, TopmateService } from '../data/profileData';

interface ServicesSectionProps {
  services: TopmateService[];
  topmateUrl: string;
  onSelectService: (service: TopmateService) => void;
}

type FilterOption = 'All Sessions' | ServiceCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Sessions',
  'Career & Resume',
  'Interview Prep',
  'Strategy & Advisory',
];

export function ServicesSection({
  services,
  topmateUrl,
  onSelectService,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Sessions');
  const [expandedPrepId, setExpandedPrepId] = useState<string | null>(null);

  const visibleServices =
    activeFilter === 'All Sessions'
      ? services
      : services.filter((service) => service.category === activeFilter);

  const togglePrep = (id: string) => {
    setExpandedPrepId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="bg-[#050505] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header + Functional Segmented Category Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">Career Mentorship</p>
            <h2
              className="font-display text-balance mt-3 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', lineHeight: 1.15 }}
            >
              Featured 1:1 Mentorship Sessions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Select the session that aligns with your most immediate career goal. Book directly on
              Topmate with instant calendar confirmation.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter Topmate sessions by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D11] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Resume Templates & Editor Banner inside Career Mentorship */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D0D11] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-red-400">Self-Serve Tool</p>
            <h3 className="font-display mt-0.5 text-base font-bold text-white md:text-lg">
              Resume Templates &amp; Online Editor
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Build, polish, and customize your resume online before booking a 1:1 review session.
            </p>
          </div>

          <a
            href="https://resumetemplates.babloojaiswal.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
          >
            <span>Open Resume Editor</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 2-Column Dark Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleServices.map((service) => {
            const isPrepExpanded = expandedPrepId === service.id;
            const isInternalAnchor = service.bookingUrl.startsWith('#');
            const resolvedHref = isInternalAnchor
              ? service.bookingUrl
              : service.bookingUrl || topmateUrl;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0C0C0F] p-6 transition-colors duration-150 hover:border-red-500/40 md:p-8"
              >
                <div>
                  {/* Unboxed Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <div className="flex flex-wrap items-center gap-2 font-medium">
                      <span className="tabular-nums font-semibold text-red-400">
                        {service.index}
                      </span>
                      <span>{service.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{service.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.format}</span>
                    </div>

                    <span className="tabular-nums font-semibold text-white">{service.price}</span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="font-display mt-3.5 text-xl font-bold text-white md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.summary}</p>
                  {service.id === 'resume-review' && (
                    <a
                      href="https://resumetemplates.babloojaiswal.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-400 transition-colors hover:text-red-300"
                    >
                      <span>Open Resume Templates &amp; Editor</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {/* Focus Areas */}
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.focusAreas.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Collapsible Preparation & Deliverables */}
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => togglePrep(service.id)}
                      aria-expanded={isPrepExpanded}
                      className="flex min-h-[40px] w-full items-center justify-between text-left text-xs font-semibold text-slate-300 transition-colors hover:text-red-400"
                    >
                      <span>How to Prepare &amp; What You Receive</span>
                      {isPrepExpanded ? (
                        <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    {isPrepExpanded && (
                      <div className="mt-3 space-y-4 pb-1 text-xs leading-relaxed text-slate-400">
                        <div>
                          <p className="font-semibold text-white">Before the call</p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4">
                            {service.howToPrepare.map((prep) => (
                              <li key={prep}>{prep}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-white">What you walk away with</p>
                          <p className="mt-1">{service.deliverables}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <a
                    href={resolvedHref}
                    target={isInternalAnchor ? undefined : '_blank'}
                    rel={isInternalAnchor ? undefined : 'noopener noreferrer'}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500"
                  >
                    <span>{isInternalAnchor ? 'Request Custom Plan' : 'Book on Topmate'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors duration-150 hover:border-white/35 hover:text-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Prep Checklist</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Direct Topmate & Resume Templates Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-sm text-slate-400">
            Want to browse live availability, priority DMs, or edit your resume directly online?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://resumetemplates.babloojaiswal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white/35 hover:bg-white/[0.07]"
            >
              <span>Resume Templates</span>
              <ArrowUpRight className="h-4 w-4 text-red-400" aria-hidden="true" />
            </a>
            <a
              href={topmateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-red-400 whitespace-nowrap hover:text-red-300"
            >
              <span>View All Career Mentorship Sessions</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
