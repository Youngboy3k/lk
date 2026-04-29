import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  ratio?: "square" | "portrait";
  priority?: boolean;
};

const ratioClass: Record<NonNullable<Props["ratio"]>, string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

export function Portrait({ src, alt, className = "", ratio = "square", priority }: Props) {
  return (
    <div
      className={`relative ${ratioClass[ratio]} overflow-hidden rounded-[28px] ring-1 ring-ink/10 ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 480px, 90vw"
          className="object-cover"
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 mocha-gradient grain">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-ink/40">
            <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="12" cy="9" r="3.5" />
              <path d="M4 21c1.5-4.5 5-7 8-7s6.5 2.5 8 7" />
            </svg>
            <span className="text-[10px] uppercase tracking-[0.2em]">{alt}</span>
          </div>
        </div>
      )}
    </div>
  );
}
