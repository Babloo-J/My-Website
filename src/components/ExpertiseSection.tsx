import { ExpertiseGroup } from '../data/profileData';

interface ExpertiseSectionProps {
  groups: ExpertiseGroup[];
}

export function ExpertiseSection({ groups }: ExpertiseSectionProps) {
  return (
    <section
      id="expertise"
      className="border-y border-white/10 bg-[#08080B] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-red-400">Mentorship Toolkit</p>
          <h2
            className="font-display text-balance mt-3 font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', lineHeight: 1.15 }}
          >
            Core Expertise &amp; Playbooks
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            The practical disciplines covered across 1:1 sessions—from resume positioning and
            interview loops to long-term career strategy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {groups.map((group) => (
            <article
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D11] p-7"
            >
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display tabular-nums text-sm font-semibold text-red-400">
                    {group.index}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{group.description}</p>
              </div>

              <ul className="mt-6 divide-y divide-white/10 border-t border-white/10 pt-2">
                {group.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="py-2.5 text-sm font-medium text-slate-200"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
