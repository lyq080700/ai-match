## Why

后端服务已有基础框架和核心业务逻辑，但缺少错误处理、日志记录、Redis 缓存集成、单元测试等生产环境必需的组件。需要完善服务端功能以满足生产环境部署要求。

## What Changes

- 添加 Redis 缓存集成（匹配结果缓存、会话管理）
- 添加全局错误拦截和日志记录
- 添加 API 接口文档（Swagger）
- 添加请求参数校验和响应格式化中间件
- 添加会员登录认证模块
- 添加操作日志记录
- 完善单元测试覆盖
- 添加环境配置管理

## Capabilities

### New Capabilities

- `redis-cache`: Redis 缓存管理
- `error-handling`: 全局错误处理和日志
- `api-docs`: Swagger API 文档
- `auth`: 会员登录认证
- `logging`: 操作日志记录

### Modified Capabilities

（无）

## Impact

- 后端：新增中间件、Guard、Decorator
- 依赖：新增 @nestjs/swagger、ioredis、winston
- 配置：新增 .env 环境配置
