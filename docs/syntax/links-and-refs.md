<script setup>
const demoWebLink = String.raw`[P#H1,center#[T#B#间隔重复算法]]
---
想了解更多原理，可以点击查看：[T#link/"https://example.com"#参考资料网页]
也可以给链接加上颜色和加粗：[T#B,!0284c7,link/"https://example.com/page%23section"#直达指定章节]`

const demoCardRef = String.raw`[P#H1,center#[T#B#边际效用递减]]
---
消费越多，每多消费一单位带来的额外满足感越少。

延伸复习：[Card#ID/4wJYw#点此复习“机会成本”卡片]
关联多张：[Card#ID/4wJYw-4wJYx#查看两张相关概念卡]`
</script>

# 🔗 网页链接与卡片引用

卡片里支持两种“点击跳转”：
- **跳到外部网页**（比如维基百科、B 站视频、参考文章）→ 用 `[T#link/"网址"#显示文字]`
- **跳到 Markji 里的另一张卡片**（串联知识点）→ 用 `[Card#ID/卡片root_id#显示文字]`

## 1. 插入外部网页链接

把网址用**英文双引号**包起来，写进 `T` 标签的 `link/` 参数里：

<CardPreview
  title="例子 1：给卡片加上可点击的参考网页"
  :code="demoWebLink"
  note="点右边【点此显示答案】查看链接效果！网址支持与加粗 B、颜色 !0284c7 等样式合并。"
/>

### 网址常见避坑
1. **双引号不能漏**：必须写 `link/"https://example.com"`，不能写成 `link/https://example.com`。
2. **网址里如果自带 `#` 或 `,` 必须转义**：因为 `#` 和 `,` 是 Markji 语法的分隔符，不转义会把标签截断！
   - 网址里的 `#` 改成 `%23`
   - 网址里的 `,` 改成 `%2C`

## 2. 跳转到其他卡片

复习到相关知识点时，想点一下就跳去复习另一张卡，用 `Card` 标签：

<CardPreview
  title="例子 2：卡片之间互相串联引用"
  :code="demoCardRef"
  note="想一次关联多张卡片，用短横线 - 把多个 root_id 连起来（最多 5 张）。"
/>

::: warning 填哪个 ID？千万别填错！
- 这里必须填目标卡片的 **`root_id`**（如 `4wJYw`），**不要**填 `card.id`（一长串 24 位字符）、`deck_id` 或图片 ID。
- 如果你是日常手工制卡，建议直接在网页端编辑器里用「引用卡片」按钮搜索选中，系统会自动帮你填好正确的 `root_id`。
- 多个 `root_id` 之间只能用短横线 `-` 连接，不能用逗号或空格。
:::

## 3. 两种链接对比

| 你想跳去哪 | 用什么写法 | 里面填什么 |
| --- | --- | --- |
| 外部网站 / 视频 | `[T#link/"<URL>"#显示文字]` | 带 `https://` 的完整网址（带双引号） |
| 另一张 Markji 卡片 | `[Card#ID/<root_id>#显示文字]` | 目标卡片真实的 `root_id` |
