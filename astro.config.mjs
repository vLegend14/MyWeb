import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // site: "https://vlegend14.github.io",
  base: "/MyWeb/",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    server: {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    },
    preview: {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    },
  },
});