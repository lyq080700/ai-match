## Context

后端服务已有基础框架（NestJS + MongoDB），包含会员管理、匹配算法、反馈模块。本次需要添加生产环境所需的配套设施。

**当前状态：**
- 已有 Members、Match、Feedback 三个模块
- 已有基础 DTO 验证
- 缺少缓存、认证、日志、API 文档

## Goals / Non-Goals

**Goals:**
- 集成 Redis 缓存匹配结果
- 添加 JWT 认证 Guard
- 集成 Swagger API 文档
- 添加 Winston 日志
- 添加全局错误拦截

**Non-Goals:**
- 不实现复杂的 RBAC 权限管理
- 不实现短信验证码登录（简化版手机号验证）
- 不实现 WebSocket 实时推送

## Decisions

### 1. Redis 缓存策略

- 使用 ioredis 客户端
- 匹配结果缓存 24 小时
- 使用 Key-Value 模式：`match:result:{memberId}`

**替代方案**：使用 MongoDB 缓存 → 决策使用 Redis，性能更高

### 2. 认证方案

- 使用 JWT Token
- 简单手机号验证（模拟）
- 使用 @nestjs/jwt 和 @nestjs/passport

**替代方案**：OAuth2 → 决策不使用，简化版手机号验证足够

### 3. 日志方案

- 使用 Winston
- 同时输出到控制台和文件
- 分离 access log 和 error log

**替代方案**：使用 NestJS 内置 Logger → 决策使用 Winston，生产环境更完善

### 4. API 文档

- 使用 @nestjs/swagger
- 使用 swagger-ui-express
- 文档路径：/api/docs

## Risks / Trade-offs

- [风险] Redis 连接失败 → 降级到直接查 MongoDB
- [风险] JWT Token 泄露 → 短期 token + https
- [权衡] 简化认证 vs 安全性 → 机构内部使用，简化版可接受

## Migration Plan

1. 安装依赖包
2. 创建缓存服务
3. 创建认证模块
4. 添加 Swagger 配置
5. 添加日志中间件
6. 添加全局错误拦截
7. 测试各模块
