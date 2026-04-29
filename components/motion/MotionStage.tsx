"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  ScrollTrigger,
  SplitText,
  registerGsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export function MotionStage() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();

      if (prefersReducedMotion()) {
        gsap.set(
          "[data-hero-title], [data-hero-sparkle], [data-hero-eyebrow], [data-hero-sub], [data-hero-ctas], [data-stat], [data-chapter], [data-chapter-body], [data-service-card], [data-role-card], [data-closer-bullet], [data-contact-title], [data-marquee-track], [data-featured-track], [data-testimonial-card]",
          { clearProps: "all", opacity: 1, x: 0, y: 0 }
        );
        return;
      }

      // ----- HERO -----
      const heroTitleEl =
        document.querySelector<HTMLElement>("[data-hero-title]");
      if (heroTitleEl) {
        const split = new SplitText(heroTitleEl, { type: "words,chars" });
        gsap.from(split.chars, {
          yPercent: 110,
          opacity: 0,
          rotate: 6,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.025,
          delay: 0.2,
        });
      }

      gsap.from("[data-hero-eyebrow]", {
        opacity: 0,
        y: 14,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.05,
      });

      const heroSubEl =
        document.querySelector<HTMLElement>("[data-hero-sub]");
      if (heroSubEl) {
        const split = new SplitText(heroSubEl, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.15, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.02,
            delay: 0.55,
          }
        );
      }

      gsap.from("[data-hero-ctas] > *", {
        opacity: 0,
        y: 18,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.85,
      });

      gsap.from("[data-hero-sparkle]", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        delay: 1.1,
      });

      // ----- STATS -----
      const statEls = gsap.utils.toArray<HTMLElement>("[data-stat]");
      statEls.forEach((stat) => {
        const numberEl = stat.querySelector<HTMLElement>("[data-stat-number]");
        const target = Number(stat.dataset.statValue ?? 0);
        if (!numberEl) return;
        ScrollTrigger.create({
          trigger: stat,
          start: "top 85%",
          once: true,
          onEnter: () => {
            const obj = { v: 0 };
            numberEl.textContent = "0+";
            gsap.fromTo(
              stat,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
            );
            gsap.to(obj, {
              v: target,
              duration: 1.2,
              ease: "power3.out",
              onUpdate: () => {
                numberEl.textContent = `${Math.floor(obj.v)}+`;
              },
              onComplete: () => {
                numberEl.textContent = `${target}+`;
              },
            });
          },
        });
      });

      // ----- PATH (pinned rail + scrubbed reveal + active chapter sync) -----
      const pathSticky =
        document.querySelector<HTMLElement>("[data-path-sticky]");
      const pathRail =
        document.querySelector<HTMLElement>("[data-path-rail]");
      const pathChapters = document.querySelector<HTMLElement>(
        "[data-path-chapters]"
      );
      if (pathSticky && pathRail && pathChapters) {
        ScrollTrigger.matchMedia({
          "(min-width: 1024px)": () => {
            ScrollTrigger.create({
              trigger: pathRail,
              start: "top 96px",
              endTrigger: pathChapters,
              end: "bottom bottom",
              pin: pathSticky,
              pinSpacing: false,
            });
          },
        });
      }

      const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]");
      chapters.forEach((chap) => {
        const titleEl = chap.querySelector<HTMLElement>(
          "[data-chapter-title]"
        );
        const bodyEl = chap.querySelector<HTMLElement>("[data-chapter-body]");

        if (titleEl) {
          const split = new SplitText(titleEl, { type: "words" });
          gsap.from(split.words, {
            yPercent: 80,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.04,
            scrollTrigger: {
              trigger: chap,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });
        }

        if (bodyEl) {
          const split = new SplitText(bodyEl, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.15 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.04,
              scrollTrigger: {
                trigger: chap,
                start: "top 65%",
                end: "bottom 70%",
                scrub: true,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: chap,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            const id = chap.dataset.chapterId;
            const indicators = document.querySelectorAll<HTMLElement>(
              `[data-chapter-index="${id}"]`
            );
            indicators.forEach((el) => {
              el.dataset.active = self.isActive ? "true" : "false";
            });
          },
        });
      });

      // ----- SERVICES (card stack reveal + tilt on hover) -----
      const serviceCards = gsap.utils.toArray<HTMLElement>(
        "[data-service-card]"
      );
      serviceCards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 90, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: i * 0.06,
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // ----- EXPERIENCE marquee (infinite linear scroll + image scale-fade) -----
      const track = document.querySelector<HTMLElement>("[data-marquee-track]");
      if (track) {
        const half = track.scrollWidth / 2;
        const wrapX = gsap.utils.wrap(-half, 0);
        gsap.set(track, { x: 0 });
        const marqueeTween = gsap.to(track, {
          x: `-=${half}`,
          duration: 50,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x) => `${wrapX(parseFloat(x as string))}px`,
          },
        });

        const wrap = document.querySelector<HTMLElement>(
          "[data-marquee-wrapper]"
        );
        if (wrap) {
          wrap.addEventListener("mouseenter", () =>
            marqueeTween.timeScale(0.15)
          );
          wrap.addEventListener("mouseleave", () => marqueeTween.timeScale(1));
        }

        // Image scale-fade physics on each card as it crosses viewport
        const cards = gsap.utils.toArray<HTMLElement>("[data-marquee-card]");
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.85 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                end: "top 50%",
                scrub: true,
              },
            }
          );
        });
      }

      // ----- FEATURED RIBBON marquee -----
      const fTrack = document.querySelector<HTMLElement>(
        "[data-featured-track]"
      );
      if (fTrack) {
        const half = fTrack.scrollWidth / 2;
        const wrapX = gsap.utils.wrap(-half, 0);
        gsap.set(fTrack, { x: 0 });
        const fTween = gsap.to(fTrack, {
          x: `-=${half}`,
          duration: 60,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x) => `${wrapX(parseFloat(x as string))}px`,
          },
        });
        const fWrap = document.querySelector<HTMLElement>(
          "[data-featured-marquee]"
        );
        if (fWrap) {
          fWrap.addEventListener("mouseenter", () => fTween.timeScale(0.2));
          fWrap.addEventListener("mouseleave", () => fTween.timeScale(1));
        }
      }

      // ----- TESTIMONIALS (stacking on scroll + scrub quote reveal) -----
      const testimonials = gsap.utils.toArray<HTMLElement>(
        "[data-testimonial-card]"
      );
      testimonials.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
        const quote = card.querySelector<HTMLElement>("p");
        if (quote) {
          const split = new SplitText(quote, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.025,
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                end: "bottom 60%",
                scrub: true,
              },
            }
          );
        }
      });

      // ----- ABOUT (alternating drift) -----
      const roleCards = gsap.utils.toArray<HTMLElement>("[data-role-card]");
      roleCards.forEach((card, i) => {
        const fromX = i % 2 === 0 ? -40 : 40;
        const fromRot = i % 2 === 0 ? -3 : 3;
        gsap.fromTo(
          card,
          { x: fromX, rotation: fromRot, opacity: 0 },
          {
            x: 0,
            rotation: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // ----- CLOSER (split title + bullets) -----
      const closerTitle = document.querySelector<HTMLElement>(
        "[data-closer-title]"
      );
      if (closerTitle) {
        const split = new SplitText(closerTitle, {
          type: "lines,words",
          linesClass: "overflow-hidden",
        });
        gsap.from(split.words, {
          yPercent: 110,
          duration: 1,
          ease: "expo.out",
          stagger: 0.025,
          scrollTrigger: {
            trigger: closerTitle,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      gsap.from("[data-closer-bullet]", {
        x: -30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: "[data-closer-bullet]",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // ----- CONTACT title -----
      const contactTitle = document.querySelector<HTMLElement>(
        "[data-contact-title]"
      );
      if (contactTitle) {
        const split = new SplitText(contactTitle, { type: "chars" });
        gsap.from(split.chars, {
          yPercent: 110,
          opacity: 0,
          rotate: 6,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.02,
          scrollTrigger: {
            trigger: contactTitle,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      ScrollTrigger.refresh();
    },
    { scope: root }
  );

  return <div ref={root} aria-hidden className="contents" />;
}
