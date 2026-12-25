# MoonShield

中文 | [English](README_EN.md)

MoonShield 是一个无状态的跨树 UI 节点选择与本地信息流规则评估引擎，核心由纯 MoonBit 编写。它同时接受 Web DOM JSON 快照和 Android 无障碍视图树 JSON 快照，用同一套规则输出可解释的 `allow` / `observe` / `fold` / `block` 决策。

默认模式是 `observe`：只记录规则命中与风险分，不改变页面。所有信号仅用于本地规则调试，不代表对任何平台、内容或创作者作出定性。

完整 v1 公开契约、选择器 EBNF 文法、六档决策矩阵、打分不变式与 18 种错误码定义见 [docs/SPEC.md](docs/SPEC.md)。

## 定位与边界

MoonShield 不替代完整的 CSS 引擎，也不内置针对具体平台的规则。它关注的是另一组能力：

- 同一份 UI 树快照 JSON 同时覆盖 Web DOM 与 Android 视图树；
- 选择器带有明确步数预算，并用 `(node, stage)` 记忆化防止组合回溯；
- 关键词与 n-gram 打分使用整数权重和整数封顶，白名单、硬拦截和阈值按固定优先级合并；
- 每项命中都保留结构化的 `rule_id`、`category`、`delta`、`capped`、`field`、`evidence` 与码点偏移 `orig_span`。

与生态中已有的 CSS 选择器实现（如 `bobzhang/html_parser`、`Milky2018/css`、`mizchi/crater`）相比，这些既有项目主要解决 CSS/选择器解析或通用样式匹配；MoonShield 的差异在于「跨树 JSON 快照 + 反回溯步数预算 + 整数打分与白名单优先矩阵 + 可定位证据」的一体化管线。更多参考来源与致谢见 [NOTICE](NOTICE)。

## 架构与原理

```text
Input JSON / Ruleset JSON
        │
        ▼
Fail-Closed 校验：JSON 预检 / 重复 key 拒绝 / Schema 与限额
        │
        ▼
文本归一化 + 欧拉序遍历索引 + 码点偏移映射
        │
        ▼
记忆化选择器匹配（步数预算；白名单与硬拦截分别运行）
        │
        ▼
关键词 / n-gram 整数打分（逐规则 cap 账本、风险分封顶）
        │
        ▼
决策矩阵 + 确定性紧凑 JSON 输出（含 orig_span 证据）
```

核心特性：

| 特性 | 说明 |
| --- | --- |
| 确定性 | 相同 ruleset 与 input 始终得到相同字段顺序、顺序和结果 |
| 结构化错误 | 18 种 `ErrorCode`，统一返回 `ok: false` 错误信封 |
| 安全配额 | 10 项 limits；输入字节、节点、深度、条目、规则、模式、步数、文本与输出均有限制 |
| 反回溯 | 选择器按 `(node, stage)` 记忆化，带溢出即报错的步数预算 |
| Emoji 安全 | `orig_span` 基于 Unicode 码点，切分证据时不会切断代理对或 ZWJ 序列 |
| 离线演示 | 单个 `demo/index.html` 加同目录 JS 即可运行，零外链、零服务器 |
| 开源合规 | MIT 许可证；第三方来源与参考说明集中在 `NOTICE` |

10 项默认配额：

```json
{
  "max_input_bytes": 2097152,
  "max_nodes": 20000,
  "max_depth": 128,
  "max_items": 2000,
  "max_rules": 500,
  "max_patterns_per_rule": 100,
  "max_total_patterns": 2000,
  "max_steps": 2000000,
  "max_text_codepoints": 4096,
  "max_output_bytes": 1048576
}
```

18 种错误码：

```text
E_LIMIT_INPUT_BYTES  E_JSON_PARSE  E_SCHEMA_VERSION  E_SCHEMA_FIELD
E_DUPLICATE_RULE_ID  E_DUPLICATE_NODE_ID  E_DUPLICATE_ITEM_ID
E_DUPLICATE_ATTR  E_INVALID_TREE  E_INVALID_NODE_REF  E_SELECTOR_SYNTAX
E_LIMIT_NODES  E_LIMIT_DEPTH  E_LIMIT_ITEMS  E_LIMIT_RULES
E_LIMIT_PATTERNS  E_STEP_BUDGET  E_RESULT_SIZE
```

## 快速体验

### 1. 零安装打开离线调试台

直接双击 `demo/index.html`，不需要安装依赖、不需要本地服务器，也不需要网络连接。页面可在 `file://` 下通过普通 `<script src="./moonshield.js">` 运行。

内置三套脱敏场景：

1. Web 信息流：包含代理对 Emoji、白名单覆盖硬拦截、同规则 cap 封顶；
2. Android View Tree：`items: []`，展示仅树匹配与 `target_ancestor_type` 的回落；
3. 多卡片混排：节选 10 条合成卡片，含 `allow`、`fold`、白名单与风险分 50 的条目。

调试台支持编辑 Ruleset/Input JSON、切换 `mode`、调节 `fold_threshold`、执行 `validate_ruleset` / `evaluate`，并显示耗时、`stats`、`tree_matches`、逐条决策与错误面板。错误详情包含 `error.code`、`error.path` 与 `error.message`。

#### 离线调试台预览

![Web Feed Demo](docs/assets/demo-web-feed.png)

![Android View Tree Demo](docs/assets/demo-android-tree.png)

### 2. 本地复现命令

```bash
moon check --deny-warn
moon test --target all
moon test --target all --release
moon run cmd/main
node scripts/build_demo.mjs
node scripts/verify_all.mjs
```

- `moon check --deny-warn`：严格类型检查。
- `moon test --target all`：`wasm` / `wasm-gc` / `js` / `native` 四后端全量测试。
- `moon test --target all --release`：四后端 Release 优化模式全量测试。
- `moon run cmd/main`：运行内置冒烟样例并打印摘要与结果。
- `node scripts/build_demo.mjs`：重新构建 IIFE JS 产物到 `demo/moonshield.js`。
- `node scripts/verify_all.mjs`：一键执行检查、Debug/Release 全后端测试、跨后端 CLI 逐字节一致校验、Node 冒烟、Demo 自检与仓库洁净度扫描。

### 3. 公开 API 最小示例

```text
validate_ruleset(ruleset_json: String) -> String
evaluate(ruleset_json: String, input_json: String) -> String
```

最小合法 ruleset 与空树输入：

```json
{"schema_version":"1.0","whitelist":{"selectors":[],"authors":[],"keywords":[]},"hard_block":{"selectors":[],"authors":[],"keywords":[]},"scoring_rules":[]}
```

```json
{"schema_version":"1.0","nodes":[],"items":[]}
```

`validate_ruleset` 的返回（默认 limit 已补全）：

```json
{"ok":true,"schema_version":"1.0","mode":"observe","fold_threshold":60,"limits":{"max_input_bytes":2097152,"max_nodes":20000,"max_depth":128,"max_items":2000,"max_rules":500,"max_patterns_per_rule":100,"max_total_patterns":2000,"max_steps":2000000,"max_text_codepoints":4096,"max_output_bytes":1048576},"rule_count":0,"pattern_count":0}
```

`evaluate` 的返回：

```json
{"ok":true,"schema_version":"1.0","stats":{"nodes_visited":0,"selector_steps":0,"scoring_steps":0,"truncated_fields":0},"tree_matches":[],"item_decisions":[]}
```

在 Node 中加载同一份导出产物：

```js
const MoonShield = require("./demo/moonshield.js");
const summary = MoonShield.validate_ruleset(rulesetJson);
const result = MoonShield.evaluate(rulesetJson, inputJson);
```

## 基准摘要

完整脚本、矩阵与口径说明见 [benchmarks/RESULTS.md](benchmarks/RESULTS.md)；浏览器原生 `document.querySelectorAll` 的独立对比页见 [benchmarks/browser_bench.html](benchmarks/browser_bench.html)。

本机最近实测（Node v24.21.0，Intel Core i7-14650HX，24 逻辑 CPU，15.61 GiB，2 轮预热后 20 轮计时；对抗组 12 轮）：

| 节点 | 规则 | `selector_steps`（2 段 / 3 段 / 混合） | `evaluate` 中位 ms（2 段 / 3 段 / 混合） |
| ---: | ---: | --- | --- |
| 2,000 | 10 | 3,155 / 2,720 / 2,892 | 4.285 / 4.094 / 3.390 |
| 2,000 | 100 | 31,550 / 27,200 / 29,375 | 6.303 / 6.494 / 6.080 |
| 10,000 | 10 | 15,565 / 13,420 / 14,276 | 21.531 / 22.777 / 22.261 |
| 10,000 | 100 | 155,650 / 134,200 / 144,925 | 41.875 / 49.847 / 46.496 |

- 规则构成：2 段选择器（直系 / 后代各 50%）、3 段选择器（首段通配 / `FeedList` 各 50%，含数值谓词）、以及 50/50 混合组。
- 8 段重复类型对抗树（32 层单链，首段谓词故意不命中）：`MoonShield evaluate` 中位 **0.088 ms**，原生 JS 朴素回溯 **173.063 ms**；同一脚本的一次独立复跑记录为 **0.127 ms** 对 **191.050 ms**（性能数字随轮次与机器负载波动）。
- 所有轮次均返回 `ok: true`，未触发 `E_STEP_BUDGET`；完整原始数值、P95、宿主侧 JSON 开销与原生记忆化基线见 `benchmarks/RESULTS.md`。
- 口径限制：`MoonShield evaluate` 是完整的字符串到字符串调用，包含内部 JSON 解析、规则校验与序列化；`RESULTS.md` 中另列的 Node 宿主 `JSON.stringify` / `JSON.parse` 不是内部解析，原生 JS 核心基线使用预构造对象与预编译选择器，三者不可直接相除。浏览器页使用 DOM/CSS 与等价属性改写，是另一套口径。

`examples/eval_dataset.json` 是 40 条脱敏、自造的合成回归集（20 条正例、20 条负例）。在示例规则集的 active 模式下，当前实现得到 **TP = 20、FP = 0**；该数字只用于受控回归，不能代表真实线上分布或实际效果。

## 验证与测试

- 四后端 Debug 与 Release 全量测试覆盖：JSON/树校验、归一化、选择器解析与匹配、独立 Oracle 对拍、六档决策、cap 账本、ngram、错误码、Unicode 边界与确定性 mutate 回归。
- 跨后端 CLI 一致性门禁：核验 `js`、`wasm-gc`、`wasm` 与 `native` 运行 `cmd/main` 的标准输出逐字节完全一致。
- 独立 Oracle 对拍：100 个确定性随机树/选择器和 18 个固定覆盖案例，逐规则比较 `matched_node_ids` 与 `target_node_ids`。
- 离线 Demo 静态自检与真实浏览器交互检查；Demo 只加载同目录 `moonshield.js`。

## 许可证与致谢

本项目使用 MIT License，见 [LICENSE](LICENSE)。第三方项目、讨论与来源说明见 [NOTICE](NOTICE)。
