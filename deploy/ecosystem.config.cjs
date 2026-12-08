const path = require("node:path");

const releaseDirectory = process.env.FAJ_RELEASE_DIR || path.resolve(__dirname, "..");
const standalone = process.env.NEXT_STANDALONE === "1";

module.exports = {
  apps: [{
    name: "faj-next",
    cwd: releaseDirectory,
    script: standalone ? ".next/standalone/server.js" : "node_modules/next/dist/bin/next",
    args: standalone ? [] : ["start", "--hostname", "127.0.0.1"],
    env: {
      NODE_ENV: "production",
      HOSTNAME: "127.0.0.1",
      PORT: process.env.FAJ_PORT || "3000",
    },
  }],
};
