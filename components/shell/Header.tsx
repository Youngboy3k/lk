"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LKMonogram } from "@/components/primitives/LKMonogram";
import { site } from "@/content/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(site.nav[0]?.href ?? "#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hrefs = site.nav.map((n) => n.href);
    type NavHref = (typeof hrefs)[number];
    const targets = hrefs
      .map((href) => {
        const id = href.replace(/^#/, "");
        const el = document.getElementById(id);
        return el ? { href, el } : null;
      })
      .filter((t): t is { href: NavHref; el: HTMLElement } => Boolean(t));
    if (targets.length === 0) return;

    let ticking = false;
    const update = () => {
      const probe = window.scrollY + window.innerHeight * 0.32;
      let currentHref = targets[0].href;
      for (const { href, el } of targets) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top - 120 <= probe) currentHref = href;
      }
      const docBottom = window.innerHeight + window.scrollY;
      if (
        document.documentElement.scrollHeight - docBottom < 80 &&
        targets.length
      ) {
        currentHref = targets[targets.length - 1].href;
      }
      setActive((prev) => (prev === currentHref ? prev : currentHref));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        data-scrolled={scrolled}
        className="fixed left-1/2 top-5 z-50 w-[min(96vw,860px)] -translate-x-1/2 transition-[width,top] duration-500 ease-[var(--ease-out-soft)]"
      >
        <nav
          className="nav-pill-glow relative flex items-center gap-1 rounded-full border border-ink/10 bg-paper/55 px-2 py-1.5 shadow-[0_10px_40px_-12px_rgba(31,27,24,0.22),0_2px_8px_-4px_rgba(31,27,24,0.08)] backdrop-blur-xl transition-colors duration-500 data-[scrolled=true]:bg-paper/85"
          data-scrolled={scrolled}
          aria-label="Primary"
        >
          <Link
            href="#home"
            className="group flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-ink"
            aria-label={`${site.brand.name} home`}
          >
            <LKMonogram
              className="h-7 w-9 text-ink transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-4deg]"
              title={site.brand.monogram}
            />
            <span className="hidden text-[0.78rem] font-semibold tracking-[-0.01em] text-ink/85 sm:inline">
              {site.brand.monogram}
            </span>
          </Link>

          <span className="mx-1 hidden h-6 w-px bg-ink/10 lg:block" aria-hidden />

          <ul className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
            {site.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive}
                    className="group/nav relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[0.82rem] font-medium text-ink/65 transition-colors duration-300 hover:bg-ink/[0.04] hover:text-ink data-[active=true]:bg-ink data-[active=true]:text-paper data-[active=true]:shadow-[0_4px_12px_-4px_rgba(31,27,24,0.35)]"
                  >
                    <span
                      aria-hidden
                      className="block h-1 w-1 rounded-full bg-current opacity-0 transition-opacity duration-300 group-data-[active=true]/nav:opacity-100"
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-ink/[0.05] hover:text-ink lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-400 ease-[var(--ease-out-soft)] ${
                  mobileOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full bg-current transition-opacity duration-300 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-400 ease-[var(--ease-out-soft)] ${
                  mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>

          <Link
            href={site.cta.primary.href}
            className="group relative ml-1 hidden h-10 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-ink px-5 text-[0.82rem] font-medium text-paper transition-colors duration-300 hover:bg-chocolate lg:inline-flex"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-0 translate-x-[-110%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:translate-x-[110%]"
            />
            <span className="relative">{site.cta.primary.label}</span>
            <span
              aria-hidden
              className="relative inline-block transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </nav>
      </header>

      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-4 top-[88px] z-40 origin-top rounded-3xl border border-ink/10 bg-paper/95 p-2 shadow-[0_20px_60px_-20px_rgba(31,27,24,0.25)] backdrop-blur-xl transition-[opacity,transform] duration-400 ease-[var(--ease-out-soft)] lg:hidden ${
          mobileOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {site.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  data-active={isActive}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-ink/80 transition-colors hover:bg-ink/[0.04] hover:text-ink data-[active=true]:bg-ink data-[active=true]:text-paper"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="text-ink/30 group-data-[active=true]/navItem:text-paper/70"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="mt-1 px-1 pb-1">
            <Link
              href={site.cta.primary.href}
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center rounded-2xl bg-ink text-[0.9rem] font-medium text-paper"
            >
              {site.cta.primary.label}
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
