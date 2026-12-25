///|
fn must_parse(raw : String) -> @selector.CompiledSelector raise {
  match @selector.parse_selector(raw, "test.selector") {
    Ok(sel) => sel
    Err(err) => {
      assert_true(false, msg="unexpected parse failure: \{err.message}")
      abort("unreachable")
    }
  }
}

///|
fn assert_syntax_error(raw : String, path : String) -> @types.ShieldError raise {
  match @selector.parse_selector(raw, path) {
    Ok(_) => {
      assert_true(false, msg="expected E_SELECTOR_SYNTAX for: \{raw}")
      abort("unreachable")
    }
    Err(err) => {
      @test.assert_eq(err.code, @types.ErrorCode::SelectorSyntax)
      @test.assert_eq(err.code.code(), "E_SELECTOR_SYNTAX")
      @test.assert_eq(err.path, path)
      assert_true(err.line is Some(_), msg="line must be populated")
      assert_true(err.col is Some(_), msg="col must be populated")
      err
    }
  }
}

///|
fn must_index(
  nodes : Array[@types.UiNode],
  limits~ : @types.Limits = @types.Limits::new(),
) -> @selector.IndexedTree raise {
  match @selector.validate_and_index_tree({ nodes, }, limits) {
    Ok(tree) => tree
    Err(err) => {
      assert_true(false, msg="unexpected tree error: \{err.message}")
      abort("unreachable")
    }
  }
}

///|
fn assert_tree_error(
  nodes : Array[@types.UiNode],
  limits : @types.Limits,
  expected_code : @types.ErrorCode,
) -> Unit raise {
  match @selector.validate_and_index_tree({ nodes, }, limits) {
    Ok(_) =>
      assert_true(
        false,
        msg="expected tree validation error \{expected_code.code()}",
      )
    Err(err) => @test.assert_eq(err.code, expected_code)
  }
}

///|
test "spec §4.3 all 8 positive selector cases parse accurately" {
  // 1. Card
  let s1 = must_parse("Card")
  @test.assert_eq(s1.segments.length(), 1)
  @test.assert_eq(s1.combinators.length(), 0)
  @test.assert_eq(
    s1.segments[0].type_matcher,
    @selector.TypeMatcher::TypeName("Card"),
  )
  @test.assert_eq(s1.segments[0].preds.length(), 0)

  // 2. * > Badge
  let s2 = must_parse("* > Badge")
  @test.assert_eq(s2.segments.length(), 2)
  @test.assert_eq(s2.combinators, [@selector.Combinator::Child])
  @test.assert_eq(s2.segments[0].type_matcher, @selector.TypeMatcher::Any)
  @test.assert_eq(
    s2.segments[1].type_matcher,
    @selector.TypeMatcher::TypeName("Badge"),
  )

  // 3. Card[data-ad="true"] > Badge[role="promo"]
  let s3 = must_parse("Card[data-ad=\"true\"] > Badge[role=\"promo\"]")
  @test.assert_eq(s3.segments.length(), 2)
  @test.assert_eq(s3.combinators, [@selector.Combinator::Child])
  @test.assert_eq(s3.segments[0].preds, [
    { name: "data-ad", pred: @selector.PredValue::StrEq("true"), },
  ])
  @test.assert_eq(s3.segments[1].preds, [
    { name: "role", pred: @selector.PredValue::StrEq("promo"), },
  ])

  // 4. TextView[clickable=true][label^="关闭"]
  let s4 = must_parse("TextView[clickable=true][label^=\"关闭\"]")
  @test.assert_eq(s4.segments.length(), 1)
  @test.assert_eq(s4.segments[0].preds, [
    { name: "clickable", pred: @selector.PredValue::BoolEq(true), },
    { name: "label", pred: @selector.PredValue::StrStartsWith("关闭"), },
  ])

  // 5. Card[rank>=10][rank!=-1]
  let s5 = must_parse("Card[rank>=10][rank!=-1]")
  @test.assert_eq(s5.segments.length(), 1)
  @test.assert_eq(s5.segments[0].preds, [
    {
      name: "rank",
      pred: @selector.PredValue::IntCmp(@selector.IntOp::Ge, 10),
    },
    {
      name: "rank",
      pred: @selector.PredValue::IntCmp(@selector.IntOp::Ne, -1),
    },
  ])

  // 6. A B > C[k="a\"b\\c"]
  let s6 = must_parse("A B > C[k=\"a\\\"b\\\\c\"]")
  @test.assert_eq(s6.segments.length(), 3)
  @test.assert_eq(s6.combinators, [
    @selector.Combinator::Descendant,
    @selector.Combinator::Child,
  ])
  @test.assert_eq(s6.segments[2].preds, [
    { name: "k", pred: @selector.PredValue::StrEq("a\"b\\c"), },
  ])

  // 7. Card[empty=""]
  let s7 = must_parse("Card[empty=\"\"]")
  @test.assert_eq(s7.segments[0].preds, [
    { name: "empty", pred: @selector.PredValue::StrEq(""), },
  ])

  // 8.   Card > Badge  
  let s8 = must_parse("  Card > Badge  ")
  @test.assert_eq(s8.segments.length(), 2)
  @test.assert_eq(s8.combinators, [@selector.Combinator::Child])
}

///|
test "spec §4.3 all 11 negative selector cases return E_SELECTOR_SYNTAX with 1-based line and col" {
  let e1 = assert_syntax_error("!Card", "hard_block.selectors[0].selector")
  @test.assert_eq(e1.line, Some(1))
  @test.assert_eq(e1.col, Some(1))

  let e2 = assert_syntax_error("Card, Badge", "rules[1]")
  @test.assert_eq(e2.line, Some(1))
  @test.assert_eq(e2.col, Some(5))

  let e3 = assert_syntax_error("Card [a=\"1\"]", "rules[2]")
  @test.assert_eq(e3.line, Some(1))
  @test.assert_eq(e3.col, Some(6))

  let e4 = assert_syntax_error("[a=\"1\"]", "rules[3]")
  @test.assert_eq(e4.line, Some(1))
  @test.assert_eq(e4.col, Some(1))

  let e5 = assert_syntax_error("Card[a=1]", "rules[4]")
  @test.assert_eq(e5.line, Some(1))
  @test.assert_eq(e5.col, Some(8))

  let e6 = assert_syntax_error("Card[a==true]", "rules[5]")
  @test.assert_eq(e6.line, Some(1))
  @test.assert_eq(e6.col, Some(9))

  let e7 = assert_syntax_error("Card[a^=1]", "rules[6]")
  @test.assert_eq(e7.line, Some(1))
  @test.assert_eq(e7.col, Some(9))

  let e8 = assert_syntax_error("Card[n==01]", "rules[7]")
  @test.assert_eq(e8.line, Some(1))
  @test.assert_eq(e8.col, Some(9))

  let e9 = assert_syntax_error("Card[n==-0]", "rules[8]")
  @test.assert_eq(e9.line, Some(1))
  @test.assert_eq(e9.col, Some(9))

  let e10 = assert_syntax_error("Card[n==999999999999]", "rules[9]")
  @test.assert_eq(e10.line, Some(1))
  @test.assert_eq(e10.col, Some(9))

  let e11 = assert_syntax_error("Card[a=\"\\x\"]", "rules[10]")
  @test.assert_eq(e11.line, Some(1))
  @test.assert_eq(e11.col, Some(9))
}

///|
test "additional lexer, EBNF, op x value truth table, and cap edge cases" {
  // Whitespace & newline rules: only ' ' and '\t' are sp; '\n' and '\r' fail
  let _ = must_parse("\tCard[\ta:b\t=\t\"ok\"\t]\t>\t_Node-1\t")
  let _ = assert_syntax_error("", "p")
  let _ = assert_syntax_error("   \t  ", "p")
  let _ = assert_syntax_error("Card\nBadge", "p")
  let _ = assert_syntax_error("Card\rBadge", "p")
  let _ = assert_syntax_error("Card[a=\"line1\nline2\"]", "p")
  let _ = assert_syntax_error("Card[a=\"line1\rline2\"]", "p")
  let _ = assert_syntax_error("Card[a=\"unterminated]", "p")
  let _ = assert_syntax_error("Card[a=\"\\\"]", "p")
  let _ = assert_syntax_error("Card[a=\"\\n\"]", "p")
  let _ = assert_syntax_error("Card[a=\"\\t\"]", "p")
  let _ = assert_syntax_error("Card[a=\"1\"] [b=\"2\"]", "p")
  let _ = assert_syntax_error("Card >", "p")
  let _ = assert_syntax_error("> Card", "p")
  let _ = assert_syntax_error("Card > > Badge", "p")
  let _ = assert_syntax_error("*Card", "p")
  let _ = assert_syntax_error("ns:Card", "p")
  let _ = assert_syntax_error("Card[:a=\"1\"]", "p")

  // Complete op x value rejections
  let _ = assert_syntax_error("Card[a^=true]", "p")
  let _ = assert_syntax_error("Card[a$=false]", "p")
  let _ = assert_syntax_error("Card[a*=10]", "p")
  let _ = assert_syntax_error("Card[a$=-5]", "p")
  let _ = assert_syntax_error("Card[a==\"10\"]", "p")
  let _ = assert_syntax_error("Card[a!=\"10\"]", "p")
  let _ = assert_syntax_error("Card[a>=\"10\"]", "p")
  let _ = assert_syntax_error("Card[a<=\"10\"]", "p")
  let _ = assert_syntax_error("Card[a>\"10\"]", "p")
  let _ = assert_syntax_error("Card[a<\"10\"]", "p")
  let _ = assert_syntax_error("Card[a!=false]", "p")
  let _ = assert_syntax_error("Card[a>=true]", "p")
  let _ = assert_syntax_error("Card[a<=false]", "p")
  let _ = assert_syntax_error("Card[a>true]", "p")
  let _ = assert_syntax_error("Card[a<false]", "p")

  // Int32 exact boundaries in parser
  let min_sel = must_parse("Card[n==-2147483648][m==2147483647][z==0]")
  @test.assert_eq(min_sel.segments[0].preds.length(), 3)
  let _ = assert_syntax_error("Card[n==2147483648]", "p")
  let _ = assert_syntax_error("Card[n==-2147483649]", "p")
  let _ = assert_syntax_error("Card[n==+1]", "p")

  // Segment cap: 16 segments passes, 17 segments fails
  let seg16 = "A > A > A > A > A > A > A > A > A > A > A > A > A > A > A > A"
  let parsed16 = must_parse(seg16)
  @test.assert_eq(parsed16.segments.length(), 16)
  let seg17 = seg16 + " > A"
  let _ = assert_syntax_error(seg17, "p")

  // Predicate cap: 16 predicates passes, 17 predicates fails
  let pred16 = "Card" + "[a=\"1\"]".repeat(16)
  let parsed_pred16 = must_parse(pred16)
  @test.assert_eq(parsed_pred16.segments[0].preds.length(), 16)
  let pred17 = pred16 + "[a=\"1\"]"
  let _ = assert_syntax_error(pred17, "p")
}

///|
test "tree validation enforces all structural and limit invariants in strict order" {
  let default_limits = @types.Limits::new()

  // Empty tree is allowed
  let empty_tree = must_index([])
  @test.assert_eq(empty_tree.node_count(), 0)
  @test.assert_eq(@selector.is_in_subtree(empty_tree, 0, 0), false)
  let empty_match = match
    @selector.match_selector(empty_tree, must_parse("*"), None, 100) {
    Ok(m) => m
    Err(_) => abort("empty tree match must succeed")
  }
  @test.assert_eq(empty_match.matched_node_ids, [])
  @test.assert_eq(empty_match.target_node_ids, [])
  @test.assert_eq(empty_match.steps_used, 0)

  // 1. nodes > max_nodes -> E_LIMIT_NODES (takes precedence over negative IDs)
  let small_node_limit = { ..default_limits, max_nodes: 2, }
  assert_tree_error(
    [
      { id: -5, parent_id: -1, node_type: "A", attrs: [], text: "", },
      { id: 1, parent_id: 0, node_type: "B", attrs: [], text: "", },
      { id: 2, parent_id: 0, node_type: "C", attrs: [], text: "", },
    ],
    small_node_limit,
    @types.ErrorCode::LimitNodes,
  )

  // 2. Negative node.id -> E_INVALID_TREE
  assert_tree_error(
    [{ id: -1, parent_id: -1, node_type: "Root", attrs: [], text: "", }],
    default_limits,
    @types.ErrorCode::InvalidTree,
  )

  // 3. Duplicate node.id -> E_DUPLICATE_NODE_ID
  assert_tree_error(
    [
      { id: 1, parent_id: -1, node_type: "Root", attrs: [], text: "", },
      {
        id: 1,
        parent_id: 1,
        node_type: "Child",
        attrs: [("a", "1"), ("a", "2")],
        text: "",
      },
    ],
    default_limits,
    @types.ErrorCode::DuplicateNodeId,
  )

  // 4. Duplicate attribute name on single node -> E_DUPLICATE_ATTR
  assert_tree_error(
    [
      {
        id: 0,
        parent_id: -1,
        node_type: "Root",
        attrs: [("role", "a"), ("class", "b"), ("role", "c")],
        text: "",
      },
    ],
    default_limits,
    @types.ErrorCode::DuplicateAttr,
  )

  // Also test DuplicateAttr on >12 attrs (Map branch)
  let many_dup_attrs : Array[@types.AttrPair] = []
  for i in 0..<14 {
    many_dup_attrs.push(("k\{i}", "v"))
  }
  many_dup_attrs.push(("k3", "dup"))
  assert_tree_error(
    [
      {
        id: 0,
        parent_id: -1,
        node_type: "Root",
        attrs: many_dup_attrs,
        text: "",
      },
    ],
    default_limits,
    @types.ErrorCode::DuplicateAttr,
  )

  // 5. Two roots -> E_INVALID_TREE
  assert_tree_error(
    [
      { id: 0, parent_id: -1, node_type: "RootA", attrs: [], text: "", },
      { id: 1, parent_id: -1, node_type: "RootB", attrs: [], text: "", },
    ],
    default_limits,
    @types.ErrorCode::InvalidTree,
  )

  // 6. Zero roots (pure cycle) -> E_INVALID_TREE
  assert_tree_error(
    [
      { id: 0, parent_id: 1, node_type: "A", attrs: [], text: "", },
      { id: 1, parent_id: 0, node_type: "B", attrs: [], text: "", },
    ],
    default_limits,
    @types.ErrorCode::InvalidTree,
  )

  // 7. Root + disconnected cycle -> E_INVALID_TREE (visited < nodes.length)
  assert_tree_error(
    [
      { id: 0, parent_id: -1, node_type: "Root", attrs: [], text: "", },
      { id: 1, parent_id: 2, node_type: "A", attrs: [], text: "", },
      { id: 2, parent_id: 1, node_type: "B", attrs: [], text: "", },
    ],
    default_limits,
    @types.ErrorCode::InvalidTree,
  )

  // 8. Orphan / dangling parent_id -> E_INVALID_TREE
  assert_tree_error(
    [
      { id: 0, parent_id: -1, node_type: "Root", attrs: [], text: "", },
      { id: 1, parent_id: 999, node_type: "Orphan", attrs: [], text: "", },
    ],
    default_limits,
    @types.ErrorCode::InvalidTree,
  )

  // 9. Depth > max_depth (root depth = 1) -> E_LIMIT_DEPTH
  let depth2_limit = { ..default_limits, max_depth: 2, }
  let ok_depth2 = must_index(
    [
      { id: 0, parent_id: -1, node_type: "R", attrs: [], text: "", },
      { id: 1, parent_id: 0, node_type: "C", attrs: [], text: "", },
    ],
    limits=depth2_limit,
  )
  @test.assert_eq(ok_depth2.depth_of(0), Some(1))
  @test.assert_eq(ok_depth2.depth_of(1), Some(2))
  assert_tree_error(
    [
      { id: 0, parent_id: -1, node_type: "R", attrs: [], text: "", },
      { id: 1, parent_id: 0, node_type: "C", attrs: [], text: "", },
      { id: 2, parent_id: 1, node_type: "G", attrs: [], text: "", },
    ],
    depth2_limit,
    @types.ErrorCode::LimitDepth,
  )
}

///|
test "spec §6 golden sample matches exact selector_steps, matched_node_ids, target_node_ids, and subtree binding" {
  let tree = must_index([
    {
      id: 0,
      parent_id: -1,
      node_type: "FeedList",
      attrs: [("class", "feed-wrap")],
      text: "",
    },
    {
      id: 1,
      parent_id: 0,
      node_type: "Card",
      attrs: [("data-ad", "true")],
      text: "",
    },
    {
      id: 2,
      parent_id: 1,
      node_type: "Badge",
      attrs: [("role", "promo")],
      text: "推广",
    },
    {
      id: 3,
      parent_id: 0,
      node_type: "Card",
      attrs: [("data-ad", "false")],
      text: "",
    },
  ])
  let sel = must_parse("Card > Badge[role=\"promo\"]")
  let res = match @selector.match_selector(tree, sel, Some("Card"), 2_000_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(res.matched_node_ids, [2])
  @test.assert_eq(res.target_node_ids, [1])
  @test.assert_eq(res.steps_used, 2)

  // Verify M3 item subtree binding helper
  @test.assert_eq(@selector.is_in_subtree(tree, 1, 2), true)
  @test.assert_eq(@selector.is_in_subtree(tree, 1, 1), true)
  @test.assert_eq(@selector.is_in_subtree(tree, 3, 2), false)
  @test.assert_eq(@selector.is_in_subtree(tree, 2, 1), false)
  @test.assert_eq(@selector.is_in_subtree(tree, 0, 2), true)
  @test.assert_eq(@selector.is_in_subtree(tree, 999, 2), false)
  @test.assert_eq(tree.contains_node(2), true)
  @test.assert_eq(tree.contains_node(999), false)
  @test.assert_eq(tree.parent_id_of(2), Some(1))
  @test.assert_eq(tree.children_ids_of(0), Some([1, 3]))
}

///|
test "runtime op x value semantics: missing attr, empty strings, escapes, raw case, and strict Int32" {
  let tree = must_index([
    { id: 0, parent_id: -1, node_type: "Root", attrs: [], text: "", },
    {
      id: 10,
      parent_id: 0,
      node_type: "Node",
      attrs: [
        ("empty", ""),
        ("text", "alpha_beta_gamma"),
        ("esc", "a\"b\\c"),
        ("flag_t", "true"),
        ("flag_f", "false"),
        ("flag_upper", "TRUE"),
        ("num_zero", "0"),
        ("num_pos", "42"),
        ("num_min", "-2147483648"),
        ("num_max", "2147483647"),
        ("num_pad", "042"),
        ("num_plus", "+42"),
        ("num_space", " 42"),
        ("num_overflow", "2147483648"),
        ("num_nan", "abc"),
      ],
      text: "",
    },
    {
      id: 2,
      parent_id: 0,
      node_type: "Node",
      attrs: [("num_pos", "10"), ("empty", "nonempty")],
      text: "",
    },
  ])

  let eval_ids = fn(raw_sel : String) -> Array[Int32] raise {
    match @selector.match_selector(tree, must_parse(raw_sel), None, 10_000) {
      Ok(r) => r.matched_node_ids
      Err(e) => abort(e.message)
    }
  }

  // Deterministic ascending node.id output even though node 10 precedes node 2 in snapshot
  @test.assert_eq(eval_ids("Node"), [2, 10])

  // Missing attribute ALWAYS evaluates to false, including `!=`
  @test.assert_eq(eval_ids("Node[missing!=0]"), [])
  @test.assert_eq(eval_ids("Node[missing==0]"), [])
  @test.assert_eq(eval_ids("Node[missing=\"\"]"), [])
  @test.assert_eq(eval_ids("Node[missing=false]"), [])
  @test.assert_eq(eval_ids("Node[missing^=\"a\"]"), [])
  @test.assert_eq(eval_ids("Node[missing$=\"a\"]"), [])
  @test.assert_eq(eval_ids("Node[missing*=\"a\"]"), [])
  @test.assert_eq(eval_ids("Node[flag_t=true]"), [10])
  @test.assert_eq(eval_ids("Node[flag_f=false]"), [10])
  // Raw matching without normalization: "TRUE" != true
  @test.assert_eq(eval_ids("Node[flag_upper=true]"), [])

  // Empty string rules: ="" matches only "", while ^="", $="", *="" ALWAYS return false
  @test.assert_eq(eval_ids("Node[empty=\"\"]"), [10])
  @test.assert_eq(eval_ids("Node[empty^=\"\"]"), [])
  @test.assert_eq(eval_ids("Node[empty$=\"\"]"), [])
  @test.assert_eq(eval_ids("Node[empty*=\"\"]"), [])
  @test.assert_eq(eval_ids("Node[text^=\"\"]"), [])
  @test.assert_eq(eval_ids("Node[text$=\"\"]"), [])
  @test.assert_eq(eval_ids("Node[text*=\"\"]"), [])

  // Non-empty prefix / suffix / contains & escape sequences
  @test.assert_eq(eval_ids("Node[text^=\"alpha_\"]"), [10])
  @test.assert_eq(eval_ids("Node[text$=\"_gamma\"]"), [10])
  @test.assert_eq(eval_ids("Node[text*=\"_beta_\"]"), [10])
  @test.assert_eq(eval_ids("Node[esc=\"a\\\"b\\\\c\"]"), [10])

  // Strict Int32 comparisons and boundaries
  @test.assert_eq(eval_ids("Node[num_pos>10]"), [10])
  @test.assert_eq(eval_ids("Node[num_pos>=10]"), [2, 10])
  @test.assert_eq(eval_ids("Node[num_pos<=10]"), [2])
  @test.assert_eq(eval_ids("Node[num_pos<42]"), [2])
  @test.assert_eq(eval_ids("Node[num_pos!=10]"), [10])
  @test.assert_eq(eval_ids("Node[num_zero==0]"), [10])
  @test.assert_eq(eval_ids("Node[num_min==-2147483648]"), [10])
  @test.assert_eq(eval_ids("Node[num_min<-2147483647]"), [10])
  @test.assert_eq(eval_ids("Node[num_max==2147483647]"), [10])
  @test.assert_eq(eval_ids("Node[num_max>2147483646]"), [10])

  // Non-strict Int32 attribute strings return false for ALL numeric ops, including `!=`
  @test.assert_eq(eval_ids("Node[num_pad==42]"), [])
  @test.assert_eq(eval_ids("Node[num_pad!=0]"), [])
  @test.assert_eq(eval_ids("Node[num_plus==42]"), [])
  @test.assert_eq(eval_ids("Node[num_space==42]"), [])
  @test.assert_eq(eval_ids("Node[num_overflow!=0]"), [])
  @test.assert_eq(eval_ids("Node[num_nan!=0]"), [])
}

///|
test "Android View Tree snapshot (items: []) and target_ancestor_type resolution & fallback" {
  // Simulates an Android accessibility snapshot with nested FrameLayout cards and ad close TextViews
  let tree = must_index([
    { id: 100, parent_id: -1, node_type: "RecyclerView", attrs: [], text: "", },
    {
      id: 20,
      parent_id: 100,
      node_type: "FrameLayout",
      attrs: [("android:id", "card_outer")],
      text: "",
    },
    {
      id: 21,
      parent_id: 20,
      node_type: "FrameLayout",
      attrs: [("android:id", "card_inner")],
      text: "",
    },
    {
      id: 22,
      parent_id: 21,
      node_type: "TextView",
      attrs: [("clickable", "true"), ("label", "关闭广告")],
      text: "关闭广告",
    },
    {
      id: 23,
      parent_id: 21,
      node_type: "TextView",
      attrs: [("clickable", "true"), ("label", "关闭此条")],
      text: "关闭此条",
    },
    { id: 10, parent_id: 100, node_type: "LinearLayout", attrs: [], text: "", },
    {
      id: 11,
      parent_id: 10,
      node_type: "TextView",
      attrs: [("clickable", "true"), ("label", "关闭弹窗")],
      text: "关闭弹窗",
    },
  ])

  let sel = must_parse(
    "RecyclerView TextView[clickable=true][label^=\"关闭\"]",
  )

  // Nearest matching ancestor ("FrameLayout"):
  // - node 22 & 23 both hit nearest FrameLayout 21 (NOT outer 20), deduplicated -> 21
  // - node 11 has NO FrameLayout ancestor -> falls back to self (11)
  // Sorted ascending: matched = [11, 22, 23], targets = [11, 21]
  let r1 = match
    @selector.match_selector(tree, sel, Some("FrameLayout"), 10_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(r1.matched_node_ids, [11, 22, 23])
  @test.assert_eq(r1.target_node_ids, [11, 21])

  // Self-inclusive target_ancestor_type ("TextView") resolves directly to self
  let r2 = match @selector.match_selector(tree, sel, Some("TextView"), 10_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(r2.target_node_ids, [11, 22, 23])

  // Non-existent target_ancestor_type falls back to self for all matched nodes
  let r3 = match
    @selector.match_selector(tree, sel, Some("NoSuchContainer"), 10_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(r3.target_node_ids, [11, 22, 23])
}

///|
test "anti-backtracking NFA memoization guarantees linear O(N * k) steps and enforces E_STEP_BUDGET" {
  // 1. Deep repeating A -> B -> C -> D chain of 120 nodes (depth 120 <= 128)
  let repeat_nodes : Array[@types.UiNode] = []
  let types = ["A", "B", "C", "D"]
  for i in 0..<120 {
    repeat_nodes.push({
      id: i,
      parent_id: if i == 0 {
        -1
      } else {
        i - 1
      },
      node_type: types[i % 4],
      attrs: [],
      text: "",
    })
  }
  let repeat_tree = must_index(repeat_nodes)
  let abcd = must_parse("A B C D")
  let repeat_res = match
    @selector.match_selector(repeat_tree, abcd, None, 2_000_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  // Every D node (3, 7, 11, ..., 119 -> 30 nodes) matches
  @test.assert_eq(repeat_res.matched_node_ids.length(), 30)
  @test.assert_eq(repeat_res.matched_node_ids[0], 3)
  @test.assert_eq(repeat_res.matched_node_ids[29], 119)
  // Theoretical upper bound with memo + anc_memo is N * (2*k - 1) = 120 * 7 = 840
  assert_true(
    repeat_res.steps_used <= 840,
    msg="expected O(N*k) steps <= 840, got \{repeat_res.steps_used}",
  )

  // 2. Adversarial fail-at-root chain: 8 stages `A[hit="1"] B C D E F G H`
  // 15 A's (none has hit="1") -> 15 B's -> ... -> 15 H's (120 nodes, depth 120).
  // Naive backtracking takes 15^8 = 2,562,890,625 steps; NFA memoization takes <= 120 * 15 = 1,800 steps.
  let adv_nodes : Array[@types.UiNode] = []
  let stage_names = ["A", "B", "C", "D", "E", "F", "G", "H"]
  for i in 0..<120 {
    let bucket = i / 15
    adv_nodes.push({
      id: i,
      parent_id: if i == 0 {
        -1
      } else {
        i - 1
      },
      node_type: stage_names[bucket],
      attrs: [],
      text: "",
    })
  }
  let adv_tree = must_index(adv_nodes)
  let adv_sel = must_parse("A[hit=\"1\"] B C D E F G H")
  let adv_res = match
    @selector.match_selector(adv_tree, adv_sel, None, 2_000_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(adv_res.matched_node_ids, [])
  assert_true(
    adv_res.steps_used <= 1800,
    msg="expected <= 1800 steps, got \{adv_res.steps_used}",
  )

  // 3. Exact StepBudget boundary check:
  // Passing max_steps = adv_res.steps_used succeeds; adv_res.steps_used - 1 aborts with E_STEP_BUDGET.
  let exact_ok = @selector.match_selector(
    adv_tree,
    adv_sel,
    None,
    adv_res.steps_used,
  )
  assert_true(exact_ok is Ok(_), msg="exact budget must succeed")

  match
    @selector.match_selector(adv_tree, adv_sel, None, adv_res.steps_used - 1) {
    Ok(_) => assert_true(false, msg="budget - 1 must abort with E_STEP_BUDGET")
    Err(err) => {
      @test.assert_eq(err.code, @types.ErrorCode::StepBudget)
      @test.assert_eq(err.code.code(), "E_STEP_BUDGET")
    }
  }
}

///|
test "mixed combinators, wildcards, emoji attributes, unordered child-before-root snapshots, and 5000-deep stack safety" {
  // Child appears before root in snapshot, sparse Int32::MAX id, emoji attrs, mixed `A B > C` and `*`
  let tree = must_index([
    {
      id: 2147483647,
      parent_id: 20,
      node_type: "C",
      attrs: [("tag", "🔥推广🔥"), ("k", "a\"b\\c")],
      text: "",
    },
    {
      id: 60,
      parent_id: 50,
      node_type: "C",
      attrs: [("tag", "🔥")],
      text: "",
    },
    { id: 50, parent_id: 40, node_type: "Y", attrs: [], text: "", },
    { id: 40, parent_id: 500, node_type: "B", attrs: [], text: "", },
    { id: 20, parent_id: 10, node_type: "B", attrs: [], text: "", },
    { id: 10, parent_id: 500, node_type: "X", attrs: [], text: "", },
    { id: 500, parent_id: -1, node_type: "A", attrs: [], text: "", },
  ])
  @test.assert_eq(tree.depth_of(500), Some(1))
  @test.assert_eq(tree.depth_of(2147483647), Some(4))
  @test.assert_eq(@selector.is_in_subtree(tree, 500, 2147483647), true)
  @test.assert_eq(@selector.is_in_subtree(tree, 40, 2147483647), false)

  // `A B > C`: matches 2147483647 (parent B(20) under A(500)), rejects 60 (parent is Y(50), not B)
  let r_mixed = match
    @selector.match_selector(
      tree,
      must_parse(
        "A B > C[k=\"a\\\"b\\\\c\"][tag^=\"🔥\"][tag*=\"推广\"][tag$=\"🔥\"]",
      ),
      Some("A"),
      10_000,
    ) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(r_mixed.matched_node_ids, [2147483647])
  @test.assert_eq(r_mixed.target_node_ids, [500])

  // Wildcard tail `* > * > C` matches both 60 and 2147483647 in ascending id order
  let r_wild = match
    @selector.match_selector(tree, must_parse("* > * > *"), None, 10_000) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(r_wild.matched_node_ids, [20, 50, 60, 2147483647])

  // Deep 5,000-node chain with custom max_depth=5000 verifies non-recursive DFS and ancestor loop
  let deep_limits = { ..@types.Limits::new(), max_depth: 5000, }
  let deep_nodes : Array[@types.UiNode] = []
  for i in 0..<5000 {
    deep_nodes.push({
      id: i,
      parent_id: if i == 0 {
        -1
      } else {
        i - 1
      },
      node_type: if i == 0 {
        "Root"
      } else if i == 4999 {
        "Leaf"
      } else {
        "Mid"
      },
      attrs: [],
      text: "",
    })
  }
  let deep_tree = must_index(deep_nodes, limits=deep_limits)
  let deep_res = match
    @selector.match_selector(
      deep_tree,
      must_parse("Root Mid Leaf"),
      Some("Root"),
      2_000_000,
    ) {
    Ok(r) => r
    Err(e) => abort(e.message)
  }
  @test.assert_eq(deep_res.matched_node_ids, [4999])
  @test.assert_eq(deep_res.target_node_ids, [0])
}
