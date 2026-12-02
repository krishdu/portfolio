import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // Emotion injects <style> tags at runtime
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.rss2json.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

/** Add the Content-Security-Policy to production builds only (the dev server needs inline scripts for HMR). */
const cspPlugin = (): Plugin => ({
  name: "inject-csp",
  apply: "build",
  transformIndexHtml: () => [
    { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: CSP }, injectTo: "head-prepend" },
  ],
});

// Served from https://krishdu.github.io/portfolio/ — every asset URL must be
// prefixed with the repository name.
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), cspPlugin()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    outDir: "build",
    // Large project demos are lazy-loaded media, not JS — keep warnings for code only.
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (/[\\/](@chakra-ui|@emotion|framer-motion)[\\/]/.test(id)) return "ui";
          if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return "react";
          return undefined;
        },
      },
    },
  },
});
