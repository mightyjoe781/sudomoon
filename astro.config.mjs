import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";

import sitemap from "@astrojs/sitemap";
import rehypeExternalLinks from "rehype-external-links";
import rehypePresetMinify from "rehype-preset-minify";
import react from "@astrojs/react";

const rehypeExternalLinksConfig = [
  rehypeExternalLinks,
  { target: "_blank", rel: ["noopener", "noreferrer"] },
];

// https://astro.build/config
export default defineConfig({
  site: "https://sudomoon.com",
  trailingSlash: "never",
  // output: 'server', should add an adapter for this option
  integrations: [
    mdx({
      processor: unified({
        smartypants: true,
        rehypePlugins: [rehypeExternalLinksConfig, rehypePresetMinify],
      }),
    }),
    react(),
    sitemap({
      filter: (page) => !page.includes("--delist"),
    }),
  ],
  // keep whitespace between inline elements as before
  compressHTML: true,
  markdown: {
    processor: unified({
      smartypants: true,
      rehypePlugins: [rehypeExternalLinksConfig],
    }),
    shikiConfig: {
      theme: "one-dark-pro",
    },
  },
});
