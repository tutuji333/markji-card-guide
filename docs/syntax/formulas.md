<script setup>
const demoInline = String.raw`速度 [E##v] 是位移变化量 [E##\Delta x] 与时间变化量 [E##\Delta t] 的比值。`

const demoBlock = String.raw`[P#H1,center#[T#B#动能公式]]
---
[E##E_k=\frac{1}{2}mv^2]

其中 [E##E_k] 表示动能，[E##m] 表示质量，[E##v] 表示速度。`

const demoFormulaCloze = String.raw`直线斜率的定义公式是：[E##k=[F#1#\frac{\Delta y}{\Delta x}]]。
牛顿第二定律写成：[E##F=[F#2#ma]]。`

const demoMultiLine = String.raw`[P#H1,center#[T#B#勾股定理推导]]
---
[E##\begin{aligned}
a^2+b^2&=c^2 \\
c&=\sqrt{a^2+b^2}
\end{aligned}]`
</script>

# ∑ 数学公式与公式挖空

在 Markji 里写数学、物理、化学公式，只要记住**一个套子**：

```text
[E##这里写公式内容]
```

Markji 底层用 **[KaTeX](https://katex.org/docs/support_table.html)** 渲染公式。记住：**千万不要再用 `$` 或 `$$` 包公式**，直接放进 `[E##...]` 就行！

## 1. 行内公式

最新的 Markji 版本已经支持把 `[E##...]` 直接插在句子中间，前后可以正常继续写中文：

<CardPreview
  title="例子 1：句子里穿插行内公式"
  :code="demoInline"
  :defaultRevealed="true"
/>

## 2. 独立与多行公式

需要醒目展示的分式、根号、方程，把 `[E##...]` 单独另起一行顶格写即可：

<CardPreview
  title="例子 2：独立公式 + 符号解释卡"
  :code="demoBlock"
  note="点右边【点此显示答案】看看独立公式和行内符号混排的效果。"
/>

### 多行公式对齐
如果一个公式有两三行，不要拆成好几个 `[E##...]`，把它们包在**同一个** `[E##\begin{aligned} ... \end{aligned}]` 里即可（见 [topic 463](https://markji.discourse.group/t/topic/463)）：

<CardPreview
  title="例子 3：多行公式放在同一块里"
  :code="demoMultiLine"
/>

## 3. 公式挖空

想背公式时把等号右边藏起来？把挖空 `[F#1#...]` **放进 `[E##...]` 里面**！

<CardPreview
  title="例子 4：公式局部挖空（点右边挖空试试）"
  :code="demoFormulaCloze"
  :defaultRevealed="true"
  note="注意括号顺序：先开 [E##，里面放 [F#1#...]，最后两个 ]] 依次关闭！"
/>

::: danger 千万别写反嵌套方向！
- ✅ 正确（`E` 包着 `F`）：`[E##k=[F#1#\frac{\Delta y}{\Delta x}]]`
- ❌ 错误（`F` 包着 `E`）：`[F#1#[E##\frac{\Delta y}{\Delta x}]]`

如果个别旧版本客户端显示异常，请先把 Markji 升级到最新版本；早期社区常用的临时替代法是在公式里把要背的地方写成 `???` 再把答案写在背面（见 [topic 470](https://markji.discourse.group/t/topic/470)）。
:::

## 4. 常用符号速查

不记得 LaTeX 怎么写？直接抄下面这些高频写法放进 `[E##...]` 里，或者让 AI 帮你生成（更多理工科特殊符号见 [topic 87](https://markji.discourse.group/t/topic/87)）：

| 想要显示 | 在 `[E##...]` 里写 | 完整例子 |
| --- | --- | --- |
| 分数 | `\frac{分子}{分母}` | `[E##\frac{1}{2}]` |
| 根号 | `\sqrt{内容}` | `[E##\sqrt{b^2-4ac}]` |
| 上标 / 下标 | `^` / `_` | `[E##x^2 + H_2O]` |
| 正负号 / 乘号 | `\pm` / `\times` | `[E##a \pm b]` |
| 变化量 Δ | `\Delta` | `[E##\Delta x]` |
| 化学反应箭头 | `\rightarrow` 或 `\xrightarrow{条件}` | `[E##2H_2+O_2 \xrightarrow{点燃} 2H_2O]` |

## 5. 常见避坑提醒

1. **不要再套 `$` 或 `$$`**：写成 `[E##$E=mc^2$]` 会渲染失败，直接写 `[E##E=mc^2]`。
2. **两个 `#` 不能少**：必须是 `[E##...]`，少一个 `#` 会失效。
3. **复杂到很花时间的公式直接截图**：如果你的目标是尽快背书而不是排版比赛，遇到特别复杂的化学结构式或超大矩阵，**直接截图当图片插进去**往往最省时间（见 [topic 319](https://markji.discourse.group/t/topic/319)）。
