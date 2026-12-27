// src/common/components/Lightning/Lightning.tsx
import { useMemo, useRef } from "react";
import { cn } from "@/common/shadcn/lib/utils";
import { useMediaQuery } from "@/common/hooks/useMediaQuery";
import { useIsDark } from "@/core/stores/themeStore";
import { LightningOptions } from "./types";
import { useLightning } from "./useLightning";

interface LightningProps {
  /** Define this outside the component: a new object restarts the effect. */
  options: Partial<LightningOptions>;
  className?: string;
}

const COLORS = {
  dark: {
    strokeColor: "rgb(220, 235, 255)",
    blurColor: "rgba(120, 180, 255, 0.8)",
  },
  // Pale bolts would not show on the light background.
  light: {
    strokeColor: "rgb(50, 75, 89)",
    blurColor: "rgba(80, 140, 185, 0.8)",
  },
};

const LightningCanvas: React.FC<LightningProps> = ({ options, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDark = useIsDark();
  const allOptions = useMemo(
    () => ({ ...options, ...(isDark ? COLORS.dark : COLORS.light) }),
    [options, isDark],
  );
  useLightning(canvasRef, allOptions);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
    />
  );
};

/**
 * Lightning over the nearest positioned ancestor. Give it a size with
 * `className`. Nothing is drawn for visitors who prefer reduced motion.
 */
export const Lightning: React.FC<LightningProps> = (props) => {
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );

  return prefersReducedMotion ? null : <LightningCanvas {...props} />;
};
