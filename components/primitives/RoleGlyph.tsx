type Props = {
  kind: "family" | "globe" | "mic" | "violin" | "comfort" | "sustain";
  className?: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function RoleGlyph({ kind, className }: Props) {
  switch (kind) {
    case "family":
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <circle cx="8" cy="8" r="2.5" />
          <circle cx="16" cy="8" r="2.5" />
          <path d="M3 19 c1-3 3-5 5-5 s4 2 5 5" />
          <path d="M11 19 c1-3 3-5 5-5 s4 2 5 5" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12 L 21 12 M12 3 C 8 7, 8 17, 12 21 M12 3 C 16 7, 16 17, 12 21" />
        </svg>
      );
    case "mic":
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11 a7 7 0 0 0 14 0 M12 18 L 12 21" />
        </svg>
      );
    case "violin":
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M5 19 L 15 9" />
          <path d="M5 19 L 7 21 L 17 11 L 15 9 Z" />
          <path d="M16 8 C 18 6, 20 6, 21 8 C 22 10, 19 11, 18 10" />
          <path d="M3 17 L 5 19" />
        </svg>
      );
    case "comfort":
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M3 11 L 5 11 L 5 8 a3 3 0 0 1 3 -3 L 16 5 a3 3 0 0 1 3 3 L 19 11 L 21 11 a1 1 0 0 1 1 1 L 22 17 a1 1 0 0 1 -1 1 L 3 18 a1 1 0 0 1 -1 -1 L 2 12 a1 1 0 0 1 1 -1 Z" />
          <path d="M5 11 L 19 11" />
        </svg>
      );
    case "sustain":
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M12 21 C 6 17, 4 12, 6 7 C 8 5, 10 4, 12 4 C 14 4, 16 5, 18 7 C 20 12, 18 17, 12 21 Z" />
          <path d="M12 21 L 12 11" />
          <path d="M12 14 L 9 11 M12 12 L 15 9" />
        </svg>
      );
  }
}
