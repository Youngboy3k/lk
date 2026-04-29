import Link from "next/link";
import { Portrait } from "@/components/primitives/Portrait";
import { HeroBeams } from "@/components/motion/HeroBeams";
import { site } from "@/content/site";

export function Hero() {
  const { eyebrow, title } = site.hero;

  return (
    <section
      id="home"
      className="surface-light relative isolate overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20"
    >
      <HeroBeams />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 dot-grid opacity-[0.18] [mask-image:radial-gradient(45%_45%_at_50%_30%,black,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20 lg:items-center">
          <div className="lg:col-span-7">
            <div
              className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ink-soft"
              data-hero-eyebrow
            >
              <span aria-hidden className="block h-px w-10 bg-ink/30" />
              <span className="text-ink">{eyebrow}</span>
              <span aria-hidden className="text-ink-faint">/</span>
              <span className="text-ink-faint">Compliance · GRC · AI</span>
            </div>

            <h1
              className="mt-7 font-display max-w-[14ch] text-[clamp(2.5rem,5.8vw,5.25rem)] font-light leading-[1.0] tracking-[-0.04em] text-ink"
              data-hero-title
            >
              {title}
            </h1>

            <p
              className="mt-7 max-w-xl text-balance text-[1.02rem] leading-[1.7] text-ink-soft md:text-[1.08rem]"
              data-hero-sub
            >
              16+ years in compliance and GRC, now applied through AI and
              automation — building systems that serve regulated businesses and
              set new standards.
            </p>

            <div
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
              data-hero-ctas
            >
              <a href={site.cta.booking.href} className="btn btn-primary btn-lg">
                {site.cta.booking.label}
                <span aria-hidden className="-mr-1">→</span>
              </a>
              <Link
                href="#path"
                className="group inline-flex items-center gap-3 self-start text-sm font-medium tracking-[0.005em] text-ink sm:self-auto"
              >
                <span
                  aria-hidden
                  className="block h-px w-8 bg-ink/35 transition-[width,background] duration-500 ease-[var(--ease-out-soft)] group-hover:w-14 group-hover:bg-ink/70"
                />
                Explore the path
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/8 pt-6">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-ink-faint">
                Trusted by
              </span>
              <span className="text-sm leading-relaxed text-ink-soft">
                CySEC · AFSA · LSEG · NYSE · listed fintechs
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[400px] lg:ml-auto">
              <span
                aria-hidden
                className="absolute -inset-3 rounded-[34px] bg-gradient-to-br from-cream via-paper to-mocha-light/40 opacity-90"
              />
              <span
                aria-hidden
                className="absolute -inset-2 rounded-[30px] ring-1 ring-inset ring-ink/8"
              />
              <Portrait
                alt="Portrait of Liudmila Kiriaku"
                ratio="portrait"
                className="relative shadow-[0_30px_80px_-30px_rgba(31,27,24,0.35)]"
                priority
              />

              <div className="card absolute -bottom-6 left-4 right-4 flex items-center justify-between gap-3 px-5 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-[1.6rem] font-light leading-none tracking-[-0.04em] text-ink">
                    16+
                  </span>
                  <span aria-hidden className="block h-7 w-px bg-ink/15" />
                  <span className="text-[0.72rem] leading-[1.35] text-ink-soft">
                    Years in Compliance,
                    <br />
                    GRC &amp; AI-tomation
                  </span>
                </div>
                <span className="flex items-center gap-2 pl-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ink-soft">
                    Open
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
