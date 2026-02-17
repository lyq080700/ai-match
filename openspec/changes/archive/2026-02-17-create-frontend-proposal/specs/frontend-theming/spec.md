## ADDED Requirements

### Requirement: 主题变量定义
系统必须使用 CSS 变量定义主题色，包括主色、辅助色、背景色、文字色、边框色等。

#### Scenario: CSS 变量配置
- **WHEN** 应用启动
- **THEN** CSS 变量正确注入到根元素

### Requirement: 暗色/浅色主题切换
系统必须支持暗色和浅色主题切换，切换时无需刷新页面。

#### Scenario: 主题切换
- **WHEN** 用户点击主题切换按钮
- **THEN** 页面立即切换到对应主题，无闪烁

### Requirement: Tailwind 主题配置
Tailwind 配置必须引用 CSS 变量，实现主题色统一管理。

#### Scenario: Tailwind 使用主题色
- **WHEN** 使用 Tailwind 类名设置颜色
- **THEN** 自动使用 CSS 变量中定义的主题色
