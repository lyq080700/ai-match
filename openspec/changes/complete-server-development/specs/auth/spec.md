## ADDED Requirements

### Requirement: JWT 认证
系统 SHALL 使用 JWT Token 进行身份验证，保护 API 接口。

#### Scenario: 登录成功
- **WHEN** 用户使用有效手机号登录
- **THEN** 返回 JWT Token，有效期 7 天

#### Scenario: 访问受保护接口
- **WHEN** 携带有效 Token 访问受保护接口
- **THEN** 允许访问，返回请求数据

#### Scenario: Token 无效或过期
- **WHEN** 使用无效或过期 Token 访问接口
- **THEN** 返回 401 状态码，提示重新登录
