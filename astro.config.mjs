// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://new-leaf-academy.co.uk",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("/thank-you/") &&
        !page.includes("/tutors/") &&
        !page.includes("/FAQs/"),
    }),
  ],
});