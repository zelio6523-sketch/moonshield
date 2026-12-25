///|
const RULESET_HARD_CAP_BYTES : Int32 = 16 * 1024 * 1024

///|
fn parse_ruleset_document(raw : String) -> Result[Ruleset, @types.ShieldError] {
  if raw.length() > RULESET_HARD_CAP_BYTES ||
    utf8_byte_len(raw) > RULESET_HARD_CAP_BYTES {
    return Err(limit_input_bytes_error())
  }
  let json = match
    @norm.parse_json_checked(raw, 2_147_483_647, @norm.DEFAULT_MAX_JSON_DEPTH) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  parse_ruleset(json)
}

///|
fn evaluate_pipeline(
  ruleset : Ruleset,
  input : ParsedInput,
) -> Result[EvalResult, @types.ShieldError] {
  let state : EvalState = {
    limits: ruleset.limits,
    selector_steps: 0,
    scoring_steps: 0,
  }
  let tree_matches : Array[TreeMatch] = []
  let whitelist_matches : Array[TreeMatch] = []
  let hard_block_matches : Array[TreeMatch] = []
  for i in 0..<ruleset.whitelist.selectors.length() {
    let spec = ruleset.whitelist.selectors[i]
    let spent = state.selector_steps + state.scoring_steps
    if spent > ruleset.limits.max_steps {
      return Err(step_budget_error())
    }
    let remaining = ruleset.limits.max_steps - spent
    let result = match
      @selector.match_selector(
        input.tree,
        spec.compiled,
        spec.target_ancestor_type,
        remaining,
      ) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    state.selector_steps = state.selector_steps + result.steps_used
    let tree_match : TreeMatch = {
      rule_id: spec.rule_id,
      category: "whitelist",
      matched_node_ids: result.matched_node_ids,
      target_node_ids: result.target_node_ids,
    }
    tree_matches.push(tree_match)
    whitelist_matches.push(tree_match)
  }
  for i in 0..<ruleset.hard_block.selectors.length() {
    let spec = ruleset.hard_block.selectors[i]
    let spent = state.selector_steps + state.scoring_steps
    if spent > ruleset.limits.max_steps {
      return Err(step_budget_error())
    }
    let remaining = ruleset.limits.max_steps - spent
    let result = match
      @selector.match_selector(
        input.tree,
        spec.compiled,
        spec.target_ancestor_type,
        remaining,
      ) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    state.selector_steps = state.selector_steps + result.steps_used
    let tree_match : TreeMatch = {
      rule_id: spec.rule_id,
      category: "hard_block",
      matched_node_ids: result.matched_node_ids,
      target_node_ids: result.target_node_ids,
    }
    tree_matches.push(tree_match)
    hard_block_matches.push(tree_match)
  }
  let decisions : Array[ItemDecision] = []
  for i in 0..<input.items.length() {
    let decision = match
      evaluate_item(
        ruleset,
        input.items[i],
        input.tree,
        whitelist_matches,
        hard_block_matches,
        state,
      ) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    decisions.push(decision)
  }
  Ok({
    stats: {
      nodes_visited: input.tree.node_count(),
      selector_steps: state.selector_steps,
      scoring_steps: state.scoring_steps,
      truncated_fields: input.truncated_fields,
    },
    tree_matches,
    item_decisions: decisions,
  })
}

///|
/// Validates and normalizes a ruleset, returning a compact JSON summary or an error.
pub fn validate_ruleset(ruleset_json : String) -> String {
  let ruleset = match parse_ruleset_document(ruleset_json) {
    Ok(v) => v
    Err(error) => return @types.error_response_to_json(error)
  }
  let ruleset_bytes = utf8_byte_len(ruleset_json)
  if ruleset_bytes > ruleset.limits.max_input_bytes {
    return @types.error_response_to_json(limit_input_bytes_error())
  }
  let summary = render_validate_summary(ruleset)
  if utf8_byte_len(summary) > ruleset.limits.max_output_bytes {
    return @types.error_response_to_json(result_size_error())
  }
  summary
}

///|
/// Evaluates a ruleset against an input snapshot and returns canonical JSON.
pub fn evaluate(ruleset_json : String, input_json : String) -> String {
  let ruleset = match parse_ruleset_document(ruleset_json) {
    Ok(v) => v
    Err(error) => return @types.error_response_to_json(error)
  }
  let ruleset_bytes = utf8_byte_len(ruleset_json)
  let input_bytes = utf8_byte_len(input_json)
  if input_bytes > ruleset.limits.max_input_bytes ||
    ruleset_bytes > ruleset.limits.max_input_bytes - input_bytes {
    return @types.error_response_to_json(limit_input_bytes_error())
  }
  let input_json_value = match
    @norm.parse_json_checked(
      input_json,
      ruleset.limits.max_input_bytes,
      @norm.DEFAULT_MAX_JSON_DEPTH,
    ) {
    Ok(v) => v
    Err(error) => return @types.error_response_to_json(error)
  }
  let input = match parse_input(input_json_value, ruleset) {
    Ok(v) => v
    Err(error) => return @types.error_response_to_json(error)
  }
  let result = match evaluate_pipeline(ruleset, input) {
    Ok(v) => v
    Err(error) => return @types.error_response_to_json(error)
  }
  let output = render_evaluate_result(result)
  if utf8_byte_len(output) > ruleset.limits.max_output_bytes {
    return @types.error_response_to_json(result_size_error())
  }
  output
}
