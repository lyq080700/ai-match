## ADDED Requirements

### Requirement: API 文档生成
系统 SHALL 自动生成 Swagger API 文档，便于开发者查看和测试接口。

#### Scenario: 访问 API 文档
- **WHEN** 访问 /api/docs
- **THEN** 展示 Swagger UI 界面

#### Scenario: 文档自动更新
- **WHEN** 添加或修改 API 接口
- **THEN** Swagger 文档自动更新，无需手动配置

#### Scenario: 接口分组
- **WHEN** API 文档生成时
- **THEN** 按模块分组展示（Members、Match、Feedback）
