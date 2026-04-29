import { site } from "@/content/site";

const swatches: Record<string, string> = {
  fmf: "linear-gradient(135deg,#3a4f6b,#7a90a8)",
  afme: "linear-gradient(135deg,#1a2336,#3d4d6a)",
  interview: "linear-gradient(135deg,#2a2a2a,#5a5550)",
  nyse: "linear-gradient(135deg,#1f2a44,#395a8c)",
  lseg: "linear-gradient(135deg,#7a3030,#a85b5b)",
  kinetic: "linear-gradient(135deg,#3d3a36,#7a6f63)",
};

const seeds: Record<string, string> = {
  fmf: "forum-stage",
  afme: "conference-room",
  interview: "studio-lights",
  nyse: "trading-floor",
  lseg: "london-skyline",
  kinetic: "speaker-keynote",
};

const tags: Record<string, string> = {
  fmf: "Cyprus",
  afme: "London",
  interview: "Studio",
  nyse: "New York",
  lseg: "London",
  kinetic: "Workshop",
};

export function Experience() {
  const { title, intro, company, talks } = site.experience;
  const reel = [...talks, ...talks];

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-cream py-32 md:py-44"
    >
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <span className="eyebrow">Stages, audits & interviews</span>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              {title}
            </h2>
          </div>
          <div className="md:col-span-7 space-y-5 text-base leading-relaxed text-ink-soft md:text-[1.05rem]">
            <p>{intro}</p>
            <p>{company}</p>
          </div>
        </div>
      </div>

      <div
        className="marquee-mask relative mt-20 md:mt-28"
        data-marquee-wrapper
        aria-label="Conference and speaking experience"
      >
        <div
          className="flex gap-6 will-change-transform"
          data-marquee-track
          style={{ width: "max-content" }}
        >
          {reel.map((t, i) => {
            const seed = seeds[t.image] ?? "stage";
            const tag = tags[t.image] ?? "Talk";
            return (
              <article
                key={`${t.image}-${i}`}
                className="group relative flex h-[360px] w-[300px] shrink-0 flex-col justify-end overflow-hidden rounded-3xl bg-ink text-paper md:h-[440px] md:w-[380px]"
                data-marquee-card
              >
                <div
                  className="absolute inset-0 scale-105 bg-cover bg-center opacity-70 mix-blend-luminosity grayscale-[0.35] contrast-110 transition-transform duration-[1400ms] ease-[var(--ease-out-soft)] group-hover:scale-110 group-hover:opacity-90 group-hover:grayscale-0"
                  style={{
                    backgroundImage: `url(https://picsum.photos/seed/${seed}/960/1280)`,
                  }}
                  aria-hidden
                />
                <div
                  className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-30"
                  style={{
                    background:
                      swatches[t.image] ?? "linear-gradient(135deg,#444,#666)",
                  }}
                  aria-hidden
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent"
                  aria-hidden
                />
                <div className="relative flex items-start justify-between gap-3 p-6 md:p-7">
                  <span className="eyebrow text-paper/65">Stage</span>
                  <span className="rounded-full bg-paper/15 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-paper/85 backdrop-blur-md">
                    {tag}
                  </span>
                </div>
                <div className="relative mt-auto p-6 pt-0 md:p-7 md:pt-0">
                  <p className="max-w-[22ch] text-lg leading-snug font-medium md:text-xl">
                    {t.title}
                  </p>
                  <span
                    aria-hidden
                    className="mt-4 block h-px w-10 bg-paper/40 transition-[width] duration-500 ease-[var(--ease-out-soft)] group-hover:w-20"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
