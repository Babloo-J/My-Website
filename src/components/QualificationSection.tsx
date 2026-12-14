import { QualificationItem } from '../data/profileData';

interface QualificationSectionProps {
  qualifications: QualificationItem[];
}

export function QualificationSection({ qualifications }: QualificationSectionProps) {
  return (
    <section
      id="qualification"
      className="border-y border-white/10 bg-[#08080B] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-red-400">Academic &amp; Executive Credentials</p>
          <h2
            className="font-display text-balance mt-3 font-bold tracking-tight text-white"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', lineHeight: 1.15 }}
          >
            Education &amp; Certifications
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Formal grounding in Commerce, Postgraduate Data Science &amp; AI, Six Sigma Green Belt,
            PMP, and Generative AI for Project Management.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {qualifications.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D11] p-7 transition-colors duration-150 hover:border-red-500/35"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="tabular-nums text-red-400">{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.subtitle}</span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-slate-300">{item.institution}</p>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-300">
                {item.highlights.join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
