import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    // @babel/core stays at 7: with 8, React Compiler 1.0 skips functions that
    // have default values in destructured parameters.
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  envDir: "./",
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
