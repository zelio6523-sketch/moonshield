import { createRequire } from "node:module";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const bridgePath = resolve(root, "demo", "moonshield.js");
if (!existsSync(bridgePath)) {
  console.error("demo/moonshield.js is missing. Run `node scripts/build_demo.mjs` first.");
  process.exit(1);
}
const MoonShield = require(bridgePath);

const WARMUP = 2;
const ROUNDS = 20;
const ADVERSARIAL_ROUNDS = 12;
const TREE_SIZES = [2000, 10000];
const RULE_COUNTS = [10, 100];
const OTHER_TYPES = ["Title", "Caption", "Avatar", "Meta", "Text", "Action", "Icon", "Divider", "Spacer"];
const FILLER_TYPES = ["Text", "Icon", "Divider"];
const DEFAULT_LIMITS = {
  max_input_bytes: 2097152,
  max_nodes: 20000,
  max_depth: 128,
  max_items: 2000,
  max_rules: 500,
  max_patterns_per_rule: 100,
  max_total_patterns: 2000,
  max_steps: 2000000,
  max_text_codepoints: 4096,
  max_output_bytes: 1048576,
};

function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, values) {
  return values[Math.floor(rng() * values.length)];
}

function generateTree(targetNodes, seed) {
  const rng = makeRng(seed);
  const nodes = [
    {
      id: 0,
      parent_id: -1,
      node_type: "FeedList",
      attrs: [["class", "feed"]],
      text: "",
    },
  ];
  while (nodes.length + 11 <= targetNodes) {
    const cardId = nodes.length;
    nodes.push({
      id: cardId,
      parent_id: 0,
      node_type: "Card",
      attrs: [
        ["data-ad", rng() < 1 / 3 ? "true" : "false"],
        ["rank", rng() < 1 / 2 ? "10" : "0"],
        ["class", "card"],
      ],
      text: "",
    });
    nodes.push({
      id: nodes.length,
      parent_id: cardId,
      node_type: "Badge",
      attrs: [["role", rng() < 1 / 2 ? "promo" : "info"]],
      text: "",
    });
    for (let i = 0; i < 9; i += 1) {
      nodes.push({
        id: nodes.length,
        parent_id: cardId,
        node_type: pick(rng, OTHER_TYPES),
        attrs: [],
        text: "",
      });
    }
  }
  while (nodes.length < targetNodes) {
    nodes.push({
      id: nodes.length,
      parent_id: 0,
      node_type: pick(rng, FILLER_TYPES),
      attrs: [],
      text: "",
    });
  }
  return { schema_version: "1.0", platform: "web_dom", nodes: nodes, items: [] };
}

function ruleTwo(child) {
  return {
    selector: child
      ? 'Card[data-ad="true"] > Badge[role="promo"]'
      : 'Card[data-ad="true"] Badge[role="promo"]',
    desc: {
      segments: [
        { typeName: "Card", preds: [{ name: "data-ad", op: "strEq", value: "true" }] },
        { typeName: "Badge", preds: [{ name: "role", op: "strEq", value: "promo" }] },
      ],
      combinators: [child ? "child" : "descendant"],
    },
  };
}

function ruleThree(wildcard) {
  return {
    selector: (wildcard ? "*" : "FeedList") + ' Card[rank>=10] > Badge[role="promo"]',
    desc: {
      segments: [
        { typeName: wildcard ? null : "FeedList", preds: [] },
        { typeName: "Card", preds: [{ name: "rank", op: "intGe", value: 10 }] },
        { typeName: "Badge", preds: [{ name: "role", op: "strEq", value: "promo" }] },
      ],
      combinators: ["descendant", "child"],
    },
  };
}

function buildRules(profile, count) {
  const rules = [];
  let twoIndex = 0;
  let threeIndex = 0;
  for (let i = 0; i < count; i += 1) {
    let rule;
    if (profile === "two") {
      rule = ruleTwo(twoIndex % 2 === 0);
      twoIndex += 1;
    } else if (profile === "three") {
      rule = ruleThree(threeIndex % 2 === 0);
      threeIndex += 1;
    } else if (i % 2 === 0) {
      rule = ruleTwo(twoIndex % 2 === 0);
      twoIndex += 1;
    } else {
      rule = ruleThree(threeIndex % 2 === 0);
      threeIndex += 1;
    }
    rules.push({
      rule_id: "r" + String(i).padStart(3, "0"),
      selector: rule.selector,
      target_ancestor_type: null,
      desc: rule.desc,
    });
  }
  return rules;
}

function buildRuleset(rules) {
  return {
    schema_version: "1.0",
    mode: "observe",
    limits: DEFAULT_LIMITS,
    whitelist: {
      selectors: rules.map((rule) => ({
        rule_id: rule.rule_id,
        selector: rule.selector,
        target_ancestor_type: rule.target_ancestor_type,
      })),
      authors: [],
      keywords: [],
    },
    hard_block: { selectors: [], authors: [], keywords: [] },
    scoring_rules: [],
  };
}

function buildTreeIndex(input) {
  const nodes = input.nodes;
  const byId = new Map();
  for (let i = 0; i < nodes.length; i += 1) {
    byId.set(nodes[i].id, i);
  }
  const parentIdx = new Int32Array(nodes.length);
  const byType = new Map();
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    const parent = node.parent_id;
    parentIdx[i] = parent === -1 ? -1 : byId.get(parent);
    if (!byType.has(node.node_type)) byType.set(node.node_type, []);
    byType.get(node.node_type).push(i);
  }
  return { nodes: nodes, parentIdx: parentIdx, byType: byType, n: nodes.length };
}

function parseStrictInt32(raw) {
  if (typeof raw !== "string" || !/^(?:0|-?[1-9][0-9]*)$/.test(raw)) return null;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < -2147483648 || value > 2147483647) return null;
  return value;
}

function evalPredicate(pred, raw) {
  if (raw === undefined) return false;
  if (pred.op === "strEq") return raw === pred.value;
  if (pred.op === "intGe") {
    const value = parseStrictInt32(raw);
    return value !== null && value >= pred.value;
  }
  throw new Error("unsupported benchmark predicate: " + pred.op);
}

function findAttr(node, name) {
  for (const pair of node.attrs) {
    if (pair[0] === name) return pair[1];
  }
  return undefined;
}

function nodeMatchesSegment(node, segment) {
  if (segment.typeName !== null && node.node_type !== segment.typeName) return false;
  for (const pred of segment.preds) {
    if (!evalPredicate(pred, findAttr(node, pred.name))) return false;
  }
  return true;
}

function nativeMatchOne(tree, selector) {
  const segments = selector.segments;
  const combinators = selector.combinators;
  const k = segments.length;
  const memo = new Int8Array(tree.n * k);
  const ancMemo = new Int8Array(tree.n * k);

  function evalAncAtOrAbove(startIdx, stage) {
    const firstSlot = startIdx * k + stage;
    if (ancMemo[firstSlot] !== 0) return ancMemo[firstSlot] === 1;
    const chain = [];
    let current = startIdx;
    let outcome = false;
    while (true) {
      const slot = current * k + stage;
      const cached = ancMemo[slot];
      if (cached !== 0) {
        outcome = cached === 1;
        break;
      }
      chain.push(current);
      if (evalStage(current, stage)) {
        outcome = true;
        break;
      }
      const parent = tree.parentIdx[current];
      if (parent === -1) {
        outcome = false;
        break;
      }
      current = parent;
    }
    const encoded = outcome ? 1 : -1;
    for (const index of chain) ancMemo[index * k + stage] = encoded;
    return outcome;
  }

  function evalStage(index, stage) {
    const slot = index * k + stage;
    const cached = memo[slot];
    if (cached !== 0) return cached === 1;
    if (!nodeMatchesSegment(tree.nodes[index], segments[stage])) {
      memo[slot] = -1;
      return false;
    }
    if (stage === 0) {
      memo[slot] = 1;
      return true;
    }
    const parent = tree.parentIdx[index];
    if (parent === -1) {
      memo[slot] = -1;
      return false;
    }
    const previous = combinators[stage - 1] === "child"
      ? evalStage(parent, stage - 1)
      : evalAncAtOrAbove(parent, stage - 1);
    memo[slot] = previous ? 1 : -1;
    return previous;
  }

  const last = segments[k - 1];
  const candidates = last.typeName === null ? tree.nodes.map((_, index) => index) : tree.byType.get(last.typeName) || [];
  const matched = [];
  for (const index of candidates) {
    if (evalStage(index, k - 1)) matched.push(tree.nodes[index].id);
  }
  matched.sort((a, b) => a - b);
  return matched;
}

function nativeMatchNaiveOne(tree, selector) {
  const segments = selector.segments;
  const combinators = selector.combinators;
  const k = segments.length;

  function evalNode(index, stage) {
    if (!nodeMatchesSegment(tree.nodes[index], segments[stage])) return false;
    if (stage === 0) return true;
    const parent = tree.parentIdx[index];
    if (parent === -1) return false;
    if (combinators[stage - 1] === "child") return evalNode(parent, stage - 1);
    let current = parent;
    while (current !== -1) {
      if (evalNode(current, stage - 1)) return true;
      current = tree.parentIdx[current];
    }
    return false;
  }

  const last = segments[k - 1];
  const candidates = last.typeName === null ? tree.nodes.map((_, index) => index) : tree.byType.get(last.typeName) || [];
  const matched = [];
  for (const index of candidates) {
    if (evalNode(index, k - 1)) matched.push(tree.nodes[index].id);
  }
  matched.sort((a, b) => a - b);
  return matched;
}

function nativeMatchAll(tree, rules, naive = false) {
  return rules.map((rule) => (naive ? nativeMatchNaiveOne(tree, rule.desc) : nativeMatchOne(tree, rule.desc)));
}

function makeChainTree(depth) {
  const nodes = [];
  for (let i = 0; i < depth; i += 1) {
    nodes.push({
      id: i,
      parent_id: i === 0 ? -1 : i - 1,
      node_type: "Node",
      attrs: [["role", "plain"]],
      text: "",
    });
  }
  return { schema_version: "1.0", platform: "web_dom", nodes: nodes, items: [] };
}

function buildAdversarialRuleset() {
  return {
    schema_version: "1.0",
    mode: "observe",
    limits: DEFAULT_LIMITS,
    whitelist: {
      selectors: [
        {
          rule_id: "adv8_node_chain",
          selector: 'Node[role="special"] Node Node Node Node Node Node Node',
          target_ancestor_type: null,
        },
      ],
      authors: [],
      keywords: [],
    },
    hard_block: { selectors: [], authors: [], keywords: [] },
    scoring_rules: [],
  };
}

function adversarialSelector() {
  const segments = [{ typeName: "Node", preds: [{ name: "role", op: "strEq", value: "special" }] }];
  for (let i = 1; i < 8; i += 1) segments.push({ typeName: "Node", preds: [] });
  const combinators = [];
  for (let i = 0; i < 7; i += 1) combinators.push("descendant");
  return { segments: segments, combinators: combinators };
}

function median(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[middle];
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

function percentile(values, q) {
  const sorted = values.slice().sort((a, b) => a - b);
  if (sorted.length === 1) return sorted[0];
  const position = (sorted.length - 1) * q;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower);
}

function summarize(times) {
  return {
    median: median(times),
    p95: percentile(times, 0.95),
    min: Math.min(...times),
    max: Math.max(...times),
  };
}

function measureTimes(fn, rounds = ROUNDS, warmup = WARMUP) {
  for (let i = 0; i < warmup; i += 1) fn();
  const times = [];
  for (let i = 0; i < rounds; i += 1) {
    const started = performance.now();
    fn();
    times.push(performance.now() - started);
  }
  return summarize(times);
}

function measureEvaluate(rulesetJson, inputJson, rounds = ROUNDS, warmup = WARMUP) {
  const times = [];
  let steps = null;
  let nodesVisited = null;
  const run = (record) => {
    const started = performance.now();
    const raw = MoonShield.evaluate(rulesetJson, inputJson);
    const elapsed = performance.now() - started;
    const result = JSON.parse(raw);
    if (!result.ok) {
      throw new Error("evaluate failed: " + JSON.stringify(result.error || result));
    }
    if (result.stats.selector_steps === undefined) {
      throw new Error("evaluate result is missing stats.selector_steps");
    }
    if (steps === null) {
      steps = result.stats.selector_steps;
      nodesVisited = result.stats.nodes_visited;
    } else if (steps !== result.stats.selector_steps) {
      throw new Error("selector_steps changed between identical runs");
    }
    if (record) times.push(elapsed);
  };
  for (let i = 0; i < warmup; i += 1) run(false);
  for (let i = 0; i < rounds; i += 1) run(true);
  return { summary: summarize(times), steps: steps, nodesVisited: nodesVisited, times: times };
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function main() {
  const results = {
    environment: {
      node: process.version,
      platform: process.platform,
      arch: process.arch,
      cpu: (os.cpus()[0] && os.cpus()[0].model) || "unknown",
      logicalCpus: os.cpus().length,
      totalMemoryGiB: os.totalmem() / 1024 / 1024 / 1024,
      warmup: WARMUP,
      rounds: ROUNDS,
      adversarialRounds: ADVERSARIAL_ROUNDS,
    },
    profiles: {
      two: "2段直系/后代：直系 50% / 后代 50%",
      three: "3段含通配+数值谓词：第一段通配 50% / FeedList 50%，数值谓词 100%",
      mixed: "50/50 混合：2段规则 50% + 3段规则 50%（各自内部保持交替）",
    },
    matrix: [],
    adversarial: null,
  };

  for (const treeSize of TREE_SIZES) {
    const seed = (0x5eed2026 ^ treeSize) >>> 0;
    const tree = generateTree(treeSize, seed);
    const treeIndex = buildTreeIndex(tree);
    const inputJson = JSON.stringify(tree);
    const inputBytes = Buffer.byteLength(inputJson, "utf8");

    for (const profile of ["two", "three", "mixed"]) {
      for (const ruleCount of RULE_COUNTS) {
        const rules = buildRules(profile, ruleCount);
        const ruleset = buildRuleset(rules);
        const rulesetJson = JSON.stringify(ruleset);
        const native = nativeMatchAll(treeIndex, rules);
        const first = JSON.parse(MoonShield.evaluate(rulesetJson, inputJson));
        if (!first.ok) {
          throw new Error("initial evaluate failed for " + [treeSize, profile, ruleCount].join("/") + ": " + JSON.stringify(first.error));
        }
        for (let i = 0; i < rules.length; i += 1) {
          const actual = first.tree_matches[i];
          if (!arraysEqual(actual.matched_node_ids, native[i])) {
            throw new Error("native baseline disagreement for " + [treeSize, profile, ruleCount, rules[i].rule_id].join("/"));
          }
        }
        const evaluate = measureEvaluate(rulesetJson, inputJson);
        const hostStringify = measureTimes(() => JSON.stringify(tree));
        const hostParse = measureTimes(() => JSON.parse(inputJson));
        const nativeCore = measureTimes(() => nativeMatchAll(treeIndex, rules));
        results.matrix.push({
          treeSize: treeSize,
          seed: seed,
          profile: profile,
          ruleCount: ruleCount,
          inputBytes: inputBytes,
          rulesetBytes: Buffer.byteLength(rulesetJson, "utf8"),
          nodesVisited: evaluate.nodesVisited,
          selectorSteps: evaluate.steps,
          evaluate: evaluate.summary,
          hostStringify: hostStringify,
          hostParse: hostParse,
          nativeCore: nativeCore,
          matchedSelectorRules: native.filter((matches) => matches.length > 0).length,
          totalMatchedNodes: native.reduce((sum, matches) => sum + matches.length, 0),
        });
      }
    }
  }

  {
    const depth = 32;
    const tree = makeChainTree(depth);
    const treeIndex = buildTreeIndex(tree);
    const inputJson = JSON.stringify(tree);
    const ruleset = buildAdversarialRuleset();
    const rulesetJson = JSON.stringify(ruleset);
    const descriptor = adversarialSelector();
    const expected = nativeMatchNaiveOne(treeIndex, descriptor);
    const first = JSON.parse(MoonShield.evaluate(rulesetJson, inputJson));
    if (!first.ok) throw new Error("adversarial evaluate failed: " + JSON.stringify(first.error));
    if (!arraysEqual(first.tree_matches[0].matched_node_ids, expected)) {
      throw new Error("adversarial native baseline disagreement");
    }
    const evaluate = measureEvaluate(rulesetJson, inputJson, ADVERSARIAL_ROUNDS);
    const naive = measureTimes(() => nativeMatchNaiveOne(treeIndex, descriptor), ADVERSARIAL_ROUNDS, WARMUP);
    const nativeMemo = measureTimes(() => nativeMatchOne(treeIndex, descriptor), ADVERSARIAL_ROUNDS, WARMUP);
    results.adversarial = {
      depth: depth,
      selectorSegments: 8,
      selectorCombinators: "7 x descendant",
      inputBytes: Buffer.byteLength(inputJson, "utf8"),
      treeNodes: tree.nodes.length,
      matchedNodes: expected.length,
      selectorSteps: evaluate.steps,
      evaluate: evaluate.summary,
      nativeNaive: naive,
      nativeMemo: nativeMemo,
    };
  }

  const md = renderResults(results);
  mkdirSync(resolve(root, "benchmarks"), { recursive: true });
  writeFileSync(resolve(root, "benchmarks", "RESULTS.md"), md, "utf8");
  process.stdout.write(md);
}

function fixed(value, places = 3) {
  return value.toFixed(places);
}

function renderResults(results) {
  const e = results.environment;
  const lines = [];
  lines.push("# MoonShield M0 精简基准结果");
  lines.push("");
  lines.push(`生成时间（本机）：${new Date().toISOString()}`);
  lines.push("");
  lines.push("## 环境");
  lines.push("");
  lines.push("| 项目 | 值 |");
  lines.push("| --- | --- |");
  lines.push(`| Node | ${e.node} |`);
  lines.push(`| 平台 / 架构 | ${e.platform} / ${e.arch} |`);
  lines.push(`| CPU | ${e.cpu} |`);
  lines.push(`| 逻辑 CPU | ${e.logicalCpus} |`);
  lines.push(`| 内存 | ${fixed(e.totalMemoryGiB, 2)} GiB |`);
  lines.push(`| 预热 / 计轮 | ${e.warmup} / ${e.rounds}（对抗组 ${e.adversarialRounds}） |`);
  lines.push("");
  lines.push("## 口径");
  lines.push("");
  lines.push("- `MoonShield evaluate` 是一次完整公开 API 调用（输入为已构造好的 JSON 字符串）：包含 JSON 解析、规则集校验、选择器编译、树索引、匹配、cap/步骤统计与输出序列化。");
  lines.push("- `JSON.stringify(tree)` / `JSON.parse(inputJson)` 是 Node.js 宿主侧的 JSON 开销拆分，**不是** MoonShield 内部 JSON 解析的单独计时；公开 API 只接受字符串，无法在不改契约的情况下拆出内部子阶段。");
  lines.push("- `native core` 是同等 JSON 树对象、预编译选择器的原生 JS 记忆化遍历基线；不含 JSON 解析与规则编译，与完整 evaluate 并非同一口径。");
  lines.push("- 原生 JS 基线预编译使用与规则集相同的类型/谓词/组合子描述；脚本先逐规则对比 `matched_node_ids`，所有配置一致。");
  lines.push("- 计时均为毫秒；P95 使用线性插值（R-7），中位数为排序后中位数。每轮均核查 `ok: true` 且 `selector_steps` 一致；未出现 `E_STEP_BUDGET`。");
  lines.push("");
  lines.push("## 树与选择器构成");
  lines.push("");
  lines.push("- 确定性伪随机生成，种子为 `(0x5eed2026 ^ 节点数) >>> 0`；根为 `FeedList`，卡片含 1 个 `Card`、1 个 `Badge`、9 个其他子节点，节点数 2000 / 10000，深度 ≤ 32。");
  lines.push("- 规则集使用默认 limits（max_steps 2,000,000；max_nodes 20,000；max_input_bytes 2,097,152；max_rules 500）。");
  lines.push(`- ${results.profiles.two}。`);
  lines.push(`- ${results.profiles.three}。`);
  lines.push(`- ${results.profiles.mixed}（额外构成检查，不替代上表两形态矩阵）。`);
  lines.push("");
  lines.push("## 主矩阵：MoonShield 完整 evaluate");
  lines.push("");
  lines.push("| 节点数 | 规则数 | 形态 | selector_steps | evaluate median ms | evaluate P95 ms | 命中规则数 | 命中节点累计 |");
  lines.push("| ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: |");
  for (const row of results.matrix) {
    lines.push(
      "| " + row.treeSize + " | " + row.ruleCount + " | " + row.profile +
      " | " + row.selectorSteps + " | " + fixed(row.evaluate.median) +
      " | " + fixed(row.evaluate.p95) + " | " + row.matchedSelectorRules +
      " | " + row.totalMatchedNodes + " |",
    );
  }
  lines.push("");
  lines.push("## 开销拆分与原生 JS 基线");
  lines.push("");
  lines.push("| 节点数 | 规则数 | 形态 | evaluate median | host JSON.stringify median / P95 | host JSON.parse median / P95 | native core median / P95 |");
  lines.push("| ---: | ---: | --- | ---: | ---: | ---: | ---: |");
  for (const row of results.matrix) {
    lines.push(
      "| " + row.treeSize + " | " + row.ruleCount + " | " + row.profile +
      " | " + fixed(row.evaluate.median) +
      " | " + fixed(row.hostStringify.median) + " / " + fixed(row.hostStringify.p95) +
      " | " + fixed(row.hostParse.median) + " / " + fixed(row.hostParse.p95) +
      " | " + fixed(row.nativeCore.median) + " / " + fixed(row.nativeCore.p95) + " |",
    );
  }
  lines.push("");
  lines.push("## 8 段重复类型对抗树（反回溯）");
  lines.push("");
  const adv = results.adversarial;
  lines.push(`- 树：${adv.treeNodes} 个节点、${adv.depth} 层深、全部类型为 Node 的单链；树 JSON ${adv.inputBytes} 字节。`);
  lines.push(`- 选择器：${adv.selectorSegments} 段全 Node，首段谓词 \`Node[role="special"]\`（对抗树里只有 \`role="plain"\`），${adv.selectorCombinators}。`);
  lines.push(`- 该选择器在对抗树上\`匹配 ${adv.matchedNodes} 个节点\`；朴素回溯必须枚举全部祖先组合才能确认失败，记忆化版本会按 \`(node, stage)\` 剪枝。`);
  lines.push("");
  lines.push("| 指标 | MoonShield evaluate | 原生 JS 朴素回溯 | 原生 JS 记忆化 |");
  lines.push("| --- | ---: | ---: | ---: |");
  lines.push(
    "| median ms | " + fixed(adv.evaluate.median) + " | " + fixed(adv.nativeNaive.median) +
    " | " + fixed(adv.nativeMemo.median) + " |",
  );
  lines.push(
    "| P95 ms | " + fixed(adv.evaluate.p95) + " | " + fixed(adv.nativeNaive.p95) +
    " | " + fixed(adv.nativeMemo.p95) + " |",
  );
  lines.push(`- MoonShield selector_steps：${adv.selectorSteps}；` +
    "每轮 evaluate 均返回 `ok: true`，未触发 `E_STEP_BUDGET`。");
  lines.push("");
  lines.push("## 说明");
  lines.push("");
  lines.push("- 该结果只描述本机、本脚本、本次构建的测量；不做跨机器或线上性能承诺。");
  lines.push("- 浏览器内 `document.querySelectorAll` 的单独对比页在 `benchmarks/browser_bench.html`；它使用 DOM/CSS 口径，不能与上面的 JSON-tree 数字直接相除。");
  lines.push("");
  return lines.join("\n");
}

main();
