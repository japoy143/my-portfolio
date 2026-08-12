import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      "/tape-webhook": {
        target: "https://tapeapp.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/tape-webhook/, "/api/catch"),
      },
    },
  },
});
