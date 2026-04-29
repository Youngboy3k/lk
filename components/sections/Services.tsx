import {
  Lifebuoy,
  ScrollIcon,
  Compass,
  Handshake,
  Robot,
  Microphone,
} from "@/components/primitives/ServiceIcons";
import { site } from "@/content/site";

const iconMap = {
  lifebuoy: Lifebuoy,
  scroll: ScrollIcon,
  compass: Compass,
  handshake: Handshake,
  robot: Robot,
  microphone: Microphone,
} as const;

export function Services() {
  const { title, items } = site.services;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-paper py-32 md:py-44"
    >
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(60%_70%_at_50%_20%,black,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="mb-20 grid gap-8 md:grid-cols-12 md:gap-16 md:items-end md:mb-28">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ink-soft">
              <span aria-hidden className="block h-px w-10 bg-ink/25" />
              <span>What I deliver</span>
            </div>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] font-light leading-[1.02] tracking-[-0.035em] text-ink">
              {title}
            </h2>
          </div>
          <p className="md:col-span-5 max-w-md text-base leading-[1.75] text-ink-soft md:text-[1.05rem]">
            A focused practice covering the spectrum from policy to platform —
            built around how regulated organisations actually adopt AI.
          </p>
        </div>

        <ul
          className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-ink/8 ring-1 ring-inset ring-ink/8 md:grid-cols-2 lg:grid-cols-3"
          data-services-grid
        >
          {items.map((s, i) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            const isFeature = !!s.feature;
            return (
              <li
                key={s.title}
                data-service-card
                data-feature={isFeature ? "true" : "false"}
                className="group relative flex flex-col bg-paper p-8 transition-colors duration-500 ease-[var(--ease-out-soft)] hover:bg-cream/45 md:p-10"
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-0 h-px transition-[width,background] duration-700 ease-[var(--ease-out-soft)] ${
                    isFeature
                      ? "w-20 bg-ink"
                      : "w-8 bg-ink/30 group-hover:w-20 group-hover:bg-ink/65"
                  }`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.28em] text-ink-faint">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {isFeature ? (
                      <>
                        <span
                          aria-hidden
                          className="block h-px w-5 bg-ink/30"
                        />
                        <span className="text-ink/70">Featured</span>
                      </>
                    ) : null}
                  </div>
                  <div
                    className="flex h-11 w-11 items-center justify-center text-ink transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:rotate-[-4deg] group-hover:scale-105"
                    aria-hidden
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <h3
                  className={`mt-12 font-display font-light leading-[1.1] tracking-[-0.025em] text-ink ${
                    isFeature
                      ? "text-[clamp(1.5rem,2.1vw,1.9rem)]"
                      : "text-[clamp(1.25rem,1.6vw,1.55rem)]"
                  }`}
                >
                  {s.title}
                </h3>

                <ul className="mt-8 space-y-3.5 text-[0.95rem] leading-[1.65] text-ink-soft">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-4">
                      <span
                        aria-hidden
                        className="mt-[0.85em] block h-px w-4 shrink-0 bg-ink/35"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
