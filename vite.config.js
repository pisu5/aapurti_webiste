import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    port: 5174,
    proxy: {
      "/api": {
        target: "https://aapurti-backend-590293898714.asia-southeast1.run.app",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
