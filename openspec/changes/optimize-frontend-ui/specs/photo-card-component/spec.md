## ADDED Requirements

### Requirement: 照片卡片组件
系统必须提供照片卡片组件，支持图片展示和悬浮信息。

#### Scenario: 卡片图片展示
- **WHEN** 卡片渲染
- **THEN** 显示图片，图片使用 Next.js Image 优化

#### Scenario: 悬浮信息层
- **WHEN** 鼠标悬停在卡片上
- **THEN** 显示覆盖层，包含用户信息和操作按钮

#### Scenario: 点击交互
- **WHEN** 点击卡片
- **THEN** 跳转到用户详情页或打开详情弹窗
