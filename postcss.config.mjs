import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
// Retain Next's default browser transforms before trimming unused selectors.
const browsers = require("next/dist/shared/lib/modern-browserslist-target");

export default {
  plugins: [
    "next/dist/compiled/postcss-flexbugs-fixes",
    ["next/dist/compiled/postcss-preset-env", {
      browsers,
      autoprefixer: { flexbox: "no-2009" },
      stage: 3,
      features: { "custom-properties": false },
    }],
    [path.join(process.cwd(), "scripts", "postcss-trim-unused.cjs"), {}],
  ],
};
