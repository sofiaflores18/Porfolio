import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";
import { sectionBands } from "./src/lib/section-bands.mjs";

export default defineConfig({
  output: "static",
  markdown: { processor: unified({ rehypePlugins: [sectionBands] }) },
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
