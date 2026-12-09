/** Brand mark: three graph nodes (input → tool → answer) on ink. Palette-only. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#142b2f" />
      <path d="M9 22 16 10l7 12" fill="none" stroke="#97d8c6" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9" cy="22" r="3.2" fill="#fbf8f1" />
      <circle cx="16" cy="10" r="3.2" fill="#97d8c6" />
      <circle cx="23" cy="22" r="3.2" fill="#ec7e4a" />
    </svg>
  );
}
