///|
priv struct KeywordHit {
  field : String
  evidence : String
  l : Int32
  r : Int32
}

///|
fn expand_item_fields(
  item : ItemData,
  specs : Array[String],
) -> Array[(String, FieldText)] {
  let out : Array[(String, FieldText)] = []
  for spec in specs {
    if spec == "title" {
      out.push(("title", item.title))
    } else if spec == "caption" {
      out.push(("caption", item.caption))
    } else if spec == "author" {
      out.push(("author", item.author))
    } else if spec == "node_text" {
      out.push(("node_text", item.node_text))
    } else if spec == "tags" {
      for i in 0..<item.tags.length() {
        out.push(("tags[\{i}]", item.tags[i]))
      }
    }
  }
  out
}

///|
fn charge_scoring_step(state : EvalState) -> Result[Unit, @types.ShieldError] {
  state.scoring_steps = state.scoring_steps + 1
  if state.selector_steps > state.limits.max_steps {
    return Err(step_budget_error())
  }
  if state.scoring_steps > state.limits.max_steps - state.selector_steps {
    return Err(step_budget_error())
  }
  Ok(())
}

///|
fn match_keyword_in_fields(
  fields : Array[(String, FieldText)],
  pattern : String,
  state : EvalState,
) -> Result[KeywordHit?, @types.ShieldError] {
  let mut hit : KeywordHit? = None
  for i in 0..<fields.length() {
    match charge_scoring_step(state) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
    if hit is None {
      let (field_name, field_text) = fields[i]
      match @norm.find_first_hit(field_text.norm, pattern) {
        Some((l, r)) => {
          let evidence = @norm.slice_orig_by_cp(field_text.raw, l, r)
          hit = Some({ field: field_name, evidence, l, r, })
        }
        None => ()
      }
    }
  }
  Ok(hit)
}

///|
fn collect_selector_reasons(
  matches : Array[TreeMatch],
  indexed : @selector.IndexedTree,
  item : ItemData,
) -> (Array[Reason], Bool) {
  let reasons : Array[Reason] = []
  let mut matched = false
  for i in 0..<matches.length() {
    let tree_match = matches[i]
    let mut node_id : Int32? = None
    for j in 0..<tree_match.matched_node_ids.length() {
      let candidate = tree_match.matched_node_ids[j]
      if @selector.is_in_subtree(indexed, item.node_id, candidate) {
        node_id = Some(candidate)
        break
      }
    }
    match node_id {
      Some(id) => {
        matched = true
        reasons.push({
          rule_id: tree_match.rule_id,
          category: tree_match.category,
          delta: 0,
          capped: false,
          field: None,
          evidence: selector_evidence(indexed, id),
          orig_span: None,
        })
      }
      None => ()
    }
  }
  (reasons, matched)
}

///|
fn selector_evidence(
  indexed : @selector.IndexedTree,
  node_id : Int32,
) -> String {
  match indexed.get_node(node_id) {
    Some(node) => {
      let out = StringBuilder()
      out.write_string("node#")
      out.write_string(node_id.to_string())
      out.write_char(' ')
      out.write_string(node.node_type)
      if !node.attrs.is_empty() {
        out.write_char('[')
        for i in 0..<node.attrs.length() {
          if i > 0 {
            out.write_string(", ")
          }
          let pair = node.attrs[i]
          out.write_string(pair.0)
          out.write_string("=\"")
          out.write_string(pair.1)
          out.write_char('"')
        }
        out.write_char(']')
      }
      out.to_string()
    }
    None => {
      let out = StringBuilder()
      out.write_string("node#")
      out.write_string(node_id.to_string())
      out.to_string()
    }
  }
}

///|
fn collect_author_reasons(
  rules : Array[AuthorSpec],
  item : ItemData,
  category : String,
  state : EvalState,
) -> Result[(Array[Reason], Bool), @types.ShieldError] {
  let reasons : Array[Reason] = []
  let mut matched = false
  for i in 0..<rules.length() {
    match charge_scoring_step(state) {
      Ok(_) => ()
      Err(error) => return Err(error)
    }
    let rule = rules[i]
    if item.author.norm.text == rule.value {
      matched = true
      let span_end = if item.author.norm.truncated {
        let max_cp = state.limits.max_text_codepoints
        if item.author.norm.orig_cp_len < max_cp {
          item.author.norm.orig_cp_len
        } else {
          max_cp
        }
      } else {
        item.author.norm.orig_cp_len
      }
      reasons.push({
        rule_id: rule.rule_id,
        category,
        delta: 0,
        capped: false,
        field: Some("author"),
        evidence: item.author.raw,
        orig_span: Some((0, span_end)),
      })
    }
  }
  Ok((reasons, matched))
}

///|
fn collect_keyword_reasons(
  rules : Array[KeywordSpec],
  item : ItemData,
  category : String,
  state : EvalState,
) -> Result[(Array[Reason], Bool), @types.ShieldError] {
  let reasons : Array[Reason] = []
  let mut matched = false
  for i in 0..<rules.length() {
    let rule = rules[i]
    let fields = expand_item_fields(item, rule.fields)
    let hit = match match_keyword_in_fields(fields, rule.value, state) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    match hit {
      Some(hit) => {
        matched = true
        reasons.push({
          rule_id: rule.rule_id,
          category,
          delta: 0,
          capped: false,
          field: Some(hit.field),
          evidence: hit.evidence,
          orig_span: Some((hit.l, hit.r)),
        })
      }
      None => ()
    }
  }
  Ok((reasons, matched))
}

///|
fn ngram_ratio_permille(text : String, n : Int32) -> Int32 {
  let chars = text.to_array()
  let length = chars.length()
  let total = length - n + 1
  if total <= 0 {
    return 0
  }
  let seen : Map[String, Bool] = Map([])
  let mut unique = 0
  for i in 0..<total {
    let window = StringBuilder(capacity=n)
    for j in i..<(i + n) {
      window.write_char(chars[j])
    }
    let key = window.to_string()
    if !seen.contains(key) {
      seen[key] = true
      unique = unique + 1
    }
  }
  (total - unique) * 1000 / total
}

///|
fn score_delta(weight : Int32, cap : Int32, rule_acc : Int32) -> (Int32, Bool) {
  let remaining = cap - rule_acc
  let delta = if weight < remaining { weight } else { remaining }
  (delta, delta == 0)
}

///|
fn evaluate_item(
  ruleset : Ruleset,
  item : ItemData,
  indexed : @selector.IndexedTree,
  whitelist_matches : Array[TreeMatch],
  hard_block_matches : Array[TreeMatch],
  state : EvalState,
) -> Result[ItemDecision, @types.ShieldError] {
  let reasons : Array[Reason] = []
  let mut whitelist_matched = false
  let mut hard_block_matched = false
  // whitelist: selectors -> authors -> keywords
  let (wl_selector_reasons, wl_selector_matched) = collect_selector_reasons(
    whitelist_matches, indexed, item,
  )
  for reason in wl_selector_reasons {
    reasons.push(reason)
  }
  if wl_selector_matched {
    whitelist_matched = true
  }
  let (wl_author_reasons, wl_author_matched) = match
    collect_author_reasons(ruleset.whitelist.authors, item, "whitelist", state) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  for reason in wl_author_reasons {
    reasons.push(reason)
  }
  if wl_author_matched {
    whitelist_matched = true
  }
  let (wl_keyword_reasons, wl_keyword_matched) = match
    collect_keyword_reasons(
      ruleset.whitelist.keywords,
      item,
      "whitelist",
      state,
    ) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  for reason in wl_keyword_reasons {
    reasons.push(reason)
  }
  if wl_keyword_matched {
    whitelist_matched = true
  }
  // hard block: selectors -> authors -> keywords
  let (hb_selector_reasons, hb_selector_matched) = collect_selector_reasons(
    hard_block_matches, indexed, item,
  )
  for reason in hb_selector_reasons {
    reasons.push(reason)
  }
  if hb_selector_matched {
    hard_block_matched = true
  }
  let (hb_author_reasons, hb_author_matched) = match
    collect_author_reasons(
      ruleset.hard_block.authors,
      item,
      "hard_block",
      state,
    ) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  for reason in hb_author_reasons {
    reasons.push(reason)
  }
  if hb_author_matched {
    hard_block_matched = true
  }
  let (hb_keyword_reasons, hb_keyword_matched) = match
    collect_keyword_reasons(
      ruleset.hard_block.keywords,
      item,
      "hard_block",
      state,
    ) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  for reason in hb_keyword_reasons {
    reasons.push(reason)
  }
  if hb_keyword_matched {
    hard_block_matched = true
  }
  // scoring rules
  for i in 0..<ruleset.scoring_rules.length() {
    let rule = ruleset.scoring_rules[i]
    let mut rule_acc = 0
    match rule.kind {
      ScoringKind::KeywordGroup(patterns) => {
        let fields = expand_item_fields(item, rule.fields)
        for p in 0..<patterns.length() {
          let hit = match match_keyword_in_fields(fields, patterns[p], state) {
            Ok(v) => v
            Err(error) => return Err(error)
          }
          match hit {
            Some(hit) => {
              let (delta, capped) = score_delta(rule.weight, rule.cap, rule_acc)
              rule_acc = rule_acc + delta
              reasons.push({
                rule_id: rule.rule_id,
                category: "score",
                delta,
                capped,
                field: Some(hit.field),
                evidence: hit.evidence,
                orig_span: Some((hit.l, hit.r)),
              })
            }
            None => ()
          }
        }
      }
      ScoringKind::NgramRepeat(n, min_codepoints, threshold) => {
        let fields = expand_item_fields(item, rule.fields)
        let mut triggered = false
        let mut trigger_field = ""
        let mut trigger_ratio = 0
        for f in 0..<fields.length() {
          match charge_scoring_step(state) {
            Ok(_) => ()
            Err(error) => return Err(error)
          }
          if !triggered {
            let (field_name, field_text) = fields[f]
            let text = field_text.norm.text
            let length = text.to_array().length()
            if length >= min_codepoints && length >= n {
              let ratio = ngram_ratio_permille(text, n)
              if ratio >= threshold {
                triggered = true
                trigger_field = field_name
                trigger_ratio = ratio
              }
            }
          }
        }
        if triggered {
          let (delta, capped) = score_delta(rule.weight, rule.cap, rule_acc)
          rule_acc = rule_acc + delta
          reasons.push({
            rule_id: rule.rule_id,
            category: "score",
            delta,
            capped,
            field: Some(trigger_field),
            evidence: "ngram_repeat n=\{n} ratio_permille=\{trigger_ratio}",
            orig_span: None,
          })
        }
      }
    }
  }
  let mut risk_score = 0
  for i in 0..<reasons.length() {
    if reasons[i].category == "score" {
      risk_score = risk_score + reasons[i].delta
    }
  }
  if risk_score > 100 {
    risk_score = 100
  }
  let action = if whitelist_matched {
    "allow"
  } else if hard_block_matched {
    "block"
  } else if ruleset.active {
    if risk_score >= ruleset.fold_threshold {
      "fold"
    } else {
      "allow"
    }
  } else if risk_score > 0 {
    "observe"
  } else {
    "allow"
  }
  Ok({
    item_id: item.item_id,
    node_id: item.node_id,
    action,
    whitelist_matched,
    hard_block_matched,
    risk_score,
    truncated: item.truncated,
    reasons,
  })
}
