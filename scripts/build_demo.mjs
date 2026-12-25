import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function resolveMoon() {
  if (process.env.MOON_BIN) return process.env.MOON_BIN;
  if (process.platform === "win32") {
    const candidate = join(process.env.USERPROFILE ?? "", ".moon", "bin", "moon.exe");
    if (existsSync(candidate)) return candidate;
  }
  return "moon";
}

const moon = resolveMoon();
const build = spawnSync(moon, ["build", "--target", "js", "--release"], {
  cwd: root,
  stdio: "inherit",
});
if (build.error) {
  console.error(build.error.message);
  process.exit(1);
}
if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const artifact = join(
  root,
  "_build",
  "js",
  "release",
  "build",
  "src",
  "js_bridge",
  "js_bridge.js",
);
if (!existsSync(artifact)) {
  console.error(`JS bridge artifact not found: ${artifact}`);
  process.exit(1);
}

const apiFooter = `
;(function (global) {
  "use strict";
  if (!global) return;
  var api = {
    evaluate: global.evaluate,
    validate_ruleset: global.validate_ruleset,
  };
  global.MoonShield = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
`;

const output = join(root, "demo", "moonshield.js");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, readFileSync(artifact, "utf8") + apiFooter, "utf8");
const bytes = readFileSync(output).length;
console.log(`Built ${output} (${bytes} bytes)`);
