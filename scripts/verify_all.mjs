import { spawnSync } from "node:child_process";
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const moon = resolveMoon();
const requiredFiles = [
  "LICENSE",
  "NOTICE",
  "README.md",
  "README_EN.md",
  "docs/SPEC.md",
  "demo/index.html",
  "demo/moonshield.js",
  "examples/eval_dataset.json",
  "benchmarks/RESULTS.md",
];
const cliTargets = ["js", "wasm-gc", "wasm", "native"];
const reservedWords = [
  "RGVlcFNlZWs=", "QUk=", "TmVvbg==", "Q2FyYm9u", "ZHNo",
  "VE9fRFNI", "VE9fTkVPTg==", "5pa95bel5Y2V", "Q2hhdEdQVA==",
  "T3BlbkFJ", "Q2xhdWRl", "R2VtaW5p", "Q29waWxvdA==",
].map((value) => Buffer.from(value, "base64").toString("utf8"));
const reservedPattern = new RegExp(
  "(?:" + reservedWords.map((word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return /^[A-Za-z0-9_]+$/.test(word) ? `\\b${escaped}\\b` : escaped;
  }).join("|") + ")",
  "i",
);
const absolutePathPattern = /(?<![A-Za-z])[A-Za-z]:[\\/]/;

function resolveMoon() {
  if (process.env.MOON_BIN) return process.env.MOON_BIN;
  if (process.platform === "win32") {
    const candidate = join(process.env.USERPROFILE ?? "", ".moon", "bin", "moon.exe");
    if (existsSync(candidate)) return candidate;
  }
  return "moon";
}

function fail(message) {
  console.error(`FAIL ${message}`);
  process.exit(1);
}

function run(label, command, args) {
  console.log(`\n> ${label}`);
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit" });
  if (result.error) {
    fail(`${label}: ${result.error.message}`);
  }
  if (result.status !== 0) {
    fail(`${label}: exit code ${result.status === null ? "null" : result.status}`);
  }
  console.log(`PASS ${label} (exit 0)`);
}

function runCaptureNormalized(label, command, args) {
  console.log(`\n> ${label}`);
  const result = spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (result.error) {
    fail(`${label}: ${result.error.message}`);
  }
  if (result.stderr) {
    process.stderr.write(result.stderr);
  }
  if (result.status !== 0) {
    if (result.stdout) process.stdout.write(result.stdout);
    fail(`${label}: exit code ${result.status === null ? "null" : result.status}`);
  }
  const normalized = (result.stdout ?? "").replace(/\r\n/g, "\n");
  process.stdout.write(normalized);
  console.log(`PASS ${label} (exit 0, ${Buffer.byteLength(normalized, "utf8")} normalized bytes)`);
  return normalized;
}

function verifyCrossTargetCliOutputs() {
  const outputs = new Map();
  for (const target of cliTargets) {
    const prebuild = spawnSync(
      moon,
      ["run", "--build-only", "--target", target, "cmd/main"],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
    if (prebuild.error) {
      fail(`moon run --build-only --target ${target} cmd/main: ${prebuild.error.message}`);
    }
    if (prebuild.status !== 0) {
      if (prebuild.stdout) process.stdout.write(prebuild.stdout);
      if (prebuild.stderr) process.stderr.write(prebuild.stderr);
      fail(`moon run --build-only --target ${target} cmd/main: exit code ${prebuild.status ?? "null"}`);
    }
    const out = runCaptureNormalized(
      `moon run --target ${target} cmd/main`,
      moon,
      ["run", "--target", target, "cmd/main"],
    );
    if (out.trim() === "") {
      fail(`moon run --target ${target} cmd/main produced empty stdout`);
    }
    outputs.set(target, out);
  }
  const baselineTarget = cliTargets[0];
  const baseline = outputs.get(baselineTarget);
  for (const target of cliTargets.slice(1)) {
    const candidate = outputs.get(target);
    if (candidate !== baseline) {
      fail(`cross-target stdout mismatch between ${baselineTarget} and ${target}`);
    }
  }
  console.log(
    `\nPASS cross-target byte-identical stdout (${cliTargets.join(", ")}; ${Buffer.byteLength(baseline, "utf8")} LF-normalized bytes)`,
  );
}

function readTextFile(path) {
  const buffer = readFileSync(path);
  if (buffer.includes(0)) return null;
  return buffer.toString("utf8");
}

function lineOfOffset(text, offset) {
  return text.slice(0, offset).split(/\r?\n/).length;
}

function walkTextFiles(directory, files) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "_build" || entry.name === ".mooncakes") {
      continue;
    }
    const full = join(directory, entry.name);
    const rel = relative(root, full).replace(/\\/g, "/");
    if (rel === "demo/moonshield.js") continue;
    if (entry.isDirectory()) {
      walkTextFiles(full, files);
    } else if (entry.isFile()) {
      const text = readTextFile(full);
      if (text !== null) files.push({ rel, text });
    }
  }
}

function scanRepositoryCleanliness() {
  const files = [];
  walkTextFiles(root, files);
  for (const file of files) {
    const reserved = reservedPattern.exec(file.text);
    if (reserved) {
      fail(`reserved internal term in ${file.rel}:${lineOfOffset(file.text, reserved.index)}`);
    }
    const absolute = absolutePathPattern.exec(file.text);
    if (absolute) {
      fail(`absolute local path in ${file.rel}:${lineOfOffset(file.text, absolute.index)}`);
    }
  }
  console.log(`PASS repository cleanliness (${files.length} text files scanned)`);
}

function scanRequiredFiles() {
  for (const rel of requiredFiles) {
    const path = join(root, rel);
    if (!existsSync(path)) fail(`required file missing: ${rel}`);
    const stat = statSync(path);
    if (!stat.isFile() || stat.size === 0) fail(`required file empty: ${rel}`);
  }
  console.log(`PASS required files present and non-empty (${requiredFiles.length})`);
}

function scanReadmeMirror() {
  const readme = readTextFile(join(root, "README.md"));
  const moonReadmePath = join(root, "README.mbt.md");
  if (existsSync(moonReadmePath)) {
    const moonReadme = readTextFile(moonReadmePath);
    if (moonReadme !== readme) fail("README.mbt.md is not identical to README.md");
    console.log("PASS README.md and README.mbt.md are in sync");
  }
}

function extractMirrorDataset(text) {
  const lines = text.split(/\r?\n/);
  let started = false;
  const parts = [];
  for (const line of lines) {
    if (!started) {
      if (line.trim() === "let eval_dataset_json : String =") started = true;
      continue;
    }
    const match = line.match(/^\s*#\|(.*)$/);
    if (match) {
      parts.push(match[1]);
    } else if (line.trim() === "") {
      if (parts.length > 0) break;
    } else {
      break;
    }
  }
  if (!started || parts.length === 0) throw new Error("dataset mirror not found");
  return JSON.parse(parts.join("\n"));
}

function scanDatasetMirror() {
  const examplesPath = join(root, "examples", "eval_dataset.json");
  const mirrorPath = join(root, "src", "engine", "eval_dataset_test.mbt");
  let expected;
  let actual;
  try {
    expected = JSON.parse(readFileSync(examplesPath, "utf8"));
    actual = extractMirrorDataset(readFileSync(mirrorPath, "utf8"));
  } catch (error) {
    fail(`dataset mirror parse failed: ${error.message}`);
  }
  if (JSON.stringify(expected) !== JSON.stringify(actual)) {
    fail("examples/eval_dataset.json and src/engine/eval_dataset_test.mbt differ");
  }
  console.log("PASS example dataset and embedded test mirror match");
}

console.log("MoonShield full verification");
run("moon check --deny-warn", moon, ["check", "--deny-warn"]);
run("moon test --target all", moon, ["test", "--target", "all"]);
run("moon test --target all --release", moon, ["test", "--target", "all", "--release"]);
verifyCrossTargetCliOutputs();
run("node scripts/smoke_demo.mjs", process.execPath, ["scripts/smoke_demo.mjs"]);
run("node scripts/check_demo.mjs", process.execPath, ["scripts/check_demo.mjs"]);
scanRepositoryCleanliness();
scanRequiredFiles();
scanReadmeMirror();
scanDatasetMirror();
console.log("\nALL_MOONSHIELD_CHECKS_PASSED");
