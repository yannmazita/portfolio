// src/features/home/hooks/useTypewriter.ts
import { useState, useEffect } from "react";

export interface TypewriterOptions {
  /** Typing speed in milliseconds. */
  speed?: number;
  /** Delay between lines in milliseconds. */
  lineDelay?: number;
}

const DEFAULT_SPEED = 60;
const DEFAULT_LINE_DELAY = 300;

/**
 * Creates a typewriter effect with multiple persistent lines.
 * @param lines - An array of strings to be typed out.
 * @param options - Configuration for speed and delay.
 * @returns An object with the lines to display and a completion status.
 */
export const useTypewriter = (
  lines: string[],
  options: TypewriterOptions = {},
) => {
  const { speed = DEFAULT_SPEED, lineDelay = DEFAULT_LINE_DELAY } = options;

  const [displayLines, setDisplayLines] = useState<string[]>([""]); // Array that the UI will actually render
  const [lineIndex, setLineIndex] = useState(0); // Current typed line index
  const [charIndex, setCharIndex] = useState(0); // Current typed character index from the lineIndex line

  // Whether the last line is fully typed
  const isComplete =
    lineIndex === lines.length - 1 && charIndex >= lines[lineIndex].length;

  // Effect for typing characters of the current line
  useEffect(() => {
    if (isComplete || lineIndex >= lines.length) {
      return;
    }

    // Stop typing if the current line is already complete to prevent
    // retriggering and cancelling the line transition timeout.
    if (charIndex >= lines[lineIndex].length) {
      return;
    }

    const typingTimeout = setTimeout(() => {
      const currentLine = lines[lineIndex];
      setDisplayLines((prev) => {
        const newLines = [...prev];
        newLines[lineIndex] = currentLine.substring(0, charIndex + 1);
        return newLines;
      });
      setCharIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(typingTimeout);
  }, [charIndex, lineIndex, lines, speed, isComplete]);

  // Effect for handling line transitions
  useEffect(() => {
    if (isComplete || lineIndex >= lines.length) {
      return;
    }

    // When the current line is fully typed, move to the next one
    if (charIndex >= lines[lineIndex].length) {
      const lineCompleteTimeout = setTimeout(() => {
        setLineIndex((prev) => prev + 1);
        setCharIndex(0);
        // Add a new empty line for the next typing animation
        setDisplayLines((prev) => [...prev, ""]);
      }, lineDelay);
      return () => clearTimeout(lineCompleteTimeout);
    }
  }, [charIndex, lineIndex, lines, lineDelay, isComplete]);

  return { displayLines, isComplete };
};
