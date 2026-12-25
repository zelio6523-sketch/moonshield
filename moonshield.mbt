///|
pub fn validate_ruleset(ruleset_json : String) -> String {
  @engine.validate_ruleset(ruleset_json)
}

///|
pub fn evaluate(ruleset_json : String, input_json : String) -> String {
  @engine.evaluate(ruleset_json, input_json)
}
