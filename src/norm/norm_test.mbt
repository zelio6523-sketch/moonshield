///|
fn assert_error_code(
  result : Result[Unit, @types.ShieldError],
  expected : String,
) -> Unit raise {
  match result {
    Ok(_) => assert_true(false, msg="expected an error")
    Err(error) => @test.assert_eq(error.code.code(), expected)
  }
}

///|
test "sample offsets align with original text" {
  let raw = "震惊！99%的人不知道的秘密"
  let norm = @norm.normalize_text(raw, 4096, "")
  @test.assert_eq(norm.text, "震惊!99%的人不知道的秘密")
  @test.assert_eq(norm.orig_cp_len, 14)
  @test.assert_eq(@norm.find_first_hit(norm, "震惊"), Some((0, 2)))
  @test.assert_eq(
    @norm.find_first_hit(norm, "99%的人不知道"),
    Some((3, 11)),
  )
  @test.assert_eq(@norm.slice_orig_by_cp(raw, 0, 2), "震惊")
  @test.assert_eq(@norm.slice_orig_by_cp(raw, 3, 11), "99%的人不知道")
  let emoji_raw = "🔥震惊！99%的人不知道"
  let emoji_norm = @norm.normalize_text(emoji_raw, 4096, "")
  @test.assert_eq(emoji_norm.orig_cp_len, 12)
  @test.assert_eq(emoji_raw.length(), 13)
  @test.assert_eq(@norm.find_first_hit(emoji_norm, "震惊"), Some((1, 3)))
  @test.assert_eq(
    @norm.find_first_hit(emoji_norm, "99%的人不知道"),
    Some((4, 12)),
  )
  @test.assert_eq(@norm.slice_orig_by_cp(emoji_raw, 1, 3), "震惊")
  @test.assert_eq(
    @norm.slice_orig_by_cp(emoji_raw, 4, 12),
    "99%的人不知道",
  )
}

///|
test "fullwidth, zero width and custom stripping" {
  let raw = "ＡＢＣ\u{200B}Ｃ/Ｃ＋＋"
  let norm = @norm.normalize_text(raw, 4096, "")
  @test.assert_eq(norm.text, "abcc/c++")
  @test.assert_eq(norm.norm_to_orig, [0, 1, 2, 4, 5, 6, 7, 8])
  @test.assert_eq(norm.orig_cp_len, 9)
  @test.assert_eq(norm.truncated, false)
  let stripped = @norm.normalize_text("a*b/c", 4096, "*/")
  @test.assert_eq(stripped.text, "abc")
  @test.assert_eq(stripped.norm_to_orig, [0, 2, 4])
  @test.assert_eq(@norm.find_first_hit(stripped, "abc"), Some((0, 5)))
  let symbols = @norm.normalize_text("a*b/c-d", 4096, "")
  @test.assert_eq(symbols.text, "a*b/c-d")
  let invisible = @norm.normalize_text(
    "a\u{200B}\u{200C}\u{200D}\u{FEFF}\u{00AD}b", 4096, "",
  )
  @test.assert_eq(invisible.text, "ab")
  let wide_space = @norm.normalize_text("a\u{3000}b", 4096, "")
  @test.assert_eq(wide_space.text, "a b")
}

///|
test "truncation keeps a boundary surrogate pair intact" {
  let raw = "a".repeat(4095) + "🔥" + "bc"
  let expected = "a".repeat(4095) + "🔥"
  let norm = @norm.normalize_text(raw, 4096, "")
  @test.assert_eq(norm.text, expected)
  @test.assert_eq(norm.orig_cp_len, 4098)
  @test.assert_eq(norm.truncated, true)
  @test.assert_eq(norm.norm_to_orig.length(), 4096)
  @test.assert_eq(norm.norm_to_orig[4095], 4095)
  @test.assert_eq(@norm.slice_orig_by_cp(raw, 4095, 4096), "🔥")
}

///|
test "json precheck depth, strings and surrogate escapes" {
  let depth64 = "[".repeat(64) + "]".repeat(64)
  match @norm.precheck_json_raw(depth64, 1_000_000, 64) {
    Ok(_) => ()
    Err(_) => assert_true(false, msg="64 levels must pass")
  }
  let depth65 = "[".repeat(65) + "]".repeat(65)
  assert_error_code(
    @norm.precheck_json_raw(depth65, 1_000_000, 64),
    "E_JSON_PARSE",
  )
  let in_string = "\"" + "[".repeat(100) + "\""
  match @norm.precheck_json_raw(in_string, 1_000_000, 64) {
    Ok(_) => ()
    Err(_) => assert_true(false, msg="brackets inside a string must not count")
  }
  let lone = "\"\\uD800\""
  assert_error_code(
    @norm.precheck_json_raw(lone, 1_000_000, 64),
    "E_JSON_PARSE",
  )
  let lowered = "\"\\uDC00\""
  assert_error_code(
    @norm.precheck_json_raw(lowered, 1_000_000, 64),
    "E_JSON_PARSE",
  )
  let paired = "\"\\uD83D\\uDE00\""
  match @norm.precheck_json_raw(paired, 1_000_000, 64) {
    Ok(_) => ()
    Err(_) => assert_true(false, msg="a valid surrogate pair must pass")
  }
}

///|
test "json precheck limits, control characters and duplicate keys" {
  let control = "\"line1\nline2\""
  assert_error_code(@norm.precheck_json_raw(control, 1024, 64), "E_JSON_PARSE")
  let long = "\"" + "a".repeat(32) + "\""
  assert_error_code(
    @norm.precheck_json_raw(long, 16, 64),
    "E_LIMIT_INPUT_BYTES",
  )
  let multibyte = "\"中文\""
  assert_error_code(
    @norm.precheck_json_raw(multibyte, 7, 64),
    "E_LIMIT_INPUT_BYTES",
  )
  match @norm.precheck_json_raw(multibyte, 8, 64) {
    Ok(_) => ()
    Err(_) => assert_true(false, msg="8 UTF-8 bytes must fit")
  }
  let escape_mix = "\"中\\uD83D\\uDE00\""
  assert_error_code(
    @norm.precheck_json_raw(escape_mix, 16, 64),
    "E_LIMIT_INPUT_BYTES",
  )
  match @norm.precheck_json_raw(escape_mix, 17, 64) {
    Ok(_) => ()
    Err(_) => assert_true(false, msg="17 UTF-8 bytes must fit")
  }
  let default_parsed = @json.parse("{\"a\":1,\"a\":2}")
  @test.assert_eq(default_parsed.stringify(), "{\"a\":2}")
  match @norm.parse_json_checked("{\"a\":1,\"a\":2}", 1024, 64) {
    Ok(_) => assert_true(false, msg="duplicate keys must fail")
    Err(error) => {
      @test.assert_eq(error.code.code(), "E_JSON_PARSE")
      assert_true(
        error.message.contains("Duplicate"),
        msg="expected the JSON parser's duplicate-key error",
      )
    }
  }
  let depth64 = "[".repeat(64) + "]".repeat(64)
  match @norm.parse_json_checked(depth64, 1_000_000, 64) {
    Ok(_) => ()
    Err(_) => assert_true(false, msg="64 levels must parse")
  }
}

///|
test "error codes and limits match the v1 contract" {
  let codes : Array[(@types.ErrorCode, String)] = [
    (@types.ErrorCode::LimitInputBytes, "E_LIMIT_INPUT_BYTES"),
    (@types.ErrorCode::JsonParse, "E_JSON_PARSE"),
    (@types.ErrorCode::SchemaVersion, "E_SCHEMA_VERSION"),
    (@types.ErrorCode::SchemaField, "E_SCHEMA_FIELD"),
    (@types.ErrorCode::DuplicateRuleId, "E_DUPLICATE_RULE_ID"),
    (@types.ErrorCode::DuplicateNodeId, "E_DUPLICATE_NODE_ID"),
    (@types.ErrorCode::DuplicateItemId, "E_DUPLICATE_ITEM_ID"),
    (@types.ErrorCode::DuplicateAttr, "E_DUPLICATE_ATTR"),
    (@types.ErrorCode::InvalidTree, "E_INVALID_TREE"),
    (@types.ErrorCode::InvalidNodeRef, "E_INVALID_NODE_REF"),
    (@types.ErrorCode::SelectorSyntax, "E_SELECTOR_SYNTAX"),
    (@types.ErrorCode::LimitNodes, "E_LIMIT_NODES"),
    (@types.ErrorCode::LimitDepth, "E_LIMIT_DEPTH"),
    (@types.ErrorCode::LimitItems, "E_LIMIT_ITEMS"),
    (@types.ErrorCode::LimitRules, "E_LIMIT_RULES"),
    (@types.ErrorCode::LimitPatterns, "E_LIMIT_PATTERNS"),
    (@types.ErrorCode::StepBudget, "E_STEP_BUDGET"),
    (@types.ErrorCode::ResultSize, "E_RESULT_SIZE"),
  ]
  for pair in codes {
    let (code, expected) = pair
    @test.assert_eq(code.code(), expected)
  }
  let limits = @types.Limits::new()
  @test.assert_eq(limits.max_input_bytes, 2_097_152)
  @test.assert_eq(limits.max_nodes, 20_000)
  @test.assert_eq(limits.max_depth, 128)
  @test.assert_eq(limits.max_items, 2_000)
  @test.assert_eq(limits.max_rules, 500)
  @test.assert_eq(limits.max_patterns_per_rule, 100)
  @test.assert_eq(limits.max_total_patterns, 2_000)
  @test.assert_eq(limits.max_steps, 2_000_000)
  @test.assert_eq(limits.max_text_codepoints, 4_096)
  @test.assert_eq(limits.max_output_bytes, 1_048_576)
}

///|
test "canonical error JSON escapes message fields" {
  let error = @types.ShieldError::at(
    @types.ErrorCode::SelectorSyntax,
    "bad \"x\"\n",
    "a.b",
    3,
    4,
  )
  @test.assert_eq(
    @types.error_to_json(error),
    "{\"code\":\"E_SELECTOR_SYNTAX\",\"message\":\"bad \\\"x\\\"\\n\",\"path\":\"a.b\",\"line\":3,\"col\":4}",
  )
  @test.assert_eq(
    @types.error_response_to_json(error),
    "{\"ok\":false,\"schema_version\":\"1.0\",\"error\":{\"code\":\"E_SELECTOR_SYNTAX\",\"message\":\"bad \\\"x\\\"\\n\",\"path\":\"a.b\",\"line\":3,\"col\":4}}",
  )
  @test.assert_eq(
    @types.error_to_json(
      @types.ShieldError::new(@types.ErrorCode::JsonParse, "boom", ""),
    ),
    "{\"code\":\"E_JSON_PARSE\",\"message\":\"boom\",\"path\":\"\"}",
  )
}
