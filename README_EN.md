# MoonShield

[中文](README.md) | English

MoonShield is a stateless, cross-tree UI node selector and local feed rule evaluation engine written in pure MoonBit. It accepts both Web DOM JSON snapshots and Android accessibility View Tree JSON snapshots under one unified schema, producing deterministic, explainable `allow` / `observe` / `fold` / `block` decisions.

The default mode is `observe`: it records rule hits and integer risk scores without altering host pages. All signals are intended solely for local rule debugging and carry no classification claims regarding any platform, content, or creator.

For the complete v1 wire contract, selector EBNF grammar, 6-branch decision matrix, scoring invariants, and error code catalog, see [docs/SPEC.md](docs/SPEC.md).

## Scope and Positioning

MoonShield does not replace a full CSS layout engine, nor does it bundle hardcoded rules targeting specific platforms or commercial applications. Instead, it focuses on an integrated decision pipeline:

- A unified UI tree JSON snapshot covering both Web DOM trees and Android accessibility View Trees;
- Memoized `(node, stage)` selector matching with an explicit fail-closed step budget that prevents combinatorial backtracking;
- Integer-weighted keyword and character n-gram scoring with per-rule cap ledgers, merged with whitelist and hard-block rules under a fixed priority matrix;
- Structured, auditable evidence on every hit: `rule_id`, `category`, `delta`, `capped`, `field`, `evidence`, and Unicode code-point offsets `orig_span`.

Compared with existing CSS and selector libraries in the MoonBit ecosystem (such as `bobzhang/html_parser`, `Milky2018/css`, and `mizchi/crater`), which address HTML/CSS parsing or general style matching, MoonShield targets cross-tree JSON snapshot selection combined with bounded step budgets, whitelist-first conflict resolution, and code-point-accurate diagnostic spans. See [NOTICE](NOTICE) for full references and acknowledgements.

## Architecture and Guarantees

```text
Input JSON / Ruleset JSON
        │
        ▼
Fail-Closed Precheck: Raw JSON depth & byte scan / duplicate-key rejection / schema & limits
        │
        ▼
Text Normalization + Euler-Tour Tree Index + Unicode Code-Point Offset Map
        │
        ▼
Memoized Selector Matching (step budget; whitelist & hard_block evaluated in order)
        │
        ▼
Keyword / N-gram Integer Scoring (per-rule cap ledger, total score capped at 100)
        │
        ▼
6-Branch Decision Matrix + Canonical Compact JSON Output (with orig_span evidence)
```

Key properties:

| Property | Description |
| --- | --- |
| Deterministic | Identical ruleset and input always produce byte-identical field order, array order, and results across backends |
| Structured Errors | 18 `ErrorCode` variants returned in a uniform `ok: false` JSON envelope (never panics or silently truncates) |
| Resource Quotas | 10 configurable limits covering input bytes, nodes, depth, items, rules, patterns, steps, text length, and output bytes |
| Anti-Backtracking | Tail-segment type index plus `(node, stage)` memoization with an explicit step budget (`E_STEP_BUDGET` on overflow) |
| Emoji-Safe Spans | `orig_span` uses Unicode code-point offsets so evidence slicing never splits UTF-16 surrogate pairs or ZWJ sequences |
| Offline Playground | Single `demo/index.html` + sibling `demo/moonshield.js`; works over `file://` with zero external URLs and zero server |
| Open-Source Compliance | MIT License ([LICENSE](LICENSE)) with third-party references documented in [NOTICE](NOTICE) |

10 default limits:

```json
{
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
}
```

18 structured error codes:

```text
E_LIMIT_INPUT_BYTES  E_JSON_PARSE  E_SCHEMA_VERSION  E_SCHEMA_FIELD
E_DUPLICATE_RULE_ID  E_DUPLICATE_NODE_ID  E_DUPLICATE_ITEM_ID
E_DUPLICATE_ATTR  E_INVALID_TREE  E_INVALID_NODE_REF  E_SELECTOR_SYNTAX
E_LIMIT_NODES  E_LIMIT_DEPTH  E_LIMIT_ITEMS  E_LIMIT_RULES
E_LIMIT_PATTERNS  E_STEP_BUDGET  E_RESULT_SIZE
```

## Quick Start

### 1. Zero-Install Offline Playground

Open `demo/index.html` directly in any modern browser (double-click over `file://`). No package installation, local HTTP server, or network access is required; the page loads only `./moonshield.js`.

Three sanitized built-in presets are included:

1. **Web Feed (Golden Sample)**: Surrogate-pair emoji offset preservation, whitelist overriding hard-block/score signals, and per-rule `cap` truncation;
2. **Android View Tree (`items: []`)**: Pure tree-matching workflow demonstrating `target_ancestor_type` resolution and fallback;
3. **Mixed Multi-Card Feed**: 10 synthetic feed cards illustrating `allow`, `fold`, whitelist override, and below-threshold score diagnostics.

The playground supports live editing of Ruleset and Input JSON, toggling `mode` (`observe` / `active`), adjusting `fold_threshold`, running `validate_ruleset` / `evaluate`, and inspecting elapsed time, `stats`, `tree_matches`, per-item decisions with highlighted code-point evidence, and structured error details (`error.code`, `error.path`, `error.message`).

#### Offline Playground Preview

![Web Feed Demo](docs/assets/demo-web-feed.png)

![Android View Tree Demo](docs/assets/demo-android-tree.png)

### 2. Local Verification Commands

```bash
moon check --deny-warn
moon test --target all
moon test --target all --release
moon run cmd/main
node scripts/build_demo.mjs
node scripts/verify_all.mjs
```

- `moon check --deny-warn`: Strict type and warning check.
- `moon test --target all`: Full unit, oracle, golden, and fuzz-corpus test suite across `wasm`, `wasm-gc`, `js`, and `native`.
- `moon test --target all --release`: Full four-backend test suite under release optimizations.
- `moon run cmd/main`: Runs the built-in canonical smoke sample and prints `validate_ruleset` and `evaluate` outputs.
- `node scripts/build_demo.mjs`: Rebuilds the self-contained JS IIFE bundle into `demo/moonshield.js`.
- `node scripts/verify_all.mjs`: End-to-end verification gate (strict check, debug + release tests across all targets, cross-target byte-identical CLI output comparison, Node IIFE smoke test, static offline demo verification, and repository cleanliness/mirror checks).

### 3. Minimal Public API Example

```text
validate_ruleset(ruleset_json: String) -> String
evaluate(ruleset_json: String, input_json: String) -> String
```

Minimal valid ruleset and empty-tree input:

```json
{"schema_version":"1.0","whitelist":{"selectors":[],"authors":[],"keywords":[]},"hard_block":{"selectors":[],"authors":[],"keywords":[]},"scoring_rules":[]}
```

```json
{"schema_version":"1.0","nodes":[],"items":[]}
```

`validate_ruleset` response (with defaults populated):

```json
{"ok":true,"schema_version":"1.0","mode":"observe","fold_threshold":60,"limits":{"max_input_bytes":2097152,"max_nodes":20000,"max_depth":128,"max_items":2000,"max_rules":500,"max_patterns_per_rule":100,"max_total_patterns":2000,"max_steps":2000000,"max_text_codepoints":4096,"max_output_bytes":1048576},"rule_count":0,"pattern_count":0}
```

`evaluate` response:

```json
{"ok":true,"schema_version":"1.0","stats":{"nodes_visited":0,"selector_steps":0,"scoring_steps":0,"truncated_fields":0},"tree_matches":[],"item_decisions":[]}
```

Loading the same IIFE artifact in Node.js:

```js
const MoonShield = require("./demo/moonshield.js");
const summary = MoonShield.validate_ruleset(rulesetJson);
const result = MoonShield.evaluate(rulesetJson, inputJson);
```

## Benchmark Summary

Full benchmark scripts, raw matrices, and methodology notes are in [benchmarks/RESULTS.md](benchmarks/RESULTS.md); the standalone browser DOM `document.querySelectorAll` comparison page is in [benchmarks/browser_bench.html](benchmarks/browser_bench.html).

Recent local measurement (Node v24.21.0, Intel Core i7-14650HX, 24 logical CPUs, 15.61 GiB RAM, 2 warmup iterations + 20 timed iterations; 12 timed iterations for the adversarial chain):

| Nodes | Rules | `selector_steps` (2-seg / 3-seg / mixed) | `evaluate` median ms (2-seg / 3-seg / mixed) |
| ---: | ---: | --- | --- |
| 2,000 | 10 | 3,155 / 2,720 / 2,892 | 4.285 / 4.094 / 3.390 |
| 2,000 | 100 | 31,550 / 27,200 / 29,375 | 6.303 / 6.494 / 6.080 |
| 10,000 | 10 | 15,565 / 13,420 / 14,276 | 21.531 / 22.777 / 22.261 |
| 10,000 | 100 | 155,650 / 134,200 / 144,925 | 41.875 / 49.847 / 46.496 |

- Rule composition: 2-segment selectors (50% child `>` / 50% descendant), 3-segment selectors (50% leading wildcard `*` / 50% `FeedList`, all with numeric predicates), and a 50/50 mixed set.
- 8-segment repeated-type adversarial tree (32-level single chain where the first-segment predicate intentionally fails): `MoonShield evaluate` median **0.088 ms** vs naive JS backtracking **173.063 ms**; an independent rerun of the same script recorded **0.127 ms** vs **191.050 ms** (wall-clock timings vary across runs and background system load).
- Every benchmark iteration returned `ok: true` without triggering `E_STEP_BUDGET`; full raw medians, P95 latencies, host JSON overhead breakdown, and memoized native JS baselines are recorded in [benchmarks/RESULTS.md](benchmarks/RESULTS.md).
- Methodology boundaries: `MoonShield evaluate` measures a complete String-to-String call including internal JSON parsing, ruleset validation, selector compilation, tree indexing, matching, and canonical JSON serialization. The host `JSON.stringify` / `JSON.parse` figures in `RESULTS.md` measure Node.js host serialization rather than MoonShield's internal parser, and the native JS core baselines operate on pre-parsed objects and precompiled selectors—the three numbers measure different scopes and must not be directly divided. `benchmarks/browser_bench.html` evaluates browser DOM/CSS `document.querySelectorAll` with equivalent attribute rewrites under a separate DOM methodology.

`examples/eval_dataset.json` contains 40 sanitized synthetic regression items (20 positive, 20 negative). Under `active` mode with the example ruleset, the current engine yields **TP = 20, FP = 0**; these figures verify controlled regression behavior only and do not represent real-world traffic distributions or filtering accuracy.

## Verification and Testing

- Four-backend debug and release tests (`wasm`, `wasm-gc`, `js`, `native`) covering JSON prechecks, tree invariants, normalization, selector parsing and matching, independent oracle differential tests, 6-branch decision logic, per-rule cap ledgers, character n-grams, all 18 error codes, Unicode surrogate/ZWJ boundaries, and deterministic mutation corpus checks.
- Cross-target CLI verification confirming byte-identical normalized stdout across `js`, `wasm-gc`, `wasm`, and `native`.
- Differential oracle testing across 100 deterministic random trees/selectors plus 18 fixed edge-case fixtures, comparing `matched_node_ids` and `target_node_ids` rule-by-rule against an independent naive reference matcher.
- Static and smoke verification of the offline demo confirming `demo/index.html` loads only `./moonshield.js`, contains zero external URLs or unsafe DOM sinks, and slices highlights exclusively by Unicode code points.

## License and Acknowledgements

Released under the MIT License; see [LICENSE](LICENSE). Third-party references, prior discussions, and acknowledgements are listed in [NOTICE](NOTICE).
