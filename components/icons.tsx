import type { SVGProps } from "react";

// Hand-drawn set in a consistent 1.5px "light" stroke on a 24px grid (DECISIONS D-09).
const paths = {
  "arrow-right": <path d="M4 12h15M13 6l6 6-6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  download: <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />,
  // Two-tone: the filled detail takes the wavelength accent (--accent) where one is set.
  stopwatch: (
    <>
      <circle cx="13" cy="13.5" r="7" />
      <path d="M11 3h4M13 3v3.5M18.6 7.6 20 6.2M13 13.5V9.6M2.5 10.5h3M1.5 14h3M2.5 17.5h3" />
      <circle cx="13" cy="13.5" r="1.5" fill="var(--accent, currentColor)" stroke="none" />
    </>
  ),
  scales: (
    <>
      <path d="M12 5.5V20M8 20h8M4.5 7.5h15M4.5 7.5 2 14M4.5 7.5 7 14M19.5 7.5 17 14M19.5 7.5 22 14" />
      <path d="M2 14a2.5 2.5 0 0 0 5 0ZM17 14a2.5 2.5 0 0 0 5 0Z" />
      <path d="M2 14a2.5 2.5 0 0 0 5 0Z" fill="var(--accent, currentColor)" stroke="none" opacity="0.55" />
      <circle cx="12" cy="4.3" r="1.5" fill="var(--accent, currentColor)" stroke="none" />
    </>
  ),
  crosshair: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 1.8v3.4M12 18.8v3.4M1.8 12h3.4M18.8 12h3.4" />
      <circle cx="12" cy="12" r="1.3" fill="var(--accent, currentColor)" stroke="none" />
    </>
  ),
  support: (
    <>
      <path d="M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5M18.5 18.5v.4a2.6 2.6 0 0 1-2.6 2.6H14.2" />
      <rect x="3.5" y="12.5" width="4" height="6" rx="2" />
      <rect x="16.5" y="12.5" width="4" height="6" rx="2" />
      <circle cx="12.6" cy="21.5" r="1.5" fill="var(--accent, currentColor)" stroke="none" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  columns: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M9.2 4.5v15M14.8 4.5v15" />
    </>
  ),
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  warning: (
    <>
      <path d="M10.3 4.4 2.9 17.5A2 2 0 0 0 4.6 20.5h14.8a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4.5M12 17.2v.1" />
    </>
  ),
  atom: (
    <>
      <circle cx="12" cy="12" r="1.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    </>
  ),
  wave: <path d="M2.5 12c2 0 2-5 4-5s2 10 4 10 2-10 4-10 2 10 4 10 2-5 3-5" />,
  layers: <path d="m12 3.5 9 4.8-9 4.8-9-4.8 9-4.8ZM3 12.4l9 4.8 9-4.8M3 16.5l9 4.8 9-4.8" />,
  chip: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
      <path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" />
    </>
  ),
  vacuum: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3.5v4.5M12 16v4.5M3.5 12H8M16 12h4.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3 19.5c.5-3.3 3-5.2 6-5.2s5.5 1.9 6 5.2" />
      <circle cx="16.8" cy="9.2" r="2.5" />
      <path d="M16.5 14.3c2.3.2 4 1.8 4.5 4.6" />
    </>
  ),
  graduation: (
    <>
      <path d="m12 4.5 9.5 4.5-9.5 4.5L2.5 9z" />
      <path d="M6.5 11v4.5c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4V11M21.5 9v5" />
    </>
  ),
  expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  sparkle: <path d="M12 3.5 13.8 10l6.7 2-6.7 2L12 20.5 10.2 14l-6.7-2 6.7-2Z" />,
  infinity: <path d="M12 12c-2-2.6-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.4 5.5-4Zm0 0c2 2.6 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.4-5.5 4Z" />,
  leaf: (
    <>
      <path d="M5 19C5 10 10.5 5 20 4.5 19.5 14 14.5 19 5 19Z" />
      <path d="M5 19 13.5 10.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5" />
    </>
  ),
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6M20 7l-3-2" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5", ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
