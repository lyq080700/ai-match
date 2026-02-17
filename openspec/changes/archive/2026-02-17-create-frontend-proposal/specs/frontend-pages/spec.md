## ADDED Requirements

### Requirement: 首页开发
系统必须开发首页，展示系统介绍、核心功能入口和推荐内容。

#### Scenario: 首页访问
- **WHEN** 用户访问根路径 /
- **THEN** 显示首页内容，包含导航和核心功能入口

### Requirement: 个人资料页开发
系统必须开发个人资料页面，支持用户查看和编辑个人信息。

#### Scenario: 个人资料查看
- **WHEN** 用户访问 /profile
- **THEN** 显示用户的个人资料信息

#### Scenario: 个人资料编辑
- **WHEN** 用户编辑个人资料并保存
- **THEN** 资料更新成功，显示成功提示

### Requirement: 匹配页面开发
系统必须开发匹配页面，展示推荐对象列表和匹配度评分。

#### Scenario: 匹配列表查看
- **WHEN** 用户访问 /match
- **THEN** 显示推荐对象列表和匹配度

### Requirement: 响应式适配
所有页面必须支持 PC 端和 H5 端响应式显示，使用 Tailwind 响应式断点。

#### Scenario: 移动端适配
- **WHEN** 用户使用手机访问
- **THEN** 页面自动适配移动端布局
