## 1. 后端 - 数据模型

- [x] 1.1 创建 Member Schema（姓名、年龄、性别、学历、年收入、身高、照片、兴趣爱好、择偶要求）
- [x] 1.2 创建 Match Schema（会员ID、目标会员ID、匹配分数、状态、创建时间）
- [x] 1.3 创建 Feedback Schema（匹配ID、反馈结果、评分、备注、创建时间）
- [x] 1.4 添加软删除支持（isDeleted 字段）

## 2. 后端 - 会员管理 API

- [x] 2.1 实现 POST /api/members 新增会员接口
- [x] 2.2 实现 GET /api/members 会员列表接口（支持分页、搜索）
- [x] 2.3 实现 GET /api/members/:id 获取单个会员详情
- [x] 2.4 实现 PUT /api/members/:id 更新会员信息
- [x] 2.5 实现 DELETE /api/members/:id 软删除会员
- [x] 2.6 添加 class-validator DTO 验证

## 3. 后端 - 匹配算法服务

- [x] 3.1 实现匹配度计算函数（年龄、学历、年收入、兴趣权重分配）
- [x] 3.2 实现匈牙利算法求最优匹配对
- [x] 3.3 实现匹配结果缓存（Redis）
- [x] 3.4 实现 POST /api/match 计算最优匹配接口

## 4. 后端 - 反馈服务

- [x] 4.1 实现 POST /api/feedback 提交反馈接口
- [x] 4.2 实现基于反馈重算匹配的逻辑
- [x] 4.3 实现 GET /api/match/history 匹配历史查询

## 5. 前端 - 类型定义

- [x] 5.1 在 web/types/api.ts 添加 Member、Match、Feedback 类型
- [x] 5.2 在 web/api/ 封装会员相关 API 函数
- [x] 5.3 在 web/api/ 封装匹配相关 API 函数

## 6. 前端 - 会员管理页面

- [x] 6.1 创建 web/app/admin/members/page.tsx 会员列表页
- [x] 6.2 创建 web/app/admin/members/[id]/page.tsx 会员详情/编辑页
- [x] 6.3 创建 web/app/admin/members/new/page.tsx 新增会员页
- [x] 6.4 实现会员表单组件（照片上传、兴趣爱好标签选择）

## 7. 前端 - 匹配管理页面

- [x] 7.1 创建 web/app/admin/match/page.tsx 匹配管理页
- [x] 7.2 实现匹配结果展示组件
- [x] 7.3 创建 web/app/admin/feedback/page.tsx 反馈录入页

## 8. 测试与优化

- [ ] 8.1 编写后端单元测试（匹配算法、API）
- [ ] 8.2 前端组件集成测试
- [ ] 8.3 性能优化（分页、缓存）
