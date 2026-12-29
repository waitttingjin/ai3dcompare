import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ai3dcompare.com",
  trailingSlash: "ignore",
  output: "static",
  build: {
    format: "file",
  },
});
