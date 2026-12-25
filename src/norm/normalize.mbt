///|
/// Normalized text plus a code-point mapping back into the original text.
#derive(Eq, @debug.Debug)
pub(all) struct NormalizedText {
  text : String
  norm_to_orig : Array[Int32]
  orig_cp_len : Int32
  truncated : Bool
}

///|
fn is_zero_width(cp : Int32) -> Bool {
  cp == 0x200B || cp == 0x200C || cp == 0x200D || cp == 0xFEFF || cp == 0x00AD
}

///|
fn map_default(c : Char) -> Char {
  let cp = c.to_int()
  let width_mapped = if cp >= 0xFF01 && cp <= 0xFF5E {
    cp - 0xFEE0
  } else if cp == 0x3000 {
    0x20
  } else {
    cp
  }
  let mapped = if width_mapped >= 0x41 && width_mapped <= 0x5A {
    width_mapped + 0x20
  } else {
    width_mapped
  }
  if mapped == cp {
    c
  } else {
    match mapped.to_char() {
      Some(mapped_char) => mapped_char
      None => c
    }
  }
}

///|
/// Normalizes a text field and records where each normalized code point came from.
///
/// Truncation takes the first `max_codepoints` code points of the raw input.
/// `orig_cp_len` is always the code-point length of the complete raw input.
/// The default mapping is applied before `strip_custom_chars` is consulted.
pub fn normalize_text(
  raw : String,
  max_codepoints : Int32,
  strip_custom_chars : String,
) -> NormalizedText {
  let chars = raw.to_array()
  let total = chars.length()
  let limit = if max_codepoints < 0 {
    0
  } else if max_codepoints > total {
    total
  } else {
    max_codepoints
  }
  let out = StringBuilder(capacity=limit)
  let origins : Array[Int32] = []
  let has_custom = !strip_custom_chars.is_empty()
  for i in 0..<limit {
    let c = chars[i]
    let cp = c.to_int()
    if is_zero_width(cp) {
      continue
    }
    let mapped = map_default(c)
    if has_custom && strip_custom_chars.contains_char(mapped) {
      continue
    }
    out.write_char(mapped)
    origins.push(i)
  }
  {
    text: out.to_string(),
    norm_to_orig: origins,
    orig_cp_len: total,
    truncated: total > limit,
  }
}

///|
/// Slices the original text by Unicode code-point offsets.
///
/// Out-of-range bounds are clamped to `[0, raw code-point length]`; an empty
/// or reversed range returns an empty string.
pub fn slice_orig_by_cp(
  raw : String,
  start_cp : Int32,
  end_cp : Int32,
) -> String {
  let chars = raw.to_array()
  let len = chars.length()
  let start = if start_cp < 0 {
    0
  } else if start_cp > len {
    len
  } else {
    start_cp
  }
  let end = if end_cp < 0 { 0 } else if end_cp > len { len } else { end_cp }
  if end <= start {
    return ""
  }
  let out = StringBuilder(capacity=end - start)
  for i in start..<end {
    out.write_char(chars[i])
  }
  out.to_string()
}

///|
/// Finds the first code-point occurrence of `norm_pattern` in normalized text.
///
/// The pattern must already be normalized. The returned original span is
/// half-open, `[orig_l, orig_r)`, and includes any removed characters lying
/// between the first and last matched code points.
pub fn find_first_hit(
  norm : NormalizedText,
  norm_pattern : String,
) -> (Int32, Int32)? {
  let haystack = norm.text.to_array()
  let needle = norm_pattern.to_array()
  let n = haystack.length()
  let m = needle.length()
  if m == 0 || m > n {
    return None
  }
  let last_start = n - m
  for i in 0..<(last_start + 1) {
    let mut matched = true
    for j in 0..<m {
      if haystack[i + j] != needle[j] {
        matched = false
        break
      }
    }
    if matched {
      let orig_l = norm.norm_to_orig[i]
      let orig_r = norm.norm_to_orig[i + m - 1] + 1
      return Some((orig_l, orig_r))
    }
  }
  None
}
