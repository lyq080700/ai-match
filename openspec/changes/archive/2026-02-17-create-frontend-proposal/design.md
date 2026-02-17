## Context

婚恋匹配系统前端项目需要基于 Next.js 14+ App Router 建立标准化的项目架构。当前项目处于初始阶段，需要定义完整的目录结构、技术栈规范和开发流程。

技术栈约束：
- Next.js 14+ (App Router)
- TypeScript 5.x
- 样式: SCSS Modules + Tailwind CSS + classnames
- UI组件: shadcn/ui @latest (基于 Radix UI)
- 状态管理: Zustand (客户端) + React Query (服务端)
- HTTP: axios
- 工具库: lodash-es 4.17.21, dayjs 1.11.19
- 部署: Vercel
- 适配: PC + H5 响应式

## Goals / Non-Goals

**Goals:**
- 建立清晰的目录结构和文件命名规范
- 定义统一的代码风格和最佳实践
- 实现响应式布局支持 PC 和 H5
- 搭建可复用的组件库和主题系统
- 配置高效的开发和构建流程

**Non-Goals:**
- 不包含后端 API 实现
- 不包含数据库设计
- 不包含用户认证功能的完整实现
- 不包含生产环境的 CI/CD 配置

## Decisions

### 1. 目录结构采用 Feature-Based 架构

**Decision:** 使用 feature-based 目录结构，每个业务模块拥有独立的文件夹。

**Alternatives Considered:**
- Layer-based (components/hooks/services/pages) - 不适合业务复杂度增长
- Component-based - 难以维护共享逻辑

**Rationale:** Feature-based 架构便于代码分割和团队协作，每个功能模块内聚性强，易于扩展和维护。

### 2. 路由采用 Next.js App Router 懒加载

**Decision:** 使用 Next.js App Router 的 layout 和 loading 机制实现路由级懒加载。

**Alternatives Considered:**
- 全部预加载 - 首屏加载时间过长
- 手动代码分割 - 增加开发负担

**Rationale:** App Router 原生支持路由级代码分割，配合 React Suspense 实现流畅的用户体验。

### 3. 状态管理采用 Zustand + React Query

**Decision:** 客户端状态使用 Zustand，服务端状态使用 React Query。

**Alternatives Considered:**
- 单一 Redux - 过于笨重
- 单一 Context API - 性能瓶颈

**Rationale:** Zustand 轻量且 TS 友好，React Query 专为服务端状态设计，两者职责清晰。

### 4. 样式方案混合使用 SCSS Modules + Tailwind CSS

**Decision:** 复杂布局使用 Tailwind CSS，组件样式使用 SCSS Modules。

**Alternatives Considered:**
- 纯 Tailwind - 组件样式难以复用
- 纯 SCSS - 响应式开发效率低

**Rationale:** 取长补短，Tailwind 加速布局开发，SCSS Modules 保证组件样式封装。

### 5. UI 组件使用 shadcn/ui

**Decision:** 基于 shadcn/ui 构建组件库，按需引入并深度定制。

**Alternatives Considered:**
- 纯 Radix UI - 需要大量基础工作
- Ant Design - 定制成本高，体积大

**Rationale:** shadcn/ui 基于 Radix UI 提供无样式基础组件，可完全控制源码，定制灵活且体积可控。

### 6. 主题系统使用 CSS Variables + Tailwind

**Decision:** 使用 CSS 变量定义主题色，Tailwind 配置引用这些变量。

**Alternatives Considered:**
- CSS-in-JS - SSR 支持不完善
- 纯 Tailwind 主题 - 动态切换成本高

**Rationale:** CSS 变量支持运行时主题切换，结合 Tailwind 实现一致的暗色/浅色主题。

## Risks / Trade-offs

- **多端适配复杂度** → 使用 Tailwind 响应式断点统一管理，PC 和 H5 共用组件
- **组件定制与更新冲突** → shadcn/ui 组件复制到项目源码，便于定制但不跟随官方更新
- **状态管理复杂度** → 明确 Zustand 和 React Query 的职责边界，避免重复状态
- **首屏性能** → 路由级懒加载 + 图片优化 + 骨架屏
