import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { env } from "process";

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    cssMinify: "esbuild",
  },
  server: {
    port: 8001,
  },
  plugins: [tailwindcss(), react()],
  define: {
    "process.env.VITE_GOOGLE_BOOKS_API_TOKEN": JSON.stringify(
      env.VITE_GOOGLE_BOOKS_API_TOKEN,
    ),
  },
});
