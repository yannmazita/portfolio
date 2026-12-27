// src/features/home/hooks/useHasBeenSeen.ts
import { RefObject, useEffect, useState } from "react";

/**
 * Tells whether an element has been scrolled into view at least once.
 * @param ref - The element to watch.
 */
export const useHasBeenSeen = (ref: RefObject<Element | null>): boolean => {
  const [hasBeenSeen, setHasBeenSeen] = useState(false);

  useEffect(() => {
    if (!ref.current || hasBeenSeen) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasBeenSeen(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, hasBeenSeen]);

  return hasBeenSeen;
};
