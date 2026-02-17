---
name: openspec-apply-backend
description: 实现 OpenSpec change 中的后端任务。当用户只想实现后端功能时使用此技能。
license: MIT
compatibility: Requires openspec CLI.
metadata:
  author: ai-match
  version: "1.0"
---

实现 OpenSpec change 中的后端任务。

**Input**: change 名称，可选 `--target backend` 参数。

**识别后端任务的关键词**：
- 后端、服务端、API、数据库、接口、NestJS、MongoDB
- 后端、后端服务、服务层、数据层
- 提示词中明确说"后端"、"只要后端"、"先做后端"

**Steps**

1. **Select the change**

   If a name is provided, use it. Otherwise:
   - Infer from conversation context if the user mentioned a change
   - Auto-select if only one active exists
   - If ambiguous, use **AskUserQuestion** to let user select

2. **Check status**
   ```bash
   openspec status --change "<name>" --json
   ```

3. **Get tasks from context files**
   
   Read the tasks file (typically `tasks.md`) from the change directory.
   
4. **Filter backend tasks**

   从 tasks 列表中筛选出后端任务：
   - 包含 `[backend]` 标记的任务
   - 不包含 `[frontend]` 标记的任务（除非明确标记为 `[both]`）
   - 描述中包含后端相关关键词的任务

5. **Show filtered tasks**

   显示筛选后的后端任务列表：
   ```
   ## 后端任务 (共 N 个)

   - [ ] [backend] 任务1
   - [ ] [backend] 任务2
   ```

6. **Implement backend tasks**

   只执行标记为 `[backend]` 的任务，跳过前端任务。

   对于每个待执行任务：
   - 显示正在执行的任务
   - 进行代码修改
   - 完成后标记: `- [ ]` → `- [x]`

**Output**

```
## 实现后端任务: <change-name>

### 后端任务进度: N/M

正在执行: [backend] 任务描述
[代码实现...]
✓ 任务完成
```

**Guardrails**
- 只实现后端任务，跳过前端任务
- 如果任务不明确属于前端或后端，默认包含（可能需要两端配合）
- 保持代码修改最小化和聚焦
