interface MarqueeTickerProps {
  items: string[];
}

export function MarqueeTicker({ items }: MarqueeTickerProps) {
  const doubled = [...items, ...items];

  return (
    <section
      aria-label="Core Mentorship Focus Areas"
      className="relative overflow-hidden border-y border-white/10 bg-[#08080A] py-5"
    >
      {/* Subtle left/right edge fades like mohitkoli.in */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#08080A] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#08080A] to-transparent"
      />

      <div className="animate-marquee items-center gap-10">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-sm font-medium tracking-wide text-slate-300">
              {item}
            </span>
            <span aria-hidden="true" className="text-red-500">
              /
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
