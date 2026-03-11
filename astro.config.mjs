// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example.com",
  integrations: [
    mdx(),
    sitemap(),
    {
      name: "test-integration",
      hooks: {
        "astro:build:done": ({ assets }) => {
          console.log("🚨 [astro.config.mjs:14] assets:", assets);
        },
      },
    },
  ],
});
