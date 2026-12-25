///|
let golden_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "mode": "observe",
  #|  "fold_threshold": 60,
  #|  "limits": {
  #|    "max_input_bytes": 2097152,
  #|    "max_nodes": 20000,
  #|    "max_depth": 128,
  #|    "max_items": 2000,
  #|    "max_rules": 500,
  #|    "max_patterns_per_rule": 100,
  #|    "max_total_patterns": 2000,
  #|    "max_steps": 2000000,
  #|    "max_text_codepoints": 4096,
  #|    "max_output_bytes": 1048576
  #|  },
  #|  "normalize_options": { "strip_custom_chars": "" },
  #|  "whitelist": {
  #|    "authors": [{ "rule_id": "wl_author_1", "value": "trusted_creator" }],
  #|    "keywords": [],
  #|    "selectors": []
  #|  },
  #|  "hard_block": {
  #|    "authors": [],
  #|    "keywords": [],
  #|    "selectors": [
  #|      { "rule_id": "hb_promo_badge", "selector": "Card > Badge[role=\"promo\"]", "target_ancestor_type": "Card" }
  #|    ]
  #|  },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc_template_phrase",
  #|      "kind": "keyword_group",
  #|      "fields": ["title", "caption"],
  #|      "weight": 25,
  #|      "cap": 50,
  #|      "patterns": ["震惊", "99%的人不知道", "限时点击"]
  #|    }
  #|  ]
  #|}

///|
let golden_input_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "platform": "web_dom",
  #|  "nodes": [
  #|    { "id": 0, "parent_id": -1, "node_type": "FeedList", "attrs": [["class", "feed-wrap"]], "text": "" },
  #|    { "id": 1, "parent_id": 0,  "node_type": "Card",     "attrs": [["data-ad", "true"]],     "text": "" },
  #|    { "id": 2, "parent_id": 1,  "node_type": "Badge",    "attrs": [["role", "promo"]],       "text": "推广" },
  #|    { "id": 3, "parent_id": 0,  "node_type": "Card",     "attrs": [["data-ad", "false"]],    "text": "" }
  #|  ],
  #|  "items": [
  #|    {
  #|      "item_id": "sample_001",
  #|      "node_id": 1,
  #|      "title": "震惊！99%的人不知道的秘密",
  #|      "caption": "限时点击了解",
  #|      "author": "demo_account_a",
  #|      "tags": ["生活"]
  #|    },
  #|    {
  #|      "item_id": "sample_002",
  #|      "node_id": 3,
  #|      "title": "🔥震惊！99%的人不知道",
  #|      "caption": "",
  #|      "author": "trusted_creator",
  #|      "tags": ["科普"]
  #|    }
  #|  ]
  #|}

///|
let golden_expected_json : String =
  #|{
  #|  "ok": true,
  #|  "schema_version": "1.0",
  #|  "stats": {
  #|    "nodes_visited": 4,
  #|    "selector_steps": 2,
  #|    "scoring_steps": 14,
  #|    "truncated_fields": 0
  #|  },
  #|  "tree_matches": [
  #|    {
  #|      "rule_id": "hb_promo_badge",
  #|      "category": "hard_block",
  #|      "matched_node_ids": [2],
  #|      "target_node_ids": [1]
  #|    }
  #|  ],
  #|  "item_decisions": [
  #|    {
  #|      "item_id": "sample_001",
  #|      "node_id": 1,
  #|      "action": "block",
  #|      "whitelist_matched": false,
  #|      "hard_block_matched": true,
  #|      "risk_score": 50,
  #|      "truncated": false,
  #|      "reasons": [
  #|        { "rule_id": "hb_promo_badge", "category": "hard_block", "delta": 0, "capped": false, "field": null, "evidence": "node#2 Badge[role=\"promo\"]", "orig_span": null },
  #|        { "rule_id": "sc_template_phrase", "category": "score", "delta": 25, "capped": false, "field": "title", "evidence": "震惊", "orig_span": [0, 2] },
  #|        { "rule_id": "sc_template_phrase", "category": "score", "delta": 25, "capped": false, "field": "title", "evidence": "99%的人不知道", "orig_span": [3, 11] },
  #|        { "rule_id": "sc_template_phrase", "category": "score", "delta": 0, "capped": true, "field": "caption", "evidence": "限时点击", "orig_span": [0, 4] }
  #|      ]
  #|    },
  #|    {
  #|      "item_id": "sample_002",
  #|      "node_id": 3,
  #|      "action": "allow",
  #|      "whitelist_matched": true,
  #|      "hard_block_matched": false,
  #|      "risk_score": 50,
  #|      "truncated": false,
  #|      "reasons": [
  #|        { "rule_id": "wl_author_1", "category": "whitelist", "delta": 0, "capped": false, "field": "author", "evidence": "trusted_creator", "orig_span": [0, 15] },
  #|        { "rule_id": "sc_template_phrase", "category": "score", "delta": 25, "capped": false, "field": "title", "evidence": "震惊", "orig_span": [1, 3] },
  #|        { "rule_id": "sc_template_phrase", "category": "score", "delta": 25, "capped": false, "field": "title", "evidence": "99%的人不知道", "orig_span": [4, 12] }
  #|      ]
  #|    }
  #|  ]
  #|}

///|
test "golden sample matches the frozen contract" {
  let actual = @engine.evaluate(golden_ruleset_json, golden_input_json)
  let actual_json = @json.parse(actual)
  let expected_json = @json.parse(golden_expected_json)
  @test.assert_eq(actual_json, expected_json)
  assert_true(
    actual.has_prefix(
      "{\"ok\":true,\"schema_version\":\"1.0\",\"stats\":{\"nodes_visited\":4,\"selector_steps\":2,\"scoring_steps\":14,",
    ),
    msg="canonical field order and step counts must be preserved",
  )
}

///|
let branch_input_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "nodes": [
  #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
  #|  ],
  #|  "items": [
  #|    {
  #|      "item_id": "i1",
  #|      "node_id": 0,
  #|      "title": "alpha",
  #|      "caption": "bad",
  #|      "author": "trusted"
  #|    }
  #|  ]
  #|}

///|
let empty_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let observe_score_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "mode": "observe",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc1",
  #|      "kind": "keyword_group",
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let active_below_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "mode": "active",
  #|  "fold_threshold": 60,
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc1",
  #|      "kind": "keyword_group",
  #|      "weight": 25,
  #|      "cap": 25,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let active_at_threshold_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "mode": "active",
  #|  "fold_threshold": 25,
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc1",
  #|      "kind": "keyword_group",
  #|      "weight": 25,
  #|      "cap": 25,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let hard_block_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": {
  #|    "selectors": [],
  #|    "authors": [],
  #|    "keywords": [{ "rule_id": "hb1", "value": "bad" }]
  #|  },
  #|  "scoring_rules": []
  #|}

///|
let whitelist_override_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": {
  #|    "selectors": [],
  #|    "authors": [{ "rule_id": "wl1", "value": "trusted" }],
  #|    "keywords": []
  #|  },
  #|  "hard_block": {
  #|    "selectors": [],
  #|    "authors": [],
  #|    "keywords": [{ "rule_id": "hb1", "value": "bad" }]
  #|  },
  #|  "scoring_rules": []
  #|}

///|
let android_view_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "platform": "android_view",
  #|  "nodes": [
  #|    { "id": 0, "parent_id": -1, "node_type": "FrameLayout", "attrs": [["pkg", "demo.app"]], "text": "" },
  #|    { "id": 1, "parent_id": 0,  "node_type": "LinearLayout", "attrs": [["id", "overlay_card"]], "text": "" },
  #|    { "id": 2, "parent_id": 1,  "node_type": "TextView", "attrs": [["clickable", "true"], ["label", "关闭提示"]], "text": "关闭提示" }
  #|  ],
  #|  "items": []
  #|}

///|
let android_view_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": {
  #|    "selectors": [
  #|      {
  #|        "rule_id": "ui_close_btn",
  #|        "selector": "LinearLayout > TextView[clickable=true][label^=\"关闭\"]",
  #|        "target_ancestor_type": null
  #|      }
  #|    ],
  #|    "authors": [],
  #|    "keywords": []
  #|  },
  #|  "scoring_rules": []
  #|}

///|
let eval_dataset_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "mode": "active",
  #|  "fold_threshold": 50,
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "dataset_template",
  #|      "kind": "keyword_group",
  #|      "fields": ["title", "caption"],
  #|      "weight": 25,
  #|      "cap": 50,
  #|      "patterns": [
  #|        "震惊",
  #|        "99%的人不知道",
  #|        "限时",
  #|        "点击领取",
  #|        "内幕",
  #|        "最后一天",
  #|        "全网疯传",
  #|        "不看后悔",
  #|        "免费领",
  #|        "速看"
  #|      ]
  #|    }
  #|  ]
  #|}

///|
fn json_field(value : @json.Json, key : String) -> @json.Json? {
  match value {
    @json.Json::Object(map) => map.get(key)
    _ => None
  }
}

///|
fn json_array(value : @json.Json, key : String) -> Array[@json.Json] {
  match json_field(value, key) {
    Some(@json.Json::Array(items)) => items
    _ => []
  }
}

///|
fn json_string(value : @json.Json, key : String) -> String? {
  match json_field(value, key) {
    Some(@json.Json::String(text)) => Some(text)
    _ => None
  }
}

///|
fn json_bool(value : @json.Json, key : String) -> Bool? {
  match json_field(value, key) {
    Some(@json.Json::True) => Some(true)
    Some(@json.Json::False) => Some(false)
    _ => None
  }
}

///|
fn json_int(value : @json.Json, key : String) -> Int32? {
  match json_field(value, key) {
    Some(@json.Json::Number(number, ..)) =>
      if number == number.floor() {
        Some(number.to_int())
      } else {
        None
      }
    _ => None
  }
}

///|
fn json_decisions(result_json : @json.Json) -> Array[@json.Json] {
  json_array(result_json, "item_decisions")
}

///|
fn decision_action(decision : @json.Json) -> String {
  match json_string(decision, "action") {
    Some(v) => v
    None => ""
  }
}

///|
fn decision_categories(decision : @json.Json) -> Array[String] {
  let out : Array[String] = []
  let reasons = json_array(decision, "reasons")
  for i in 0..<reasons.length() {
    match json_string(reasons[i], "category") {
      Some(category) => out.push(category)
      None => out.push("")
    }
  }
  out
}

///|
fn decision_score_sum(decision : @json.Json) -> Int32 {
  let mut sum = 0
  let reasons = json_array(decision, "reasons")
  for i in 0..<reasons.length() {
    if json_string(reasons[i], "category") is Some("score") {
      match json_int(reasons[i], "delta") {
        Some(delta) => sum = sum + delta
        None => ()
      }
    }
  }
  sum
}

///|
fn error_code(response : String) -> String raise {
  let root = @json.parse(response)
  match json_field(root, "error") {
    Some(error) =>
      match json_string(error, "code") {
        Some(code) => code
        None => ""
      }
    None => ""
  }
}

///|
test "all six decision branches" {
  let allow_zero = @json.parse(
    @engine.evaluate(empty_ruleset_json, branch_input_json),
  )
  let decisions = json_decisions(allow_zero)
  @test.assert_eq(decisions.length(), 1)
  @test.assert_eq(decision_action(decisions[0]), "allow")
  @test.assert_eq(json_int(decisions[0], "risk_score"), Some(0))
  let observe = @json.parse(
    @engine.evaluate(observe_score_ruleset_json, branch_input_json),
  )
  let observe_decisions = json_decisions(observe)
  @test.assert_eq(decision_action(observe_decisions[0]), "observe")
  @test.assert_eq(json_int(observe_decisions[0], "risk_score"), Some(10))
  let below = @json.parse(
    @engine.evaluate(active_below_ruleset_json, branch_input_json),
  )
  @test.assert_eq(decision_action(json_decisions(below)[0]), "allow")
  @test.assert_eq(json_int(json_decisions(below)[0], "risk_score"), Some(25))
  let at_threshold = @json.parse(
    @engine.evaluate(active_at_threshold_ruleset_json, branch_input_json),
  )
  @test.assert_eq(decision_action(json_decisions(at_threshold)[0]), "fold")
  let blocked = @json.parse(
    @engine.evaluate(hard_block_ruleset_json, branch_input_json),
  )
  let blocked_decision = json_decisions(blocked)[0]
  @test.assert_eq(decision_action(blocked_decision), "block")
  @test.assert_eq(json_bool(blocked_decision, "hard_block_matched"), Some(true))
  let overridden = @json.parse(
    @engine.evaluate(whitelist_override_ruleset_json, branch_input_json),
  )
  let overridden_decision = json_decisions(overridden)[0]
  @test.assert_eq(decision_action(overridden_decision), "allow")
  @test.assert_eq(
    json_bool(overridden_decision, "whitelist_matched"),
    Some(true),
  )
  @test.assert_eq(
    json_bool(overridden_decision, "hard_block_matched"),
    Some(true),
  )
}

///|
test "pure Android View Tree sample" {
  let actual = @engine.evaluate(android_view_ruleset_json, android_view_json)
  let expected =
    #|{"ok":true,"schema_version":"1.0","stats":{"nodes_visited":3,"selector_steps":2,"scoring_steps":0,"truncated_fields":0},"tree_matches":[{"rule_id":"ui_close_btn","category":"hard_block","matched_node_ids":[2],"target_node_ids":[2]}],"item_decisions":[]}
  @test.assert_eq(actual, expected)
}

///|
test "whitelist and score-cap invariants hold on the golden sample" {
  let result = @json.parse(
    @engine.evaluate(golden_ruleset_json, golden_input_json),
  )
  let decisions = json_decisions(result)
  @test.assert_eq(decisions.length(), 2)
  for i in 0..<decisions.length() {
    let decision = decisions[i]
    let risk = match json_int(decision, "risk_score") {
      Some(v) => v
      None => -1
    }
    let raw_sum = decision_score_sum(decision)
    let expected_risk = if raw_sum > 100 { 100 } else { raw_sum }
    @test.assert_eq(risk, expected_risk)
    match json_bool(decision, "whitelist_matched") {
      Some(true) => @test.assert_eq(decision_action(decision), "allow")
      _ => ()
    }
  }
  @test.assert_eq(decision_categories(decisions[0]), [
    "hard_block", "score", "score", "score",
  ])
  @test.assert_eq(decision_categories(decisions[1]), [
    "whitelist", "score", "score",
  ])
}

///|
test "40-item regression dataset runs end to end" {
  let dataset = @json.parse(eval_dataset_json)
  let dataset_items = json_array(dataset, "items")
  let actual = @engine.evaluate(eval_dataset_ruleset_json, eval_dataset_json)
  let result = @json.parse(actual)
  let decisions = json_decisions(result)
  @test.assert_eq(dataset_items.length(), 40)
  @test.assert_eq(decisions.length(), 40)
  let mut tp = 0
  let mut false_negative = 0
  let mut fp = 0
  let mut tn = 0
  for i in 0..<decisions.length() {
    let action = decision_action(decisions[i])
    let predicted_positive = action == "fold" || action == "block"
    let label = match json_string(dataset_items[i], "label") {
      Some(value) => value
      None => ""
    }
    if label == "positive" {
      if predicted_positive {
        tp = tp + 1
      } else {
        false_negative = false_negative + 1
      }
    } else if label == "negative" {
      if predicted_positive {
        fp = fp + 1
      } else {
        tn = tn + 1
      }
    } else {
      assert_true(false, msg="dataset item label must be positive or negative")
    }
  }
  @test.assert_eq(tp, 20)
  @test.assert_eq(false_negative, 0)
  @test.assert_eq(fp, 0)
  @test.assert_eq(tn, 20)
}

///|
test "validate_ruleset returns the normalized summary" {
  let summary = @json.parse(@engine.validate_ruleset(golden_ruleset_json))
  @test.assert_eq(json_bool(summary, "ok"), Some(true))
  @test.assert_eq(json_string(summary, "mode"), Some("observe"))
  @test.assert_eq(json_int(summary, "fold_threshold"), Some(60))
  @test.assert_eq(json_int(summary, "rule_count"), Some(3))
  @test.assert_eq(json_int(summary, "pattern_count"), Some(3))
  @test.assert_eq(
    error_code(@engine.validate_ruleset("{\"schema_version\":\"2.0\"}")),
    "E_SCHEMA_VERSION",
  )
}

///|
let invalid_weight_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "x",
  #|      "kind": "keyword_group",
  #|      "weight": 0,
  #|      "cap": 10,
  #|      "patterns": ["a"]
  #|    }
  #|  ]
  #|}

///|
let missing_node_ref_input_json : String =
  #|{"schema_version":"1.0","nodes":[{"id":0,"parent_id":-1,"node_type":"Card","attrs":[],"text":""}],"items":[{"item_id":"i1","node_id":99}]}

///|
test "structured errors for representative contract violations" {
  @test.assert_eq(
    error_code(@engine.evaluate(empty_ruleset_json, "{")),
    "E_JSON_PARSE",
  )
  @test.assert_eq(
    error_code(@engine.evaluate(invalid_weight_ruleset_json, branch_input_json)),
    "E_SCHEMA_FIELD",
  )
  @test.assert_eq(
    error_code(
      @engine.evaluate(observe_score_ruleset_json, missing_node_ref_input_json),
    ),
    "E_INVALID_NODE_REF",
  )
  @test.assert_eq(
    error_code(@engine.validate_ruleset("{\"schema_version\":\"1.0\"}")),
    "E_SCHEMA_FIELD",
  )
}

///|
let multi_field_input_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "nodes": [
  #|    {
  #|      "id": 0,
  #|      "parent_id": -1,
  #|      "node_type": "Root",
  #|      "attrs": [],
  #|      "text": "node hidden template"
  #|    }
  #|  ],
  #|  "items": [
  #|    {
  #|      "item_id": "i1",
  #|      "node_id": 0,
  #|      "title": "abababababababab",
  #|      "caption": "normal text",
  #|      "author": "Trusted Creator",
  #|      "tags": ["repeat tag", "x"]
  #|    }
  #|  ]
  #|}

///|
let multi_field_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "tag_rule",
  #|      "kind": "keyword_group",
  #|      "fields": ["tags"],
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["repeat"]
  #|    },
  #|    {
  #|      "rule_id": "text_rule",
  #|      "kind": "keyword_group",
  #|      "fields": ["node_text"],
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["hidden"]
  #|    },
  #|    {
  #|      "rule_id": "author_rule",
  #|      "kind": "keyword_group",
  #|      "fields": ["author"],
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["creator"]
  #|    }
  #|  ]
  #|}

///|
let ngram_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "ng",
  #|      "kind": "ngram_repeat",
  #|      "fields": ["title"],
  #|      "n": 2,
  #|      "min_codepoints": 8,
  #|      "ratio_permille_threshold": 800,
  #|      "weight": 20,
  #|      "cap": 20
  #|    }
  #|  ]
  #|}

///|
test "keyword_group supports tags, node_text, author and default normalization" {
  let actual = @engine.evaluate(
    multi_field_ruleset_json, multi_field_input_json,
  )
  let decision = json_decisions(@json.parse(actual))[0]
  @test.assert_eq(decision_action(decision), "observe")
  @test.assert_eq(json_int(decision, "risk_score"), Some(30))
  let reasons = json_array(decision, "reasons")
  @test.assert_eq(reasons.length(), 3)
  @test.assert_eq(json_string(reasons[0], "field"), Some("tags[0]"))
  @test.assert_eq(json_string(reasons[1], "field"), Some("node_text"))
  @test.assert_eq(json_string(reasons[2], "field"), Some("author"))
}

///|
test "ngram_repeat triggers once and reports its ratio" {
  let actual = @engine.evaluate(ngram_ruleset_json, multi_field_input_json)
  let decision = json_decisions(@json.parse(actual))[0]
  @test.assert_eq(decision_action(decision), "observe")
  @test.assert_eq(json_int(decision, "risk_score"), Some(20))
  let reasons = json_array(decision, "reasons")
  @test.assert_eq(reasons.length(), 1)
  @test.assert_eq(json_string(reasons[0], "field"), Some("title"))
  match json_string(reasons[0], "evidence") {
    Some(evidence) =>
      assert_true(
        evidence.contains("866"),
        msg="expected ratio_permille=866 in ngram evidence",
      )
    None => assert_true(false, msg="ngram evidence must be a string")
  }
}

///|
test "long item fields truncate and set item and stats flags" {
  let ruleset =
    #|{
    #|  "schema_version": "1.0",
    #|  "limits": { "max_text_codepoints": 4 },
    #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
    #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
    #|  "scoring_rules": [
    #|    {
    #|      "rule_id": "sc",
    #|      "kind": "keyword_group",
    #|      "fields": ["title"],
    #|      "weight": 10,
    #|      "cap": 10,
    #|      "patterns": ["abcd"]
    #|    }
    #|  ]
    #|}
  let input =
    #|{
    #|  "schema_version": "1.0",
    #|  "nodes": [
    #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
    #|  ],
    #|  "items": [
    #|    { "item_id": "i1", "node_id": 0, "title": "abcdef" }
    #|  ]
    #|}
  let actual = @engine.evaluate(ruleset, input)
  let result = @json.parse(actual)
  let decision = json_decisions(result)[0]
  @test.assert_eq(json_bool(decision, "truncated"), Some(true))
  @test.assert_eq(decision_action(decision), "observe")
  assert_true(
    actual.contains("\"truncated_fields\":1"),
    msg="stats.truncated_fields must count the truncated title",
  )
}

///|
test "missing item text fields use documented defaults" {
  let input =
    #|{
    #|  "schema_version": "1.0",
    #|  "nodes": [
    #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
    #|  ],
    #|  "items": [
    #|    { "item_id": "i1", "node_id": 0 }
    #|  ]
    #|}
  let actual = @engine.evaluate(empty_ruleset_json, input)
  let decision = json_decisions(@json.parse(actual))[0]
  @test.assert_eq(decision_action(decision), "allow")
  @test.assert_eq(json_int(decision, "risk_score"), Some(0))
  @test.assert_eq(json_bool(decision, "truncated"), Some(false))
  @test.assert_eq(json_array(decision, "reasons").length(), 0)
}

///|
let step_budget_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_steps": 0 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc",
  #|      "kind": "keyword_group",
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let result_size_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_output_bytes": 10 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let input_bytes_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_input_bytes": 10 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let limit_rules_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_rules": 0 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc",
  #|      "kind": "keyword_group",
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let limit_patterns_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_patterns_per_rule": 1 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "sc",
  #|      "kind": "keyword_group",
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["alpha", "beta"]
  #|    }
  #|  ]
  #|}

///|
let duplicate_rule_id_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "whitelist": {
  #|    "selectors": [],
  #|    "authors": [{ "rule_id": "dup", "value": "trusted" }],
  #|    "keywords": []
  #|  },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": [
  #|    {
  #|      "rule_id": "dup",
  #|      "kind": "keyword_group",
  #|      "weight": 10,
  #|      "cap": 10,
  #|      "patterns": ["alpha"]
  #|    }
  #|  ]
  #|}

///|
let duplicate_item_input_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "nodes": [
  #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
  #|  ],
  #|  "items": [
  #|    { "item_id": "dup", "node_id": 0 },
  #|    { "item_id": "dup", "node_id": 0 }
  #|  ]
  #|}

///|
let limit_items_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_items": 0 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
let limit_nodes_ruleset_json : String =
  #|{
  #|  "schema_version": "1.0",
  #|  "limits": { "max_nodes": 0 },
  #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
  #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
  #|  "scoring_rules": []
  #|}

///|
test "additional limit and uniqueness errors are wired end to end" {
  let ev = @engine.evaluate
  @test.assert_eq(
    error_code(ev(step_budget_ruleset_json, branch_input_json)),
    "E_STEP_BUDGET",
  )
  @test.assert_eq(
    error_code(ev(result_size_ruleset_json, branch_input_json)),
    "E_RESULT_SIZE",
  )
  @test.assert_eq(
    error_code(ev(input_bytes_ruleset_json, branch_input_json)),
    "E_LIMIT_INPUT_BYTES",
  )
  @test.assert_eq(
    error_code(ev(limit_rules_ruleset_json, branch_input_json)),
    "E_LIMIT_RULES",
  )
  @test.assert_eq(
    error_code(ev(limit_patterns_ruleset_json, branch_input_json)),
    "E_LIMIT_PATTERNS",
  )
  @test.assert_eq(
    error_code(ev(duplicate_rule_id_ruleset_json, branch_input_json)),
    "E_DUPLICATE_RULE_ID",
  )
  @test.assert_eq(
    error_code(ev(empty_ruleset_json, duplicate_item_input_json)),
    "E_DUPLICATE_ITEM_ID",
  )
  @test.assert_eq(
    error_code(ev(limit_items_ruleset_json, branch_input_json)),
    "E_LIMIT_ITEMS",
  )
  @test.assert_eq(
    error_code(ev(limit_nodes_ruleset_json, branch_input_json)),
    "E_LIMIT_NODES",
  )
}

///|
test "ruleset hard cap rejects oversized JSON before parsing" {
  let huge = "x".repeat(16 * 1024 * 1024 + 1)
  @test.assert_eq(
    error_code(@engine.validate_ruleset(huge)),
    "E_LIMIT_INPUT_BYTES",
  )
}

///|
test "truncated author orig_span stops at max text codepoints" {
  let ruleset =
    #|{
    #|  "schema_version": "1.0",
    #|  "limits": { "max_text_codepoints": 4 },
    #|  "whitelist": {
    #|    "selectors": [],
    #|    "authors": [{ "rule_id": "wl_author", "value": "abcd" }],
    #|    "keywords": []
    #|  },
    #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
    #|  "scoring_rules": []
    #|}
  let input =
    #|{
    #|  "schema_version": "1.0",
    #|  "nodes": [
    #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
    #|  ],
    #|  "items": [
    #|    { "item_id": "i1", "node_id": 0, "author": "abcdef" }
    #|  ]
    #|}
  let actual = @engine.evaluate(ruleset, input)
  let decision = json_decisions(@json.parse(actual))[0]
  @test.assert_eq(decision_action(decision), "allow")
  let reasons = json_array(decision, "reasons")
  @test.assert_eq(reasons.length(), 1)
  assert_true(
    actual.contains("\"orig_span\":[0,4]"),
    msg="truncated author span must end at max_text_codepoints",
  )
  assert_true(
    !actual.contains("\"orig_span\":[0,6]"),
    msg="truncated author span must not extend to the untruncated length",
  )
}
