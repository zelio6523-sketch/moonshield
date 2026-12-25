///|
fn write_json_string(out : StringBuilder, text : String) -> Unit {
  out.write_char('"')
  for c in text {
    let cp = c.to_int()
    if c == '"' {
      out.write_string("\\\"")
    } else if c == '\\' {
      out.write_string("\\\\")
    } else if c == '\u{08}' {
      out.write_string("\\b")
    } else if c == '\u{0C}' {
      out.write_string("\\f")
    } else if c == '\n' {
      out.write_string("\\n")
    } else if c == '\r' {
      out.write_string("\\r")
    } else if c == '\t' {
      out.write_string("\\t")
    } else if cp < 0x20 {
      out.write_string("\\u00")
      out.write_char(hex_digit_for_json((cp >> 4) & 0xF))
      out.write_char(hex_digit_for_json(cp & 0xF))
    } else {
      out.write_char(c)
    }
  }
  out.write_char('"')
}

///|
fn hex_digit_for_json(n : Int32) -> Char {
  let cp = if n < 10 { 0x30 + n } else { 0x61 + n - 10 }
  match cp.to_char() {
    Some(c) => c
    None => '?'
  }
}

///|
fn write_bool(out : StringBuilder, value : Bool) -> Unit {
  if value {
    out.write_string("true")
  } else {
    out.write_string("false")
  }
}

///|
fn write_int_array(out : StringBuilder, values : Array[Int32]) -> Unit {
  out.write_char('[')
  for i in 0..<values.length() {
    if i > 0 {
      out.write_char(',')
    }
    out.write_string(values[i].to_string())
  }
  out.write_char(']')
}

///|
fn write_optional_field(out : StringBuilder, field : String?) -> Unit {
  match field {
    Some(value) => write_json_string(out, value)
    None => out.write_string("null")
  }
}

///|
fn write_optional_span(out : StringBuilder, span : (Int32, Int32)?) -> Unit {
  match span {
    Some((l, r)) => {
      out.write_char('[')
      out.write_string(l.to_string())
      out.write_char(',')
      out.write_string(r.to_string())
      out.write_char(']')
    }
    None => out.write_string("null")
  }
}

///|
fn write_reason(out : StringBuilder, reason : Reason) -> Unit {
  out.write_string("{\"rule_id\":")
  write_json_string(out, reason.rule_id)
  out.write_string(",\"category\":")
  write_json_string(out, reason.category)
  out.write_string(",\"delta\":")
  out.write_string(reason.delta.to_string())
  out.write_string(",\"capped\":")
  write_bool(out, reason.capped)
  out.write_string(",\"field\":")
  write_optional_field(out, reason.field)
  out.write_string(",\"evidence\":")
  write_json_string(out, reason.evidence)
  out.write_string(",\"orig_span\":")
  write_optional_span(out, reason.orig_span)
  out.write_char('}')
}

///|
fn write_tree_match(out : StringBuilder, item : TreeMatch) -> Unit {
  out.write_string("{\"rule_id\":")
  write_json_string(out, item.rule_id)
  out.write_string(",\"category\":")
  write_json_string(out, item.category)
  out.write_string(",\"matched_node_ids\":")
  write_int_array(out, item.matched_node_ids)
  out.write_string(",\"target_node_ids\":")
  write_int_array(out, item.target_node_ids)
  out.write_char('}')
}

///|
fn write_item_decision(out : StringBuilder, decision : ItemDecision) -> Unit {
  out.write_string("{\"item_id\":")
  write_json_string(out, decision.item_id)
  out.write_string(",\"node_id\":")
  out.write_string(decision.node_id.to_string())
  out.write_string(",\"action\":")
  write_json_string(out, decision.action)
  out.write_string(",\"whitelist_matched\":")
  write_bool(out, decision.whitelist_matched)
  out.write_string(",\"hard_block_matched\":")
  write_bool(out, decision.hard_block_matched)
  out.write_string(",\"risk_score\":")
  out.write_string(decision.risk_score.to_string())
  out.write_string(",\"truncated\":")
  write_bool(out, decision.truncated)
  out.write_string(",\"reasons\":[")
  for i in 0..<decision.reasons.length() {
    if i > 0 {
      out.write_char(',')
    }
    write_reason(out, decision.reasons[i])
  }
  out.write_string("]}")
}

///|
fn write_eval_stats(out : StringBuilder, stats : EvalStats) -> Unit {
  out.write_string("{\"nodes_visited\":")
  out.write_string(stats.nodes_visited.to_string())
  out.write_string(",\"selector_steps\":")
  out.write_string(stats.selector_steps.to_string())
  out.write_string(",\"scoring_steps\":")
  out.write_string(stats.scoring_steps.to_string())
  out.write_string(",\"truncated_fields\":")
  out.write_string(stats.truncated_fields.to_string())
  out.write_char('}')
}

///|
fn render_evaluate_result(result : EvalResult) -> String {
  let out = StringBuilder()
  out.write_string("{\"ok\":true,\"schema_version\":\"1.0\",\"stats\":")
  write_eval_stats(out, result.stats)
  out.write_string(",\"tree_matches\":[")
  for i in 0..<result.tree_matches.length() {
    if i > 0 {
      out.write_char(',')
    }
    write_tree_match(out, result.tree_matches[i])
  }
  out.write_string("],\"item_decisions\":[")
  for i in 0..<result.item_decisions.length() {
    if i > 0 {
      out.write_char(',')
    }
    write_item_decision(out, result.item_decisions[i])
  }
  out.write_string("]}")
  out.to_string()
}

///|
fn write_limits_summary(out : StringBuilder, limits : @types.Limits) -> Unit {
  out.write_string("{\"max_input_bytes\":")
  out.write_string(limits.max_input_bytes.to_string())
  out.write_string(",\"max_nodes\":")
  out.write_string(limits.max_nodes.to_string())
  out.write_string(",\"max_depth\":")
  out.write_string(limits.max_depth.to_string())
  out.write_string(",\"max_items\":")
  out.write_string(limits.max_items.to_string())
  out.write_string(",\"max_rules\":")
  out.write_string(limits.max_rules.to_string())
  out.write_string(",\"max_patterns_per_rule\":")
  out.write_string(limits.max_patterns_per_rule.to_string())
  out.write_string(",\"max_total_patterns\":")
  out.write_string(limits.max_total_patterns.to_string())
  out.write_string(",\"max_steps\":")
  out.write_string(limits.max_steps.to_string())
  out.write_string(",\"max_text_codepoints\":")
  out.write_string(limits.max_text_codepoints.to_string())
  out.write_string(",\"max_output_bytes\":")
  out.write_string(limits.max_output_bytes.to_string())
  out.write_char('}')
}

///|
fn render_validate_summary(ruleset : Ruleset) -> String {
  let out = StringBuilder()
  out.write_string("{\"ok\":true,\"schema_version\":\"1.0\",\"mode\":")
  if ruleset.active {
    out.write_string("\"active\"")
  } else {
    out.write_string("\"observe\"")
  }
  out.write_string(",\"fold_threshold\":")
  out.write_string(ruleset.fold_threshold.to_string())
  out.write_string(",\"limits\":")
  write_limits_summary(out, ruleset.limits)
  out.write_string(",\"rule_count\":")
  out.write_string(ruleset.rule_count.to_string())
  out.write_string(",\"pattern_count\":")
  out.write_string(ruleset.pattern_count.to_string())
  out.write_char('}')
  out.to_string()
}
