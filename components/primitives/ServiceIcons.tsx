type IconProps = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Lifebuoy({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M5.6 5.6 L9.5 9.5 M14.5 14.5 L18.4 18.4 M18.4 5.6 L14.5 9.5 M9.5 14.5 L5.6 18.4" />
    </svg>
  );
}

export function ScrollIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M7 4 L17 4 a2 2 0 0 1 2 2 L19 18 a2 2 0 0 1 -2 2 L9 20" />
      <path d="M9 4 a2 2 0 0 0 -2 2 L7 18 a2 2 0 0 1 -2 2 a2 2 0 0 1 -2 -2 L 3 7 L 7 7" />
      <path d="M10 9 L16 9 M10 12 L16 12 M10 15 L14 15" />
    </svg>
  );
}

export function Compass({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15 L 11 11 L 15 9 L 13 13 Z" />
    </svg>
  );
}

export function Handshake({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M3 13 L 6 10 L 11 14 L 12 13 L 14 15 L 16 13 L 18 14 L 21 11" />
      <path d="M6 10 L 9 7 L 13 9 L 16 7 L 19 10" />
      <path d="M11 14 L 13 16 M14 15 L 15 17" />
    </svg>
  );
}

export function Robot({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 4 L 12 8" />
      <circle cx="12" cy="3.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <path d="M9 16.5 L 15 16.5" />
      <path d="M2 13 L 4 13 M20 13 L 22 13" />
    </svg>
  );
}

export function Microphone({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11 a7 7 0 0 0 14 0" />
      <path d="M12 18 L 12 21 M9 21 L 15 21" />
    </svg>
  );
}
