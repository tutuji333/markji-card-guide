<script setup>
const tplWord = String.raw`[P#H1,center#[T#B#serendipity]]
[P#center#/ˌserənˈdɪpəti/]
---
[T#B,!059669#n. 意外发现珍奇事物的运气；机缘凑巧]

例句：Meeting you here was pure [T#B,U#serendipity].
（在这里遇见你真是纯属机缘巧合。）`

const tplRich = String.raw`[P#H1,center#[T#B#动能定理]]
---
合外力对物体做的功，等于物体动能的变化量。
[T#B,U,!ff2600#核心结论：力做正功，动能增加；力做负功，动能减少]
[T#!!fff2cc#易错点：动能是标量，只有大小没有方向]
[E##W=\Delta E_k=\frac{1}{2}mv_2^2-\frac{1}{2}mv_1^2]`

const tplMediaCard = String.raw`[P#H1,center#[T#B#幸存者偏差][Audio#ID/1kIC9#]]
---
[Pic#ID/1kIBX#]
二战期间统计返航飞机的弹孔分布，却忽略了那些被击中要害而未能返航的飞机。`

const tplMediaMask = String.raw`[P#H1,center#[T#B#看图背诵：点击遮罩回忆对应脑区]]
[Pic#ID/1pCtz,MID/1pCtA#]`

const tplChoiceSingle = String.raw`[T#B#001Q 真题卡片]
以下哪一项最符合“边际效用递减规律”？
[Choice##
* 吃第一口蛋糕很满足，吃到第五块时满足感明显下降
- 商品价格越高，消费者愿意购买的数量越多
- 生产规模越大，平均成本一定一直下降
- 收入增加时，所有商品的消费量都会同比例增加
]
---
随着消费数量的连续增加，每多消费一单位商品所带来的额外满足感（边际效用）会逐渐减少。`

const tplChoiceMulti = String.raw`[T#B#002Q 多选真题]
以下哪些属于可再生能源？
[Choice#fixed,multi#
* 太阳能
- 煤炭
* 风能
- 天然气
]
---
正确答案为 A、C。煤炭和天然气属于不可再生的化石能源。`

const tplListCloze = String.raw`[P#H1#记忆的三个基本环节]
[P#L#1. 识记]
[P#L,I2#识别并记住事物的过程]
[P#L#2. 保持]
[P#L,I2#巩固已获得知识的过程，对抗[F#1#遗忘曲线]]
[P#L#3. 再认或回忆]
[P#L,I2#在需要时提取信息，[F#2#主动提取]比反复阅读更有效]
---
小提示：复习时先遮住挖空，试着自己口述一遍三个环节的先后顺序。`
</script>

# 📋 常用卡片模板库

不用从零开始写！下面准备了 **6 个最常用的真实学习卡片模板**。你可以先点右边的卡片体验效果，觉得合适就点右上角 **“复制写法”**，把里面的文字换成你自己的内容。

::: warning 粘贴提醒：先切到右上角「⇄ 语法模式」
在 Markji 电脑网页端粘贴以下模板前，请先点击右上角的 **「⇄ 语法模式」**，切过去后再 `Ctrl + V` 即可直接生效（也适用于「批量制卡」或交给 AI/OpenAPI）。
如果在默认可视化模式下直接粘贴，中括号会被自动转义成 `\[` `\]`！
:::

## 1. 单词 / 概念卡

适合英语单词、专业名词、成语、法条概念。不需要音标或副标题时，直接删掉第二行。

<CardPreview
  title="英语单词 / 概念卡模板"
  :code="tplWord"
  note="把 serendipity、音标和下面的释义换成你自己的词即可。"
/>

## 2. 高亮 + 公式卡

适合考研专业课、物理、金融、医学等需要标红重点、荧光笔高亮和数学公式的卡片。

<CardPreview
  title="富文本 + 公式知识卡模板"
  :code="tplRich"
  note="!ff2600 是醒目红色文字，!!fff2cc 是浅黄色荧光笔背景，[E##...] 用来写公式。"
/>

## 3. 图文 + 语音卡

适合需要听发音、看示意图的卡片。注意：`ID/1kIBX`、`ID/1kIC9` 里的编号需要换成你上传图片或音频后 Markji 生成的真实 ID（网页端插图/插语音时会自动帮你填好）。

<CardPreview
  title="图文 + 语音知识卡模板（推荐单一答案线）"
  :code="tplMediaCard"
  note="遵循官方单一答案线建议：正面触发回忆并播放发音，翻面一次展示配图与完整解释。"
/>

如果你要做**看图填空（图片遮罩）**，遮罩本身就能直接点开看答案，**不需要写答案线 `---`**，直接把带 `MID/` 的图片放在正面即可（网页端可直接鼠标画框生成）：

<CardPreview
  title="图片遮罩（无答案线，点右边黄色遮罩试试）"
  :code="tplMediaMask"
  note="像图片遮罩卡、纯挖空卡这类自带隐藏交互的卡片，可以完全不写 --- 答案线；只有需要额外补充解析时，才在图片下方加一条 ---。"
/>

## 4. 单选题真题卡

适合刷题（考公、法考、教资、四六级、驾考等）。`* ` 开头的是正确答案，`- ` 开头的是干扰项。

<CardPreview
  title="单选题 + 解析模板"
  :code="tplChoiceSingle"
  note="默认每次复习选项顺序会随机打乱；想固定 ABCD 顺序，把第一行 [Choice## 改成 [Choice#fixed#。"
/>

## 5. 多选题真题卡

有**两个及以上**正确答案时，必须用 `[Choice#multi#`（想同时固定顺序就写 `[Choice#fixed,multi#`）。

<CardPreview
  title="多选题 + 解析模板"
  :code="tplChoiceMulti"
  note="在右边先勾选两个选项，再点【确认所选答案】试试看！"
/>

## 6. 列表 + 挖空卡

适合背诵条文、思维导图大纲、历史事件原因/影响、医学分型等结构化知识。

<CardPreview
  title="分级列表 + 挖空模板"
  :code="tplListCloze"
  note="[P#L#...] 是一级圆点列表，[P#L,I2#...] 是向右缩进一层的二级列表，I3、I4 可以继续往里缩进。"
/>

::: tip 想要批量套用模板？
如果你有几十页笔记或几百道题想批量套用这些模板，千万别手动一条条改！直接去看 👉 **[🤖 0 门槛 AI 制卡](/workflow/ai-prompts)**。
:::
