import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev server proxies any /api request to the Express backend on :3001,
// so the frontend can call relative paths like fetch("/api/entries").
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
