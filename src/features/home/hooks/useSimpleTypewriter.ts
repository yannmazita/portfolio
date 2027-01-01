// src/features/home/hooks/useSimpleTypewriter.ts
import { useState, useEffect } from "react";

interface TypewriterOptions {
  speed?: number;
  startDelay?: number;
}

const DEFAULT_SPEED = 50;
const DEFAULT_START_DELAY = 0;

/**
 * Creates a typewriter effect for a single string.
 * @param text - The full string to be typed out.
 * @param start - A boolean to trigger the typing animation.
 * @param options - Configuration for speed and start delay.
 * @returns An object with the text to display and a completion status.
 */
export const useSimpleTypewriter = (
  text: string,
  start: boolean,
  options: TypewriterOptions = {},
) => {
  const { speed = DEFAULT_SPEED, startDelay = DEFAULT_START_DELAY } = options;
  const [displayText, setDisplayText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!start || !text) return;

    let typingInterval: ReturnType<typeof setInterval> | undefined;
    const startTimeout = setTimeout(() => {
      let i = 0;
      typingInterval = setInterval(() => {
        if (i < text.length) {
          i++;
          setDisplayText(text.substring(0, i));
        } else {
          clearInterval(typingInterval);
          setIsDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(typingInterval);
      // Start over if the text changes or the animation is stopped
      setDisplayText("");
      setIsDone(false);
    };
  }, [text, start, speed, startDelay]);

  return { displayText, isTyping: start && text !== "" && !isDone };
};
