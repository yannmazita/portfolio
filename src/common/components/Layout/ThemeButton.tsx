// src/common/components/Layout/ThemeButton.tsx
import { MoonIcon, SunIcon } from "lucide-react";
import { buttonVariants } from "@/common/shadcn/ui/button-variants";
import { toggleTheme, useIsDark } from "@/core/stores/themeStore";

export const ThemeButton: React.FC = () => {
  const isDark = useIsDark();
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className={buttonVariants({ variant: "ghost", size: "icon" })}
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};
