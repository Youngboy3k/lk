import { site } from "@/content/site";
import { ChapterGlyph } from "@/components/primitives/ChapterGlyph";

export function Path() {
  const { title, subtitle, chapters } = site.path;

  return (
    <section
      id="path"
      className="relative overflow-hidden bg-cream py-32 md:py-44"
      data-path-section
    >
      <span
        aria-hidden
        className="conic-orb absolute -right-40 top-32 h-[420px] w-[420px] opacity-[0.18]"
        style={{ animationDuration: "40s" }}
      />
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(60%_60%_at_30%_20%,black,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="mb-20 max-w-3xl md:mb-28">
          <span className="eyebrow">A 16-year arc</span>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.03em] text-ink">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
            {subtitle}
          </p>
        </div>

        <div
          className="grid gap-16 lg:grid-cols-12 lg:gap-24"
          data-path-grid
        >
          <aside
            className="hidden lg:col-span-4 lg:block"
            data-path-rail
            aria-hidden
          >
            <div className="sticky top-32" data-path-sticky>
              <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-ink/45">
                <span className="block h-px w-8 bg-ink/25" />
                <span className="font-mono">Now reading</span>
              </div>
              <ol className="space-y-8" data-path-index>
                {chapters.map((c) => (
                  <li
                    key={c.index}
                    data-chapter-index={c.index}
                    className="group/chap flex items-center gap-5 text-ink/35 transition-colors duration-500 data-[active=true]:text-ink"
                  >
                    <span className="font-mono text-xs tabular-nums">
                      {c.index}
                    </span>
                    <span className="relative h-px flex-1 bg-current opacity-30">
                      <span
                        aria-hidden
                        className="absolute inset-y-0 left-0 w-0 bg-ink transition-[width] duration-700 ease-[var(--ease-out-soft)] group-data-[active=true]/chap:w-full"
                      />
                    </span>
                    <span className="max-w-[16ch] text-right text-sm font-medium leading-tight">
                      {c.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <ol
              className="relative space-y-32 md:space-y-40"
              data-path-chapters
            >
              <span
                className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-ink/20 to-transparent md:left-[31px]"
                aria-hidden
              />
              {chapters.map((c) => (
                <li
                  key={c.index}
                  data-chapter
                  data-chapter-id={c.index}
                  className="relative pl-20 md:pl-24"
                >
                  <span
                    className="group/chapter absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-paper text-ink ring-1 ring-ink/15 transition-shadow duration-500 ease-[var(--ease-out-soft)] data-[chapter]:hover:ring-ink/40 md:h-[62px] md:w-[62px]"
                    aria-hidden
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-br from-cream to-paper"
                    />
                    <ChapterGlyph
                      kind={c.glyph}
                      className="relative z-10 h-6 w-6"
                    />
                  </span>

                  <div className="mb-2 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-ink/45">
                    <span className="font-mono tabular-nums">
                      Chapter {c.index}
                    </span>
                    <span className="block h-px w-8 bg-ink/25" />
                  </div>

                  <h3
                    className="font-display max-w-3xl text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] tracking-[-0.025em] text-ink"
                    data-chapter-title
                  >
                    {c.title}
                  </h3>

                  <p className="mt-5 max-w-2xl text-lg italic leading-relaxed text-ink-soft md:text-xl">
                    {c.lede}
                  </p>

                  <div
                    className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-ink/85 md:text-[1.05rem]"
                    data-chapter-body
                  >
                    {c.body.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>

                  {"bullets" in c && c.bullets ? (
                    <ul className="mt-6 flex flex-wrap gap-2 md:gap-3">
                      {c.bullets.map((b) => (
                        <li
                          key={b}
                          className="rounded-full bg-paper px-4 py-2 text-sm text-ink-soft ring-1 ring-inset ring-ink/10 transition-all duration-500 ease-[var(--ease-out-soft)] hover:bg-ink hover:text-paper hover:ring-ink"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
