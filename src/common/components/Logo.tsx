// src/common/components/Logo.tsx
import { Link } from "react-router-dom";

/** The globe of mazita.world, sky above and sea below. */
const GlobeMark: React.FC = () => (
  <svg viewBox="0 0 34 34" aria-hidden="true" className="size-[1.15em]">
    <path d="M1.5 16.4A15.5 15.5 0 0 1 32.5 16.4Z" className="fill-glow" />
    <path
      d="M1.5 17.6A15.5 15.5 0 0 0 32.5 17.6Z"
      className="fill-sea dark:fill-sea/55"
    />
  </svg>
);

export const Logo: React.FC = () => (
  <Link
    to="/"
    aria-label="mazita.dev home"
    className="flex items-center gap-[0.35em] text-[clamp(1.375rem,5vw,1.75rem)] leading-none font-semibold tracking-[-0.03em] focus-visible:outline-2 focus-visible:outline-offset-4"
  >
    <GlobeMark />
    mazita.dev
  </Link>
);
