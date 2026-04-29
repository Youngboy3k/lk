import { site } from "@/content/site";

export function Featured() {
  const reel = [...site.featured.items, ...site.featured.items];
  return (
    <section className="relative overflow-hidden border-y border-ink/8 bg-paper py-10 md:py-14">
      <div className="mx-auto mb-6 flex w-full max-w-[1400px] items-center justify-between gap-6 px-6 md:px-10 lg:px-16">
        <span className="eyebrow">{site.featured.eyebrow}</span>
        <span className="hidden h-px flex-1 bg-ink/10 md:block" aria-hidden />
        <span className="hidden text-xs text-ink-soft md:inline">
          16 frameworks · 3 jurisdictions · one practice
        </span>
      </div>

      <div className="marquee-mask relative" data-featured-marquee>
        <div
          className="flex items-center gap-10 whitespace-nowrap will-change-transform md:gap-14"
          data-featured-track
          style={{ width: "max-content" }}
        >
          {reel.map((label, i) => (
            <div
              key={`${label}-${i}`}
              className="group flex shrink-0 items-center gap-5"
            >
              <span className="font-display text-[1.6rem] font-semibold tracking-[-0.02em] text-ink/75 transition-colors duration-500 group-hover:text-ink md:text-[2.1rem]">
                {label}
              </span>
              <span
                aria-hidden
                className="block h-1.5 w-1.5 rotate-45 bg-ink/20"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
