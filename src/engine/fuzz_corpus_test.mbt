///|
let fuzz_input_one : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "nodes": [
  #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [["role", "plain"]], "text": "" }
  #|  ],
  #|  "items": [
  #|    {
  #|      "item_id": "i1",
  #|      "node_id": 0,
  #|      "title": "alpha",
  #|      "caption": "beta",
  #|      "author": "trusted",
  #|      "tags": ["x"]
  #|    }
  #|  ]
  #|}

///|
let fuzz_empty_ruleset : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
fn fuzz_json_quote(value : String) -> String {
  let out = StringBuilder()
  out.write_char('"')
  for c in value {
    if c == '"' {
      out.write_string("\\\"")
    } else if c == '\\' {
      out.write_string("\\\\")
    } else if c == '\n' {
      out.write_string("\\n")
    } else if c == '\r' {
      out.write_string("\\r")
    } else if c == '\t' {
      out.write_string("\\t")
    } else {
      out.write_char(c)
    }
  }
  out.write_char('"')
  out.to_string()
}

///|
fn fuzz_selector_ruleset(selector : String) -> String {
  let quoted = fuzz_json_quote(selector)
  "{\"schema_version\":\"1.0\",\"whitelist\":{\"selectors\":[],\"authors\":[],\"keywords\":[]},\"hard_block\":{\"selectors\":[{\"rule_id\":\"r\",\"selector\":" +
  quoted +
  "}],\"authors\":[],\"keywords\":[]},\"scoring_rules\":[]}"
}

///|
fn fuzz_ruleset_with_limits(limits_json : String) -> String {
  "{\"schema_version\":\"1.0\",\"limits\":" +
  limits_json +
  ",\"whitelist\":{\"selectors\":[],\"authors\":[],\"keywords\":[]},\"hard_block\":{\"selectors\":[],\"authors\":[],\"keywords\":[]},\"scoring_rules\":[]}"
}

///|
fn fuzz_ruleset_with_limits_and_scoring(
  limits_json : String,
  scoring_json : String,
) -> String {
  "{\"schema_version\":\"1.0\",\"limits\":" +
  limits_json +
  ",\"whitelist\":{\"selectors\":[],\"authors\":[],\"keywords\":[]},\"hard_block\":{\"selectors\":[],\"authors\":[],\"keywords\":[]},\"scoring_rules\":" +
  scoring_json +
  "}"
}

///|
fn fuzz_input_with_nodes(nodes_json : String) -> String {
  "{\"schema_version\":\"1.0\",\"nodes\":" + nodes_json + ",\"items\":[]}"
}

///|
fn fuzz_input_with_nodes_and_items(
  nodes_json : String,
  items_json : String,
) -> String {
  "{\"schema_version\":\"1.0\",\"nodes\":" +
  nodes_json +
  ",\"items\":" +
  items_json +
  "}"
}

///|
let fuzz_nodes_one : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""}]

///|
let fuzz_nodes_no_root : String =
  #|[{"id":0,"parent_id":0,"node_type":"Card","attrs":[],"text":""}]

///|
let fuzz_nodes_multi_root : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""},{"id":1,"parent_id":-1,"node_type":"Card","attrs":[],"text":""}]

///|
let fuzz_nodes_orphan : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""},{"id":1,"parent_id":99,"node_type":"Card","attrs":[],"text":""}]

///|
let fuzz_nodes_disconnected : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""},{"id":1,"parent_id":2,"node_type":"Card","attrs":[],"text":""},{"id":2,"parent_id":1,"node_type":"Card","attrs":[],"text":""}]

///|
let fuzz_nodes_duplicate_id : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""},{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""}]

///|
let fuzz_nodes_duplicate_attr : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[["a","1"],["a","2"]],"text":""}]

///|
let fuzz_nodes_depth_two : String =
  #|[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""},{"id":1,"parent_id":0,"node_type":"Badge","attrs":[],"text":""}]

///|
let fuzz_nodes_no_root_tree : String = fuzz_input_with_nodes(fuzz_nodes_no_root)

///|
let fuzz_nodes_multi_root_tree : String = fuzz_input_with_nodes(
  fuzz_nodes_multi_root,
)

///|
let fuzz_nodes_orphan_tree : String = fuzz_input_with_nodes(fuzz_nodes_orphan)

///|
let fuzz_nodes_disconnected_tree : String = fuzz_input_with_nodes(
  fuzz_nodes_disconnected,
)

///|
let fuzz_nodes_duplicate_id_tree : String = fuzz_input_with_nodes(
  fuzz_nodes_duplicate_id,
)

///|
let fuzz_nodes_duplicate_attr_tree : String = fuzz_input_with_nodes(
  fuzz_nodes_duplicate_attr,
)

///|
let fuzz_nodes_depth_two_tree : String = fuzz_input_with_nodes(
  fuzz_nodes_depth_two,
)

///|
let fuzz_items_missing_node : String =
  #|[
  #|  { "item_id": "i1", "node_id": 99 }
  #|]

///|
let fuzz_item_node_missing_input : String = fuzz_input_with_nodes_and_items(
  fuzz_nodes_one, fuzz_items_missing_node,
)

///|
let fuzz_items_duplicate_ids : String =
  #|[
  #|  { "item_id": "dup", "node_id": 0 },
  #|  { "item_id": "dup", "node_id": 0 }
  #|]

///|
let fuzz_duplicate_item_input : String = fuzz_input_with_nodes_and_items(
  fuzz_nodes_one, fuzz_items_duplicate_ids,
)

///|
let fuzz_rule_alpha : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "keyword_group",
  #|    "fields": ["title"],
  #|    "weight": 10,
  #|    "cap": 10,
  #|    "patterns": ["alpha"]
  #|  }
  #|]

///|
let fuzz_rule_two_patterns : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "keyword_group",
  #|    "fields": ["title"],
  #|    "weight": 10,
  #|    "cap": 10,
  #|    "patterns": ["alpha", "beta"]
  #|  }
  #|]

///|
let fuzz_rule_weight_zero : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "keyword_group",
  #|    "fields": ["title"],
  #|    "weight": 0,
  #|    "cap": 10,
  #|    "patterns": ["alpha"]
  #|  }
  #|]

///|
let fuzz_rule_weight_string : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "keyword_group",
  #|    "fields": ["title"],
  #|    "weight": "10",
  #|    "cap": 10,
  #|    "patterns": ["alpha"]
  #|  }
  #|]

///|
let fuzz_rule_cap_101 : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "keyword_group",
  #|    "fields": ["title"],
  #|    "weight": 10,
  #|    "cap": 101,
  #|    "patterns": ["alpha"]
  #|  }
  #|]

///|
let fuzz_rule_ngram_nine : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "ngram_repeat",
  #|    "fields": ["title"],
  #|    "n": 9,
  #|    "min_codepoints": 2,
  #|    "ratio_permille_threshold": 1,
  #|    "weight": 10,
  #|    "cap": 10
  #|  }
  #|]

///|
let fuzz_rule_bad_fields : String =
  #|[
  #|  {
  #|    "rule_id": "r",
  #|    "kind": "keyword_group",
  #|    "fields": ["not_a_field"],
  #|    "weight": 10,
  #|    "cap": 10,
  #|    "patterns": ["alpha"]
  #|  }
  #|]

///|
let fuzz_ruleset_bad_version : String =
  #|{
  #|  "schema_version": "2.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let fuzz_ruleset_bad_mode : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "mode": "stealth",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let fuzz_ruleset_bad_fold : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "fold_threshold": 0,
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let fuzz_ruleset_empty_pattern : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "normalize_options": { "strip_custom_chars": "x" },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "r",
  #|      "kind": "keyword_group",
  #|      "fields": ["title"],
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["x"]
  #|    }
  #|  ]
  #|}

///|
let fuzz_ruleset_duplicate_rule_id : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": {
  #|    "selectors": [],
  #|    "authors": [{ "rule_id": "dup", "value": "alpha" }],
  #|    "keywords": []
  #|  },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "dup",
  #|      "kind": "keyword_group",
  #|      "fields": ["title"],
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let fuzz_ruleset_weight_zero : String = fuzz_ruleset_with_limits_and_scoring(
  "{}", fuzz_rule_weight_zero,
)

///|
let fuzz_ruleset_weight_string : String = fuzz_ruleset_with_limits_and_scoring(
  "{}", fuzz_rule_weight_string,
)

///|
let fuzz_ruleset_cap_101 : String = fuzz_ruleset_with_limits_and_scoring(
  "{}", fuzz_rule_cap_101,
)

///|
let fuzz_ruleset_ngram_nine : String = fuzz_ruleset_with_limits_and_scoring(
  "{}", fuzz_rule_ngram_nine,
)

///|
let fuzz_ruleset_bad_fields : String = fuzz_ruleset_with_limits_and_scoring(
  "{}", fuzz_rule_bad_fields,
)

///|
let fuzz_ruleset_limit_input_bytes : String = fuzz_ruleset_with_limits(
  "{\"max_input_bytes\":10}",
)

///|
let fuzz_ruleset_limit_nodes : String = fuzz_ruleset_with_limits(
  "{\"max_nodes\":0}",
)

///|
let fuzz_ruleset_limit_depth : String = fuzz_ruleset_with_limits(
  "{\"max_depth\":1}",
)

///|
let fuzz_ruleset_limit_items : String = fuzz_ruleset_with_limits(
  "{\"max_items\":0}",
)

///|
let fuzz_ruleset_limit_rules : String = fuzz_ruleset_with_limits_and_scoring(
  "{\"max_rules\":0}", fuzz_rule_alpha,
)

///|
let fuzz_ruleset_limit_patterns : String = fuzz_ruleset_with_limits_and_scoring(
  "{\"max_patterns_per_rule\":1}", fuzz_rule_two_patterns,
)

///|
let fuzz_ruleset_step_budget : String = fuzz_ruleset_with_limits_and_scoring(
  "{\"max_steps\":0}", fuzz_rule_alpha,
)

///|
let fuzz_ruleset_result_size : String = fuzz_ruleset_with_limits(
  "{\"max_output_bytes\":10}",
)

///|
let fuzz_items_bad_title_type : String =
  #|[
  #|  { "item_id": "i1", "node_id": 0, "title": 42 }
  #|]

///|
let fuzz_input_bad_title_type : String = fuzz_input_with_nodes_and_items(
  fuzz_nodes_one, fuzz_items_bad_title_type,
)

///|
test "the public ErrorCode enum exposes all 18 v1 codes" {
  let codes : Array[String] = [
    @types.ErrorCode::LimitInputBytes.code(),
    @types.ErrorCode::JsonParse.code(),
    @types.ErrorCode::SchemaVersion.code(),
    @types.ErrorCode::SchemaField.code(),
    @types.ErrorCode::DuplicateRuleId.code(),
    @types.ErrorCode::DuplicateNodeId.code(),
    @types.ErrorCode::DuplicateItemId.code(),
    @types.ErrorCode::DuplicateAttr.code(),
    @types.ErrorCode::InvalidTree.code(),
    @types.ErrorCode::InvalidNodeRef.code(),
    @types.ErrorCode::SelectorSyntax.code(),
    @types.ErrorCode::LimitNodes.code(),
    @types.ErrorCode::LimitDepth.code(),
    @types.ErrorCode::LimitItems.code(),
    @types.ErrorCode::LimitRules.code(),
    @types.ErrorCode::LimitPatterns.code(),
    @types.ErrorCode::StepBudget.code(),
    @types.ErrorCode::ResultSize.code(),
  ]
  @test.assert_eq(codes, [
    "E_LIMIT_INPUT_BYTES", "E_JSON_PARSE", "E_SCHEMA_VERSION", "E_SCHEMA_FIELD",
    "E_DUPLICATE_RULE_ID", "E_DUPLICATE_NODE_ID", "E_DUPLICATE_ITEM_ID", "E_DUPLICATE_ATTR",
    "E_INVALID_TREE", "E_INVALID_NODE_REF", "E_SELECTOR_SYNTAX", "E_LIMIT_NODES",
    "E_LIMIT_DEPTH", "E_LIMIT_ITEMS", "E_LIMIT_RULES", "E_LIMIT_PATTERNS", "E_STEP_BUDGET",
    "E_RESULT_SIZE",
  ])
}

///|
test "all 18 error codes are reached by minimal contract violations" {
  let ev = @engine.evaluate
  let val = @engine.validate_ruleset
  let cases : Array[(String, String)] = [
    ("E_LIMIT_INPUT_BYTES", val(fuzz_ruleset_limit_input_bytes)),
    ("E_JSON_PARSE", val("{")),
    ("E_SCHEMA_VERSION", val(fuzz_ruleset_bad_version)),
    ("E_SCHEMA_FIELD", val(fuzz_ruleset_weight_zero)),
    ("E_DUPLICATE_RULE_ID", val(fuzz_ruleset_duplicate_rule_id)),
    (
      "E_DUPLICATE_NODE_ID",
      ev(fuzz_empty_ruleset, fuzz_nodes_duplicate_id_tree),
    ),
    ("E_DUPLICATE_ITEM_ID", ev(fuzz_empty_ruleset, fuzz_duplicate_item_input)),
    ("E_DUPLICATE_ATTR", ev(fuzz_empty_ruleset, fuzz_nodes_duplicate_attr_tree)),
    ("E_INVALID_TREE", ev(fuzz_empty_ruleset, fuzz_nodes_no_root_tree)),
    ("E_INVALID_NODE_REF", ev(fuzz_empty_ruleset, fuzz_item_node_missing_input)),
    ("E_SELECTOR_SYNTAX", val(fuzz_selector_ruleset(">"))),
    ("E_LIMIT_NODES", ev(fuzz_ruleset_limit_nodes, fuzz_input_one)),
    ("E_LIMIT_DEPTH", ev(fuzz_ruleset_limit_depth, fuzz_nodes_depth_two_tree)),
    ("E_LIMIT_ITEMS", ev(fuzz_ruleset_limit_items, fuzz_input_one)),
    ("E_LIMIT_RULES", val(fuzz_ruleset_limit_rules)),
    ("E_LIMIT_PATTERNS", val(fuzz_ruleset_limit_patterns)),
    ("E_STEP_BUDGET", ev(fuzz_ruleset_step_budget, fuzz_input_one)),
    ("E_RESULT_SIZE", ev(fuzz_ruleset_result_size, fuzz_input_one)),
  ]
  @test.assert_eq(cases.length(), 18)
  let expected_codes : Array[String] = []
  for i in 0..<cases.length() {
    expected_codes.push(cases[i].0)
    @test.assert_eq(
      error_code(cases[i].1),
      cases[i].0,
      msg="expected \{cases[i].0} from case \{i}",
    )
  }
  @test.assert_eq(expected_codes, [
    "E_LIMIT_INPUT_BYTES", "E_JSON_PARSE", "E_SCHEMA_VERSION", "E_SCHEMA_FIELD",
    "E_DUPLICATE_RULE_ID", "E_DUPLICATE_NODE_ID", "E_DUPLICATE_ITEM_ID", "E_DUPLICATE_ATTR",
    "E_INVALID_TREE", "E_INVALID_NODE_REF", "E_SELECTOR_SYNTAX", "E_LIMIT_NODES",
    "E_LIMIT_DEPTH", "E_LIMIT_ITEMS", "E_LIMIT_RULES", "E_LIMIT_PATTERNS", "E_STEP_BUDGET",
    "E_RESULT_SIZE",
  ])
}

///|
test "JSON depth 65 and duplicate keys map deterministically" {
  let nested_arrays = "[".repeat(65) + "]".repeat(65)
  let nested_objects = "{\"a\":".repeat(65) + "0" + "}".repeat(65)
  @test.assert_eq(
    error_code(@engine.validate_ruleset(nested_arrays)),
    "E_JSON_PARSE",
  )
  @test.assert_eq(
    error_code(@engine.validate_ruleset(nested_objects)),
    "E_JSON_PARSE",
  )
  @test.assert_eq(
    error_code(
      @engine.validate_ruleset(
        "{\"schema_version\":\"1.0\",\"schema_version\":\"1.0\"}",
      ),
    ),
    "E_JSON_PARSE",
  )
}

///|
test "schema field range and type variants return E_SCHEMA_FIELD" {
  let cases : Array[String] = [
    "{\"schema_version\":\"1.0\"}", fuzz_ruleset_weight_string, fuzz_ruleset_bad_mode,
    fuzz_ruleset_bad_fold, fuzz_ruleset_cap_101, fuzz_ruleset_ngram_nine, fuzz_ruleset_empty_pattern,
    fuzz_ruleset_bad_fields, fuzz_input_bad_title_type,
  ]
  for i in 0..<cases.length() {
    let response = if i == cases.length() - 1 {
      @engine.evaluate(fuzz_empty_ruleset, cases[i])
    } else {
      @engine.validate_ruleset(cases[i])
    }
    @test.assert_eq(
      error_code(response),
      "E_SCHEMA_FIELD",
      msg="schema field variant \{i}",
    )
  }
}

///|
test "malformed selector representatives return E_SELECTOR_SYNTAX" {
  let selectors : Array[String] = [
    "",
    ">",
    "Card >",
    "Card[rank==2147483648]",
    "Card[a=\"\\x\"]",
    "A" + " > A".repeat(16),
    "Card" + "[a=\"1\"]".repeat(17),
  ]
  for i in 0..<selectors.length() {
    @test.assert_eq(
      error_code(@engine.validate_ruleset(fuzz_selector_ruleset(selectors[i]))),
      "E_SELECTOR_SYNTAX",
      msg="selector syntax case \{i}",
    )
  }
}

///|
test "tree structural failures are deterministic E_INVALID_TREE" {
  let tree_cases = [
    fuzz_nodes_no_root_tree, fuzz_nodes_multi_root_tree, fuzz_nodes_orphan_tree,
    fuzz_nodes_disconnected_tree,
  ]
  for i in 0..<tree_cases.length() {
    @test.assert_eq(
      error_code(@engine.evaluate(fuzz_empty_ruleset, tree_cases[i])),
      "E_INVALID_TREE",
      msg="tree invariant case \{i}",
    )
  }
}

///|
let fuzz_unicode_ruleset : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "normalize_options": {
  #|    "strip_custom_chars": "\u200B\u200C\u200D\uFEFF\u00AD"
  #|  },
  #|  "whitelist": {
  #|    "selectors": [],
  #|    "authors": [{ "rule_id": "wl_author", "value": "alice" }],
  #|    "keywords": []
  #|  },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc_unicode",
  #|      "kind": "keyword_group",
  #|      "fields": ["title"],
  #|      "weight": 10,
  #|      "cap": 20,
  #|      "patterns": ["a\u200Bbc", "ＡＢＣ！"]
  #|    }
  #|  ]
  #|}

///|
let fuzz_unicode_input : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "nodes": [
  #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
  #|  ],
  #|  "items": [
  #|    {
  #|      "item_id": "i1",
  #|      "node_id": 0,
  #|      "title": "👨‍👩‍👧‍👦 a\u200Bb\u200Cc\u200Dd\uFEFFe\u00ADf ＡＢＣ！",
  #|      "author": "Ａ\u200BＬ\u200CI\u200DＣ\uFEFFＥ\u00AD",
  #|      "tags": ["zero\u200Bwidth"]
  #|    }
  #|  ]
  #|}

///|
test "zero-width, fullwidth, ZWJ emoji, and rule-entry normalization" {
  let validation = @json.parse(@engine.validate_ruleset(fuzz_unicode_ruleset))
  @test.assert_eq(json_bool(validation, "ok"), Some(true))
  let actual = @engine.evaluate(fuzz_unicode_ruleset, fuzz_unicode_input)
  let result = @json.parse(actual)
  let decisions = json_decisions(result)
  @test.assert_eq(decisions.length(), 1)
  @test.assert_eq(decision_action(decisions[0]), "allow")
  @test.assert_eq(json_bool(decisions[0], "whitelist_matched"), Some(true))
  @test.assert_eq(json_int(decisions[0], "risk_score"), Some(20))
  @test.assert_eq(json_array(decisions[0], "reasons").length(), 3)
}

///|
let fuzz_control_escapes : String =
  #|\u0000\u0001\u0002\u0003\u0004\u0005\u0006\u0007\u0008\u0009\u000A\u000B\u000C\u000D\u000E\u000F\u0010\u0011\u0012\u0013\u0014\u0015\u0016\u0017\u0018\u0019\u001A\u001B\u001C\u001D\u001E\u001F

///|
fn fuzz_input_with_title_json(title_json : String) -> String {
  "{\"schema_version\":\"1.0\",\"nodes\":[{\"id\":0,\"parent_id\":-1,\"node_type\":\"Card\",\"attrs\":[],\"text\":\"\"}],\"items\":[{\"item_id\":\"i\",\"node_id\":0,\"title\":" +
  title_json +
  "}]}"
}

///|
let fuzz_control_input : String = fuzz_input_with_title_json(
  "\"" + fuzz_control_escapes + "\"",
)

///|
let fuzz_lone_surrogate_title_json : String =
  #|"\uD800"|#

///|
let fuzz_lone_surrogate_input : String = fuzz_input_with_title_json(
  fuzz_lone_surrogate_title_json,
)

///|
test "escaped control characters parse and lone surrogate fails cleanly" {
  let control_response = @engine.evaluate(
    fuzz_empty_ruleset, fuzz_control_input,
  )
  let control_json = @json.parse(control_response)
  @test.assert_eq(json_bool(control_json, "ok"), Some(true))
  @test.assert_eq(
    error_code(@engine.evaluate(fuzz_empty_ruleset, fuzz_lone_surrogate_input)),
    "E_JSON_PARSE",
  )
}

///|
priv struct FuzzRng {
  mut state : Int64
}

///|
fn FuzzRng::new(seed : Int64) -> FuzzRng {
  { state: seed, }
}

///|
fn FuzzRng::next(self : FuzzRng) -> Int32 {
  self.state = (self.state * 1103515245L + 12345L) & 0x7FFFFFFFL
  ((self.state >> 16) & 0x7FFFL).to_int()
}

///|
fn fuzz_mutate(base : String, rng : FuzzRng) -> String {
  let tokens : Array[String] = [
    "{", "}", "[", "]", "\"", "\\", "\u{0000}", "\u{001F}", "2147483648", "-2147483649",
    "999999999999999999999999", "01", "1e9999",
  ]
  let token = tokens[rng.next() % tokens.length()]
  let chars = base.to_array()
  let cut = if chars.length() == 0 {
    0
  } else {
    rng.next() % (chars.length() + 1)
  }
  let pos = if cut == 0 { 0 } else { rng.next() % (cut + 1) }
  let out = StringBuilder()
  for i in 0..<cut {
    if i == pos {
      out.write_string(token)
    }
    out.write_char(chars[i])
  }
  if pos == cut {
    out.write_string(token)
  }
  if rng.next() % 3 == 0 {
    out.write_string("999999999999999999999999")
  }
  out.to_string()
}

///|
fn fuzz_response_ok(raw : String) -> Bool raise {
  let parsed = @json.parse(raw)
  match json_bool(parsed, "ok") {
    Some(true) => true
    Some(false) => error_code(raw) != ""
    None => false
  }
}

///|
test "seeded fuzz loop keeps both entry points parseable" {
  let rng = FuzzRng::new(0x5EED2026L)
  for round in 0..<128 {
    let base_rules = if round % 2 == 0 {
      fuzz_empty_ruleset
    } else {
      fuzz_ruleset_with_limits_and_scoring("{}", fuzz_rule_alpha)
    }
    let mutated_rules = fuzz_mutate(base_rules, rng)
    assert_true(
      fuzz_response_ok(@engine.validate_ruleset(mutated_rules)),
      msg="validate_ruleset response invalid at round \{round}",
    )
    assert_true(
      fuzz_response_ok(@engine.evaluate(mutated_rules, fuzz_input_one)),
      msg="evaluate(ruleset) response invalid at round \{round}",
    )
    let mutated_input = fuzz_mutate(fuzz_input_one, rng)
    assert_true(
      fuzz_response_ok(@engine.evaluate(fuzz_empty_ruleset, mutated_input)),
      msg="evaluate(input) response invalid at round \{round}",
    )
  }
}
