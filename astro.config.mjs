import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";

export default defineConfig({
  // TODO: sustituir por el dominio definitivo antes del despliegue
  site: "https://www.consermuca.example",
  integrations: [sitemap(), solid()],
  vite: {
    plugins: [tailwindcss()],
  },
});
