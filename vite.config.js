import { configDefaults } from "vitest/config";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// On Windows a shell can start in "c:\" while Node resolves files under "C:\". Vitest then loads two copies
// of itself and every suite fails with "failed to find the current suite". Pinning the root with an
// upper-case drive letter keeps one copy, whatever the shell's working directory looks like.
const root = dirname(fileURLToPath(import.meta.url)).replace(/^[a-z]:/, (d) => d.toUpperCase());

// Three.js and Paper.js are loaded with dynamic import(), so they arrive in their own files
// after the text of the page.
export default defineConfig({
  root,
  plugins: [react()],
  // True when the build has the email key, so the contact form can send by itself (see api/contact.js).
  // Only this yes or no reaches the browser, never the key.
  define: { __CONTACT_DIRECT__: JSON.stringify(Boolean(process.env.RESEND_API_KEY)) },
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
