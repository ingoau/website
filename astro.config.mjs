// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";
import Icons from "unplugin-icons/vite";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import { codeBlocks, externalLinks } from "./src/lib/markdown.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://ingo.au",
  vite: {
    plugins: [
      tailwindcss(),
      Icons({
        compiler: "astro",
      }),
    ],
  },

  prefetch: {
    prefetchAll: true,
  },

  markdown: {
    shikiConfig: {
      theme: "catppuccin-mocha",
      wrap: true,
    },
    processor: satteri({
      // Keep quotes and dashes exactly as written in the content.
      features: { smartPunctuation: false },
      hastPlugins: [codeBlocks, externalLinks],
    }),
  },

  integrations: [react(), sitemap()],

  compressHTML: true,

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: ["100 900"],
    },
    {
      provider: fontProviders.google(),
      name: "Outfit",
      cssVariable: "--font-outfit",
      weights: ["100 900"],
    },
  ],

  adapter: cloudflare({ imageService: "compile" }),
});
