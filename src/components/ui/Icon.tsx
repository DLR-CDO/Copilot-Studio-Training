const PATHS = {
  check: 'M4 10.5l4 4 8-9',
  lock: 'M5.5 9h9a1 1 0 011 1v6a1 1 0 01-1 1h-9a1 1 0 01-1-1v-6a1 1 0 011-1zM7 9V6.5a3 3 0 016 0V9',
  search: 'M14.5 9a5.5 5.5 0 11-11 0 5.5 5.5 0 0111 0zM13.5 13.5L17 17',
  menu: 'M3 6h14M3 10h14M3 14h14',
  close: 'M5 5l10 10M15 5L5 15',
  right: 'M4 10h12M11 5l5 5-5 5',
  left: 'M16 10H4M9 5l-5 5 5 5',
  up: 'M10 16V4M5 9l5-5 5 5',
  down: 'M10 4v12M5 11l5 5 5-5',
  expand: 'M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6',
  external: 'M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8',
  bookmark: 'M6 3h8a1 1 0 011 1v13l-5-3.5L5 17V4a1 1 0 011-1z',
} as const

export type IconName = keyof typeof PATHS

/** One drawn icon set, so the interface never falls back to text glyphs. Always decorative. */
export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
