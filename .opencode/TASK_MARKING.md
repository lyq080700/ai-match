# OpenSpec 任务标记规范

## 概述

在使用 OpenSpec 进行需求实现时，可以通过标记来区分前端任务和后端任务。

## 任务标记语法

在 `tasks.md` 文件中使用以下标记：

```markdown
- [ ] [frontend] 前端任务描述
- [ ] [backend] 后端任务描述
- [ ] [both] 两端都需要实现的任务
- [ ] 无标记的任务（两端都可能需要）
```

## 标记说明

| 标记 | 说明 | 执行范围 |
|------|------|----------|
| `[frontend]` | 纯前端任务 | 只在 `/opsx-apply-frontend` 时执行 |
| `[backend]` | 纯后端任务 | 只在 `/opsx-apply-backend` 时执行 |
| `[both]` | 两端都需要 | 无论前端还是后端都执行 |
| 无标记 | 通用任务 | 无论前端还是后端都执行 |

## 示例

```markdown
## Tasks

### 前端任务
- [ ] [frontend] 创建相亲人员列表页面
- [ ] [frontend] 创建人员详情页组件
- [ ] [frontend] 实现匹配结果展示卡片

### 后端任务
- [ ] [backend] 实现相亲人员 CRUD API
- [ ] [backend] 创建匹配算法服务
- [ ] [backend] 设计 MongoDB Schema

### 通用任务
- [ ] [both] 定义前后端数据类型
- [ ] 配置 API 路由
```

## 使用方式

### 只实现前端任务
```
/opsx-apply-frontend <change-name>
```

### 只实现后端任务
```
/opsx-apply-backend <change-name>
```

### 实现所有任务
```
/opsx-apply <change-name>
```

## 关键词识别

除了显式标记外，系统也会通过任务描述中的关键词自动识别：

### 前端关键词
- 前端、web、界面、页面、组件、UI、样式
- React、Next.js、组件、路由、样式
- 前端

### 后端关键词
- 后端、服务端、API、数据库、接口
- NestJS、MongoDB、服务层、数据层
- 后端

## 注意事项

1. **显式标记优先**：如果任务有显式标记，以标记为准
2. **模糊任务默认包含**：没有明确标记的任务，两端都会实现
3. **建议明确标记**：为了更好的任务隔离，建议显式标记每个任务
