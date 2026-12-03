# 🤖 0 门槛 AI 制卡

面对几百页 PDF 教材、一摞考研错题或者几百个生词，完全没必要手动一张张敲卡片！

::: warning 先搞懂一件事：Agent（智能体）和 Chatbot（普通聊天网页）不一样！
很多同学把 Markji 的 API Key 发给网页版 ChatGPT 或 DeepSeek，结果发现它根本连不上、每次新开窗口都要重配——这不是你操作错了，而是选错了工具类型（详见官方答疑 [topic 1282](https://markji.discourse.group/t/topic/1282)）：

- **Agent（能直接“干活”的智能体）**：如 **DeepSeek Harness**、**腾讯 WorkBuddy**、**豆包（办公任务 Turbo / 桌面版）**、**OpenAI Codex**。它们可以稳定调用开放 API，**直接读取你的牌组、批量建卡、改卡、传图配音**，全自动完成。
- **Chatbot（普通聊天网页）**：如 **ChatGPT 网页版、DeepSeek 网页版、Kimi**。它们只适合对话和**帮你把资料改写成 Markji 文本**，受运行环境限制**无法稳定直连 API**。用它们时请直接生成文本，再由你自己复制导入，**不要把 API Key 发给普通聊天网页期待自动建卡**。
:::

无论你**有没有开通专业版会员**，都可以按下面表格选最适合自己的方案（也可以在 Markji App 里点底部 **【我的】→ 左上角【发现】** 查看官方收录的 AI 助手入口）：

| 方案 | 工具类型 | 适合人群 | 是否需要专业版 | 核心入口 |
| --- | --- | --- | --- | --- |
| **方案一：腾讯 WorkBuddy** | **Agent 智能体** | **0 基础新手首选**，开箱即用 | 非会员可导出 TXT；会员可直连 API | [原帖教程（topic 1137）](https://markji.discourse.group/t/topic/1137) · [官方视频 002 期](https://www.bilibili.com/video/BV1vAgY61EMn) |
| **方案二：豆包 / Codex** | **Agent 智能体** | 习惯用豆包（手机拍错题）或 OpenAI Codex | 非会员可转文本导入；会员可直连 API | [原帖教程（topic 871）](https://markji.discourse.group/t/topic/871) · [官方视频 001 期](https://www.bilibili.com/video/BV1WdKp6RE71/) |
| **方案三：纯文本提示词** | **Chatbot 聊天网页** | 只想用 DeepSeek / ChatGPT 网页版**生成文本后手动导入** | 不需要（不走 API） | 见本页下方第 3 节 |

## 1. WorkBuddy 制卡助手

这是社区整理、官方推荐的开箱即用制卡 Skill（详见 [topic 1137](https://markji.discourse.group/t/topic/1137)），内置了 **8 大卡片模板**（单选、多选、公式选择、成语、英语单词、问答、填空、不挖空），支持直接扔给它 **文本、PDF、截图、拍照、网页、Word** 一键转卡。

### 添加方式
1. **直达链接**（需安装 WorkBuddy 客户端）：点击 [WorkBuddy Markji Skill 传送门](https://www.workbuddy.cn/share/asset?shareCode=j7HqxisM1Sil09GqtSMmW7&sig=wMkBzPykaacffc8Q) 直接添加。
2. **客户端内搜索安装**：打开 WorkBuddy → 点左侧 **「专家·技能·连接器」** → 搜索 **「墨墨记忆卡」** → 找到「墨墨记忆卡 AI 制卡助手 / 墨墨记忆卡大师」点右侧 **`+`** 添加。
3. **微信小程序**：可在 [原帖（topic 1137）](https://markji.discourse.group/t/topic/1137) 中扫码免安装体验（长期批量制卡建议用电脑端，性能更稳）。

### 常用指令示例
- `“把这本 PDF 教材的关键概念做成挖空卡片。”`
- `“把刚刚拍下来的这道选择题做成卡片放入数学错题牌组。”`
- `“把这篇英语阅读理解的 20 个生词做成墨记单词卡（美音）。”`

### 会员与非会员模式
- **专业版会员**：支持通过 OpenAPI 让 AI 直接帮你建卡、批量更新、批量合成语音与上传图片。
- **非会员**：支持让它**导出标准 TXT 文件**，你再把 TXT 复制/导入到 Markji 网页端的「批量制卡」即可。

::: tip 省钱与避坑经验（来自社区实测）
- **免费积分完全够用**：新用户注册送 2000～2800 积分，每月保底送 500 积分，电脑端每天还能手动领 100 积分。实测用 **DeepSeek 模型** 做 300 多道选择题 PDF 只消耗 10 多个积分。
- **选对模型防出错**：推荐选 **DeepSeek 模型**；尽量**不要用太弱的“快速模式”模型**，容易在生成 TXT 时吞掉 `---` 答案线或 `===` 分隔符。
- **先导 3 张测试**：用 TXT 导入前，可以先让它输出 3 张测试卡验证分隔符设置（如章节 `###`、分卡 `===`、答案线 `---`），确认没粘连再导全量。
:::

📺 **官方保姆级视频**：[墨墨记忆卡 AI 制卡指南 002 期｜WorkBuddy 接入教程（B 站）](https://www.bilibili.com/video/BV1vAgY61EMn)

## 2. 豆包 3 步接入

如果你习惯用豆包（手机端、电脑端都能操作），可以按 [topic 871 保姆级教程](https://markji.discourse.group/t/topic/871) 仅需 3 步完成接入，之后就能随时拍照发错题、扔 PDF 论文/题库让它全自动做卡。

📺 **官方与作者教程视频**：
- [官方 AI 制卡指南 001 期｜豆包接入教程（B 站）](https://www.bilibili.com/video/BV1WdKp6RE71/)
- [解放双手！AI 接入墨记保姆级教程（B 站）](https://www.bilibili.com/video/BV1FYKP6fEF6/)

### 第一步：切换模型
在手机或电脑端打开豆包，切换到 **「办公任务 Turbo」** 模式。

### 第二步：发送接入提示词
复制下面这段话发给豆包（把最后一行替换成你在 Markji 电脑网页端获取的真实 API Key）：

```text
现在需要你完成一个目标：成功接入墨墨记忆卡并学习墨记卡片编辑的语法。
需要注意的是，你需要接入的是墨墨记忆卡的API，而不是墨墨背单词。
这个是AI制卡注意文档：https://tutuji333.github.io/markji-faq/questions/content/card-syntax-guide/
这个是正式的API地址墨墨开放 API：https://open.maimemo.com/#/
这个是墨墨记忆卡的网站：markji.com
这个是我的 API key：【在这里填入你的 API key】
```

### 第三步：验收并开始制卡
等豆包回复确认接入成功后，就可以直接给它派活了！比如发一份错题 PDF，然后说：

> 在牌组【XXX】中，仿照第一张卡片的视觉设计，继续完成下面错题的整理（附：错题.pdf）

::: warning 安全提醒与无专业版替代法
- **API Key 安全**：如果你只是测试或用完一段时间，建议回到 Markji 官网主页**重新生成一个新的 API Key** 来作废旧 Key，保护牌组安全。
- **重要牌组建议隔离测试**：批量大改前，可以先建一个测试牌组让 AI 操作，确认排版满意后再同步到正式牌组。
- **没有专业版 API 也能用豆包**：把 PDF 发给豆包（办公版），让它按墨记语法整理成纯文本，再复制到 Markji 网页端的「批量制卡 → 从文本导入」即可（见 [topic 872 无需专业版教程](https://markji.discourse.group/t/topic/872)）。
:::

### 更多可选 Agent 工具
- **DeepSeek Harness**：支持直接执行本地脚本、读写文件与调用开放 API 的通用 Agent 工具；
- **OpenAI Codex**：官方在 [topic 1282](https://markji.discourse.group/t/topic/1282) 中推荐的 OpenAI 生态 Agent 工具，适合习惯海外生态的用户；
- **千问办公**：支持通过反问帮你明确制卡需求；
- **墨卡大师（进阶用户）**：面向非 WorkBuddy 环境的 AI 制卡技能集（见 [topic 1242](https://markji.discourse.group/t/topic/1242)）。

## 3. 聊天网页纯文本提示词

如果你不想装任何 Agent 工具，只想在普通的 **DeepSeek / ChatGPT / Kimi 聊天网页（Chatbot）** 里把资料转成 Markji 语法文本，再自己复制到网页端「⇄ 语法模式」或「批量制卡」手动导入，可以直接抄下面 4 套提示词：

::: code-group
```text [笔记 → 问答卡]
请把下面这段笔记拆分成若干张“墨墨记忆卡（Markji）”问答卡片，严格遵守以下格式：
1. 每张卡只考一个核心知识点（适度原子化），正面提出明确问题，触发主动回忆。
2. 必须使用真实换行，一张卡最多只用一条独占一行的 --- 分隔正反面（行尾不要留空格）。
3. 卡片标题用：[P#H1,center#[T#B#问题或概念标题]]
4. 答案里的核心关键词用红色加粗：[T#B,!ff2600#重点]，易错点用黄底高亮：[T#!!fff2cc#易错点]。
5. 不要使用 Markdown 语法（如 **加粗**、### 标题）或 HTML 标签；正文普通半角中括号写成 \[ 和 \]。
6. 每张卡片之间用前后留空行的 === 隔开，方便复制导入。

以下是我的笔记内容：
【在这里粘贴你的笔记】
```

```text [重点段落 → 挖空卡]
请把下面这段资料做成“墨墨记忆卡（Markji）”挖空卡，严格遵守以下格式：
1. 用 [F#编号#被挖空的关键词] 做挖空，编号从 1 开始用正整数；同一句话里想一起揭晓的空用相同编号。
2. 挖空 [F#1#...] 里面不要套加粗或变色标签。
3. 如果需要补充记忆提示，在段落下方另起一行写 ---，在下面写补充说明（一张卡最多一条 ---）。
4. 不要使用 Markdown 或 HTML，保持真实换行。

以下是我的资料内容：
【在这里粘贴你的资料】
```

```text [题库 → 单选/多选题]
请把下面的选择题转换成“墨墨记忆卡（Markji）”选择题格式，严格遵守以下规则：
1. 单选题（1 个正确答案）用 [Choice## 开头；多选题（2 个及以上正确答案）必须用 [Choice#multi# 开头；需要固定选项顺序时加 fixed（如 [Choice#fixed# 或 [Choice#fixed,multi#）。
2. 每个选项单独占一行：正确选项以 "* " 开头，错误选项以 "- " 开头，去掉原来的 A. B. C. D. 前缀。
3. 选项写完后，单独另起一行写 ] 结束选择题块。
4. 在 ] 下面另起一行写 ---，把答案解析写在 --- 下面。
5. 如果选项含数学公式，用 [E##LaTeX公式] 包裹，不要用 $...$。

以下是我的题目：
【在这里粘贴你的题目和答案】
```

```text [理工科 → 公式/公式挖空卡]
请把下面的理工科知识点整理成“墨墨记忆卡（Markji）”公式卡，严格遵守以下规则：
1. 所有数学/化学公式统一使用 [E##LaTeX公式内容]，公式由 KaTeX 渲染。
2. 绝对不要使用 $...$、$$...$$、\(...\) 或 \[...\]，保留所有反斜杠（如 \frac、\sqrt、\Delta）。
3. 行内公式可直接写在中文句子里；独立公式单独占一行顶格写。
4. 做公式挖空时，必须把 F 放进 E 里面，写成：[E##k=[F#1#\frac{\Delta y}{\Delta x}]]，不要写反。
5. 正反面只用一条独占一行的 --- 分隔。

以下是我的理工科笔记：
【在这里粘贴你的内容】
```
:::

## 参考帖子与视频

- [使用答疑：关于开放 API 无法接入 ChatGPT 的疑问解答（Chatbot 与 Agent 区别）（topic 1282）](https://markji.discourse.group/t/topic/1282)
- [分享交流：真 · 0 门槛 AI 制卡！墨墨记忆卡 + AI 保姆级教程！（topic 871）](https://markji.discourse.group/t/topic/871)
- [分享交流：Workbuddy 制卡 Skill（适合 0 基础新手上手 AI 制卡）（topic 1137）](https://markji.discourse.group/t/topic/1137)
- [分析交流：如何快速把题库 PDF 转成墨墨记忆卡片（豆包版 | 无需专业版）（topic 872）](https://markji.discourse.group/t/topic/872)
- [官方视频：墨墨记忆卡 AI 制卡指南 001 期｜豆包接入教程](https://www.bilibili.com/video/BV1WdKp6RE71/)
- [官方视频：墨墨记忆卡 AI 制卡指南 002 期｜WorkBuddy 接入教程](https://www.bilibili.com/video/BV1vAgY61EMn)
