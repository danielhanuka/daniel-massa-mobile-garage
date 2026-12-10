import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/*
 * Project guard rails for class strings in app/ and components/
 * (see docs/09-dev-conventions.md):
 *  - RTL: logical properties only. Physical left/right utilities are errors.
 *  - Tokens only: arbitrary values with raw colours/units (`p-[13px]`,
 *    `bg-[#fff]`, `duration-[300ms]`) are errors. Use token utilities, or
 *    `prop-(--token)` for a token without a named utility.
 */
const PHYSICAL_DIRECTION =
  "/(^|\\s)([a-z]+:)*-?(ml|mr|pl|pr|left|right|border-l|border-r|rounded-l|rounded-r|rounded-tl|rounded-tr|rounded-bl|rounded-br|scroll-ml|scroll-mr|scroll-pl|scroll-pr)-|(^|\\s)([a-z]+:)*text-(left|right)(\\s|$)/";
const RAW_ARBITRARY_VALUE = "/-\\[[^\\]]*(#[0-9a-fA-F]|\\d(px|rem|em|ms|s|deg|vh|vw|dvh|%))/";

const message = {
  physical:
    "RTL: use logical utilities (ms-/me-/ps-/pe-/start-/end-/text-start/text-end), not left/right.",
  raw: "Tokens only: no raw values in arbitrary classes. Use a token utility or prop-(--token).",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `Literal[value=${PHYSICAL_DIRECTION}]`, message: message.physical },
        { selector: `TemplateElement[value.raw=${PHYSICAL_DIRECTION}]`, message: message.physical },
        { selector: `Literal[value=${RAW_ARBITRARY_VALUE}]`, message: message.raw },
        { selector: `TemplateElement[value.raw=${RAW_ARBITRARY_VALUE}]`, message: message.raw },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "test-results/**",
    "playwright-report/**",
  ]),
]);

export default eslintConfig;
