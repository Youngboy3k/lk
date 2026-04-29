import { site } from "@/content/site";

export function Testimonials() {
  const { eyebrow, title, items } = site.testimonials;

  return (
    <section className="relative overflow-hidden bg-cream py-32 md:py-44">
      <span
        aria-hidden
        className="conic-orb absolute -left-40 top-32 h-[520px] w-[520px] opacity-[0.16]"
      />
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(60%_60%_at_70%_30%,black,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:gap-16 md:items-end">
          <div className="md:col-span-7">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              {title}
            </h2>
          </div>
          <div className="md:col-span-5 flex items-center gap-4 md:justify-end">
            <div className="flex -space-x-3">
              {items.map((t) => (
                <span
                  key={t.seed}
                  aria-hidden
                  className="block h-10 w-10 rounded-full border-2 border-cream bg-cover bg-center grayscale-[0.35]"
                  style={{
                    backgroundImage: `url(https://picsum.photos/seed/${t.seed}/200/200)`,
                  }}
                />
              ))}
            </div>
            <span className="text-sm text-ink-soft">
              Senior leaders across EU, UK & US
            </span>
          </div>
        </div>

        <ul
          className="grid grid-cols-1 gap-5 md:grid-cols-12"
          data-testimonials-grid
        >
          {items.map((t, i) => (
            <li
              key={t.seed}
              data-testimonial-card
              className={`gradient-border group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-paper p-7 transition-transform duration-700 ease-[var(--ease-out-soft)] hover:-translate-y-1 md:p-9 md:col-span-4 ${
                i === 0
                  ? "md:translate-y-0"
                  : i === 1
                  ? "md:translate-y-6"
                  : "md:translate-y-12"
              }`}
            >
              <div>
                <span
                  aria-hidden
                  className="font-display text-[6rem] leading-none text-ink/15"
                  style={{ display: "block", marginTop: "-2.2rem" }}
                >
                  &ldquo;
                </span>
                <p className="-mt-4 text-[1.05rem] leading-relaxed text-ink/85 md:text-[1.125rem]">
                  {t.quote}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <span
                  aria-hidden
                  className="block h-12 w-12 shrink-0 rounded-full bg-cover bg-center ring-2 ring-paper grayscale-[0.25] transition-[transform,filter] duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  style={{
                    backgroundImage: `url(https://picsum.photos/seed/${t.seed}/240/240)`,
                  }}
                />
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
