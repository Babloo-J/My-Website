import { ArrowUpRight } from 'lucide-react';
import { ExperienceItem } from '../data/profileData';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  linkedinUrl: string;
}

export function ExperienceSection({ experience, linkedinUrl }: ExperienceSectionProps) {
  return (
    <section id="experience" className="bg-[#050505] py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">20+ Years Career Track</p>
            <h2
              className="font-display text-balance mt-3 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', lineHeight: 1.15 }}
            >
              Professional Experience
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Two decades of progressive leadership from frontline operations to AVP overseeing
              600–700+ HC AI data labeling, GIS, and HD mapping organizations.
            </p>
          </div>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-400 whitespace-nowrap shrink-0 transition-colors hover:text-red-300"
          >
            <span>Full Career History on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Vertical Timeline inspired by mohitkoli.in */}
        <div className="relative mt-14 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-white/10 md:before:left-[180px]">
          {experience.map((item) => (
            <div
              key={item.id}
              className="relative grid grid-cols-1 gap-4 pl-10 md:grid-cols-[160px_1fr] md:gap-12 md:pl-0"
            >
              {/* Left Period & Location Column */}
              <div className="md:pt-6 md:text-right">
                <p className="font-display tabular-nums text-sm font-semibold text-white">
                  {item.period}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{item.location}</p>
              </div>

              {/* Static Timeline Spine Marker */}
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-[11px] h-2.5 w-2.5 rounded-full border-2 border-red-500 bg-[#050505] md:top-7 md:left-[175px]"
              />

              {/* Right Content Card */}
              <article className="rounded-2xl border border-white/10 bg-[#0C0C0F] p-6 transition-colors duration-150 hover:border-white/20 md:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
                  <span className="text-sm font-medium text-red-400">{item.organization}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-400">
                  {item.keyImpact.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-0.5 text-red-500">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
