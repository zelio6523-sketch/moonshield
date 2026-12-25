///|
priv enum RawOp {
  Eq
  StartsWith
  EndsWith
  Contains
  IntEq
  IntNe
  IntGe
  IntLe
  IntGt
  IntLt
}

///|
priv enum RawLiteral {
  Quoted(String)
  Boolean(Bool)
  Integer(Int32)
}

///|
fn is_sp(c : Char) -> Bool {
  c == ' ' || c == '\t'
}

///|
fn is_ident_start(c : Char) -> Bool {
  (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || c == '_'
}

///|
fn is_ident_cont(c : Char) -> Bool {
  is_ident_start(c) || (c >= '0' && c <= '9') || c == '-'
}

///|
fn is_attr_cont(c : Char) -> Bool {
  is_ident_cont(c) || c == ':'
}

///|
fn is_unquoted_delimiter(c : Char) -> Bool {
  c == ' ' || c == '\t' || c == ']' || c == '\n' || c == '\r' || c == '"'
}

///|
fn pos_to_line_col(chars : Array[Char], target_pos : Int32) -> (Int32, Int32) {
  let len = chars.length()
  let end = if target_pos < 0 {
    0
  } else if target_pos > len {
    len
  } else {
    target_pos
  }
  let mut line = 1
  let mut col = 1
  let mut i = 0
  while i < end {
    let c = chars[i]
    if c == '\r' {
      if i + 1 < end && chars[i + 1] == '\n' {
        i = i + 2
      } else {
        i = i + 1
      }
      line = line + 1
      col = 1
    } else if c == '\n' {
      i = i + 1
      line = line + 1
      col = 1
    } else {
      i = i + 1
      col = col + 1
    }
  }
  (line, col)
}

///|
fn syntax_error(
  chars : Array[Char],
  pos : Int32,
  path : String,
  detail : String,
) -> @types.ShieldError {
  let (line, col) = pos_to_line_col(chars, pos)
  @types.ShieldError::at(
    @types.ErrorCode::SelectorSyntax,
    "\{detail} at line \{line}, col \{col}",
    path,
    line,
    col,
  )
}

///|
fn slice_chars(chars : Array[Char], start : Int32, end : Int32) -> String {
  let out = StringBuilder(capacity=end - start)
  for i in start..<end {
    out.write_char(chars[i])
  }
  out.to_string()
}

///|
fn parse_strict_int32_slice(
  chars : Array[Char],
  start : Int32,
  end : Int32,
) -> Int32? {
  let len = end - start
  if len <= 0 {
    return None
  }
  if len == 1 {
    let c = chars[start]
    if c >= '0' && c <= '9' {
      return Some(c.to_int() - 0x30)
    } else {
      return None
    }
  }
  if chars[start] == '0' {
    return None
  }
  let (neg, digit_start) = if chars[start] == '-' {
    (true, start + 1)
  } else {
    (false, start)
  }
  let digit_len = end - digit_start
  if digit_len <= 0 || digit_len > 10 {
    return None
  }
  let first = chars[digit_start]
  if first < '1' || first > '9' {
    return None
  }
  let mut acc : Int64 = 0L
  for i in digit_start..<end {
    let c = chars[i]
    if c < '0' || c > '9' {
      return None
    }
    acc = acc * 10L + (c.to_int() - 0x30).to_int64()
  }
  if neg {
    if acc > 2147483648L {
      None
    } else {
      Some((-acc).to_int())
    }
  } else if acc > 2147483647L {
    None
  } else {
    Some(acc.to_int())
  }
}

///|
/// Parses a strict Int32 decimal string according to the v1 contract.
///
/// Accepts `"0"` or an optional `"-"` followed by `[1-9][0-9]*` within
/// `[-2147483648, 2147483647]`. Leading zeros, `"-0"`, `"+"`, whitespace,
/// and out-of-range values return `None`.
pub fn parse_strict_int32(raw : String) -> Int32? {
  if raw.is_empty() || raw.length() > 11 {
    return None
  }
  let chars = raw.to_array()
  parse_strict_int32_slice(chars, 0, chars.length())
}

///|
fn skip_sp(chars : Array[Char], start : Int32) -> Int32 {
  let len = chars.length()
  let mut i = start
  while i < len && is_sp(chars[i]) {
    i = i + 1
  }
  i
}

///|
fn parse_type_matcher(
  chars : Array[Char],
  pos : Int32,
  path : String,
) -> Result[(TypeMatcher, Int32), @types.ShieldError] {
  let len = chars.length()
  if pos >= len {
    return Err(syntax_error(chars, pos, path, "Expected segment type name"))
  }
  let c = chars[pos]
  if c == '*' {
    return Ok((TypeMatcher::Any, pos + 1))
  }
  if !is_ident_start(c) {
    return Err(syntax_error(chars, pos, path, "Unexpected character '\{c}'"))
  }
  let mut end = pos + 1
  while end < len && is_ident_cont(chars[end]) {
    end = end + 1
  }
  Ok((TypeMatcher::TypeName(slice_chars(chars, pos, end)), end))
}

///|
fn parse_attr_name(
  chars : Array[Char],
  pos : Int32,
  path : String,
) -> Result[(String, Int32), @types.ShieldError] {
  let len = chars.length()
  if pos >= len {
    return Err(syntax_error(chars, pos, path, "Expected attribute name"))
  }
  let c = chars[pos]
  if !is_ident_start(c) {
    return Err(
      syntax_error(chars, pos, path, "Expected attribute name, found '\{c}'"),
    )
  }
  let mut end = pos + 1
  while end < len && is_attr_cont(chars[end]) {
    end = end + 1
  }
  Ok((slice_chars(chars, pos, end), end))
}

///|
fn parse_op(
  chars : Array[Char],
  pos : Int32,
  path : String,
) -> Result[(RawOp, Int32), @types.ShieldError] {
  let len = chars.length()
  if pos >= len {
    return Err(syntax_error(chars, pos, path, "Expected attribute operator"))
  }
  if pos + 1 < len {
    let c0 = chars[pos]
    let c1 = chars[pos + 1]
    if c0 == '=' && c1 == '=' {
      return Ok((RawOp::IntEq, pos + 2))
    }
    if c0 == '!' && c1 == '=' {
      return Ok((RawOp::IntNe, pos + 2))
    }
    if c0 == '>' && c1 == '=' {
      return Ok((RawOp::IntGe, pos + 2))
    }
    if c0 == '<' && c1 == '=' {
      return Ok((RawOp::IntLe, pos + 2))
    }
    if c0 == '^' && c1 == '=' {
      return Ok((RawOp::StartsWith, pos + 2))
    }
    if c0 == '$' && c1 == '=' {
      return Ok((RawOp::EndsWith, pos + 2))
    }
    if c0 == '*' && c1 == '=' {
      return Ok((RawOp::Contains, pos + 2))
    }
  }
  let c0 = chars[pos]
  if c0 == '=' {
    return Ok((RawOp::Eq, pos + 1))
  }
  if c0 == '>' {
    return Ok((RawOp::IntGt, pos + 1))
  }
  if c0 == '<' {
    return Ok((RawOp::IntLt, pos + 1))
  }
  Err(
    syntax_error(
      chars,
      pos,
      path,
      "Invalid attribute operator starting with '\{c0}'",
    ),
  )
}

///|
fn parse_quoted_str(
  chars : Array[Char],
  quote_pos : Int32,
  path : String,
) -> Result[(RawLiteral, Int32), @types.ShieldError] {
  let len = chars.length()
  let out = StringBuilder()
  let mut i = quote_pos + 1
  while i < len {
    let c = chars[i]
    if c == '"' {
      return Ok((RawLiteral::Quoted(out.to_string()), i + 1))
    }
    if c == '\n' || c == '\r' {
      return Err(
        syntax_error(chars, i, path, "Unescaped newline inside string literal"),
      )
    }
    if c == '\\' {
      if i + 1 >= len {
        return Err(syntax_error(chars, i, path, "Unterminated escape sequence"))
      }
      let esc = chars[i + 1]
      if esc == '"' || esc == '\\' {
        out.write_char(esc)
        i = i + 2
        continue
      } else {
        return Err(
          syntax_error(
            chars,
            i,
            path,
            "Invalid escape sequence '\\\{esc}' in string literal",
          ),
        )
      }
    }
    let cp = c.to_int()
    if cp >= 0xD800 && cp <= 0xDFFF {
      return Err(
        syntax_error(
          chars, i, path, "Lone surrogate is not a valid Unicode scalar",
        ),
      )
    }
    out.write_char(c)
    i = i + 1
  }
  Err(syntax_error(chars, quote_pos, path, "Unterminated string literal"))
}

///|
fn parse_literal(
  chars : Array[Char],
  pos : Int32,
  path : String,
) -> Result[(RawLiteral, Int32), @types.ShieldError] {
  let len = chars.length()
  if pos >= len {
    return Err(syntax_error(chars, pos, path, "Expected attribute value"))
  }
  if chars[pos] == '"' {
    return parse_quoted_str(chars, pos, path)
  }
  let mut end = pos
  while end < len && !is_unquoted_delimiter(chars[end]) {
    end = end + 1
  }
  if end == pos {
    return Err(
      syntax_error(
        chars,
        pos,
        path,
        "Expected attribute value before '\{chars[pos]}'",
      ),
    )
  }
  let token_len = end - pos
  if token_len == 4 &&
    chars[pos] == 't' &&
    chars[pos + 1] == 'r' &&
    chars[pos + 2] == 'u' &&
    chars[pos + 3] == 'e' {
    return Ok((RawLiteral::Boolean(true), end))
  }
  if token_len == 5 &&
    chars[pos] == 'f' &&
    chars[pos + 1] == 'a' &&
    chars[pos + 2] == 'l' &&
    chars[pos + 3] == 's' &&
    chars[pos + 4] == 'e' {
    return Ok((RawLiteral::Boolean(false), end))
  }
  match parse_strict_int32_slice(chars, pos, end) {
    Some(value) => Ok((RawLiteral::Integer(value), end))
    None =>
      Err(
        syntax_error(
          chars,
          pos,
          path,
          "Invalid literal '\{slice_chars(chars, pos, end)}'",
        ),
      )
  }
}

///|
fn bind_op_and_literal(
  chars : Array[Char],
  val_pos : Int32,
  path : String,
  op : RawOp,
  lit : RawLiteral,
) -> Result[PredValue, @types.ShieldError] {
  match (op, lit) {
    (RawOp::Eq, RawLiteral::Quoted(s)) => Ok(PredValue::StrEq(s))
    (RawOp::Eq, RawLiteral::Boolean(b)) => Ok(PredValue::BoolEq(b))
    (RawOp::Eq, RawLiteral::Integer(_)) =>
      Err(
        syntax_error(
          chars, val_pos, path, "Operator '=' only accepts quoted strings or booleans, not integer literals",
        ),
      )
    (RawOp::StartsWith, RawLiteral::Quoted(s)) =>
      Ok(PredValue::StrStartsWith(s))
    (RawOp::EndsWith, RawLiteral::Quoted(s)) => Ok(PredValue::StrEndsWith(s))
    (RawOp::Contains, RawLiteral::Quoted(s)) => Ok(PredValue::StrContains(s))
    (RawOp::StartsWith | RawOp::EndsWith | RawOp::Contains, _) =>
      Err(
        syntax_error(
          chars, val_pos, path, "Substring operators ('^=', '$=', '*=') require a quoted string literal",
        ),
      )
    (RawOp::IntEq, RawLiteral::Integer(n)) =>
      Ok(PredValue::IntCmp(IntOp::Eq, n))
    (RawOp::IntNe, RawLiteral::Integer(n)) =>
      Ok(PredValue::IntCmp(IntOp::Ne, n))
    (RawOp::IntGe, RawLiteral::Integer(n)) =>
      Ok(PredValue::IntCmp(IntOp::Ge, n))
    (RawOp::IntLe, RawLiteral::Integer(n)) =>
      Ok(PredValue::IntCmp(IntOp::Le, n))
    (RawOp::IntGt, RawLiteral::Integer(n)) =>
      Ok(PredValue::IntCmp(IntOp::Gt, n))
    (RawOp::IntLt, RawLiteral::Integer(n)) =>
      Ok(PredValue::IntCmp(IntOp::Lt, n))
    (
      RawOp::IntEq
      | RawOp::IntNe
      | RawOp::IntGe
      | RawOp::IntLe
      | RawOp::IntGt
      | RawOp::IntLt,
      _,
    ) =>
      Err(
        syntax_error(
          chars, val_pos, path, "Numeric comparison operators require a strict Int32 literal",
        ),
      )
  }
}

///|
fn parse_attr_pred(
  chars : Array[Char],
  bracket_pos : Int32,
  path : String,
) -> Result[(AttrPred, Int32), @types.ShieldError] {
  let len = chars.length()
  let name_pos = skip_sp(chars, bracket_pos + 1)
  let (name, after_name) = match parse_attr_name(chars, name_pos, path) {
    Ok(pair) => pair
    Err(err) => return Err(err)
  }
  let op_pos = skip_sp(chars, after_name)
  let (raw_op, after_op) = match parse_op(chars, op_pos, path) {
    Ok(pair) => pair
    Err(err) => return Err(err)
  }
  let val_pos = skip_sp(chars, after_op)
  let (raw_lit, after_val) = match parse_literal(chars, val_pos, path) {
    Ok(pair) => pair
    Err(err) => return Err(err)
  }
  let pred = match bind_op_and_literal(chars, val_pos, path, raw_op, raw_lit) {
    Ok(bound) => bound
    Err(err) => return Err(err)
  }
  let close_pos = skip_sp(chars, after_val)
  if close_pos >= len || chars[close_pos] != ']' {
    return Err(
      syntax_error(chars, close_pos, path, "Expected closing ']' in predicate"),
    )
  }
  Ok(({ name, pred, }, close_pos + 1))
}

///|
fn parse_segment(
  chars : Array[Char],
  pos : Int32,
  path : String,
) -> Result[(Segment, Int32), @types.ShieldError] {
  let len = chars.length()
  let (type_matcher, after_type) = match parse_type_matcher(chars, pos, path) {
    Ok(pair) => pair
    Err(err) => return Err(err)
  }
  let preds : Array[AttrPred] = []
  let mut cur = after_type
  // EBNF mandates zero whitespace between type_name and '[' and between
  // consecutive attribute predicates.
  while cur < len && chars[cur] == '[' {
    if preds.length() >= MAX_SEGMENT_PREDS {
      return Err(
        syntax_error(
          chars,
          cur,
          path,
          "Segment exceeds maximum of \{MAX_SEGMENT_PREDS} attribute predicates",
        ),
      )
    }
    let (pred, next_pos) = match parse_attr_pred(chars, cur, path) {
      Ok(pair) => pair
      Err(err) => return Err(err)
    }
    preds.push(pred)
    cur = next_pos
  }
  Ok(({ type_matcher, preds, }, cur))
}

///|
/// Parses and validates a selector string against the MoonShield v1 EBNF.
///
/// All lexical, grammatical, `op * value`, and segment/predicate cap violations
/// produce an `E_SELECTOR_SYNTAX` error carrying `path` and 1-based `(line, col)`.
pub fn parse_selector(
  raw : String,
  path : String,
) -> Result[CompiledSelector, @types.ShieldError] {
  let chars = raw.to_array()
  let len = chars.length()
  let first_pos = skip_sp(chars, 0)
  if first_pos >= len {
    return Err(syntax_error(chars, first_pos, path, "Empty selector"))
  }
  let segments : Array[Segment] = []
  let combinators : Array[Combinator] = []
  let (first_seg, after_first) = match parse_segment(chars, first_pos, path) {
    Ok(pair) => pair
    Err(err) => return Err(err)
  }
  segments.push(first_seg)
  let mut cur = after_first
  while cur < len {
    let ws_end = skip_sp(chars, cur)
    let had_sp = ws_end > cur
    if ws_end >= len {
      cur = ws_end
      break
    }
    let next_char = chars[ws_end]
    let (comb, next_seg_pos) = if next_char == '>' {
      let after_gt = skip_sp(chars, ws_end + 1)
      if after_gt >= len {
        return Err(
          syntax_error(
            chars, after_gt, path, "Expected segment after '>' combinator",
          ),
        )
      }
      (Combinator::Child, after_gt)
    } else if had_sp {
      (Combinator::Descendant, ws_end)
    } else {
      return Err(
        syntax_error(chars, ws_end, path, "Unexpected character '\{next_char}'"),
      )
    }
    if segments.length() >= MAX_SELECTOR_SEGMENTS {
      return Err(
        syntax_error(
          chars,
          next_seg_pos,
          path,
          "Selector exceeds maximum of \{MAX_SELECTOR_SEGMENTS} segments",
        ),
      )
    }
    let (seg, after_seg) = match parse_segment(chars, next_seg_pos, path) {
      Ok(pair) => pair
      Err(err) => return Err(err)
    }
    combinators.push(comb)
    segments.push(seg)
    cur = after_seg
  }
  Ok({ segments, combinators, })
}
