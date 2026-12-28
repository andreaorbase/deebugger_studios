import { defineConfig } from "astro/config";

export default defineConfig({
  // Keep the spaces between words and links as written
  compressHTML: false,
  // Load a page when the visitor points at its link, so it opens at once
  prefetch: { prefetchAll: true },
});
