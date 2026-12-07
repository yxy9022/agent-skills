# agent-skills

个人技能库。收集可按需加载的 AI 代理技能，覆盖多种场景；**当前只维护 AI 项目开发相关技能**，其他场景在需要时再扩展。

技能以目录为根被加载：每个技能是一个目录，内含 `SKILL.md`，代理按 `description` 匹配到相关任务时加载。

## 当前范围

| 分类 | 状态 | 说明 |
| --- | --- | --- |
| AI 项目开发 | 维护中 | 需求澄清、方案与规格、实现与测试、评审、文档结构、发布前检查等 |
| 其他场景 | 未开始 | 出现真实需求时扩展，并在本表登记 |

分类只用于说明与索引，**不进入目录结构**：所有技能仍平铺在 `skills/<name>/`，避免不同 harness 的技能根扫描规则失效。

## 结构

```text
.
├─ AGENTS.md                  # 技能写作约定（新增或修改技能前先读）
├─ README.md                  # 本文件：定位、范围、结构、用法
├─ skills/                    # 技能目录，一技能一目录
│  └─ <skill-name>/
│     ├─ SKILL.md             # 必需：frontmatter + 执行步骤
│     ├─ references/          # 可选：按需加载的细节材料
│     ├─ scripts/             # 可选：技能自带脚本
│     └─ assets/              # 可选：模板、图片等静态文件
└─ templates/
   └─ skill/SKILL.md          # 新建技能的空白模板
```

## 使用

没有命令行入口：技能由代理在对话中加载。使用者要做两件事——让技能被扫描到，然后把任务说出来。

### 一、让技能被扫描到

| 方式 | 做法 | 生效范围 |
| --- | --- | --- |
| 全局（推荐） | 在 harness 设置里把本仓 `skills/` 目录加为额外技能根。DSH 的配置项是 `@deepseek-ai/dsh-skill-filesystem` 的 `customSkillDirs`，例：`["/Users/<你>/agent-skills/skills"]` | 所有项目 |
| 项目级 | `mkdir -p <项目>/.agents/skills && ln -s <本仓>/skills/<name> <项目>/.agents/skills/<name>` | 仅该项目 |
| 临时 | 不安装，直接把 `skills/<name>/SKILL.md` 的路径交给代理，说"按这个技能执行" | 本次对话 |

DSH 的扫描根按优先级从高到低为：项目 `.dsh/skills`、项目 `.agents/skills`、配置的 `customSkillDirs`、`~/.dsh/skills`、`~/.agents/skills`；同名技能由优先级高者生效。

### 二、触发技能

- **自然语言**：描述你要做的事，代理按 `description` 匹配。例：`帮我给这个新项目建文档目录`、`这份设计文档应该放哪`。
- **显式点名**：`用 project-docs-structure 技能，把这个仓库的 docs 整理一遍`。
- 技能正文（`SKILL.md`）在不触发时不会进入上下文；`references/` 只在代理需要时读取。

### 三、确认是否生效

- 新开一个会话，问"现在有哪些可用技能"，列表中应出现 `project-docs-structure`。
- 或直接提一个触发问题，观察代理是否按技能步骤执行（先读项目约定，再建地图）。

### 四、没生效怎么查

1. 路径是否指到 `skills/` 本身，而不是仓库根目录。
2. `SKILL.md` 前四行是否为合法 frontmatter：`---`、`name`、`description`、`---`。
3. 是否与其他根里的同名技能冲突（优先级高者生效）。
4. 项目根是否存在 `.dsh/` 或 `.agents/` 覆盖了全局配置。

## 脚本

技能本身没有可执行入口（它是给代理的指令），但仓库提供零依赖脚本处理机械操作：

```sh
node scripts/skill.js list                        # 列出技能、码点、描述
node scripts/skill.js show <name>                 # 打印技能正文
node scripts/skill.js path <name>                 # 打印技能目录
node scripts/skill.js check                       # 校验 frontmatter、命名、篇幅、README 登记
node scripts/skill.js link <name> <项目根目录>     # 接入项目：建 .agents/skills/<name> 符号链接
node scripts/skill.js unlink <name> <项目根目录>   # 移除该链接
```

`check` 是提交前的最小门禁：目录名与 `name` 一致、有 `description`、正文 ≤3 000 码点、已在技能清单登记。`link` 只建符号链接，不复制内容；接入后需新开会话，技能才会出现在目录里。

## 新增技能

1. 复制 `templates/skill/SKILL.md` 到 `skills/<skill-name>/SKILL.md`。
2. 目录名与 frontmatter 的 `name` 一致：小写字母、数字、连字符，最长 32 个字符。
3. 写 `description`：一句话说清"什么任务该用这个技能"，包含触发词与适用范围。
4. 正文只写执行步骤与判据；细节放进 `references/`，按需读取。
5. 在下方「技能清单」登记一行，并填分类。
6. 自检：按 `AGENTS.md` 的检查项过一遍。

## 技能清单

| 技能 | 分类 | 用途 |
| --- | --- | --- |
| [project-bootstrap](skills/project-bootstrap/SKILL.md) | AI 项目开发 | 从想法到产品范围、路线图、MVP 规格的启动流程 |
| [project-docs-structure](skills/project-docs-structure/SKILL.md) | AI 项目开发 | 建立或整理项目文档目录：分类、命名、生命周期与检查 |
| [doc-sync-after-change](skills/doc-sync-after-change/SKILL.md) | AI 项目开发 | 修复或实现完成后把变更与修复同步到 docs：映射、回写、校验与报告 |

## 约定

写作与提交约定见 [`AGENTS.md`](AGENTS.md)。技能内容保持与具体项目无关：项目特有的规则由目标项目的 `AGENTS.md` 提供，不写进技能。
