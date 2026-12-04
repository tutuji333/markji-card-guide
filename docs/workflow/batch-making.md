# 📦 批量制卡与导入

如果你要一次性制作或修改几百上千张卡片，**现在最省时省心的做法已经不是手工折腾表格了，而是直接交给 AI 智能体（Agent）+ 开放 API 全自动处理**！

下面的网页端批量导入与 Excel 方法，大多是 AI 普及之前的传统手段，适合**暂未开通专业版**或**已有规整表格**时作为备选。

## 1. 批量方案对比

| 批量场景 | 推荐方式 | 说明 |
| --- | --- | --- |
| **大批量新建 / 批量改格式（首选）** | 🤖 **AI 智能体 + OpenAPI** | 最推荐！用 [DeepSeek Harness / WorkBuddy / 豆包](/workflow/ai-prompts) 直连开放 API，全自动建卡、改格式、补图补音 |
| **未开专业版：批量整理文本导入** | 📝 **AI 转 TXT + 网页端导入** | 先让 AI 整理成规范文本，再通过网页端「批量制卡 → 从文本导入」一次性导入 |
| **已有规整题库表格（传统方式）** | 📊 **Excel 拼接 + 网页端导入** | 适合结构极其固定的单词/问答表（AI 出现前的传统工作流） |

## 2. 首选方案：直接用 AI + OpenAPI 建卡与修改

无论是从零把几百页 PDF 做成牌组，还是对**已经建好的几百张旧卡统一批量改排版、补解析、修错别字**，目前效率最高的方法都是**开通专业版后，让 AI Agent 直接通过开放 API 操作牌组**：

- 0 基础上手教程 👉 **[🤖 0 门槛 AI 制卡](/workflow/ai-prompts)**
- 开发者接口规范 👉 **[🔌 OpenAPI 写卡规范](/templates/openapi-and-ai)**

::: tip 批量大改前的安全习惯
在让 AI 通过 OpenAPI 对大型牌组做批量修改前，建议先让它改 **3～5 张测试卡**（或在测试牌组试跑），确认手机与网页端显示都满意后再全量执行。
:::

## 3. 传统备选：网页端批量制卡与 Excel

如果你暂时没有开通专业版（无法使用开放 API），可以继续使用以下传统方法：

- **AI 预处理再导入**：先让 AI 在外部把资料整理成带 `---` 和卡片分隔符的纯文本（[topic 515](https://markji.discourse.group/t/topic/515)），再复制到网页端「批量制卡 → 从文本导入」。
- **Excel 拼卡工作流**：适合问答卡、单词卡等规则清楚的内容（[topic 655](https://markji.discourse.group/t/topic/655)）。
- **网页端简单模式 vs 专业模式**（[topic 414](https://markji.discourse.group/t/topic/414)、[topic 421](https://markji.discourse.group/t/topic/421)）：
  - **简单模式**：适合快速导入一批基础卡片；
  - **专业模式**：偏向定位与检查辅助，但不是完全双向同步联动编辑器。

::: warning 文本批量导入的章节合并逻辑（[topic 601](https://markji.discourse.group/t/topic/601)）
使用文本批量导入时，**若目标章节导入前已存在，同名内容会自动合并**；若导入前章节不存在，即使文本里出现多个同名章节标题，系统也会**新建多个同名章节**。
:::

## 参考帖子

- [使用答疑：制卡时如何实现批量编辑](https://markji.discourse.group/t/topic/515)
- [请求互助：批量制卡中专业与简单的区别](https://markji.discourse.group/t/topic/414)
- [请求互助：批量制卡中专业模式的用法](https://markji.discourse.group/t/topic/421)
- [分享交流：关于批量制卡的一些方法 excel](https://markji.discourse.group/t/topic/655)
- [异常反馈：文本批量导入创建章节逻辑](https://markji.discourse.group/t/topic/601)
