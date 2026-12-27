// src/core/stores/themeStore.ts
import { create } from "zustand";

// Also read by the script in index.html, which sets the class before the
// first paint.
const STORAGE_KEY = "::THEME::";

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

interface ThemeState {
  isDark: boolean;
}

const useThemeStore = create<ThemeState>()(() => ({
  isDark: document.documentElement.classList.contains("dark"),
}));

const applyTheme = (isDark: boolean) => {
  document.documentElement.classList.toggle("dark", isDark);
  useThemeStore.setState({ isDark });
};

// The system setting counts until the visitor chooses something else.
systemDark.addEventListener("change", () => {
  if (!localStorage.getItem(STORAGE_KEY)) applyTheme(systemDark.matches);
});

export const toggleTheme = () => {
  const isDark = !useThemeStore.getState().isDark;

  if (isDark === systemDark.matches) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  }

  applyTheme(isDark);
};

export const useIsDark = () => useThemeStore((state) => state.isDark);
