## Context

当前前端项目已完成基础搭建，但页面设计较为简单，视觉体验有待提升。需要参考 Unsplash 网站的设计风格，优化婚恋匹配系统的 UI/UX。

技术栈约束：
- Next.js 14+ (App Router)
- TypeScript 5.x
- 样式: Tailwind CSS + CSS Modules
- UI组件: shadcn/ui
- 动画: CSS transitions + Framer Motion

## Goals / Non-Goals

**Goals:**
- 实现类似 Unsplash 的瀑布流/网格布局
- 优化卡片组件的视觉设计和交互体验
- 添加平滑的页面过渡动画
- 提升移动端用户体验
- 统一全局设计语言

**Non-Goals:**
- 不改变现有业务逻辑
- 不修改后端 API 接口
- 不引入新的状态管理方案

## Decisions

### 1. 布局方案: CSS Grid + Masonry

**Decision:** 使用纯 CSS 实现瀑布流，结合 CSS Grid 实现响应式布局。

**Alternatives Considered:**
- JavaScript Masonry 库 - 增加依赖，影响性能
- CSS Multi-column - 列顺序不符合视觉习惯

**Rationale:** 纯 CSS 方案性能好，维护简单，配合 CSS Grid 可以实现完美的响应式布局。

### 2. 动画方案: Framer Motion

**Decision:** 使用 Framer Motion 实现平滑过渡动画。

**Alternatives Considered:**
- 纯 CSS 动画 - 复杂交互难以实现
- React Spring - 功能类似，Framer Motion 更流行

**Rationale:** Framer Motion 与 React 深度集成，API 友好，社区活跃。

### 3. 图片加载: Next.js Image + Blur Placeholder

**Decision:** 使用 Next.js Image 组件配合模糊占位图。

**Alternatives Considered:**
- 普通 img 标签 - 缺少优化
- 第三方图片服务 - 增加成本

**Rationale:** Next.js Image 提供自动优化、懒加载、blur placeholder 等功能。

### 4. 卡片设计: 悬浮信息层

**Decision:** 卡片默认只显示图片，hover 时显示详细信息。

**Alternatives Considered:**
- 始终显示信息 - 视觉杂乱
- 点击后显示 - 交互成本高

**Rationale:** 参考 Unsplash，简洁的图片展示更吸引用户，hover 显示信息提供必要的上下文。

## Risks / Trade-offs

- **图片加载性能** → 使用 Next.js Image 优化 + 懒加载
- **布局兼容性** → 使用 CSS Grid fallback
- **动画性能** → 使用 CSS transform，避免 layout shift
- **移动端 hover** → 使用 touch 事件替代 hover

## Migration Plan

1. 安装 Framer Motion 依赖
2. 创建通用布局组件（MasonryGrid, PhotoCard）
3. 重构现有页面使用新组件
4. 添加页面过渡动画
5. 测试响应式布局和动画效果
