import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // K-13: Lintlenmeyen dizinler
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Eski vanilla JS — Node/React kuralları uygulanamaz
    "legacy-static/**",
    // Deno runtime — Node ESLint kurallarıyla uyuşmaz
    "supabase/functions/**",
    // Test sonuçları ve dışa aktarım
    "test-results/**",
    "tests/results.json",
  ]),
  // 6A.4: Prettier ile çakışan biçim kurallarını kapat (en sonda olmalı)
  eslintConfigPrettier,
]);

export default eslintConfig;
