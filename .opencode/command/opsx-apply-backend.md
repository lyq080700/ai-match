---
description: 实现 OpenSpec change 中的后端任务 (Experimental)
---

实现 OpenSpec change 中的后端任务。

**Input**: change 名称。可自动识别用户意图为后端任务。

**识别逻辑**:
- 用户提示词中包含"后端"、"服务端"、"API"、"数据库"、"NestJS"等关键词
- 用户明确说"只要后端"、"先做后端"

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
   
4. **Filter backend tasks**

   筛选 `[backend]` 标记的任务：
   - 包含 `[backend]` 标记
   - 不包含 `[frontend]` 标记
   - 包含后端关键词（API、服务端、数据库、NestJS 等）

5. **Show and execute**

   显示筛选后的任务并逐个执行：
   ```
   ## 后端任务 (共 N 个)

   - [ ] [backend] 任务1
   - [ ] [backend] 任务2
   ```

**Output**

```
## 实现后端任务: <change-name>

### 后端任务进度: N/M

正在执行: [backend] 任务描述
✓ 任务完成
```

**Guardrails**
- 只实现后端任务，跳过前端任务
- 需要两端配合的任务默认包含
