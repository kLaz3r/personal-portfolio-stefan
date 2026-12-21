import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const site =
  process.env.PUBLIC_SITE_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://stefannasturas.vercel.app";

export default defineConfig({
  site,
  trailingSlash: "never",
  build: {
    format: "file",
  },
  redirects: {
    "/business": "/",
    "/gallery": "/",
    "/graphics-gallery": "/",
    "/blog": "/",
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ["192.168.3.9"],
    },
  },
});
