(() => {
  var $reinterpret_view = new DataView(new ArrayBuffer(8));
  function $i64_reinterpret_f64(a) {
    $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
    return $reinterpret_view.getFloat64(0, false);
  }
  function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
    this.mantissa_bits = param0;
    this.exponent_bits = param1;
    this.bias = param2;
  }
  function _M0DTPC14json4Json4Null() {}
  _M0DTPC14json4Json4Null.prototype.$tag = 0;
  var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
  function _M0DTPC14json4Json4True() {}
  _M0DTPC14json4Json4True.prototype.$tag = 1;
  var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
  function _M0DTPC14json4Json5False() {}
  _M0DTPC14json4Json5False.prototype.$tag = 2;
  var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
  function _M0DTPC14json4Json6Number(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json4Json6Number.prototype.$tag = 3;
  function _M0DTPC14json4Json6String(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json6String.prototype.$tag = 4;
  function _M0DTPC14json4Json5Array(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json5Array.prototype.$tag = 5;
  function _M0DTPC14json4Json6Object(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json6Object.prototype.$tag = 6;
  function _M0TP417zelio6523__sketch10moonshield3src5types6Limits(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this.max_input_bytes = param0;
    this.max_nodes = param1;
    this.max_depth = param2;
    this.max_items = param3;
    this.max_rules = param4;
    this.max_patterns_per_rule = param5;
    this.max_total_patterns = param6;
    this.max_steps = param7;
    this.max_text_codepoints = param8;
    this.max_output_bytes = param9;
  }
  function _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral6Quoted(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral6Quoted.prototype.$tag = 0;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Boolean(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Boolean.prototype.$tag = 1;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Integer(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Integer.prototype.$tag = 2;
  function _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  function $oob() {
    throw new Error("Index out of bounds");
  }
  class $PanicError extends Error {}
  function $panic(message) {
    throw new $PanicError(message);
  }
  function _M0TPB13StringBuilder(param0) {
    this.val = param0;
  }
  var _M0FPB12random__seed = () => {
    const cryptoObj = globalThis.crypto;
    if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
      try {
        const array = new Uint32Array(1);
        cryptoObj.getRandomValues(array);
        return array[0] | 0; // Convert to signed 32
      } catch (_) {
        // The host refuses Web Crypto here, e.g. Workers at module load
      }
    }
    return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
  };
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB9ArrayViewGkE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function $makebytes(a, b) {
    const arr = new Uint8Array(a);
    if (b !== 0) {
      arr.fill(b);
    }
    return arr;
  }
  var _M0FPB13js__index__of = (s, start, end, p) => {
    if (end - start < p.length) return -1;
    if (end === s.length) return s.indexOf(p, start);
    const i = s.substring(start, end).indexOf(p);
    return i < 0 ? i : start + i;
  };
  var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
  var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
  function _M0TPB5ArrayGcE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGiE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGbE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB3MapGiiE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGiiE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsRPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB12MutArrayViewGiE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
  }
  function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 6;
  function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 5;
  function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
  _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 4;
  var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
  function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 3;
  function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 2;
  function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 1;
  function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
  _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
    this.exponent = param0;
    this.mantissa = param1;
    this.negative = param2;
    this.many_digits = param3;
  }
  function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function $i64_clz(a) {
    a = BigInt.asUintN(64, a);
    if (a === 0n) return 64;
    const hi = Number(a >> 32n);
    if (hi !== 0) {
      return Math.clz32(hi);
    }
    return 32 + Math.clz32(Number(a & 0xffffffffn));
  }
  function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
    this.lo = param0;
    this.hi = param1;
  }
  function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
    this.digits = param0;
    this.digits_num = param1;
    this.decimal_point = param2;
    this.negative = param3;
    this.truncated = param4;
    this.overflowed = param5;
  }
  function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function $f64_convert_i64_u(a) {
    return Number(a);
  }
  function _M0DTPC16option6OptionGdE4None() {}
  _M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
  function _M0DTPC16option6OptionGdE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
  function _M0TPC14json8Position(param0, param1) {
    this.line = param0;
    this.column = param1;
  }
  function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function $f64_convert_i64(a) {
    return Number(BigInt.asIntN(64, a));
  }
  function _M0TPC14json11LexedNumber(param0, param1) {
    this.repr = param0;
    this.value = param1;
  }
  function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
    this.negative = param0;
    this.is_integer = param1;
    this.mantissa = param2;
    this.exponent = param3;
    this.many_digits = param4;
  }
  function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
    this.offset = param0;
    this.input = param1;
    this.end_offset = param2;
    this.reject_duplicate_keys = param3;
    this.preserve_number_repr = param4;
  }
  function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC14json11ParserStack9Outermost() {}
  _M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
  var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
  function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
  function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
  function _M0TP417zelio6523__sketch10moonshield3src5types11ShieldError(param0, param1, param2, param3, param4) {
    this.code = param0;
    this.message = param1;
    this.path = param2;
    this.line = param3;
    this.col = param4;
  }
  function _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src4norm14NormalizedText(param0, param1, param2, param3) {
    this.text = param0;
    this.norm_to_orig = param1;
    this.orig_cp_len = param2;
    this.truncated = param3;
  }
  function _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB9ArrayViewGUiiEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TP417zelio6523__sketch10moonshield3src8selector11IndexedTree(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this.nodes = param0;
    this.id_to_idx = param1;
    this.parent_idx = param2;
    this.children = param3;
    this.depth = param4;
    this.tin = param5;
    this.tout = param6;
    this.all_indices_sorted = param7;
    this.nodes_by_type = param8;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src5types6UiNodeE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function $compare_int(a, b) {
    return (a >= b) - (a <= b);
  }
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher3Any() {}
  _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher3Any.prototype.$tag = 0;
  var _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher3Any__ = new _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher3Any();
  function _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher8TypeName(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher8TypeName.prototype.$tag = 1;
  function _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue5StrEq(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue5StrEq.prototype.$tag = 0;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue13StrStartsWith(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue13StrStartsWith.prototype.$tag = 1;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue11StrEndsWith(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue11StrEndsWith.prototype.$tag = 2;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue11StrContains(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue11StrContains.prototype.$tag = 3;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6BoolEq(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6BoolEq.prototype.$tag = 4;
  function _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp.prototype.$tag = 5;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src8selector8AttrPred(param0, param1) {
    this.name = param0;
    this.pred = param1;
  }
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src8selector8AttrPredE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src8selector7Segment(param0, param1) {
    this.type_matcher = param0;
    this.preds = param1;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src8selector7SegmentE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src8selector16CompiledSelector(param0, param1) {
    this.segments = param0;
    this.combinators = param1;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src8selector11MatchResult(param0, param1, param2) {
    this.matched_node_ids = param0;
    this.target_node_ids = param1;
    this.steps_used = param2;
  }
  function _M0TP417zelio6523__sketch10moonshield3src8selector10MatchState(param0, param1, param2, param3, param4, param5, param6) {
    this.tree = param0;
    this.selector = param1;
    this.k = param2;
    this.memo = param3;
    this.anc_memo = param4;
    this.max_steps = param5;
    this.steps = param6;
  }
  function _M0TPB5ArrayGUsRP417zelio6523__sketch10moonshield3src6engine9FieldTextEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPB6ResultGORP417zelio6523__sketch10moonshield3src6engine10KeywordHitRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGORP417zelio6523__sketch10moonshield3src6engine10KeywordHitRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGORP417zelio6523__sketch10moonshield3src6engine10KeywordHitRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGORP417zelio6523__sketch10moonshield3src6engine10KeywordHitRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine10KeywordHit(param0, param1, param2, param3) {
    this.field = param0;
    this.evidence = param1;
    this.l = param2;
    this.r = param3;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine6Reason(param0, param1, param2, param3, param4, param5, param6) {
    this.rule_id = param0;
    this.category = param1;
    this.delta = param2;
    this.capped = param3;
    this.field = param4;
    this.evidence = param5;
    this.orig_span = param6;
  }
  function _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine12ItemDecision(param0, param1, param2, param3, param4, param5, param6, param7) {
    this.item_id = param0;
    this.node_id = param1;
    this.action = param2;
    this.whitelist_matched = param3;
    this.hard_block_matched = param4;
    this.risk_score = param5;
    this.truncated = param6;
    this.reasons = param7;
  }
  function _M0DTPB6ResultGRPB3MapGsRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB3MapGsRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRPB3MapGsRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB3MapGsRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine12SelectorSpec(param0, param1, param2) {
    this.rule_id = param0;
    this.compiled = param1;
    this.target_ancestor_type = param2;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine10AuthorSpec(param0, param1) {
    this.rule_id = param0;
    this.value = param1;
  }
  function _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine11KeywordSpec(param0, param1, param2) {
    this.rule_id = param0;
    this.value = param1;
    this.fields = param2;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine9RuleGroup(param0, param1, param2) {
    this.selectors = param0;
    this.authors = param1;
    this.keywords = param2;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine11ScoringSpec(param0, param1, param2, param3, param4) {
    this.rule_id = param0;
    this.weight = param1;
    this.cap = param2;
    this.fields = param3;
    this.kind = param4;
  }
  function _M0DTP417zelio6523__sketch10moonshield3src6engine11ScoringKind12KeywordGroup(param0) {
    this._0 = param0;
  }
  _M0DTP417zelio6523__sketch10moonshield3src6engine11ScoringKind12KeywordGroup.prototype.$tag = 0;
  function _M0DTP417zelio6523__sketch10moonshield3src6engine11ScoringKind11NgramRepeat(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP417zelio6523__sketch10moonshield3src6engine11ScoringKind11NgramRepeat.prototype.$tag = 1;
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine7Ruleset(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this.active = param0;
    this.fold_threshold = param1;
    this.limits = param2;
    this.strip_custom_chars = param3;
    this.whitelist = param4;
    this.hard_block = param5;
    this.scoring_rules = param6;
    this.rule_count = param7;
    this.pattern_count = param8;
  }
  function _M0DTPB6ResultGRPB5ArrayGRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRPB5ArrayGRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGUssEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src5types6UiNode(param0, param1, param2, param3, param4) {
    this.id = param0;
    this.parent_id = param1;
    this.node_type = param2;
    this.attrs = param3;
    this.text = param4;
  }
  function _M0TP417zelio6523__sketch10moonshield3src5types6UiTree(param0) {
    this.nodes = param0;
  }
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine9FieldText(param0, param1) {
    this.raw = param0;
    this.norm = param1;
  }
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine9FieldTextE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine8ItemData(param0, param1, param2, param3, param4, param5, param6, param7) {
    this.item_id = param0;
    this.node_id = param1;
    this.title = param2;
    this.caption = param3;
    this.author = param4;
    this.tags = param5;
    this.node_text = param6;
    this.truncated = param7;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine11ParsedInput(param0, param1, param2) {
    this.tree = param0;
    this.items = param1;
    this.truncated_fields = param2;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine9EvalState(param0, param1, param2) {
    this.limits = param0;
    this.selector_steps = param1;
    this.scoring_steps = param2;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine9TreeMatchE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err.prototype.$tag = 0;
  function _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok.prototype.$tag = 1;
  function _M0TP417zelio6523__sketch10moonshield3src6engine9TreeMatch(param0, param1, param2, param3) {
    this.rule_id = param0;
    this.category = param1;
    this.matched_node_ids = param2;
    this.target_node_ids = param3;
  }
  function _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine10EvalResult(param0, param1, param2) {
    this.stats = param0;
    this.tree_matches = param1;
    this.item_decisions = param2;
  }
  function _M0TP417zelio6523__sketch10moonshield3src6engine9EvalStats(param0, param1, param2, param3) {
    this.nodes_visited = param0;
    this.selector_steps = param1;
    this.scoring_steps = param2;
    this.truncated_fields = param3;
  }
  var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGiE, method_1: _M0IPC13int3IntPB4Show10to__string };
  var _M0MPC16uint646UInt647mul__hiN4maskS662 = 4294967295n;
  var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
  var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
  var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
  var _M0FPC28internal7strconv15range__err__str = "value out of range";
  var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
  var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
  var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
  var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
  var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
  var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
  var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
  var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
  var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1865 = { _0: 0, _1: "" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1866 = { _0: 1, _1: "5" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1867 = { _0: 1, _1: "25" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1868 = { _0: 1, _1: "125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1869 = { _0: 2, _1: "625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1870 = { _0: 2, _1: "3125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1871 = { _0: 2, _1: "15625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1872 = { _0: 3, _1: "78125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1873 = { _0: 3, _1: "390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1874 = { _0: 3, _1: "1953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1875 = { _0: 4, _1: "9765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1876 = { _0: 4, _1: "48828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1877 = { _0: 4, _1: "244140625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1878 = { _0: 4, _1: "1220703125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1879 = { _0: 5, _1: "6103515625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1880 = { _0: 5, _1: "30517578125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1881 = { _0: 5, _1: "152587890625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1882 = { _0: 6, _1: "762939453125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1883 = { _0: 6, _1: "3814697265625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1884 = { _0: 6, _1: "19073486328125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1885 = { _0: 7, _1: "95367431640625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1886 = { _0: 7, _1: "476837158203125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1887 = { _0: 7, _1: "2384185791015625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1888 = { _0: 7, _1: "11920928955078125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1889 = { _0: 8, _1: "59604644775390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1890 = { _0: 8, _1: "298023223876953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1891 = { _0: 8, _1: "1490116119384765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1892 = { _0: 9, _1: "7450580596923828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1893 = { _0: 9, _1: "37252902984619140625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1894 = { _0: 9, _1: "186264514923095703125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1895 = { _0: 10, _1: "931322574615478515625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1896 = { _0: 10, _1: "4656612873077392578125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1897 = { _0: 10, _1: "23283064365386962890625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1898 = { _0: 10, _1: "116415321826934814453125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1899 = { _0: 11, _1: "582076609134674072265625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1900 = { _0: 11, _1: "2910383045673370361328125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1901 = { _0: 11, _1: "14551915228366851806640625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1902 = { _0: 12, _1: "72759576141834259033203125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1903 = { _0: 12, _1: "363797880709171295166015625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1904 = { _0: 12, _1: "1818989403545856475830078125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1905 = { _0: 13, _1: "9094947017729282379150390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1906 = { _0: 13, _1: "45474735088646411895751953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1907 = { _0: 13, _1: "227373675443232059478759765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1908 = { _0: 13, _1: "1136868377216160297393798828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1909 = { _0: 14, _1: "5684341886080801486968994140625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1910 = { _0: 14, _1: "28421709430404007434844970703125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1911 = { _0: 14, _1: "142108547152020037174224853515625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1912 = { _0: 15, _1: "710542735760100185871124267578125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1913 = { _0: 15, _1: "3552713678800500929355621337890625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1914 = { _0: 15, _1: "17763568394002504646778106689453125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1915 = { _0: 16, _1: "88817841970012523233890533447265625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1916 = { _0: 16, _1: "444089209850062616169452667236328125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1917 = { _0: 16, _1: "2220446049250313080847263336181640625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1918 = { _0: 16, _1: "11102230246251565404236316680908203125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1919 = { _0: 17, _1: "55511151231257827021181583404541015625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1920 = { _0: 17, _1: "277555756156289135105907917022705078125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1921 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1922 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1923 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1924 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1925 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
  var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1865, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1866, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1867, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1868, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1869, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1870, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1871, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1872, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1873, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1874, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1875, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1876, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1877, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1878, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1879, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1880, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1881, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1882, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1883, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1884, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1885, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1886, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1887, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1888, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1889, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1890, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1891, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1892, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1893, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1894, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1895, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1896, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1897, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1898, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1899, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1900, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1901, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1902, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1903, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1904, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1905, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1906, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1907, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1908, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1909, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1910, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1911, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1912, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1913, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1914, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1915, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1916, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1917, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1918, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1919, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1920, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1921, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1922, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1923, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1924, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1925];
  var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
  var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  var _M0FPC28internal7strconv12checked__mulN6constrS2091 = 0n;
  var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
  var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
  var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  var _M0FPC14json12checked__mulN6constrS2383 = 0n;
  var _M0MP417zelio6523__sketch10moonshield3src5types6Limits3newN6recordS2804 = new _M0TP417zelio6523__sketch10moonshield3src5types6Limits(2097152, 20000, 128, 2000, 500, 100, 2000, 2000000, 4096, 1048576);
  var _M0FPC28internal7strconv17parse__scientificN8exp__numS1963 = 0n;
  var _M0FPB4seed = _M0FPB12random__seed();
  var _M0FP417zelio6523__sketch10moonshield3src6engine25parse__normalize__optionsN6constrS3866 = new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok("");
  var _M0FP417zelio6523__sketch10moonshield3src6engine25parse__normalize__optionsN6constrS3867 = new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok("");
  var _M0FP417zelio6523__sketch10moonshield3src8selector14parse__literalN6constrS3151 = new _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Boolean(true);
  var _M0FP417zelio6523__sketch10moonshield3src8selector14parse__literalN6constrS3152 = new _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Boolean(false);
  var _M0FP417zelio6523__sketch10moonshield3src6engine11parse__modeN6constrS3763 = new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(false);
  var _M0FP417zelio6523__sketch10moonshield3src6engine11parse__modeN6constrS3764 = new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(true);
  var _M0FP417zelio6523__sketch10moonshield3src6engine11parse__modeN6constrS3765 = new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(false);
  var _M0FP417zelio6523__sketch10moonshield3src6engine22parse__fold__thresholdN6constrS3778 = new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(60);
  var _M0MPC16string10StringView4findN6constrS866 = 0;
  var _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stageN6constrS3364 = new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(false);
  var _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stageN6constrS3365 = new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(true);
  var _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stageN6constrS3366 = new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(false);
  var _M0FP417zelio6523__sketch10moonshield3src6engine24collect__author__reasonsN6constrS3571 = "author";
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < len) {
          const _tmp$2 = dst_offset + i | 0;
          const _tmp$3 = src_offset + i | 0;
          if (_tmp$2 >>> 0 < dst.length) {
            dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
          } else {
            $oob();
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp = len - 1 | 0;
      let _tmp$2 = len > 0;
      while (true) {
        const i = _tmp;
        const _more = _tmp$2;
        if (_more) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp = i - 1 | 0;
          _tmp$2 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < len) {
          const _tmp$2 = dst_offset + i | 0;
          const _tmp$3 = src_offset + i | 0;
          if (_tmp$2 >>> 0 < dst.length) {
            dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
          } else {
            $oob();
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp = len - 1 | 0;
      let _tmp$2 = len > 0;
      while (true) {
        const i = _tmp;
        const _more = _tmp$2;
        if (_more) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp = i - 1 | 0;
          _tmp$2 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < len) {
          const _tmp$2 = dst_offset + i | 0;
          const _tmp$3 = src_offset + i | 0;
          if (_tmp$2 >>> 0 < dst.length) {
            dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
          } else {
            $oob();
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp = len - 1 | 0;
      let _tmp$2 = len > 0;
      while (true) {
        const i = _tmp;
        const _more = _tmp$2;
        if (_more) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp = i - 1 | 0;
          _tmp$2 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP417zelio6523__sketch10moonshield3src8selector10CombinatorEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < len) {
          const _tmp$2 = dst_offset + i | 0;
          const _tmp$3 = src_offset + i | 0;
          if (_tmp$2 >>> 0 < dst.length) {
            dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
          } else {
            $oob();
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp = len - 1 | 0;
      let _tmp$2 = len > 0;
      while (true) {
        const i = _tmp;
        const _more = _tmp$2;
        if (_more) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp = i - 1 | 0;
          _tmp$2 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP417zelio6523__sketch10moonshield3src8selector10CombinatorEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp;
    if (allocate_len >= 0) {
      let _tmp$2;
      if (len >= 0) {
        let _tmp$3;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp;
    if (allocate_len >= 0) {
      let _tmp$2;
      if (len >= 0) {
        let _tmp$3;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp;
    if (allocate_len >= 0) {
      let _tmp$2;
      if (len >= 0) {
        let _tmp$3;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp;
    if (allocate_len >= 0) {
      let _tmp$2;
      if (len >= 0) {
        let _tmp$3;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
    return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
  }
  function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
    self.val = `${self.val}${String.fromCodePoint(ch)}`;
  }
  function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
    self.val = `${self.val}${str}`;
  }
  function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
    return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
  }
  function _M0MPC14byte4Byte7to__hexN14to__hex__digitS620(i) {
    if (i < 10) {
      const _p = (i + 48 | 0) & 255;
      return _p;
    } else {
      const _p = (i + 97 | 0) & 255;
      const _p$2 = (_p - 10 | 0) & 255;
      return _p$2;
    }
  }
  function _M0MPC14byte4Byte7to__hex(b) {
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS620((b / 16 | 0) & 255));
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS620((b % 16 | 0) & 255));
    const _p = _self;
    return _p.val;
  }
  function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
    const rel_lo = lo - base | 0;
    const len = end_bound - base | 0;
    if (end <= rel_lo) {
      return lo;
    } else {
      if (end >= len) {
        return end_bound;
      } else {
        const pos = base + end | 0;
        let _tmp;
        const _p = self.charCodeAt(pos);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(pos - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          return pos - 1 | 0;
        } else {
          return pos;
        }
      }
    }
  }
  function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
    const len = end_bound - base | 0;
    if (start <= 0) {
      return base;
    } else {
      if (start >= len) {
        return end_bound;
      } else {
        const pos = base + start | 0;
        let _tmp;
        const _p = self.charCodeAt(pos);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(pos - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          return pos + 1 | 0;
        } else {
          return pos;
        }
      }
    }
  }
  function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i) {
    if (i > seg) {
      const _bind = self.str;
      const _bind$2 = self.start;
      const _bind$3 = self.end;
      const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, _bind$2, _bind$3, seg);
      const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, _bind$2, _bind$4, _bind$3, i);
      logger.method_table.method_2(logger.self, new _M0TPC16string10StringView(_bind, _bind$4, _bind$5));
      return;
    } else {
      return;
    }
  }
  function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
    if (quote) {
      logger.method_table.method_3(logger.self, 34);
    }
    const len = self.end - self.start | 0;
    let _tmp = 0;
    let _tmp$2 = 0;
    _L: while (true) {
      const i = _tmp;
      const seg = _tmp$2;
      if (i >= len) {
        _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
        break;
      }
      const code = self.str.charCodeAt(self.start + i | 0);
      let c;
      _L$2: {
        switch (code) {
          case 34: {
            c = code;
            break _L$2;
          }
          case 92: {
            c = code;
            break _L$2;
          }
          case 10: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\n");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          }
          case 13: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\r");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          }
          case 8: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\b");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          }
          case 9: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\t");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          }
          default: {
            if (code < 32) {
              _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
              logger.method_table.method_0(logger.self, "\\u{");
              logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
              logger.method_table.method_0(logger.self, "}");
              _tmp = i + 1 | 0;
              _tmp$2 = i + 1 | 0;
              continue _L;
            } else {
              _tmp = i + 1 | 0;
              continue _L;
            }
          }
        }
      }
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS638(self, logger, seg, i);
      logger.method_table.method_3(logger.self, 92);
      logger.method_table.method_3(logger.self, c);
      _tmp = i + 1 | 0;
      _tmp$2 = i + 1 | 0;
      continue;
    }
    if (quote) {
      logger.method_table.method_3(logger.self, 34);
      return;
    } else {
      return;
    }
  }
  function _M0MPC16string6String14escape_2einner(self, quote) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
    return buf.val;
  }
  function _M0MPC16uint646UInt647mul__hi(self, other) {
    const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS662);
    const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
    const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS662);
    const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
    const x = BigInt.asUintN(64, a_lo * b_lo);
    const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
    const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS662));
    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  }
  function _M0FPB14avalanche__acc(acc) {
    let acc$2 = acc;
    acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
    acc$2 = Math.imul(acc$2, -2048144777) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
    acc$2 = Math.imul(acc$2, -1028477379) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
    return acc$2;
  }
  function _M0FPB13finalize__acc(acc) {
    return _M0FPB14avalanche__acc(acc);
  }
  function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
    const _bind = start + len | 0;
    const _bind$2 = value.length;
    const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
    const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
    _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
  }
  function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(self) {
    const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPC14json10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
    return logger.val;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPC16string10StringView11code__units(self) {
    const _p = self.str.length;
    let _bind;
    if (_p <= 0) {
      _bind = [];
    } else {
      const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
      let _tmp = 1;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          if (_p$3 >>> 0 < _p$2.length) {
            _p$2[_p$3] = self.str.charCodeAt(_p$3);
          } else {
            $oob();
          }
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _bind = _p$2;
    }
    const _bind$2 = self.start;
    const _bind$3 = self.end;
    const _bind$4 = _bind.length;
    const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
    const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
    return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
  }
  function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
    let end$2;
    if (end === undefined) {
      end$2 = self.length;
    } else {
      const _Some = end;
      end$2 = _Some;
    }
    let _tmp = start;
    let _tmp$2 = 0;
    while (true) {
      const index = _tmp;
      const count = _tmp$2;
      if (index < end$2 && count < len) {
        const c1 = self.charCodeAt(index);
        if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
          const c2 = self.charCodeAt(index + 1 | 0);
          if (c2 >= 56320 && c2 <= 57343) {
            _tmp = index + 2 | 0;
            _tmp$2 = count + 1 | 0;
            continue;
          } else {
            $panic("invalid surrogate pair");
          }
        }
        _tmp = index + 1 | 0;
        _tmp$2 = count + 1 | 0;
        continue;
      } else {
        return count >= len;
      }
    }
  }
  function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
    let _tmp = end_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset - 1 | 0);
        if (c >= 56320 && c <= 57343) {
          _tmp = utf16_offset - 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset - 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
      }
    }
  }
  function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
    if (start_offset >= 0 && start_offset <= end_offset) {
      let _tmp = start_offset;
      let _tmp$2 = 0;
      while (true) {
        const utf16_offset = _tmp;
        const char_count = _tmp$2;
        if (utf16_offset < end_offset && char_count < n) {
          const c = self.charCodeAt(utf16_offset);
          if (c >= 55296 && c <= 56319) {
            _tmp = utf16_offset + 2 | 0;
            _tmp$2 = char_count + 1 | 0;
            continue;
          } else {
            _tmp = utf16_offset + 1 | 0;
            _tmp$2 = char_count + 1 | 0;
            continue;
          }
        } else {
          return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
        }
      }
    } else {
      return $panic("Invalid start index");
    }
  }
  function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
    let end$2;
    if (end === undefined) {
      end$2 = self.length;
    } else {
      const _Some = end;
      end$2 = _Some;
    }
    return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
  }
  function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
    self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
  }
  function _M0FPB19kmp__failure__table(pattern) {
    const m = pattern.end - pattern.start | 0;
    const table = $make_array_len_and_init(m, 0);
    let k = 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < m) {
        const c = pattern.str.charCodeAt(pattern.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$2 = k - 1 | 0;
            k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (i >>> 0 < table.length) {
          table[i] = k;
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return table;
  }
  function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
    const n = target.end - target.start | 0;
    const m = pattern.end - pattern.start | 0;
    const table = _M0FPB19kmp__failure__table(pattern);
    let k = 0;
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < n) {
        const c = target.str.charCodeAt(target.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$2 = k - 1 | 0;
            k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (k === m) {
          return (i - m | 0) + 1 | 0;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
  function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
    let _tmp = start;
    while (true) {
      const pos = _tmp;
      if (pos < candidate_end) {
        if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
          return pos;
        }
        _tmp = pos + 1 | 0;
        continue;
      } else {
        return -1;
      }
    }
  }
  function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
    return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
  }
  function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0FPB22find__by__two__anchors(target, pattern) {
    const target_len = target.end - target.start | 0;
    const pattern_len = pattern.end - pattern.start | 0;
    const target_start = target.start;
    const pattern_start = pattern.start;
    const last_offset = pattern_len - 1 | 0;
    const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
    const first = pattern.str.charCodeAt(pattern.start);
    const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
    const middle_len = last_offset - 1 | 0;
    let _tmp = target_start;
    let _tmp$2 = 0;
    while (true) {
      const pos = _tmp;
      const failures = _tmp$2;
      if (pos < candidate_end) {
        const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
        if (found < 0) {
          return undefined;
        }
        if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
          return found - target_start | 0;
        }
        const failures$2 = failures + 1 | 0;
        const scanned = found - target_start | 0;
        if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
          return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
        }
        _tmp = found + 1 | 0;
        _tmp$2 = failures$2;
        continue;
      } else {
        return undefined;
      }
    }
  }
  function _M0FPB13find__pattern(target, pattern) {
    if ((pattern.end - pattern.start | 0) <= 250) {
      const target_start = target.start;
      const pattern_start = pattern.start;
      const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
      return found < 0 ? undefined : found - target_start | 0;
    } else {
      return _M0FPB22find__by__two__anchors(target, pattern);
    }
  }
  function _M0FPB24find__code__unit__scalar(data, start, end, code) {
    let _tmp = start;
    while (true) {
      const pos = _tmp;
      if (pos < end) {
        if (data.charCodeAt(pos) === code) {
          return pos;
        }
        _tmp = pos + 1 | 0;
        continue;
      } else {
        return -1;
      }
    }
  }
  function _M0FPB30find__code__unit__from__string(data, start, end, code) {
    return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
  }
  function _M0FPB28find__code__unit__from__view(target, start, end, code) {
    const target_start = target.start;
    const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
    return found < 0 ? -1 : found - target_start | 0;
  }
  function _M0MPC16string10StringView16find__code__unit(self, code) {
    const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
    return found < 0 ? undefined : found;
  }
  function _M0MPC16string10StringView4find(self, str) {
    const pattern_len = str.end - str.start | 0;
    switch (pattern_len) {
      case 0: {
        return _M0MPC16string10StringView4findN6constrS866;
      }
      case 1: {
        return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
      }
    }
  }
  function _M0IPC16string6StringPB4Show10to__string(self) {
    return self;
  }
  function _M0MPC16string10StringView11has__suffix(self, str) {
    const self_len = self.end - self.start | 0;
    const str_len = str.end - str.start | 0;
    if (str_len <= self_len) {
      const start = self_len - str_len | 0;
      return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
    } else {
      return false;
    }
  }
  function _M0MPC16string6String11has__suffix(self, str) {
    return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0MPC16string10StringView11has__prefix(self, str) {
    const str_len = str.end - str.start | 0;
    return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
  }
  function _M0MPC16string6String11has__prefix(self, str) {
    return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
    return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
  }
  function _M0FPB23array__growth__capacity(current, len, required) {
    if (required < len) {
      $panic("Array capacity overflow");
    }
    const start = current === 0 ? 8 : current;
    let _tmp = start;
    while (true) {
      const space = _tmp;
      if (space < required) {
        const next = Math.imul(space, 2) | 0;
        if (next <= space) {
          return required;
        }
        _tmp = next;
        continue;
      } else {
        return space;
      }
    }
  }
  function _M0MPC15array5Array8capacityGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGcE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGiE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGcE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGcE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGiE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGiE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGcE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGiE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        if (str.charCodeAt(i) === code) {
          return true;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  function _M0FPB28string__contains__code__unit(str, start, end, code) {
    return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
  }
  function _M0MPC16string10StringView20contains__code__unit(self, code) {
    return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
  }
  function _M0MPC16string10StringView8contains(self, str) {
    const _bind = str.end - str.start | 0;
    switch (_bind) {
      case 0: {
        return true;
      }
      case 1: {
        return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        const _bind$2 = _M0MPC16string10StringView4find(self, str);
        return !(_bind$2 === undefined);
      }
    }
  }
  function _M0MPC16string6String8contains(self, str) {
    return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0MPC16string10StringView14contains__char(self, c) {
    const len = self.end - self.start | 0;
    if (len > 0) {
      const c$2 = c;
      if (c$2 >= 0 && c$2 <= 65535) {
        return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
      } else {
        if (c$2 < 0) {
          return false;
        } else {
          if (len >= 2) {
            const adj = c$2 - 65536 | 0;
            const high = 55296 + (adj >> 10) | 0;
            if (high <= 65535) {
              const high$2 = high & 65535;
              const low = (56320 + (adj & 1023) | 0) & 65535;
              let _tmp = 0;
              while (true) {
                const i = _tmp;
                if (i < (len - 1 | 0)) {
                  if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                    if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                      return true;
                    }
                    _tmp = i + 2 | 0;
                    continue;
                  }
                  _tmp = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            } else {
              return false;
            }
          } else {
            return false;
          }
        }
      }
      return false;
    } else {
      return false;
    }
  }
  function _M0MPC16string6String14contains__char(self, c) {
    return _M0MPC16string10StringView14contains__char(new _M0TPC16string10StringView(self, 0, self.length), c);
  }
  function _M0IPC14char4CharPB4Show10to__string(self) {
    return String.fromCodePoint(self);
  }
  function _M0MPC16string10StringView3get(self, idx) {
    return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
  }
  function _M0MPC16string10StringView9get__char(self, idx) {
    if (idx >= 0 && idx < (self.end - self.start | 0)) {
      const c = self.str.charCodeAt(self.start + idx | 0);
      if (c >= 55296 && c <= 56319) {
        if ((idx + 1 | 0) < (self.end - self.start | 0)) {
          const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
          return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
        } else {
          return -1;
        }
      } else {
        return c >= 56320 && c <= 57343 ? -1 : c;
      }
    } else {
      return -1;
    }
  }
  function _M0MPC16string6String9to__array(self) {
    const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0MPC15array5Array4pushGcE(chars, _decoded_char);
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return chars;
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
  }
  function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
    return new _M0TPB5ArrayGiE(new Array(len), len);
  }
  function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
    return new _M0TPB5ArrayGbE(new Array(len), len);
  }
  function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
    if (self === -1) {
      return default$$;
    } else {
      const _Some = self;
      const _t = _Some;
      return _t;
    }
  }
  function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
    if (self === undefined) {
      return undefined;
    } else {
      const _Some = self;
      const _t = _Some;
      return f(_t);
    }
  }
  function _M0FPB21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function _M0MPC13int3Int20next__power__of__two(self) {
    if (self >= 0) {
      if (self <= 1) {
        return 1;
      }
      if (self > 1073741824) {
        return 1073741824;
      }
      return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
    } else {
      return $panic();
    }
  }
  function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
  }
  function _M0FPB8new__mapGiiE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGiiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
  }
  function _M0FPB8new__mapGsbE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind = capacity$2 - 1 | 0;
    const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$4 = undefined;
    return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
  }
  function _M0FPB21capacity__for__length(length) {
    if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPB21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Map capacity overflow");
    }
  }
  function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
    const _bind = self.tail;
    if (_bind === -1) {
      self.head = entry;
    } else {
      const _tmp = self.entries;
      const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
      let _tmp$2;
      if (_p === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$2 = _p$2;
      }
      _tmp$2.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry) {
    const _bind = self.tail;
    if (_bind === -1) {
      self.head = entry;
    } else {
      const _tmp = self.entries;
      const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
      let _tmp$2;
      if (_p === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$2 = _p$2;
      }
      _tmp$2.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
    const _bind = self.tail;
    if (_bind === -1) {
      self.head = entry;
    } else {
      const _tmp = self.entries;
      const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
      let _tmp$2;
      if (_p === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$2 = _p$2;
      }
      _tmp$2.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
    const _bind = entry.next;
    if (_bind === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10set__entryGiiE(self, entry, new_idx) {
    const _bind = entry.next;
    if (_bind === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
    const _bind = entry.next;
    if (_bind === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
    let _tmp = entry.psl + 1 | 0;
    let _tmp$2 = idx + 1 & self.capacity_mask;
    let _tmp$3 = entry;
    while (true) {
      const psl = _tmp;
      const idx$2 = _tmp$2;
      const entry$2 = _tmp$3;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
          _tmp = _curr_entry.psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          _tmp$3 = _curr_entry;
          continue;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map10push__awayGiiE(self, idx, entry) {
    let _tmp = entry.psl + 1 | 0;
    let _tmp$2 = idx + 1 & self.capacity_mask;
    let _tmp$3 = entry;
    while (true) {
      const psl = _tmp;
      const idx$2 = _tmp$2;
      const entry$2 = _tmp$3;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
          _tmp = _curr_entry.psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          _tmp$3 = _curr_entry;
          continue;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
    let _tmp = entry.psl + 1 | 0;
    let _tmp$2 = idx + 1 & self.capacity_mask;
    let _tmp$3 = entry;
    while (true) {
      const psl = _tmp;
      const idx$2 = _tmp$2;
      const entry$2 = _tmp$3;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
          _tmp = _curr_entry.psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          _tmp$3 = _curr_entry;
          continue;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
    const hash = outer.hash;
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGiiE(self, outer) {
    const hash = outer.hash;
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGiiE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
    const hash = outer.hash;
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsbE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
          return undefined;
        } else {
          _tmp = psl + 1 | 0;
          _tmp$2 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map4growGsRPC14json4JsonE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp = old_head;
    while (true) {
      const x = _tmp;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map4growGiiE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp = old_head;
    while (true) {
      const x = _tmp;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGiiE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map4growGsbE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp = old_head;
    while (true) {
      const x = _tmp;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGsbE(self, _e);
        _tmp = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGsRPC14json4JsonE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGiiE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGiiE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGiiE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGsRPC14json4JsonE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGsbE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
          const _bind$2 = self.tail;
          const _bind$3 = undefined;
          const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
          return undefined;
        }
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGiiE(self, key, value) {
    _M0MPB3Map15set__with__hashGiiE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsRPB5ArrayGiEE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsbE(self, key, value) {
    _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGiiE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGiiE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGiiE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsRPB5ArrayGiEE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRPB5ArrayGiEE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsbE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsbE(capacity$2);
    const _bind = arr.end - arr.start | 0;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsbE(m, e._0, e._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3getGiiE(self, key) {
    const hash = _M0IPC13int3IntPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3getGsRPB5ArrayGiEE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return false;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGiiE(self, key) {
    const hash = _M0IPC13int3IntPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return false;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map8containsGsbE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp;
      const idx = _tmp$2;
      const _bind = self.entries[idx];
      if (_bind === undefined) {
        return false;
      } else {
        const _Some = _bind;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPC13int3Int8to__char(self) {
    _L: {
      if (self >= 0 && self <= 55295) {
        break _L;
      } else {
        if (self >= 57344 && self <= 1114111) {
          break _L;
        } else {
          return -1;
        }
      }
    }
    return self;
  }
  function _M0IPC16string6StringPB4Hash4hash(self) {
    let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const cu = self.charCodeAt(_);
        acc = (acc >>> 0) + (4 >>> 0) | 0;
        acc = _M0FPB13consume4__acc(acc, cu);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FPB13finalize__acc(acc);
  }
  function _M0IPC13int3IntPB4Hash4hash(self) {
    const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
    return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
  }
  function _M0MPC16double6Double7to__int(self) {
    return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
  }
  function _M0MPC16double6Double5floor(_tmp) {
    return Math.floor(_tmp);
  }
  function _M0MPC14char4Char7to__hex(char) {
    const code = char;
    return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
  }
  function _M0MPC14char4Char11is__control(self) {
    return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
  }
  function _M0MPC14char4Char13is__printable(self) {
    if (_M0MPC14char4Char11is__control(self)) {
      return false;
    }
    const self$2 = self;
    _L: {
      _L$2: {
        if (self$2 >= 57344 && self$2 <= 63743) {
          break _L$2;
        } else {
          if (self$2 >= 983040 && self$2 <= 1048573) {
            break _L$2;
          } else {
            if (self$2 >= 1048576 && self$2 <= 1114109) {
              break _L$2;
            }
          }
        }
        break _L;
      }
      return false;
    }
    _L$2: {
      _L$3: {
        if (self$2 === 173) {
          break _L$3;
        } else {
          if (self$2 >= 1536 && self$2 <= 1541) {
            break _L$3;
          } else {
            if (self$2 === 1564) {
              break _L$3;
            } else {
              if (self$2 === 1757) {
                break _L$3;
              } else {
                if (self$2 === 1807) {
                  break _L$3;
                } else {
                  if (self$2 >= 2192 && self$2 <= 2193) {
                    break _L$3;
                  } else {
                    if (self$2 === 2274) {
                      break _L$3;
                    } else {
                      if (self$2 === 6158) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8203 && self$2 <= 8207) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8234 && self$2 <= 8238) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8288 && self$2 <= 8292) {
                              break _L$3;
                            } else {
                              if (self$2 >= 8294 && self$2 <= 8303) {
                                break _L$3;
                              } else {
                                if (self$2 === 65279) {
                                  break _L$3;
                                } else {
                                  if (self$2 >= 65529 && self$2 <= 65531) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69821) {
                                      break _L$3;
                                    } else {
                                      if (self$2 === 69837) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 78896 && self$2 <= 78911) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 113824 && self$2 <= 113827) {
                                            break _L$3;
                                          } else {
                                            if (self$2 >= 119155 && self$2 <= 119162) {
                                              break _L$3;
                                            } else {
                                              if (self$2 === 917505) {
                                                break _L$3;
                                              } else {
                                                if (self$2 >= 917536 && self$2 <= 917631) {
                                                  break _L$3;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L$2;
      }
      return false;
    }
    if (55296 <= self$2 && self$2 <= 57343) {
      return false;
    }
    if (self$2 === 8232 || self$2 === 8233) {
      return false;
    }
    _L$3: {
      _L$4: {
        if (self$2 >= 64976 && self$2 <= 65007) {
          break _L$4;
        } else {
          if (self$2 >= 65534 && self$2 <= 65535) {
            break _L$4;
          } else {
            if (self$2 >= 131070 && self$2 <= 131071) {
              break _L$4;
            } else {
              if (self$2 >= 196606 && self$2 <= 196607) {
                break _L$4;
              } else {
                if (self$2 >= 262142 && self$2 <= 262143) {
                  break _L$4;
                } else {
                  if (self$2 >= 327678 && self$2 <= 327679) {
                    break _L$4;
                  } else {
                    if (self$2 >= 393214 && self$2 <= 393215) {
                      break _L$4;
                    } else {
                      if (self$2 >= 458750 && self$2 <= 458751) {
                        break _L$4;
                      } else {
                        if (self$2 >= 524286 && self$2 <= 524287) {
                          break _L$4;
                        } else {
                          if (self$2 >= 589822 && self$2 <= 589823) {
                            break _L$4;
                          } else {
                            if (self$2 >= 655358 && self$2 <= 655359) {
                              break _L$4;
                            } else {
                              if (self$2 >= 720894 && self$2 <= 720895) {
                                break _L$4;
                              } else {
                                if (self$2 >= 786430 && self$2 <= 786431) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 851966 && self$2 <= 851967) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 917502 && self$2 <= 917503) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 983038 && self$2 <= 983039) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1048574 && self$2 <= 1048575) {
                                          break _L$4;
                                        } else {
                                          if (self$2 >= 1114110 && self$2 <= 1114111) {
                                            break _L$4;
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L$3;
      }
      return false;
    }
    return true;
  }
  function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
    if (quote) {
      logger.method_table.method_3(logger.self, 39);
    }
    _L: {
      _L$2: {
        if (self === 39) {
          break _L$2;
        } else {
          if (self === 92) {
            break _L$2;
          } else {
            if (self === 10) {
              logger.method_table.method_0(logger.self, "\\n");
            } else {
              if (self === 13) {
                logger.method_table.method_0(logger.self, "\\r");
              } else {
                if (self === 8) {
                  logger.method_table.method_0(logger.self, "\\b");
                } else {
                  if (self === 9) {
                    logger.method_table.method_0(logger.self, "\\t");
                  } else {
                    if (self >= 32 && self <= 126) {
                      logger.method_table.method_3(logger.self, self);
                    } else {
                      if (!_M0MPC14char4Char13is__printable(self)) {
                        logger.method_table.method_0(logger.self, "\\u{");
                        logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                        logger.method_table.method_0(logger.self, "}");
                      } else {
                        logger.method_table.method_3(logger.self, self);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L;
      }
      logger.method_table.method_3(logger.self, 92);
      logger.method_table.method_3(logger.self, self);
    }
    if (quote) {
      logger.method_table.method_3(logger.self, 39);
      return;
    } else {
      return;
    }
  }
  function _M0MPC14char4Char14escape_2einner(self, quote) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
    return buf.val;
  }
  function _M0MPC15array12MutArrayView4swapGiE(arr, i, j) {
    const temp = arr.buf[arr.start + i | 0];
    arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
    arr.buf[arr.start + j | 0] = temp;
  }
  function _M0MPC15array12MutArrayView5sliceGiE(arr, start, end) {
    const _bind = arr.end - arr.start | 0;
    if (start < 0 || (start > end || end > _bind)) {
      $panic();
    }
    return new _M0TPB12MutArrayViewGiE(arr.buf, start + arr.start | 0, end + arr.start | 0);
  }
  function _M0MPC15array12MutArrayView14rev__in__placeGiE(arr) {
    const len = arr.end - arr.start | 0;
    const mid_len = len / 2 | 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < mid_len) {
        const j = (len - i | 0) - 1 | 0;
        const temp = arr.buf[arr.start + i | 0];
        arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
        arr.buf[arr.start + j | 0] = temp;
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB17fixed__get__limit(len) {
    let _tmp = len;
    let _tmp$2 = 0;
    while (true) {
      const len$2 = _tmp;
      const limit = _tmp$2;
      if (len$2 > 0) {
        _tmp = len$2 / 2 | 0;
        _tmp$2 = limit + 1 | 0;
        continue;
      } else {
        return limit;
      }
    }
  }
  function _M0FPB19fixed__bubble__sortGiE(arr) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let _tmp$2 = i;
        while (true) {
          const j = _tmp$2;
          if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
            _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
            _tmp$2 = j - 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB20fixed__choose__pivotN7sort__2S1664GiE(arr, swaps, a, b) {
    if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
      _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
      swaps.val = swaps.val + 1 | 0;
      return;
    } else {
      return;
    }
  }
  function _M0FPB20fixed__choose__pivotN7sort__3S1665GiE(arr, swaps, a, b, c) {
    _M0FPB20fixed__choose__pivotN7sort__2S1664GiE(arr, swaps, a, b);
    _M0FPB20fixed__choose__pivotN7sort__2S1664GiE(arr, swaps, b, c);
    _M0FPB20fixed__choose__pivotN7sort__2S1664GiE(arr, swaps, a, b);
  }
  function _M0FPB20fixed__choose__pivotGiE(arr) {
    const len = arr.end - arr.start | 0;
    const swaps = new _M0TPB8MutLocalGiE(0);
    const b = Math.imul(len / 4 | 0, 2) | 0;
    if (len >= 8) {
      const a = Math.imul(len / 4 | 0, 1) | 0;
      const c = Math.imul(len / 4 | 0, 3) | 0;
      if (len > 50) {
        _M0FPB20fixed__choose__pivotN7sort__3S1665GiE(arr, swaps, a - 1 | 0, a, a + 1 | 0);
        _M0FPB20fixed__choose__pivotN7sort__3S1665GiE(arr, swaps, b - 1 | 0, b, b + 1 | 0);
        _M0FPB20fixed__choose__pivotN7sort__3S1665GiE(arr, swaps, c - 1 | 0, c, c + 1 | 0);
      }
      _M0FPB20fixed__choose__pivotN7sort__3S1665GiE(arr, swaps, a, b, c);
    }
    if (swaps.val === 12) {
      _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
      return { _0: (len - b | 0) - 1 | 0, _1: true };
    } else {
      return { _0: b, _1: swaps.val === 0 };
    }
  }
  function _M0FPB17fixed__sift__downGiE(arr, index) {
    const len = arr.end - arr.start | 0;
    const half = len / 2 | 0;
    let _tmp = index;
    while (true) {
      const index$2 = _tmp;
      if (index$2 < half) {
        const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
        const right = left + 1 | 0;
        const child = right < len && arr.buf[arr.start + left | 0] < arr.buf[arr.start + right | 0] ? right : left;
        if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child | 0]) {
          return undefined;
        }
        _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child);
        _tmp = child;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB17fixed__heap__sortGiE(arr) {
    const len = arr.end - arr.start | 0;
    const _bind = len / 2 | 0;
    let _tmp = _bind - 1 | 0;
    let _tmp$2 = _bind > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        _M0FPB17fixed__sift__downGiE(arr, i);
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$3 = len - 1 | 0;
    let _tmp$4 = len > 1;
    while (true) {
      const i = _tmp$3;
      const _more = _tmp$4;
      if (_more) {
        _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
        _M0FPB17fixed__sift__downGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0);
        _tmp$3 = i - 1 | 0;
        _tmp$4 = i > 1;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB16fixed__partitionGiE(arr, pivot_index) {
    _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
    const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
    const _bind = (arr.end - arr.start | 0) - 1 | 0;
    let _tmp = 0;
    let _tmp$2 = 0;
    let _tmp$3 = true;
    while (true) {
      const j = _tmp;
      const i = _tmp$2;
      const partitioned = _tmp$3;
      if (j < _bind) {
        if (arr.buf[arr.start + j | 0] < pivot) {
          if (i !== j) {
            _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
            _tmp = j + 1 | 0;
            _tmp$2 = i + 1 | 0;
            _tmp$3 = false;
            continue;
          } else {
            _tmp = j + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue;
          }
        } else {
          _tmp = j + 1 | 0;
          continue;
        }
      } else {
        _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
        return { _0: i, _1: partitioned };
      }
    }
  }
  function _M0FPB24fixed__try__bubble__sortGiE(arr) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp;
      const tries = _tmp$2;
      if (i < _bind) {
        let sorted;
        let _tmp$3 = i;
        let _tmp$4 = true;
        while (true) {
          const j = _tmp$3;
          const sorted$2 = _tmp$4;
          if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
            _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
            _tmp$3 = j - 1 | 0;
            _tmp$4 = false;
            continue;
          } else {
            sorted = sorted$2;
            break;
          }
        }
        if (!sorted) {
          const tries$2 = tries + 1 | 0;
          if (tries$2 > 8) {
            return false;
          }
          _tmp = i + 1 | 0;
          _tmp$2 = tries$2;
          continue;
        } else {
          _tmp = i + 1 | 0;
          continue;
        }
      } else {
        return true;
      }
    }
  }
  function _M0FPB18fixed__quick__sortGiE(arr, pred, limit) {
    let _tmp = limit;
    let _tmp$2 = arr;
    let _tmp$3 = pred;
    let _tmp$4 = true;
    let _tmp$5 = true;
    while (true) {
      const limit$2 = _tmp;
      const arr$2 = _tmp$2;
      const pred$2 = _tmp$3;
      const was_partitioned = _tmp$4;
      const balanced = _tmp$5;
      const len = arr$2.end - arr$2.start | 0;
      if (len <= 16) {
        if (len >= 2) {
          _M0FPB19fixed__bubble__sortGiE(arr$2);
        }
        return undefined;
      }
      if (limit$2 === 0) {
        _M0FPB17fixed__heap__sortGiE(arr$2);
        return undefined;
      }
      const _bind = _M0FPB20fixed__choose__pivotGiE(arr$2);
      const _pivot_index = _bind._0;
      const _likely_sorted = _bind._1;
      if (was_partitioned && (balanced && _likely_sorted)) {
        if (_M0FPB24fixed__try__bubble__sortGiE(arr$2)) {
          return undefined;
        }
      }
      const _bind$2 = _M0FPB16fixed__partitionGiE(arr$2, _pivot_index);
      const _pivot = _bind$2._0;
      const _partitioned = _bind$2._1;
      const _p = len - _pivot | 0;
      const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
      const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
      if (pred$2 === undefined) {
      } else {
        const _Some = pred$2;
        const _p$2 = _Some;
        if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
          let i;
          let _tmp$6 = _pivot;
          while (true) {
            const i$2 = _tmp$6;
            if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
              _tmp$6 = i$2 + 1 | 0;
              continue;
            } else {
              i = i$2;
              break;
            }
          }
          _tmp = limit$3;
          _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
          _tmp$4 = _partitioned;
          _tmp$5 = balanced$2;
          continue;
        }
      }
      const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
      const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
      if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
        _M0FPB18fixed__quick__sortGiE(left, pred$2, limit$3);
        _tmp = limit$3;
        _tmp$2 = right;
        _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      } else {
        _M0FPB18fixed__quick__sortGiE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
        _tmp = limit$3;
        _tmp$2 = left;
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
  }
  function _M0MPC15array12MutArrayView4sortGiE(self) {
    _M0FPB18fixed__quick__sortGiE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
  }
  function _M0FPB23fixed__bubble__sort__byGiE(arr, cmp) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let _tmp$2 = i;
        while (true) {
          const j = _tmp$2;
          if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
            _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
            _tmp$2 = j - 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB24fixed__choose__pivot__byN7sort__2S1750GiE(arr, cmp, swaps, a, b) {
    if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
      _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
      swaps.val = swaps.val + 1 | 0;
      return;
    } else {
      return;
    }
  }
  function _M0FPB24fixed__choose__pivot__byN7sort__3S1751GiE(arr, cmp, swaps, a, b, c) {
    _M0FPB24fixed__choose__pivot__byN7sort__2S1750GiE(arr, cmp, swaps, a, b);
    _M0FPB24fixed__choose__pivot__byN7sort__2S1750GiE(arr, cmp, swaps, b, c);
    _M0FPB24fixed__choose__pivot__byN7sort__2S1750GiE(arr, cmp, swaps, a, b);
  }
  function _M0FPB24fixed__choose__pivot__byGiE(arr, cmp) {
    const len = arr.end - arr.start | 0;
    const swaps = new _M0TPB8MutLocalGiE(0);
    const b = Math.imul(len / 4 | 0, 2) | 0;
    if (len >= 8) {
      const a = Math.imul(len / 4 | 0, 1) | 0;
      const c = Math.imul(len / 4 | 0, 3) | 0;
      if (len > 50) {
        _M0FPB24fixed__choose__pivot__byN7sort__3S1751GiE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
        _M0FPB24fixed__choose__pivot__byN7sort__3S1751GiE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
        _M0FPB24fixed__choose__pivot__byN7sort__3S1751GiE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
      }
      _M0FPB24fixed__choose__pivot__byN7sort__3S1751GiE(arr, cmp, swaps, a, b, c);
    }
    if (swaps.val === 12) {
      _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
      return { _0: (len - b | 0) - 1 | 0, _1: true };
    } else {
      return { _0: b, _1: swaps.val === 0 };
    }
  }
  function _M0FPB21fixed__sift__down__byGiE(arr, index, cmp) {
    const len = arr.end - arr.start | 0;
    const half = len / 2 | 0;
    let _tmp = index;
    while (true) {
      const index$2 = _tmp;
      if (index$2 < half) {
        const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
        const right = left + 1 | 0;
        const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
        if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
          return undefined;
        }
        _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child);
        _tmp = child;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB21fixed__heap__sort__byGiE(arr, cmp) {
    const len = arr.end - arr.start | 0;
    const _bind = len / 2 | 0;
    let _tmp = _bind - 1 | 0;
    let _tmp$2 = _bind > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        _M0FPB21fixed__sift__down__byGiE(arr, i, cmp);
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$3 = len - 1 | 0;
    let _tmp$4 = len > 1;
    while (true) {
      const i = _tmp$3;
      const _more = _tmp$4;
      if (_more) {
        _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
        _M0FPB21fixed__sift__down__byGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0, cmp);
        _tmp$3 = i - 1 | 0;
        _tmp$4 = i > 1;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPB20fixed__partition__byGiE(arr, cmp, pivot_index) {
    _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
    const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
    const _bind = (arr.end - arr.start | 0) - 1 | 0;
    let _tmp = 0;
    let _tmp$2 = 0;
    let _tmp$3 = true;
    while (true) {
      const j = _tmp;
      const i = _tmp$2;
      const partitioned = _tmp$3;
      if (j < _bind) {
        if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
          if (i !== j) {
            _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
            _tmp = j + 1 | 0;
            _tmp$2 = i + 1 | 0;
            _tmp$3 = false;
            continue;
          } else {
            _tmp = j + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue;
          }
        } else {
          _tmp = j + 1 | 0;
          continue;
        }
      } else {
        _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
        return { _0: i, _1: partitioned };
      }
    }
  }
  function _M0FPB28fixed__try__bubble__sort__byGiE(arr, cmp) {
    const _bind = arr.end - arr.start | 0;
    let _tmp = 1;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp;
      const tries = _tmp$2;
      if (i < _bind) {
        let sorted;
        let _tmp$3 = i;
        let _tmp$4 = true;
        while (true) {
          const j = _tmp$3;
          const sorted$2 = _tmp$4;
          if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
            _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
            _tmp$3 = j - 1 | 0;
            _tmp$4 = false;
            continue;
          } else {
            sorted = sorted$2;
            break;
          }
        }
        if (!sorted) {
          const tries$2 = tries + 1 | 0;
          if (tries$2 > 8) {
            return false;
          }
          _tmp = i + 1 | 0;
          _tmp$2 = tries$2;
          continue;
        } else {
          _tmp = i + 1 | 0;
          continue;
        }
      } else {
        return true;
      }
    }
  }
  function _M0FPB22fixed__quick__sort__byGiE(arr, cmp, pred, limit) {
    let _tmp = limit;
    let _tmp$2 = arr;
    let _tmp$3 = pred;
    let _tmp$4 = true;
    let _tmp$5 = true;
    while (true) {
      const limit$2 = _tmp;
      const arr$2 = _tmp$2;
      const pred$2 = _tmp$3;
      const was_partitioned = _tmp$4;
      const balanced = _tmp$5;
      const len = arr$2.end - arr$2.start | 0;
      if (len <= 16) {
        if (len >= 2) {
          _M0FPB23fixed__bubble__sort__byGiE(arr$2, cmp);
        }
        return undefined;
      }
      if (limit$2 === 0) {
        _M0FPB21fixed__heap__sort__byGiE(arr$2, cmp);
        return undefined;
      }
      const _bind = _M0FPB24fixed__choose__pivot__byGiE(arr$2, cmp);
      const _pivot_index = _bind._0;
      const _likely_sorted = _bind._1;
      if (was_partitioned && (balanced && _likely_sorted)) {
        if (_M0FPB28fixed__try__bubble__sort__byGiE(arr$2, cmp)) {
          return undefined;
        }
      }
      const _bind$2 = _M0FPB20fixed__partition__byGiE(arr$2, cmp, _pivot_index);
      const _pivot = _bind$2._0;
      const _partitioned = _bind$2._1;
      const _p = len - _pivot | 0;
      const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
      const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
      if (pred$2 === undefined) {
      } else {
        const _Some = pred$2;
        const _p$2 = _Some;
        if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
          let i;
          let _tmp$6 = _pivot;
          while (true) {
            const i$2 = _tmp$6;
            if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
              _tmp$6 = i$2 + 1 | 0;
              continue;
            } else {
              i = i$2;
              break;
            }
          }
          _tmp = limit$3;
          _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
          _tmp$4 = _partitioned;
          _tmp$5 = balanced$2;
          continue;
        }
      }
      const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
      const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
      if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
        _M0FPB22fixed__quick__sort__byGiE(left, cmp, pred$2, limit$3);
        _tmp = limit$3;
        _tmp$2 = right;
        _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      } else {
        _M0FPB22fixed__quick__sort__byGiE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
        _tmp = limit$3;
        _tmp$2 = left;
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
  }
  function _M0MPC15array12MutArrayView8sort__byGiE(self, cmp) {
    _M0FPB22fixed__quick__sort__byGiE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
  }
  function _M0MPC15array5Array4sortGiE(self) {
    const _bind = self.len;
    _M0MPC15array12MutArrayView4sortGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind));
  }
  function _M0MPC15array5Array8sort__byGiE(self, cmp) {
    const _bind = self.len;
    _M0MPC15array12MutArrayView8sort__byGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind), cmp);
  }
  function _M0MPC15array5Array12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst.buf, dst_offset, src.buf, src_offset, len);
  }
  function _M0MPC15array5Array4makeGiE(len, elem) {
    const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        arr.buf[i] = elem;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return arr;
  }
  function _M0MPC15array5Array4makeGbE(len, elem) {
    const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        arr.buf[i] = elem;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return arr;
  }
  function _M0MPC15array5Array3popGiE(self) {
    const len = self.len;
    if (len === 0) {
      return undefined;
    } else {
      const index = len - 1 | 0;
      const v = self.buf[index];
      self.len = index;
      return v;
    }
  }
  function _M0MPC15array5Array4copyGiE(self) {
    const len = self.len;
    if (len === 0) {
      return new _M0TPB5ArrayGiE([], 0);
    }
    const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
    _M0MPC15array5Array12unsafe__blitGiE(arr, 0, self, 0, len);
    return arr;
  }
  function _M0FPC28internal7strconv10range__errGuE() {
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
    return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGuE() {
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGdE() {
    return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
    let _tmp = self;
    let _tmp$2 = init;
    let _tmp$3 = 0;
    while (true) {
      const str = _tmp;
      const ret = _tmp$2;
      const len = _tmp$3;
      _L: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          if (_x >= 48 && _x <= 57) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            _tmp$2 = f(_x - 48 | 0, ret);
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            if (_x === 95) {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              _tmp = _x$2;
              continue;
            } else {
              break _L;
            }
          }
        } else {
          break _L;
        }
      }
      return { _0: str, _1: ret, _2: len };
    }
  }
  function _M0FPC28internal7strconv13parse__digits(s, x) {
    return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
  }
  function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
    let _tmp = s;
    let _tmp$2 = x;
    let _tmp$3 = 0;
    while (true) {
      const s$2 = _tmp;
      const x$2 = _tmp$2;
      const len = _tmp$3;
      let s$3;
      _L: {
        if ((s$2.end - s$2.start | 0) >= 1) {
          const _x = s$2.str.charCodeAt(s$2.start);
          if (_x >= 48 && _x <= 57) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
              _tmp = _x$2;
              _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
              _tmp$3 = len + 1 | 0;
              continue;
            } else {
              s$3 = s$2;
              break _L;
            }
          } else {
            if (_x === 95) {
              const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
              _tmp = _x$2;
              continue;
            } else {
              s$3 = s$2;
              break _L;
            }
          }
        } else {
          s$3 = s$2;
          break _L;
        }
      }
      return { _0: s$3, _1: x$2, _2: len };
    }
  }
  function _M0FPC28internal7strconv17parse__scientific(s) {
    let s$2 = s;
    let neg_exp = false;
    let rest;
    let ch;
    _L: {
      _L$2: {
        const _bind = s$2;
        if ((_bind.end - _bind.start | 0) >= 1) {
          const _x = _bind.str.charCodeAt(_bind.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
              rest = _x$2;
              ch = _x;
              break _L$2;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
              rest = _x$3;
              ch = _x;
              break _L$2;
            }
          }
        }
        break _L;
      }
      neg_exp = ch === 45;
      s$2 = rest;
    }
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        if (_x >= 48 && _x <= 57) {
          const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS1963, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
          const _s = _bind$2._0;
          const _exp_num = _bind$2._1;
          return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
    }
    return undefined;
  }
  function _M0FPC28internal7strconv13parse__number(s) {
    let s$2;
    let negative;
    _L: {
      let rest;
      _L$2: {
        if ((s.end - s.start | 0) >= 1) {
          const _x = s.str.charCodeAt(s.start);
          switch (_x) {
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
              s$2 = _x$2;
              negative = true;
              break _L;
            }
            case 43: {
              const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
              rest = _x$3;
              break _L$2;
            }
            default: {
              rest = s;
              break _L$2;
            }
          }
        } else {
          rest = s;
          break _L$2;
        }
      }
      s$2 = rest;
      negative = false;
      break _L;
    }
    if ((s$2.end - s$2.start | 0) === 0) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    }
    const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
    const _s = _bind._0;
    const _mantissa = _bind._1;
    const _consumed = _bind._2;
    let mantissa = _mantissa;
    let s$3 = _s;
    let n_digits = _consumed;
    let n_after_dot = 0;
    let exponent = 0n;
    const _bind$2 = s$3;
    if ((_bind$2.end - _bind$2.start | 0) >= 1) {
      const _x = _bind$2.str.charCodeAt(_bind$2.start);
      if (_x === 46) {
        const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
        s$3 = _x$2;
        const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
        const _new_s = _bind$3._0;
        const _new_mantissa = _bind$3._1;
        const _consumed_digit = _bind$3._2;
        s$3 = _new_s;
        mantissa = _new_mantissa;
        n_after_dot = _consumed_digit;
        exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
      }
    }
    n_digits = n_digits + n_after_dot | 0;
    if (n_digits === 0) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    }
    let exp_number = 0n;
    let rest;
    _L$2: {
      _L$3: {
        const _bind$3 = s$3;
        if ((_bind$3.end - _bind$3.start | 0) >= 1) {
          const _x = _bind$3.str.charCodeAt(_bind$3.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
              rest = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
              rest = _x$3;
              break _L$3;
            }
          }
        }
        break _L$2;
      }
      const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
      let _bind$4;
      if (_bind$3 === undefined) {
        return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
      } else {
        const _Some = _bind$3;
        _bind$4 = _Some;
      }
      const _new_s = _bind$4._0;
      const _exp_number_val = _bind$4._1;
      s$3 = _new_s;
      exp_number = _exp_number_val;
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    const _bind$3 = s$3;
    if ((_bind$3.end - _bind$3.start | 0) === 0) {
      if (n_digits <= 19) {
        return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
      }
      n_digits = n_digits - 19 | 0;
      let many_digits = false;
      let _tmp = s.str;
      let _tmp$2 = s.start;
      let _tmp$3 = s.end;
      _L$3: while (true) {
        const s_str = _tmp;
        const s_start = _tmp$2;
        const s_end = _tmp$3;
        _L$4: {
          let rest$2;
          let ch;
          _L$5: {
            if ((s_end - s_start | 0) >= 1) {
              const _x = s_str.charCodeAt(s_start);
              switch (_x) {
                case 48: {
                  const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                  rest$2 = _x$2;
                  ch = _x;
                  break _L$5;
                }
                case 46: {
                  const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                  rest$2 = _x$3;
                  ch = _x;
                  break _L$5;
                }
                default: {
                  break _L$4;
                }
              }
            } else {
              break _L$4;
            }
          }
          n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
          _tmp = rest$2.str;
          _tmp$2 = rest$2.start;
          _tmp$3 = rest$2.end;
          continue;
        }
        break;
      }
      if (n_digits > 0) {
        many_digits = true;
        mantissa = 0n;
        const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
        const _s$2 = _bind$4._0;
        const _new_mantissa = _bind$4._1;
        const _consumed_digit = _bind$4._2;
        mantissa = _new_mantissa;
        let _tmp$4;
        if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
          _tmp$4 = _consumed_digit;
        } else {
          if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
            const _tmp$5 = _s$2.str;
            const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
            let _tmp$6;
            if (_bind$5 === undefined) {
              _tmp$6 = _s$2.end;
            } else {
              const _Some = _bind$5;
              _tmp$6 = _Some;
            }
            const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
            const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
            const _new_mantissa$2 = _bind$6._1;
            const _consumed_digit$2 = _bind$6._2;
            mantissa = _new_mantissa$2;
            _tmp$4 = _consumed_digit$2;
          } else {
            return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
          }
        }
        exponent = BigInt.asUintN(64, BigInt(_tmp$4));
        exponent = BigInt.asUintN(64, exponent + exp_number);
      }
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
    } else {
      return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
    }
  }
  function _M0FPC28internal7strconv15parse__inf__nan(rest) {
    let pos;
    let rest$2;
    _L: {
      let rest$3;
      _L$2: {
        if ((rest.end - rest.start | 0) >= 1) {
          const _x = rest.str.charCodeAt(rest.start);
          switch (_x) {
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
              pos = false;
              rest$2 = _x$2;
              break _L;
            }
            case 43: {
              const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
              rest$3 = _x$3;
              break _L$2;
            }
            default: {
              rest$3 = rest;
              break _L$2;
            }
          }
        } else {
          rest$3 = rest;
          break _L$2;
        }
      }
      pos = true;
      rest$2 = rest$3;
      break _L;
    }
    let _cursor_297 = 0;
    const _input_end_299 = rest$2.end - rest$2.start | 0;
    let _accept_state_300 = -1;
    let _match_end_301 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        if ((_cursor_297 + 2 | 0) < _input_end_299) {
          let _labelled_block_result$3;
          _L$4: {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_322 < 79) {
                if (_next_char_322 < 74) {
                  if (_next_char_322 < 73) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_322 > 77) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_322 > 104) {
                  if (_next_char_322 < 110) {
                    if (_next_char_322 < 106) {
                      _labelled_block_result$3 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_322 > 110) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$5;
            _L$6: {
              const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_320 < 66) {
                if (_next_char_320 < 65) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                }
              } else {
                if (_next_char_320 > 96) {
                  if (_next_char_320 < 98) {
                    _labelled_block_result$5 = undefined;
                    break _L$6;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$6;
            _L$7: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$6 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _accept_state_300 = 0;
              _match_end_301 = _cursor_297;
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_316 < 79) {
              if (_next_char_316 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$5;
              }
            } else {
              if (_next_char_316 > 109) {
                if (_next_char_316 < 111) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_314 < 71) {
              if (_next_char_314 < 70) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_314 > 101) {
                if (_next_char_314 < 103) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            let _labelled_block_result$6;
            _L$7: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_312 < 74) {
                if (_next_char_312 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                }
              } else {
                if (_next_char_312 > 104) {
                  if (_next_char_312 < 106) {
                    _labelled_block_result$6 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if ((_cursor_297 + 3 | 0) < _input_end_299) {
              let _labelled_block_result$7;
              _L$8: {
                const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
                _cursor_297 = _cursor_297 + 1 | 0;
                if (_next_char_310 < 79) {
                  if (_next_char_310 < 78) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  }
                } else {
                  if (_next_char_310 > 109) {
                    if (_next_char_310 < 111) {
                      _labelled_block_result$7 = undefined;
                      break _L$8;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              let _labelled_block_result$8;
              _L$9: {
                const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
                _cursor_297 = _cursor_297 + 1 | 0;
                if (_next_char_308 < 74) {
                  if (_next_char_308 < 73) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  }
                } else {
                  if (_next_char_308 > 104) {
                    if (_next_char_308 < 106) {
                      _labelled_block_result$8 = undefined;
                      break _L$9;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              let _labelled_block_result$9;
              _L$10: {
                const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
                _cursor_297 = _cursor_297 + 1 | 0;
                if (_next_char_306 < 85) {
                  if (_next_char_306 < 84) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  }
                } else {
                  if (_next_char_306 > 115) {
                    if (_next_char_306 < 117) {
                      _labelled_block_result$9 = undefined;
                      break _L$10;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              let _labelled_block_result$10;
              _L$11: {
                const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
                _cursor_297 = _cursor_297 + 1 | 0;
                if (_next_char_304 < 90) {
                  if (_next_char_304 < 89) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  }
                } else {
                  if (_next_char_304 > 120) {
                    if (_next_char_304 < 122) {
                      _labelled_block_result$10 = undefined;
                      break _L$11;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              if (_cursor_297 < _input_end_299) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$2 = undefined;
                break _L$3;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          } else {
            _labelled_block_result$2 = undefined;
            break _L$3;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      _accept_state_300 = 1;
      _match_end_301 = _cursor_297;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind = _accept_state_300;
    switch (_bind) {
      case 0: {
        return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
      }
      case 1: {
        return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
      }
      default: {
        return _M0FPC28internal7strconv11syntax__errGdE();
      }
    }
  }
  function _M0FPC28internal7strconv12checked__mul(a, b) {
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
      return _M0FPC28internal7strconv12checked__mulN6constrS2091;
    }
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
      return b;
    }
    if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
      return a;
    }
    if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
      return undefined;
    }
    if (b === 0n) {
      $panic();
    }
    const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
    if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
      return undefined;
    }
    return BigInt.asUintN(64, a * b);
  }
  function _M0FPC28internal7strconv17check__underscore(str) {
    if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
      let rest;
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            rest = _x$2;
            break;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            rest = _x$3;
            break;
          }
          default: {
            rest = str;
          }
        }
      } else {
        rest = str;
      }
      let rest$2;
      let allow_underscore;
      let hex;
      _L: {
        let _cursor_216 = 0;
        const _input_end_218 = rest.end - rest.start | 0;
        let _accept_state_219 = -1;
        let _match_end_220 = -1;
        let _labelled_block_result;
        _L$2: {
          if ((_cursor_216 + 1 | 0) < _input_end_218) {
            if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
              _cursor_216 = _cursor_216 + 1 | 0;
              let _labelled_block_result$2;
              _L$3: {
                let _labelled_block_result$3;
                _L$4: {
                  let _labelled_block_result$4;
                  _L$5: {
                    const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                    _cursor_216 = _cursor_216 + 1 | 0;
                    if (_next_char_222 < 89) {
                      if (_next_char_222 < 79) {
                        if (_next_char_222 === 66) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        if (_next_char_222 > 79) {
                          if (_next_char_222 < 88) {
                            _labelled_block_result = undefined;
                            break _L$2;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          }
                        } else {
                          _labelled_block_result$3 = undefined;
                          break _L$4;
                        }
                      }
                    } else {
                      if (_next_char_222 > 97) {
                        if (_next_char_222 < 112) {
                          if (_next_char_222 < 99) {
                            _labelled_block_result$2 = undefined;
                            break _L$3;
                          } else {
                            if (_next_char_222 > 110) {
                              _labelled_block_result$3 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          }
                        } else {
                          if (_next_char_222 > 119) {
                            if (_next_char_222 < 121) {
                              _labelled_block_result$4 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  }
                  _accept_state_219 = 2;
                  _match_end_220 = _cursor_216;
                  _labelled_block_result = undefined;
                  break _L$2;
                }
                _accept_state_219 = 1;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 0;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        const _bind = _accept_state_219;
        switch (_bind) {
          case 2: {
            const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
            rest$2 = rest$3;
            allow_underscore = true;
            hex = true;
            break _L;
          }
          case 1: {
            const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
            rest$2 = rest$4;
            allow_underscore = true;
            hex = false;
            break _L;
          }
          case 0: {
            const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
            rest$2 = rest$5;
            allow_underscore = true;
            hex = false;
            break _L;
          }
          default: {
            rest$2 = rest;
            allow_underscore = false;
            hex = false;
            break _L;
          }
        }
      }
      let _tmp = rest$2.str;
      let _tmp$2 = rest$2.start;
      let _tmp$3 = rest$2.end;
      let _tmp$4 = allow_underscore;
      let _tmp$5 = false;
      while (true) {
        const rest_str = _tmp;
        const rest_start = _tmp$2;
        const rest_end = _tmp$3;
        const allow_underscore$2 = _tmp$4;
        const follow_underscore = _tmp$5;
        let rest$3;
        _L$2: {
          _L$3: {
            let rest$4;
            _L$4: {
              _L$5: {
                let rest$5;
                _L$6: {
                  let rest$6;
                  _L$7: {
                    if ((rest_end - rest_start | 0) === 0) {
                      return true;
                    } else {
                      if ((rest_end - rest_start | 0) === 1) {
                        const _x = rest_str.charCodeAt(rest_start);
                        if (_x === 95) {
                          return false;
                        } else {
                          if (_x >= 48 && _x <= 57) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            rest$6 = _x$2;
                            break _L$7;
                          } else {
                            if (_x >= 97 && _x <= 102) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 101) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x >= 65 && _x <= 70) {
                                const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                if (hex) {
                                  rest$5 = _x$2;
                                  break _L$6;
                                } else {
                                  if (_x === 69) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              } else {
                                if (_x === 46) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 43) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (_x === 45) {
                                      if (follow_underscore === true) {
                                        break _L$5;
                                      } else {
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                        rest$4 = _x$2;
                                        break _L$4;
                                      }
                                    } else {
                                      if (follow_underscore === true) {
                                        break _L$3;
                                      } else {
                                        const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                        let _tmp$6;
                                        if (_bind === undefined) {
                                          _tmp$6 = rest_end;
                                        } else {
                                          const _Some = _bind;
                                          _tmp$6 = _Some;
                                        }
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                        rest$3 = _x$2;
                                        break _L$2;
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      } else {
                        const _x = rest_str.charCodeAt(rest_start);
                        if (_x === 95) {
                          if (allow_underscore$2 === false) {
                            return false;
                          } else {
                            const _bind = rest_start + 1 | 0;
                            _tmp$2 = _bind;
                            _tmp$4 = false;
                            _tmp$5 = true;
                            continue;
                          }
                        } else {
                          if (_x >= 48 && _x <= 57) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            rest$6 = _x$2;
                            break _L$7;
                          } else {
                            if (_x >= 97 && _x <= 102) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 101) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x >= 65 && _x <= 70) {
                                const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                if (hex) {
                                  rest$5 = _x$2;
                                  break _L$6;
                                } else {
                                  if (_x === 69) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              } else {
                                if (_x === 46) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 43) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (_x === 45) {
                                      if (follow_underscore === true) {
                                        break _L$5;
                                      } else {
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                        rest$4 = _x$2;
                                        break _L$4;
                                      }
                                    } else {
                                      if (follow_underscore === true) {
                                        break _L$3;
                                      } else {
                                        const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                        let _tmp$6;
                                        if (_bind === undefined) {
                                          _tmp$6 = rest_end;
                                        } else {
                                          const _Some = _bind;
                                          _tmp$6 = _Some;
                                        }
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                        rest$3 = _x$2;
                                        break _L$2;
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                  _tmp = rest$6.str;
                  _tmp$2 = rest$6.start;
                  _tmp$3 = rest$6.end;
                  _tmp$4 = true;
                  _tmp$5 = false;
                  continue;
                }
                _tmp = rest$5.str;
                _tmp$2 = rest$5.start;
                _tmp$3 = rest$5.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              return false;
            }
            _tmp = rest$4.str;
            _tmp$2 = rest$4.start;
            _tmp$3 = rest$4.end;
            _tmp$4 = false;
            _tmp$5 = false;
            continue;
          }
          return false;
        }
        _tmp = rest$3.str;
        _tmp$2 = rest$3.start;
        _tmp$3 = rest$3.end;
        _tmp$4 = false;
        _tmp$5 = false;
        continue;
      }
    } else {
      return true;
    }
  }
  function _M0FPC28internal7strconv14eisel__umul128(a, b) {
    return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
  }
  function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
    if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
      return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
    }
    if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
      return _M0FPC16double14not__a__number;
    }
    const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
    const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
    const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
    const _p = table_index + 1 | 0;
    const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
    const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
    const leading_zeros = $i64_clz(mantissa);
    const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
    let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
    const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
    let product_hi = product.hi;
    let product_lo = product.lo;
    if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
      const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
      let merged_hi = product_hi;
      const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
      if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
        merged_hi = BigInt.asUintN(64, merged_hi + 1n);
      }
      if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
        return _M0FPC16double14not__a__number;
      }
      product_hi = merged_hi;
      product_lo = merged_lo;
    }
    const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
    let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
    result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
    if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
      return _M0FPC16double14not__a__number;
    }
    result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
      result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
      result_exp2 = result_exp2 + 1 | 0;
    }
    if (result_exp2 <= 0 || result_exp2 >= 2047) {
      return _M0FPC16double14not__a__number;
    }
    const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
    let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
    if (negative) {
      result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
    }
    return $i64_reinterpret_f64(result_bits);
  }
  function _M0MPC28internal7strconv7Decimal9new__priv() {
    return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
  }
  function _M0MPC28internal7strconv7Decimal4trim(self) {
    while (true) {
      let _tmp;
      if (self.digits_num > 0) {
        const _tmp$2 = self.digits;
        const _tmp$3 = self.digits_num - 1 | 0;
        _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        self.digits_num = self.digits_num - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (self.digits_num === 0) {
      self.decimal_point = 0;
      return;
    } else {
      return;
    }
  }
  function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
    const d = _M0MPC28internal7strconv7Decimal9new__priv();
    let has_dp = false;
    let has_digits = false;
    let rest;
    _L: {
      _L$2: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              d.negative = true;
              rest = _x$2;
              break;
            }
            case 43: {
              rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              break;
            }
            default: {
              break _L$2;
            }
          }
        } else {
          break _L$2;
        }
        break _L;
      }
      rest = str;
    }
    let rest$2;
    let _tmp = rest;
    while (true) {
      const rest$3 = _tmp;
      let rest$4;
      _L$2: {
        _L$3: {
          if ((rest$3.end - rest$3.start | 0) >= 1) {
            const _x = rest$3.str.charCodeAt(rest$3.start);
            if (_x === 95) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              _tmp = _x$2;
              continue;
            } else {
              if (_x === 46) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                if (!has_dp) {
                  has_dp = true;
                  d.decimal_point = d.digits_num;
                  _tmp = _x$2;
                  continue;
                } else {
                  const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind.$tag === 1) {
                    const _ok = _bind;
                    _ok._0;
                  } else {
                    return _bind;
                  }
                }
              } else {
                if (_x >= 48 && _x <= 57) {
                  const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                  has_digits = true;
                  if (_x === 48 && d.digits_num === 0) {
                    d.decimal_point = d.decimal_point - 1 | 0;
                    _tmp = _x$2;
                    continue;
                  }
                  if (d.digits_num < d.digits.length) {
                    const _tmp$2 = d.digits;
                    const _tmp$3 = d.digits_num;
                    if (_tmp$3 >>> 0 < _tmp$2.length) {
                      _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                    } else {
                      $oob();
                    }
                    d.digits_num = d.digits_num + 1 | 0;
                  } else {
                    if (!has_dp) {
                      d.overflowed = d.overflowed + 1 | 0;
                    }
                    if (_x !== 48) {
                      d.truncated = true;
                    }
                  }
                  _tmp = _x$2;
                  continue;
                } else {
                  rest$4 = rest$3;
                  break _L$3;
                }
              }
            }
          } else {
            rest$4 = rest$3;
            break _L$3;
          }
          break _L$2;
        }
        rest$2 = rest$4;
        break;
      }
      continue;
    }
    if (has_digits) {
      if (!has_dp) {
        d.decimal_point = d.digits_num;
      }
      let rest$3;
      let rest$4;
      _L$2: {
        _L$3: {
          if ((rest$2.end - rest$2.start | 0) >= 1) {
            const _x = rest$2.str.charCodeAt(rest$2.start);
            switch (_x) {
              case 101: {
                const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                rest$4 = _x$2;
                break _L$3;
              }
              case 69: {
                const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                rest$4 = _x$3;
                break _L$3;
              }
              default: {
                rest$3 = rest$2;
              }
            }
          } else {
            rest$3 = rest$2;
          }
          break _L$2;
        }
        let exp_sign = 1;
        let rest$5;
        if ((rest$4.end - rest$4.start | 0) >= 1) {
          const _x = rest$4.str.charCodeAt(rest$4.start);
          switch (_x) {
            case 43: {
              rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
              break;
            }
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
              exp_sign = -1;
              rest$5 = _x$2;
              break;
            }
            default: {
              rest$5 = rest$4;
            }
          }
        } else {
          rest$5 = rest$4;
        }
        _L$4: {
          _L$5: {
            if ((rest$5.end - rest$5.start | 0) >= 1) {
              const _x = rest$5.str.charCodeAt(rest$5.start);
              if (_x >= 48 && _x <= 57) {
                const effective_dp = d.decimal_point + d.overflowed | 0;
                const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
                let exp = 0;
                let rest$6;
                let _tmp$2 = rest$5;
                while (true) {
                  const rest$7 = _tmp$2;
                  let rest$8;
                  _L$6: {
                    if ((rest$7.end - rest$7.start | 0) >= 1) {
                      const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                      if (_x$2 === 95) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        if (_x$2 >= 48 && _x$2 <= 57) {
                          const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                          if (exp < exp_limit) {
                            exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                            if (exp > exp_limit) {
                              exp = exp_limit;
                            }
                          }
                          _tmp$2 = _x$3;
                          continue;
                        } else {
                          rest$8 = rest$7;
                          break _L$6;
                        }
                      }
                    } else {
                      rest$8 = rest$7;
                      break _L$6;
                    }
                  }
                  rest$6 = rest$8;
                  break;
                }
                d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
                rest$3 = rest$6;
              } else {
                break _L$5;
              }
            } else {
              break _L$5;
            }
            break _L$4;
          }
          const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
          if (_bind.$tag === 1) {
            const _ok = _bind;
            rest$3 = _ok._0;
          } else {
            return _bind;
          }
        }
      }
      if ((rest$3.end - rest$3.start | 0) === 0) {
        _M0MPC28internal7strconv7Decimal4trim(d);
        return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
      } else {
        return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  }
  function _M0FPC28internal7strconv20parse__decimal__priv(str) {
    return _M0FPC28internal7strconv26parse__decimal__from__view(str);
  }
  function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
    const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
    let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
    const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
    if (negative) {
      bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
    }
    return bits;
  }
  function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
    if (d < 0 || d >= self.digits_num) {
      return false;
    }
    let _tmp;
    const _tmp$2 = self.digits;
    if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
      _tmp = (d + 1 | 0) === self.digits_num;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      if (self.truncated) {
        return true;
      }
      let _tmp$3;
      if (d > 0) {
        const _tmp$4 = self.digits;
        const _tmp$5 = d - 1 | 0;
        _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
      } else {
        _tmp$3 = false;
      }
      return _tmp$3;
    }
    const _tmp$3 = self.digits;
    return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
  }
  function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
    if (self.decimal_point > 20) {
      return 18446744073709551615n;
    }
    let _tmp = 0n;
    let _tmp$2 = 0;
    while (true) {
      const n = _tmp;
      const i = _tmp$2;
      if (i < self.decimal_point && i < self.digits_num) {
        const _tmp$3 = BigInt.asUintN(64, n * 10n);
        const _tmp$4 = self.digits;
        const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
        _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        let n$2;
        let _tmp$3 = n;
        let _tmp$4 = i;
        while (true) {
          const n$3 = _tmp$3;
          const i$2 = _tmp$4;
          if (i$2 < self.decimal_point) {
            _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
            _tmp$4 = i$2 + 1 | 0;
            continue;
          } else {
            n$2 = n$3;
            break;
          }
        }
        return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
      }
    }
  }
  function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
    const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
    const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
    const _bind = cheat_num.length;
    let less;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const code_unit = cheat_num.charCodeAt(i);
        if (i >= self.digits_num) {
          less = true;
          break;
        }
        const d = code_unit - 48 | 0;
        const _tmp$2 = self.digits;
        if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
          const _tmp$3 = self.digits;
          less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
          break;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        less = false;
        break;
      }
    }
    return less ? new_digits - 1 | 0 : new_digits;
  }
  function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
    const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
    let read_index = self.digits_num - 1 | 0;
    let write_index = self.digits_num + new_digits | 0;
    let acc = 0n;
    while (true) {
      if (read_index >= 0) {
        const _tmp = self.digits;
        const _tmp$2 = read_index;
        const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
        const d = BigInt.asUintN(64, BigInt(_p));
        acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
        const _tmp$3 = acc;
        if (10n === 0n) {
          $panic();
        }
        const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
        const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
        write_index = write_index - 1 | 0;
        if (write_index < self.digits.length) {
          const _tmp$4 = self.digits;
          const _tmp$5 = write_index;
          if (_tmp$5 >>> 0 < _tmp$4.length) {
            _tmp$4[_tmp$5] = rem & 255;
          } else {
            $oob();
          }
        } else {
          if (rem !== 0) {
            self.truncated = true;
          }
        }
        acc = quo;
        read_index = read_index - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
        const _tmp = acc;
        if (10n === 0n) {
          $panic();
        }
        const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
        const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
        write_index = write_index - 1 | 0;
        if (write_index < self.digits.length) {
          const _tmp$2 = self.digits;
          const _tmp$3 = write_index;
          if (_tmp$3 >>> 0 < _tmp$2.length) {
            _tmp$2[_tmp$3] = rem & 255;
          } else {
            $oob();
          }
        } else {
          if (rem !== 0) {
            self.truncated = true;
          }
        }
        acc = quo;
        continue;
      } else {
        break;
      }
    }
    self.digits_num = self.digits_num + new_digits | 0;
    if (self.digits_num > self.digits.length) {
      self.digits_num = self.digits.length;
    }
    self.decimal_point = self.decimal_point + new_digits | 0;
    _M0MPC28internal7strconv7Decimal4trim(self);
  }
  function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
    let read_index = 0;
    let write_index = 0;
    let acc = 0n;
    while (true) {
      if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
        if (read_index >= self.digits_num) {
          while (true) {
            if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
              acc = BigInt.asUintN(64, acc * 10n);
              read_index = read_index + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        const _tmp = self.digits;
        const _tmp$2 = read_index;
        const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
        acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
        read_index = read_index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
    const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
    while (true) {
      if (read_index < self.digits_num) {
        const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
        acc = BigInt.asUintN(64, acc & mask);
        const _tmp$3 = self.digits;
        const _tmp$4 = read_index;
        const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
        acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
        read_index = read_index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
        const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
        if (write_index < self.digits.length) {
          const _tmp = self.digits;
          const _tmp$2 = write_index;
          if (_tmp$2 >>> 0 < _tmp.length) {
            _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
          } else {
            $oob();
          }
          write_index = write_index + 1 | 0;
        } else {
          if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
            self.truncated = true;
          }
        }
        acc = BigInt.asUintN(64, acc & mask);
        acc = BigInt.asUintN(64, acc * 10n);
        continue;
      } else {
        break;
      }
    }
    self.digits_num = write_index;
    _M0MPC28internal7strconv7Decimal4trim(self);
  }
  function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
    if (self.digits_num === 0) {
      return undefined;
    }
    let s$2 = s;
    if (s$2 > 0) {
      while (true) {
        if (s$2 > 59) {
          _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
          s$2 = s$2 - 59 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
    }
    if (s$2 < 0) {
      while (true) {
        if (s$2 < -59) {
          _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
          s$2 = s$2 + 59 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
      return;
    } else {
      return;
    }
  }
  function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
    let exponent = 0;
    let mantissa = 0n;
    const effective_dp = self.decimal_point + self.overflowed | 0;
    if (self.digits_num === 0 || effective_dp < -330) {
      mantissa = 0n;
      exponent = _M0FPC28internal7strconv12double__info.bias;
      const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
    }
    if (self.decimal_point > 310) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
    self.decimal_point = self.decimal_point + self.overflowed | 0;
    while (true) {
      if (self.decimal_point > 0) {
        let n;
        if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
          n = 60;
        } else {
          const _p = self.decimal_point;
          n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
        }
        _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
        exponent = exponent + n | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      let _tmp;
      if (self.decimal_point < 0) {
        _tmp = true;
      } else {
        let _tmp$2;
        if (self.decimal_point === 0) {
          const _tmp$3 = self.digits;
          _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      }
      if (_tmp) {
        let n;
        if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
          n = 60;
        } else {
          const _p = -self.decimal_point | 0;
          n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
        }
        _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
        exponent = exponent - n | 0;
        continue;
      } else {
        break;
      }
    }
    exponent = exponent - 1 | 0;
    if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
      const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
    }
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
    _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
    mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
    if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
      mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
      exponent = exponent + 1 | 0;
      if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
        const _bind = _M0FPC28internal7strconv10range__errGuE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
      exponent = _M0FPC28internal7strconv12double__info.bias;
    }
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
    const _p = exponent & 31;
    return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
  }
  function _M0MPC28internal7strconv6Number14is__fast__path(self) {
    return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
  }
  function _M0MPC28internal7strconv6Number15try__fast__path(self) {
    if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
      let value;
      if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
        const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
        value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
      } else {
        const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
        const _tmp = self.mantissa;
        const _p = Number(BigInt.asIntN(32, shift)) | 0;
        const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
        if (_bind === undefined) {
          return _M0DTPC16option6OptionGdE4None__;
        } else {
          const _Some = _bind;
          const _mantissa = _Some;
          if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
            return _M0DTPC16option6OptionGdE4None__;
          }
          value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
        }
      }
      return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
    } else {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
  function _M0FPC28internal7strconv13parse__double(str) {
    if (!((str.end - str.start | 0) === 0)) {
      if (_M0FPC28internal7strconv17check__underscore(str)) {
        const _bind = _M0FPC28internal7strconv13parse__number(str);
        let _bind$2;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _bind$2 = _ok._0;
        } else {
          return _bind;
        }
        if (_bind$2 === undefined) {
          return _M0FPC28internal7strconv15parse__inf__nan(str);
        } else {
          const _Some = _bind$2;
          const _num = _Some;
          const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
          if (_bind$3.$tag === 1) {
            const _Some$2 = _bind$3;
            const _value = _Some$2._0;
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
          } else {
            const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
            if (fast !== fast) {
              const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
              let _tmp;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp = _ok._0;
              } else {
                return _bind$4;
              }
              return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
            } else {
              return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
            }
          }
        }
      } else {
        return _M0FPC28internal7strconv11syntax__errGdE();
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
  function _M0FPC14json20offset__to__position(input, offset) {
    const _bind = _M0MPC16string10StringView11code__units(input);
    const _bind$2 = _bind.end - _bind.start | 0;
    const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
    const _bind_buf = _bind.buf;
    const _bind_start = _bind.start;
    const _bind_end = _bind$3 + _bind.start | 0;
    const _bind$4 = _bind_end - _bind_start | 0;
    let _tmp = 0;
    let _tmp$2 = 1;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp;
      const line = _tmp$2;
      const column = _tmp$3;
      if (_ < _bind$4) {
        const code_unit = _bind_buf[_bind_start + _ | 0];
        if (code_unit === 10) {
          _tmp = _ + 1 | 0;
          _tmp$2 = line + 1 | 0;
          _tmp$3 = 0;
          continue;
        } else {
          _tmp = _ + 1 | 0;
          _tmp$3 = column + 1 | 0;
          continue;
        }
      } else {
        return new _M0TPC14json8Position(line, column);
      }
    }
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0IPC14json10ParseErrorPB4Show6output(self, logger) {
    switch (self.$tag) {
      case 5: {
        const _InvalidChar = self;
        const _x = _InvalidChar._0;
        const _line = _x.line;
        const _column = _x.column;
        const _c = _InvalidChar._1;
        logger.method_table.method_0(logger.self, "Invalid character ");
        logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char14escape_2einner(_c, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, " at line ");
        logger.method_table.method_4(logger.self, { self: _line, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      case 4: {
        logger.method_table.method_0(logger.self, "Unexpected end of file");
        return;
      }
      case 1: {
        const _DuplicateKey = self;
        const _x$2 = _DuplicateKey._0;
        const _line$2 = _x$2.line;
        const _column$2 = _x$2.column;
        const _key = _DuplicateKey._1;
        logger.method_table.method_0(logger.self, "Duplicate key ");
        logger.method_table.method_4(logger.self, { self: _M0MPC16string6String14escape_2einner(_key, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, " at line ");
        logger.method_table.method_4(logger.self, { self: _line$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      case 3: {
        const _InvalidNumber = self;
        const _x$3 = _InvalidNumber._0;
        const _line$3 = _x$3.line;
        const _column$3 = _x$3.column;
        const _s = _InvalidNumber._1;
        logger.method_table.method_0(logger.self, "Invalid number ");
        logger.method_table.method_4(logger.self, { self: _s, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, " at line ");
        logger.method_table.method_4(logger.self, { self: _line$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      case 2: {
        const _InvalidIdentEscape = self;
        const _x$4 = _InvalidIdentEscape._0;
        const _line$4 = _x$4.line;
        const _column$4 = _x$4.column;
        logger.method_table.method_0(logger.self, "Invalid escape sequence in identifier at line ");
        logger.method_table.method_4(logger.self, { self: _line$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      default: {
        logger.method_table.method_0(logger.self, "Depth limit exceeded, please increase the max_nesting_depth parameter");
        return;
      }
    }
  }
  function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
    const end = ctx.end_offset;
    let _tmp;
    let _tmp$2 = ctx.offset;
    _L: while (true) {
      const offset = _tmp$2;
      if (offset >= end) {
        _tmp = offset;
        break;
      }
      _L$2: {
        const _bind = ctx.input;
        const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
        switch (_bind$2) {
          case 32: {
            break _L$2;
          }
          case 9: {
            break _L$2;
          }
          case 13: {
            break _L$2;
          }
          case 10: {
            break _L$2;
          }
          default: {
            _tmp = offset;
            break _L;
          }
        }
      }
      _tmp$2 = offset + 1 | 0;
      continue;
    }
    ctx.offset = _tmp;
  }
  function _M0FPC14json12checked__mul(a, b) {
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
      return _M0FPC14json12checked__mulN6constrS2383;
    }
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
      return b;
    }
    if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
      return a;
    }
    if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
      return undefined;
    }
    if (b === 0n) {
      $panic();
    }
    const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
    return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
  }
  function _M0FPC14json23json__pow10__fast__path(exponent) {
    const _p = exponent & 31;
    return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
  }
  function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
    if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
      return self.negative ? -0 : 0;
    }
    if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
      return _M0FPC16double14not__a__number;
    }
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - 22n);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
      if (_bind === undefined) {
        return _M0FPC16double14not__a__number;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
          return _M0FPC16double14not__a__number;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
      }
    }
    return self.negative ? -value : value;
  }
  function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
    const _bind = ctx.input;
    const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
    const number_start = negative ? start + 1 | 0 : start;
    let _tmp = number_start;
    let _tmp$2 = 0n;
    while (true) {
      const i = _tmp;
      const acc = _tmp$2;
      if (i >= end) {
        const value = negative ? BigInt.asUintN(64, -acc) : acc;
        const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
        const _bind$3 = undefined;
        return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
      }
      const _bind$2 = ctx.input;
      const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
      const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
      if (10n === 0n) {
        $panic();
      }
      if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
        const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
        let _try_err;
        _L: {
          const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
          let value;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            value = _ok._0;
          } else {
            const _err = _bind$3;
            _try_err = _err._0;
            break _L;
          }
          const _bind$4 = s;
          return new _M0TPC14json11LexedNumber(_bind$4, value);
        }
        let _tmp$4;
        if (negative) {
          const _bind$3 = s;
          _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
        } else {
          const _bind$3 = s;
          _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
        }
        return _tmp$4;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
      continue;
    }
  }
  function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
    const _bind = ctx.input;
    const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
    let has_decimal = false;
    let has_exponent = false;
    let exponent_negative = false;
    let exponent_part = 0n;
    let fractional_digits = 0;
    let mantissa = 0n;
    let significant_digits = 0;
    let seen_nonzero = false;
    const _bind$2 = negative ? start + 1 | 0 : start;
    let _tmp = _bind$2;
    while (true) {
      const i = _tmp;
      if (i < end) {
        _L: {
          _L$2: {
            const _bind$3 = ctx.input;
            const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
            if (_bind$4 >= 48 && _bind$4 <= 57) {
              const digit = _bind$4 - 48 | 0;
              if (has_exponent) {
                if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                  const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                  exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
                }
              } else {
                if (has_decimal) {
                  fractional_digits = fractional_digits + 1 | 0;
                }
                if (digit !== 0 || seen_nonzero) {
                  seen_nonzero = true;
                  significant_digits = significant_digits + 1 | 0;
                  if (significant_digits <= 19) {
                    mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                  }
                }
              }
            } else {
              if (_bind$4 === 46) {
                has_decimal = true;
              } else {
                if (_bind$4 === 101) {
                  break _L$2;
                } else {
                  if (_bind$4 === 69) {
                    break _L$2;
                  }
                }
              }
            }
            break _L;
          }
          has_exponent = true;
          if ((i + 1 | 0) < end) {
            const _bind$3 = ctx.input;
            const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
            if (next === 45) {
              exponent_negative = true;
            }
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
    return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
  }
  function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
    const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
    if (scan.is_integer) {
      if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
        const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
        const value = scan.negative ? -v : v;
        const _bind = undefined;
        return new _M0TPC14json11LexedNumber(_bind, value);
      }
      return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
    }
    const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
    if (!(fast !== fast)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast);
    }
    if (!scan.many_digits) {
      const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
      if (!(fast$2 !== fast$2)) {
        const _bind = undefined;
        return new _M0TPC14json11LexedNumber(_bind, fast$2);
      }
    }
    const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    let _try_err;
    _L: {
      const _bind = _M0FPC28internal7strconv13parse__double(s);
      let d;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        d = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L;
      }
      const _bind$2 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$2, d);
    }
    if (scan.negative) {
      const _bind = s;
      return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
    } else {
      const _bind = s;
      return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
    }
  }
  function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
    const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
    if (ctx.preserve_number_repr) {
      const _bind = number.value;
      const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      return new _M0TPC14json11LexedNumber(_bind$2, _bind);
    } else {
      return number;
    }
  }
  function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
    if (ctx.offset < ctx.end_offset) {
      const _tmp = ctx.offset;
      const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
      let _tmp$2;
      if (_bind === -1) {
        _tmp$2 = 1;
      } else {
        const _Some = _bind;
        const _c = _Some;
        const _p = _c;
        _tmp$2 = _p <= 65535 ? 1 : 2;
      }
      ctx.offset = _tmp + _tmp$2 | 0;
      return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
    } else {
      return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
    if (ctx.offset < ctx.end_offset) {
      const _tmp = ctx.offset;
      const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
      let _tmp$2;
      if (_bind === -1) {
        _tmp$2 = 1;
      } else {
        const _Some = _bind;
        const _c = _Some;
        const _p = _c;
        _tmp$2 = _p <= 65535 ? 1 : 2;
      }
      ctx.offset = _tmp + _tmp$2 | 0;
      return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
    } else {
      return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
    if (ctx.offset < ctx.end_offset) {
      const _tmp = ctx.offset;
      const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
      let _tmp$2;
      if (_bind === -1) {
        _tmp$2 = 1;
      } else {
        const _Some = _bind;
        const _c = _Some;
        const _p = _c;
        _tmp$2 = _p <= 65535 ? 1 : 2;
      }
      ctx.offset = _tmp + _tmp$2 | 0;
      return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
    } else {
      return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
    let blame;
    if (blame$46$opt === undefined) {
      blame = ctx.offset;
    } else {
      const _Some = blame$46$opt;
      blame = _Some;
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
  }
  function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
    let blame;
    if (blame$46$opt === undefined) {
      blame = ctx.offset;
    } else {
      const _Some = blame$46$opt;
      blame = _Some;
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
  }
  function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
    let _tmp;
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$2;
      const r = _tmp$3;
      if (_ < n) {
        if (ctx.offset < ctx.end_offset) {
          const _bind = ctx.input;
          const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
          let d;
          if (unit >= 48 && unit <= 57) {
            d = unit - 48 | 0;
          } else {
            if (unit >= 65 && unit <= 70) {
              d = (unit - 65 | 0) + 10 | 0;
            } else {
              if (unit >= 97 && unit <= 102) {
                d = (unit - 97 | 0) + 10 | 0;
              } else {
                const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  d = _ok._0;
                } else {
                  return _bind$2;
                }
              }
            }
          }
          ctx.offset = ctx.offset + 1 | 0;
          _tmp$2 = _ + 1 | 0;
          _tmp$3 = r << 4 | d;
          continue;
        } else {
          return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
        }
      } else {
        _tmp = r;
        break;
      }
    }
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
  }
  function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
  }
  function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
    const escape_start = ctx.offset - 2 | 0;
    const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
    let first;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      first = _ok._0;
    } else {
      return _bind;
    }
    if (first >= 55296 && first <= 56319) {
      _L: {
        const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
        if (_bind$2 === -1) {
          break _L;
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          if (_x === 92) {
            const _scanner_data_447 = ctx.input;
            const _scanner_data_start_448 = _scanner_data_447.start;
            const _scan_cursor_453 = ctx.offset;
            if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
              $panic("lexscan: cursor is out of range");
            }
            let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
            const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
            const _start_445 = _cursor_444;
            let _accept_state_449 = -1;
            let _match_end_450 = -1;
            let _labelled_block_result;
            _L$2: {
              if (_cursor_444 < _input_end_446) {
                const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
                _cursor_444 = _cursor_444 + 1 | 0;
                if (_next_char_452 < 93) {
                  if (_next_char_452 < 92) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    if (_cursor_444 < _input_end_446) {
                      if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                        _cursor_444 = _cursor_444 + 1 | 0;
                        _accept_state_449 = 1;
                        _match_end_450 = _cursor_444;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  if (_next_char_452 > 56319) {
                    if (_next_char_452 < 57344) {
                      _accept_state_449 = 0;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
            const _bind$3 = _accept_state_449;
            switch (_bind$3) {
              case 1: {
                const _p = _match_end_450 - _scanner_data_start_448 | 0;
                ctx.offset = _p;
                break;
              }
              case 0: {
                $panic("lexscan: cursor is inside a surrogate pair");
                break;
              }
              default: {
                const _p$2 = _start_445 - _scanner_data_start_448 | 0;
                ctx.offset = _p$2;
                ctx.offset = ctx.offset + 1 | 0;
                const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
              }
            }
            const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
            let second;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              second = _ok._0;
            } else {
              return _bind$5;
            }
            return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
          } else {
            break _L;
          }
        }
      }
      return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
    } else {
      return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
    }
  }
  function _M0MPC14json12ParseContext11lex__escape(ctx) {
    const i = ctx.offset;
    if (i < ctx.end_offset) {
      const _bind = ctx.input;
      const escape = _bind.str.charCodeAt(_bind.start + i | 0);
      ctx.offset = i + 1 | 0;
      _L: {
        switch (escape) {
          case 98: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
          }
          case 102: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
          }
          case 110: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
          }
          case 114: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
          }
          case 116: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
          }
          case 34: {
            break _L;
          }
          case 92: {
            break _L;
          }
          case 47: {
            break _L;
          }
          case 117: {
            return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
          }
          default: {
            ctx.offset = i;
            return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
          }
        }
      }
      return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
    } else {
      return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
    const end = ctx.end_offset;
    const _p = end - run_start | 0;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
    const _p$2 = ctx.input;
    const base = _p$2.start;
    const _p$3 = ctx.input;
    const input = _p$3.str;
    let _tmp = ctx.offset;
    let _tmp$2 = run_start;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp;
      const start = _tmp$2;
      if (i < end) {
        const unit = input.charCodeAt(base + i | 0);
        if (unit <= 92) {
          if (unit < 32) {
            ctx.offset = i + 1 | 0;
            const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _ok._0;
            } else {
              return _bind;
            }
          }
          if (unit === 34 || unit === 92) {
            if (start < i) {
              _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
            }
            if (unit === 34) {
              ctx.offset = i + 1 | 0;
              break;
            }
            ctx.offset = i + 1 | 0;
            const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
            let _tmp$4;
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _tmp$4 = _ok._0;
            } else {
              return _bind;
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
            _tmp = ctx.offset;
            _tmp$2 = ctx.offset;
            _tmp$3 = ctx.offset + 32 | 0;
            continue;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    }
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
  }
  function _M0MPC14json12ParseContext11lex__string(ctx) {
    const string_start = ctx.offset;
    const end = ctx.end_offset;
    let _tmp = string_start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        const _bind = ctx.input;
        const c = _bind.str.charCodeAt(_bind.start + i | 0);
        if (c === 34) {
          ctx.offset = i + 1 | 0;
          const _p = ctx.input;
          const base = _p.start;
          const _p$2 = ctx.input;
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
        } else {
          if (c === 92) {
            ctx.offset = i;
            const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
            let _tmp$2;
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _tmp$2 = _ok._0;
            } else {
              return _bind$2;
            }
            return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
          } else {
            if (c < 32) {
              ctx.offset = i + 1 | 0;
              const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
  function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
    if (ctx.offset < ctx.end_offset) {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
    } else {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
    if (ctx.offset < ctx.end_offset) {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
    if (ctx.offset < ctx.end_offset) {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
    } else {
      return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
  }
  function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
  }
  function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
  }
  function _M0MPC14json12ParseContext10lex__value(ctx) {
    const _scanner_data_266 = ctx.input;
    const _scanner_data_start_267 = _scanner_data_266.start;
    const _scan_cursor_301 = ctx.offset;
    if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
    const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
    const _start_264 = _cursor_263;
    let _accept_state_268 = -1;
    let _match_end_269 = -1;
    let _match_tag_saver_0_270 = -1;
    let _tag_0_283 = -1;
    let _labelled_block_result;
    _L: {
      let _labelled_block_result$2;
      _L$2: {
        let _labelled_block_result$3;
        _L$3: {
          let _labelled_block_result$4;
          _L$4: {
            let _labelled_block_result$5;
            _L$5: {
              let _labelled_block_result$6;
              _L$6: {
                let _labelled_block_result$7;
                _L$7: {
                  let _labelled_block_result$8;
                  _L$8: {
                    let _labelled_block_result$9;
                    _L$9: {
                      let _labelled_block_result$10;
                      _L$10: {
                        let _labelled_block_result$11;
                        _L$11: {
                          let _labelled_block_result$12;
                          _L$12: {
                            _tag_0_283 = _cursor_263;
                            if (_cursor_263 < _input_end_265) {
                              let _labelled_block_result$13;
                              _L$13: {
                                const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                _cursor_263 = _cursor_263 + 1 | 0;
                                if (_next_char_287 < 58) {
                                  if (_next_char_287 < 33) {
                                    if (_next_char_287 < 13) {
                                      if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    } else {
                                      if (_next_char_287 > 13) {
                                        if (_next_char_287 < 32) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$13 = undefined;
                                          break _L$13;
                                        }
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 33) {
                                      if (_next_char_287 < 46) {
                                        if (_next_char_287 < 35) {
                                          _labelled_block_result$10 = undefined;
                                          break _L$10;
                                        } else {
                                          if (_next_char_287 > 44) {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_287 > 47) {
                                          if (_next_char_287 < 49) {
                                            _labelled_block_result$9 = undefined;
                                            break _L$9;
                                          } else {
                                            _labelled_block_result$11 = undefined;
                                            break _L$11;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 90) {
                                    if (_next_char_287 < 116) {
                                      if (_next_char_287 < 103) {
                                        if (_next_char_287 < 92) {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        } else {
                                          if (_next_char_287 > 101) {
                                            _labelled_block_result$2 = undefined;
                                            break _L$2;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_287 > 109) {
                                          if (_next_char_287 < 111) {
                                            _labelled_block_result$4 = undefined;
                                            break _L$4;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 116) {
                                        if (_next_char_287 < 124) {
                                          if (_next_char_287 < 123) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_287 > 56319) {
                                            if (_next_char_287 < 57344) {
                                              _accept_state_268 = 0;
                                              _match_end_269 = _cursor_263;
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result$7 = undefined;
                                        break _L$7;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              }
                              while (true) {
                                _tag_0_283 = _cursor_263;
                                if (_cursor_263 < _input_end_265) {
                                  let _labelled_block_result$14;
                                  _L$14: {
                                    const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                    _cursor_263 = _cursor_263 + 1 | 0;
                                    if (_next_char_285 < 49) {
                                      if (_next_char_285 < 33) {
                                        if (_next_char_285 < 13) {
                                          if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 13) {
                                            if (_next_char_285 < 32) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$14 = undefined;
                                              break _L$14;
                                            }
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 33) {
                                          if (_next_char_285 < 45) {
                                            if (_next_char_285 < 35) {
                                              _labelled_block_result$10 = undefined;
                                              break _L$10;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            if (_next_char_285 > 45) {
                                              if (_next_char_285 < 48) {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              } else {
                                                _labelled_block_result$9 = undefined;
                                                break _L$9;
                                              }
                                            } else {
                                              _labelled_block_result$12 = undefined;
                                              break _L$12;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 57) {
                                        if (_next_char_285 < 110) {
                                          if (_next_char_285 < 92) {
                                            if (_next_char_285 < 91) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$3 = undefined;
                                              break _L$3;
                                            }
                                          } else {
                                            if (_next_char_285 > 101) {
                                              if (_next_char_285 < 103) {
                                                _labelled_block_result$2 = undefined;
                                                break _L$2;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          if (_next_char_285 > 110) {
                                            if (_next_char_285 < 117) {
                                              if (_next_char_285 < 116) {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              } else {
                                                _labelled_block_result$7 = undefined;
                                                break _L$7;
                                              }
                                            } else {
                                              if (_next_char_285 > 122) {
                                                if (_next_char_285 < 124) {
                                                  _labelled_block_result$3 = undefined;
                                                  break _L$3;
                                                } else {
                                                  _labelled_block_result = undefined;
                                                  break _L;
                                                }
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            }
                                          } else {
                                            _labelled_block_result$4 = undefined;
                                            break _L$4;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result$11 = undefined;
                                        break _L$11;
                                      }
                                    }
                                  }
                                  continue;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                          _accept_state_268 = 1;
                          _match_end_269 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                            _cursor_263 = _cursor_263 + 1 | 0;
                            if (_next_char_289 < 49) {
                              if (_next_char_289 < 48) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$9 = undefined;
                                break _L$9;
                              }
                            } else {
                              if (_next_char_289 > 57) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$11 = undefined;
                                break _L$11;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        while (true) {
                          _match_tag_saver_0_270 = _tag_0_283;
                          _accept_state_268 = 2;
                          _match_end_269 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                            _cursor_263 = _cursor_263 + 1 | 0;
                            if (_next_char_291 < 58) {
                              if (_next_char_291 < 47) {
                                if (_next_char_291 < 46) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$8 = undefined;
                                  break _L$8;
                                }
                              } else {
                                if (_next_char_291 > 47) {
                                  continue;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            } else {
                              if (_next_char_291 > 68) {
                                if (_next_char_291 < 101) {
                                  if (_next_char_291 < 70) {
                                    _labelled_block_result$6 = undefined;
                                    break _L$6;
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                } else {
                                  if (_next_char_291 > 101) {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  } else {
                                    _labelled_block_result$6 = undefined;
                                    break _L$6;
                                  }
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                      }
                      _accept_state_268 = 3;
                      _match_end_269 = _cursor_263;
                      _labelled_block_result = undefined;
                      break _L;
                    }
                    _match_tag_saver_0_270 = _tag_0_283;
                    _accept_state_268 = 2;
                    _match_end_269 = _cursor_263;
                    if (_cursor_263 < _input_end_265) {
                      const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                      _cursor_263 = _cursor_263 + 1 | 0;
                      if (_next_char_292 < 69) {
                        if (_next_char_292 === 46) {
                          _labelled_block_result$8 = undefined;
                          break _L$8;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        if (_next_char_292 > 69) {
                          if (_next_char_292 === 101) {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  }
                  _accept_state_268 = 4;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_294 < 69) {
                            if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                              continue;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            if (_next_char_294 > 69) {
                              if (_next_char_294 === 101) {
                                _labelled_block_result$6 = undefined;
                                break _L$6;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 5;
                    _match_end_269 = _cursor_263;
                    if (_cursor_263 < _input_end_265) {
                      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                        _cursor_263 = _cursor_263 + 1 | 0;
                        _accept_state_268 = 5;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                            _cursor_263 = _cursor_263 + 1 | 0;
                            _accept_state_268 = 6;
                            _match_end_269 = _cursor_263;
                            _labelled_block_result = undefined;
                            break _L;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                let _labelled_block_result$7;
                _L$7: {
                  const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_297 < 45) {
                    if (_next_char_297 === 43) {
                      _labelled_block_result$7 = undefined;
                      break _L$7;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_297 > 45) {
                      if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                        _labelled_block_result$5 = undefined;
                        break _L$5;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result$7 = undefined;
                      break _L$7;
                    }
                  }
                }
                _accept_state_268 = 7;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            while (true) {
              _match_tag_saver_0_270 = _tag_0_283;
              _accept_state_268 = 2;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                  continue;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          }
          _accept_state_268 = 5;
          _match_end_269 = _cursor_263;
          if (_cursor_263 < _input_end_265) {
            if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
              _cursor_263 = _cursor_263 + 1 | 0;
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 8;
                      _match_end_269 = _cursor_263;
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
        _accept_state_268 = 9;
        _match_end_269 = _cursor_263;
        _labelled_block_result = undefined;
        break _L;
      }
      _accept_state_268 = 5;
      _match_end_269 = _cursor_263;
      if (_cursor_263 < _input_end_265) {
        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
          _cursor_263 = _cursor_263 + 1 | 0;
          _accept_state_268 = 5;
          _match_end_269 = _cursor_263;
          if (_cursor_263 < _input_end_265) {
            if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
              _cursor_263 = _cursor_263 + 1 | 0;
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 10;
                      _match_end_269 = _cursor_263;
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    const _bind = _accept_state_268;
    switch (_bind) {
      case 9: {
        const _p = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
      }
      case 3: {
        const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$2;
        const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
        let _p$3;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _p$3 = _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
      }
      case 2: {
        const num_start = _match_tag_saver_0_270;
        const num_end = _match_end_269;
        const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$4;
        const num_end$2 = ctx.offset;
        const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
        const _n = _bind$3.value;
        const _repr = _bind$3.repr;
        const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
      }
      case 8: {
        const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$5;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
      }
      case 6: {
        const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$6;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
      }
      case 10: {
        const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$7;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
      }
      case 1: {
        const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$8;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 4: {
        const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$9;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 7: {
        const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$10;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 5: {
        const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
        ctx.offset = _p$11;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 0: {
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
      }
      default: {
        const _p$12 = _start_264 - _scanner_data_start_267 | 0;
        ctx.offset = _p$12;
        return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
      }
    }
  }
  function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
    return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
  }
  function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    let _tmp;
    if (ctx.offset < ctx.end_offset) {
      const _bind = ctx.input;
      _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      ctx.offset = ctx.offset + 1 | 0;
      return true;
    } else {
      return false;
    }
  }
  function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
    const _scanner_data_626 = ctx.input;
    const _scanner_data_start_627 = _scanner_data_626.start;
    const _scan_cursor_637 = ctx.offset;
    if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
    const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
    const _start_624 = _cursor_623;
    let _accept_state_628 = -1;
    let _match_end_629 = -1;
    let _labelled_block_result;
    _L: {
      let _labelled_block_result$2;
      _L$2: {
        if (_cursor_623 < _input_end_625) {
          let _labelled_block_result$3;
          _L$3: {
            const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
            _cursor_623 = _cursor_623 + 1 | 0;
            if (_next_char_635 < 32) {
              if (_next_char_635 < 11) {
                if (_next_char_635 < 9) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_635 > 12) {
                  if (_next_char_635 < 14) {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              if (_next_char_635 > 32) {
                if (_next_char_635 < 35) {
                  if (_next_char_635 < 34) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_635 > 56319) {
                    if (_next_char_635 < 57344) {
                      _accept_state_628 = 0;
                      _match_end_629 = _cursor_623;
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            }
          }
          while (true) {
            if (_cursor_623 < _input_end_625) {
              let _labelled_block_result$4;
              _L$4: {
                const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
                _cursor_623 = _cursor_623 + 1 | 0;
                if (_next_char_633 < 14) {
                  if (_next_char_633 < 11) {
                    if (_next_char_633 < 9) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    }
                  } else {
                    if (_next_char_633 > 12) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  }
                } else {
                  if (_next_char_633 > 31) {
                    if (_next_char_633 < 34) {
                      if (_next_char_633 < 33) {
                        _labelled_block_result$4 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_633 > 34) {
                        _labelled_block_result = undefined;
                        break _L;
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              }
              continue;
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_628 = 1;
      _match_end_629 = _cursor_623;
      _labelled_block_result = undefined;
      break _L;
    }
    const _bind = _accept_state_628;
    switch (_bind) {
      case 1: {
        const _p = _match_end_629 - _scanner_data_start_627 | 0;
        ctx.offset = _p;
        break;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$2 = _start_624 - _scanner_data_start_627 | 0;
        ctx.offset = _p$2;
        const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
      }
    }
    const offset = ctx.offset - 1 | 0;
    const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
    let name;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      name = _ok._0;
    } else {
      return _bind$3;
    }
    if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
    }
    const _scanner_data_660 = ctx.input;
    const _scanner_data_start_661 = _scanner_data_660.start;
    const _scan_cursor_671 = ctx.offset;
    if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
    const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
    const _start_658 = _cursor_657;
    let _accept_state_662 = -1;
    let _match_end_663 = -1;
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        if (_cursor_657 < _input_end_659) {
          let _labelled_block_result$4;
          _L$4: {
            const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
            _cursor_657 = _cursor_657 + 1 | 0;
            if (_next_char_669 < 32) {
              if (_next_char_669 < 11) {
                if (_next_char_669 < 9) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_669 > 12) {
                  if (_next_char_669 < 14) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_669 > 32) {
                if (_next_char_669 < 59) {
                  if (_next_char_669 < 58) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  }
                } else {
                  if (_next_char_669 > 56319) {
                    if (_next_char_669 < 57344) {
                      _accept_state_662 = 0;
                      _match_end_663 = _cursor_657;
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            }
          }
          while (true) {
            if (_cursor_657 < _input_end_659) {
              let _labelled_block_result$5;
              _L$5: {
                const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
                _cursor_657 = _cursor_657 + 1 | 0;
                if (_next_char_667 < 14) {
                  if (_next_char_667 < 11) {
                    if (_next_char_667 < 9) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    }
                  } else {
                    if (_next_char_667 > 12) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  if (_next_char_667 > 31) {
                    if (_next_char_667 < 58) {
                      if (_next_char_667 < 33) {
                        _labelled_block_result$5 = undefined;
                        break _L$5;
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_667 > 58) {
                        _labelled_block_result$2 = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$3;
                      }
                    }
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              }
              continue;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$2;
            }
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$2;
        }
      }
      _accept_state_662 = 1;
      _match_end_663 = _cursor_657;
      _labelled_block_result$2 = undefined;
      break _L$2;
    }
    const _bind$4 = _accept_state_662;
    switch (_bind$4) {
      case 1: {
        const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
        ctx.offset = _p$3;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
      }
      case 0: {
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
      }
      default: {
        const _p$4 = _start_658 - _scanner_data_start_661 | 0;
        ctx.offset = _p$4;
        return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
      }
    }
  }
  function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
    let _tmp;
    let _tmp$2 = stack;
    _L: while (true) {
      const stack$2 = _tmp$2;
      const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      let value;
      if (_bind$2 === undefined) {
        const _bind$3 = ctx.input;
        if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
          const _bind$4 = [];
          const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
          if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
            value = new _M0DTPC14json4Json6Object(map);
          } else {
            const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
            let last_key;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              last_key = _ok._0;
            } else {
              return _bind$5;
            }
            _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
            continue;
          }
        } else {
          const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
          if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
            value = new _M0DTPC14json4Json5Array(vec);
          } else {
            _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
            continue;
          }
        }
      } else {
        const _Some = _bind$2;
        value = _Some;
      }
      let _tmp$3 = value;
      let _tmp$4 = stack$2;
      _L$2: while (true) {
        const value$2 = _tmp$3;
        const stack$3 = _tmp$4;
        switch (stack$3.$tag) {
          case 0: {
            _tmp = value$2;
            break _L;
          }
          case 1: {
            const _InsideArray = stack$3;
            const _vec = _InsideArray._0;
            const _next = _InsideArray._1;
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(_vec, value$2);
            const _scanner_data_510 = ctx.input;
            const _scanner_data_start_511 = _scanner_data_510.start;
            const _scan_cursor_522 = ctx.offset;
            if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
              $panic("lexscan: cursor is out of range");
            }
            let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
            const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
            const _start_508 = _cursor_507;
            let _accept_state_512 = -1;
            let _match_end_513 = -1;
            let _labelled_block_result;
            _L$3: {
              let _labelled_block_result$2;
              _L$4: {
                let _labelled_block_result$3;
                _L$5: {
                  if (_cursor_507 < _input_end_509) {
                    let _labelled_block_result$4;
                    _L$6: {
                      const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                      _cursor_507 = _cursor_507 + 1 | 0;
                      if (_next_char_520 < 33) {
                        if (_next_char_520 < 13) {
                          if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        } else {
                          if (_next_char_520 > 13) {
                            if (_next_char_520 < 32) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            }
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        if (_next_char_520 > 43) {
                          if (_next_char_520 < 94) {
                            if (_next_char_520 < 45) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              if (_next_char_520 > 92) {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            if (_next_char_520 > 56319) {
                              if (_next_char_520 < 57344) {
                                _accept_state_512 = 0;
                                _match_end_513 = _cursor_507;
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      }
                    }
                    while (true) {
                      if (_cursor_507 < _input_end_509) {
                        let _labelled_block_result$5;
                        _L$7: {
                          const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                          _cursor_507 = _cursor_507 + 1 | 0;
                          if (_next_char_518 < 32) {
                            if (_next_char_518 < 11) {
                              if (_next_char_518 < 9) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              }
                            } else {
                              if (_next_char_518 > 12) {
                                if (_next_char_518 < 14) {
                                  _labelled_block_result$5 = undefined;
                                  break _L$7;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            if (_next_char_518 > 32) {
                              if (_next_char_518 < 45) {
                                if (_next_char_518 < 44) {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                if (_next_char_518 > 92) {
                                  if (_next_char_518 < 94) {
                                    _labelled_block_result$3 = undefined;
                                    break _L$5;
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L$3;
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              }
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          }
                        }
                        continue;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                }
                _accept_state_512 = 1;
                _match_end_513 = _cursor_507;
                _labelled_block_result = undefined;
                break _L$3;
              }
              _accept_state_512 = 2;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            const _bind$3 = _accept_state_512;
            switch (_bind$3) {
              case 2: {
                const _p = _match_end_513 - _scanner_data_start_511 | 0;
                ctx.offset = _p;
                _tmp$2 = stack$3;
                continue _L;
              }
              case 1: {
                const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
                ctx.offset = _p$2;
                _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
                _tmp$4 = _next;
                continue _L$2;
              }
              case 0: {
                $panic("lexscan: cursor is inside a surrogate pair");
                break;
              }
              default: {
                const _p$3 = _start_508 - _scanner_data_start_511 | 0;
                ctx.offset = _p$3;
                const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
              }
            }
            break;
          }
          default: {
            const _InsideObject = stack$3;
            const _map = _InsideObject._0;
            const _last_key = _InsideObject._1;
            const _next$2 = _InsideObject._2;
            _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
            const _scanner_data_548 = ctx.input;
            const _scanner_data_start_549 = _scanner_data_548.start;
            const _scan_cursor_560 = ctx.offset;
            if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
              $panic("lexscan: cursor is out of range");
            }
            let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
            const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
            const _start_546 = _cursor_545;
            let _accept_state_550 = -1;
            let _match_end_551 = -1;
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                let _labelled_block_result$4;
                _L$6: {
                  if (_cursor_545 < _input_end_547) {
                    let _labelled_block_result$5;
                    _L$7: {
                      const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                      _cursor_545 = _cursor_545 + 1 | 0;
                      if (_next_char_558 < 33) {
                        if (_next_char_558 < 13) {
                          if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        } else {
                          if (_next_char_558 > 13) {
                            if (_next_char_558 < 32) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      } else {
                        if (_next_char_558 > 43) {
                          if (_next_char_558 < 126) {
                            if (_next_char_558 < 45) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              if (_next_char_558 > 124) {
                                _labelled_block_result$4 = undefined;
                                break _L$6;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            if (_next_char_558 > 56319) {
                              if (_next_char_558 < 57344) {
                                _accept_state_550 = 0;
                                _match_end_551 = _cursor_545;
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      }
                    }
                    while (true) {
                      if (_cursor_545 < _input_end_547) {
                        let _labelled_block_result$6;
                        _L$8: {
                          const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                          _cursor_545 = _cursor_545 + 1 | 0;
                          if (_next_char_556 < 32) {
                            if (_next_char_556 < 11) {
                              if (_next_char_556 < 9) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_556 > 12) {
                                if (_next_char_556 < 14) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$8;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            if (_next_char_556 > 32) {
                              if (_next_char_556 < 45) {
                                if (_next_char_556 < 44) {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                } else {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                }
                              } else {
                                if (_next_char_556 > 124) {
                                  if (_next_char_556 < 126) {
                                    _labelled_block_result$4 = undefined;
                                    break _L$6;
                                  } else {
                                    _labelled_block_result$2 = undefined;
                                    break _L$4;
                                  }
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              }
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          }
                        }
                        continue;
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$4;
                  }
                }
                _accept_state_550 = 1;
                _match_end_551 = _cursor_545;
                _labelled_block_result$2 = undefined;
                break _L$4;
              }
              _accept_state_550 = 2;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            const _bind$5 = _accept_state_550;
            switch (_bind$5) {
              case 2: {
                const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
                ctx.offset = _p$4;
                const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
                let _tmp$5;
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _tmp$5 = _ok._0;
                } else {
                  return _bind$6;
                }
                _InsideObject._1 = _tmp$5;
                _tmp$2 = stack$3;
                continue _L;
              }
              case 1: {
                const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
                ctx.offset = _p$5;
                _tmp$3 = new _M0DTPC14json4Json6Object(_map);
                _tmp$4 = _next$2;
                continue _L$2;
              }
              case 0: {
                $panic("lexscan: cursor is inside a surrogate pair");
                break;
              }
              default: {
                const _p$6 = _start_546 - _scanner_data_start_549 | 0;
                ctx.offset = _p$6;
                const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _ok._0;
                } else {
                  return _bind$7;
                }
              }
            }
          }
        }
        continue;
      }
      continue;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
    const _bind = ctx.input;
    if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
      return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
    } else {
      return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
    }
  }
  function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
    const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
    }
    if (remaining_available_depth <= 0) {
      const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
    }
    const child_remaining_available_depth = remaining_available_depth - 1 | 0;
    let _tmp;
    _L: while (true) {
      const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      let value;
      if (_bind$2 === undefined) {
        const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          return _bind$3;
        }
      } else {
        const _Some = _bind$2;
        value = _Some;
      }
      _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(vec, value);
      const _scanner_data_590 = ctx.input;
      const _scanner_data_start_591 = _scanner_data_590.start;
      const _scan_cursor_602 = ctx.offset;
      if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
        $panic("lexscan: cursor is out of range");
      }
      let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
      const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
      const _start_588 = _cursor_587;
      let _accept_state_592 = -1;
      let _match_end_593 = -1;
      let _labelled_block_result;
      _L$2: {
        let _labelled_block_result$2;
        _L$3: {
          let _labelled_block_result$3;
          _L$4: {
            if (_cursor_587 < _input_end_589) {
              let _labelled_block_result$4;
              _L$5: {
                const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
                _cursor_587 = _cursor_587 + 1 | 0;
                if (_next_char_600 < 33) {
                  if (_next_char_600 < 13) {
                    if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_600 > 13) {
                      if (_next_char_600 < 32) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$4 = undefined;
                        break _L$5;
                      }
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  }
                } else {
                  if (_next_char_600 > 43) {
                    if (_next_char_600 < 94) {
                      if (_next_char_600 < 45) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        if (_next_char_600 > 92) {
                          _labelled_block_result$3 = undefined;
                          break _L$4;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_600 > 56319) {
                        if (_next_char_600 < 57344) {
                          _accept_state_592 = 0;
                          _match_end_593 = _cursor_587;
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              while (true) {
                if (_cursor_587 < _input_end_589) {
                  let _labelled_block_result$5;
                  _L$6: {
                    const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                    _cursor_587 = _cursor_587 + 1 | 0;
                    if (_next_char_598 < 32) {
                      if (_next_char_598 < 11) {
                        if (_next_char_598 < 9) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        }
                      } else {
                        if (_next_char_598 > 12) {
                          if (_next_char_598 < 14) {
                            _labelled_block_result$5 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_598 > 32) {
                        if (_next_char_598 < 45) {
                          if (_next_char_598 < 44) {
                            _labelled_block_result = undefined;
                            break _L$2;
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$3;
                          }
                        } else {
                          if (_next_char_598 > 92) {
                            if (_next_char_598 < 94) {
                              _labelled_block_result$3 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    }
                  }
                  continue;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          _accept_state_592 = 1;
          _match_end_593 = _cursor_587;
          _labelled_block_result = undefined;
          break _L$2;
        }
        _accept_state_592 = 2;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      const _bind$3 = _accept_state_592;
      switch (_bind$3) {
        case 2: {
          const _p = _match_end_593 - _scanner_data_start_591 | 0;
          ctx.offset = _p;
          continue _L;
        }
        case 1: {
          const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
          ctx.offset = _p$2;
          _tmp = new _M0DTPC14json4Json5Array(vec);
          break _L;
        }
        case 0: {
          $panic("lexscan: cursor is inside a surrogate pair");
          break;
        }
        default: {
          const _p$3 = _start_588 - _scanner_data_start_591 | 0;
          ctx.offset = _p$3;
          const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
      }
      continue;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
    const _bind = [];
    const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
    if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
    }
    if (remaining_available_depth <= 0) {
      const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
      let name;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        name = _ok._0;
      } else {
        return _bind$2;
      }
      const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
    }
    const child_remaining_available_depth = remaining_available_depth - 1 | 0;
    let _tmp;
    _L: while (true) {
      const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
      let name;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        name = _ok._0;
      } else {
        return _bind$2;
      }
      const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        return _bind$3;
      }
      let _tmp$2;
      if (_bind$4 === undefined) {
        const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$2 = _ok._0;
        } else {
          return _bind$5;
        }
      } else {
        const _Some = _bind$4;
        _tmp$2 = _Some;
      }
      _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
      const _scanner_data_699 = ctx.input;
      const _scanner_data_start_700 = _scanner_data_699.start;
      const _scan_cursor_711 = ctx.offset;
      if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
        $panic("lexscan: cursor is out of range");
      }
      let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
      const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
      const _start_697 = _cursor_696;
      let _accept_state_701 = -1;
      let _match_end_702 = -1;
      let _labelled_block_result;
      _L$2: {
        let _labelled_block_result$2;
        _L$3: {
          let _labelled_block_result$3;
          _L$4: {
            if (_cursor_696 < _input_end_698) {
              let _labelled_block_result$4;
              _L$5: {
                const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
                _cursor_696 = _cursor_696 + 1 | 0;
                if (_next_char_709 < 33) {
                  if (_next_char_709 < 13) {
                    if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_709 > 13) {
                      if (_next_char_709 < 32) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$4 = undefined;
                        break _L$5;
                      }
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  }
                } else {
                  if (_next_char_709 > 43) {
                    if (_next_char_709 < 126) {
                      if (_next_char_709 < 45) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        if (_next_char_709 > 124) {
                          _labelled_block_result$3 = undefined;
                          break _L$4;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_709 > 56319) {
                        if (_next_char_709 < 57344) {
                          _accept_state_701 = 0;
                          _match_end_702 = _cursor_696;
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              while (true) {
                if (_cursor_696 < _input_end_698) {
                  let _labelled_block_result$5;
                  _L$6: {
                    const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                    _cursor_696 = _cursor_696 + 1 | 0;
                    if (_next_char_707 < 32) {
                      if (_next_char_707 < 11) {
                        if (_next_char_707 < 9) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        }
                      } else {
                        if (_next_char_707 > 12) {
                          if (_next_char_707 < 14) {
                            _labelled_block_result$5 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_707 > 32) {
                        if (_next_char_707 < 45) {
                          if (_next_char_707 < 44) {
                            _labelled_block_result = undefined;
                            break _L$2;
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$3;
                          }
                        } else {
                          if (_next_char_707 > 124) {
                            if (_next_char_707 < 126) {
                              _labelled_block_result$3 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    }
                  }
                  continue;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          _accept_state_701 = 1;
          _match_end_702 = _cursor_696;
          _labelled_block_result = undefined;
          break _L$2;
        }
        _accept_state_701 = 2;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      const _bind$5 = _accept_state_701;
      switch (_bind$5) {
        case 2: {
          const _p = _match_end_702 - _scanner_data_start_700 | 0;
          ctx.offset = _p;
          continue _L;
        }
        case 1: {
          const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
          ctx.offset = _p$2;
          _tmp = new _M0DTPC14json4Json6Object(map);
          break _L;
        }
        case 0: {
          $panic("lexscan: cursor is inside a surrogate pair");
          break;
        }
        default: {
          const _p$3 = _start_697 - _scanner_data_start_700 | 0;
          ctx.offset = _p$3;
          const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
        }
      }
      continue;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
    const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let val;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        val = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      val = _Some;
    }
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  }
  function _M0MP417zelio6523__sketch10moonshield3src5types9ErrorCode4code(self) {
    switch (self) {
      case 0: {
        return "E_LIMIT_INPUT_BYTES";
      }
      case 1: {
        return "E_JSON_PARSE";
      }
      case 2: {
        return "E_SCHEMA_VERSION";
      }
      case 3: {
        return "E_SCHEMA_FIELD";
      }
      case 4: {
        return "E_DUPLICATE_RULE_ID";
      }
      case 5: {
        return "E_DUPLICATE_NODE_ID";
      }
      case 6: {
        return "E_DUPLICATE_ITEM_ID";
      }
      case 7: {
        return "E_DUPLICATE_ATTR";
      }
      case 8: {
        return "E_INVALID_TREE";
      }
      case 9: {
        return "E_INVALID_NODE_REF";
      }
      case 10: {
        return "E_SELECTOR_SYNTAX";
      }
      case 11: {
        return "E_LIMIT_NODES";
      }
      case 12: {
        return "E_LIMIT_DEPTH";
      }
      case 13: {
        return "E_LIMIT_ITEMS";
      }
      case 14: {
        return "E_LIMIT_RULES";
      }
      case 15: {
        return "E_LIMIT_PATTERNS";
      }
      case 16: {
        return "E_STEP_BUDGET";
      }
      default: {
        return "E_RESULT_SIZE";
      }
    }
  }
  function _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(code, message, path) {
    return new _M0TP417zelio6523__sketch10moonshield3src5types11ShieldError(code, message, path, undefined, undefined);
  }
  function _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError2at(code, message, path, line, col) {
    return new _M0TP417zelio6523__sketch10moonshield3src5types11ShieldError(code, message, path, line, col);
  }
  function _M0FP417zelio6523__sketch10moonshield3src5types10hex__digit(n) {
    const cp = n < 10 ? 48 + n | 0 : (97 + n | 0) - 10 | 0;
    const _bind = _M0MPC13int3Int8to__char(cp);
    return _bind === -1 ? 63 : _bind;
  }
  function _M0FP417zelio6523__sketch10moonshield3src5types19write__json__string(out, text) {
    _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
    const _bind = text.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = text.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = text.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        const cp = _decoded_char;
        if (_decoded_char === 34) {
          const _p = "\\\"";
          out.val = `${out.val}${_p}`;
        } else {
          if (_decoded_char === 92) {
            const _p = "\\\\";
            out.val = `${out.val}${_p}`;
          } else {
            if (cp === 8) {
              const _p = "\\b";
              out.val = `${out.val}${_p}`;
            } else {
              if (cp === 12) {
                const _p = "\\f";
                out.val = `${out.val}${_p}`;
              } else {
                if (cp === 10) {
                  const _p = "\\n";
                  out.val = `${out.val}${_p}`;
                } else {
                  if (cp === 13) {
                    const _p = "\\r";
                    out.val = `${out.val}${_p}`;
                  } else {
                    if (cp === 9) {
                      const _p = "\\t";
                      out.val = `${out.val}${_p}`;
                    } else {
                      if (cp < 32) {
                        const _p = "\\u00";
                        out.val = `${out.val}${_p}`;
                        _M0IPB13StringBuilderPB6Logger11write__char(out, _M0FP417zelio6523__sketch10moonshield3src5types10hex__digit(cp >> 4 & 15));
                        _M0IPB13StringBuilderPB6Logger11write__char(out, _M0FP417zelio6523__sketch10moonshield3src5types10hex__digit(cp & 15));
                      } else {
                        _M0IPB13StringBuilderPB6Logger11write__char(out, _decoded_char);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
  }
  function _M0FP417zelio6523__sketch10moonshield3src5types15error__to__json(error) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"code\":";
    out.val = `${out.val}${_p}`;
    _M0FP417zelio6523__sketch10moonshield3src5types19write__json__string(out, _M0MP417zelio6523__sketch10moonshield3src5types9ErrorCode4code(error.code));
    const _p$2 = ",\"message\":";
    out.val = `${out.val}${_p$2}`;
    _M0FP417zelio6523__sketch10moonshield3src5types19write__json__string(out, error.message);
    const _p$3 = ",\"path\":";
    out.val = `${out.val}${_p$3}`;
    _M0FP417zelio6523__sketch10moonshield3src5types19write__json__string(out, error.path);
    const _bind = error.line;
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _line = _Some;
      const _p$4 = ",\"line\":";
      out.val = `${out.val}${_p$4}`;
      const _p$5 = _M0MPC13int3Int18to__string_2einner(_line, 10);
      out.val = `${out.val}${_p$5}`;
    }
    const _bind$2 = error.col;
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _col = _Some;
      const _p$4 = ",\"col\":";
      out.val = `${out.val}${_p$4}`;
      const _p$5 = _M0MPC13int3Int18to__string_2einner(_col, 10);
      out.val = `${out.val}${_p$5}`;
    }
    const _p$4 = "}";
    out.val = `${out.val}${_p$4}`;
    return out.val;
  }
  function _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(error) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"ok\":false,\"schema_version\":\"1.0\",\"error\":";
    out.val = `${out.val}${_p}`;
    const _p$2 = _M0FP417zelio6523__sketch10moonshield3src5types15error__to__json(error);
    out.val = `${out.val}${_p$2}`;
    const _p$3 = "}";
    out.val = `${out.val}${_p$3}`;
    return out.val;
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm12parse__error(message) {
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(1, message, "");
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm19input__bytes__error(max_bytes) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "JSON input exceeds max_input_bytes (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_bytes);
    const _p$2 = ")";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(0, _string_builder.val, "");
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm13utf8__len__of(c) {
    const cp = c;
    return cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm10hex__value(c) {
    const cp = c;
    return cp >= 48 && cp <= 57 ? cp - 48 | 0 : cp >= 65 && cp <= 70 ? (cp - 65 | 0) + 10 | 0 : cp >= 97 && cp <= 102 ? (cp - 97 | 0) + 10 | 0 : undefined;
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm11parse__hex4(chars, start) {
    if (start < 0 || (start + 4 | 0) > chars.len) {
      return undefined;
    }
    let value = 0;
    const _bind = start + 4 | 0;
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src4norm10hex__value(chars.buf[i]);
        if (_bind$2 === undefined) {
          return undefined;
        } else {
          const _Some = _bind$2;
          const _digit = _Some;
          value = (Math.imul(value, 16) | 0) + _digit | 0;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return value;
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm18is__simple__escape(c) {
    return c === 34 || (c === 92 || (c === 47 || (c === 98 || (c === 102 || (c === 110 || (c === 114 || c === 116))))));
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm19precheck__json__raw(raw, max_bytes, max_depth) {
    if (max_bytes < 0) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm19input__bytes__error(max_bytes));
    }
    if (raw.length > max_bytes) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm19input__bytes__error(max_bytes));
    }
    const chars = _M0MPC16string6String9to__array(raw);
    const len = chars.len;
    let byte_count = 0;
    let depth = 0;
    let in_string = false;
    let i = 0;
    while (true) {
      if (i < len) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        const c = chars.buf[_bind];
        const cp = c;
        byte_count = byte_count + _M0FP417zelio6523__sketch10moonshield3src4norm13utf8__len__of(c) | 0;
        if (byte_count > max_bytes) {
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm19input__bytes__error(max_bytes));
        }
        if (in_string) {
          if (c === 34) {
            in_string = false;
            i = i + 1 | 0;
            continue;
          }
          if (c === 92) {
            const esc_idx = i + 1 | 0;
            if (esc_idx >= len) {
              return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Unterminated escape sequence in JSON string"));
            }
            if (esc_idx < 0 || esc_idx >= chars.len) {
              $panic();
            }
            const esc = chars.buf[esc_idx];
            if (esc === 117) {
              const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src4norm11parse__hex4(chars, esc_idx + 1 | 0);
              let code;
              if (_bind$2 === undefined) {
                return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Invalid \\u escape in JSON string"));
              } else {
                const _Some = _bind$2;
                code = _Some;
              }
              if (code >= 55296 && code <= 56319) {
                const second = esc_idx + 5 | 0;
                if ((second + 5 | 0) >= len) {
                  return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Lone high surrogate escape in JSON string"));
                }
                let _tmp;
                if (second < 0 || second >= chars.len) {
                  $panic();
                }
                if (chars.buf[second] !== 92) {
                  _tmp = true;
                } else {
                  const _bind$3 = second + 1 | 0;
                  if (_bind$3 < 0 || _bind$3 >= chars.len) {
                    $panic();
                  }
                  _tmp = chars.buf[_bind$3] !== 117;
                }
                if (_tmp) {
                  return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Lone high surrogate escape in JSON string"));
                }
                const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src4norm11parse__hex4(chars, second + 2 | 0);
                let low;
                if (_bind$3 === undefined) {
                  return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Invalid low surrogate escape in JSON string"));
                } else {
                  const _Some = _bind$3;
                  low = _Some;
                }
                if (low < 56320 || low > 57343) {
                  return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("High surrogate escape is not followed by a low surrogate"));
                }
                const next_i = second + 6 | 0;
                byte_count = byte_count + ((next_i - i | 0) - 1 | 0) | 0;
                i = next_i;
                continue;
              } else {
                if (code >= 56320 && code <= 57343) {
                  return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Lone low surrogate escape in JSON string"));
                } else {
                  const next_i = esc_idx + 5 | 0;
                  byte_count = byte_count + ((next_i - i | 0) - 1 | 0) | 0;
                  i = next_i;
                  continue;
                }
              }
            } else {
              if (_M0FP417zelio6523__sketch10moonshield3src4norm18is__simple__escape(esc)) {
                const next_i = esc_idx + 1 | 0;
                byte_count = byte_count + ((next_i - i | 0) - 1 | 0) | 0;
                i = next_i;
                continue;
              } else {
                return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Invalid escape in JSON string"));
              }
            }
          }
          if (cp < 32) {
            return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Unescaped control character in JSON string"));
          }
          if (cp >= 55296 && cp <= 57343) {
            return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Lone UTF-16 surrogate in JSON string"));
          }
          i = i + 1 | 0;
        } else {
          if (c === 34) {
            in_string = true;
            i = i + 1 | 0;
          } else {
            if (c === 123 || c === 91) {
              depth = depth + 1 | 0;
              if (depth > max_depth) {
                return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("JSON nesting depth exceeds limit"));
              }
              i = i + 1 | 0;
            } else {
              if (c === 125 || c === 93) {
                if (depth > 0) {
                  depth = depth - 1 | 0;
                }
                i = i + 1 | 0;
              } else {
                if (cp < 32 && (c !== 9 && (c !== 10 && c !== 13))) {
                  return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Unescaped control character in JSON"));
                }
                i = i + 1 | 0;
              }
            }
          }
        }
        continue;
      } else {
        break;
      }
    }
    if (in_string) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src4norm12parse__error("Unterminated JSON string"));
    }
    return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm15is__zero__width(cp) {
    return cp === 8203 || (cp === 8204 || (cp === 8205 || (cp === 65279 || cp === 173)));
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm12map__default(c) {
    const cp = c;
    const width_mapped = cp >= 65281 && cp <= 65374 ? cp - 65248 | 0 : cp === 12288 ? 32 : cp;
    const mapped = width_mapped >= 65 && width_mapped <= 90 ? width_mapped + 32 | 0 : width_mapped;
    if (mapped === cp) {
      return c;
    } else {
      const _bind = _M0MPC13int3Int8to__char(mapped);
      return _bind === -1 ? c : _bind;
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm15normalize__text(raw, max_codepoints, strip_custom_chars) {
    const chars = _M0MPC16string6String9to__array(raw);
    const total = chars.len;
    const limit = max_codepoints < 0 ? 0 : max_codepoints > total ? total : max_codepoints;
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(limit);
    const origins = new _M0TPB5ArrayGiE([], 0);
    const has_custom = !(strip_custom_chars === "");
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < limit) {
        _L: {
          if (i < 0 || i >= chars.len) {
            $panic();
          }
          const c = chars.buf[i];
          const cp = c;
          if (_M0FP417zelio6523__sketch10moonshield3src4norm15is__zero__width(cp)) {
            break _L;
          }
          const mapped = _M0FP417zelio6523__sketch10moonshield3src4norm12map__default(c);
          if (has_custom && _M0MPC16string6String14contains__char(strip_custom_chars, mapped)) {
            break _L;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(out, mapped);
          _M0MPC15array5Array4pushGiE(origins, i);
          break _L;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TP417zelio6523__sketch10moonshield3src4norm14NormalizedText(out.val, origins, total, total > limit);
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm19slice__orig__by__cp(raw, start_cp, end_cp) {
    const chars = _M0MPC16string6String9to__array(raw);
    const len = chars.len;
    const start = start_cp < 0 ? 0 : start_cp > len ? len : start_cp;
    const end = end_cp < 0 ? 0 : end_cp > len ? len : end_cp;
    if (end <= start) {
      return "";
    }
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(end - start | 0);
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[i]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out.val;
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm16find__first__hit(norm, norm_pattern) {
    const haystack = _M0MPC16string6String9to__array(norm.text);
    const needle = _M0MPC16string6String9to__array(norm_pattern);
    const n = haystack.len;
    const m = needle.len;
    if (m === 0 || m > n) {
      return undefined;
    }
    const last_start = n - m | 0;
    const _bind = last_start + 1 | 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let matched = true;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < m) {
            const _bind$2 = i + j | 0;
            if (_bind$2 < 0 || _bind$2 >= haystack.len) {
              $panic();
            }
            const _tmp$3 = haystack.buf[_bind$2];
            if (j < 0 || j >= needle.len) {
              $panic();
            }
            if (_tmp$3 !== needle.buf[j]) {
              matched = false;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (matched) {
          const _bind$2 = norm.norm_to_orig;
          if (i < 0 || i >= _bind$2.len) {
            $panic();
          }
          const orig_l = _bind$2.buf[i];
          const _bind$3 = norm.norm_to_orig;
          const _bind$4 = (i + m | 0) - 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          const orig_r = _bind$3.buf[_bind$4] + 1 | 0;
          return { _0: orig_l, _1: orig_r };
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
  function _M0FP417zelio6523__sketch10moonshield3src4norm20parse__json__checked(raw, max_bytes, max_depth) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src4norm19precheck__json__raw(raw, max_bytes, max_depth);
    if (_bind.$tag === 0) {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    } else {
      let parsed;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$2 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(raw, 0, raw.length), 128, true, false);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            parsed = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        return new _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(1, _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err), ""));
      }
      return new _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(parsed);
    }
  }
  function _M0MP417zelio6523__sketch10moonshield3src8selector11IndexedTree14contains__node(self, node_id) {
    return _M0MPB3Map8containsGiiE(self.id_to_idx, node_id);
  }
  function _M0MP417zelio6523__sketch10moonshield3src8selector11IndexedTree9get__node(self, node_id) {
    const _bind = _M0MPB3Map3getGiiE(self.id_to_idx, node_id);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _idx = _Some;
      const _bind$2 = self.nodes;
      if (_idx < 0 || _idx >= _bind$2.len) {
        $panic();
      }
      return _bind$2.buf[_idx];
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector15is__in__subtree(tree, ancestor_node_id, target_node_id) {
    const _bind = _M0MPB3Map3getGiiE(tree.id_to_idx, ancestor_node_id);
    let anc_idx;
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      anc_idx = _Some;
    }
    const _bind$2 = _M0MPB3Map3getGiiE(tree.id_to_idx, target_node_id);
    let target_idx;
    if (_bind$2 === undefined) {
      return false;
    } else {
      const _Some = _bind$2;
      target_idx = _Some;
    }
    const _bind$3 = tree.tin;
    if (target_idx < 0 || target_idx >= _bind$3.len) {
      $panic();
    }
    const target_tin = _bind$3.buf[target_idx];
    const _bind$4 = tree.tin;
    if (anc_idx < 0 || anc_idx >= _bind$4.len) {
      $panic();
    }
    if (_bind$4.buf[anc_idx] <= target_tin) {
      const _bind$5 = tree.tout;
      if (anc_idx < 0 || anc_idx >= _bind$5.len) {
        $panic();
      }
      return target_tin <= _bind$5.buf[anc_idx];
    } else {
      return false;
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector20check__unique__attrs(attrs, node_index) {
    const len = attrs.len;
    if (len <= 1) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
    }
    if (len <= 12) {
      let _tmp = 1;
      while (true) {
        const i = _tmp;
        if (i < len) {
          if (i < 0 || i >= attrs.len) {
            $panic();
          }
          const key = attrs.buf[i]._0;
          let _tmp$2 = 0;
          while (true) {
            const j = _tmp$2;
            if (j < i) {
              if (j < 0 || j >= attrs.len) {
                $panic();
              }
              if (attrs.buf[j]._0 === key) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "Duplicate attribute '";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
                const _p$2 = "' on node at index ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder, node_index);
                const _tmp$3 = _string_builder.val;
                const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$3 = "nodes[";
                _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, node_index);
                const _p$4 = "].attrs[";
                _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
                _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, i);
                const _p$5 = "]";
                _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
                return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(7, _tmp$3, _string_builder$2.val));
              }
              _tmp$2 = j + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
    }
    const _bind = [];
    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), len);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        if (i < 0 || i >= attrs.len) {
          $panic();
        }
        const key = attrs.buf[i]._0;
        if (_M0MPB3Map8containsGsbE(seen, key)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Duplicate attribute '";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "' on node at index ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, node_index);
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$3 = "nodes[";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, node_index);
          const _p$4 = "].attrs[";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, i);
          const _p$5 = "]";
          _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(7, _tmp$2, _string_builder$2.val));
        }
        _M0MPB3Map3setGsbE(seen, key, true);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector26validate__and__index__tree(tree, limits) {
    const nodes = tree.nodes;
    const n = nodes.len;
    if (limits.max_nodes < 0 || n > limits.max_nodes) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Node count (";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
      const _p$2 = ") exceeds max_nodes (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, limits.max_nodes);
      const _p$3 = ")";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(11, _string_builder.val, "nodes"));
    }
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < n) {
        if (i < 0 || i >= nodes.len) {
          $panic();
        }
        const id = nodes.buf[i].id;
        if (id < 0) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Node id (";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, id);
          const _p$2 = ") must be non-negative";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$3 = "nodes[";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, i);
          const _p$4 = "].id";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(8, _tmp$2, _string_builder$2.val));
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind = [];
    const id_to_idx = _M0MPB3Map3MapGiiE(new _M0TPB9ArrayViewGUiiEE(_bind, 0, 0), n);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < n) {
        if (i < 0 || i >= nodes.len) {
          $panic();
        }
        const id = nodes.buf[i].id;
        if (_M0MPB3Map8containsGiiE(id_to_idx, id)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Duplicate node id ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, id);
          const _tmp$3 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "nodes[";
          _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, i);
          const _p$3 = "].id";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(5, _tmp$3, _string_builder$2.val));
        }
        _M0MPB3Map3setGiiE(id_to_idx, id, i);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < n) {
        if (i < 0 || i >= nodes.len) {
          $panic();
        }
        const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src8selector20check__unique__attrs(nodes.buf[i].attrs, i);
        if (_bind$2.$tag === 1) {
        } else {
          const _Err = _bind$2;
          const _err = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
        }
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (n === 0) {
      const _tmp$4 = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src5types6UiNodeE([], 0);
      const _tmp$5 = new _M0TPB5ArrayGiE([], 0);
      const _tmp$6 = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
      const _tmp$7 = new _M0TPB5ArrayGiE([], 0);
      const _tmp$8 = new _M0TPB5ArrayGiE([], 0);
      const _tmp$9 = new _M0TPB5ArrayGiE([], 0);
      const _tmp$10 = new _M0TPB5ArrayGiE([], 0);
      const _bind$2 = [];
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector11IndexedTree(_tmp$4, id_to_idx, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _M0MPB3Map3MapGsRPB5ArrayGiEE(new _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(_bind$2, 0, 0), undefined)));
    }
    const parent_idx = _M0MPC15array5Array4makeGiE(n, -1);
    const children = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < n) {
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(children, new _M0TPB5ArrayGiE([], 0));
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let root_count = 0;
    let root_idx = -1;
    let _tmp$5 = 0;
    while (true) {
      const i = _tmp$5;
      if (i < n) {
        if (i < 0 || i >= nodes.len) {
          $panic();
        }
        const pid = nodes.buf[i].parent_id;
        if (pid === -1) {
          root_count = root_count + 1 | 0;
          root_idx = i;
          if (i < 0 || i >= parent_idx.len) {
            $panic();
          }
          parent_idx.buf[i] = -1;
        } else {
          const _bind$2 = _M0MPB3Map3getGiiE(id_to_idx, pid);
          if (_bind$2 === undefined) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "Parent node id ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, pid);
            const _p$2 = " does not exist";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            const _tmp$6 = _string_builder.val;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$3 = "nodes[";
            _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, i);
            const _p$4 = "].parent_id";
            _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
            return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(8, _tmp$6, _string_builder$2.val));
          } else {
            const _Some = _bind$2;
            const _p_idx = _Some;
            if (i < 0 || i >= parent_idx.len) {
              $panic();
            }
            parent_idx.buf[i] = _p_idx;
            if (_p_idx < 0 || _p_idx >= children.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGiE(children.buf[_p_idx], i);
          }
        }
        _tmp$5 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (root_count !== 1) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "UI tree must have exactly 1 root node (parent_id == -1), found ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, root_count);
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(8, _string_builder.val, "nodes"));
    }
    const visited = _M0MPC15array5Array4makeGbE(n, false);
    const depth = _M0MPC15array5Array4makeGiE(n, 0);
    const tin = _M0MPC15array5Array4makeGiE(n, 0);
    const tout = _M0MPC15array5Array4makeGiE(n, 0);
    const stack_node = new _M0TPB5ArrayGiE([], 0);
    const stack_child_pos = new _M0TPB5ArrayGiE([], 0);
    const _bind$2 = root_idx;
    if (_bind$2 < 0 || _bind$2 >= visited.len) {
      $panic();
    }
    visited.buf[_bind$2] = true;
    const _bind$3 = root_idx;
    if (_bind$3 < 0 || _bind$3 >= depth.len) {
      $panic();
    }
    depth.buf[_bind$3] = 1;
    const _bind$4 = root_idx;
    if (_bind$4 < 0 || _bind$4 >= tin.len) {
      $panic();
    }
    tin.buf[_bind$4] = 1;
    let visited_count = 1;
    let timer = 1;
    let max_seen_depth = 1;
    _M0MPC15array5Array4pushGiE(stack_node, root_idx);
    _M0MPC15array5Array4pushGiE(stack_child_pos, 0);
    while (true) {
      if (!(stack_node.len === 0)) {
        const top = stack_node.len - 1 | 0;
        if (top < 0 || top >= stack_node.len) {
          $panic();
        }
        const u = stack_node.buf[top];
        if (top < 0 || top >= stack_child_pos.len) {
          $panic();
        }
        const cpos = stack_child_pos.buf[top];
        if (u < 0 || u >= children.len) {
          $panic();
        }
        const kids = children.buf[u];
        if (cpos < kids.len) {
          const _bind$5 = cpos + 1 | 0;
          if (top < 0 || top >= stack_child_pos.len) {
            $panic();
          }
          stack_child_pos.buf[top] = _bind$5;
          if (cpos < 0 || cpos >= kids.len) {
            $panic();
          }
          const v = kids.buf[cpos];
          if (v < 0 || v >= visited.len) {
            $panic();
          }
          if (visited.buf[v]) {
            return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(8, "Cycle detected in UI tree", "nodes"));
          }
          if (v < 0 || v >= visited.len) {
            $panic();
          }
          visited.buf[v] = true;
          visited_count = visited_count + 1 | 0;
          timer = timer + 1 | 0;
          const _bind$6 = timer;
          if (v < 0 || v >= tin.len) {
            $panic();
          }
          tin.buf[v] = _bind$6;
          if (u < 0 || u >= depth.len) {
            $panic();
          }
          const d = depth.buf[u] + 1 | 0;
          if (v < 0 || v >= depth.len) {
            $panic();
          }
          depth.buf[v] = d;
          if (d > max_seen_depth) {
            max_seen_depth = d;
          }
          _M0MPC15array5Array4pushGiE(stack_node, v);
          _M0MPC15array5Array4pushGiE(stack_child_pos, 0);
        } else {
          const _bind$5 = timer;
          if (u < 0 || u >= tout.len) {
            $panic();
          }
          tout.buf[u] = _bind$5;
          _M0MPC15array5Array3popGiE(stack_node);
          _M0MPC15array5Array3popGiE(stack_child_pos);
        }
        continue;
      } else {
        break;
      }
    }
    if (visited_count !== n) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "UI tree is disconnected or contains a cycle (visited ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, visited_count);
      const _p$2 = " of ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
      const _p$3 = " nodes)";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(8, _string_builder.val, "nodes"));
    }
    if (limits.max_depth < 1 || max_seen_depth > limits.max_depth) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Tree depth (";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_seen_depth);
      const _p$2 = ") exceeds max_depth (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, limits.max_depth);
      const _p$3 = ")";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(12, _string_builder.val, "nodes"));
    }
    const all_indices_sorted = new _M0TPB5ArrayGiE([], 0);
    let _tmp$6 = 0;
    while (true) {
      const i = _tmp$6;
      if (i < n) {
        _M0MPC15array5Array4pushGiE(all_indices_sorted, i);
        _tmp$6 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array8sort__byGiE(all_indices_sorted, (a, b) => {
      if (a < 0 || a >= nodes.len) {
        $panic();
      }
      const _tmp$7 = nodes.buf[a].id;
      if (b < 0 || b >= nodes.len) {
        $panic();
      }
      return $compare_int(_tmp$7, nodes.buf[b].id);
    });
    const _bind$5 = [];
    const nodes_by_type = _M0MPB3Map3MapGsRPB5ArrayGiEE(new _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(_bind$5, 0, 0), undefined);
    const _bind$6 = all_indices_sorted.len;
    const _bind$7 = all_indices_sorted.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$6) {
        const idx = _bind$7[_];
        if (idx < 0 || idx >= nodes.len) {
          $panic();
        }
        const ntype = nodes.buf[idx].node_type;
        const _bind$8 = _M0MPB3Map3getGsRPB5ArrayGiEE(nodes_by_type, ntype);
        if (_bind$8 === undefined) {
          _M0MPB3Map3setGsRPB5ArrayGiEE(nodes_by_type, ntype, new _M0TPB5ArrayGiE([idx], 1));
        } else {
          const _Some = _bind$8;
          const _bucket = _Some;
          _M0MPC15array5Array4pushGiE(_bucket, idx);
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector11IndexedTree(nodes, id_to_idx, parent_idx, children, depth, tin, tout, all_indices_sorted, nodes_by_type));
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector16is__ident__start(c) {
    return c >= 65 && c <= 90 || (c >= 97 && c <= 122 || c === 95);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector15is__ident__cont(c) {
    return _M0FP417zelio6523__sketch10moonshield3src8selector16is__ident__start(c) || (c >= 48 && c <= 57 || c === 45);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector14is__attr__cont(c) {
    return _M0FP417zelio6523__sketch10moonshield3src8selector15is__ident__cont(c) || c === 58;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector23is__unquoted__delimiter(c) {
    return c === 32 || (c === 9 || (c === 93 || (c === 10 || (c === 13 || c === 34))));
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector18pos__to__line__col(chars, target_pos) {
    const len = chars.len;
    const end = target_pos < 0 ? 0 : target_pos > len ? len : target_pos;
    let line = 1;
    let col = 1;
    let i = 0;
    while (true) {
      if (i < end) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        const c = chars.buf[_bind];
        if (c === 13) {
          let _tmp;
          if ((i + 1 | 0) < end) {
            const _bind$2 = i + 1 | 0;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$2] === 10;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            i = i + 2 | 0;
          } else {
            i = i + 1 | 0;
          }
          line = line + 1 | 0;
          col = 1;
        } else {
          if (c === 10) {
            i = i + 1 | 0;
            line = line + 1 | 0;
            col = 1;
          } else {
            i = i + 1 | 0;
            col = col + 1 | 0;
          }
        }
        continue;
      } else {
        break;
      }
    }
    return { _0: line, _1: col };
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, detail) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src8selector18pos__to__line__col(chars, pos);
    const _line = _bind._0;
    const _col = _bind._1;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, detail);
    const _p = " at line ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _line);
    const _p$2 = ", col ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _col);
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError2at(10, _string_builder.val, path, _line, _col);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector12slice__chars(chars, start, end) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(end - start | 0);
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[i]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out.val;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector27parse__strict__int32__slice(chars, start, end) {
    const len = end - start | 0;
    if (len <= 0) {
      return undefined;
    }
    if (len === 1) {
      if (start < 0 || start >= chars.len) {
        $panic();
      }
      const c = chars.buf[start];
      if (c >= 48 && c <= 57) {
        return c - 48 | 0;
      } else {
        return undefined;
      }
    }
    if (start < 0 || start >= chars.len) {
      $panic();
    }
    if (chars.buf[start] === 48) {
      return undefined;
    }
    let neg;
    let digit_start;
    _L: {
      if (start < 0 || start >= chars.len) {
        $panic();
      }
      if (chars.buf[start] === 45) {
        neg = true;
        digit_start = start + 1 | 0;
        break _L;
      } else {
        neg = false;
        digit_start = start;
        break _L;
      }
    }
    const digit_len = end - digit_start | 0;
    if (digit_len <= 0 || digit_len > 10) {
      return undefined;
    }
    if (digit_start < 0 || digit_start >= chars.len) {
      $panic();
    }
    const first = chars.buf[digit_start];
    if (first < 49 || first > 57) {
      return undefined;
    }
    let acc = 0n;
    let _tmp = digit_start;
    while (true) {
      const i = _tmp;
      if (i < end) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        const c = chars.buf[i];
        if (c < 48 || c > 57) {
          return undefined;
        }
        acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(c - 48 | 0)));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return neg ? (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 2147483648n) ? undefined : Number(BigInt.asIntN(32, BigInt.asUintN(64, -acc))) | 0) : BigInt.asIntN(64, acc) > BigInt.asIntN(64, 2147483647n) ? undefined : Number(BigInt.asIntN(32, acc)) | 0;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector20parse__strict__int32(raw) {
    if (raw === "" || raw.length > 11) {
      return undefined;
    }
    const chars = _M0MPC16string6String9to__array(raw);
    return _M0FP417zelio6523__sketch10moonshield3src8selector27parse__strict__int32__slice(chars, 0, chars.len);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, start) {
    const len = chars.len;
    let i = start;
    while (true) {
      let _tmp;
      if (i < len) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        const _p = chars.buf[_bind];
        _tmp = _p === 32 || _p === 9;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return i;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector20parse__type__matcher(chars, pos, path) {
    const len = chars.len;
    if (pos >= len) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, "Expected segment type name"));
    }
    if (pos < 0 || pos >= chars.len) {
      $panic();
    }
    const c = chars.buf[pos];
    if (c === 42) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher3Any__, _1: pos + 1 | 0 });
    }
    if (!_M0FP417zelio6523__sketch10moonshield3src8selector16is__ident__start(c)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Unexpected character '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGcE(_string_builder, c);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, _string_builder.val));
    }
    let end = pos + 1 | 0;
    while (true) {
      let _tmp;
      if (end < len) {
        const _bind = end;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp = _M0FP417zelio6523__sketch10moonshield3src8selector15is__ident__cont(chars.buf[_bind]);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        end = end + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector11TypeMatcheriERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0DTP417zelio6523__sketch10moonshield3src8selector11TypeMatcher8TypeName(_M0FP417zelio6523__sketch10moonshield3src8selector12slice__chars(chars, pos, end)), _1: end });
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector17parse__attr__name(chars, pos, path) {
    const len = chars.len;
    if (pos >= len) {
      return new _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, "Expected attribute name"));
    }
    if (pos < 0 || pos >= chars.len) {
      $panic();
    }
    const c = chars.buf[pos];
    if (!_M0FP417zelio6523__sketch10moonshield3src8selector16is__ident__start(c)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Expected attribute name, found '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGcE(_string_builder, c);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, _string_builder.val));
    }
    let end = pos + 1 | 0;
    while (true) {
      let _tmp;
      if (end < len) {
        const _bind = end;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp = _M0FP417zelio6523__sketch10moonshield3src8selector14is__attr__cont(chars.buf[_bind]);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        end = end + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGUsiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: _M0FP417zelio6523__sketch10moonshield3src8selector12slice__chars(chars, pos, end), _1: end });
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector9parse__op(chars, pos, path) {
    const len = chars.len;
    if (pos >= len) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, "Expected attribute operator"));
    }
    if ((pos + 1 | 0) < len) {
      if (pos < 0 || pos >= chars.len) {
        $panic();
      }
      const c0 = chars.buf[pos];
      const _bind = pos + 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c1 = chars.buf[_bind];
      if (c0 === 61 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 4, _1: pos + 2 | 0 });
      }
      if (c0 === 33 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 5, _1: pos + 2 | 0 });
      }
      if (c0 === 62 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 6, _1: pos + 2 | 0 });
      }
      if (c0 === 60 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 7, _1: pos + 2 | 0 });
      }
      if (c0 === 94 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 1, _1: pos + 2 | 0 });
      }
      if (c0 === 36 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 2, _1: pos + 2 | 0 });
      }
      if (c0 === 42 && c1 === 61) {
        return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 3, _1: pos + 2 | 0 });
      }
    }
    if (pos < 0 || pos >= chars.len) {
      $panic();
    }
    const c0 = chars.buf[pos];
    if (c0 === 61) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 0, _1: pos + 1 | 0 });
    }
    if (c0 === 62) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 8, _1: pos + 1 | 0 });
    }
    if (c0 === 60) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: 9, _1: pos + 1 | 0 });
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Invalid attribute operator starting with '";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGcE(_string_builder, c0);
    const _p$2 = "'";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector5RawOpiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, _string_builder.val));
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector18parse__quoted__str(chars, quote_pos, path) {
    const len = chars.len;
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    let i = quote_pos + 1 | 0;
    while (true) {
      if (i < len) {
        const _bind = i;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        const c = chars.buf[_bind];
        if (c === 34) {
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral6Quoted(out.val), _1: i + 1 | 0 });
        }
        if (c === 10 || c === 13) {
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, i, path, "Unescaped newline inside string literal"));
        }
        if (c === 92) {
          if ((i + 1 | 0) >= len) {
            return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, i, path, "Unterminated escape sequence"));
          }
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          const esc = chars.buf[_bind$2];
          if (esc === 34 || esc === 92) {
            _M0IPB13StringBuilderPB6Logger11write__char(out, esc);
            i = i + 2 | 0;
            continue;
          } else {
            const _tmp = i;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "Invalid escape sequence '\\";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGcE(_string_builder, esc);
            const _p$2 = "' in string literal";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, _tmp, path, _string_builder.val));
          }
        }
        const cp = c;
        if (cp >= 55296 && cp <= 57343) {
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, i, path, "Lone surrogate is not a valid Unicode scalar"));
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, c);
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, quote_pos, path, "Unterminated string literal"));
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector14parse__literal(chars, pos, path) {
    const len = chars.len;
    if (pos >= len) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, "Expected attribute value"));
    }
    if (pos < 0 || pos >= chars.len) {
      $panic();
    }
    if (chars.buf[pos] === 34) {
      return _M0FP417zelio6523__sketch10moonshield3src8selector18parse__quoted__str(chars, pos, path);
    }
    let end = pos;
    while (true) {
      let _tmp;
      if (end < len) {
        const _bind = end;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        _tmp = !_M0FP417zelio6523__sketch10moonshield3src8selector23is__unquoted__delimiter(chars.buf[_bind]);
      } else {
        _tmp = false;
      }
      if (_tmp) {
        end = end + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (end === pos) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Expected attribute value before '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      if (pos < 0 || pos >= chars.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGcE(_string_builder, chars.buf[pos]);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, _string_builder.val));
    }
    const token_len = end - pos | 0;
    let _tmp;
    if (token_len === 4) {
      let _tmp$2;
      if (pos < 0 || pos >= chars.len) {
        $panic();
      }
      if (chars.buf[pos] === 116) {
        let _tmp$3;
        const _bind = pos + 1 | 0;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] === 114) {
          let _tmp$4;
          const _bind$2 = pos + 2 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] === 117) {
            const _bind$3 = pos + 3 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            _tmp$4 = chars.buf[_bind$3] === 101;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: _M0FP417zelio6523__sketch10moonshield3src8selector14parse__literalN6constrS3151, _1: end });
    }
    let _tmp$2;
    if (token_len === 5) {
      let _tmp$3;
      if (pos < 0 || pos >= chars.len) {
        $panic();
      }
      if (chars.buf[pos] === 102) {
        let _tmp$4;
        const _bind = pos + 1 | 0;
        if (_bind < 0 || _bind >= chars.len) {
          $panic();
        }
        if (chars.buf[_bind] === 97) {
          let _tmp$5;
          const _bind$2 = pos + 2 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          if (chars.buf[_bind$2] === 108) {
            let _tmp$6;
            const _bind$3 = pos + 3 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$3] === 115) {
              const _bind$4 = pos + 4 | 0;
              if (_bind$4 < 0 || _bind$4 >= chars.len) {
                $panic();
              }
              _tmp$6 = chars.buf[_bind$4] === 101;
            } else {
              _tmp$6 = false;
            }
            _tmp$5 = _tmp$6;
          } else {
            _tmp$5 = false;
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: _M0FP417zelio6523__sketch10moonshield3src8selector14parse__literalN6constrS3152, _1: end });
    }
    const _bind = _M0FP417zelio6523__sketch10moonshield3src8selector27parse__strict__int32__slice(chars, pos, end);
    if (_bind === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Invalid literal '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP417zelio6523__sketch10moonshield3src8selector12slice__chars(chars, pos, end));
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, pos, path, _string_builder.val));
    } else {
      const _Some = _bind;
      const _value = _Some;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector10RawLiteraliERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0DTP417zelio6523__sketch10moonshield3src8selector10RawLiteral7Integer(_value), _1: end });
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector22bind__op__and__literal(chars, val_pos, path, op, lit) {
    _L: {
      _L$2: {
        switch (op) {
          case 0: {
            switch (lit.$tag) {
              case 0: {
                const _Quoted = lit;
                const _s = _Quoted._0;
                return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue5StrEq(_s));
              }
              case 1: {
                const _Boolean = lit;
                const _b = _Boolean._0;
                return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6BoolEq(_b));
              }
              default: {
                return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, val_pos, path, "Operator '=' only accepts quoted strings or booleans, not integer literals"));
              }
            }
          }
          case 1: {
            if (lit.$tag === 0) {
              const _Quoted$2 = lit;
              const _s$2 = _Quoted$2._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue13StrStartsWith(_s$2));
            } else {
              break _L$2;
            }
          }
          case 2: {
            if (lit.$tag === 0) {
              const _Quoted$2 = lit;
              const _s$2 = _Quoted$2._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue11StrEndsWith(_s$2));
            } else {
              break _L$2;
            }
          }
          case 3: {
            if (lit.$tag === 0) {
              const _Quoted$2 = lit;
              const _s$2 = _Quoted$2._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue11StrContains(_s$2));
            } else {
              break _L$2;
            }
          }
          case 4: {
            if (lit.$tag === 2) {
              const _Integer = lit;
              const _n = _Integer._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(0, _n));
            } else {
              break _L;
            }
          }
          case 5: {
            if (lit.$tag === 2) {
              const _Integer = lit;
              const _n = _Integer._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(1, _n));
            } else {
              break _L;
            }
          }
          case 6: {
            if (lit.$tag === 2) {
              const _Integer = lit;
              const _n = _Integer._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(2, _n));
            } else {
              break _L;
            }
          }
          case 7: {
            if (lit.$tag === 2) {
              const _Integer = lit;
              const _n = _Integer._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(3, _n));
            } else {
              break _L;
            }
          }
          case 8: {
            if (lit.$tag === 2) {
              const _Integer = lit;
              const _n = _Integer._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(4, _n));
            } else {
              break _L;
            }
          }
          default: {
            if (lit.$tag === 2) {
              const _Integer = lit;
              const _n = _Integer._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0DTP417zelio6523__sketch10moonshield3src8selector9PredValue6IntCmp(5, _n));
            } else {
              break _L;
            }
          }
        }
      }
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, val_pos, path, "Substring operators ('^=', '$=', '*=') require a quoted string literal"));
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector9PredValueRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, val_pos, path, "Numeric comparison operators require a strict Int32 literal"));
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector17parse__attr__pred(chars, bracket_pos, path) {
    const len = chars.len;
    const name_pos = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, bracket_pos + 1 | 0);
    const _bind = _M0FP417zelio6523__sketch10moonshield3src8selector17parse__attr__name(chars, name_pos, path);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      _bind$2 = _Ok._0;
    } else {
      const _Err = _bind;
      const _err = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
    }
    const _name = _bind$2._0;
    const _after_name = _bind$2._1;
    const op_pos = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, _after_name);
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src8selector9parse__op(chars, op_pos, path);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      _bind$4 = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _err = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
    }
    const _raw_op = _bind$4._0;
    const _after_op = _bind$4._1;
    const val_pos = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, _after_op);
    const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src8selector14parse__literal(chars, val_pos, path);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _Ok = _bind$5;
      _bind$6 = _Ok._0;
    } else {
      const _Err = _bind$5;
      const _err = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
    }
    const _raw_lit = _bind$6._0;
    const _after_val = _bind$6._1;
    const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src8selector22bind__op__and__literal(chars, val_pos, path, _raw_op, _raw_lit);
    let pred;
    if (_bind$7.$tag === 1) {
      const _Ok = _bind$7;
      pred = _Ok._0;
    } else {
      const _Err = _bind$7;
      const _err = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
    }
    const close_pos = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, _after_val);
    let _tmp;
    if (close_pos >= len) {
      _tmp = true;
    } else {
      if (close_pos < 0 || close_pos >= chars.len) {
        $panic();
      }
      _tmp = chars.buf[close_pos] !== 93;
    }
    if (_tmp) {
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, close_pos, path, "Expected closing ']' in predicate"));
    }
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector8AttrPrediERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0TP417zelio6523__sketch10moonshield3src8selector8AttrPred(_name, pred), _1: close_pos + 1 | 0 });
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector14parse__segment(chars, pos, path) {
    const len = chars.len;
    const _bind = _M0FP417zelio6523__sketch10moonshield3src8selector20parse__type__matcher(chars, pos, path);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      _bind$2 = _Ok._0;
    } else {
      const _Err = _bind;
      const _err = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
    }
    const _type_matcher = _bind$2._0;
    const _after_type = _bind$2._1;
    const preds = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src8selector8AttrPredE([], 0);
    let cur = _after_type;
    while (true) {
      let _tmp;
      if (cur < len) {
        const _bind$3 = cur;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        _tmp = chars.buf[_bind$3] === 91;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        if (preds.len >= 16) {
          const _tmp$2 = cur;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Segment exceeds maximum of ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, 16);
          const _p$2 = " attribute predicates";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, _tmp$2, path, _string_builder.val));
        }
        const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src8selector17parse__attr__pred(chars, cur, path);
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          _bind$4 = _Ok._0;
        } else {
          const _Err = _bind$3;
          const _err = _Err._0;
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
        }
        const _pred = _bind$4._0;
        const _next_pos = _bind$4._1;
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(preds, _pred);
        cur = _next_pos;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src8selector7SegmentiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0TP417zelio6523__sketch10moonshield3src8selector7Segment(_type_matcher, preds), _1: cur });
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector15parse__selector(raw, path) {
    const chars = _M0MPC16string6String9to__array(raw);
    const len = chars.len;
    const first_pos = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, 0);
    if (first_pos >= len) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, first_pos, path, "Empty selector"));
    }
    const segments = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src8selector7SegmentE([], 0);
    const combinators = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE([], 0);
    const _bind = _M0FP417zelio6523__sketch10moonshield3src8selector14parse__segment(chars, first_pos, path);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      _bind$2 = _Ok._0;
    } else {
      const _Err = _bind;
      const _err = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
    }
    const _first_seg = _bind$2._0;
    const _after_first = _bind$2._1;
    _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(segments, _first_seg);
    let cur = _after_first;
    while (true) {
      if (cur < len) {
        const ws_end = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, cur);
        const had_sp = ws_end > cur;
        if (ws_end >= len) {
          cur = ws_end;
          break;
        }
        if (ws_end < 0 || ws_end >= chars.len) {
          $panic();
        }
        const next_char = chars.buf[ws_end];
        let comb;
        let next_seg_pos;
        _L: {
          if (next_char === 62) {
            const after_gt = _M0FP417zelio6523__sketch10moonshield3src8selector8skip__sp(chars, ws_end + 1 | 0);
            if (after_gt >= len) {
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, after_gt, path, "Expected segment after '>' combinator"));
            }
            comb = 0;
            next_seg_pos = after_gt;
            break _L;
          } else {
            if (had_sp) {
              comb = 1;
              next_seg_pos = ws_end;
              break _L;
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "Unexpected character '";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGcE(_string_builder, next_char);
              const _p$2 = "'";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, ws_end, path, _string_builder.val));
            }
          }
        }
        if (segments.len >= 16) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Selector exceeds maximum of ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, 16);
          const _p$2 = " segments";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector13syntax__error(chars, next_seg_pos, path, _string_builder.val));
        }
        const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src8selector14parse__segment(chars, next_seg_pos, path);
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          _bind$4 = _Ok._0;
        } else {
          const _Err = _bind$3;
          const _err = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
        }
        const _seg = _bind$4._0;
        const _after_seg = _bind$4._1;
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src8selector10CombinatorE(combinators, comb);
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(segments, _seg);
        cur = _after_seg;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector16CompiledSelectorRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector16CompiledSelector(segments, combinators));
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector19step__budget__error(max_steps) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "Selector evaluation exceeded step budget (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, max_steps);
    const _p$2 = ")";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(16, _string_builder.val, "");
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector15find__raw__attr(attrs, attr_name) {
    const _bind = attrs.len;
    const _bind$2 = attrs.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const pair = _bind$2[_];
        if (pair._0 === attr_name) {
          return pair._1;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector13eval__int__op(op, lhs, rhs) {
    switch (op) {
      case 0: {
        return lhs === rhs;
      }
      case 1: {
        return lhs !== rhs;
      }
      case 2: {
        return lhs >= rhs;
      }
      case 3: {
        return lhs <= rhs;
      }
      case 4: {
        return lhs > rhs;
      }
      default: {
        return lhs < rhs;
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector17eval__pred__value(pred, raw_val) {
    switch (pred.$tag) {
      case 0: {
        const _StrEq = pred;
        const _expected = _StrEq._0;
        return raw_val === _expected;
      }
      case 4: {
        const _BoolEq = pred;
        const _expected$2 = _BoolEq._0;
        return _expected$2 ? raw_val === "true" : raw_val === "false";
      }
      case 1: {
        const _StrStartsWith = pred;
        const _prefix = _StrStartsWith._0;
        return _prefix === "" ? false : _M0MPC16string6String11has__prefix(raw_val, new _M0TPC16string10StringView(_prefix, 0, _prefix.length));
      }
      case 2: {
        const _StrEndsWith = pred;
        const _suffix = _StrEndsWith._0;
        return _suffix === "" ? false : _M0MPC16string6String11has__suffix(raw_val, new _M0TPC16string10StringView(_suffix, 0, _suffix.length));
      }
      case 3: {
        const _StrContains = pred;
        const _needle = _StrContains._0;
        return _needle === "" ? false : _M0MPC16string6String8contains(raw_val, new _M0TPC16string10StringView(_needle, 0, _needle.length));
      }
      default: {
        const _IntCmp = pred;
        const _op = _IntCmp._0;
        const _rhs = _IntCmp._1;
        const _bind = _M0FP417zelio6523__sketch10moonshield3src8selector20parse__strict__int32(raw_val);
        if (_bind === undefined) {
          return false;
        } else {
          const _Some = _bind;
          const _lhs = _Some;
          return _M0FP417zelio6523__sketch10moonshield3src8selector13eval__int__op(_op, _lhs, _rhs);
        }
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector22node__matches__segment(node, seg) {
    const _bind = seg.type_matcher;
    if (_bind.$tag === 0) {
    } else {
      const _TypeName = _bind;
      const _expected_type = _TypeName._0;
      const _p = node.node_type;
      if (!(_p === _expected_type)) {
        return false;
      }
    }
    const _bind$2 = seg.preds;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const attr_pred = _bind$4[_];
        const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src8selector15find__raw__attr(node.attrs, attr_pred.name);
        if (_bind$5 === undefined) {
          return false;
        } else {
          const _Some = _bind$5;
          const _raw_val = _Some;
          if (!_M0FP417zelio6523__sketch10moonshield3src8selector17eval__pred__value(attr_pred.pred, _raw_val)) {
            return false;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector24eval__anc__at__or__above(st, start_idx, stage) {
    const first_slot = (Math.imul(start_idx, st.k) | 0) + stage | 0;
    const _bind = st.anc_memo;
    if (first_slot < 0 || first_slot >= _bind.len) {
      $panic();
    }
    const first_cached = _bind.buf[first_slot];
    if (first_cached !== 0) {
      return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(first_cached === 1);
    }
    const chain = new _M0TPB5ArrayGiE([], 0);
    let curr = start_idx;
    let outcome = false;
    while (true) {
      const slot = (Math.imul(curr, st.k) | 0) + stage | 0;
      const _bind$2 = st.anc_memo;
      if (slot < 0 || slot >= _bind$2.len) {
        $panic();
      }
      const cached = _bind$2.buf[slot];
      if (cached !== 0) {
        outcome = cached === 1;
        break;
      }
      st.steps = st.steps + 1 | 0;
      if (st.steps > st.max_steps) {
        return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector19step__budget__error(st.max_steps));
      }
      _M0MPC15array5Array4pushGiE(chain, curr);
      const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stage(st, curr, stage);
      let self_ok;
      if (_bind$3.$tag === 1) {
        const _Ok = _bind$3;
        self_ok = _Ok._0;
      } else {
        const _Err = _bind$3;
        const _err = _Err._0;
        return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
      }
      if (self_ok) {
        outcome = true;
        break;
      }
      const _bind$4 = st.tree.parent_idx;
      const _bind$5 = curr;
      if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
        $panic();
      }
      const p = _bind$4.buf[_bind$5];
      if (p === -1) {
        outcome = false;
        break;
      }
      curr = p;
      continue;
    }
    const encoded = outcome ? 1 : -1;
    const _bind$2 = chain.len;
    const _bind$3 = chain.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const visited_idx = _bind$3[_];
        const _bind$4 = st.anc_memo;
        const _bind$5 = (Math.imul(visited_idx, st.k) | 0) + stage | 0;
        if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
          $panic();
        }
        _bind$4.buf[_bind$5] = encoded;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(outcome);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stage(st, node_idx, stage) {
    const slot = (Math.imul(node_idx, st.k) | 0) + stage | 0;
    const _bind = st.memo;
    if (slot < 0 || slot >= _bind.len) {
      $panic();
    }
    const cached = _bind.buf[slot];
    if (cached !== 0) {
      return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(cached === 1);
    }
    st.steps = st.steps + 1 | 0;
    if (st.steps > st.max_steps) {
      return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector19step__budget__error(st.max_steps));
    }
    const _bind$2 = st.tree.nodes;
    if (node_idx < 0 || node_idx >= _bind$2.len) {
      $panic();
    }
    const node = _bind$2.buf[node_idx];
    const _bind$3 = st.selector.segments;
    if (stage < 0 || stage >= _bind$3.len) {
      $panic();
    }
    const seg = _bind$3.buf[stage];
    if (!_M0FP417zelio6523__sketch10moonshield3src8selector22node__matches__segment(node, seg)) {
      const _bind$4 = st.memo;
      if (slot < 0 || slot >= _bind$4.len) {
        $panic();
      }
      _bind$4.buf[slot] = -1;
      return _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stageN6constrS3364;
    }
    if (stage === 0) {
      const _bind$4 = st.memo;
      if (slot < 0 || slot >= _bind$4.len) {
        $panic();
      }
      _bind$4.buf[slot] = 1;
      return _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stageN6constrS3365;
    }
    const _bind$4 = st.tree.parent_idx;
    if (node_idx < 0 || node_idx >= _bind$4.len) {
      $panic();
    }
    const p = _bind$4.buf[node_idx];
    if (p === -1) {
      const _bind$5 = st.memo;
      if (slot < 0 || slot >= _bind$5.len) {
        $panic();
      }
      _bind$5.buf[slot] = -1;
      return _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stageN6constrS3366;
    }
    const _bind$5 = st.selector.combinators;
    const _bind$6 = stage - 1 | 0;
    if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
      $panic();
    }
    const _bind$7 = _bind$5.buf[_bind$6];
    let prev_ok;
    if (_bind$7 === 0) {
      const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stage(st, p, stage - 1 | 0);
      if (_bind$8.$tag === 1) {
        const _Ok = _bind$8;
        prev_ok = _Ok._0;
      } else {
        const _Err = _bind$8;
        const _err = _Err._0;
        return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
      }
    } else {
      const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src8selector24eval__anc__at__or__above(st, p, stage - 1 | 0);
      if (_bind$8.$tag === 1) {
        const _Ok = _bind$8;
        prev_ok = _Ok._0;
      } else {
        const _Err = _bind$8;
        const _err = _Err._0;
        return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
      }
    }
    const _bind$8 = st.memo;
    const _bind$9 = prev_ok ? 1 : -1;
    if (slot < 0 || slot >= _bind$8.len) {
      $panic();
    }
    _bind$8.buf[slot] = _bind$9;
    return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(prev_ok);
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector25resolve__target__node__id(tree, matched_idx, target_ancestor_type) {
    const _bind = tree.nodes;
    if (matched_idx < 0 || matched_idx >= _bind.len) {
      $panic();
    }
    const fallback_id = _bind.buf[matched_idx].id;
    let target_type;
    if (target_ancestor_type === undefined) {
      return fallback_id;
    } else {
      const _Some = target_ancestor_type;
      const _t = _Some;
      if (_t === "") {
        return fallback_id;
      } else {
        target_type = _t;
      }
    }
    let curr = matched_idx;
    while (true) {
      if (curr !== -1) {
        const _bind$2 = tree.nodes;
        const _bind$3 = curr;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        if (_bind$2.buf[_bind$3].node_type === target_type) {
          const _bind$4 = tree.nodes;
          const _bind$5 = curr;
          if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
            $panic();
          }
          return _bind$4.buf[_bind$5].id;
        }
        const _bind$4 = tree.parent_idx;
        const _bind$5 = curr;
        if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
          $panic();
        }
        curr = _bind$4.buf[_bind$5];
        continue;
      } else {
        break;
      }
    }
    return fallback_id;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector16sort__and__dedup(values) {
    const len = values.len;
    if (len === 0) {
      return new _M0TPB5ArrayGiE([], 0);
    }
    _M0MPC15array5Array4sortGiE(values);
    if (0 >= values.len) {
      $panic();
    }
    const out = new _M0TPB5ArrayGiE([values.buf[0]], 1);
    if (0 >= values.len) {
      $panic();
    }
    let prev = values.buf[0];
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < len) {
        if (i < 0 || i >= values.len) {
          $panic();
        }
        const v = values.buf[i];
        if (v !== prev) {
          _M0MPC15array5Array4pushGiE(out, v);
          prev = v;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  }
  function _M0FP417zelio6523__sketch10moonshield3src8selector15match__selector(tree, selector, target_ancestor_type, max_steps) {
    if (max_steps < 0) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src8selector19step__budget__error(max_steps));
    }
    const n = tree.nodes.len;
    const k = selector.segments.len;
    if (n === 0 || k === 0) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector11MatchResult(new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGiE([], 0), 0));
    }
    const last_stage = k - 1 | 0;
    const _bind = selector.segments;
    if (last_stage < 0 || last_stage >= _bind.len) {
      $panic();
    }
    const _bind$2 = _bind.buf[last_stage].type_matcher;
    let candidates;
    if (_bind$2.$tag === 0) {
      candidates = tree.all_indices_sorted;
    } else {
      const _TypeName = _bind$2;
      const _type_name = _TypeName._0;
      const _bind$3 = _M0MPB3Map3getGsRPB5ArrayGiEE(tree.nodes_by_type, _type_name);
      if (_bind$3 === undefined) {
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector11MatchResult(new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGiE([], 0), 0));
      } else {
        const _Some = _bind$3;
        candidates = _Some;
      }
    }
    if (candidates.len === 0) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector11MatchResult(new _M0TPB5ArrayGiE([], 0), new _M0TPB5ArrayGiE([], 0), 0));
    }
    const table_len = Math.imul(n, k) | 0;
    const st = new _M0TP417zelio6523__sketch10moonshield3src8selector10MatchState(tree, selector, k, _M0MPC15array5Array4makeGiE(table_len, 0), _M0MPC15array5Array4makeGiE(table_len, 0), max_steps, 0);
    const matched_node_ids = new _M0TPB5ArrayGiE([], 0);
    const raw_targets = new _M0TPB5ArrayGiE([], 0);
    const _bind$3 = candidates.len;
    const _bind$4 = candidates.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const cand_idx = _bind$4[_];
        const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src8selector11eval__stage(st, cand_idx, last_stage);
        let matched;
        if (_bind$5.$tag === 1) {
          const _Ok = _bind$5;
          matched = _Ok._0;
        } else {
          const _Err = _bind$5;
          const _err = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_err);
        }
        if (matched) {
          const _bind$6 = tree.nodes;
          if (cand_idx < 0 || cand_idx >= _bind$6.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGiE(matched_node_ids, _bind$6.buf[cand_idx].id);
          _M0MPC15array5Array4pushGiE(raw_targets, _M0FP417zelio6523__sketch10moonshield3src8selector25resolve__target__node__id(tree, cand_idx, target_ancestor_type));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const target_node_ids = target_ancestor_type === undefined ? _M0MPC15array5Array4copyGiE(matched_node_ids) : _M0FP417zelio6523__sketch10moonshield3src8selector16sort__and__dedup(raw_targets);
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11MatchResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src8selector11MatchResult(matched_node_ids, target_node_ids, st.steps));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine21hex__digit__for__json(n) {
    const cp = n < 10 ? 48 + n | 0 : (97 + n | 0) - 10 | 0;
    const _bind = _M0MPC13int3Int8to__char(cp);
    return _bind === -1 ? 63 : _bind;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, text) {
    _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
    const _bind = text.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = text.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = text.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        const cp = _decoded_char;
        if (_decoded_char === 34) {
          const _p = "\\\"";
          out.val = `${out.val}${_p}`;
        } else {
          if (_decoded_char === 92) {
            const _p = "\\\\";
            out.val = `${out.val}${_p}`;
          } else {
            if (_decoded_char === 8) {
              const _p = "\\b";
              out.val = `${out.val}${_p}`;
            } else {
              if (_decoded_char === 12) {
                const _p = "\\f";
                out.val = `${out.val}${_p}`;
              } else {
                if (_decoded_char === 10) {
                  const _p = "\\n";
                  out.val = `${out.val}${_p}`;
                } else {
                  if (_decoded_char === 13) {
                    const _p = "\\r";
                    out.val = `${out.val}${_p}`;
                  } else {
                    if (_decoded_char === 9) {
                      const _p = "\\t";
                      out.val = `${out.val}${_p}`;
                    } else {
                      if (cp < 32) {
                        const _p = "\\u00";
                        out.val = `${out.val}${_p}`;
                        _M0IPB13StringBuilderPB6Logger11write__char(out, _M0FP417zelio6523__sketch10moonshield3src6engine21hex__digit__for__json(cp >> 4 & 15));
                        _M0IPB13StringBuilderPB6Logger11write__char(out, _M0FP417zelio6523__sketch10moonshield3src6engine21hex__digit__for__json(cp & 15));
                      } else {
                        _M0IPB13StringBuilderPB6Logger11write__char(out, _decoded_char);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine11write__bool(out, value) {
    if (value) {
      const _p = "true";
      out.val = `${out.val}${_p}`;
      return;
    } else {
      const _p = "false";
      out.val = `${out.val}${_p}`;
      return;
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine17write__int__array(out, values) {
    _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
    const _bind = values.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
        }
        if (i < 0 || i >= values.len) {
          $panic();
        }
        const _p = _M0MPC13int3Int18to__string_2einner(values.buf[i], 10);
        out.val = `${out.val}${_p}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine22write__optional__field(out, field) {
    if (field === undefined) {
      const _p = "null";
      out.val = `${out.val}${_p}`;
      return;
    } else {
      const _Some = field;
      const _value = _Some;
      _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, _value);
      return;
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine21write__optional__span(out, span) {
    if (span === undefined) {
      const _p = "null";
      out.val = `${out.val}${_p}`;
      return;
    } else {
      const _Some = span;
      const _x = _Some;
      const _l = _x._0;
      const _r = _x._1;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
      const _p = _M0MPC13int3Int18to__string_2einner(_l, 10);
      out.val = `${out.val}${_p}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
      const _p$2 = _M0MPC13int3Int18to__string_2einner(_r, 10);
      out.val = `${out.val}${_p$2}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
      return;
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine13write__reason(out, reason) {
    const _p = "{\"rule_id\":";
    out.val = `${out.val}${_p}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, reason.rule_id);
    const _p$2 = ",\"category\":";
    out.val = `${out.val}${_p$2}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, reason.category);
    const _p$3 = ",\"delta\":";
    out.val = `${out.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(reason.delta, 10);
    out.val = `${out.val}${_p$4}`;
    const _p$5 = ",\"capped\":";
    out.val = `${out.val}${_p$5}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine11write__bool(out, reason.capped);
    const _p$6 = ",\"field\":";
    out.val = `${out.val}${_p$6}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine22write__optional__field(out, reason.field);
    const _p$7 = ",\"evidence\":";
    out.val = `${out.val}${_p$7}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, reason.evidence);
    const _p$8 = ",\"orig_span\":";
    out.val = `${out.val}${_p$8}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine21write__optional__span(out, reason.orig_span);
    _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18write__tree__match(out, item) {
    const _p = "{\"rule_id\":";
    out.val = `${out.val}${_p}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, item.rule_id);
    const _p$2 = ",\"category\":";
    out.val = `${out.val}${_p$2}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, item.category);
    const _p$3 = ",\"matched_node_ids\":";
    out.val = `${out.val}${_p$3}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine17write__int__array(out, item.matched_node_ids);
    const _p$4 = ",\"target_node_ids\":";
    out.val = `${out.val}${_p$4}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine17write__int__array(out, item.target_node_ids);
    _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine21write__item__decision(out, decision) {
    const _p = "{\"item_id\":";
    out.val = `${out.val}${_p}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, decision.item_id);
    const _p$2 = ",\"node_id\":";
    out.val = `${out.val}${_p$2}`;
    const _p$3 = _M0MPC13int3Int18to__string_2einner(decision.node_id, 10);
    out.val = `${out.val}${_p$3}`;
    const _p$4 = ",\"action\":";
    out.val = `${out.val}${_p$4}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine19write__json__string(out, decision.action);
    const _p$5 = ",\"whitelist_matched\":";
    out.val = `${out.val}${_p$5}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine11write__bool(out, decision.whitelist_matched);
    const _p$6 = ",\"hard_block_matched\":";
    out.val = `${out.val}${_p$6}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine11write__bool(out, decision.hard_block_matched);
    const _p$7 = ",\"risk_score\":";
    out.val = `${out.val}${_p$7}`;
    const _p$8 = _M0MPC13int3Int18to__string_2einner(decision.risk_score, 10);
    out.val = `${out.val}${_p$8}`;
    const _p$9 = ",\"truncated\":";
    out.val = `${out.val}${_p$9}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine11write__bool(out, decision.truncated);
    const _p$10 = ",\"reasons\":[";
    out.val = `${out.val}${_p$10}`;
    const _bind = decision.reasons.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
        }
        const _bind$2 = decision.reasons;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0FP417zelio6523__sketch10moonshield3src6engine13write__reason(out, _bind$2.buf[i]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$11 = "]}";
    out.val = `${out.val}${_p$11}`;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18write__eval__stats(out, stats) {
    const _p = "{\"nodes_visited\":";
    out.val = `${out.val}${_p}`;
    const _p$2 = _M0MPC13int3Int18to__string_2einner(stats.nodes_visited, 10);
    out.val = `${out.val}${_p$2}`;
    const _p$3 = ",\"selector_steps\":";
    out.val = `${out.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(stats.selector_steps, 10);
    out.val = `${out.val}${_p$4}`;
    const _p$5 = ",\"scoring_steps\":";
    out.val = `${out.val}${_p$5}`;
    const _p$6 = _M0MPC13int3Int18to__string_2einner(stats.scoring_steps, 10);
    out.val = `${out.val}${_p$6}`;
    const _p$7 = ",\"truncated_fields\":";
    out.val = `${out.val}${_p$7}`;
    const _p$8 = _M0MPC13int3Int18to__string_2einner(stats.truncated_fields, 10);
    out.val = `${out.val}${_p$8}`;
    _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine24render__evaluate__result(result) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"ok\":true,\"schema_version\":\"1.0\",\"stats\":";
    out.val = `${out.val}${_p}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine18write__eval__stats(out, result.stats);
    const _p$2 = ",\"tree_matches\":[";
    out.val = `${out.val}${_p$2}`;
    const _bind = result.tree_matches.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
        }
        const _bind$2 = result.tree_matches;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0FP417zelio6523__sketch10moonshield3src6engine18write__tree__match(out, _bind$2.buf[i]);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$3 = "],\"item_decisions\":[";
    out.val = `${out.val}${_p$3}`;
    const _bind$2 = result.item_decisions.len;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$2) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(out, 44);
        }
        const _bind$3 = result.item_decisions;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        _M0FP417zelio6523__sketch10moonshield3src6engine21write__item__decision(out, _bind$3.buf[i]);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$4 = "]}";
    out.val = `${out.val}${_p$4}`;
    return out.val;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine22write__limits__summary(out, limits) {
    const _p = "{\"max_input_bytes\":";
    out.val = `${out.val}${_p}`;
    const _p$2 = _M0MPC13int3Int18to__string_2einner(limits.max_input_bytes, 10);
    out.val = `${out.val}${_p$2}`;
    const _p$3 = ",\"max_nodes\":";
    out.val = `${out.val}${_p$3}`;
    const _p$4 = _M0MPC13int3Int18to__string_2einner(limits.max_nodes, 10);
    out.val = `${out.val}${_p$4}`;
    const _p$5 = ",\"max_depth\":";
    out.val = `${out.val}${_p$5}`;
    const _p$6 = _M0MPC13int3Int18to__string_2einner(limits.max_depth, 10);
    out.val = `${out.val}${_p$6}`;
    const _p$7 = ",\"max_items\":";
    out.val = `${out.val}${_p$7}`;
    const _p$8 = _M0MPC13int3Int18to__string_2einner(limits.max_items, 10);
    out.val = `${out.val}${_p$8}`;
    const _p$9 = ",\"max_rules\":";
    out.val = `${out.val}${_p$9}`;
    const _p$10 = _M0MPC13int3Int18to__string_2einner(limits.max_rules, 10);
    out.val = `${out.val}${_p$10}`;
    const _p$11 = ",\"max_patterns_per_rule\":";
    out.val = `${out.val}${_p$11}`;
    const _p$12 = _M0MPC13int3Int18to__string_2einner(limits.max_patterns_per_rule, 10);
    out.val = `${out.val}${_p$12}`;
    const _p$13 = ",\"max_total_patterns\":";
    out.val = `${out.val}${_p$13}`;
    const _p$14 = _M0MPC13int3Int18to__string_2einner(limits.max_total_patterns, 10);
    out.val = `${out.val}${_p$14}`;
    const _p$15 = ",\"max_steps\":";
    out.val = `${out.val}${_p$15}`;
    const _p$16 = _M0MPC13int3Int18to__string_2einner(limits.max_steps, 10);
    out.val = `${out.val}${_p$16}`;
    const _p$17 = ",\"max_text_codepoints\":";
    out.val = `${out.val}${_p$17}`;
    const _p$18 = _M0MPC13int3Int18to__string_2einner(limits.max_text_codepoints, 10);
    out.val = `${out.val}${_p$18}`;
    const _p$19 = ",\"max_output_bytes\":";
    out.val = `${out.val}${_p$19}`;
    const _p$20 = _M0MPC13int3Int18to__string_2einner(limits.max_output_bytes, 10);
    out.val = `${out.val}${_p$20}`;
    _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine25render__validate__summary(ruleset) {
    const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"ok\":true,\"schema_version\":\"1.0\",\"mode\":";
    out.val = `${out.val}${_p}`;
    if (ruleset.active) {
      const _p$2 = "\"active\"";
      out.val = `${out.val}${_p$2}`;
    } else {
      const _p$2 = "\"observe\"";
      out.val = `${out.val}${_p$2}`;
    }
    const _p$2 = ",\"fold_threshold\":";
    out.val = `${out.val}${_p$2}`;
    const _p$3 = _M0MPC13int3Int18to__string_2einner(ruleset.fold_threshold, 10);
    out.val = `${out.val}${_p$3}`;
    const _p$4 = ",\"limits\":";
    out.val = `${out.val}${_p$4}`;
    _M0FP417zelio6523__sketch10moonshield3src6engine22write__limits__summary(out, ruleset.limits);
    const _p$5 = ",\"rule_count\":";
    out.val = `${out.val}${_p$5}`;
    const _p$6 = _M0MPC13int3Int18to__string_2einner(ruleset.rule_count, 10);
    out.val = `${out.val}${_p$6}`;
    const _p$7 = ",\"pattern_count\":";
    out.val = `${out.val}${_p$7}`;
    const _p$8 = _M0MPC13int3Int18to__string_2einner(ruleset.pattern_count, 10);
    out.val = `${out.val}${_p$8}`;
    _M0IPB13StringBuilderPB6Logger11write__char(out, 125);
    return out.val;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine20expand__item__fields(item, specs) {
    const out = new _M0TPB5ArrayGUsRP417zelio6523__sketch10moonshield3src6engine9FieldTextEE([], 0);
    const _bind = specs.len;
    const _bind$2 = specs.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const spec = _bind$2[_];
        if (spec === "title") {
          _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(out, { _0: "title", _1: item.title });
        } else {
          if (spec === "caption") {
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(out, { _0: "caption", _1: item.caption });
          } else {
            if (spec === "author") {
              _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(out, { _0: "author", _1: item.author });
            } else {
              if (spec === "node_text") {
                _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(out, { _0: "node_text", _1: item.node_text });
              } else {
                if (spec === "tags") {
                  const _bind$3 = item.tags.len;
                  let _tmp$2 = 0;
                  while (true) {
                    const i = _tmp$2;
                    if (i < _bind$3) {
                      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                      const _p = "tags[";
                      _string_builder.val = `${_string_builder.val}${_p}`;
                      _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
                      const _p$2 = "]";
                      _string_builder.val = `${_string_builder.val}${_p$2}`;
                      const _tmp$3 = _string_builder.val;
                      const _bind$4 = item.tags;
                      if (i < 0 || i >= _bind$4.len) {
                        $panic();
                      }
                      _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(out, { _0: _tmp$3, _1: _bind$4.buf[i] });
                      _tmp$2 = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                }
              }
            }
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine19step__budget__error() {
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(16, "Evaluation exceeded max_steps", "");
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine21charge__scoring__step(state) {
    state.scoring_steps = state.scoring_steps + 1 | 0;
    if (state.selector_steps > state.limits.max_steps) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine19step__budget__error());
    }
    if (state.scoring_steps > (state.limits.max_steps - state.selector_steps | 0)) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine19step__budget__error());
    }
    return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine26match__keyword__in__fields(fields, pattern, state) {
    let hit = undefined;
    const _bind = fields.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine21charge__scoring__step(state);
        if (_bind$2.$tag === 1) {
        } else {
          const _Err = _bind$2;
          const _error = _Err._0;
          return new _M0DTPB6ResultGORP417zelio6523__sketch10moonshield3src6engine10KeywordHitRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        const _bind$3 = hit;
        if (_bind$3 === undefined) {
          if (i < 0 || i >= fields.len) {
            $panic();
          }
          const _bind$4 = fields.buf[i];
          const _field_name = _bind$4._0;
          const _field_text = _bind$4._1;
          const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src4norm16find__first__hit(_field_text.norm, pattern);
          if (_bind$5 === undefined) {
          } else {
            const _Some = _bind$5;
            const _x = _Some;
            const _l = _x._0;
            const _r = _x._1;
            const evidence = _M0FP417zelio6523__sketch10moonshield3src4norm19slice__orig__by__cp(_field_text.raw, _l, _r);
            hit = new _M0TP417zelio6523__sketch10moonshield3src6engine10KeywordHit(_field_name, evidence, _l, _r);
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGORP417zelio6523__sketch10moonshield3src6engine10KeywordHitRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(hit);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18selector__evidence(indexed, node_id) {
    const _bind = _M0MP417zelio6523__sketch10moonshield3src8selector11IndexedTree9get__node(indexed, node_id);
    if (_bind === undefined) {
      const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "node#";
      out.val = `${out.val}${_p}`;
      const _p$2 = _M0MPC13int3Int18to__string_2einner(node_id, 10);
      out.val = `${out.val}${_p$2}`;
      return out.val;
    } else {
      const _Some = _bind;
      const _node = _Some;
      const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "node#";
      out.val = `${out.val}${_p}`;
      const _p$2 = _M0MPC13int3Int18to__string_2einner(node_id, 10);
      out.val = `${out.val}${_p$2}`;
      _M0IPB13StringBuilderPB6Logger11write__char(out, 32);
      const _p$3 = _node.node_type;
      out.val = `${out.val}${_p$3}`;
      const _p$4 = _node.attrs;
      if (!(_p$4.len === 0)) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, 91);
        const _bind$2 = _node.attrs.len;
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _bind$2) {
            if (i > 0) {
              const _p$5 = ", ";
              out.val = `${out.val}${_p$5}`;
            }
            const _bind$3 = _node.attrs;
            if (i < 0 || i >= _bind$3.len) {
              $panic();
            }
            const pair = _bind$3.buf[i];
            const _p$5 = pair._0;
            out.val = `${out.val}${_p$5}`;
            const _p$6 = "=\"";
            out.val = `${out.val}${_p$6}`;
            const _p$7 = pair._1;
            out.val = `${out.val}${_p$7}`;
            _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, 93);
      }
      return out.val;
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine26collect__selector__reasons(matches, indexed, item) {
    const reasons = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonE([], 0);
    let matched = false;
    const _bind = matches.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (i < 0 || i >= matches.len) {
          $panic();
        }
        const tree_match = matches.buf[i];
        let node_id = undefined;
        const _bind$2 = tree_match.matched_node_ids.len;
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < _bind$2) {
            const _bind$3 = tree_match.matched_node_ids;
            if (j < 0 || j >= _bind$3.len) {
              $panic();
            }
            const candidate = _bind$3.buf[j];
            if (_M0FP417zelio6523__sketch10moonshield3src8selector15is__in__subtree(indexed, item.node_id, candidate)) {
              node_id = candidate;
              break;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$3 = node_id;
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _id = _Some;
          matched = true;
          _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, new _M0TP417zelio6523__sketch10moonshield3src6engine6Reason(tree_match.rule_id, tree_match.category, 0, false, undefined, _M0FP417zelio6523__sketch10moonshield3src6engine18selector__evidence(indexed, _id), undefined));
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return { _0: reasons, _1: matched };
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine24collect__author__reasons(rules, item, category, state) {
    const reasons = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonE([], 0);
    let matched = false;
    const _bind = rules.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine21charge__scoring__step(state);
        if (_bind$2.$tag === 1) {
        } else {
          const _Err = _bind$2;
          const _error = _Err._0;
          return new _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (i < 0 || i >= rules.len) {
          $panic();
        }
        const rule = rules.buf[i];
        if (item.author.norm.text === rule.value) {
          matched = true;
          let span_end;
          if (item.author.norm.truncated) {
            const max_cp = state.limits.max_text_codepoints;
            span_end = item.author.norm.orig_cp_len < max_cp ? item.author.norm.orig_cp_len : max_cp;
          } else {
            span_end = item.author.norm.orig_cp_len;
          }
          _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, new _M0TP417zelio6523__sketch10moonshield3src6engine6Reason(rule.rule_id, category, 0, false, _M0FP417zelio6523__sketch10moonshield3src6engine24collect__author__reasonsN6constrS3571, item.author.raw, { _0: 0, _1: span_end }));
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: reasons, _1: matched });
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine25collect__keyword__reasons(rules, item, category, state) {
    const reasons = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonE([], 0);
    let matched = false;
    const _bind = rules.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        if (i < 0 || i >= rules.len) {
          $panic();
        }
        const rule = rules.buf[i];
        const fields = _M0FP417zelio6523__sketch10moonshield3src6engine20expand__item__fields(item, rule.fields);
        const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine26match__keyword__in__fields(fields, rule.value, state);
        let hit;
        if (_bind$2.$tag === 1) {
          const _Ok = _bind$2;
          hit = _Ok._0;
        } else {
          const _Err = _bind$2;
          const _error = _Err._0;
          return new _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (hit === undefined) {
        } else {
          const _Some = hit;
          const _hit = _Some;
          matched = true;
          _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, new _M0TP417zelio6523__sketch10moonshield3src6engine6Reason(rule.rule_id, category, 0, false, _hit.field, _hit.evidence, { _0: _hit.l, _1: _hit.r }));
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGURPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonEbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: reasons, _1: matched });
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine22ngram__ratio__permille(text, n) {
    const chars = _M0MPC16string6String9to__array(text);
    const length = chars.len;
    const total = (length - n | 0) + 1 | 0;
    if (total <= 0) {
      return 0;
    }
    const _bind = [];
    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    let unique = 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < total) {
        const window = _M0MPB13StringBuilder21StringBuilder_2einner(n);
        const _bind$2 = i + n | 0;
        let _tmp$2 = i;
        while (true) {
          const j = _tmp$2;
          if (j < _bind$2) {
            if (j < 0 || j >= chars.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(window, chars.buf[j]);
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const key = window.val;
        if (!_M0MPB3Map8containsGsbE(seen, key)) {
          _M0MPB3Map3setGsbE(seen, key, true);
          unique = unique + 1 | 0;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return (Math.imul(total - unique | 0, 1000) | 0) / total | 0;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine12score__delta(weight, cap, rule_acc) {
    const remaining = cap - rule_acc | 0;
    const delta = weight < remaining ? weight : remaining;
    return { _0: delta, _1: delta === 0 };
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine14evaluate__item(ruleset, item, indexed, whitelist_matches, hard_block_matches, state) {
    const reasons = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine6ReasonE([], 0);
    let whitelist_matched = false;
    let hard_block_matched = false;
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine26collect__selector__reasons(whitelist_matches, indexed, item);
    const _wl_selector_reasons = _bind._0;
    const _wl_selector_matched = _bind._1;
    const _bind$2 = _wl_selector_reasons.len;
    const _bind$3 = _wl_selector_reasons.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const reason = _bind$3[_];
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, reason);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_wl_selector_matched) {
      whitelist_matched = true;
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine24collect__author__reasons(ruleset.whitelist.authors, item, "whitelist", state);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      _bind$5 = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _wl_author_reasons = _bind$5._0;
    const _wl_author_matched = _bind$5._1;
    const _bind$6 = _wl_author_reasons.len;
    const _bind$7 = _wl_author_reasons.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const reason = _bind$7[_];
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, reason);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_wl_author_matched) {
      whitelist_matched = true;
    }
    const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src6engine25collect__keyword__reasons(ruleset.whitelist.keywords, item, "whitelist", state);
    let _bind$9;
    if (_bind$8.$tag === 1) {
      const _Ok = _bind$8;
      _bind$9 = _Ok._0;
    } else {
      const _Err = _bind$8;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _wl_keyword_reasons = _bind$9._0;
    const _wl_keyword_matched = _bind$9._1;
    const _bind$10 = _wl_keyword_reasons.len;
    const _bind$11 = _wl_keyword_reasons.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$10) {
        const reason = _bind$11[_];
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, reason);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_wl_keyword_matched) {
      whitelist_matched = true;
    }
    const _bind$12 = _M0FP417zelio6523__sketch10moonshield3src6engine26collect__selector__reasons(hard_block_matches, indexed, item);
    const _hb_selector_reasons = _bind$12._0;
    const _hb_selector_matched = _bind$12._1;
    const _bind$13 = _hb_selector_reasons.len;
    const _bind$14 = _hb_selector_reasons.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$13) {
        const reason = _bind$14[_];
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, reason);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_hb_selector_matched) {
      hard_block_matched = true;
    }
    const _bind$15 = _M0FP417zelio6523__sketch10moonshield3src6engine24collect__author__reasons(ruleset.hard_block.authors, item, "hard_block", state);
    let _bind$16;
    if (_bind$15.$tag === 1) {
      const _Ok = _bind$15;
      _bind$16 = _Ok._0;
    } else {
      const _Err = _bind$15;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _hb_author_reasons = _bind$16._0;
    const _hb_author_matched = _bind$16._1;
    const _bind$17 = _hb_author_reasons.len;
    const _bind$18 = _hb_author_reasons.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$17) {
        const reason = _bind$18[_];
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, reason);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_hb_author_matched) {
      hard_block_matched = true;
    }
    const _bind$19 = _M0FP417zelio6523__sketch10moonshield3src6engine25collect__keyword__reasons(ruleset.hard_block.keywords, item, "hard_block", state);
    let _bind$20;
    if (_bind$19.$tag === 1) {
      const _Ok = _bind$19;
      _bind$20 = _Ok._0;
    } else {
      const _Err = _bind$19;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _hb_keyword_reasons = _bind$20._0;
    const _hb_keyword_matched = _bind$20._1;
    const _bind$21 = _hb_keyword_reasons.len;
    const _bind$22 = _hb_keyword_reasons.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$21) {
        const reason = _bind$22[_];
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, reason);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_hb_keyword_matched) {
      hard_block_matched = true;
    }
    const _bind$23 = ruleset.scoring_rules.len;
    let _tmp$7 = 0;
    while (true) {
      const i = _tmp$7;
      if (i < _bind$23) {
        const _bind$24 = ruleset.scoring_rules;
        if (i < 0 || i >= _bind$24.len) {
          $panic();
        }
        const rule = _bind$24.buf[i];
        let rule_acc = 0;
        const _bind$25 = rule.kind;
        if (_bind$25.$tag === 0) {
          const _KeywordGroup = _bind$25;
          const _patterns = _KeywordGroup._0;
          const fields = _M0FP417zelio6523__sketch10moonshield3src6engine20expand__item__fields(item, rule.fields);
          const _bind$26 = _patterns.len;
          let _tmp$8 = 0;
          while (true) {
            const p = _tmp$8;
            if (p < _bind$26) {
              if (p < 0 || p >= _patterns.len) {
                $panic();
              }
              const _bind$27 = _M0FP417zelio6523__sketch10moonshield3src6engine26match__keyword__in__fields(fields, _patterns.buf[p], state);
              let hit;
              if (_bind$27.$tag === 1) {
                const _Ok = _bind$27;
                hit = _Ok._0;
              } else {
                const _Err = _bind$27;
                const _error = _Err._0;
                return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
              }
              if (hit === undefined) {
              } else {
                const _Some = hit;
                const _hit = _Some;
                const _bind$28 = _M0FP417zelio6523__sketch10moonshield3src6engine12score__delta(rule.weight, rule.cap, rule_acc);
                const _delta = _bind$28._0;
                const _capped = _bind$28._1;
                rule_acc = rule_acc + _delta | 0;
                _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, new _M0TP417zelio6523__sketch10moonshield3src6engine6Reason(rule.rule_id, "score", _delta, _capped, _hit.field, _hit.evidence, { _0: _hit.l, _1: _hit.r }));
              }
              _tmp$8 = p + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          const _NgramRepeat = _bind$25;
          const _n = _NgramRepeat._0;
          const _min_codepoints = _NgramRepeat._1;
          const _threshold = _NgramRepeat._2;
          const fields = _M0FP417zelio6523__sketch10moonshield3src6engine20expand__item__fields(item, rule.fields);
          let triggered = false;
          let trigger_field = "";
          let trigger_ratio = 0;
          const _bind$26 = fields.len;
          let _tmp$8 = 0;
          while (true) {
            const f = _tmp$8;
            if (f < _bind$26) {
              const _bind$27 = _M0FP417zelio6523__sketch10moonshield3src6engine21charge__scoring__step(state);
              if (_bind$27.$tag === 1) {
              } else {
                const _Err = _bind$27;
                const _error = _Err._0;
                return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
              }
              if (!triggered) {
                if (f < 0 || f >= fields.len) {
                  $panic();
                }
                const _bind$28 = fields.buf[f];
                const _field_name = _bind$28._0;
                const _field_text = _bind$28._1;
                const text = _field_text.norm.text;
                const length = _M0MPC16string6String9to__array(text).len;
                if (length >= _min_codepoints && length >= _n) {
                  const ratio = _M0FP417zelio6523__sketch10moonshield3src6engine22ngram__ratio__permille(text, _n);
                  if (ratio >= _threshold) {
                    triggered = true;
                    trigger_field = _field_name;
                    trigger_ratio = ratio;
                  }
                }
              }
              _tmp$8 = f + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (triggered) {
            const _bind$27 = _M0FP417zelio6523__sketch10moonshield3src6engine12score__delta(rule.weight, rule.cap, rule_acc);
            const _delta = _bind$27._0;
            const _capped = _bind$27._1;
            rule_acc = rule_acc + _delta | 0;
            const _tmp$9 = rule.rule_id;
            const _tmp$10 = trigger_field;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "ngram_repeat n=";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, _n);
            const _p$2 = " ratio_permille=";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, trigger_ratio);
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(reasons, new _M0TP417zelio6523__sketch10moonshield3src6engine6Reason(_tmp$9, "score", _delta, _capped, _tmp$10, _string_builder.val, undefined));
          }
        }
        _tmp$7 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let risk_score = 0;
    const _bind$24 = reasons.len;
    let _tmp$8 = 0;
    while (true) {
      const i = _tmp$8;
      if (i < _bind$24) {
        if (i < 0 || i >= reasons.len) {
          $panic();
        }
        if (reasons.buf[i].category === "score") {
          const _tmp$9 = risk_score;
          if (i < 0 || i >= reasons.len) {
            $panic();
          }
          risk_score = _tmp$9 + reasons.buf[i].delta | 0;
        }
        _tmp$8 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (risk_score > 100) {
      risk_score = 100;
    }
    const action = whitelist_matched ? "allow" : hard_block_matched ? "block" : ruleset.active ? (risk_score >= ruleset.fold_threshold ? "fold" : "allow") : risk_score > 0 ? "observe" : "allow";
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine12ItemDecision(item.item_id, item.node_id, action, whitelist_matched, hard_block_matched, risk_score, item.truncated, reasons));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(prefix, key) {
    return prefix === "" ? key : `${prefix}.${key}`;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(path, message) {
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(3, message, path);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine22schema__version__error(path) {
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(2, "schema_version must be \"1.0\"", path);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine22check__schema__version(obj, path) {
    const field_path = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "schema_version");
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "schema_version");
    if (_bind === undefined) {
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(field_path, "Missing required field 'schema_version'"));
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 4) {
        const _String = _x;
        const _version = _String._0;
        return _version === "1.0" ? new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined) : new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine22schema__version__error(field_path));
      } else {
        return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(field_path, "schema_version must be a string"));
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine11parse__mode(obj) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "mode");
    if (_bind === undefined) {
      return _M0FP417zelio6523__sketch10moonshield3src6engine11parse__modeN6constrS3763;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 4) {
        const _String = _x;
        const _value = _String._0;
        return _value === "active" ? _M0FP417zelio6523__sketch10moonshield3src6engine11parse__modeN6constrS3764 : _value === "observe" ? _M0FP417zelio6523__sketch10moonshield3src6engine11parse__modeN6constrS3765 : new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("mode", "mode must be 'observe' or 'active'"));
      } else {
        return new _M0DTPB6ResultGbRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("mode", "mode must be 'observe' or 'active'"));
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__int32(value, path) {
    if (value.$tag === 3) {
      const _Number = value;
      const _number = _Number._0;
      if (_number === _M0MPC16double6Double5floor(_number) && (_number >= -2147483648 && _number <= 2147483647)) {
        return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_M0MPC16double6Double7to__int(_number));
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "Expected an Int32 integer at ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, path);
        return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(path, _string_builder.val));
      }
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Expected an integer at ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, path);
      return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(path, _string_builder.val));
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine22parse__fold__threshold(obj) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "fold_threshold");
    if (_bind === undefined) {
      return _M0FP417zelio6523__sketch10moonshield3src6engine22parse__fold__thresholdN6constrS3778;
    } else {
      const _Some = _bind;
      const _value = _Some;
      const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__int32(_value, "fold_threshold");
      let threshold;
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        threshold = _Ok._0;
      } else {
        const _Err = _bind$2;
        const _error = _Err._0;
        return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      return threshold < 1 || threshold > 100 ? new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("fold_threshold", "fold_threshold must be in [1, 100]")) : new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(threshold);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(obj, key, default_value) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(default_value);
    } else {
      const _Some = _bind;
      const _value = _Some;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "limits.";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
      const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__int32(_value, _string_builder.val);
      let parsed;
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        parsed = _Ok._0;
      } else {
        const _Err = _bind$2;
        const _error = _Err._0;
        return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      if (parsed < 0) {
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "limits.";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, key);
        return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_string_builder$2.val, "Limits must be non-negative"));
      } else {
        return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(parsed);
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path) {
    if (value.$tag === 6) {
      const _Object = value;
      const _map = _Object._0;
      return new _M0DTPB6ResultGRPB3MapGsRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_map);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Expected a JSON object at ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, path);
      return new _M0DTPB6ResultGRPB3MapGsRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(path, _string_builder.val));
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine13parse__limits(obj) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "limits");
    if (_bind === undefined) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_M0MP417zelio6523__sketch10moonshield3src5types6Limits3newN6recordS2804);
    } else {
      const _Some = _bind;
      const _value = _Some;
      const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(_value, "limits");
      let limits_obj;
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        limits_obj = _Ok._0;
      } else {
        const _Err = _bind$2;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const defaults = _M0MP417zelio6523__sketch10moonshield3src5types6Limits3newN6recordS2804;
      const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_input_bytes", defaults.max_input_bytes);
      let max_input_bytes;
      if (_bind$3.$tag === 1) {
        const _Ok = _bind$3;
        max_input_bytes = _Ok._0;
      } else {
        const _Err = _bind$3;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_nodes", defaults.max_nodes);
      let max_nodes;
      if (_bind$4.$tag === 1) {
        const _Ok = _bind$4;
        max_nodes = _Ok._0;
      } else {
        const _Err = _bind$4;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_depth", defaults.max_depth);
      let max_depth;
      if (_bind$5.$tag === 1) {
        const _Ok = _bind$5;
        max_depth = _Ok._0;
      } else {
        const _Err = _bind$5;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_items", defaults.max_items);
      let max_items;
      if (_bind$6.$tag === 1) {
        const _Ok = _bind$6;
        max_items = _Ok._0;
      } else {
        const _Err = _bind$6;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_rules", defaults.max_rules);
      let max_rules;
      if (_bind$7.$tag === 1) {
        const _Ok = _bind$7;
        max_rules = _Ok._0;
      } else {
        const _Err = _bind$7;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_patterns_per_rule", defaults.max_patterns_per_rule);
      let max_patterns_per_rule;
      if (_bind$8.$tag === 1) {
        const _Ok = _bind$8;
        max_patterns_per_rule = _Ok._0;
      } else {
        const _Err = _bind$8;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$9 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_total_patterns", defaults.max_total_patterns);
      let max_total_patterns;
      if (_bind$9.$tag === 1) {
        const _Ok = _bind$9;
        max_total_patterns = _Ok._0;
      } else {
        const _Err = _bind$9;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$10 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_steps", defaults.max_steps);
      let max_steps;
      if (_bind$10.$tag === 1) {
        const _Ok = _bind$10;
        max_steps = _Ok._0;
      } else {
        const _Err = _bind$10;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$11 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_text_codepoints", defaults.max_text_codepoints);
      let max_text_codepoints;
      if (_bind$11.$tag === 1) {
        const _Ok = _bind$11;
        max_text_codepoints = _Ok._0;
      } else {
        const _Err = _bind$11;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$12 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__limit__value(limits_obj, "max_output_bytes", defaults.max_output_bytes);
      let max_output_bytes;
      if (_bind$12.$tag === 1) {
        const _Ok = _bind$12;
        max_output_bytes = _Ok._0;
      } else {
        const _Err = _bind$12;
        const _error = _Err._0;
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6LimitsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src5types6Limits(max_input_bytes, max_nodes, max_depth, max_items, max_rules, max_patterns_per_rule, max_total_patterns, max_steps, max_text_codepoints, max_output_bytes));
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine25parse__normalize__options(obj) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "normalize_options");
    if (_bind === undefined) {
      return _M0FP417zelio6523__sketch10moonshield3src6engine25parse__normalize__optionsN6constrS3866;
    } else {
      const _Some = _bind;
      const _value = _Some;
      const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(_value, "normalize_options");
      let options;
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        options = _Ok._0;
      } else {
        const _Err = _bind$2;
        const _error = _Err._0;
        return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
      }
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(options, "strip_custom_chars");
      if (_bind$3 === undefined) {
        return _M0FP417zelio6523__sketch10moonshield3src6engine25parse__normalize__optionsN6constrS3867;
      } else {
        const _Some$2 = _bind$3;
        const _x = _Some$2;
        if (_x.$tag === 4) {
          const _String = _x;
          const _text = _String._0;
          return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_text);
        } else {
          return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("normalize_options.strip_custom_chars", "strip_custom_chars must be a string"));
        }
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(value, path) {
    if (value.$tag === 4) {
      const _String = value;
      const _text = _String._0;
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_text);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Expected a string at ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, path);
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(path, _string_builder.val));
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15required__field(obj, key, path) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      const _tmp = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, key);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Missing required field '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_tmp, _string_builder.val));
    } else {
      const _Some = _bind;
      const _value = _Some;
      return new _M0DTPB6ResultGRPC14json4JsonRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_value);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(obj, key, path) {
    const field_path = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, key);
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine15required__field(obj, key, path);
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _value = _Ok._0;
      return _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(_value, field_path);
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15parse__rule__id(obj, path) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(obj, "rule_id", path);
    let rule_id;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      rule_id = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    return rule_id === "" ? new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "rule_id"), "rule_id must not be empty")) : new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(rule_id);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine23optional__string__field(obj, key, path) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      return new _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          return new _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
        }
        case 4: {
          const _String = _x;
          const _text = _String._0;
          return new _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_text);
        }
        default: {
          const _tmp = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, key);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Expected a string or null for '";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "'";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGOsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_tmp, _string_builder.val));
        }
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine21parse__selector__rule(value, path) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let rule_obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      rule_obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15parse__rule__id(rule_obj, path);
    let rule_id;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      rule_id = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(rule_obj, "selector", path);
    let selector_text;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      selector_text = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine23optional__string__field(rule_obj, "target_ancestor_type", path);
    let target_ancestor_type;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      target_ancestor_type = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const selector_path = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "selector");
    const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src8selector15parse__selector(selector_text, selector_path);
    let compiled;
    if (_bind$5.$tag === 1) {
      const _Ok = _bind$5;
      compiled = _Ok._0;
    } else {
      const _Err = _bind$5;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine12SelectorSpec(rule_id, compiled, target_ancestor_type));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine25parse__named__text__value(obj, path, limits, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(obj, "value", path);
    let raw;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      raw = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const normalized = _M0FP417zelio6523__sketch10moonshield3src4norm15normalize__text(raw, limits.max_text_codepoints, strip_custom_chars);
    const _p = normalized.text;
    if (_p === "") {
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "value"), "value must not be empty after normalization"));
    } else {
      return new _M0DTPB6ResultGsRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(normalized.text);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine19parse__author__rule(value, path, limits, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let rule_obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      rule_obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15parse__rule__id(rule_obj, path);
    let rule_id;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      rule_id = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine25parse__named__text__value(rule_obj, path, limits, strip_custom_chars);
    let normalized;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      normalized = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine10AuthorSpec(rule_id, normalized));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(prefix, index) {
    return `${prefix}[${_M0MPC13int3Int18to__string_2einner(index, 10)}]`;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18is__allowed__field(name) {
    return name === "title" || (name === "caption" || (name === "author" || (name === "tags" || name === "node_text")));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18parse__field__list(obj, path, default_fields) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "fields");
    if (_bind === undefined) {
      return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(default_fields);
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "fields"), "fields must be an array of strings"));
        }
        case 5: {
          const _Array = _x;
          const _values = _Array._0;
          const fields = new _M0TPB5ArrayGsE([], 0);
          const _bind$2 = _values.len;
          let _tmp = 0;
          while (true) {
            const i = _tmp;
            if (i < _bind$2) {
              const field_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "fields"), i);
              if (i < 0 || i >= _values.len) {
                $panic();
              }
              const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(_values.buf[i], field_path);
              let name;
              if (_bind$3.$tag === 1) {
                const _Ok = _bind$3;
                name = _Ok._0;
              } else {
                const _Err = _bind$3;
                const _error = _Err._0;
                return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
              }
              if (!_M0FP417zelio6523__sketch10moonshield3src6engine18is__allowed__field(name)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "Unsupported field name '";
                _string_builder.val = `${_string_builder.val}${_p}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
                const _p$2 = "'";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(field_path, _string_builder.val));
              }
              _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(fields, name);
              _tmp = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(fields);
        }
        default: {
          return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "fields"), "fields must be an array of strings"));
        }
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine20parse__keyword__rule(value, path, limits, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let rule_obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      rule_obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15parse__rule__id(rule_obj, path);
    let rule_id;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      rule_id = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine25parse__named__text__value(rule_obj, path, limits, strip_custom_chars);
    let normalized;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      normalized = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__field__list(rule_obj, path, new _M0TPB5ArrayGsE(["title", "caption"], 2));
    let fields;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      fields = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine11KeywordSpec(rule_id, normalized, fields));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18parse__rule__group(value, path, limits, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let group_obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      group_obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const selectors = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine12SelectorSpecE([], 0);
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(group_obj, "selectors");
    if (_bind$2 === undefined) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "selectors"), "Missing required field 'selectors'"));
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _values = _Array._0;
        const _bind$3 = _values.len;
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _bind$3) {
            const rule_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "selectors"), i);
            if (i < 0 || i >= _values.len) {
              $panic();
            }
            const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine21parse__selector__rule(_values.buf[i], rule_path);
            let rule;
            if (_bind$4.$tag === 1) {
              const _Ok = _bind$4;
              rule = _Ok._0;
            } else {
              const _Err = _bind$4;
              const _error = _Err._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
            }
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(selectors, rule);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "selectors"), "selectors must be an array"));
      }
    }
    const authors = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine10AuthorSpecE([], 0);
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(group_obj, "authors");
    if (_bind$3 === undefined) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "authors"), "Missing required field 'authors'"));
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _values = _Array._0;
        const _bind$4 = _values.len;
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _bind$4) {
            const rule_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "authors"), i);
            if (i < 0 || i >= _values.len) {
              $panic();
            }
            const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine19parse__author__rule(_values.buf[i], rule_path, limits, strip_custom_chars);
            let rule;
            if (_bind$5.$tag === 1) {
              const _Ok = _bind$5;
              rule = _Ok._0;
            } else {
              const _Err = _bind$5;
              const _error = _Err._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
            }
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(authors, rule);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "authors"), "authors must be an array"));
      }
    }
    const keywords = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11KeywordSpecE([], 0);
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(group_obj, "keywords");
    if (_bind$4 === undefined) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "keywords"), "Missing required field 'keywords'"));
    } else {
      const _Some = _bind$4;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _values = _Array._0;
        const _bind$5 = _values.len;
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _bind$5) {
            const rule_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "keywords"), i);
            if (i < 0 || i >= _values.len) {
              $panic();
            }
            const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine20parse__keyword__rule(_values.buf[i], rule_path, limits, strip_custom_chars);
            let rule;
            if (_bind$6.$tag === 1) {
              const _Ok = _bind$6;
              rule = _Ok._0;
            } else {
              const _Err = _bind$6;
              const _error = _Err._0;
              return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
            }
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(keywords, rule);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "keywords"), "keywords must be an array"));
      }
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine9RuleGroup(selectors, authors, keywords));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15required__group(obj, key, limits, strip_custom_chars) {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Missing required field '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine9RuleGroupRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(key, _string_builder.val));
    } else {
      const _Some = _bind;
      const _value = _Some;
      return _M0FP417zelio6523__sketch10moonshield3src6engine18parse__rule__group(_value, key, limits, strip_custom_chars);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine20parse__pattern__list(rule_obj, path, limits, strip_custom_chars) {
    const patterns_path = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "patterns");
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(rule_obj, "patterns");
    let raw_patterns;
    if (_bind === undefined) {
      return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(patterns_path, "Missing required field 'patterns'"));
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        raw_patterns = _Array._0;
      } else {
        return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(patterns_path, "patterns must be an array"));
      }
    }
    if (raw_patterns.len > limits.max_patterns_per_rule) {
      return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(15, "Rule patterns exceed max_patterns_per_rule", patterns_path));
    }
    const patterns = new _M0TPB5ArrayGsE([], 0);
    const _bind$2 = raw_patterns.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const pattern_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(patterns_path, i);
        if (i < 0 || i >= raw_patterns.len) {
          $panic();
        }
        const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(raw_patterns.buf[i], pattern_path);
        let raw;
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          raw = _Ok._0;
        } else {
          const _Err = _bind$3;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        const normalized = _M0FP417zelio6523__sketch10moonshield3src4norm15normalize__text(raw, limits.max_text_codepoints, strip_custom_chars);
        const _p = normalized.text;
        if (_p === "") {
          return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(pattern_path, "pattern must not be empty after normalization"));
        }
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(patterns, normalized.text);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGRPB5ArrayGsERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(patterns);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(obj, key, path) {
    const field_path = _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, key);
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine15required__field(obj, key, path);
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _value = _Ok._0;
      return _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__int32(_value, field_path);
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGiRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine20parse__scoring__rule(value, path, limits, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let rule_obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      rule_obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15parse__rule__id(rule_obj, path);
    let rule_id;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      rule_id = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(rule_obj, "weight", path);
    let weight;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      weight = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    if (weight < 1 || weight > 100) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "weight"), "weight must be in [1, 100]"));
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(rule_obj, "cap", path);
    let cap;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      cap = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    if (cap < 0 || cap > 100) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "cap"), "cap must be in [0, 100]"));
    }
    const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(rule_obj, "kind", path);
    let kind;
    if (_bind$5.$tag === 1) {
      const _Ok = _bind$5;
      kind = _Ok._0;
    } else {
      const _Err = _bind$5;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    switch (kind) {
      case "keyword_group": {
        const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine20parse__pattern__list(rule_obj, path, limits, strip_custom_chars);
        let patterns;
        if (_bind$6.$tag === 1) {
          const _Ok = _bind$6;
          patterns = _Ok._0;
        } else {
          const _Err = _bind$6;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__field__list(rule_obj, path, new _M0TPB5ArrayGsE(["title", "caption"], 2));
        let fields;
        if (_bind$7.$tag === 1) {
          const _Ok = _bind$7;
          fields = _Ok._0;
        } else {
          const _Err = _bind$7;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine11ScoringSpec(rule_id, weight, cap, fields, new _M0DTP417zelio6523__sketch10moonshield3src6engine11ScoringKind12KeywordGroup(patterns)));
      }
      case "ngram_repeat": {
        const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(rule_obj, "n", path);
        let n;
        if (_bind$8.$tag === 1) {
          const _Ok = _bind$8;
          n = _Ok._0;
        } else {
          const _Err = _bind$8;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (n < 2 || n > 8) {
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "n"), "n must be in [2, 8]"));
        }
        const _bind$9 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(rule_obj, "min_codepoints", path);
        let min_codepoints;
        if (_bind$9.$tag === 1) {
          const _Ok = _bind$9;
          min_codepoints = _Ok._0;
        } else {
          const _Err = _bind$9;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (min_codepoints < 2 || min_codepoints > 4096) {
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "min_codepoints"), "min_codepoints must be in [2, 4096]"));
        }
        const _bind$10 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(rule_obj, "ratio_permille_threshold", path);
        let threshold;
        if (_bind$10.$tag === 1) {
          const _Ok = _bind$10;
          threshold = _Ok._0;
        } else {
          const _Err = _bind$10;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (threshold < 1 || threshold > 1000) {
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "ratio_permille_threshold"), "ratio_permille_threshold must be in [1, 1000]"));
        }
        const _bind$11 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__field__list(rule_obj, path, new _M0TPB5ArrayGsE(["title"], 1));
        let fields$2;
        if (_bind$11.$tag === 1) {
          const _Ok = _bind$11;
          fields$2 = _Ok._0;
        } else {
          const _Err = _bind$11;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine11ScoringSpec(rule_id, weight, cap, fields$2, new _M0DTP417zelio6523__sketch10moonshield3src6engine11ScoringKind11NgramRepeat(n, min_codepoints, threshold)));
      }
      default: {
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "kind"), "kind must be 'keyword_group' or 'ngram_repeat'"));
      }
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine21parse__scoring__rules(obj, limits, strip_custom_chars) {
    const rules = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecE([], 0);
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "scoring_rules");
    if (_bind === undefined) {
      return new _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("scoring_rules", "Missing required field 'scoring_rules'"));
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _values = _Array._0;
        const _bind$2 = _values.len;
        let _tmp = 0;
        while (true) {
          const i = _tmp;
          if (i < _bind$2) {
            const rule_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path("scoring_rules", i);
            if (i < 0 || i >= _values.len) {
              $panic();
            }
            const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine20parse__scoring__rule(_values.buf[i], rule_path, limits, strip_custom_chars);
            let rule;
            if (_bind$3.$tag === 1) {
              const _Ok = _bind$3;
              rule = _Ok._0;
            } else {
              const _Err = _bind$3;
              const _error = _Err._0;
              return new _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
            }
            _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(rules, rule);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        return new _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("scoring_rules", "scoring_rules must be an array"));
      }
    }
    return new _M0DTPB6ResultGRPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine11ScoringSpecERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(rules);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, rule_id, path) {
    if (_M0MPB3Map8containsGsbE(seen, rule_id)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Duplicate rule_id '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, rule_id);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(4, _string_builder.val, path));
    } else {
      _M0MPB3Map3setGsbE(seen, rule_id, true);
      return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine24check__unique__rule__ids(ruleset) {
    const _bind = [];
    const seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    const _bind$2 = ruleset.whitelist.selectors.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const _bind$3 = ruleset.whitelist.selectors;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$3.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("whitelist.selectors", i)}.rule_id`);
        if (_bind$4.$tag === 1) {
        } else {
          const _Err = _bind$4;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$3 = ruleset.whitelist.authors.len;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const _bind$4 = ruleset.whitelist.authors;
        if (i < 0 || i >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$4.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("whitelist.authors", i)}.rule_id`);
        if (_bind$5.$tag === 1) {
        } else {
          const _Err = _bind$5;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = ruleset.whitelist.keywords.len;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < _bind$4) {
        const _bind$5 = ruleset.whitelist.keywords;
        if (i < 0 || i >= _bind$5.len) {
          $panic();
        }
        const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$5.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("whitelist.keywords", i)}.rule_id`);
        if (_bind$6.$tag === 1) {
        } else {
          const _Err = _bind$6;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$5 = ruleset.hard_block.selectors.len;
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < _bind$5) {
        const _bind$6 = ruleset.hard_block.selectors;
        if (i < 0 || i >= _bind$6.len) {
          $panic();
        }
        const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$6.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("hard_block.selectors", i)}.rule_id`);
        if (_bind$7.$tag === 1) {
        } else {
          const _Err = _bind$7;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = ruleset.hard_block.authors.len;
    let _tmp$5 = 0;
    while (true) {
      const i = _tmp$5;
      if (i < _bind$6) {
        const _bind$7 = ruleset.hard_block.authors;
        if (i < 0 || i >= _bind$7.len) {
          $panic();
        }
        const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$7.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("hard_block.authors", i)}.rule_id`);
        if (_bind$8.$tag === 1) {
        } else {
          const _Err = _bind$8;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp$5 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = ruleset.hard_block.keywords.len;
    let _tmp$6 = 0;
    while (true) {
      const i = _tmp$6;
      if (i < _bind$7) {
        const _bind$8 = ruleset.hard_block.keywords;
        if (i < 0 || i >= _bind$8.len) {
          $panic();
        }
        const _bind$9 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$8.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("hard_block.keywords", i)}.rule_id`);
        if (_bind$9.$tag === 1) {
        } else {
          const _Err = _bind$9;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp$6 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$8 = ruleset.scoring_rules.len;
    let _tmp$7 = 0;
    while (true) {
      const i = _tmp$7;
      if (i < _bind$8) {
        const _bind$9 = ruleset.scoring_rules;
        if (i < 0 || i >= _bind$9.len) {
          $panic();
        }
        const _bind$10 = _M0FP417zelio6523__sketch10moonshield3src6engine18register__rule__id(seen, _bind$9.buf[i].rule_id, `${_M0FP417zelio6523__sketch10moonshield3src6engine11index__path("scoring_rules", i)}.rule_id`);
        if (_bind$10.$tag === 1) {
        } else {
          const _Err = _bind$10;
          const _error = _Err._0;
          return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _tmp$7 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGuRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(undefined);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine14parse__ruleset(value) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, "");
    let obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine22check__schema__version(obj, "");
    if (_bind$2.$tag === 1) {
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine11parse__mode(obj);
    let active;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      active = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine22parse__fold__threshold(obj);
    let fold_threshold;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      fold_threshold = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine13parse__limits(obj);
    let limits;
    if (_bind$5.$tag === 1) {
      const _Ok = _bind$5;
      limits = _Ok._0;
    } else {
      const _Err = _bind$5;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine25parse__normalize__options(obj);
    let strip_custom_chars;
    if (_bind$6.$tag === 1) {
      const _Ok = _bind$6;
      strip_custom_chars = _Ok._0;
    } else {
      const _Err = _bind$6;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src6engine15required__group(obj, "whitelist", limits, strip_custom_chars);
    let whitelist;
    if (_bind$7.$tag === 1) {
      const _Ok = _bind$7;
      whitelist = _Ok._0;
    } else {
      const _Err = _bind$7;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src6engine15required__group(obj, "hard_block", limits, strip_custom_chars);
    let hard_block;
    if (_bind$8.$tag === 1) {
      const _Ok = _bind$8;
      hard_block = _Ok._0;
    } else {
      const _Err = _bind$8;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$9 = _M0FP417zelio6523__sketch10moonshield3src6engine21parse__scoring__rules(obj, limits, strip_custom_chars);
    let scoring_rules;
    if (_bind$9.$tag === 1) {
      const _Ok = _bind$9;
      scoring_rules = _Ok._0;
    } else {
      const _Err = _bind$9;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const rule_count = (((((whitelist.selectors.len + whitelist.authors.len | 0) + whitelist.keywords.len | 0) + hard_block.selectors.len | 0) + hard_block.authors.len | 0) + hard_block.keywords.len | 0) + scoring_rules.len | 0;
    let pattern_count = whitelist.keywords.len + hard_block.keywords.len | 0;
    const _bind$10 = scoring_rules.len;
    const _bind$11 = scoring_rules.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$10) {
        const rule = _bind$11[_];
        const _bind$12 = rule.kind;
        if (_bind$12.$tag === 0) {
          const _KeywordGroup = _bind$12;
          const _patterns = _KeywordGroup._0;
          pattern_count = pattern_count + _patterns.len | 0;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const ruleset = new _M0TP417zelio6523__sketch10moonshield3src6engine7Ruleset(active, fold_threshold, limits, strip_custom_chars, whitelist, hard_block, scoring_rules, rule_count, pattern_count);
    const _bind$12 = _M0FP417zelio6523__sketch10moonshield3src6engine24check__unique__rule__ids(ruleset);
    if (_bind$12.$tag === 1) {
    } else {
      const _Err = _bind$12;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    if (rule_count > limits.max_rules) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Rule count (";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, rule_count);
      const _p$2 = ") exceeds max_rules (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, limits.max_rules);
      const _p$3 = ")";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(14, _string_builder.val, ""));
    }
    if (pattern_count > limits.max_total_patterns) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Pattern count (";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, pattern_count);
      const _p$2 = ") exceeds max_total_patterns (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, limits.max_total_patterns);
      const _p$3 = ")";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(15, _string_builder.val, ""));
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(ruleset);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine26limit__input__bytes__error() {
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(0, "Combined JSON input exceeds max_input_bytes", "");
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine19result__size__error() {
    return _M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(17, "Serialized result exceeds max_output_bytes", "");
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(raw) {
    let bytes = 0;
    const _bind = raw.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = raw.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = raw.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        const cp = _decoded_char;
        if (cp < 128) {
          bytes = bytes + 1 | 0;
        } else {
          if (cp < 2048) {
            bytes = bytes + 2 | 0;
          } else {
            if (cp < 65536) {
              bytes = bytes + 3 | 0;
            } else {
              bytes = bytes + 4 | 0;
            }
          }
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return bytes;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__array(value, path) {
    if (value.$tag === 5) {
      const _Array = value;
      const _items = _Array._0;
      return new _M0DTPB6ResultGRPB5ArrayGRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_items);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Expected a JSON array at ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, path);
      return new _M0DTPB6ResultGRPB5ArrayGRPC14json4JsonERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(path, _string_builder.val));
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18parse__attr__pairs(value, path) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__array(value, path);
    let attrs_array;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      attrs_array = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const attrs = new _M0TPB5ArrayGUssEE([], 0);
    const _bind$2 = attrs_array.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const pair_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(path, i);
        if (i < 0 || i >= attrs_array.len) {
          $panic();
        }
        const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__array(attrs_array.buf[i], pair_path);
        let pair;
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          pair = _Ok._0;
        } else {
          const _Err = _bind$3;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (pair.len !== 2) {
          return new _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(pair_path, "Each attribute must be [name, value]"));
        }
        if (0 >= pair.len) {
          $panic();
        }
        const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(pair.buf[0], _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(pair_path, 0));
        let name;
        if (_bind$4.$tag === 1) {
          const _Ok = _bind$4;
          name = _Ok._0;
        } else {
          const _Err = _bind$4;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        if (1 >= pair.len) {
          $panic();
        }
        const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(pair.buf[1], _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(pair_path, 1));
        let attr_value;
        if (_bind$5.$tag === 1) {
          const _Ok = _bind$5;
          attr_value = _Ok._0;
        } else {
          const _Err = _bind$5;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(attrs, { _0: name, _1: attr_value });
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGRPB5ArrayGUssEERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(attrs);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15parse__ui__node(value, path) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(obj, "id", path);
    let id;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      id = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(obj, "parent_id", path);
    let parent_id;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      parent_id = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(obj, "node_type", path);
    let node_type;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      node_type = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine15required__field(obj, "attrs", path);
    let attrs_value;
    if (_bind$5.$tag === 1) {
      const _Ok = _bind$5;
      attrs_value = _Ok._0;
    } else {
      const _Err = _bind$5;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__attr__pairs(attrs_value, _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "attrs"));
    let attrs;
    if (_bind$6.$tag === 1) {
      const _Ok = _bind$6;
      attrs = _Ok._0;
    } else {
      const _Err = _bind$6;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(obj, "text", path);
    let text;
    if (_bind$7.$tag === 1) {
      const _Ok = _bind$7;
      text = _Ok._0;
    } else {
      const _Err = _bind$7;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src5types6UiNodeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src5types6UiNode(id, parent_id, node_type, attrs, text));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine15parse__ui__tree(obj, limits) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine15required__field(obj, "nodes", "");
    let nodes_value;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      nodes_value = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine15as__json__array(nodes_value, "nodes");
    let raw_nodes;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      raw_nodes = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const nodes = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src5types6UiNodeE([], 0);
    const _bind$3 = raw_nodes.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$3) {
        if (i < 0 || i >= raw_nodes.len) {
          $panic();
        }
        const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine15parse__ui__node(raw_nodes.buf[i], _M0FP417zelio6523__sketch10moonshield3src6engine11index__path("nodes", i));
        let node;
        if (_bind$4.$tag === 1) {
          const _Ok = _bind$4;
          node = _Ok._0;
        } else {
          const _Err = _bind$4;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(nodes, node);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const tree = new _M0TP417zelio6523__sketch10moonshield3src5types6UiTree(nodes);
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src8selector26validate__and__index__tree(tree, limits);
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      const _indexed = _Ok._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(_indexed);
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src8selector11IndexedTreeRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18parse__item__field(obj, key, path, max_codepoints, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine23optional__string__field(obj, key, path);
    let raw;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _v = _Ok._0;
      if (_v === undefined) {
        raw = "";
      } else {
        const _Some = _v;
        raw = _Some;
      }
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const norm = _M0FP417zelio6523__sketch10moonshield3src4norm15normalize__text(raw, max_codepoints, strip_custom_chars);
    const was_truncated = norm.truncated;
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0TP417zelio6523__sketch10moonshield3src6engine9FieldText(raw, norm), _1: was_truncated });
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine17parse__tag__field(value, path, max_codepoints, strip_custom_chars) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__string(value, path);
    let raw;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      raw = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const norm = _M0FP417zelio6523__sketch10moonshield3src4norm15normalize__text(raw, max_codepoints, strip_custom_chars);
    const was_truncated = norm.truncated;
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine9FieldTextbERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: new _M0TP417zelio6523__sketch10moonshield3src6engine9FieldText(raw, norm), _1: was_truncated });
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18parse__input__item(value, path, limits, strip_custom_chars, indexed) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, path);
    let obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine23required__string__field(obj, "item_id", path);
    let item_id;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      item_id = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine20required__int__field(obj, "node_id", path);
    let node_id;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      node_id = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    if (!_M0MP417zelio6523__sketch10moonshield3src8selector11IndexedTree14contains__node(indexed, node_id)) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "item.node_id ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, node_id);
      const _p$2 = " does not exist in nodes";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(9, _string_builder.val, _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "node_id")));
    }
    let truncated_fields = 0;
    let item_truncated = false;
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__item__field(obj, "title", path, limits.max_text_codepoints, strip_custom_chars);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      _bind$5 = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _title = _bind$5._0;
    const _title_truncated = _bind$5._1;
    if (_title_truncated) {
      truncated_fields = truncated_fields + 1 | 0;
      item_truncated = true;
    }
    const _bind$6 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__item__field(obj, "caption", path, limits.max_text_codepoints, strip_custom_chars);
    let _bind$7;
    if (_bind$6.$tag === 1) {
      const _Ok = _bind$6;
      _bind$7 = _Ok._0;
    } else {
      const _Err = _bind$6;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _caption = _bind$7._0;
    const _caption_truncated = _bind$7._1;
    if (_caption_truncated) {
      truncated_fields = truncated_fields + 1 | 0;
      item_truncated = true;
    }
    const _bind$8 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__item__field(obj, "author", path, limits.max_text_codepoints, strip_custom_chars);
    let _bind$9;
    if (_bind$8.$tag === 1) {
      const _Ok = _bind$8;
      _bind$9 = _Ok._0;
    } else {
      const _Err = _bind$8;
      const _error = _Err._0;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _author = _bind$9._0;
    const _author_truncated = _bind$9._1;
    if (_author_truncated) {
      truncated_fields = truncated_fields + 1 | 0;
      item_truncated = true;
    }
    const _bind$10 = _M0MPB3Map3getGsRPC14json4JsonE(obj, "tags");
    let raw_tags;
    if (_bind$10 === undefined) {
      raw_tags = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    } else {
      const _Some = _bind$10;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          raw_tags = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
          break;
        }
        case 5: {
          const _Array = _x;
          raw_tags = _Array._0;
          break;
        }
        default: {
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "tags"), "tags must be an array"));
        }
      }
    }
    const tags = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine9FieldTextE([], 0);
    const _bind$11 = raw_tags.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$11) {
        if (i < 0 || i >= raw_tags.len) {
          $panic();
        }
        const _bind$12 = _M0FP417zelio6523__sketch10moonshield3src6engine17parse__tag__field(raw_tags.buf[i], _M0FP417zelio6523__sketch10moonshield3src6engine11index__path(_M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "tags"), i), limits.max_text_codepoints, strip_custom_chars);
        let _bind$13;
        if (_bind$12.$tag === 1) {
          const _Ok = _bind$12;
          _bind$13 = _Ok._0;
        } else {
          const _Err = _bind$12;
          const _error = _Err._0;
          return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        const _tag = _bind$13._0;
        const _tag_truncated = _bind$13._1;
        if (_tag_truncated) {
          truncated_fields = truncated_fields + 1 | 0;
          item_truncated = true;
        }
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(tags, _tag);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$12 = _M0MP417zelio6523__sketch10moonshield3src8selector11IndexedTree9get__node(indexed, node_id);
    let node;
    if (_bind$12 === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "item.node_id ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, node_id);
      const _p$2 = " does not exist in nodes";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(9, _string_builder.val, _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(path, "node_id")));
    } else {
      const _Some = _bind$12;
      node = _Some;
    }
    const node_norm = _M0FP417zelio6523__sketch10moonshield3src4norm15normalize__text(node.text, limits.max_text_codepoints, strip_custom_chars);
    const node_text_truncated = node_norm.truncated;
    if (node_text_truncated) {
      truncated_fields = truncated_fields + 1 | 0;
      item_truncated = true;
    }
    const node_text = new _M0TP417zelio6523__sketch10moonshield3src6engine9FieldText(node.text, node_norm);
    const item = new _M0TP417zelio6523__sketch10moonshield3src6engine8ItemData(item_id, node_id, _title, _caption, _author, tags, node_text, item_truncated);
    return new _M0DTPB6ResultGURP417zelio6523__sketch10moonshield3src6engine8ItemDataiERP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok({ _0: item, _1: truncated_fields });
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine12parse__input(value, ruleset) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine16as__json__object(value, "");
    let obj;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      obj = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src6engine22check__schema__version(obj, "");
    if (_bind$2.$tag === 1) {
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine15parse__ui__tree(obj, ruleset.limits);
    let indexed;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      indexed = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(obj, "items");
    let raw_items;
    if (_bind$4 === undefined) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("items", "Missing required field 'items'"));
    } else {
      const _Some = _bind$4;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        raw_items = _Array._0;
      } else {
        return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine20schema__field__error("items", "items must be an array"));
      }
    }
    if (raw_items.len > ruleset.limits.max_items) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Item count (";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, raw_items.len);
      const _p$2 = ") exceeds max_items (";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, ruleset.limits.max_items);
      const _p$3 = ")";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(13, _string_builder.val, "items"));
    }
    const _bind$5 = [];
    const seen_item_ids = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$5, 0, 0), undefined);
    const items = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE([], 0);
    let truncated_fields = 0;
    const _bind$6 = raw_items.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$6) {
        const item_path = _M0FP417zelio6523__sketch10moonshield3src6engine11index__path("items", i);
        if (i < 0 || i >= raw_items.len) {
          $panic();
        }
        const _bind$7 = _M0FP417zelio6523__sketch10moonshield3src6engine18parse__input__item(raw_items.buf[i], item_path, ruleset.limits, ruleset.strip_custom_chars, indexed);
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _Ok = _bind$7;
          _bind$8 = _Ok._0;
        } else {
          const _Err = _bind$7;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        const _item = _bind$8._0;
        const _item_truncated_fields = _bind$8._1;
        if (_M0MPB3Map8containsGsbE(seen_item_ids, _item.item_id)) {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Duplicate item_id '";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _item.item_id);
          const _p$2 = "'";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0MP417zelio6523__sketch10moonshield3src5types11ShieldError3new(6, _string_builder.val, _M0FP417zelio6523__sketch10moonshield3src6engine10join__path(item_path, "item_id")));
        }
        _M0MPB3Map3setGsbE(seen_item_ids, _item.item_id, true);
        truncated_fields = truncated_fields + _item_truncated_fields | 0;
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(items, _item);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine11ParsedInputRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine11ParsedInput(indexed, items, truncated_fields));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine24parse__ruleset__document(raw) {
    if (raw.length > 16777216 || _M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(raw) > 16777216) {
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine26limit__input__bytes__error());
    }
    const _bind = _M0FP417zelio6523__sketch10moonshield3src4norm20parse__json__checked(raw, 2147483647, 64);
    let json;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      json = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine7RulesetRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
    }
    return _M0FP417zelio6523__sketch10moonshield3src6engine14parse__ruleset(json);
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine18evaluate__pipeline(ruleset, input) {
    const state = new _M0TP417zelio6523__sketch10moonshield3src6engine9EvalState(ruleset.limits, 0, 0);
    const tree_matches = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine9TreeMatchE([], 0);
    const whitelist_matches = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine9TreeMatchE([], 0);
    const hard_block_matches = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine9TreeMatchE([], 0);
    const _bind = ruleset.whitelist.selectors.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const _bind$2 = ruleset.whitelist.selectors;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        const spec = _bind$2.buf[i];
        const spent = state.selector_steps + state.scoring_steps | 0;
        if (spent > ruleset.limits.max_steps) {
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine19step__budget__error());
        }
        const remaining = ruleset.limits.max_steps - spent | 0;
        const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src8selector15match__selector(input.tree, spec.compiled, spec.target_ancestor_type, remaining);
        let result;
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          result = _Ok._0;
        } else {
          const _Err = _bind$3;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        state.selector_steps = state.selector_steps + result.steps_used | 0;
        const tree_match = new _M0TP417zelio6523__sketch10moonshield3src6engine9TreeMatch(spec.rule_id, "whitelist", result.matched_node_ids, result.target_node_ids);
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(tree_matches, tree_match);
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(whitelist_matches, tree_match);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$2 = ruleset.hard_block.selectors.len;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$2) {
        const _bind$3 = ruleset.hard_block.selectors;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        const spec = _bind$3.buf[i];
        const spent = state.selector_steps + state.scoring_steps | 0;
        if (spent > ruleset.limits.max_steps) {
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_M0FP417zelio6523__sketch10moonshield3src6engine19step__budget__error());
        }
        const remaining = ruleset.limits.max_steps - spent | 0;
        const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src8selector15match__selector(input.tree, spec.compiled, spec.target_ancestor_type, remaining);
        let result;
        if (_bind$4.$tag === 1) {
          const _Ok = _bind$4;
          result = _Ok._0;
        } else {
          const _Err = _bind$4;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        state.selector_steps = state.selector_steps + result.steps_used | 0;
        const tree_match = new _M0TP417zelio6523__sketch10moonshield3src6engine9TreeMatch(spec.rule_id, "hard_block", result.matched_node_ids, result.target_node_ids);
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(tree_matches, tree_match);
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(hard_block_matches, tree_match);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const decisions = new _M0TPB5ArrayGRP417zelio6523__sketch10moonshield3src6engine12ItemDecisionE([], 0);
    const _bind$3 = input.items.len;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < _bind$3) {
        const _bind$4 = input.items;
        if (i < 0 || i >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _M0FP417zelio6523__sketch10moonshield3src6engine14evaluate__item(ruleset, _bind$4.buf[i], input.tree, whitelist_matches, hard_block_matches, state);
        let decision;
        if (_bind$5.$tag === 1) {
          const _Ok = _bind$5;
          decision = _Ok._0;
        } else {
          const _Err = _bind$5;
          const _error = _Err._0;
          return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE3Err(_error);
        }
        _M0MPC15array5Array4pushGRP417zelio6523__sketch10moonshield3src6engine8ItemDataE(decisions, decision);
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p = input.tree;
    return new _M0DTPB6ResultGRP417zelio6523__sketch10moonshield3src6engine10EvalResultRP417zelio6523__sketch10moonshield3src5types11ShieldErrorE2Ok(new _M0TP417zelio6523__sketch10moonshield3src6engine10EvalResult(new _M0TP417zelio6523__sketch10moonshield3src6engine9EvalStats(_p.nodes.len, state.selector_steps, state.scoring_steps, input.truncated_fields), tree_matches, decisions));
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine17validate__ruleset(ruleset_json) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine24parse__ruleset__document(ruleset_json);
    let ruleset;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      ruleset = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_error);
    }
    const ruleset_bytes = _M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(ruleset_json);
    if (ruleset_bytes > ruleset.limits.max_input_bytes) {
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_M0FP417zelio6523__sketch10moonshield3src6engine26limit__input__bytes__error());
    }
    const summary = _M0FP417zelio6523__sketch10moonshield3src6engine25render__validate__summary(ruleset);
    if (_M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(summary) > ruleset.limits.max_output_bytes) {
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_M0FP417zelio6523__sketch10moonshield3src6engine19result__size__error());
    }
    return summary;
  }
  function _M0FP417zelio6523__sketch10moonshield3src6engine8evaluate(ruleset_json, input_json) {
    const _bind = _M0FP417zelio6523__sketch10moonshield3src6engine24parse__ruleset__document(ruleset_json);
    let ruleset;
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      ruleset = _Ok._0;
    } else {
      const _Err = _bind;
      const _error = _Err._0;
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_error);
    }
    const ruleset_bytes = _M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(ruleset_json);
    const input_bytes = _M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(input_json);
    if (input_bytes > ruleset.limits.max_input_bytes || ruleset_bytes > (ruleset.limits.max_input_bytes - input_bytes | 0)) {
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_M0FP417zelio6523__sketch10moonshield3src6engine26limit__input__bytes__error());
    }
    const _bind$2 = _M0FP417zelio6523__sketch10moonshield3src4norm20parse__json__checked(input_json, ruleset.limits.max_input_bytes, 64);
    let input_json_value;
    if (_bind$2.$tag === 1) {
      const _Ok = _bind$2;
      input_json_value = _Ok._0;
    } else {
      const _Err = _bind$2;
      const _error = _Err._0;
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_error);
    }
    const _bind$3 = _M0FP417zelio6523__sketch10moonshield3src6engine12parse__input(input_json_value, ruleset);
    let input;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      input = _Ok._0;
    } else {
      const _Err = _bind$3;
      const _error = _Err._0;
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_error);
    }
    const _bind$4 = _M0FP417zelio6523__sketch10moonshield3src6engine18evaluate__pipeline(ruleset, input);
    let result;
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      result = _Ok._0;
    } else {
      const _Err = _bind$4;
      const _error = _Err._0;
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_error);
    }
    const output = _M0FP417zelio6523__sketch10moonshield3src6engine24render__evaluate__result(result);
    if (_M0FP417zelio6523__sketch10moonshield3src6engine15utf8__byte__len(output) > ruleset.limits.max_output_bytes) {
      return _M0FP417zelio6523__sketch10moonshield3src5types25error__response__to__json(_M0FP417zelio6523__sketch10moonshield3src6engine19result__size__error());
    }
    return output;
  }
  function _M0FP217zelio6523__sketch10moonshield17validate__ruleset(ruleset_json) {
    return _M0FP417zelio6523__sketch10moonshield3src6engine17validate__ruleset(ruleset_json);
  }
  function _M0FP217zelio6523__sketch10moonshield8evaluate(ruleset_json, input_json) {
    return _M0FP417zelio6523__sketch10moonshield3src6engine8evaluate(ruleset_json, input_json);
  }
  function _M0FP417zelio6523__sketch10moonshield3src10js__bridge17validate__ruleset(ruleset_json) {
    return _M0FP217zelio6523__sketch10moonshield17validate__ruleset(ruleset_json);
  }
  function _M0FP417zelio6523__sketch10moonshield3src10js__bridge8evaluate(ruleset_json, input_json) {
    return _M0FP217zelio6523__sketch10moonshield8evaluate(ruleset_json, input_json);
  }
  globalThis.validate_ruleset = _M0FP417zelio6523__sketch10moonshield3src10js__bridge17validate__ruleset;
  globalThis.evaluate = _M0FP417zelio6523__sketch10moonshield3src10js__bridge8evaluate;
})();

;(function (global) {
  "use strict";
  if (!global) return;
  var api = {
    evaluate: global.evaluate,
    validate_ruleset: global.validate_ruleset,
  };
  global.MoonShield = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
