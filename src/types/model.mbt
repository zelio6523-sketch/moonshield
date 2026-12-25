///|
/// One ordered attribute pair. Attribute order is preserved in input snapshots.
pub type AttrPair = (String, String)

///|
/// One node in a web DOM or Android accessibility view snapshot.
#derive(Eq, @debug.Debug)
pub(all) struct UiNode {
  id : Int32
  parent_id : Int32
  node_type : String
  attrs : Array[AttrPair]
  text : String
}

///|
/// A flat node table whose parent links describe the tree.
#derive(Eq, @debug.Debug)
pub(all) struct UiTree {
  nodes : Array[UiNode]
}

///|
/// A selector rule with an optional anchor type for locating the target node.
#derive(Eq, @debug.Debug)
pub(all) struct SelectorRule {
  rule_id : String
  selector : String
  target_ancestor_type : String?
}
