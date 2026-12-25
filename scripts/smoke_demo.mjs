import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const MoonShield = require(resolve(root, "demo", "moonshield.js"));

const ruleset = String.raw`{
  "schema_version": "1.0",
  "mode": "observe",
  "fold_threshold": 60,
  "limits": {
    "max_input_bytes": 2097152,
    "max_nodes": 20000,
    "max_depth": 128,
    "max_items": 2000,
    "max_rules": 500,
    "max_patterns_per_rule": 100,
    "max_total_patterns": 2000,
    "max_steps": 2000000,
    "max_text_codepoints": 4096,
    "max_output_bytes": 1048576
  },
  "normalize_options": { "strip_custom_chars": "" },
  "whitelist": {
    "authors": [{ "rule_id": "wl_author_1", "value": "trusted_creator" }],
    "keywords": [],
    "selectors": []
  },
  "hard_block": {
    "authors": [],
    "keywords": [],
    "selectors": [
      { "rule_id": "hb_promo_badge", "selector": "Card > Badge[role=\"promo\"]", "target_ancestor_type": "Card" }
    ]
  },
  "scoring_rules": [
    {
      "rule_id": "sc_template_phrase",
      "kind": "keyword_group",
      "fields": ["title", "caption"],
      "weight": 25,
      "cap": 50,
      "patterns": ["震惊", "99%的人不知道", "限时点击"]
    }
  ]
}`;

const input = String.raw`{
  "schema_version": "1.0",
  "platform": "web_dom",
  "nodes": [
    { "id": 0, "parent_id": -1, "node_type": "FeedList", "attrs": [["class", "feed-wrap"]], "text": "" },
    { "id": 1, "parent_id": 0,  "node_type": "Card",     "attrs": [["data-ad", "true"]],     "text": "" },
    { "id": 2, "parent_id": 1,  "node_type": "Badge",    "attrs": [["role", "promo"]],       "text": "推广" },
    { "id": 3, "parent_id": 0,  "node_type": "Card",     "attrs": [["data-ad", "false"]],    "text": "" }
  ],
  "items": [
    {
      "item_id": "sample_001",
      "node_id": 1,
      "title": "震惊！99%的人不知道的秘密",
      "caption": "限时点击了解",
      "author": "demo_account_a",
      "tags": ["生活"]
    },
    {
      "item_id": "sample_002",
      "node_id": 3,
      "title": "🔥震惊！99%的人不知道",
      "caption": "",
      "author": "trusted_creator",
      "tags": ["科普"]
    }
  ]
}`;

const validation = JSON.parse(MoonShield.validate_ruleset(ruleset));
const result = JSON.parse(MoonShield.evaluate(ruleset, input));
if (!result.ok) {
  console.error(JSON.stringify(result, null, 2));
  process.exit(1);
}

const inputObject = JSON.parse(input);
const item = result.item_decisions.find((entry) => entry.item_id === "sample_002");
const inputItem = inputObject.items.find((entry) => entry.item_id === "sample_002");
const reason = item.reasons.find((entry) => entry.evidence === "震惊");
const field = reason.field;
const text = field === "title" ? inputItem.title : "";
const span = reason.orig_span;
const byCodePoint = Array.from(text).slice(span[0], span[1]).join("");
const byStringSlice = text.slice(span[0], span[1]);

console.log("validate_ruleset:", JSON.stringify(validation));
console.log("evaluate ok:", result.ok, "stats:", JSON.stringify(result.stats));
console.log(
  "sample_001_action:",
  result.item_decisions[0].action,
  "risk_score:",
  result.item_decisions[0].risk_score,
);
const summary = {
  emoji_title: text,
  orig_span: span,
  evidence: reason.evidence,
  slice_by_codepoint: byCodePoint,
  slice_by_string_slice: byStringSlice,
  matches_evidence: byCodePoint === reason.evidence,
};
console.log("emoji_span_check:", JSON.stringify(summary));
