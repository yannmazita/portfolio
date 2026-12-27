// src/features/home/components/Terminal.tsx
import { cn } from "@/common/shadcn/lib/utils";

interface TerminalProps {
  /** The lines of text to display. */
  lines: string[];
  /** Whether the typing animation is complete. */
  isComplete: boolean;
  className?: string;
}

/**
 * A component that renders text with a terminal-like appearance.
 */
export const Terminal: React.FC<TerminalProps> = ({
  lines,
  isComplete,
  className,
}) => {
  return (
    // As tall as the finished text, so nothing below moves while it is typed.
    <div className={cn("box-content min-h-[3lh] text-left", className)}>
      {lines.map((line, index) => (
        <div key={index}>
          <span className="text-sea mr-2">{">"}</span>
          <span>{line}</span>
          {!isComplete && index === lines.length - 1 && (
            <span className="animate-caret-blink ml-1" aria-hidden="true">
              _
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
