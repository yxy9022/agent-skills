---
name: project-docs-structure
description: 当新建项目文档、整理已有 docs 目录，或判断「某份文档该放哪」时使用；提供经过业界实践验证的文档分类、命名、生命周期与检查清单。不适用：单文件脚本、纯实验仓库。
---

# 项目文档结构

给项目建立可维护的文档结构：一个事实只写一处，现状与历史分离，代理和人都能找到权威位置。

## 步骤

1. 先读目标项目已有约定：根 `AGENTS.md`、`docs/README.md`、贡献指南。项目自身规则优先于本技能。
2. 定结构层级。默认只建最小结构：`AGENTS.md`、`docs/README.md`、`specs/`、`decisions/`、`guides/`。出现下列需求时逐项追加，不提前建：有界面规格 → `design/`；系统复杂到需要描述分层与运行时 → `architecture/`；有需要长期查询的命令、配置、接口字段 → `reference/`；有需要解释的原理 → `explanation/`；有已完成内容要留档 → `archive/`。
3. 建或修 `docs/README.md` 地图。用树状代码块列出完整目录：已建与未建都列出，未建的标「（可选）」并注明创建条件；每个节点加行内注释说明该位置放什么。树之后写明每类文档回答什么、谁是权威、何时更新，并加一张「主题 → 权威」表。
4. 按职责放文件：单功能的行为、方案、任务放 `specs/<NNN>-<slug>/`（`spec.md`、`plan.md`、`tasks.md`，可选 `contracts/`）；全局范围放 `product/`；界面规格放 `design/`；系统现状放 `architecture/`；决策放 `decisions/`（项目已有决策机制时，在地图中指向它，不新建）；操作步骤放 `guides/`；可查事实放 `reference/`。
5. 套用命名：功能目录 `NNN-slug` 从 001 连续编号；决策 `NNNN-kebab-title.md`；其余文档 `<topic>.md`。同一项目只保留一种编号或日期风格。
6. 定生命周期：未实施的设计写在 `specs/<NNN>/plan.md`，不写进 `architecture/`；上线后把现状回写 `architecture/`、`product/`、`design/`，并把整个功能目录移入 `archive/` 冻结；功能取消同样移入 `archive/`，在 `spec.md` 顶部写明原因与日期。
7. 查重收口：同一事实出现在两处时，保留一处为权威，另一处改为链接。

## 判据

- 同一事实只在一处定义权威，其他位置只链接。
- `architecture/`、`design/`、`product/`、`guides/`、`reference/` 只描述当前现状。
- 决策只追加；被推翻时新建一篇并互相链接，不改旧文件。
- 归档内容不再编辑，也不重命名。
- 新增文档必须登记到地图；没有内容的目录不创建。

## 自检

- [ ] `docs/README.md` 是唯一地图：树状结构完整（未用目录标「可选」）、每行有注释，且含「主题 → 权威」表
- [ ] 每个功能有 `specs/<NNN>-<slug>/`，含 `spec.md`、`plan.md`、`tasks.md`
- [ ] 未实施的设计没有写进 `architecture/`
- [ ] 没有空的占位目录
- [ ] 已完成的功能目录已归档，现状已回写
- [ ] 命名风格全仓一致
- [ ] 新增文档已登记地图

## 参考

- 完整目录树、每类目录的作用与维护规则、命名细则、模板提纲、采用顺序、反例与依据来源：`references/project-docs-reference.md`
