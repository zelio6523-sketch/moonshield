import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "demo", "index.html"), "utf8");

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

const failures = [];
function check(name, condition, detail) {
  if (condition) {
    console.log(`PASS ${name}`);
  } else {
    failures.push(name + (detail ? `: ${detail}` : ""));
    console.log(`FAIL ${name}${detail ? `: ${detail}` : ""}`);
  }
}

const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const externalScripts = [];
const inlineScripts = [];
for (const match of scriptTags) {
  const attrs = match[1];
  const body = match[2];
  const src = /\bsrc\s*=\s*"([^"]*)"/i.exec(attrs);
  if (src) externalScripts.push(src[1]);
  if (body.trim() !== "") inlineScripts.push(body);
}

check("only ./moonshield.js is loaded as a script", externalScripts.length === 1 && externalScripts[0] === "./moonshield.js", JSON.stringify(externalScripts));
check("one inline script block", inlineScripts.length === 1);
check("no module script", !/type\s*=\s*["']module["']/i.test(html));
check("no external URL", !/https?:\/\//i.test(html));
check("no protocol-relative asset URL", !/(?:src|href)\s*=\s*["']\/\//i.test(html));
check("no link tag", !/<link\b/i.test(html));
check("no anchor tag", !/<a\b/i.test(html));
check("no style url()", !/url\s*\(/i.test(html));
check("no fetch", !/\bfetch\s*\(/.test(html));
check("no XMLHttpRequest", !/XMLHttpRequest/.test(html));
check("no innerHTML", !/innerHTML/.test(html));
check("no outerHTML", !/outerHTML/.test(html));
check("no insertAdjacentHTML", !/insertAdjacentHTML/.test(html));
check("no document.write", !/document\.write\s*\(/.test(html));
check("no eval", !/\beval\s*\(/.test(html));
check("no reserved internal names", !reservedPattern.test(html));
check("mixed scenario was injected", !html.includes("__MIXED_SCENARIO__"));
check("mixed scenario includes excerpt data", html.includes("pos_01") && html.includes("neg_05"));
check("three preset labels exist", ["Web 信息流（黄金样例）", "Android View Tree（无条目）", "多卡片混排（节选）"].every((label) => html.includes(label)));
check("required disclaimer exists", html.includes("默认仅观测（observe），信号仅供本地规则调试参考，不代表平台或内容定性。"));
for (const id of ["rulesetInput", "inputInput", "modeSelect", "thresholdRange", "thresholdNumber", "validateBtn", "evaluateBtn", "errorPanel", "treeMatchesBox", "decisionsBox"]) {
  check(`element #${id} exists`, html.includes(`id="${id}"`));
}

if (inlineScripts.length === 1) {
  const script = inlineScripts[0];
  check("inline JS parses", (() => {
    try {
      new Function(script);
      return true;
    } catch (error) {
      console.log(`    syntax error: ${error.message}`);
      return false;
    }
  })());
  check("inline script contains no </script> terminator", !/<\/script>/i.test(script));
  check("uses Array.from for codepoint slicing", /Array\.from\s*\(\s*text\s*\)/.test(script));
  const sliceCalls = [...script.matchAll(/([A-Za-z_$][A-Za-z0-9_$]*)\s*\.slice\s*\(/g)].map((match) => match[1]);
  check(
    "all .slice() calls are on the codepoint array",
    sliceCalls.length >= 3 && sliceCalls.every((name) => name === "codePoints"),
    JSON.stringify(sliceCalls),
  );
  check("mark and text nodes are used for highlighting", script.includes("document.createElement(\"mark\")") && script.includes("document.createTextNode"));
  check("safe text insertion is used", script.includes("textContent"));
}

console.log(`HTML bytes: ${Buffer.byteLength(html, "utf8")}`);
if (failures.length > 0) {
  console.error(`FAILURES (${failures.length}):`);
  for (const failure of failures) console.error("- " + failure);
  process.exit(1);
}
console.log("ALL_DEMO_STATIC_CHECKS_PASSED");
