///|
/// Machine-readable error codes defined by the MoonShield v1 contract.
#warnings("-unused_constructor")
#derive(Eq, @debug.Debug)
pub(all) enum ErrorCode {
  LimitInputBytes
  JsonParse
  SchemaVersion
  SchemaField
  DuplicateRuleId
  DuplicateNodeId
  DuplicateItemId
  DuplicateAttr
  InvalidTree
  InvalidNodeRef
  SelectorSyntax
  LimitNodes
  LimitDepth
  LimitItems
  LimitRules
  LimitPatterns
  StepBudget
  ResultSize
}

///|
/// Returns the stable wire spelling of an error code.
pub fn ErrorCode::code(self : ErrorCode) -> String {
  match self {
    ErrorCode::LimitInputBytes => "E_LIMIT_INPUT_BYTES"
    ErrorCode::JsonParse => "E_JSON_PARSE"
    ErrorCode::SchemaVersion => "E_SCHEMA_VERSION"
    ErrorCode::SchemaField => "E_SCHEMA_FIELD"
    ErrorCode::DuplicateRuleId => "E_DUPLICATE_RULE_ID"
    ErrorCode::DuplicateNodeId => "E_DUPLICATE_NODE_ID"
    ErrorCode::DuplicateItemId => "E_DUPLICATE_ITEM_ID"
    ErrorCode::DuplicateAttr => "E_DUPLICATE_ATTR"
    ErrorCode::InvalidTree => "E_INVALID_TREE"
    ErrorCode::InvalidNodeRef => "E_INVALID_NODE_REF"
    ErrorCode::SelectorSyntax => "E_SELECTOR_SYNTAX"
    ErrorCode::LimitNodes => "E_LIMIT_NODES"
    ErrorCode::LimitDepth => "E_LIMIT_DEPTH"
    ErrorCode::LimitItems => "E_LIMIT_ITEMS"
    ErrorCode::LimitRules => "E_LIMIT_RULES"
    ErrorCode::LimitPatterns => "E_LIMIT_PATTERNS"
    ErrorCode::StepBudget => "E_STEP_BUDGET"
    ErrorCode::ResultSize => "E_RESULT_SIZE"
  }
}

///|
/// A structured error that can be emitted by every public entry point.
#derive(Eq, @debug.Debug)
pub(all) struct ShieldError {
  code : ErrorCode
  message : String
  path : String
  line : Int32?
  col : Int32?
}

///|
/// Creates an error without source-position information.
pub fn ShieldError::new(
  code : ErrorCode,
  message : String,
  path : String,
) -> ShieldError {
  { code, message, path, line: None, col: None, }
}

///|
/// Creates an error with 1-based line and column information.
pub fn ShieldError::at(
  code : ErrorCode,
  message : String,
  path : String,
  line : Int32,
  col : Int32,
) -> ShieldError {
  { code, message, path, line: Some(line), col: Some(col), }
}

///|
fn hex_digit(n : Int32) -> Char {
  let cp = if n < 10 { 0x30 + n } else { 0x61 + n - 10 }
  match cp.to_char() {
    Some(c) => c
    None => '?'
  }
}

///|
fn write_json_string(out : StringBuilder, text : String) -> Unit {
  out.write_char('"')
  for c in text {
    let cp = c.to_int()
    if c == '"' {
      out.write_string("\\\"")
    } else if c == '\\' {
      out.write_string("\\\\")
    } else if cp == 0x08 {
      out.write_string("\\b")
    } else if cp == 0x0C {
      out.write_string("\\f")
    } else if cp == 0x0A {
      out.write_string("\\n")
    } else if cp == 0x0D {
      out.write_string("\\r")
    } else if cp == 0x09 {
      out.write_string("\\t")
    } else if cp < 0x20 {
      out.write_string("\\u00")
      out.write_char(hex_digit((cp >> 4) & 0xF))
      out.write_char(hex_digit(cp & 0xF))
    } else {
      out.write_char(c)
    }
  }
  out.write_char('"')
}

///|
/// Serializes the error payload in the canonical compact JSON field order.
pub fn error_to_json(error : ShieldError) -> String {
  let out = StringBuilder()
  out.write_string("{\"code\":")
  write_json_string(out, error.code.code())
  out.write_string(",\"message\":")
  write_json_string(out, error.message)
  out.write_string(",\"path\":")
  write_json_string(out, error.path)
  match error.line {
    Some(line) => {
      out.write_string(",\"line\":")
      out.write_string(line.to_string())
    }
    None => ()
  }
  match error.col {
    Some(col) => {
      out.write_string(",\"col\":")
      out.write_string(col.to_string())
    }
    None => ()
  }
  out.write_string("}")
  out.to_string()
}

///|
/// Wraps `error_to_json` in the canonical v1 error response envelope.
pub fn error_response_to_json(error : ShieldError) -> String {
  let out = StringBuilder()
  out.write_string("{\"ok\":false,\"schema_version\":\"1.0\",\"error\":")
  out.write_string(error_to_json(error))
  out.write_string("}")
  out.to_string()
}
