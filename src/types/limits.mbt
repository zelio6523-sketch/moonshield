///|
/// Input and evaluation limits shared by the v1 pipeline.
#derive(Eq, @debug.Debug)
pub(all) struct Limits {
  max_input_bytes : Int32
  max_nodes : Int32
  max_depth : Int32
  max_items : Int32
  max_rules : Int32
  max_patterns_per_rule : Int32
  max_total_patterns : Int32
  max_steps : Int32
  max_text_codepoints : Int32
  max_output_bytes : Int32
}

///|
/// Returns the default v1 limits.
pub fn Limits::new() -> Limits {
  {
    max_input_bytes: 2_097_152,
    max_nodes: 20_000,
    max_depth: 128,
    max_items: 2_000,
    max_rules: 500,
    max_patterns_per_rule: 100,
    max_total_patterns: 2_000,
    max_steps: 2_000_000,
    max_text_codepoints: 4_096,
    max_output_bytes: 1_048_576,
  }
}

///|
/// Default implementation backed by {@link Limits::new}.
pub impl Default for Limits with fn default() {
  Limits::new()
}
