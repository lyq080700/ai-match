---
name: openspec-apply-frontend
description: 实现 OpenSpec change 中的前端任务。当用户只想实现前端功能时使用此技能。
license: MIT
compatibility: Requires openspec CLI.
metadata:
  author: ai-match
  version: "1.0"
---

实现 OpenSpec change 中的前端任务。

**Input**: change 名称，可选 `--target frontend` 参数。

**识别前端任务的关键词**：
- 前端、web、界面、页面、组件、UI、样式、前端
- React、Next.js、组件、页面、路由
- 提示词中明确说"前端"、"只要前端"、"先做前端"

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
   
4. **Filter frontend tasks**

   从 tasks 列表中筛选出前端任务：
   - 包含 `[frontend]` 标记的任务
   - 不包含 `[backend]` 标记的任务（除非明确标记为 `[both]`）
   - 描述中包含前端相关关键词的任务

5. **Show filtered tasks**

   显示筛选后的前端任务列表：
   ```
   ## 前端任务 (共 N 个)

   - [ ] [frontend] 任务1
   - [ ] [frontend] 任务2
   ```

6. **Implement frontend tasks**

   只执行标记为 `[frontend]` 的任务，跳过后端任务。

   对于每个待执行任务：
   - 显示正在执行的任务
   - 进行代码修改
   - 完成后标记: `- [ ]` → `- [x]`

**Output**

```
## 实现前端任务: <change-name>

### 前端任务进度: N/M

正在执行: [frontend] 任务描述
[代码实现...]
✓ 任务完成
```

**Guardrails**
- 只实现前端任务，跳过后端任务
- 如果任务不明确属于前端或后端，默认包含（可能需要两端配合）
- 保持代码修改最小化和聚焦
