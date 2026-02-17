---
alwaysApply: false
description: 项目的 API 规范，包括前端 API 调用、NestJS 后端接口规范、函数命名约定、错误处理原则。当新增或修改接口时读取此规则。
---

# API 规范

## 前端 API 调用规范

### 请求封装

- 使用 `src/lib/axios.ts` 封装的 axios 实例进行请求
- 所有接口集中在 `src/lib/api/<Name>.ts` 文件中
- 使用 TS 类型定义 Params/Body/Response，放在 `src/types/<Name>.ts` 下

### 接口函数命名（NON-NEGOTIABLE）

| 操作 | 命名规则 | 示例 |
|---|----|---|
| 获取列表 | getXxxList | `getCandidateList` |
| 获取详情 | getXxxDetail | `getCandidateDetail` |
| 创建 | createXxx | `createCandidate` |
| 更新 | updateXxx | `updateCandidate` |
| 删除 | deleteXxx | `deleteCandidate` |
| 匹配 | matchXxx | `matchCandidates` |

**禁止**使用 `fetch` 前缀或匈牙利命名法。

### 接口错误处理

- axios 拦截器统一处理错误码映射提示
- 业务代码只需处理成功逻辑
- 前端表单验证错误和业务逻辑检查错误可以保留
- 成功提示可以保留（业务逻辑的成功反馈）

## NestJS 后端 API 规范

### 目录结构

```
server/src/modules/<module>/
├── dto/
│   ├── create-<module>.dto.ts
│   ├── update-<module>.dto.ts
│   └── index.ts
├── schemas/
│   └── <module>.schema.ts
├── <module>.controller.ts
├── <module>.service.ts
├── <module>.module.ts
└── interfaces/
    └── index.ts
```

### RESTful 规范

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/candidates | 获取相亲人员列表 |
| GET | /api/candidates/:id | 获取单个相亲人员详情 |
| POST | /api/candidates | 创建相亲人员 |
| PATCH | /api/candidates/:id | 更新相亲人员 |
| DELETE | /api/candidates/:id | 删除相亲人员 |
| POST | /api/matching/match | 执行匹配 |
| POST | /api/matching/optimize | 优化匹配得分 |

### DTO 规范

- 使用 `class-validator` 进行参数校验
- 使用 `class-transformer` 进行 DTO 转换
- 所有 DTO 必须有清晰的类型定义

### 错误处理

- 使用 NestJS 内置异常过滤器
- 自定义异常继承 `HttpException`
- 全局错误响应格式统一
