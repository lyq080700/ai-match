## ADDED Requirements

### Requirement: shadcn/ui 组件使用
系统必须使用 shadcn/ui 提供的无样式基础组件，按需引入并根据设计规范进行定制。

#### Scenario: 组件引入
- **WHEN** 需要使用 UI 组件
- **THEN** 从 @/components/ui/ 目录引入对应的 shadcn/ui 组件

### Requirement: 自定义组件开发
对于业务特定的组件，必须在 components/ 目录下创建，使用 TypeScript 和 SCSS Modules 或 Tailwind。

#### Scenario: 业务组件创建
- **WHEN** 需要创建业务特定组件
- **THEN** 在对应 feature 目录下创建，保持组件内聚性

### Requirement: 组件文档
公共组件必须编写使用文档，说明 props、用法示例和注意事项。

#### Scenario: 组件文档可访问
- **WHEN** 其他开发者需要使用组件
- **THEN** 可以查看组件文档了解用法
