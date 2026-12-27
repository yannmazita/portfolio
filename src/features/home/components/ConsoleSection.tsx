// src/features/home/components/ConsoleSection.tsx
import { useRef } from "react";
import { useMediaQuery } from "@/common/hooks/useMediaQuery";
import { useHasBeenSeen } from "../hooks/useHasBeenSeen";
import { useTypewriter } from "../hooks/useTypewriter";
import { SystemStats } from "./SystemStats";
import { Terminal } from "./Terminal";

const TYPING_SEQUENCE: string[] = [
  "Connecting to console...",
  "Authenticating...",
  "Connection established.",
];
const NOTHING_YET: string[] = [];

/** The terminal and the system stats. Typing starts once they are in view. */
export const ConsoleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const hasBeenSeen = useHasBeenSeen(sectionRef);
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const { displayLines, isComplete } = useTypewriter(
    hasBeenSeen ? TYPING_SEQUENCE : NOTHING_YET,
    { speed: 30, lineDelay: 100 },
  );

  return (
    <section
      ref={sectionRef}
      className="bg-card text-card-foreground mx-auto w-full max-w-2xl overflow-hidden rounded-lg border font-mono"
    >
      <Terminal
        lines={prefersReducedMotion ? TYPING_SEQUENCE : displayLines}
        isComplete={prefersReducedMotion || isComplete}
        className="bg-muted border-b p-4 sm:px-6"
      />
      <SystemStats
        startAnimations={prefersReducedMotion || isComplete}
        className="p-4 sm:p-6"
      />
    </section>
  );
};
