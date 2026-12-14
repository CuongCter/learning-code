import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Môn học không được import môn khác (chỉ được dùng @/core và file trong chính môn đó).
  {
    files: ["src/subjects/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/subjects/*", "../../*", "../../../*"],
              message: "Môn học không được import môn khác. Dùng @/core hoặc import tương đối trong cùng môn.",
            },
          ],
        },
      ],
    },
  },
  // core không biết môn cụ thể; chỉ registry.ts được import subjects.
  {
    files: ["src/core/**/*.{ts,tsx}"],
    ignores: ["src/core/registry.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["@/subjects/*"], message: "core không được phụ thuộc môn học cụ thể." }] },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
