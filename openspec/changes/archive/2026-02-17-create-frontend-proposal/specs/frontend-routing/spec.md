## ADDED Requirements

### Requirement: 路由结构设计
系统必须使用 Next.js App Router 的文件路由约定，所有页面位于 app/ 目录下，动态路由使用 [id] 文件夹命名规范。

#### Scenario: 静态路由访问
- **WHEN** 用户访问 /profile
- **THEN** 渲染 app/profile/page.tsx 组件

#### Scenario: 动态路由访问
- **WHEN** 用户访问 /match/123
- **THEN** 渲染 app/match/[id]/page.tsx 组件，id 参数为 123

### Requirement: 懒加载实现
页面必须使用 React.lazy 和 Suspense 实现路由级代码分割，首页和核心功能页面优先加载，非核心页面延迟加载。

#### Scenario: 懒加载路由
- **WHEN** 用户访问非核心页面
- **THEN** 该页面的代码在需要时才下载

### Requirement: 布局系统
系统必须提供根布局 app/layout.tsx，包含 HTML 结构、Meta 标签、全局 Provider，且支持嵌套布局。

#### Scenario: 根布局渲染
- **WHEN** 应用启动
- **THEN** 根布局包裹所有页面，提供全局样式和状态
