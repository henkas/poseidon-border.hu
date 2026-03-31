import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://poseidon-border.hu",
  output: "server",
  adapter: cloudflare({
    imageService: "compile",
  }),
});
