import { configDefaults } from "vitest/config";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Three.js and Paper.js are loaded with dynamic import(), so they arrive in their own files
// after the text of the page.
export default defineConfig({
  plugins: [react()],
  // Multi-page: every route is its own prerendered HTML file, and unknown paths are 404s, not the home page.
  appType: "mpa",
  build: { chunkSizeWarningLimit: 600 },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    css: false,
    // Look for tests only in src/, and never in the copies under .worktrees/. Matching on
    // ".worktrees/**" alone also caught the setup file when tests ran inside a worktree.
    dir: "src",
    exclude: [...configDefaults.exclude, "**/.worktrees/**"],
  },
});
