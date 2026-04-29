"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function Faq() {
  const { eyebrow, title, items } = site.faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative bg-paper py-32 md:py-40">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="kicker">
              <span className="kicker-dot" />
              {eyebrow}
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              {title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
              Everything else lives one short call away. The first conversation
              is free and confidential.
            </p>
            <a
              href={site.cta.booking.href}
              className="btn btn-primary mt-8"
            >
              {site.cta.booking.label}
              <span aria-hidden className="-mr-1">→</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-ink/8 bg-paper">
              <ul className="divide-y divide-ink/8">
                {items.map((item, i) => {
                  const isOpen = openIdx === i;
                  return (
                    <li key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIdx(isOpen ? null : i)}
                        className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left transition-colors duration-300 hover:bg-ink/[0.02] md:px-8 md:py-6"
                      >
                        <span className="flex items-start gap-4">
                          <span className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ink-faint">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-base font-medium leading-[1.35] tracking-[-0.015em] text-ink md:text-lg">
                            {item.q}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className={`relative mt-1.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors duration-300 ${
                            isOpen ? "border-ink/35 bg-ink/[0.04]" : ""
                          }`}
                        >
                          <span className="absolute h-px w-3 bg-ink/70" />
                          <span
                            className={`absolute h-3 w-px bg-ink/70 transition-transform duration-300 ease-[var(--ease-out-soft)] ${
                              isOpen ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </span>
                      </button>
                      <div
                        className={`grid overflow-hidden transition-[grid-template-rows] duration-400 ease-[var(--ease-out-soft)] ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="min-h-0">
                          <p className="px-6 pb-6 pl-[3.25rem] text-[0.95rem] leading-relaxed text-ink-soft md:px-8 md:pb-7 md:pl-[3.75rem] md:text-base">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-6 text-sm text-ink-faint">
              Still curious? Email
              {" "}
              <a
                href={`mailto:${site.brand.email}`}
                className="font-medium text-ink underline-offset-4 hover:underline"
              >
                {site.brand.email}
              </a>
              {" "}— most replies land within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
