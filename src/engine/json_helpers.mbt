///|
fn schema_field_error(path : String, message : String) -> @types.ShieldError {
  @types.ShieldError::new(@types.ErrorCode::SchemaField, message, path)
}

///|
fn schema_version_error(path : String) -> @types.ShieldError {
  @types.ShieldError::new(
    @types.ErrorCode::SchemaVersion,
    "schema_version must be \"1.0\"",
    path,
  )
}

///|
fn limit_input_bytes_error() -> @types.ShieldError {
  @types.ShieldError::new(
    @types.ErrorCode::LimitInputBytes,
    "Combined JSON input exceeds max_input_bytes",
    "",
  )
}

///|
fn step_budget_error() -> @types.ShieldError {
  @types.ShieldError::new(
    @types.ErrorCode::StepBudget,
    "Evaluation exceeded max_steps",
    "",
  )
}

///|
fn result_size_error() -> @types.ShieldError {
  @types.ShieldError::new(
    @types.ErrorCode::ResultSize,
    "Serialized result exceeds max_output_bytes",
    "",
  )
}

///|
fn join_path(prefix : String, key : String) -> String {
  if prefix.is_empty() {
    key
  } else {
    prefix + "." + key
  }
}

///|
fn index_path(prefix : String, index : Int32) -> String {
  prefix + "[" + index.to_string() + "]"
}

///|
fn utf8_byte_len(raw : String) -> Int32 {
  let mut bytes = 0
  for c in raw {
    let cp = c.to_int()
    if cp < 0x80 {
      bytes = bytes + 1
    } else if cp < 0x800 {
      bytes = bytes + 2
    } else if cp < 0x10000 {
      bytes = bytes + 3
    } else {
      bytes = bytes + 4
    }
  }
  bytes
}

///|
fn as_json_object(
  value : @json.Json,
  path : String,
) -> Result[Map[String, @json.Json], @types.ShieldError] {
  match value {
    @json.Json::Object(map) => Ok(map)
    _ => Err(schema_field_error(path, "Expected a JSON object at \{path}"))
  }
}

///|
fn as_json_array(
  value : @json.Json,
  path : String,
) -> Result[Array[@json.Json], @types.ShieldError] {
  match value {
    @json.Json::Array(items) => Ok(items)
    _ => Err(schema_field_error(path, "Expected a JSON array at \{path}"))
  }
}

///|
fn as_json_string(
  value : @json.Json,
  path : String,
) -> Result[String, @types.ShieldError] {
  match value {
    @json.Json::String(text) => Ok(text)
    _ => Err(schema_field_error(path, "Expected a string at \{path}"))
  }
}

///|
fn as_json_int32(
  value : @json.Json,
  path : String,
) -> Result[Int32, @types.ShieldError] {
  match value {
    @json.Json::Number(number, ..) =>
      if number == number.floor() &&
        number >= -2147483648.0 &&
        number <= 2147483647.0 {
        Ok(number.to_int())
      } else {
        Err(schema_field_error(path, "Expected an Int32 integer at \{path}"))
      }
    _ => Err(schema_field_error(path, "Expected an integer at \{path}"))
  }
}

///|
fn required_field(
  obj : Map[String, @json.Json],
  key : String,
  path : String,
) -> Result[@json.Json, @types.ShieldError] {
  match obj.get(key) {
    Some(value) => Ok(value)
    None =>
      Err(
        schema_field_error(
          join_path(path, key),
          "Missing required field '\{key}'",
        ),
      )
  }
}

///|
fn required_string_field(
  obj : Map[String, @json.Json],
  key : String,
  path : String,
) -> Result[String, @types.ShieldError] {
  let field_path = join_path(path, key)
  match required_field(obj, key, path) {
    Ok(value) => as_json_string(value, field_path)
    Err(error) => Err(error)
  }
}

///|
fn required_int_field(
  obj : Map[String, @json.Json],
  key : String,
  path : String,
) -> Result[Int32, @types.ShieldError] {
  let field_path = join_path(path, key)
  match required_field(obj, key, path) {
    Ok(value) => as_json_int32(value, field_path)
    Err(error) => Err(error)
  }
}

///|
fn optional_string_field(
  obj : Map[String, @json.Json],
  key : String,
  path : String,
) -> Result[String?, @types.ShieldError] {
  match obj.get(key) {
    None => Ok(None)
    Some(@json.Json::Null) => Ok(None)
    Some(@json.Json::String(text)) => Ok(Some(text))
    Some(_) =>
      Err(
        schema_field_error(
          join_path(path, key),
          "Expected a string or null for '\{key}'",
        ),
      )
  }
}

///|
fn is_allowed_field(name : String) -> Bool {
  name == "title" ||
  name == "caption" ||
  name == "author" ||
  name == "tags" ||
  name == "node_text"
}

///|
fn parse_field_list(
  obj : Map[String, @json.Json],
  path : String,
  default_fields : Array[String],
) -> Result[Array[String], @types.ShieldError] {
  match obj.get("fields") {
    None => Ok(default_fields)
    Some(@json.Json::Null) =>
      Err(
        schema_field_error(
          join_path(path, "fields"),
          "fields must be an array of strings",
        ),
      )
    Some(@json.Json::Array(values)) => {
      let fields : Array[String] = []
      for i in 0..<values.length() {
        let field_path = index_path(join_path(path, "fields"), i)
        let name = match as_json_string(values[i], field_path) {
          Ok(v) => v
          Err(error) => return Err(error)
        }
        if !is_allowed_field(name) {
          return Err(
            schema_field_error(field_path, "Unsupported field name '\{name}'"),
          )
        }
        fields.push(name)
      }
      Ok(fields)
    }
    Some(_) =>
      Err(
        schema_field_error(
          join_path(path, "fields"),
          "fields must be an array of strings",
        ),
      )
  }
}
