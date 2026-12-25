///|
fn parse_error(message : String) -> @types.ShieldError {
  @types.ShieldError::new(@types.ErrorCode::JsonParse, message, "")
}

///|
fn input_bytes_error(max_bytes : Int32) -> @types.ShieldError {
  @types.ShieldError::new(
    @types.ErrorCode::LimitInputBytes,
    "JSON input exceeds max_input_bytes (\{max_bytes})",
    "",
  )
}

///|
fn utf8_len_of(c : Char) -> Int32 {
  let cp = c.to_int()
  if cp < 0x80 {
    1
  } else if cp < 0x800 {
    2
  } else if cp < 0x10000 {
    3
  } else {
    4
  }
}

///|
fn hex_value(c : Char) -> Int32? {
  let cp = c.to_int()
  if cp >= 0x30 && cp <= 0x39 {
    Some(cp - 0x30)
  } else if cp >= 0x41 && cp <= 0x46 {
    Some(cp - 0x41 + 10)
  } else if cp >= 0x61 && cp <= 0x66 {
    Some(cp - 0x61 + 10)
  } else {
    None
  }
}

///|
fn parse_hex4(chars : Array[Char], start : Int32) -> Int32? {
  if start < 0 || start + 4 > chars.length() {
    return None
  }
  let mut value = 0
  for i in start..<(start + 4) {
    match hex_value(chars[i]) {
      Some(digit) => value = value * 16 + digit
      None => return None
    }
  }
  Some(value)
}

///|
fn is_simple_escape(c : Char) -> Bool {
  c == '"' ||
  c == '\\' ||
  c == '/' ||
  c == 'b' ||
  c == 'f' ||
  c == 'n' ||
  c == 'r' ||
  c == 't'
}

///|
/// Default nesting-depth cap for raw JSON documents.
pub const DEFAULT_MAX_JSON_DEPTH : Int32 = 64

///|
/// Scans raw JSON without recursion before handing it to a parser.
///
/// It enforces the UTF-8 byte budget, nesting depth, unescaped control
/// character rejection, and paired UTF-16 surrogate escapes. Duplicate object
/// keys are rejected by `parse_json_checked` through the JSON parser option.
pub fn precheck_json_raw(
  raw : String,
  max_bytes : Int32,
  max_depth : Int32,
) -> Result[Unit, @types.ShieldError] {
  if max_bytes < 0 {
    return Err(input_bytes_error(max_bytes))
  }
  // UTF-8 byte length is never smaller than the UTF-16 code-unit length, so
  // this rejects obviously oversized inputs before materializing the char array.
  if raw.length() > max_bytes {
    return Err(input_bytes_error(max_bytes))
  }
  let chars = raw.to_array()
  let len = chars.length()
  let mut byte_count = 0
  let mut depth = 0
  let mut in_string = false
  let mut i = 0
  while i < len {
    let c = chars[i]
    let cp = c.to_int()
    byte_count = byte_count + utf8_len_of(c)
    if byte_count > max_bytes {
      return Err(input_bytes_error(max_bytes))
    }
    if in_string {
      if c == '"' {
        in_string = false
        i = i + 1
        continue
      }
      if c == '\\' {
        let esc_idx = i + 1
        if esc_idx >= len {
          return Err(parse_error("Unterminated escape sequence in JSON string"))
        }
        let esc = chars[esc_idx]
        if esc == 'u' {
          let code = match parse_hex4(chars, esc_idx + 1) {
            Some(value) => value
            None => return Err(parse_error("Invalid \\u escape in JSON string"))
          }
          if code >= 0xD800 && code <= 0xDBFF {
            let second = esc_idx + 5
            if second + 5 >= len {
              return Err(
                parse_error("Lone high surrogate escape in JSON string"),
              )
            }
            if chars[second] != '\\' || chars[second + 1] != 'u' {
              return Err(
                parse_error("Lone high surrogate escape in JSON string"),
              )
            }
            let low = match parse_hex4(chars, second + 2) {
              Some(value) => value
              None =>
                return Err(
                  parse_error("Invalid low surrogate escape in JSON string"),
                )
            }
            if low < 0xDC00 || low > 0xDFFF {
              return Err(
                parse_error(
                  "High surrogate escape is not followed by a low surrogate",
                ),
              )
            }
            let next_i = second + 6
            byte_count = byte_count + (next_i - i - 1)
            i = next_i
            continue
          } else if code >= 0xDC00 && code <= 0xDFFF {
            return Err(parse_error("Lone low surrogate escape in JSON string"))
          } else {
            let next_i = esc_idx + 5
            byte_count = byte_count + (next_i - i - 1)
            i = next_i
            continue
          }
        } else if is_simple_escape(esc) {
          let next_i = esc_idx + 1
          byte_count = byte_count + (next_i - i - 1)
          i = next_i
          continue
        } else {
          return Err(parse_error("Invalid escape in JSON string"))
        }
      }
      if cp < 0x20 {
        return Err(parse_error("Unescaped control character in JSON string"))
      }
      if cp >= 0xD800 && cp <= 0xDFFF {
        return Err(parse_error("Lone UTF-16 surrogate in JSON string"))
      }
      i = i + 1
    } else if c == '"' {
      in_string = true
      i = i + 1
    } else if c == '{' || c == '[' {
      depth = depth + 1
      if depth > max_depth {
        return Err(parse_error("JSON nesting depth exceeds limit"))
      }
      i = i + 1
    } else if c == '}' || c == ']' {
      if depth > 0 {
        depth = depth - 1
      }
      i = i + 1
    } else {
      if cp < 0x20 && c != '\t' && c != '\n' && c != '\r' {
        return Err(parse_error("Unescaped control character in JSON"))
      }
      i = i + 1
    }
  }
  if in_string {
    return Err(parse_error("Unterminated JSON string"))
  }
  Ok(())
}
