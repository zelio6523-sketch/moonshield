///|
/// Maximum number of segments permitted in a single selector.
pub const MAX_SELECTOR_SEGMENTS : Int32 = 16

///|
/// Maximum number of attribute predicates permitted on a single segment.
pub const MAX_SEGMENT_PREDS : Int32 = 16

///|
/// Structural relationship between two adjacent selector segments.
#derive(Eq, @debug.Debug)
pub(all) enum Combinator {
  /// Direct parent-child combinator (`>`).
  Child
  /// Arbitrary ancestor-descendant combinator (ASCII space or tab).
  Descendant
}

///|
/// Node-type constraint at the head of a selector segment.
#derive(Eq, @debug.Debug)
pub(all) enum TypeMatcher {
  /// Universal wildcard (`*`).
  Any
  /// Exact case-sensitive node type identifier.
  TypeName(String)
}

///|
/// Strict 32-bit signed integer comparison operators.
#derive(Eq, @debug.Debug)
pub(all) enum IntOp {
  Eq
  Ne
  Ge
  Le
  Gt
  Lt
}

///|
/// Typed attribute predicate operation and right-hand literal value.
#derive(Eq, @debug.Debug)
pub(all) enum PredValue {
  StrEq(String)
  StrStartsWith(String)
  StrEndsWith(String)
  StrContains(String)
  BoolEq(Bool)
  IntCmp(IntOp, Int32)
}

///|
/// One `[attr op value]` predicate attached to a segment.
#derive(Eq, @debug.Debug)
pub(all) struct AttrPred {
  name : String
  pred : PredValue
}

///|
/// One selector stage consisting of a type matcher and up to 16 predicates.
#derive(Eq, @debug.Debug)
pub(all) struct Segment {
  type_matcher : TypeMatcher
  preds : Array[AttrPred]
}

///|
/// A validated, compiled multi-stage selector.
///
/// `segments` is non-empty (`1..=16`), and `combinators` has length
/// `segments.length() - 1`, where `combinators[s - 1]` links stage `s - 1`
/// to stage `s`.
#derive(Eq, @debug.Debug)
pub(all) struct CompiledSelector {
  segments : Array[Segment]
  combinators : Array[Combinator]
}
