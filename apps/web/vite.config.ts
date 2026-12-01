import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

const apiTarget = "http://127.0.0.1:3001";

export default defineConfig({
  server: {
    port: 3000,
    host: true,
    fs: { allow: [repoRoot] },
    proxy: {
      "/api": { target: apiTarget, changeOrigin: true },
      "/socket.io": { target: apiTarget, changeOrigin: true, ws: true },
    },
  },
  resolve: {
    alias: {
      "@werewolf/game-rules/catalog": fileURLToPath(
        new URL("../../packages/game-rules/src/catalog.ts", import.meta.url),
      ),
    },
  },
  plugins: [tanstackStart(), viteReact()],
});
