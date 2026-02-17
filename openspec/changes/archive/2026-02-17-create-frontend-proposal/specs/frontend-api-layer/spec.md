## ADDED Requirements

### Requirement: HTTP 请求封装
系统必须封装统一的 HTTP 请求方法，支持请求拦截、响应拦截、错误处理和请求取消。

#### Scenario: GET 请求
- **WHEN** 发起 GET 请求
- **THEN** 返回类型化的 Promise，包含数据或错误

#### Scenario: 请求拦截
- **WHEN** 发起任何 HTTP 请求
- **THEN** 自动添加认证 Token 到请求头

### Requirement: API 类型定义
所有 API 请求和响应必须使用 TypeScript 进行类型定义，建立 types/api/ 目录存放接口类型。

#### Scenario: API 类型使用
- **WHEN** 调用 API 接口
- **THEN** 输入参数和返回值都有完整的 TypeScript 类型

### Request: 错误处理
HTTP 请求必须统一处理网络错误、服务端错误和业务错误，提供友好的错误提示。

#### Scenario: 请求错误提示
- **WHEN** API 请求失败
- **THEN** 显示对应的错误信息给用户
