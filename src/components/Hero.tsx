import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { SiteConfig } from '../data/profileData';

interface HeroProps {
  config: SiteConfig;
}

export function Hero({ config }: HeroProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const initials = config.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section
      id="top"
      className="subtle-grid-bg relative overflow-hidden bg-[#050505] pt-12 pb-16 md:pt-20 md:pb-24"
    >
      {/* Subtle architectural crimson radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6">
        {/* Two-Column Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: High-Impact Typographic Intro */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-red-400">{config.kicker}</p>

              <h1
                className="font-display text-balance mt-5 font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)', lineHeight: 1.06 }}
              >
                Hi, I&apos;m {config.fullName}
                <span className="mt-2 block bg-gradient-to-r from-red-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
                  {config.heroRoleLine}
                </span>
              </h1>

              <p className="mt-6 max-w-[62ch] text-base leading-relaxed tracking-[0.01em] text-slate-300 md:text-[17px]">
                {config.heroSubheadline}
              </p>

              {/* Quiet Unboxed Scale / Domain / Impact Highlights */}
              <dl className="mt-5 max-w-[62ch] space-y-2.5 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                <div>
                  <dt className="inline font-semibold text-white">Scale:</dt>{' '}
                  <dd className="inline text-slate-300">
                    Led 600–700+ HC multi-site global operations teams.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">Domain:</dt>{' '}
                  <dd className="inline text-slate-300">
                    2D/3D/4D data labeling, computer vision (bounding boxes, polygons, keypoints,
                    semantic segmentation), 3D HD mapping (Base, Live &amp; Semantic Maps), and
                    AI-generated video validation.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">Impact:</dt>{' '}
                  <dd className="inline text-slate-300">
                    Built HITL quality calibration pipelines that raised accuracy from 87% to 95%
                    and cut TPT from 25 to 18 minutes.
                  </dd>
                </div>
              </dl>

              {/* Primary + Secondary CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#consulting"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-red-500"
                >
                  <span>Data Labeling Consulting</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.07]"
                >
                  <span>Topmate 1:1 Sessions</span>
                </a>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span>{config.availabilityNote}</span>
              <a
                href={config.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-red-400 hover:text-red-300"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Properly Proportioned Portrait Card (fits 688x1527 vertical photo cleanly) */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <article
              aria-label={`${config.fullName} portrait showcase`}
              className="flex w-full max-w-[350px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10]"
            >
              <div className="relative h-[420px] w-full shrink-0 overflow-hidden bg-[#121216] sm:h-[444px]">
                {!avatarFailed ? (
                  <img
                    src={config.avatarUrl}
                    alt={`Portrait of ${config.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full object-cover object-[50%_10%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-950 p-6">
                    <span className="font-display text-4xl font-bold text-white">
                      {initials || 'BJ'}
                    </span>
                    <span className="mt-2 text-xs text-slate-400">{config.roleTitle}</span>
                  </div>
                )}
              </div>

              {/* Clean Executive Identity Block Below Photo */}
              <div className="flex flex-col justify-between gap-4 border-t border-white/10 bg-[#0D0D10] p-5">
                <div className="min-w-0">
                  <p className="font-display truncate text-lg font-bold text-white">
                    {config.fullName}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-red-400">
                    {config.roleTitle}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
                    <span className="truncate">{config.location}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  <a
                    href={config.topmateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-red-500"
                  >
                    <span>Book on Topmate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={config.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-white/35"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0C0C0F] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {config.metrics.map((metric, idx) => (
            <div
              key={`${metric.label}-${idx}`}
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
  );
}
