type Props = {
  className?: string;
};

export function SparkleGlyph({ className }: Props) {
  return (
    <span
      aria-hidden
      className={`inline-flex items-center gap-[0.2em] align-middle ${className ?? ""}`}
    >
      <svg viewBox="0 0 24 24" className="h-[0.85em] w-[0.85em]" fill="currentColor">
        <path d="M12 2 L13.6 9.2 L21 11 L13.6 12.8 L12 22 L10.4 12.8 L3 11 L10.4 9.2 Z" />
      </svg>
      <span className="block h-[3px] w-[3px] rounded-full bg-current opacity-70" />
      <svg viewBox="0 0 24 24" className="h-[0.7em] w-[0.7em]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2 L12 22 M2 12 L22 12 M5 5 L19 19 M19 5 L5 19" opacity="0.45" />
      </svg>
    </span>
  );
}
