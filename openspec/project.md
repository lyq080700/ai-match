# 项目上下文

## 项目概述

一个前后端分离的婚恋匹配系统，包含 Web 前端和 NestJS 后端服务。

### 项目结构

```
ai-match/
├── web/          # 前端 Next.js 项目
└── server/       # 后端 NestJS 项目
```

### 技术栈

| 端 | 技术 |
|----|------|
| 前端 | Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui, Zustand |
| 后端 | NestJS, MongoDB, Redis |

## 技能与规范

本项目定义了两层指导体系，存放在不同目录：

### `.agents/rules/` - 开发规范

规范文件包含项目开发的核心规则，不会自动加载。当需要确认规范时，主动读取对应文件：

| 文件 | 何时读取 |
|------|----------|
| `01-项目概述.md` | 需要了解项目背景、技术栈时 |
| `02-编码规范.md` | 编写或审查代码时 |
| `03-项目结构.md` | 确定代码应放在哪个目录时 |
| `04-组件规范.md` | 创建或拆分组件时 |
| `05-API规范.md` | 新增或修改接口时 |
| `06-路由规范.md` | 新增页面或配置路由时 |
| `07-状态管理.md` | 新增或重构状态管理时 |
| `08-通用约束.md` | 确认通用约束时 |
| `09-样式规范.md` | 编写组件样式或主题适配时 |
| `10-文档规范.md` | 编写或审查代码注释时 |
| `11-测试规范.md` | 确认测试要求时 |

### `.agents/skills/` - 实践技能

技能文件包含具体落地步骤与示例代码，按需读取：

| 场景 | 技能文件 |
|------|----------|
| 创建提案 | `.agents/skills/create-proposal/SKILL.md` |
| 新增接口 | `.agents/skills/create-api/SKILL.md` |
| 创建/拆分组件 | `.agents/skills/create-component/SKILL.md` |
| 新增页面路由 | `.agents/skills/create-route/SKILL.md` |
| 新增全局状态 | `.agents/skills/create-store/SKILL.md` |
| 编写样式/主题适配 | `.agents/skills/theme-variables/SKILL.md` |

### `.opencode/` - OpenSpec 工作流

OpenSpec 用于管理需求变更的生命周期。

#### 命令

| 命令 | 说明 |
|------|------|
| `/opsx-new` | 创建新需求 |
| `/opsx-apply` | 实现所有任务 |
| `/opsx-apply-frontend` | 只实现前端任务 |
| `/opsx-apply-backend` | 只实现后端任务 |
| `/opsx-verify` | 验证需求实现 |
| `/opsx-archive` | 归档需求 |
| `/opsx-sync` | 同步规格 |

#### 任务标记规范

在 `tasks.md` 中使用标记区分前端和后端任务：

```markdown
- [ ] [frontend] 前端任务描述
- [ ] [backend] 后端任务描述
- [ ] [both] 两端都需要实现的任务
- [ ] 无标记的任务（两端都可能需要）
```

| 标记 | 执行范围 |
|------|----------|
| `[frontend]` | 只在 `/opsx-apply-frontend` 时执行 |
| `[backend]` | 只在 `/opsx-apply-backend` 时执行 |
| `[both]` | 无论前端还是后端都执行 |
| 无标记 | 无论前端还是后端都执行 |

详见：`.opencode/TASK_MARKING.md`

技能索引文件：`.agents/skills/README.md`
