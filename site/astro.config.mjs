import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// The site is served from the apex domain named by the CNAME file at the root of the repository.
export default defineConfig({
  site: "https://eolentislabs.com",
  trailingSlash: "always",
  build: { format: "directory" },
  vite: { plugins: [tailwindcss()] },
});
