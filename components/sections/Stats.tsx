import { site } from "@/content/site";

export function Stats() {
  return (
    <section className="relative bg-paper py-24 md:py-32">
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-full opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_30%,black,transparent_75%)]"
      />
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="mb-14 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Track record</span>
            <h2 className="mt-2 font-display max-w-xl text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.05] tracking-[-0.025em] text-ink">
              Numbers behind a practice built on shipped outcomes.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft md:text-right">
            Live tally of audits, assessments, mentees and stages — refreshed
            quarterly.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-10">
          {site.stats.map((s, i) => (
            <li
              key={s.label}
              data-stat
              data-stat-value={s.value}
              className="group relative flex flex-col items-start"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className="mb-3 h-px w-10 bg-gradient-to-r from-ink/40 to-transparent transition-[width] duration-700 ease-[var(--ease-out-soft)] group-hover:w-20"
                aria-hidden
              />
              <div
                className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-[-0.04em] text-ink"
                data-stat-number
              >
                {s.value}+
              </div>
              <p className="mt-3 max-w-[18ch] text-sm leading-relaxed text-ink-soft md:text-[0.95rem]">
                {s.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
