import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://anzu.illien.dev",
  output: "static",
  i18n: {
    locales: ["en", "es"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  // The styles and the script travel inside each page: no request stands between the HTML
  // and the first paint.
  build: { inlineStylesheets: "always" },
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 8192 },
  },
});
