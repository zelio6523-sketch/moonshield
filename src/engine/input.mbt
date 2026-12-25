///|
fn parse_attr_pairs(
  value : @json.Json,
  path : String,
) -> Result[Array[@types.AttrPair], @types.ShieldError] {
  let attrs_array = match as_json_array(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let attrs : Array[@types.AttrPair] = []
  for i in 0..<attrs_array.length() {
    let pair_path = index_path(path, i)
    let pair = match as_json_array(attrs_array[i], pair_path) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    if pair.length() != 2 {
      return Err(
        schema_field_error(pair_path, "Each attribute must be [name, value]"),
      )
    }
    let name = match as_json_string(pair[0], index_path(pair_path, 0)) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    let attr_value = match as_json_string(pair[1], index_path(pair_path, 1)) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    attrs.push((name, attr_value))
  }
  Ok(attrs)
}

///|
fn parse_ui_node(
  value : @json.Json,
  path : String,
) -> Result[@types.UiNode, @types.ShieldError] {
  let obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let id = match required_int_field(obj, "id", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let parent_id = match required_int_field(obj, "parent_id", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let node_type = match required_string_field(obj, "node_type", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let attrs_value = match required_field(obj, "attrs", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let attrs = match parse_attr_pairs(attrs_value, join_path(path, "attrs")) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let text = match required_string_field(obj, "text", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  Ok({ id, parent_id, node_type, attrs, text, })
}

///|
fn parse_ui_tree(
  obj : Map[String, @json.Json],
  limits : @types.Limits,
) -> Result[@selector.IndexedTree, @types.ShieldError] {
  let nodes_value = match required_field(obj, "nodes", "") {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let raw_nodes = match as_json_array(nodes_value, "nodes") {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let nodes : Array[@types.UiNode] = []
  for i in 0..<raw_nodes.length() {
    let node = match parse_ui_node(raw_nodes[i], index_path("nodes", i)) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    nodes.push(node)
  }
  let tree : @types.UiTree = { nodes, }
  match @selector.validate_and_index_tree(tree, limits) {
    Ok(indexed) => Ok(indexed)
    Err(error) => Err(error)
  }
}

///|
fn parse_item_field(
  obj : Map[String, @json.Json],
  key : String,
  path : String,
  max_codepoints : Int32,
  strip_custom_chars : String,
) -> Result[(FieldText, Bool), @types.ShieldError] {
  let raw = match optional_string_field(obj, key, path) {
    Ok(v) =>
      match v {
        Some(text) => text
        None => ""
      }
    Err(error) => return Err(error)
  }
  let norm = @norm.normalize_text(raw, max_codepoints, strip_custom_chars)
  let was_truncated = norm.truncated
  Ok(({ raw, norm, }, was_truncated))
}

///|
fn parse_tag_field(
  value : @json.Json,
  path : String,
  max_codepoints : Int32,
  strip_custom_chars : String,
) -> Result[(FieldText, Bool), @types.ShieldError] {
  let raw = match as_json_string(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let norm = @norm.normalize_text(raw, max_codepoints, strip_custom_chars)
  let was_truncated = norm.truncated
  Ok(({ raw, norm, }, was_truncated))
}

///|
fn parse_input_item(
  value : @json.Json,
  path : String,
  limits : @types.Limits,
  strip_custom_chars : String,
  indexed : @selector.IndexedTree,
) -> Result[(ItemData, Int32), @types.ShieldError] {
  let obj = match as_json_object(value, path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let item_id = match required_string_field(obj, "item_id", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let node_id = match required_int_field(obj, "node_id", path) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if !indexed.contains_node(node_id) {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::InvalidNodeRef,
        "item.node_id \{node_id} does not exist in nodes",
        join_path(path, "node_id"),
      ),
    )
  }
  let mut truncated_fields = 0
  let mut item_truncated = false
  let (title, title_truncated) = match
    parse_item_field(
      obj,
      "title",
      path,
      limits.max_text_codepoints,
      strip_custom_chars,
    ) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if title_truncated {
    truncated_fields = truncated_fields + 1
    item_truncated = true
  }
  let (caption, caption_truncated) = match
    parse_item_field(
      obj,
      "caption",
      path,
      limits.max_text_codepoints,
      strip_custom_chars,
    ) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if caption_truncated {
    truncated_fields = truncated_fields + 1
    item_truncated = true
  }
  let (author, author_truncated) = match
    parse_item_field(
      obj,
      "author",
      path,
      limits.max_text_codepoints,
      strip_custom_chars,
    ) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  if author_truncated {
    truncated_fields = truncated_fields + 1
    item_truncated = true
  }
  let raw_tags = match obj.get("tags") {
    None => []
    Some(@json.Json::Null) => []
    Some(@json.Json::Array(values)) => values
    Some(_) =>
      return Err(
        schema_field_error(join_path(path, "tags"), "tags must be an array"),
      )
  }
  let tags : Array[FieldText] = []
  for i in 0..<raw_tags.length() {
    let (tag, tag_truncated) = match
      parse_tag_field(
        raw_tags[i],
        index_path(join_path(path, "tags"), i),
        limits.max_text_codepoints,
        strip_custom_chars,
      ) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    if tag_truncated {
      truncated_fields = truncated_fields + 1
      item_truncated = true
    }
    tags.push(tag)
  }
  let node = match indexed.get_node(node_id) {
    Some(node) => node
    None =>
      return Err(
        @types.ShieldError::new(
          @types.ErrorCode::InvalidNodeRef,
          "item.node_id \{node_id} does not exist in nodes",
          join_path(path, "node_id"),
        ),
      )
  }
  let node_norm = @norm.normalize_text(
    node.text,
    limits.max_text_codepoints,
    strip_custom_chars,
  )
  let node_text_truncated = node_norm.truncated
  if node_text_truncated {
    truncated_fields = truncated_fields + 1
    item_truncated = true
  }
  let node_text : FieldText = { raw: node.text, norm: node_norm, }
  let item : ItemData = {
    item_id,
    node_id,
    title,
    caption,
    author,
    tags,
    node_text,
    truncated: item_truncated,
  }
  Ok((item, truncated_fields))
}

///|
fn parse_input(
  value : @json.Json,
  ruleset : Ruleset,
) -> Result[ParsedInput, @types.ShieldError] {
  let obj = match as_json_object(value, "") {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  match check_schema_version(obj, "") {
    Ok(_) => ()
    Err(error) => return Err(error)
  }
  let indexed = match parse_ui_tree(obj, ruleset.limits) {
    Ok(v) => v
    Err(error) => return Err(error)
  }
  let raw_items = match obj.get("items") {
    None =>
      return Err(schema_field_error("items", "Missing required field 'items'"))
    Some(@json.Json::Array(values)) => values
    Some(_) => return Err(schema_field_error("items", "items must be an array"))
  }
  if raw_items.length() > ruleset.limits.max_items {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::LimitItems,
        "Item count (\{raw_items.length()}) exceeds max_items (\{ruleset.limits.max_items})",
        "items",
      ),
    )
  }
  let seen_item_ids : Map[String, Bool] = Map([])
  let items : Array[ItemData] = []
  let mut truncated_fields = 0
  for i in 0..<raw_items.length() {
    let item_path = index_path("items", i)
    let (item, item_truncated_fields) = match
      parse_input_item(
        raw_items[i],
        item_path,
        ruleset.limits,
        ruleset.strip_custom_chars,
        indexed,
      ) {
      Ok(v) => v
      Err(error) => return Err(error)
    }
    if seen_item_ids.contains(item.item_id) {
      return Err(
        @types.ShieldError::new(
          @types.ErrorCode::DuplicateItemId,
          "Duplicate item_id '\{item.item_id}'",
          join_path(item_path, "item_id"),
        ),
      )
    }
    seen_item_ids[item.item_id] = true
    truncated_fields = truncated_fields + item_truncated_fields
    items.push(item)
  }
  Ok({ tree: indexed, items, truncated_fields, })
}
