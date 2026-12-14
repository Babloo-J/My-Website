import { ArrowUpRight } from 'lucide-react';
import { ClientOutcome } from '../data/profileData';

interface OutcomesSectionProps {
  outcomes: ClientOutcome[];
  linkedinUrl: string;
}

export function OutcomesSection({ outcomes, linkedinUrl }: OutcomesSectionProps) {
  return (
    <section
      id="outcomes"
      className="border-y border-white/10 bg-[#08080B] py-20 text-slate-100 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-400">Mentee Outcomes</p>
            <h2
              className="font-display text-balance mt-3 font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', lineHeight: 1.15 }}
            >
              Clarity &amp; Momentum After Just One Session
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              How structured 1:1 conversations translate into stronger shortlists, calmer final
              panels, and confident career decisions.
            </p>
          </div>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-400 whitespace-nowrap shrink-0 transition-colors hover:text-red-300"
          >
            <span>View Recommendations on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {outcomes.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D11] p-7"
            >
              <div>
                <p className="text-xs font-medium text-red-400">{item.sessionType}</p>

                <h3 className="font-display mt-3 text-lg font-semibold leading-snug text-white">
                  {item.outcomeHeadline}
                </h3>

                <blockquote className="mt-4 text-sm leading-relaxed tracking-[0.01em] text-slate-300">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-7 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {item.role} · {item.organization}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
