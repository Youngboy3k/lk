"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function Method() {
  const { eyebrow, title, subtitle, steps } = site.method;
  const [activeIdx, setActiveIdx] = useState(0);
  const active = steps[activeIdx];

  return (
    <section
      id="method"
      className="relative overflow-hidden bg-ink py-32 text-paper md:py-44"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_30%_25%,black,transparent_75%)]"
        style={{
          background:
            "radial-gradient(70% 50% at 20% 25%, color-mix(in srgb, var(--color-chocolate) 80%, transparent) 0%, transparent 70%), radial-gradient(60% 60% at 85% 85%, color-mix(in srgb, var(--color-mocha-deep) 24%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="mb-20 grid gap-8 md:grid-cols-12 md:gap-16 md:items-end md:mb-28">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-paper/55">
              <span aria-hidden className="block h-px w-10 bg-paper/30" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4.6rem)] font-light leading-[1.02] tracking-[-0.035em] text-paper">
              {title}
            </h2>
          </div>
          <p className="md:col-span-5 max-w-md text-base leading-[1.75] text-paper/65 md:text-[1.05rem]">
            {subtitle}
          </p>
        </div>

        <div className="hidden gap-16 md:grid md:grid-cols-12 md:gap-x-20">
          <ol
            className="md:col-span-5 flex flex-col"
            role="tablist"
            onMouseLeave={() => setActiveIdx(0)}
          >
            {steps.map((step, i) => {
              const isActive = activeIdx === i;
              return (
                <li
                  key={step.index}
                  className="relative border-t border-paper/10 last:border-b"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIdx(i)}
                    onFocus={() => setActiveIdx(i)}
                    onClick={() => setActiveIdx(i)}
                    className="group relative flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      aria-hidden
                      className={`absolute left-0 top-0 h-px bg-paper transition-[width] duration-700 ease-[var(--ease-out-soft)] ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                    <span className="flex items-baseline gap-7">
                      <span
                        className={`font-mono text-[0.7rem] uppercase tracking-[0.28em] transition-colors duration-500 ${
                          isActive ? "text-paper" : "text-paper/45"
                        }`}
                      >
                        {step.index}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-light leading-[1.05] tracking-[-0.025em] transition-colors duration-500 ${
                          isActive
                            ? "text-paper"
                            : "text-paper/55 group-hover:text-paper/85"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={`block h-px transition-[width,background] duration-500 ${
                        isActive ? "w-12 bg-paper/80" : "w-6 bg-paper/25"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="md:col-span-7 relative">
            <div className="md:sticky md:top-32">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-paper/45">
                  Phase {active.index}
                </span>
                <span aria-hidden className="block h-px flex-1 bg-paper/15" />
              </div>

              <div key={activeIdx}>
                <p className="mt-10 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-light italic leading-[1.18] tracking-[-0.025em] text-paper">
                  &ldquo;{active.lede}&rdquo;
                </p>

                <p className="mt-8 max-w-lg text-[1rem] leading-[1.85] text-paper/70">
                  {active.body}
                </p>
              </div>

              <div className="mt-14 flex items-center gap-4">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-paper/40">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(steps.length).padStart(2, "0")}
                </span>
                <span aria-hidden className="block h-px w-12 bg-paper/20" />
                <span className="text-[0.72rem] uppercase tracking-[0.22em] text-paper/55">
                  {active.title}
                </span>
              </div>
            </div>
          </div>
        </div>

        <ol className="space-y-3 md:hidden">
          {steps.map((step) => (
            <li
              key={step.index}
              className="overflow-hidden rounded-2xl bg-paper/[0.04] p-6 ring-1 ring-inset ring-paper/10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-paper/55">
                  {step.index}
                </span>
                <span aria-hidden className="block h-px w-10 bg-paper/25" />
              </div>
              <h3 className="mt-3 font-display text-2xl font-light leading-tight tracking-[-0.025em]">
                {step.title}
              </h3>
              <p className="mt-3 text-base italic leading-relaxed text-paper/85">
                {step.lede}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
