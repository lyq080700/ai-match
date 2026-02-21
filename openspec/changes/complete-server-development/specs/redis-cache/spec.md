## ADDED Requirements

### Requirement: 匹配结果缓存
系统 SHALL 将匹配结果缓存到 Redis，提升查询性能。

#### Scenario: 缓存命中
- **WHEN** 查询匹配结果时
- **THEN** 如果 Redis 存在缓存，直接返回缓存数据

#### Scenario: 缓存未命中
- **WHEN** 查询匹配结果时
- **THEN** 如果无缓存，计算后存入 Redis 并返回，缓存有效期 24 小时

#### Scenario: 缓存失效
- **WHEN** 提交新反馈后
- **THEN** 系统自动清除相关缓存，强制重新计算
