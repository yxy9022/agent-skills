# 项目文档结构参考

本文件是 `project-docs-structure` 技能的细节材料：目录树、职责与维护规则、命名细则、模板提纲、采用顺序与依据。

## 目录树

```text
<repo>/
├─ AGENTS.md                  # 代理入口：命令、边界、硬规则；无独立原则文件时也承载项目原则
├─ README.md                  # 人类入口：项目是什么、怎么开始
└─ docs/
   ├─ README.md               # 文档地图：唯一索引、主题 → 权威
   ├─ product/                # 全局范围与验收口径
   ├─ specs/<NNN>-<slug>/     # 单功能：spec.md、plan.md、tasks.md、contracts/
   ├─ design/                 # 界面与交互规格
   ├─ architecture/           # 系统现状：分层、依赖、运行时、数据流
   ├─ decisions/              # 决策：选项、否决理由、代价
   ├─ guides/                 # 操作步骤：环境、发布、排障
   ├─ reference/              # 可查事实：命令参数、配置项、接口字段
   ├─ explanation/            # 原理与背景
   └─ archive/                # 已完成的规格与计划
```

`product/`、`design/`、`architecture/`、`reference/`、`explanation/`、`archive/` 按需创建；`archive/` 在第一个功能完成时创建。

## 目录职责与维护规则

| 目录 | 作用 | 维护规则 |
| --- | --- | --- |
| `AGENTS.md` | 代理入口与项目原则 | 现状型；原则变化时同步执行中的规格 |
| `docs/README.md` | 文档地图与权威归属 | 现状型；结构调整时同步 |
| `specs/<NNN>-<slug>/` | 一个功能的闭环 | 开发期可改，上线冻结并归档 |
| `product/` | 全局范围与验收 | 现状型 |
| `design/` | 界面规格 | 现状型 |
| `architecture/` | 系统现状与跨功能设计 | 现状型；可含设计，但须标状态并区分已实施／未实施 |
| `decisions/` | 决策与否决理由 | 只追加 |
| `guides/` | 操作步骤 | 现状型；命令变化即更新 |
| `reference/` | 可查询事实 | 现状型；尽量与代码或契约对齐 |
| `explanation/` | 原理与背景 | 现状型 |
| `archive/` | 已完成或取消的内容 | 冻结 |

## 命名细则

| 对象 | 规则 |
| --- | --- |
| 功能目录 | `specs/<NNN>-<slug>/`，从 001 连续递增，与 issue 号无关 |
| 功能内文件 | 固定 `spec.md`、`plan.md`、`tasks.md`；契约放 `contracts/` |
| 决策文件 | `NNNN-kebab-title.md`，四位递增；或 `YYYY-MM-DD-slug.md`，全仓统一一种 |
| 其他文档 | `<topic>.md`，小写英文与连字符，不加日期与编号前缀 |
| 归档 | 保留原相对路径，不重命名 |
| 目录名 | 集合类用复数（`specs/`、`decisions/`、`guides/`），领域名用单数（`product/`、`design/`、`architecture/`） |

## 维护规则三档

| 档位 | 含义 | 归属 |
| --- | --- | --- |
| 现状型 | 描述现在是什么，随实现更新；`architecture/` 可另含设计但须标状态 | `product/`、`design/`、`architecture/`、`guides/`、`reference/`、`AGENTS.md` |
| 只追加 | 写完不改；被推翻时新建一篇并互相链接 | `decisions/` |
| 冻结 | 完成后不再编辑、不重命名 | `archive/` |

## 生命周期

1. 新功能先写 `specs/<NNN>-<slug>/spec.md`（做什么、验收），再写 `plan.md`（怎么做）与 `tasks.md`（拆解）。
2. 实施期间以 `plan.md` 为准；未实施的设计不写进 `architecture/`。
3. 上线后把现状回写 `architecture/`、`design/`、`product/`，把功能目录移入 `archive/` 冻结。
4. 功能取消同样移入 `archive/`，在 `spec.md` 顶部写明原因与日期，不直接删除。
5. 决策被推翻时新建一篇并互链，不改旧文件。

## 新增文档检查

- 位置符合放置表，命名符合命名规则
- 已在文档地图与「主题 → 权威」表登记
- 同一事实没有第二处副本，其他位置只留链接
- 相对链接可解析，没有空的占位目录
- 状态写清（已实施／未实施／提议中）

## 模板提纲

| 文件 | 至少写清 |
| --- | --- |
| `spec.md` | 用户视角的问题；目标与非目标；行为与边界；可观察的验收；依赖与风险 |
| `plan.md` | 现状与缺口；文件级改动范围；数据与接口变化；实施顺序；验证方式；已知风险 |
| `tasks.md` | 任务清单；依赖与顺序；完成判据；未完成项与原因 |
| `docs/README.md` | 树状目录：完整列出已建与未建目录，未建标「（可选）」并注明创建条件，每行行内注释；每类文档回答什么、谁是权威、何时更新；「主题 → 权威」表 |
| 决策记录 | 背景；决定；备选与否决理由；代价；被推翻时的链接 |

## 采用顺序

新项目：建 `AGENTS.md`（含项目原则）→ `docs/README.md` 地图 → 第一个功能的 `specs/001-…` → 需要时补 `decisions/`、`guides/`。

已有仓库：

1. 先建地图，写清现有文档各自回答什么。
2. 决策归入决策目录或既有机制，只补仍有效的决定。
3. 把分散的规格与实施计划收敛为 `specs/<NNN>-<slug>/`。
4. 已完成内容移入 `archive/`，现状回写 `architecture/`。
5. 更新 `AGENTS.md` 与链接，跑文档检查（如有）。

## 反例

- 预建 `tutorials/`、`reference/`、`explanation/` 空目录：没有内容时不应创建容器。
- `docs/temp/`、`docs/misc/`、`docs/old/`：没有归属的内容会永久堆积。
- 把决策写进 `architecture/`：更新现状时理由被删，等于重开讨论。
- 同一事实在 `product/`、`design/`、`architecture/` 各写一份。
- 每类文档再建多层子目录：超过两层的路径没人维护。

## 依据与来源

- 项目原则（constitution）与规格/计划/任务模板：<https://learn.microsoft.com/en-us/training/modules/spec-driven-development-github-spec-kit-enterprise-developers/4-establish-project-principles-constitution-file>、<https://github.com/github/spec-kit/tree/main/templates>
- 功能编号与目录约定：<https://learn.microsoft.com/en-us/training/modules/spec-driven-development-github-spec-kit-enterprise-developers/3-examine-github-spec-kit>
- 交付后规格的留存策略：<https://github.github.io/spec-kit/how-to/persisting-specs.html>
- Diátaxis 四类文档与「不要预建结构」：<https://diataxis.fr/start-here/>、<https://diataxis.fr/how-to-use-diataxis/>
- 决策文件命名：<https://raw.githubusercontent.com/jrtapsell/madr/master/docs/adr/0005-use-dashes-in-filenames.md>
- AGENTS.md 开放格式：<https://agents.md>
- 目录先例：<https://github.com/milvus-io/milvus/tree/master/docs/design-docs>、<https://github.com/golang/proposal>、<https://github.com/rust-lang/rfcs/tree/master/text>、<https://github.com/kubernetes/enhancements>
