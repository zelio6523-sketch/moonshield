///|
/// Validated and indexed UI tree for O(1) subtree queries and tail-indexed matching.
#derive(@debug.Debug)
pub struct IndexedTree {
  nodes : Array[@types.UiNode]
  id_to_idx : Map[Int32, Int32]
  parent_idx : Array[Int32]
  children : Array[Array[Int32]]
  depth : Array[Int32]
  tin : Array[Int32]
  tout : Array[Int32]
  all_indices_sorted : Array[Int32]
  nodes_by_type : Map[String, Array[Int32]]
}

///|
/// Returns the total number of validated nodes in the tree.
pub fn IndexedTree::node_count(self : IndexedTree) -> Int32 {
  self.nodes.length()
}

///|
/// Returns true if `node_id` exists in the tree.
pub fn IndexedTree::contains_node(self : IndexedTree, node_id : Int32) -> Bool {
  self.id_to_idx.contains(node_id)
}

///|
/// Looks up a `UiNode` by its external `node.id`.
pub fn IndexedTree::get_node(
  self : IndexedTree,
  node_id : Int32,
) -> @types.UiNode? {
  match self.id_to_idx.get(node_id) {
    Some(idx) => Some(self.nodes[idx])
    None => None
  }
}

///|
/// Returns the 1-based depth of `node_id` (root depth = 1), or `None` if absent.
pub fn IndexedTree::depth_of(self : IndexedTree, node_id : Int32) -> Int32? {
  match self.id_to_idx.get(node_id) {
    Some(idx) => Some(self.depth[idx])
    None => None
  }
}

///|
/// Returns the direct `parent_id` of `node_id` (`-1` for root), or `None` if absent.
pub fn IndexedTree::parent_id_of(self : IndexedTree, node_id : Int32) -> Int32? {
  match self.id_to_idx.get(node_id) {
    Some(idx) => Some(self.nodes[idx].parent_id)
    None => None
  }
}

///|
/// Returns the direct child `node.id` values of `node_id` in snapshot order,
/// or `None` if `node_id` is absent.
pub fn IndexedTree::children_ids_of(
  self : IndexedTree,
  node_id : Int32,
) -> Array[Int32]? {
  match self.id_to_idx.get(node_id) {
    Some(idx) => {
      let kids = self.children[idx]
      let out : Array[Int32] = []
      for child_idx in kids {
        out.push(self.nodes[child_idx].id)
      }
      Some(out)
    }
    None => None
  }
}

///|
/// Returns true if `target_node_id` lies in the subtree rooted at
/// `ancestor_node_id` (reflexive: returns true when both IDs refer to the same
/// existing node).
pub fn is_in_subtree(
  tree : IndexedTree,
  ancestor_node_id : Int32,
  target_node_id : Int32,
) -> Bool {
  let anc_idx = match tree.id_to_idx.get(ancestor_node_id) {
    Some(idx) => idx
    None => return false
  }
  let target_idx = match tree.id_to_idx.get(target_node_id) {
    Some(idx) => idx
    None => return false
  }
  let target_tin = tree.tin[target_idx]
  tree.tin[anc_idx] <= target_tin && target_tin <= tree.tout[anc_idx]
}

///|
/// Method alias for {@link is_in_subtree}.
pub fn IndexedTree::is_in_subtree(
  self : IndexedTree,
  ancestor_node_id : Int32,
  target_node_id : Int32,
) -> Bool {
  is_in_subtree(self, ancestor_node_id, target_node_id)
}

///|
fn check_unique_attrs(
  attrs : Array[@types.AttrPair],
  node_index : Int32,
) -> Result[Unit, @types.ShieldError] {
  let len = attrs.length()
  if len <= 1 {
    return Ok(())
  }
  if len <= 12 {
    for i in 1..<len {
      let key = attrs[i].0
      for j in 0..<i {
        if attrs[j].0 == key {
          return Err(
            @types.ShieldError::new(
              @types.ErrorCode::DuplicateAttr,
              "Duplicate attribute '\{key}' on node at index \{node_index}",
              "nodes[\{node_index}].attrs[\{i}]",
            ),
          )
        }
      }
    }
    return Ok(())
  }
  let seen : Map[String, Bool] = Map([], capacity=len)
  for i in 0..<len {
    let key = attrs[i].0
    if seen.contains(key) {
      return Err(
        @types.ShieldError::new(
          @types.ErrorCode::DuplicateAttr,
          "Duplicate attribute '\{key}' on node at index \{node_index}",
          "nodes[\{node_index}].attrs[\{i}]",
        ),
      )
    }
    seen[key] = true
  }
  Ok(())
}

///|
/// Validates structural invariants of `tree` against `limits` and builds fast
/// lookup and traversal indices.
///
/// Validation order strictly follows the v1 contract:
/// 1. `nodes.length() <= limits.max_nodes` (`E_LIMIT_NODES`)
/// 2. Non-negative `node.id` (`E_INVALID_TREE`) and unique `node.id` (`E_DUPLICATE_NODE_ID`)
/// 3. Unique attribute names per node (`E_DUPLICATE_ATTR`)
/// 4. Empty `nodes` returns an empty `IndexedTree`
/// 5. Non-empty `nodes`: existing parent references, single root (`parent_id == -1`),
///    non-recursive DFS connectivity & acyclicity (`E_INVALID_TREE`), and
///    `depth <= limits.max_depth` with root depth = 1 (`E_LIMIT_DEPTH`).
pub fn validate_and_index_tree(
  tree : @types.UiTree,
  limits : @types.Limits,
) -> Result[IndexedTree, @types.ShieldError] {
  let nodes = tree.nodes
  let n = nodes.length()
  if limits.max_nodes < 0 || n > limits.max_nodes {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::LimitNodes,
        "Node count (\{n}) exceeds max_nodes (\{limits.max_nodes})",
        "nodes",
      ),
    )
  }
  for i in 0..<n {
    let id = nodes[i].id
    if id < 0 {
      return Err(
        @types.ShieldError::new(
          @types.ErrorCode::InvalidTree,
          "Node id (\{id}) must be non-negative",
          "nodes[\{i}].id",
        ),
      )
    }
  }
  let id_to_idx : Map[Int32, Int32] = Map([], capacity=n)
  for i in 0..<n {
    let id = nodes[i].id
    if id_to_idx.contains(id) {
      return Err(
        @types.ShieldError::new(
          @types.ErrorCode::DuplicateNodeId,
          "Duplicate node id \{id}",
          "nodes[\{i}].id",
        ),
      )
    }
    id_to_idx[id] = i
  }
  for i in 0..<n {
    match check_unique_attrs(nodes[i].attrs, i) {
      Ok(_) => ()
      Err(err) => return Err(err)
    }
  }
  if n == 0 {
    return Ok({
      nodes: [],
      id_to_idx,
      parent_idx: [],
      children: [],
      depth: [],
      tin: [],
      tout: [],
      all_indices_sorted: [],
      nodes_by_type: Map([]),
    })
  }
  let parent_idx = Array::make(n, -1)
  let children : Array[Array[Int32]] = []
  for _ in 0..<n {
    children.push([])
  }
  let mut root_count = 0
  let mut root_idx = -1
  for i in 0..<n {
    let pid = nodes[i].parent_id
    if pid == -1 {
      root_count = root_count + 1
      root_idx = i
      parent_idx[i] = -1
    } else {
      match id_to_idx.get(pid) {
        Some(p_idx) => {
          parent_idx[i] = p_idx
          children[p_idx].push(i)
        }
        None =>
          return Err(
            @types.ShieldError::new(
              @types.ErrorCode::InvalidTree,
              "Parent node id \{pid} does not exist",
              "nodes[\{i}].parent_id",
            ),
          )
      }
    }
  }
  if root_count != 1 {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::InvalidTree,
        "UI tree must have exactly 1 root node (parent_id == -1), found \{root_count}",
        "nodes",
      ),
    )
  }
  let visited = Array::make(n, false)
  let depth = Array::make(n, 0)
  let tin = Array::make(n, 0)
  let tout = Array::make(n, 0)
  let stack_node : Array[Int32] = []
  let stack_child_pos : Array[Int32] = []
  visited[root_idx] = true
  depth[root_idx] = 1
  tin[root_idx] = 1
  let mut visited_count = 1
  let mut timer = 1
  let mut max_seen_depth = 1
  stack_node.push(root_idx)
  stack_child_pos.push(0)
  while !stack_node.is_empty() {
    let top = stack_node.length() - 1
    let u = stack_node[top]
    let cpos = stack_child_pos[top]
    let kids = children[u]
    if cpos < kids.length() {
      stack_child_pos[top] = cpos + 1
      let v = kids[cpos]
      if visited[v] {
        return Err(
          @types.ShieldError::new(
            @types.ErrorCode::InvalidTree,
            "Cycle detected in UI tree",
            "nodes",
          ),
        )
      }
      visited[v] = true
      visited_count = visited_count + 1
      timer = timer + 1
      tin[v] = timer
      let d = depth[u] + 1
      depth[v] = d
      if d > max_seen_depth {
        max_seen_depth = d
      }
      stack_node.push(v)
      stack_child_pos.push(0)
    } else {
      tout[u] = timer
      let _ = stack_node.pop()
      let _ = stack_child_pos.pop()
    }
  }
  if visited_count != n {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::InvalidTree,
        "UI tree is disconnected or contains a cycle (visited \{visited_count} of \{n} nodes)",
        "nodes",
      ),
    )
  }
  if limits.max_depth < 1 || max_seen_depth > limits.max_depth {
    return Err(
      @types.ShieldError::new(
        @types.ErrorCode::LimitDepth,
        "Tree depth (\{max_seen_depth}) exceeds max_depth (\{limits.max_depth})",
        "nodes",
      ),
    )
  }
  let all_indices_sorted : Array[Int32] = []
  for i in 0..<n {
    all_indices_sorted.push(i)
  }
  all_indices_sorted.sort_by(fn(a, b) { nodes[a].id.compare(nodes[b].id) })
  let nodes_by_type : Map[String, Array[Int32]] = Map([])
  for idx in all_indices_sorted {
    let ntype = nodes[idx].node_type
    match nodes_by_type.get(ntype) {
      Some(bucket) => bucket.push(idx)
      None => nodes_by_type[ntype] = [idx]
    }
  }
  Ok({
    nodes,
    id_to_idx,
    parent_idx,
    children,
    depth,
    tin,
    tout,
    all_indices_sorted,
    nodes_by_type,
  })
}
