## ADDED Requirements

### Requirement: 目录结构规范
前端项目必须采用 feature-based 目录结构，根目录为 web/，包含 app/（页面）、components/（公共组件）、hooks/（自定义 Hooks）、stores/（Zustand stores）、services/（API 服务）、utils/（工具函数）、types/（类型定义）、styles/（全局样式）等目录。

#### Scenario: 目录结构创建
- **WHEN** 初始化前端项目
- **THEN** 自动创建符合规范的目录结构

### Requirement: 配置文件规范
项目根目录必须包含 tsconfig.json、next.config.js、tailwind.config.ts、postcss.config.js 等配置文件，且配置符合团队规范。

#### Scenario: 配置文件验证
- **WHEN** 运行项目
- **THEN** 配置文件正确加载，无报错
