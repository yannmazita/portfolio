// src/common/components/Layout/ThemeButton.tsx
import { cn } from "@/common/shadcn/lib/utils";
import { toggleTheme, useIsDark } from "@/core/stores/themeStore";

/** A word that names the other mode and switches to it. */
export const ThemeButton: React.FC<{ className?: string }> = ({
  className,
}) => {
  const isDark = useIsDark();

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className={cn("cursor-pointer", className)}
    >
      {isDark ? "light" : "dark"}
    </button>
  );
};
