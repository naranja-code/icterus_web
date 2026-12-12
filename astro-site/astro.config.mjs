// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://icterus.com.ve",
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: ["node_modules"],
          quietDeps: true,
          silenceDeprecations: [
            "import",
            "color-functions",
            "global-builtin",
            "if-function",
          ],
        },
      },
    },
  },
});
