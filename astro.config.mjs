import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ai3dcompare.com",
  trailingSlash: "never",
  output: "static",
  build: {
    format: "file",
  },
});
