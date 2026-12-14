import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteConfig } from '../data/profileData';

interface AboutSectionProps {
  config: SiteConfig;
}

export function AboutSection({ config }: AboutSectionProps) {
  const [w1, w2, w3] = config.aboutHighlightWords;

  return (
    <section id="about" className="bg-[#050505] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-red-400">About Babloo Jaiswal</p>

            <h2
              className="font-display text-balance mt-3 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)', lineHeight: 1.14 }}
            >
              AI Data &amp; Map Operations That Balance{' '}
              <span className="text-red-500">{w1}</span>,{' '}
              <span className="text-orange-400">{w2}</span>, and {w3}.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed tracking-[0.01em] text-slate-300">
              {config.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#consulting"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black whitespace-nowrap transition-colors duration-150 hover:bg-slate-200"
              >
                <span>Data Labeling Consulting</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={config.topmateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.08]"
              >
                <span>Book on Topmate</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: 2x2 CV Impact Highlight Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-red-500/25 bg-[#0D0D10] p-6">
              <p className="font-display tabular-nums text-3xl font-bold text-red-400">20+ Yrs</p>
              <p className="mt-2 text-sm font-semibold text-white">Enterprise Delivery Leadership</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Operations, P&amp;L, SLA governance, and digital transformation across WNS, iMerit,
                Concentrix, and Aegis.
              </p>
            </div>

            <div className="rounded-2xl border border-orange-500/25 bg-[#0D0D10] p-6">
              <p className="font-display tabular-nums text-3xl font-bold text-orange-400">
                700+ HC
              </p>
              <p className="mt-2 text-sm font-semibold text-white">Multi-Site AI &amp; Map Scale</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Achieved ~3X business growth expanding GIS &amp; HD Mapping teams from 250 to 700 HC
                across India &amp; US centers.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#0D0D10] p-6">
              <p className="font-display tabular-nums text-3xl font-bold text-white">87%→95%</p>
              <p className="mt-2 text-sm font-semibold text-white">Quality &amp; TPT Turnaround</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Cut Time per Task from 25 to 18 mins and raised resource utilization from 70% to
                88%.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#0D0D10] p-6">
              <p className="font-display tabular-nums text-3xl font-bold text-white">50%</p>
              <p className="mt-2 text-sm font-semibold text-white">Reporting Automation</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Interactive Power BI SLA and queue governance dashboards cutting manual reporting
                effort in half.
              </p>
            </div>
          </div>
        </div>

        {/* "What I Help Professionals With" 3-Column Strip */}
        <div className="mt-16 border-t border-white/10 pt-12">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <h3 className="font-display text-xl font-bold text-white md:text-2xl">
              What I Help Professionals With
            </h3>
            <p className="text-xs text-slate-400">
              Focused execution across career positioning, interviews, and growth.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {config.aboutCapabilities.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-white/10 bg-[#0B0B0E] p-6 transition-colors duration-150 hover:border-red-500/35"
              >
                <span className="font-display tabular-nums text-sm font-semibold text-red-400">
                  {item.index}
                </span>
                <h4 className="font-display mt-2.5 text-lg font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
