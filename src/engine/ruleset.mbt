///|
fn check_schema_version(
  obj : Map[String, @json.Json],
  path : String,
) -> Result[Unit, @types.ShieldError] {
  let field_path = join_path(path, "schema_version")
  match obj.get("schema_version") {
    Some(@json.Json::String(version)) =>
      if version == "1.0" {
        Ok(())
      } else {
        Err(schema_version_error(field_path))
      }
    Some(_) =>
      Err(schema_field_error(field_path, "schema_version must be a string"))
    None =>
      Err(
        schema_field_error(
          field_path, "Missing required field 'schema_version'",
        ),
      )
  }
}

///|
fn parse_mode(
  obj : Map[String, @json.Json],
) -> Result[Bool, @types.ShieldError] {
  match obj.get("mode") {
    None => Ok(false)
    Some(@json.Json::String(value)) =>
      if value == "active" {
        Ok(true)
      } else if value == "observe" {
        Ok(false)
      } else {
        Err(schema_field_error("mode", "mode must be 'observe' or 'active'"))
      }
    Some(_) =>
      Err(schema_field_error("mode", "mode must be 'observe' or 'active'"))
  }
}

///|
fn parse_fold_threshold(
  obj : Map[String, @json.Json],
) -> Result[Int32, @types.ShieldError] {
  match obj.get("fold_threshold") {
    None => Ok(60)
    Some(value) => {
      let threshold = match as_json_int32(value, "fold_threshold") {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      if threshold < 1 || threshold > 100 {
        Err(
          schema_field_error(
            "fold_threshold", "fold_threshold must be in [1, 100]",
          ),
        )
      } else {
        Ok(threshold)
      }
    }
  }
}

///|
fn parse_limit_value(
  obj : Map[String, @json.Json],
  key : String,
  default_value : Int32,
) -> Result[Int32, @types.ShieldError] {
  match obj.get(key) {
    None => Ok(default_value)
    Some(value) => {
      let parsed = match as_json_int32(value, "limits.\{key}") {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      if parsed < 0 {
        Err(schema_field_error("limits.\{key}", "Limits must be non-negative"))
      } else {
        Ok(parsed)
      }
    }
  }
}

///|
fn parse_limits(
  obj : Map[String, @json.Json],
) -> Result[@types.Limits, @types.ShieldError] {
  match obj.get("limits") {
    None => Ok(@types.Limits::new())
    Some(value) => {
      let limits_obj = match as_json_object(value, "limits") {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let defaults = @types.Limits::new()
      let max_input_bytes = match
        parse_limit_value(
          limits_obj,
          "max_input_bytes",
          defaults.max_input_bytes,
        ) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_nodes = match
        parse_limit_value(limits_obj, "max_nodes", defaults.max_nodes) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_depth = match
        parse_limit_value(limits_obj, "max_depth", defaults.max_depth) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_items = match
        parse_limit_value(limits_obj, "max_items", defaults.max_items) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_rules = match
        parse_limit_value(limits_obj, "max_rules", defaults.max_rules) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_patterns_per_rule = match
        parse_limit_value(
          limits_obj,
          "max_patterns_per_rule",
          defaults.max_patterns_per_rule,
        ) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_total_patterns = match
        parse_limit_value(
          limits_obj,
          "max_total_patterns",
          defaults.max_total_patterns,
        ) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_steps = match
        parse_limit_value(limits_obj, "max_steps", defaults.max_steps) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_text_codepoints = match
        parse_limit_value(
          limits_obj,
          "max_text_codepoints",
          defaults.max_text_codepoints,
        ) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let max_output_bytes = match
        parse_limit_value(
          limits_obj,
          "max_output_bytes",
          defaults.max_output_bytes,
        ) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      Ok({
        max_input_bytes,
        max_nodes,
        max_depth,
        max_items,
        max_rules,
        max_patterns_per_rule,
        max_total_patterns,
        max_steps,
        max_text_codepoints,
        max_output_bytes,
      })
    }
  }
}

///|
fn parse_normalize_options(
  obj : Map[String, @json.Json],
) -> Result[String, @types.ShieldError] {
  match obj.get("normalize_options") {
    None => Ok("")
    Some(value) => {
      let options = match as_json_object(value, "normalize_options") {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      match options.get("strip_custom_chars") {
        None => Ok("")
        Some(@json.Json::String(text)) => Ok(text)
        Some(_) =>
          Err(
            schema_field_error(
              "normalize_options.strip_custom_chars", "strip_custom_chars must be a string",
            ),
          )
      }
    }
  }
}

///|
fn parse_rule_id(
  obj : Map[String, @json.Json],
  path : String,
) -> Result[String, @types.ShieldError] {
  let rule_id = match required_string_field(obj, "rule_id", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if rule_id.is_empty() {
    Err(
      schema_field_error(
        join_path(path, "rule_id"),
        "rule_id must not be empty",
      ),
    )
  } else {
    Ok(rule_id)
  }
}

///|
fn parse_selector_rule(
  value : @json.Json,
  path : String,
) -> Result[SelectorSpec, @types.ShieldError] {
  let rule_obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let rule_id = match parse_rule_id(rule_obj, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let selector_text = match required_string_field(rule_obj, "selector", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let target_ancestor_type = match
    optional_string_field(rule_obj, "target_ancestor_type", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let selector_path = join_path(path, "selector")
  let compiled = match @selector.parse_selector(selector_text, selector_path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  Ok({ rule_id, compiled, target_ancestor_type, })
}

///|
fn parse_named_text_value(
  obj : Map[String, @json.Json],
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[String, @types.ShieldError] {
  let raw = match required_string_field(obj, "value", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let normalized = @norm.normalize_text(
    raw,
    limits.max_text_codepoints,
    strip_custom_chars,
  )
  if normalized.text.is_empty() {
    Err(
      schema_field_error(
        join_path(path, "value"),
        "value must not be empty after normalization",
      ),
    )
  } else {
    Ok(normalized.text)
  }
}

///|
fn parse_author_rule(
  value : @json.Json,
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[AuthorSpec, @types.ShieldError] {
  let rule_obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let rule_id = match parse_rule_id(rule_obj, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let normalized = match
    parse_named_text_value(rule_obj, path, limits, strip_custom_chars) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  Ok({ rule_id, value: normalized, })
}

///|
fn parse_keyword_rule(
  value : @json.Json,
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[KeywordSpec, @types.ShieldError] {
  let rule_obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let rule_id = match parse_rule_id(rule_obj, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let normalized = match
    parse_named_text_value(rule_obj, path, limits, strip_custom_chars) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let fields = match parse_field_list(rule_obj, path, ["title", "caption"]) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  Ok({ rule_id, value: normalized, fields, })
}

///|
fn parse_rule_group(
  value : @json.Json,
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[RuleGroup, @types.ShieldError] {
  let group_obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let selectors : Array[SelectorSpec] = []
  match group_obj.get("selectors") {
    None =>
      return Err(
        schema_field_error(
          join_path(path, "selectors"),
          "Missing required field 'selectors'",
        ),
      )
    Some(@json.Json::Array(values)) =>
      for i in 0..<values.length() {
        let rule_path = index_path(join_path(path, "selectors"), i)
        let rule = match parse_selector_rule(values[i], rule_path) {
          Ok(v) => v
          Err(error) => return Err(error)
        }
        selectors.push(rule)
      }
    Some(_) =>
      return Err(
        schema_field_error(
          join_path(path, "selectors"),
          "selectors must be an array",
        ),
      )
  }
  let authors : Array[AuthorSpec] = []
  match group_obj.get("authors") {
    None =>
      return Err(
        schema_field_error(
          join_path(path, "authors"),
          "Missing required field 'authors'",
        ),
      )
    Some(@json.Json::Array(values)) =>
      for i in 0..<values.length() {
        let rule_path = index_path(join_path(path, "authors"), i)
        let rule = match
          parse_author_rule(values[i], rule_path, limits, strip_custom_chars) {
          Ok(v) => v
          Err(error) => return Err(error)
        }
        authors.push(rule)
      }
    Some(_) =>
      return Err(
        schema_field_error(
          join_path(path, "authors"),
          "authors must be an array",
        ),
      )
  }
  let keywords : Array[KeywordSpec] = []
  match group_obj.get("keywords") {
    None =>
      return Err(
        schema_field_error(
          join_path(path, "keywords"),
          "Missing required field 'keywords'",
        ),
      )
    Some(@json.Json::Array(values)) =>
      for i in 0..<values.length() {
        let rule_path = index_path(join_path(path, "keywords"), i)
        let rule = match
          parse_keyword_rule(values[i], rule_path, limits, strip_custom_chars) {
          Ok(v) => v
          Err(error) => return Err(error)
        }
        keywords.push(rule)
      }
    Some(_) =>
      return Err(
        schema_field_error(
          join_path(path, "keywords"),
          "keywords must be an array",
        ),
      )
  }
  Ok({ selectors, authors, keywords, })
}

///|
fn required_group(
  obj : Map[String, @json.Json],
  key : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[RuleGroup, @types.ShieldError] {
  match obj.get(key) {
    None => Err(schema_field_error(key, "Missing required field '\{key}'"))
    Some(value) => parse_rule_group(value, key, limits, strip_custom_chars)
  }
}

///|
fn parse_pattern_list(
  rule_obj : Map[String, @json.Json],
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[Array[String], @types.ShieldError] {
  let patterns_path = join_path(path, "patterns")
  let raw_patterns = match rule_obj.get("patterns") {
    None =>
      return Err(
        schema_field_error(patterns_path, "Missing required field 'patterns'"),
      )
    Some(@json.Json::Array(values)) => values
    Some(_) =>
      return Err(schema_field_error(patterns_path, "patterns must be an array"))
  }
  if raw_patterns.length() > limits.max_patterns_per_rule {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::LimitPatterns,
        "Rule patterns exceed max_patterns_per_rule",
        patterns_path,
      ),
    )
  }
  let patterns : Array[String] = []
  for i in 0..<raw_patterns.length() {
    let pattern_path = index_path(patterns_path, i)
    let raw = match as_json_string(raw_patterns[i], pattern_path) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    let normalized = @norm.normalize_text(
      raw,
      limits.max_text_codepoints,
      strip_custom_chars,
    )
    if normalized.text.is_empty() {
      return Err(
        schema_field_error(
          pattern_path, "pattern must not be empty after normalization",
        ),
      )
    }
    patterns.push(normalized.text)
  }
  Ok(patterns)
}

///|
fn parse_scoring_rule(
  value : @json.Json,
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[ScoringSpec, @types.ShieldError] {
  let rule_obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let rule_id = match parse_rule_id(rule_obj, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let weight = match required_int_field(rule_obj, "weight", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if weight < 1 || weight > 100 {
    return Err(
      schema_field_error(
        join_path(path, "weight"),
        "weight must be in [1, 100]",
      ),
    )
  }
  let cap = match required_int_field(rule_obj, "cap", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if cap < 0 || cap > 100 {
    return Err(
      schema_field_error(join_path(path, "cap"), "cap must be in [0, 100]"),
    )
  }
  let kind = match required_string_field(rule_obj, "kind", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  match kind {
    "keyword_group" => {
      let patterns = match
        parse_pattern_list(rule_obj, path, limits, strip_custom_chars) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      let fields = match
        parse_field_list(rule_obj, path, ["title", "caption"]) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      Ok({
        rule_id,
        weight,
        cap,
        fields,
        kind: ScoringKind::KeywordGroup(patterns),
      })
    }
    "ngram_repeat" => {
      let n = match required_int_field(rule_obj, "n", path) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      if n < 2 || n > 8 {
        return Err(
          schema_field_error(join_path(path, "n"), "n must be in [2, 8]"),
        )
      }
      let min_codepoints = match
        required_int_field(rule_obj, "min_codepoints", path) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      if min_codepoints < 2 || min_codepoints > 4096 {
        return Err(
          schema_field_error(
            join_path(path, "min_codepoints"),
            "min_codepoints must be in [2, 4096]",
          ),
        )
      }
      let threshold = match
        required_int_field(rule_obj, "ratio_permille_threshold", path) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      if threshold < 1 || threshold > 1000 {
        return Err(
          schema_field_error(
            join_path(path, "ratio_permille_threshold"),
            "ratio_permille_threshold must be in [1, 1000]",
          ),
        )
      }
      let fields = match parse_field_list(rule_obj, path, ["title"]) {
        Ok(v) => v
        Err(error) => return Err(error)
      }
      Ok({
        rule_id,
        weight,
        cap,
        fields,
        kind: ScoringKind::NgramRepeat(n, min_codepoints, threshold),
      })
    }
    _ =>
      Err(
        schema_field_error(
          join_path(path, "kind"),
          "kind must be 'keyword_group' or 'ngram_repeat'",
        ),
      )
  }
}

///|
fn parse_scoring_rules(
  obj : Map[String, @json.Json],
  limits : @types.Limits,
  strip_custom_chars : String,
) -> Result[Array[ScoringSpec], @types.ShieldError] {
  let rules : Array[ScoringSpec] = []
  match obj.get("scoring_rules") {
    None =>
      return Err(
        schema_field_error(
          "scoring_rules", "Missing required field 'scoring_rules'",
        ),
      )
    Some(@json.Json::Array(values)) =>
      for i in 0..<values.length() {
        let rule_path = index_path("scoring_rules", i)
        let rule = match
          parse_scoring_rule(values[i], rule_path, limits, strip_custom_chars) {
          Ok(v) => v
          Err(error) => return Err(error)
        }
        rules.push(rule)
      }
    Some(_) =>
      return Err(
        schema_field_error("scoring_rules", "scoring_rules must be an array"),
      )
  }
  Ok(rules)
}

///|
fn register_rule_id(
  seen : Map[String, Bool],
  rule_id : String,
  path : String,
) -> Result[Unit, @types.ShieldError] {
  if seen.contains(rule_id) {
    Err(
      @types.ShieldError::new(
        @types.ErrorCode::DuplicateRuleId,
        "Duplicate rule_id '\{rule_id}'",
        path,
      ),
    )
  } else {
    seen[rule_id] = true
    Ok(())
  }
}

///|
fn check_unique_rule_ids(ruleset : Ruleset) -> Result[Unit, @types.ShieldError] {
  let seen : Map[String, Bool] = Map([])
  for i in 0..<ruleset.whitelist.selectors.length() {
    match
      register_rule_id(
        seen,
        ruleset.whitelist.selectors[i].rule_id,
        index_path("whitelist.selectors", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  for i in 0..<ruleset.whitelist.authors.length() {
    match
      register_rule_id(
        seen,
        ruleset.whitelist.authors[i].rule_id,
        index_path("whitelist.authors", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  for i in 0..<ruleset.whitelist.keywords.length() {
    match
      register_rule_id(
        seen,
        ruleset.whitelist.keywords[i].rule_id,
        index_path("whitelist.keywords", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  for i in 0..<ruleset.hard_block.selectors.length() {
    match
      register_rule_id(
        seen,
        ruleset.hard_block.selectors[i].rule_id,
        index_path("hard_block.selectors", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  for i in 0..<ruleset.hard_block.authors.length() {
    match
      register_rule_id(
        seen,
        ruleset.hard_block.authors[i].rule_id,
        index_path("hard_block.authors", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  for i in 0..<ruleset.hard_block.keywords.length() {
    match
      register_rule_id(
        seen,
        ruleset.hard_block.keywords[i].rule_id,
        index_path("hard_block.keywords", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  for i in 0..<ruleset.scoring_rules.length() {
    match
      register_rule_id(
        seen,
        ruleset.scoring_rules[i].rule_id,
        index_path("scoring_rules", i) + ".rule_id",
      ) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
  }
  Ok(())
}

///|
fn parse_ruleset(value : @json.Json) -> Result[Ruleset, @types.ShieldError] {
  let obj = match as_json_object(value, "") {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  match check_schema_version(obj, "") {
    Ok(_) => ()
    Err(error) => return Err(error)
  }
  let active = match parse_mode(obj) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let fold_threshold = match parse_fold_threshold(obj) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let limits = match parse_limits(obj) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let strip_custom_chars = match parse_normalize_options(obj) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let whitelist = match
    required_group(obj, "whitelist", limits, strip_custom_chars) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let hard_block = match
    required_group(obj, "hard_block", limits, strip_custom_chars) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let scoring_rules = match
    parse_scoring_rules(obj, limits, strip_custom_chars) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let rule_count = whitelist.selectors.length() +
    whitelist.authors.length() +
    whitelist.keywords.length() +
    hard_block.selectors.length() +
    hard_block.authors.length() +
    hard_block.keywords.length() +
    scoring_rules.length()
  let mut pattern_count = whitelist.keywords.length() +
    hard_block.keywords.length()
  for rule in scoring_rules {
    match rule.kind {
      ScoringKind::KeywordGroup(patterns) =>
        pattern_count = pattern_count + patterns.length()
      ScoringKind::NgramRepeat(_, _, _) => ()
    }
  }
  let ruleset : Ruleset = {
    active,
    fold_threshold,
    limits,
    strip_custom_chars,
    whitelist,
    hard_block,
    scoring_rules,
    rule_count,
    pattern_count,
  }
  match check_unique_rule_ids(ruleset) {
    Ok(_) => ()
    Err(error) => return Err(error)
  }
  if rule_count > limits.max_rules {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::LimitRules,
        "Rule count (\{rule_count}) exceeds max_rules (\{limits.max_rules})",
        "",
      ),
    )
  }
  if pattern_count > limits.max_total_patterns {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::LimitPatterns,
        "Pattern count (\{pattern_count}) exceeds max_total_patterns (\{limits.max_total_patterns})",
        "",
      ),
    )
  }
  Ok(ruleset)
}
