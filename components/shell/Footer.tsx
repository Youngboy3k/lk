import Link from "next/link";
import {
  LinkedinLogo,
  TelegramLogo,
  ArrowUpRight,
} from "@phosphor-icons/react/dist/ssr";
import { LKMonogram } from "@/components/primitives/LKMonogram";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink text-paper">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-paper/20 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16 py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Link href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-paper/15 bg-paper/[0.04]">
                <LKMonogram className="h-5 w-7 text-paper" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-[-0.01em] text-paper">
                  {site.brand.name}
                </span>
                <span className="block text-xs text-paper/55">
                  {site.brand.company}
                </span>
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-relaxed text-paper/65">
              Compliance & GRC expertise applied through AI and automation —
              calm rooms, defensible systems, sharper outcomes.
            </p>

            <a
              href={`mailto:${site.brand.email}`}
              className="group mt-6 inline-flex items-center gap-2 text-sm text-paper/85 transition-colors hover:text-paper"
            >
              {site.brand.email}
              <ArrowUpRight
                size={14}
                weight="regular"
                className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-paper/50">
                Navigate
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {site.footer.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
                    >
                      <span
                        aria-hidden
                        className="block h-px w-3 bg-paper/30 transition-all duration-300 group-hover:w-5"
                      />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-paper/50">
                Connect
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
                  >
                    <LinkedinLogo size={15} weight="regular" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={site.social.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
                  >
                    <TelegramLogo size={15} weight="regular" />
                    Telegram
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.brand.email}`}
                    className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-paper/50">
                Legal
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-1">
                {site.footer.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-paper/60 transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="hr-soft hr-soft-on-dark mt-16" />

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-paper/55">{site.footer.copyright}</p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-paper/45">
              Built quietly · Cyprus
            </span>
            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-lg border border-paper/15 px-3 py-2 text-xs text-paper/85 transition-colors hover:border-paper/40 hover:text-paper"
            >
              Back to top
              <span
                aria-hidden
                className="inline-block transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-0.5"
              >
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
