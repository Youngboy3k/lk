import { site } from "@/content/site";
import { RoleGlyph } from "@/components/primitives/RoleGlyph";

const roleIcons = [
  "family",
  "globe",
  "mic",
  "violin",
  "comfort",
  "sustain",
] as const;

const placement = [
  "lg:col-start-1 lg:row-start-1 lg:col-span-2 lg:row-span-1",
  "lg:col-start-3 lg:row-start-1 lg:col-span-1 lg:row-span-1",
  "lg:col-start-4 lg:row-start-1 lg:col-span-1 lg:row-span-1",
  "lg:col-start-1 lg:row-start-2 lg:col-span-1 lg:row-span-1",
  "lg:col-start-2 lg:row-start-2 lg:col-span-1 lg:row-span-1",
  "lg:col-start-3 lg:row-start-2 lg:col-span-2 lg:row-span-1",
];

const roleSeeds = ["family-warm", "alpine-trail", "stage-mic", "violin-strings", "studio-quiet", "leaves-soft"];

export function About() {
  const { eyebrow, subtitle, roles } = site.about;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-paper py-32 md:py-44"
    >
      <span
        aria-hidden
        className="conic-orb absolute -right-24 top-24 h-[420px] w-[420px] opacity-[0.14]"
      />
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="mb-20 grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <span className="eyebrow">{subtitle}</span>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.035em] text-ink">
              <span>Beyond </span>
              <span
                className="mx-2 inline-block h-[0.85em] w-[1.6em] translate-y-[0.15em] rounded-full bg-cover bg-center align-middle ring-1 ring-inset ring-ink/15"
                style={{
                  backgroundImage:
                    "url(https://picsum.photos/seed/quiet-mountain/640/360)",
                }}
                aria-hidden
              />
              <span>Compliance</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
              {eyebrow}. The discipline that drives me at work also shows up in
              everything I do — in how I lead, travel, parent, and play.
            </p>
          </div>
          <div className="md:col-span-5 md:flex md:items-end md:justify-end">
            <div className="grid w-full grid-cols-3 gap-2 md:max-w-sm">
              {roleSeeds.slice(0, 3).map((seed, idx) => (
                <div
                  key={seed}
                  className="aspect-[3/4] overflow-hidden rounded-2xl bg-cream"
                  style={{
                    transform: `translateY(${idx % 2 === 0 ? "0" : "12px"})`,
                  }}
                >
                  <div
                    className="h-full w-full bg-cover bg-center grayscale-[0.45] contrast-110 transition-transform duration-700 ease-[var(--ease-out-soft)] hover:scale-105 hover:grayscale-0"
                    style={{
                      backgroundImage: `url(https://picsum.photos/seed/${seed}/480/640)`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <ul
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-4 lg:auto-rows-[minmax(200px,auto)]"
          style={{ gridAutoFlow: "dense" }}
          data-about-grid
        >
          {roles.map((r, i) => (
            <li
              key={r.title}
              data-role-card
              className={`group gradient-border relative flex flex-col justify-between overflow-hidden rounded-3xl bg-cream/60 p-7 transition-all duration-700 ease-[var(--ease-out-soft)] hover:bg-cream md:p-8 ${placement[i]}`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-paper/0 transition-all duration-700 ease-[var(--ease-out-soft)] group-hover:bg-paper/60 group-hover:blur-md"
              />
              <div
                className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-ink ring-1 ring-inset ring-ink/8 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:rotate-[-6deg]"
                aria-hidden
              >
                <RoleGlyph kind={roleIcons[i]} className="h-6 w-6" />
              </div>
              <div className="relative">
                <h3 className="font-display text-lg leading-tight tracking-[-0.02em] text-ink md:text-xl">
                  {r.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {r.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
