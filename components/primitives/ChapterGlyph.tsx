type Props = {
  kind: "spark" | "hands" | "ai";
  className?: string;
};

export function ChapterGlyph({ kind, className }: Props) {
  if (kind === "spark") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 L13.4 9.4 L20 11 L13.4 12.6 L12 19" />
        <path d="M5 7 L7 8 M5 16 L7 15 M3 11.5 L5 11.5" opacity="0.6" />
      </svg>
    );
  }
  if (kind === "hands") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 11 L6 8 a1 1 0 0 1 2 0 L8 11" />
        <path d="M8 11 L8 6.5 a1 1 0 0 1 2 0 L10 11" />
        <path d="M10 11 L10 7 a1 1 0 0 1 2 0 L12 12" />
        <path d="M12 12 L12 9 a1 1 0 0 1 2 0 L14 13" />
        <path d="M6 11 C 4 13, 5 17, 8 19 L 14 19 C 17 19, 18 16, 18 13 L 18 11 a1 1 0 0 0 -2 0 L 16 13" />
      </svg>
    );
  }
  // ai
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="7" width="14" height="11" rx="3" />
      <circle cx="9.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <path d="M12 4 L12 7" />
      <path d="M3 12 L5 12 M19 12 L21 12" opacity="0.6" />
    </svg>
  );
}
