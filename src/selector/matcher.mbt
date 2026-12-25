///|
/// Outcome of matching one compiled selector against an `IndexedTree`.
#derive(Eq, @debug.Debug)
pub(all) struct MatchResult {
  matched_node_ids : Array[Int32]
  target_node_ids : Array[Int32]
  steps_used : Int32
}

///|
priv struct MatchState {
  tree : IndexedTree
  selector : CompiledSelector
  k : Int32
  memo : Array[Int32]
  anc_memo : Array[Int32]
  max_steps : Int32
  mut steps : Int32
}

///|
fn step_budget_error(max_steps : Int32) -> @types.ShieldError {
  @types.ShieldError::new(
    @types.ErrorCode::StepBudget,
    "Selector evaluation exceeded step budget (\{max_steps})",
    "",
  )
}

///|
fn find_raw_attr(attrs : Array[@types.AttrPair], attr_name : String) -> String? {
  for pair in attrs {
    if pair.0 == attr_name {
      return Some(pair.1)
    }
  }
  None
}

///|
fn eval_int_op(op : IntOp, lhs : Int32, rhs : Int32) -> Bool {
  match op {
    IntOp::Eq => lhs == rhs
    IntOp::Ne => lhs != rhs
    IntOp::Ge => lhs >= rhs
    IntOp::Le => lhs <= rhs
    IntOp::Gt => lhs > rhs
    IntOp::Lt => lhs < rhs
  }
}

///|
fn eval_pred_value(pred : PredValue, raw_val : String) -> Bool {
  match pred {
    PredValue::StrEq(expected) => raw_val == expected
    PredValue::BoolEq(expected) =>
      if expected {
        raw_val == "true"
      } else {
        raw_val == "false"
      }
    PredValue::StrStartsWith(prefix) =>
      if prefix.is_empty() {
        false
      } else {
        raw_val.has_prefix(prefix)
      }
    PredValue::StrEndsWith(suffix) =>
      if suffix.is_empty() {
        false
      } else {
        raw_val.has_suffix(suffix)
      }
    PredValue::StrContains(needle) =>
      if needle.is_empty() {
        false
      } else {
        raw_val.contains(needle)
      }
    PredValue::IntCmp(op, rhs) =>
      match parse_strict_int32(raw_val) {
        Some(lhs) => eval_int_op(op, lhs, rhs)
        None => false
      }
  }
}

///|
fn node_matches_segment(node : @types.UiNode, seg : Segment) -> Bool {
  match seg.type_matcher {
    TypeMatcher::Any => ()
    TypeMatcher::TypeName(expected_type) =>
      if node.node_type != expected_type {
        return false
      }
  }
  for attr_pred in seg.preds {
    match find_raw_attr(node.attrs, attr_pred.name) {
      Some(raw_val) =>
        if !eval_pred_value(attr_pred.pred, raw_val) {
          return false
        }
      None => return false
    }
  }
  true
}

///|
fn eval_anc_at_or_above(
  st : MatchState,
  start_idx : Int32,
  stage : Int32,
) -> Result[Bool, @types.ShieldError] {
  let first_slot = start_idx * st.k + stage
  let first_cached = st.anc_memo[first_slot]
  if first_cached != 0 {
    return Ok(first_cached == 1)
  }
  let chain : Array[Int32] = []
  let mut curr = start_idx
  let mut outcome = false
  while true {
    let slot = curr * st.k + stage
    let cached = st.anc_memo[slot]
    if cached != 0 {
      outcome = cached == 1
      break
    }
    st.steps = st.steps + 1
    if st.steps > st.max_steps {
      return Err(step_budget_error(st.max_steps))
    }
    chain.push(curr)
    let self_ok = match eval_stage(st, curr, stage) {
      Ok(v) => v
      Err(err) => return Err(err)
    }
    if self_ok {
      outcome = true
      break
    }
    let p = st.tree.parent_idx[curr]
    if p == -1 {
      outcome = false
      break
    }
    curr = p
  }
  let encoded = if outcome { 1 } else { -1 }
  for visited_idx in chain {
    st.anc_memo[visited_idx * st.k + stage] = encoded
  }
  Ok(outcome)
}

///|
fn eval_stage(
  st : MatchState,
  node_idx : Int32,
  stage : Int32,
) -> Result[Bool, @types.ShieldError] {
  let slot = node_idx * st.k + stage
  let cached = st.memo[slot]
  if cached != 0 {
    return Ok(cached == 1)
  }
  st.steps = st.steps + 1
  if st.steps > st.max_steps {
    return Err(step_budget_error(st.max_steps))
  }
  let node = st.tree.nodes[node_idx]
  let seg = st.selector.segments[stage]
  if !node_matches_segment(node, seg) {
    st.memo[slot] = -1
    return Ok(false)
  }
  if stage == 0 {
    st.memo[slot] = 1
    return Ok(true)
  }
  let p = st.tree.parent_idx[node_idx]
  if p == -1 {
    st.memo[slot] = -1
    return Ok(false)
  }
  let prev_ok = match st.selector.combinators[stage - 1] {
    Combinator::Child =>
      match eval_stage(st, p, stage - 1) {
        Ok(v) => v
        Err(err) => return Err(err)
      }
    Combinator::Descendant =>
      match eval_anc_at_or_above(st, p, stage - 1) {
        Ok(v) => v
        Err(err) => return Err(err)
      }
  }
  st.memo[slot] = if prev_ok { 1 } else { -1 }
  Ok(prev_ok)
}

///|
fn resolve_target_node_id(
  tree : IndexedTree,
  matched_idx : Int32,
  target_ancestor_type : String?,
) -> Int32 {
  let fallback_id = tree.nodes[matched_idx].id
  let target_type = match target_ancestor_type {
    Some(t) => if t.is_empty() { return fallback_id } else { t }
    None => return fallback_id
  }
  let mut curr = matched_idx
  while curr != -1 {
    if tree.nodes[curr].node_type == target_type {
      return tree.nodes[curr].id
    }
    curr = tree.parent_idx[curr]
  }
  fallback_id
}

///|
fn sort_and_dedup(values : Array[Int32]) -> Array[Int32] {
  let len = values.length()
  if len == 0 {
    return []
  }
  values.sort()
  let out : Array[Int32] = [values[0]]
  let mut prev = values[0]
  for i in 1..<len {
    let v = values[i]
    if v != prev {
      out.push(v)
      prev = v
    }
  }
  out
}

///|
/// Matches a compiled selector against `tree` within `max_steps` step budget.
///
/// Uses the tail-segment type index (`nodes_by_type`) and per-call `memo` /
/// `anc_memo` tables (`N * k`), guaranteeing strict `O(N * k)` worst-case step
/// evaluation without exponential backtracking. Both `matched_node_ids` and
/// `target_node_ids` are returned deduplicated in ascending order.
pub fn match_selector(
  tree : IndexedTree,
  selector : CompiledSelector,
  target_ancestor_type : String?,
  max_steps : Int32,
) -> Result[MatchResult, @types.ShieldError] {
  if max_steps < 0 {
    return Err(step_budget_error(max_steps))
  }
  let n = tree.nodes.length()
  let k = selector.segments.length()
  if n == 0 || k == 0 {
    return Ok({ matched_node_ids: [], target_node_ids: [], steps_used: 0, })
  }
  let last_stage = k - 1
  let candidates : Array[Int32] = match
    selector.segments[last_stage].type_matcher {
    TypeMatcher::Any => tree.all_indices_sorted
    TypeMatcher::TypeName(type_name) =>
      match tree.nodes_by_type.get(type_name) {
        Some(bucket) => bucket
        None =>
          return Ok({
            matched_node_ids: [],
            target_node_ids: [],
            steps_used: 0,
          })
      }
  }
  if candidates.is_empty() {
    return Ok({ matched_node_ids: [], target_node_ids: [], steps_used: 0, })
  }
  let table_len = n * k
  let st : MatchState = {
    tree,
    selector,
    k,
    memo: Array::make(table_len, 0),
    anc_memo: Array::make(table_len, 0),
    max_steps,
    steps: 0,
  }
  let matched_node_ids : Array[Int32] = []
  let raw_targets : Array[Int32] = []
  for cand_idx in candidates {
    let matched = match eval_stage(st, cand_idx, last_stage) {
      Ok(v) => v
      Err(err) => return Err(err)
    }
    if matched {
      matched_node_ids.push(tree.nodes[cand_idx].id)
      raw_targets.push(
        resolve_target_node_id(tree, cand_idx, target_ancestor_type),
      )
    }
  }
  let target_node_ids = match target_ancestor_type {
    None => matched_node_ids.copy()
    Some(_) => sort_and_dedup(raw_targets)
  }
  Ok({ matched_node_ids, target_node_ids, steps_used: st.steps, })
}
