///|
/// JS-facing wrapper for ruleset validation.
#export_name("validate_ruleset")
pub fn validate_ruleset(ruleset_json : String) -> String {
  @moonshield.validate_ruleset(ruleset_json)
}

///|
/// JS-facing wrapper for evaluation.
#export_name("evaluate")
pub fn evaluate(ruleset_json : String, input_json : String) -> String {
  @moonshield.evaluate(ruleset_json, input_json)
}
