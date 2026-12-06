import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Three.js and Paper.js are loaded with dynamic import(), so they arrive in their own files
// after the text of the page.
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 600 },
});
