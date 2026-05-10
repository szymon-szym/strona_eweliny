import { defineConfig } from "vitest/config";
import { getViteConfig } from "astro/config";

export default defineConfig(
  await getViteConfig({
    test: {
      include: ["src/**/*.test.ts"],
    },
  })
);
