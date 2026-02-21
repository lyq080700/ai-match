## Why

传统相亲机构依赖人工匹配，效率低下且难以保证匹配质量。随着相亲人数增加，人工筛选已无法满足需求。需要构建一套智能化的相亲人员管理+AI匹配系统，帮助机构提升配对成功率和工作效率。

## What Changes

- 新增相亲人员信息录入模块（姓名、年龄、学历、年收入、身高、照片、兴趣爱好、择偶要求等）
- 新增 AI 匹配度评分系统（基于年龄、学历、年收入、兴趣爱好等维度计算匹配分数）
- 新增最优匹配对计算功能（计算所有组合的匹配得分，返回最优配对）
- 新增相亲结果反馈功能（根据见面聊天情况调整匹配得分，重新计算）
- 新增相亲人员管理后台（机构工作人员使用）

## Capabilities

### New Capabilities

- `member-entry`: 相亲人员信息录入与管理
- `ai-matching`: AI 匹配度评分与最优匹配计算
- `feedback-loop`: 相亲结果反馈与分数重算

### Modified Capabilities

（无）

## Impact

- 前端：新增 `web/app/admin/` 管理后台页面
- 后端：新增 `/api/members`, `/api/match`, `/api/feedback` 接口
- 数据库：新增 Member, Match, Feedback Collection
