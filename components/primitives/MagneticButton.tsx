"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "pill";
  className?: string;
  external?: boolean;
};

export function MagneticButton({
  href,
  children,
  variant = "solid",
  className = "",
  external,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    const label = labelRef.current;
    if (!el || !label) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
    label.style.transform = `translate(${x * 0.08}px, ${y * 0.1}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    const label = labelRef.current;
    if (!el || !label) return;
    el.style.transform = "translate(0,0)";
    label.style.transform = "translate(0,0)";
  };

  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[background,color,box-shadow] duration-500 ease-[var(--ease-out-soft)] will-change-transform";
  const sizing = "h-12 px-7 text-[0.95rem]";
  const variants: Record<NonNullable<Props["variant"]>, string> = {
    solid: "bg-ink text-paper hover:bg-chocolate",
    ghost:
      "bg-transparent text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/40 hover:bg-ink/[0.03]",
    pill: "bg-paper/70 backdrop-blur-md text-ink ring-1 ring-inset ring-ink/10 hover:bg-paper",
  };

  const inner = (
    <span ref={labelRef} className="inline-flex items-center gap-2 transition-transform duration-500 ease-[var(--ease-out-soft)]">
      {children}
    </span>
  );

  const props = {
    ref,
    className: `${base} ${sizing} ${variants[variant]} ${className}`,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    style: { transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1), background 0.4s, color 0.4s, box-shadow 0.4s" },
  };

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} {...props}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {inner}
    </Link>
  );
}
