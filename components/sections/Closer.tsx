import Link from "next/link";
import { Portrait } from "@/components/primitives/Portrait";
import { site } from "@/content/site";

export function Closer() {
  const { title, bullets } = site.closer;

  return (
    <section
      id="closer"
      className="surface-dark relative isolate overflow-hidden py-32 text-paper md:py-44"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)] [background:radial-gradient(60%_60%_at_50%_-10%,color-mix(in_srgb,var(--color-chocolate)_85%,white_8%)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <span className="kicker kicker-on-dark">
              <span className="kicker-dot" />
              An invitation
            </span>
            <h2
              className="mt-6 font-display text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-paper"
              data-closer-title
            >
              {title}
            </h2>

            <ul className="mt-12 space-y-px overflow-hidden rounded-2xl border border-paper/10">
              {bullets.map((b, i) => (
                <li
                  key={b.accent}
                  data-closer-bullet
                  className="group flex items-start gap-5 bg-paper/[0.02] px-6 py-6 transition-colors duration-300 hover:bg-paper/[0.05] md:px-8 md:py-7"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span
                    aria-hidden
                    className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-paper/20 text-[0.62rem] font-mono text-paper/60"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="leading-relaxed">
                    <p className="font-medium text-paper">{b.accent}</p>
                    <p className="mt-1.5 text-sm text-paper/65 md:text-[0.95rem]">
                      {b.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href={site.cta.booking.href}
                className="btn btn-on-dark btn-lg"
              >
                {site.cta.booking.label}
                <span aria-hidden className="-mr-1">→</span>
              </a>
              <Link href="#contact" className="btn btn-outline-on-dark btn-lg">
                See contact options
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[420px] lg:ml-auto">
              <span
                aria-hidden
                className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-paper/8 via-transparent to-paper/4"
              />
              <span
                aria-hidden
                className="absolute -inset-1 rounded-[24px] ring-1 ring-inset ring-paper/10"
              />
              <Portrait
                alt="Liudmila Kiriaku"
                ratio="portrait"
                className="relative shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
              />

              <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-paper/10 bg-ink/85 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="leading-tight">
                    <p className="text-[0.72rem] uppercase tracking-[0.18em] text-paper/55">
                      Currently
                    </p>
                    <p className="text-sm font-medium text-paper">
                      Reviewing engagements for Q2
                    </p>
                  </div>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
