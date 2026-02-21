## ADDED Requirements

### Requirement: 全局错误拦截
系统 SHALL 捕获所有未处理的异常，统一返回格式化错误响应。

#### Scenario: HTTP 异常
- **WHEN** 抛出 NestJS HttpException
- **THEN** 返回对应状态码和错误消息

#### Scenario: 服务器异常
- **WHEN** 发生未捕获的服务器错误
- **THEN** 返回 500 状态码，记录日志，不暴露内部错误详情

#### Scenario: 参数校验失败
- **WHEN** DTO 验证失败
- **THEN** 返回 400 状态码，列出具体校验错误信息
