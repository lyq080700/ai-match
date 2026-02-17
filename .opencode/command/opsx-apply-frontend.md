---
description: 实现 OpenSpec change 中的前端任务 (Experimental)
---

实现 OpenSpec change 中的前端任务。

**Input**: change 名称。可自动识别用户意图为前端任务。

**识别逻辑**:
- 用户提示词中包含"前端"、"web"、"界面"、"页面"、"组件"等关键词
- 用户明确说"只要前端"、"先做前端"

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

3. **Get tasks**
   
   Read the tasks file from the change directory.
   
4. **Filter frontend tasks**

   筛选 `[frontend]` 标记的任务：
   - 包含 `[frontend]` 标记
   - 不包含 `[backend]` 标记
   - 包含前端关键词（页面、组件、UI、样式等）

5. **Show and execute**

   显示筛选后的任务并逐个执行：
   ```
   ## 前端任务 (共 N 个)

   - [ ] [frontend] 任务1
   - [ ] [frontend] 任务2
   ```

**Output**

```
## 实现前端任务: <change-name>

### 前端任务进度: N/M

正在执行: [frontend] 任务描述
✓ 任务完成
```

**Guardrails**
- 只实现前端任务，跳过后端任务
- 需要两端配合的任务默认包含
