# MoonShield v1 Public Specification

This document defines the frozen `schema_version: "1.0"` contract implemented by `MoonShield`: public entry points, canonical JSON serialization, UI tree and ruleset schemas, selector EBNF grammar, 6-branch decision matrix, Unicode code-point `orig_span` mapping, integer fixed-point scoring, resource limits, and all 18 structured error codes.

---

## 1. Overview and Design Principles

- **Stateless Pure Contract**: Every public entry point is a pure String-to-String function with zero hidden global state, network calls, or platform side effects.
- **Cross-Tree UI Snapshot Model**: A single flat-array multi-way tree representation (`nodes`) models both Web DOM snapshots and Android accessibility View Tree snapshots, optionally paired with feed content items (`items`).
- **Fail-Closed Validation**: Malformed JSON, duplicate object keys, unpaired UTF-16 surrogates, deep JSON nesting (`> 64`), invalid tree topology, syntax errors, and budget overflows never panic or silently truncate evaluation; they always return a deterministic `ok: false` error envelope.
- **Observe-First Default**: When `mode` is omitted, rulesets default to `"observe"`, recording structured evidence and integer scores without mutating host views. Signals are strictly for local rule debugging and carry no platform or content classification claims.

---

## 2. Public API Signatures and Canonical Serialization

### 2.1 Public Entry Points

MoonBit package (`zelio6523_sketch/moonshield`):

```moonbit
pub fn validate_ruleset(ruleset_json : String) -> String
pub fn evaluate(ruleset_json : String, input_json : String) -> String
```

JavaScript IIFE / CommonJS bundle (`demo/moonshield.js`):

```js
MoonShield.validate_ruleset(rulesetJson) // -> string
MoonShield.evaluate(rulesetJson, inputJson) // -> string
```

### 2.2 Canonical JSON Serialization Rules

To guarantee byte-identical outputs across `wasm`, `wasm-gc`, `js`, and `native` backends:

1. Outputs are serialized as compact UTF-8 JSON without superfluous whitespace or trailing newlines.
2. Every JSON object serializes its keys in the exact fixed order shown in Section 2.3.
3. `tree_matches` follows rule declaration order: all `whitelist.selectors` first, then all `hard_block.selectors`. Within each entry, `matched_node_ids` and `target_node_ids` are deduplicated and sorted in ascending integer order.
4. `item_decisions` follows the exact order of the input `items` array.
5. Within each `item_decisions[i].reasons`, entries appear in fixed evaluation order:
   - `whitelist` (`selectors` -> `authors` -> `keywords`), then
   - `hard_block` (`selectors` -> `authors` -> `keywords`), then
   - `score` (in `scoring_rules` declaration order, and within each rule by `patterns` / expanded `fields` order).

### 2.3 Response Envelopes

#### `validate_ruleset` Success Envelope

Field order: `ok`, `schema_version`, `mode`, `fold_threshold`, `limits`, `rule_count`, `pattern_count`.

```json
{"ok":true,"schema_version":"1.0","mode":"observe","fold_threshold":60,"limits":{"max_input_bytes":2097152,"max_nodes":20000,"max_depth":128,"max_items":2000,"max_rules":500,"max_patterns_per_rule":100,"max_total_patterns":2000,"max_steps":2000000,"max_text_codepoints":4096,"max_output_bytes":1048576},"rule_count":0,"pattern_count":0}
```

- `rule_count`: total number of rules across `whitelist.{selectors,authors,keywords}`, `hard_block.{selectors,authors,keywords}`, and `scoring_rules`.
- `pattern_count`: sum of `whitelist.keywords.length`, `hard_block.keywords.length`, and `patterns.length` across all `keyword_group` rules in `scoring_rules`.

#### `evaluate` Success Envelope

- Top-level field order: `ok`, `schema_version`, `stats`, `tree_matches`, `item_decisions`.
- `stats` field order: `nodes_visited`, `selector_steps`, `scoring_steps`, `truncated_fields`.
- `tree_matches[i]` field order: `rule_id`, `category`, `matched_node_ids`, `target_node_ids`.
- `item_decisions[i]` field order: `item_id`, `node_id`, `action`, `whitelist_matched`, `hard_block_matched`, `risk_score`, `truncated`, `reasons`.
- `reasons[j]` field order: `rule_id`, `category`, `delta`, `capped`, `field`, `evidence`, `orig_span`.

#### Unified Error Envelope

- Top-level field order: `ok`, `schema_version`, `error`.
- `error` field order: `code`, `message`, `path`, followed by optional 1-based `line` and `col` (present on `E_SELECTOR_SYNTAX`).

```json
{"ok":false,"schema_version":"1.0","error":{"code":"E_SELECTOR_SYNTAX","message":"Unexpected character '!' at line 1, col 1","path":"hard_block.selectors[0].selector","line":1,"col":1}}
```

---

## 3. Ruleset and Input Schema Contract

### 3.1 `ruleset_json` Fields

| Field | Type | Required | Default / Bounds |
| --- | --- | --- | --- |
| `schema_version` | `String` | Yes | Must equal `"1.0"` (`E_SCHEMA_VERSION` if another string, `E_SCHEMA_FIELD` if missing or non-string) |
| `mode` | `String` | No | `"observe"` or `"active"` (default `"observe"`) |
| `fold_threshold` | `Int32` | No | Integer in `[1, 100]` (default `60`) |
| `limits` | `Object` | No | Partial overrides merged onto the 10 default limits (all values must be non-negative `Int32`) |
| `normalize_options` | `Object` | No | Optional `{ "strip_custom_chars": "" }` |
| `whitelist` | `RuleGroup` | Yes | `{ "selectors": [...], "authors": [...], "keywords": [...] }` |
| `hard_block` | `RuleGroup` | Yes | Same structure as `whitelist` |
| `scoring_rules` | `Array` | Yes | Ordered array of `keyword_group` and `ngram_repeat` rules |

Every `rule_id` must be a non-empty string and globally unique across `whitelist`, `hard_block`, and `scoring_rules` (`E_DUPLICATE_RULE_ID`).

### 3.2 `whitelist` and `hard_block` Rule Semantics

`whitelist` and `hard_block` are structurally identical and each contain three required arrays:

1. `selectors`: `Array[{ "rule_id": String, "selector": String, "target_ancestor_type"?: String | null }]`
   - `target_node_ids`: for each `u` in `matched_node_ids`, if `target_ancestor_type` is a non-empty string, walks upward from `u` (inclusive) to the nearest ancestor whose `node_type == target_ancestor_type`; falls back to `u` if none matches. Deduplicated and sorted ascending.
   - Item association: if at least one `u` in `matched_node_ids` lies within the subtree rooted at `item.node_id` (reflexive, tested in $O(1)$ via Euler tour intervals), the rule matches that item and appends a reason with `delta: 0`, `capped: false`, `field: null`, `orig_span: null`, and `evidence` formatted from the first matching node (`node#<id> <Type>[...]`).
2. `authors`: `Array[{ "rule_id": String, "value": String }]`
   - `value` must remain non-empty after text normalization (`E_SCHEMA_FIELD`).
   - Matches when `norm(item.author) == norm(rule.value)` (exact normalized equality), recording `field: "author"`, `evidence: item.author`, and `orig_span: [0, effective_cp_len(item.author)]`.
3. `keywords`: `Array[{ "rule_id": String, "value": String, "fields"?: Array[String] }]`
   - `value` must remain non-empty after text normalization (`E_SCHEMA_FIELD`).
   - `fields` defaults to `["title", "caption"]`. Allowed field names: `"title"`, `"caption"`, `"author"`, `"tags"`, `"node_text"`.
   - Scans expanded fields in order for the first normalized substring occurrence, recording `field`, raw `evidence`, and half-open code-point `orig_span`.

### 3.3 `input_json` Fields and `node_text` Semantics

- `schema_version`: required `"1.0"`.
- `platform`: optional string label (for example `"web_dom"` or `"android_a11y"`).
- `nodes`: required array of `{ "id": Int32, "parent_id": Int32, "node_type": String, "attrs": Array[[String, String]], "text": String }`.
  - When `nodes` is non-empty: all `node.id` values must be non-negative and unique; attribute names on a single node must be unique; exactly one root node must have `parent_id == -1`; all other `parent_id` values must reference existing nodes; the graph must be connected and acyclic (`visited_count == nodes.length` under non-recursive DFS); maximum 1-based root-to-leaf depth must not exceed `limits.max_depth`.
  - An empty tree (`nodes: []`) is valid when `items` is also empty (`items: []`).
- `items`: required array of `{ "item_id": String, "node_id": Int32, "title"?: String | null, "caption"?: String | null, "author"?: String | null, "tags"?: Array[String] | null }`.
  - `item_id` must be unique across `items` (`E_DUPLICATE_ITEM_ID`).
  - `node_id` must exist in `nodes` (`E_INVALID_NODE_REF`).
  - Missing or `null` `title`, `caption`, or `author` values default to `""`. Missing or `null` `tags` defaults to `[]`; non-string elements in `tags` trigger `E_SCHEMA_FIELD`. Each tag `i` expands as an independent field labeled `"tags[i]"`.
  - `node_text` refers strictly to `nodes[item.node_id].text` (the referenced node's own text without concatenating descendant text).

---

## 4. Selector Grammar (EBNF) and Matching Semantics

### 4.1 Lexical Rules and EBNF

Two-character operators (`==`, `!=`, `>=`, `<=`, `^=`, `$=`, `*=`) are lexed with maximal munch as single tokens.

```ebnf
input         = { sp } , selector , { sp } ;
sp            = " " | "\t" ;
selector      = segment , { combinator , segment } ;
combinator    = ( { sp } , ">" , { sp } ) | ( sp , { sp } ) ;
segment       = type_name , { attr_pred } ;           (* no whitespace before '[' or between predicates *)
type_name     = "*" | ident ;
ident         = ( "A".."Z" | "a".."z" | "_" ) , { "A".."Z" | "a".."z" | "0".."9" | "_" | "-" } ;
attr_name     = ( "A".."Z" | "a".."z" | "_" ) , { "A".."Z" | "a".."z" | "0".."9" | "_" | "-" | ":" } ;
attr_pred     = "[" , { sp } , attr_name , { sp } , op , { sp } , value , { sp } , "]" ;
op            = "==" | "!=" | ">=" | "<=" | "^=" | "$=" | "*=" | "=" | ">" | "<" ;
value         = quoted_str | bool_lit | int_lit ;
quoted_str    = '"' , { escaped_char | plain_char } , '"' ;
escaped_char  = "\\" , ( '"' | "\\" ) ;
plain_char    = any Unicode scalar except '"' , "\\" , "\n" , "\r" ;
bool_lit      = "true" | "false" ;
int_lit       = "0" | ( [ "-" ] , "1".."9" , { "0".."9" } ) ;  (* strict Int32: -2147483648..2147483647 *)
```

Structural bounds per selector:

- Maximum segments per selector: `16` (exceeding returns `E_SELECTOR_SYNTAX`).
- Maximum attribute predicates per segment: `16` (exceeding returns `E_SELECTOR_SYNTAX`).
- Whitespace is forbidden between `type_name` and `[` and between adjacent `][` predicates (`Card [a="1"]` is invalid).

### 4.2 Operator and Literal Compatibility Matrix

| Operator (`op`) | `quoted_str` | `bool_lit` (`true` / `false`) | `int_lit` (strict `Int32`) |
| --- | --- | --- | --- |
| `=` | Valid: exact raw string equality (`""` matches only `""`) | Valid: exact raw equality against `"true"` or `"false"` | Invalid -> `E_SELECTOR_SYNTAX` |
| `^=`, `$=`, `*=` | Valid: raw prefix / suffix / substring (`""` always evaluates to `false`) | Invalid -> `E_SELECTOR_SYNTAX` | Invalid -> `E_SELECTOR_SYNTAX` |
| `==`, `!=`, `>=`, `<=`, `>`, `<` | Invalid -> `E_SELECTOR_SYNTAX` | Invalid -> `E_SELECTOR_SYNTAX` | Valid: node attribute must also parse as strict `Int32`, else `false` |

Additional attribute matching rules:

- Attribute predicates match against raw attribute strings without scoring normalization.
- If a node lacks the named attribute, every predicate on that attribute (including `!=`) evaluates to `false`.
- Strict `Int32` strings reject leading zeros (`01`), negative zero (`-0`), leading `+`, whitespace, and integers outside `[-2147483648, 2147483647]`.

### 4.3 Reference Valid and Invalid Selectors

Valid selectors (8):

1. `Card`
2. `* > Badge`
3. `Card[data-ad="true"] > Badge[role="promo"]`
4. `TextView[clickable=true][label^="关闭"]`
5. `Card[rank>=10][rank!=-1]`
6. `A B > C[k="a\"b\\c"]`
7. `Card[empty=""]`
8. `  Card > Badge  `

Invalid selectors (11, all rejected with `E_SELECTOR_SYNTAX` and 1-based `line`/`col`):

1. `!Card`
2. `Card, Badge`
3. `Card [a="1"]`
4. `[a="1"]`
5. `Card[a=1]`
6. `Card[a==true]`
7. `Card[a^=1]`
8. `Card[n==01]`
9. `Card[n==-0]`
10. `Card[n==999999999999]`
11. `Card[a="\x"]`

### 4.4 Tail-Indexed Memoized Matching (Anti-Backtracking)

- Tree indexing builds `nodes_by_type` sorted by `node.id`. Candidate leaves for a $k$-segment selector come solely from `nodes_by_type[segments[k - 1]]` (or all nodes when the tail segment is `*`).
- Each selector evaluation allocates per-call `memo[N * k]` and `anc_memo[N * k]` tables. Uncached `(node, stage)` and ancestor transitions charge `+1` to `stats.selector_steps`; cached hits return in $O(1)$ and charge `+0`, bounding worst-case work to $O(N \times k)$ and eliminating exponential backtracking on repeated ancestor chains.

---

## 5. Six-Branch Mutually Exclusive Decision Matrix

All whitelist, hard-block, and scoring rules are evaluated for every item so full diagnostic `reasons` and `risk_score` are always preserved. The final `action` is selected by the following complete, mutually exclusive 6-row truth table:

| Branch | `whitelist_matched` | `hard_block_matched` | `mode` | `risk_score` | Final `action` |
| ---: | --- | --- | --- | --- | --- |
| 1 | `true` | Any | Any | `0..=100` | `allow` |
| 2 | `false` | `true` | Any | `0..=100` | `block` |
| 3 | `false` | `false` | `"active"` | `>= fold_threshold` | `fold` |
| 4 | `false` | `false` | `"active"` | `0 < risk_score < fold_threshold` | `allow` |
| 5 | `false` | `false` | `"observe"` | `> 0` | `observe` |
| 6 | `false` | `false` | Any | `== 0` | `allow` |

---

## 6. Text Normalization, Unicode `orig_span`, Integer Scoring, and Step Budget

### 6.1 Text Normalization and Unicode Code-Point `orig_span` Contract

1. **Code-Point Truncation**: Each raw text field (`title`, `caption`, `author`, `tags[i]`, `node_text`) is truncated to at most `limits.max_text_codepoints` (default `4096`) Unicode scalar values (`Char`). Surrogate pairs are never split. When `orig_cp_len > max_text_codepoints`, the item's `truncated` flag becomes `true` and `stats.truncated_fields` increments by `1`.
2. **Default Normalization Pipeline**:
   - Fullwidth ASCII (`U+FF01..U+FF5E`) maps to halfwidth ASCII (`cp - 0xFEE0`); ideographic space (`U+3000`) maps to ASCII space (`U+0020`).
   - ASCII uppercase (`A..Z`) maps to ASCII lowercase (`a..z`).
   - Zero-width characters (`U+200B`, `U+200C`, `U+200D`, `U+FEFF`, `U+00AD`) are stripped.
   - If `normalize_options.strip_custom_chars` is non-empty, any post-default-mapped character contained in `strip_custom_chars` is also stripped.
3. **Code-Point Offset Mapping (`orig_span`)**:
   - Normalization records `norm_to_orig[k]`, the 0-based Unicode code-point index in the original string that produced normalized character `k`.
   - A normalized match covering indices `[i, i + m - 1]` maps to the half-open original code-point interval:
     $$\text{orig\_span} = [\text{norm\_to\_orig}[i],\ \text{norm\_to\_orig}[i + m - 1] + 1)$$
   - Any stripped zero-width or custom characters lying between the first and last matched characters are naturally enclosed inside `[start_cp, end_cp)`, and `evidence` is the exact slice of the raw text over `[start_cp, end_cp)`.
   - **Host Slicing Contract**: Consumers in UTF-16 runtimes (such as JavaScript) MUST slice via Unicode code points (`Array.from(text).slice(start_cp, end_cp).join("")`) rather than UTF-16 code units (`String.prototype.slice`), ensuring emoji and astral code points (such as `🔥`, `U+1F525`) never shift highlight boundaries.

### 6.2 Integer Fixed-Point Scoring and Cap Ledger

All scoring rules require integer `weight` in `[1, 100]` and integer `cap` in `[0, 100]` (`E_SCHEMA_FIELD` otherwise).

1. **`keyword_group`**:
   - Required `patterns: Array[String]` (each non-empty after normalization; length `<= max_patterns_per_rule`); optional `fields` (default `["title", "caption"]`).
   - Evaluates `patterns` in declaration order. Each pattern records at most **one** first hit across the expanded `fields` of an item.
2. **`ngram_repeat`**:
   - Required integers: `n` in `[2, 8]`, `min_codepoints` in `[2, 4096]`, `ratio_permille_threshold` in `[1, 1000]`; optional `fields` (default `["title"]`).
   - On each expanded field whose normalized code-point length $L$ satisfies $L \ge \text{min\_codepoints}$ and $L \ge n$, let $\text{total} = L - n + 1$ and $\text{unique}$ be the count of distinct $n$-code-point sliding windows. The integer permille repetition ratio is:
     $$\text{ratio\_permille} = \left\lfloor \frac{(\text{total} - \text{unique}) \times 1000}{\text{total}} \right\rfloor$$
   - Triggers at most once per rule on the first expanded field with `ratio_permille >= ratio_permille_threshold`, emitting `evidence: "ngram_repeat n=<n> ratio_permille=<ratio>"` and `orig_span: null`.
3. **Per-Rule Cap Ledger and Total `risk_score` Invariant**:
   - Each scoring rule initializes `rule_acc = 0` per item. On each rule hit:
     $$\text{delta} = \min(\text{weight},\ \text{cap} - \text{rule\_acc}), \qquad \text{rule\_acc} \leftarrow \text{rule\_acc} + \text{delta}$$
   - When `delta == 0`, the reason entry sets `capped: true` (otherwise `false`).
   - The item's final `risk_score` satisfies the exact ledger invariant:
     $$\text{risk\_score} = \min\left(100,\ \sum_{r \in \text{reasons},\ r.\text{category} = \text{"score"}} r.\text{delta}\right)$$

### 6.3 Step Budget Accounting

- `stats.selector_steps`: increments by `+1` on every uncached `(node, stage)` or ancestor-chain state evaluation during selector matching.
- `stats.scoring_steps`: increments by `+1` on every author rule check, every `(pattern, expanded_field)` scan in whitelist/hard-block keywords and `keyword_group` rules, and every `expanded_field` inspection in `ngram_repeat` rules.
- Whenever `selector_steps + scoring_steps > limits.max_steps`, evaluation immediately aborts and returns `E_STEP_BUDGET`.

---

## 7. Ten Default Limits

All ten limits can be overridden per ruleset under `"limits"`. Omitted keys take the defaults below (`src/types/limits.mbt`):

| Limit Key | Default Value | Scope and Enforcement |
| --- | ---: | --- |
| `max_input_bytes` | `2,097,152` | Maximum UTF-8 byte sum of `ruleset_json` + `input_json` (`E_LIMIT_INPUT_BYTES`; `ruleset_json` also has a 16 MiB pre-parse hard cap) |
| `max_nodes` | `20,000` | Maximum `nodes.length` in `input_json` (`E_LIMIT_NODES`) |
| `max_depth` | `128` | Maximum 1-based tree depth, where root depth = `1` (`E_LIMIT_DEPTH`) |
| `max_items` | `2,000` | Maximum `items.length` in `input_json` (`E_LIMIT_ITEMS`) |
| `max_rules` | `500` | Maximum total rules across `whitelist`, `hard_block`, and `scoring_rules` (`E_LIMIT_RULES`) |
| `max_patterns_per_rule` | `100` | Maximum `patterns.length` on a single `keyword_group` rule (`E_LIMIT_PATTERNS`) |
| `max_total_patterns` | `2,000` | Maximum combined patterns across whitelist/hard-block `keywords` and `keyword_group` rules (`E_LIMIT_PATTERNS`) |
| `max_steps` | `2,000,000` | Maximum combined `selector_steps + scoring_steps` (`E_STEP_BUDGET`) |
| `max_text_codepoints` | `4,096` | Maximum Unicode code points retained per text field before truncation (`truncated: true`) |
| `max_output_bytes` | `1,048,576` | Maximum UTF-8 byte length of the serialized response JSON (`E_RESULT_SIZE`) |

In addition, the non-recursive raw JSON pre-scanner enforces a fixed maximum JSON container nesting depth of `64` (`E_JSON_PARSE`).

---

## 8. Complete ErrorCode Reference (18 Codes)

All 18 variants defined in `src/types/error.mbt`:

| # | MoonBit `ErrorCode` Variant | Wire `error.code` | Trigger Condition |
| ---: | --- | --- | --- |
| 1 | `LimitInputBytes` | `E_LIMIT_INPUT_BYTES` | UTF-8 byte length of input JSON document(s) exceeds `max_input_bytes` (or 16 MiB ruleset hard cap) |
| 2 | `JsonParse` | `E_JSON_PARSE` | Malformed JSON syntax, nesting depth `> 64`, duplicate object keys, lone UTF-16 surrogate escapes, or unescaped control characters |
| 3 | `SchemaVersion` | `E_SCHEMA_VERSION` | `schema_version` is a string other than `"1.0"` |
| 4 | `SchemaField` | `E_SCHEMA_FIELD` | Missing required field, wrong JSON type, invalid enum/field name, out-of-range parameter, or pattern/author/keyword empty after normalization |
| 5 | `DuplicateRuleId` | `E_DUPLICATE_RULE_ID` | Duplicate `rule_id` across `whitelist`, `hard_block`, and `scoring_rules` |
| 6 | `DuplicateNodeId` | `E_DUPLICATE_NODE_ID` | Duplicate `id` in `input_json.nodes` |
| 7 | `DuplicateItemId` | `E_DUPLICATE_ITEM_ID` | Duplicate `item_id` in `input_json.items` |
| 8 | `DuplicateAttr` | `E_DUPLICATE_ATTR` | Duplicate attribute name within a single node's `attrs` array |
| 9 | `InvalidTree` | `E_INVALID_TREE` | Negative `node.id`, root count (`parent_id == -1`) not equal to `1` on non-empty `nodes`, dangling `parent_id`, disconnected components, or cycles |
| 10 | `InvalidNodeRef` | `E_INVALID_NODE_REF` | `item.node_id` does not reference an existing node in `nodes` |
| 11 | `SelectorSyntax` | `E_SELECTOR_SYNTAX` | Selector lexical/grammar error, incompatible `op` and literal type, `> 16` segments, or `> 16` predicates in a segment (includes 1-based `line` and `col`) |
| 12 | `LimitNodes` | `E_LIMIT_NODES` | `nodes.length` exceeds `limits.max_nodes` |
| 13 | `LimitDepth` | `E_LIMIT_DEPTH` | Root-to-leaf node depth exceeds `limits.max_depth` |
| 14 | `LimitItems` | `E_LIMIT_ITEMS` | `items.length` exceeds `limits.max_items` |
| 15 | `LimitRules` | `E_LIMIT_RULES` | Total rule count exceeds `limits.max_rules` |
| 16 | `LimitPatterns` | `E_LIMIT_PATTERNS` | Single-rule pattern count exceeds `max_patterns_per_rule` or global pattern count exceeds `max_total_patterns` |
| 17 | `StepBudget` | `E_STEP_BUDGET` | `selector_steps + scoring_steps` exceeds `limits.max_steps` |
| 18 | `ResultSize` | `E_RESULT_SIZE` | Serialized response UTF-8 byte length exceeds `limits.max_output_bytes` |

---

## 9. Canonical End-to-End Reference Sample

### 9.1 `ruleset_json`

```json
{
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
}
```

### 9.2 `input_json`

```json
{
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
}
```

### 9.3 Canonical `evaluate` Output

Notice that on `sample_001`, the third pattern hit (`"限时点击"`) records `delta: 0` and `capped: true` because `sc_template_phrase` reached `cap: 50`; on `sample_002`, the leading `🔥` (`U+1F525`, 1 Unicode code point / 2 UTF-16 code units) shifts `"震惊"` to code-point span `[1, 3]` while `wl_author_1` overrides the final action to `"allow"`:

```json
{"ok":true,"schema_version":"1.0","stats":{"nodes_visited":4,"selector_steps":2,"scoring_steps":14,"truncated_fields":0},"tree_matches":[{"rule_id":"hb_promo_badge","category":"hard_block","matched_node_ids":[2],"target_node_ids":[1]}],"item_decisions":[{"item_id":"sample_001","node_id":1,"action":"block","whitelist_matched":false,"hard_block_matched":true,"risk_score":50,"truncated":false,"reasons":[{"rule_id":"hb_promo_badge","category":"hard_block","delta":0,"capped":false,"field":null,"evidence":"node#2 Badge[role=\"promo\"]","orig_span":null},{"rule_id":"sc_template_phrase","category":"score","delta":25,"capped":false,"field":"title","evidence":"震惊","orig_span":[0,2]},{"rule_id":"sc_template_phrase","category":"score","delta":25,"capped":false,"field":"title","evidence":"99%的人不知道","orig_span":[3,11]},{"rule_id":"sc_template_phrase","category":"score","delta":0,"capped":true,"field":"caption","evidence":"限时点击","orig_span":[0,4]}]},{"item_id":"sample_002","node_id":3,"action":"allow","whitelist_matched":true,"hard_block_matched":false,"risk_score":50,"truncated":false,"reasons":[{"rule_id":"wl_author_1","category":"whitelist","delta":0,"capped":false,"field":"author","evidence":"trusted_creator","orig_span":[0,15]},{"rule_id":"sc_template_phrase","category":"score","delta":25,"capped":false,"field":"title","evidence":"震惊","orig_span":[1,3]},{"rule_id":"sc_template_phrase","category":"score","delta":25,"capped":false,"field":"title","evidence":"99%的人不知道","orig_span":[4,12]}]}]}
```
