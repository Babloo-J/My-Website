import { BarChart3, LayoutGrid, Maximize2, Pause, Play, Rows3 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BIIndustryDashboard } from '../data/biConsultingData';

interface BIIndustryMarqueeProps {
  dashboards: BIIndustryDashboard[];
  onSelectDashboard: (dashboard: BIIndustryDashboard) => void;
}

type ViewMode = 'marquee' | 'grid';

const PLATFORM_FILTERS = ['All', 'Power BI', 'Tableau', 'Looker', 'Multi-Platform'] as const;

function MarqueeDashboardCard({
  dashboard,
  onSelect,
  className = '',
}: {
  dashboard: BIIndustryDashboard;
  onSelect: (dashboard: BIIndustryDashboard) => void;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(dashboard)}
      aria-label={`Inspect ${dashboard.industry} — ${dashboard.dashboardTitle} dashboard`}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D11] text-left transition-colors duration-200 hover:border-red-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 ${className}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#101217]">
        {!failed ? (
          <img
            src={dashboard.imageUrl}
            alt={dashboard.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14171F] to-[#0A0B0E] p-6 text-center">
            <BarChart3 className="h-8 w-8 text-red-400" aria-hidden="true" />
            <p className="font-display mt-2 text-sm font-semibold text-white">
              {dashboard.dashboardTitle}
            </p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-90"
        />

        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/75 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-all duration-200 group-hover:opacity-100 group-hover:bg-red-600 group-focus-visible:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium">
            <span className="text-red-400">{dashboard.industry}</span>
            <span className="text-slate-400">{dashboard.platformName}</span>
          </div>
          <h3 className="font-display mt-1.5 text-base font-bold text-white transition-colors group-hover:text-red-50 sm:text-[17px]">
            {dashboard.dashboardTitle}
          </h3>
        </div>

        <p className="mt-2.5 truncate border-t border-white/10 pt-2.5 text-xs text-slate-400">
          {dashboard.keyMetrics.join(' · ')}
        </p>
      </div>
    </button>
  );
}

export function BIIndustryMarquee({
  dashboards,
  onSelectDashboard,
}: BIIndustryMarqueeProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('marquee');
  const [paused, setPaused] = useState(false);
  const [platformFilter, setPlatformFilter] = useState<string>('All');

  const rowOne = useMemo(() => {
    const items = dashboards.filter((item) => item.row === 1);
    return [...items, ...items];
  }, [dashboards]);

  const rowTwo = useMemo(() => {
    const items = dashboards.filter((item) => item.row === 2);
    return [...items, ...items];
  }, [dashboards]);

  const filteredGrid = useMemo(() => {
    if (platformFilter === 'All') return dashboards;
    return dashboards.filter((item) => item.platformName === platformFilter);
  }, [dashboards, platformFilter]);

  return (
    <section
      id="industry-dashboards"
      className="relative overflow-hidden border-t border-white/10 bg-[#08080B] py-16 md:py-24"
    >
      {/* Header & Controls */}
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">Cross-Industry Gallery</p>
            <h2
              className="font-display text-balance mt-2 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)', lineHeight: 1.14 }}
            >
              Sample Dashboards Across Industries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
              10 representative executive views spanning Healthcare, Supply Chain, Retail, BFSI,
              Manufacturing, HR, SaaS, and Operations. Hover to pause or click any screen to inspect
              full size.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {viewMode === 'marquee' && (
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-pressed={paused}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0D0D11] px-3.5 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:text-white"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span>Resume Reel</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span>Pause Reel</span>
                  </>
                )}
              </button>
            )}

            <div
              role="group"
              aria-label="Gallery view mode"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0D0D11] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('marquee')}
                aria-pressed={viewMode === 'marquee'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  viewMode === 'marquee'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Marquee</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Browse All (10)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Mode: Dual Opposing Edge-to-Edge Tracks */}
      {viewMode === 'marquee' ? (
        <div
          className={`bi-marquee-track relative mt-10 space-y-5 overflow-hidden ${
            paused ? 'bi-marquee-paused' : ''
          }`}
        >
          {/* Left & Right edge fades blending into #08080B */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#08080B] to-transparent sm:w-20 lg:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#08080B] to-transparent sm:w-20 lg:w-28"
          />

          {/* Row 1: Scrolling Left */}
          <div className="overflow-x-auto sm:overflow-hidden">
            <div className="animate-bi-marquee gap-5 px-2.5">
              {rowOne.map((dashboard, idx) => (
                <MarqueeDashboardCard
                  key={`r1-${dashboard.id}-${idx}`}
                  dashboard={dashboard}
                  onSelect={onSelectDashboard}
                  className="w-[310px] shrink-0 sm:w-[380px] lg:w-[430px]"
                />
              ))}
            </div>
          </div>

          {/* Row 2: Scrolling Right */}
          <div className="overflow-x-auto sm:overflow-hidden">
            <div className="animate-bi-marquee-reverse gap-5 px-2.5">
              {rowTwo.map((dashboard, idx) => (
                <MarqueeDashboardCard
                  key={`r2-${dashboard.id}-${idx}`}
                  dashboard={dashboard}
                  onSelect={onSelectDashboard}
                  className="w-[310px] shrink-0 sm:w-[380px] lg:w-[430px]"
                />
              ))}
            </div>
          </div>

          <p className="mx-auto max-w-[1200px] px-6 pt-2 text-center text-xs text-slate-500">
            Representative sample layouts across industries · Click any dashboard to zoom in or
            request a tailored build
          </p>
        </div>
      ) : (
        /* Grid Mode: Filterable 10-Dashboard Static Catalog */
        <div className="mx-auto mt-10 max-w-[1200px] px-6">
          <div
            role="tablist"
            aria-label="Filter industry dashboards by BI platform"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0D11] p-1"
          >
            {PLATFORM_FILTERS.map((platform) => {
              const active = platformFilter === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPlatformFilter(platform)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGrid.map((dashboard) => (
              <MarqueeDashboardCard
                key={dashboard.id}
                dashboard={dashboard}
                onSelect={onSelectDashboard}
                className="w-full"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
