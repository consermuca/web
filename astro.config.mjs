import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";

export default defineConfig({
  site: "https://www.consermuca.edu.ve",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en", "fr", "de", "it"],
    routing: {
      prefixDefaultLocale: false,
      fallbackType: "rewrite",
    },
    fallback: {
      en: "es",
      fr: "es",
      de: "es",
      it: "es",
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es",
          en: "en",
          fr: "fr",
          de: "de",
          it: "it",
        },
      },
    }),
    solid(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
