///|
priv struct OracleRng {
  mut state : Int64
}

///|
fn OracleRng::new(seed : Int64) -> OracleRng {
  { state: seed, }
}

///|
fn OracleRng::next(self : OracleRng) -> Int32 {
  self.state = (self.state * 1103515245L + 12345L) & 0x7FFFFFFFL
  ((self.state >> 16) & 0x7FFFL).to_int()
}

///|
fn OracleRng::below(self : OracleRng, n : Int32) -> Int32 {
  self.next() % n
}

///|
priv enum OracleIntOp {
  Eq
  Ne
  Ge
  Le
  Gt
  Lt
}

///|
priv enum OracleOp {
  StrEq(String)
  StrStartsWith(String)
  StrEndsWith(String)
  StrContains(String)
  BoolEq(Bool)
  IntCmp(OracleIntOp, Int32)
}

///|
priv struct OraclePred {
  name : String
  op : OracleOp
}

///|
priv struct OracleSegment {
  type_name : String?
  preds : Array[OraclePred]
}

///|
priv enum OracleCombinator {
  Child
  Descendant
}

///|
priv struct OracleSelector {
  segments : Array[OracleSegment]
  combinators : Array[OracleCombinator]
  target_ancestor_type : String?
}

///|
fn oracle_find_attr(attrs : Array[@types.AttrPair], name : String) -> String? {
  for i in 0..<attrs.length() {
    if attrs[i].0 == name {
      return Some(attrs[i].1)
    }
  }
  None
}

///|
fn oracle_parse_int32(raw : String) -> Int32? {
  if raw.is_empty() || raw.length() > 11 {
    return None
  }
  let chars = raw.to_array()
  let len = chars.length()
  let mut i = 0
  let mut negative = false
  if chars[0] == '-' {
    negative = true
    i = 1
  }
  if i >= len {
    return None
  }
  if chars[i] == '0' {
    if len - i != 1 || negative {
      return None
    }
  } else if chars[i] < '1' || chars[i] > '9' {
    return None
  }
  let mut value : Int64 = 0
  while i < len {
    let c = chars[i]
    if c < '0' || c > '9' {
      return None
    }
    value = value * 10L + (c.to_int() - 0x30).to_int64()
    i = i + 1
  }
  if negative {
    value = -value
  }
  if value < -2147483648L || value > 2147483647L {
    return None
  }
  Some(value.to_int())
}

///|
fn oracle_eval_int_op(op : OracleIntOp, lhs : Int32, rhs : Int32) -> Bool {
  match op {
    OracleIntOp::Eq => lhs == rhs
    OracleIntOp::Ne => lhs != rhs
    OracleIntOp::Ge => lhs >= rhs
    OracleIntOp::Le => lhs <= rhs
    OracleIntOp::Gt => lhs > rhs
    OracleIntOp::Lt => lhs < rhs
  }
}

///|
fn oracle_eval_pred(pred : OraclePred, raw : String) -> Bool {
  match pred.op {
    OracleOp::StrEq(expected) => raw == expected
    OracleOp::StrStartsWith(prefix) =>
      if prefix.is_empty() {
        false
      } else {
        raw.has_prefix(prefix)
      }
    OracleOp::StrEndsWith(suffix) =>
      if suffix.is_empty() {
        false
      } else {
        raw.has_suffix(suffix)
      }
    OracleOp::StrContains(needle) =>
      if needle.is_empty() {
        false
      } else {
        raw.contains(needle)
      }
    OracleOp::BoolEq(expected) =>
      if expected {
        raw == "true"
      } else {
        raw == "false"
      }
    OracleOp::IntCmp(op, rhs) =>
      match oracle_parse_int32(raw) {
        Some(lhs) => oracle_eval_int_op(op, lhs, rhs)
        None => false
      }
  }
}

///|
fn oracle_node_matches(node : @types.UiNode, segment : OracleSegment) -> Bool {
  match segment.type_name {
    Some(expected) => if node.node_type != expected { return false }
    None => ()
  }
  for i in 0..<segment.preds.length() {
    let pred = segment.preds[i]
    let raw = match oracle_find_attr(node.attrs, pred.name) {
      Some(value) => value
      None => return false
    }
    if !oracle_eval_pred(pred, raw) {
      return false
    }
  }
  true
}

///|
fn oracle_find_node_index(nodes : Array[@types.UiNode], id : Int32) -> Int32? {
  for i in 0..<nodes.length() {
    if nodes[i].id == id {
      return Some(i)
    }
  }
  None
}

///|
fn oracle_match_stage(
  nodes : Array[@types.UiNode],
  selector : OracleSelector,
  node_idx : Int32,
  stage : Int32,
) -> Bool {
  if !oracle_node_matches(nodes[node_idx], selector.segments[stage]) {
    return false
  }
  if stage == 0 {
    return true
  }
  let parent_id = nodes[node_idx].parent_id
  if parent_id == -1 {
    return false
  }
  match selector.combinators[stage - 1] {
    OracleCombinator::Child =>
      match oracle_find_node_index(nodes, parent_id) {
        Some(parent_idx) =>
          oracle_match_stage(nodes, selector, parent_idx, stage - 1)
        None => false
      }
    OracleCombinator::Descendant => {
      let mut current_id = parent_id
      while current_id != -1 {
        match oracle_find_node_index(nodes, current_id) {
          Some(current_idx) => {
            if oracle_match_stage(nodes, selector, current_idx, stage - 1) {
              return true
            }
            current_id = nodes[current_idx].parent_id
          }
          None => return false
        }
      }
      false
    }
  }
}

///|
fn oracle_sorted_dedup(values : Array[Int32]) -> Array[Int32] {
  if values.is_empty() {
    return []
  }
  let sorted = values.copy()
  sorted.sort()
  let out : Array[Int32] = [sorted[0]]
  for i in 1..<sorted.length() {
    if sorted[i] != sorted[i - 1] {
      out.push(sorted[i])
    }
  }
  out
}

///|
fn oracle_expected(
  nodes : Array[@types.UiNode],
  selector : OracleSelector,
) -> (Array[Int32], Array[Int32]) {
  let last_stage = selector.segments.length() - 1
  let matched : Array[Int32] = []
  for i in 0..<nodes.length() {
    if oracle_match_stage(nodes, selector, i, last_stage) {
      matched.push(nodes[i].id)
    }
  }
  let sorted_matched = oracle_sorted_dedup(matched)
  let targets : Array[Int32] = []
  for i in 0..<sorted_matched.length() {
    let matched_id = sorted_matched[i]
    let matched_idx = match oracle_find_node_index(nodes, matched_id) {
      Some(v) => v
      None => continue
    }
    let mut target_id = matched_id
    match selector.target_ancestor_type {
      Some(expected_type) if !expected_type.is_empty() => {
        let mut current_idx = matched_idx
        while current_idx != -1 {
          if nodes[current_idx].node_type == expected_type {
            target_id = nodes[current_idx].id
            break
          }
          let parent_id = nodes[current_idx].parent_id
          if parent_id == -1 {
            break
          }
          current_idx = match oracle_find_node_index(nodes, parent_id) {
            Some(v) => v
            None => break
          }
        }
      }
      _ => ()
    }
    targets.push(target_id)
  }
  (sorted_matched, oracle_sorted_dedup(targets))
}

///|
fn write_selector_quoted(out : StringBuilder, value : String) -> Unit {
  out.write_char('"')
  for c in value {
    if c == '"' || c == '\\' {
      out.write_char('\\')
    }
    out.write_char(c)
  }
  out.write_char('"')
}

///|
fn render_oracle_int_op(op : OracleIntOp) -> String {
  match op {
    OracleIntOp::Eq => "=="
    OracleIntOp::Ne => "!="
    OracleIntOp::Ge => ">="
    OracleIntOp::Le => "<="
    OracleIntOp::Gt => ">"
    OracleIntOp::Lt => "<"
  }
}

///|
fn render_oracle_selector_text(selector : OracleSelector) -> String {
  let out = StringBuilder()
  for i in 0..<selector.segments.length() {
    if i > 0 {
      match selector.combinators[i - 1] {
        OracleCombinator::Child => out.write_string(" > ")
        OracleCombinator::Descendant => out.write_char(' ')
      }
    }
    let segment = selector.segments[i]
    match segment.type_name {
      Some(name) => out.write_string(name)
      None => out.write_char('*')
    }
    for j in 0..<segment.preds.length() {
      let pred = segment.preds[j]
      out.write_char('[')
      out.write_string(pred.name)
      match pred.op {
        OracleOp::StrEq(value) => {
          out.write_char('=')
          write_selector_quoted(out, value)
        }
        OracleOp::StrStartsWith(value) => {
          out.write_string("^=")
          write_selector_quoted(out, value)
        }
        OracleOp::StrEndsWith(value) => {
          out.write_string("$=")
          write_selector_quoted(out, value)
        }
        OracleOp::StrContains(value) => {
          out.write_string("*=")
          write_selector_quoted(out, value)
        }
        OracleOp::BoolEq(value) => {
          out.write_char('=')
          if value {
            out.write_string("true")
          } else {
            out.write_string("false")
          }
        }
        OracleOp::IntCmp(op, value) => {
          out.write_string(render_oracle_int_op(op))
          out.write_string(value.to_string())
        }
      }
      out.write_char(']')
    }
  }
  out.to_string()
}

///|
fn check_oracle_case(
  nodes : Array[@types.UiNode],
  selector : OracleSelector,
  label : String,
) -> Unit raise {
  let tree : @types.UiTree = { nodes, }
  let indexed = match
    @selector.validate_and_index_tree(tree, @types.Limits::new()) {
    Ok(value) => value
    Err(error) => {
      assert_true(
        false,
        msg="\{label}: tree validation failed: \{error.message}",
      )
      abort("unreachable")
    }
  }
  let text = render_oracle_selector_text(selector)
  let compiled = match @selector.parse_selector(text, "oracle") {
    Ok(value) => value
    Err(_) => {
      assert_true(false, msg="\{label}: selector parse failed: \{text}")
      abort("unreachable")
    }
  }
  let actual = match
    @selector.match_selector(
      indexed,
      compiled,
      selector.target_ancestor_type,
      2_000_000,
    ) {
    Ok(value) => value
    Err(error) => {
      assert_true(false, msg="\{label}: match failed: \{error.message}")
      abort("unreachable")
    }
  }
  let (expected_matched, expected_targets) = oracle_expected(nodes, selector)
  @test.assert_eq(
    actual.matched_node_ids,
    expected_matched,
    msg="\{label}: matched ids differ for selector: \{text}",
  )
  @test.assert_eq(
    actual.target_node_ids,
    expected_targets,
    msg="\{label}: target ids differ for selector: \{text}",
  )
}

///|
fn oracle_pick_index(rng : OracleRng, values : Array[String]) -> Int32 {
  rng.below(values.length())
}

///|
fn oracle_random_value_for(rng : OracleRng, name : String) -> String {
  if name == "role" {
    let values = ["", "promo", "info", "x", "pro", "mo", "ro"]
    values[oracle_pick_index(rng, values)]
  } else if name == "clickable" {
    let values = ["true", "false", "1"]
    values[oracle_pick_index(rng, values)]
  } else if name == "rank" {
    let values = ["0", "10", "-1", "100", "abc", "007"]
    values[oracle_pick_index(rng, values)]
  } else if name == "label" {
    let values = ["", "关闭提示", "关闭", "x", "hello"]
    values[oracle_pick_index(rng, values)]
  } else if name == "empty" {
    let values = ["", "x"]
    values[oracle_pick_index(rng, values)]
  } else if name == "a0" {
    let values = ["", "alpha", "beta", "ab", "a b"]
    values[oracle_pick_index(rng, values)]
  } else {
    let values = ["", "gamma", "x", "delta"]
    values[oracle_pick_index(rng, values)]
  }
}

///|
/// Shuffles a string array in place with the deterministic RNG.
fn shuffle_strings(rng : OracleRng, values : Array[String]) -> Unit {
  let mut i = values.length() - 1
  while i > 0 {
    let j = rng.below(i + 1)
    let tmp = values[i]
    values[i] = values[j]
    values[j] = tmp
    i = i - 1
  }
}

///|
fn shuffle_nodes(rng : OracleRng, values : Array[@types.UiNode]) -> Unit {
  let mut i = values.length() - 1
  while i > 0 {
    let j = rng.below(i + 1)
    let tmp = values[i]
    values[i] = values[j]
    values[j] = tmp
    i = i - 1
  }
}

///|
fn oracle_random_attrs(rng : OracleRng) -> Array[@types.AttrPair] {
  let names = ["role", "clickable", "rank", "label", "empty", "a0", "a1"]
  shuffle_strings(rng, names)
  let count = 1 + rng.below(4)
  let attrs : Array[@types.AttrPair] = []
  for i in 0..<count {
    let name = names[i]
    attrs.push((name, oracle_random_value_for(rng, name)))
  }
  attrs
}

///|
fn oracle_random_tree(rng : OracleRng) -> Array[@types.UiNode] {
  let n = 3 + rng.below(10)
  let nodes : Array[@types.UiNode] = []
  for i in 0..<n {
    let node_type = if i == 0 {
      "Root"
    } else {
      let types = ["Root", "Card", "Badge", "TextView", "Node"]
      types[rng.below(types.length())]
    }
    let parent_id = if i == 0 { -1 } else { rng.below(i) }
    nodes.push({
      id: i,
      parent_id,
      node_type,
      attrs: oracle_random_attrs(rng),
      text: "",
    })
  }
  shuffle_nodes(rng, nodes)
  nodes
}

///|
fn oracle_random_pred(rng : OracleRng) -> OraclePred {
  let category = rng.below(10)
  if category < 5 {
    let names = ["role", "label", "a0", "a1", "empty"]
    let name = names[rng.below(names.length())]
    let value = oracle_random_value_for(rng, name)
    let op_index = rng.below(4)
    let op = if op_index == 0 {
      OracleOp::StrEq(value)
    } else if op_index == 1 {
      OracleOp::StrStartsWith(value)
    } else if op_index == 2 {
      OracleOp::StrEndsWith(value)
    } else {
      OracleOp::StrContains(value)
    }
    { name, op, }
  } else if category < 7 {
    { name: "clickable", op: OracleOp::BoolEq(rng.below(2) == 0), }
  } else {
    let names = ["rank", "a0", "a1"]
    let name = names[rng.below(names.length())]
    let values : Array[Int32] = [0, 10, -1, 100, 5]
    let value = values[rng.below(values.length())]
    let op_index = rng.below(6)
    let int_op = if op_index == 0 {
      OracleIntOp::Eq
    } else if op_index == 1 {
      OracleIntOp::Ne
    } else if op_index == 2 {
      OracleIntOp::Ge
    } else if op_index == 3 {
      OracleIntOp::Le
    } else if op_index == 4 {
      OracleIntOp::Gt
    } else {
      OracleIntOp::Lt
    }
    { name, op: OracleOp::IntCmp(int_op, value), }
  }
}

///|
fn oracle_random_selector(rng : OracleRng) -> OracleSelector {
  let type_names = ["Root", "Card", "Badge", "TextView", "Node", "Ghost"]
  let segment_count = 1 + rng.below(5)
  let segments : Array[OracleSegment] = []
  for _ in 0..<segment_count {
    let type_name = if rng.below(4) == 0 {
      None
    } else {
      Some(type_names[rng.below(type_names.length())])
    }
    let pred_count = rng.below(4)
    let preds : Array[OraclePred] = []
    for _ in 0..<pred_count {
      preds.push(oracle_random_pred(rng))
    }
    segments.push({ type_name, preds, })
  }
  let combinators : Array[OracleCombinator] = []
  for _ in 1..<segment_count {
    if rng.below(2) == 0 {
      combinators.push(OracleCombinator::Child)
    } else {
      combinators.push(OracleCombinator::Descendant)
    }
  }
  let target_ancestor_type = match rng.below(5) {
    0 => None
    1 | 2 => Some(type_names[rng.below(4)])
    3 => Some("Missing")
    _ => Some("")
  }
  { segments, combinators, target_ancestor_type, }
}

///|
fn oracle_one_segment(
  type_name : String?,
  preds : Array[OraclePred],
  target_ancestor_type : String?,
) -> OracleSelector {
  let segments : Array[OracleSegment] = [{ type_name, preds, }]
  { segments, combinators: [], target_ancestor_type, }
}

///|
fn oracle_fixed_tree() -> Array[@types.UiNode] {
  [
    { id: 0, parent_id: -1, node_type: "Root", attrs: [], text: "", },
    {
      id: 1,
      parent_id: 0,
      node_type: "Card",
      attrs: [
        ("role", "promo"),
        ("clickable", "true"),
        ("rank", "10"),
        ("label", "关闭提示"),
        ("empty", ""),
      ],
      text: "",
    },
    {
      id: 2,
      parent_id: 1,
      node_type: "Badge",
      attrs: [("role", "promo"), ("clickable", "false"), ("rank", "-1")],
      text: "",
    },
    {
      id: 3,
      parent_id: 2,
      node_type: "Badge",
      attrs: [("role", "info"), ("rank", "0")],
      text: "",
    },
    {
      id: 4,
      parent_id: 0,
      node_type: "Card",
      attrs: [("clickable", "true"), ("rank", "100"), ("label", "关闭")],
      text: "",
    },
    {
      id: 5,
      parent_id: 4,
      node_type: "TextView",
      attrs: [("label", "关闭")],
      text: "",
    },
  ]
}

///|
test "seeded oracle differential test (100 random tree and selector cases)" {
  let rng = OracleRng::new(20261225L)
  for case_index in 0..<100 {
    let nodes = oracle_random_tree(rng)
    let selector = oracle_random_selector(rng)
    check_oracle_case(nodes, selector, "random-\{case_index}")
  }
}

///|
test "oracle coverage for every predicate family and combinator" {
  let tree = oracle_fixed_tree()
  let cases : Array[(OracleSelector, String)] = [
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "role", op: OracleOp::StrEq("promo"), }],
        None,
      ),
      "string-eq",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "role", op: OracleOp::StrStartsWith("pro"), }],
        None,
      ),
      "string-prefix",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "role", op: OracleOp::StrEndsWith("mo"), }],
        None,
      ),
      "string-suffix",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "role", op: OracleOp::StrContains("rom"), }],
        None,
      ),
      "string-contains",
    ),
    (
      oracle_one_segment(
        None,
        [{ name: "clickable", op: OracleOp::BoolEq(true), }],
        None,
      ),
      "bool-true",
    ),
    (
      oracle_one_segment(
        Some("Badge"),
        [{ name: "clickable", op: OracleOp::BoolEq(false), }],
        None,
      ),
      "bool-false",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Eq, 10), }],
        None,
      ),
      "int-eq",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Ne, 100), }],
        None,
      ),
      "int-ne",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Ge, 10), }],
        None,
      ),
      "int-ge",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Le, 10), }],
        None,
      ),
      "int-le",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Gt, 0), }],
        None,
      ),
      "int-gt",
    ),
    (
      oracle_one_segment(
        Some("Card"),
        [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Lt, 100), }],
        None,
      ),
      "int-lt",
    ),
    (
      oracle_one_segment(
        Some("Badge"),
        [{ name: "role", op: OracleOp::StrEq("info"), }],
        Some("Card"),
      ),
      "target-ancestor-hit",
    ),
    (
      oracle_one_segment(
        Some("Badge"),
        [{ name: "role", op: OracleOp::StrEq("info"), }],
        Some("Missing"),
      ),
      "target-ancestor-fallback",
    ),
    (
      oracle_one_segment(
        Some("Badge"),
        [{ name: "role", op: OracleOp::StrEq("info"), }],
        Some(""),
      ),
      "empty-target-ancestor-fallback",
    ),
    (
      {
        segments: [
          { type_name: Some("Root"), preds: [], },
          { type_name: Some("Card"), preds: [], },
          {
            type_name: Some("Badge"),
            preds: [{ name: "rank", op: OracleOp::IntCmp(OracleIntOp::Gt, 5), }],
          },
        ],
        combinators: [OracleCombinator::Child, OracleCombinator::Descendant],
        target_ancestor_type: Some("Root"),
      },
      "mixed-combinators",
    ),
    (
      {
        segments: [
          { type_name: None, preds: [], },
          { type_name: Some("Badge"), preds: [], },
        ],
        combinators: [OracleCombinator::Descendant],
        target_ancestor_type: None,
      },
      "wildcard-descendant",
    ),
    (
      {
        segments: [
          { type_name: Some("Root"), preds: [], },
          { type_name: Some("Card"), preds: [], },
          { type_name: Some("Badge"), preds: [], },
          { type_name: Some("Badge"), preds: [], },
        ],
        combinators: [
          OracleCombinator::Child,
          OracleCombinator::Child,
          OracleCombinator::Child,
        ],
        target_ancestor_type: Some("Root"),
      },
      "deep-repeated-types",
    ),
  ]
  for i in 0..<cases.length() {
    let (selector, label) = cases[i]
    check_oracle_case(tree, selector, label)
  }
}
