## Context

本项目为相亲机构构建智能匹配系统，需要实现三个核心能力：会员信息管理、AI匹配算法、反馈优化机制。

**当前状态：**
- 已有基础前端页面（profile、match）
- 后端服务使用 NestJS + MongoDB
- 使用 Next.js 14 App Router

**约束：**
- 需要支持 PC + H5 响应式
- 机构工作人员使用管理后台
- 需保证数据隐私和安全

## Goals / Non-Goals

**Goals:**
- 实现相亲人员信息录入、编辑、查询、删除
- 实现基于年龄、学历、年收入、兴趣爱好的匹配度评分算法
- 实现最优匹配对计算（全局最优而非局部最优）
- 实现相亲结果反馈与分数重算

**Non-Goals:**
- 不实现用户自主注册（机构录入模式）
- 不实现即时通讯功能
- 不实现支付流程

## Decisions

### 1. 前端架构

- 使用 Next.js 14 App Router + TypeScript
- 使用 Zustand 管理全局状态（相亲人员列表、匹配结果）
- 使用 React Query 管理服务端状态
- UI 组件使用 shadcn/ui

**替代方案考虑：** 使用 Redux → 决策不使用，Zustand 更轻量且足够

### 2. 后端架构

- NestJS + Mongoose
- 使用 DTO 进行请求验证
- 使用 Pipeline 进行复杂查询

**替代方案考虑：** 使用 Prisma → 决策不使用，团队熟悉 Mongoose

### 3. 匹配算法

- 匹配分数 = 年龄匹配度(30%) + 学历匹配度(20%) + 年收入匹配度(25%) + 兴趣爱好匹配度(25%)
- 使用匈牙利算法找全局最优配对
- 匹配结果缓存到 Redis，24小时过期

**替代方案考虑：** 贪心算法 → 决策不使用，可能陷入局部最优

### 4. 数据模型

- Member: 会员基本信息
- Match: 匹配结果记录
- Feedback: 相亲反馈记录

### 5. API 设计

- RESTful 风格
- `/api/members` - 会员 CRUD
- `/api/members/:id/match` - 获取匹配结果
- `/api/match/recalculate` - 重新计算匹配

## Risks / Trade-offs

- [风险] 匹配算法复杂度 O(n³) →  Mitigation: 限制单次匹配人数，引入分页
- [风险] Redis 不可用时降级 →  Mitigation: 降级到直接查询 MongoDB
- [权衡] 实时性 vs 性能 →  采用异步匹配，结果通过 WebSocket/轮询推送

## Migration Plan

1. 先创建数据库 Collection
2. 开发会员管理 API
3. 开发匹配算法服务
4. 开发前端管理页面
5. 逐步迁移现有数据
