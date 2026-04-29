import type { ReactNode } from "react";

type Tone = "paper" | "cream" | "mocha" | "chocolate";

type Props = {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  /** if true, applies generous py-32 md:py-48 spacing per gpt-taste cinematic spacing rule */
  spacious?: boolean;
};

const toneClasses: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  cream: "bg-cream text-ink",
  mocha: "mocha-gradient text-ink",
  chocolate: "bg-chocolate text-paper",
};

export function SectionShell({
  id,
  tone = "paper",
  className = "",
  spacious = true,
  children,
}: Props) {
  return (
    <section
      id={id}
      className={`relative ${toneClasses[tone]} ${spacious ? "py-28 md:py-44" : "py-12"} ${className}`}
    >
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-16">
        {children}
      </div>
    </section>
  );
}
