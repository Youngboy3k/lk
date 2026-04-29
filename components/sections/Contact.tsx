import Link from "next/link";
import { site } from "@/content/site";

const meta = [
  { label: "Based in", value: "Cyprus · EU" },
  { label: "Working with", value: "EU · UK · US" },
  { label: "Response", value: "Within 24h" },
  { label: "Engagements", value: "Q2 open" },
];

export function Contact() {
  const { title, subtitle, cta } = site.contact;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-paper py-32 md:py-40"
    >
      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="card relative overflow-hidden p-8 md:p-14 lg:p-20">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[260px] [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)] [background:radial-gradient(50%_60%_at_50%_-10%,color-mix(in_srgb,var(--color-mocha-light)_85%,white)_0%,transparent_70%)]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 dot-grid opacity-[0.3] [mask-image:radial-gradient(40%_50%_at_75%_30%,black,transparent_70%)]"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <span className="kicker">
                <span className="kicker-dot" />
                Let&apos;s build together
              </span>
              <h2
                className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-ink"
                data-contact-title
              >
                {title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
                {subtitle}
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <a href={cta.href} className="btn btn-primary btn-lg">
                  {cta.label}
                  <span aria-hidden className="-mr-1">→</span>
                </a>
                <a
                  href={`mailto:${site.brand.email}`}
                  className="btn btn-outline btn-lg"
                >
                  {site.brand.email}
                </a>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <Link
                  href={site.social.linkedin}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink/10 px-3 text-sm text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                >
                  LinkedIn
                  <span aria-hidden className="text-ink-faint">↗</span>
                </Link>
                <Link
                  href={site.social.telegram}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink/10 px-3 text-sm text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                >
                  Telegram
                  <span aria-hidden className="text-ink-faint">↗</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-ink/8 bg-paper/85 p-1.5 backdrop-blur-md">
                <div className="grid grid-cols-2 divide-x divide-y divide-ink/8 [&>div:nth-child(odd)]:border-l-0 [&>div:nth-child(-n+2)]:border-t-0">
                  {meta.map((m) => (
                    <div key={m.label} className="border-ink/8 px-5 py-5">
                      <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink-faint">
                        {m.label}
                      </p>
                      <p className="mt-2 font-display text-lg font-semibold leading-tight tracking-[-0.015em] text-ink">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-xs text-ink-faint">
                Confidential intro calls. No pitch deck required — bring the
                situation, leave with the next two moves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
