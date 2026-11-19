import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // TODO: sustituir por el dominio definitivo antes del despliegue
  site: "https://www.consermuca.example",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
