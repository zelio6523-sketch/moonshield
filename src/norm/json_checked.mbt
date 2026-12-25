///|
/// Prechecks a raw JSON document and parses it with duplicate keys rejected.
pub fn parse_json_checked(
  raw : String,
  max_bytes : Int32,
  max_depth : Int32,
) -> Result[@json.Json, @types.ShieldError] {
  match precheck_json_raw(raw, max_bytes, max_depth) {
    Err(error) => Err(error)
    Ok(_) => {
      let parsed = @json.parse(raw, reject_duplicate_keys=true) catch {
        error =>
          return Err(
            @types.ShieldError::new(
              @types.ErrorCode::JsonParse,
              error.to_string(),
              "",
            ),
          )
      }
      Ok(parsed)
    }
  }
}
