///|
test "root package re-exports the public API" {
  let ruleset =
    #|{
    #|  "schema_version": "1.0",
    #|  "whitelist": { "selectors": [], "authors": [], "keywords": [] },
    #|  "hard_block": { "selectors": [], "authors": [], "keywords": [] },
    #|  "scoring_rules": []
    #|}
  let summary = @moonshield.validate_ruleset(ruleset)
  assert_true(
    summary.has_prefix("{\"ok\":true,"),
    msg="validate_ruleset must be re-exported from the root package",
  )
  let input =
    #|{
    #|  "schema_version": "1.0",
    #|  "nodes": [
    #|    { "id": 0, "parent_id": -1, "node_type": "Card", "attrs": [], "text": "" }
    #|  ],
    #|  "items": []
    #|}
  let result = @moonshield.evaluate(ruleset, input)
  assert_true(
    result.has_prefix("{\"ok\":true,"),
    msg="evaluate must be re-exported from the root package",
  )
}
