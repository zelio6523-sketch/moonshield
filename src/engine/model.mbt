///|
priv struct SelectorSpec {
  rule_id : String
  compiled : @selector.CompiledSelector
  target_ancestor_type : String?
}

///|
priv struct AuthorSpec {
  rule_id : String
  value : String
}

///|
priv struct KeywordSpec {
  rule_id : String
  value : String
  fields : Array[String]
}

///|
priv struct RuleGroup {
  selectors : Array[SelectorSpec]
  authors : Array[AuthorSpec]
  keywords : Array[KeywordSpec]
}

///|
priv enum ScoringKind {
  KeywordGroup(Array[String])
  NgramRepeat(Int32, Int32, Int32)
}

///|
priv struct ScoringSpec {
  rule_id : String
  weight : Int32
  cap : Int32
  fields : Array[String]
  kind : ScoringKind
}

///|
priv struct Ruleset {
  active : Bool
  fold_threshold : Int32
  limits : @types.Limits
  strip_custom_chars : String
  whitelist : RuleGroup
  hard_block : RuleGroup
  scoring_rules : Array[ScoringSpec]
  rule_count : Int32
  pattern_count : Int32
}

///|
priv struct FieldText {
  raw : String
  norm : @norm.NormalizedText
}

///|
priv struct ItemData {
  item_id : String
  node_id : Int32
  title : FieldText
  caption : FieldText
  author : FieldText
  tags : Array[FieldText]
  node_text : FieldText
  truncated : Bool
}

///|
priv struct ParsedInput {
  tree : @selector.IndexedTree
  items : Array[ItemData]
  truncated_fields : Int32
}

///|
priv struct Reason {
  rule_id : String
  category : String
  delta : Int32
  capped : Bool
  field : String?
  evidence : String
  orig_span : (Int32, Int32)?
}

///|
priv struct ItemDecision {
  item_id : String
  node_id : Int32
  action : String
  whitelist_matched : Bool
  hard_block_matched : Bool
  risk_score : Int32
  truncated : Bool
  reasons : Array[Reason]
}

///|
priv struct TreeMatch {
  rule_id : String
  category : String
  matched_node_ids : Array[Int32]
  target_node_ids : Array[Int32]
}

///|
priv struct EvalStats {
  nodes_visited : Int32
  selector_steps : Int32
  scoring_steps : Int32
  truncated_fields : Int32
}

///|
priv struct EvalState {
  limits : @types.Limits
  mut selector_steps : Int32
  mut scoring_steps : Int32
}

///|
priv struct EvalResult {
  stats : EvalStats
  tree_matches : Array[TreeMatch]
  item_decisions : Array[ItemDecision]
}
