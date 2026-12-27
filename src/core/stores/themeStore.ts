// src/core/stores/themeStore.ts
import { create } from "zustand";

// Also read by the script in index.html, which sets the class before the
// first paint. The site is dark unless the visitor chose light.
const STORAGE_KEY = "::THEME::";

interface ThemeState {
  isDark: boolean;
}

const useThemeStore = create<ThemeState>()(() => ({
  isDark: document.documentElement.classList.contains("dark"),
}));

export const toggleTheme = () => {
  const isDark = !useThemeStore.getState().isDark;

  localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  document.documentElement.classList.toggle("dark", isDark);
  useThemeStore.setState({ isDark });
};

export const useIsDark = () => useThemeStore((state) => state.isDark);
