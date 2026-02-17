## Why

目前项目缺少完整的前端开发规范和项目结构定义。为了高效开发婚恋匹配系统，需要基于 Next.js 14+ App Router、TypeScript、shadcn/ui、Zustand 等技术栈建立标准化的前端项目架构，确保开发流程的一致性和代码质量。

## What Changes

- 创建前端项目目录结构和基础配置文件
- 定义前端技术栈规范（Next.js 14+、TypeScript、样式方案、组件库）
- 设计页面路由结构和懒加载策略
- 制定状态管理、API 请求、工具函数的规范
- 定义 UI 组件使用规范和主题变量系统

## Capabilities

### New Capabilities
- `frontend-project-setup`: 前端项目初始化和目录结构规范
- `frontend-routing`: 页面路由设计和懒加载实现
- `frontend-state-management`: Zustand 状态管理和持久化策略
- `frontend-api-layer`: HTTP 请求封装和 API 类型定义
- `frontend-component-library`: shadcn/ui 组件使用规范和自定义组件开发
- `frontend-theming`: 主题变量系统和暗色/浅色主题切换
- `frontend-pages`: 核心页面开发（首页、个人资料、匹配、聊天等）

### Modified Capabilities
- 无

## Impact

- 新增 `web/` 目录作为前端项目根目录
- 影响前端开发团队的代码规范和开发流程
- 为后续功能开发提供基础设施
