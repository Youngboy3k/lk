type Props = {
  className?: string;
  title?: string;
};

export function LKMonogram({ className, title = "LK" }: Props) {
  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>{title}</title>
      <path d="M22 10 C 14 24, 12 50, 18 70 C 22 80, 30 82, 38 76 C 46 70, 50 60, 50 50" />
      <path d="M50 18 C 54 28, 56 42, 56 56 C 56 66, 60 74, 70 74 C 80 74, 90 66, 96 58" />
      <path d="M62 50 C 70 44, 80 40, 90 38 C 100 36, 108 40, 110 50 C 110 58, 100 64, 92 60" />
      <circle cx="100" cy="78" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
