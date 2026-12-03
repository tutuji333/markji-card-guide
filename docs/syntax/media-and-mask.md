<script setup>
const demoPicSingle = String.raw`请识别下面这张解剖示意图：
[Pic#ID/1kIBX#]
---
这是海马体（Hippocampus），位于大脑颞叶内侧。`

const demoPicGallery = String.raw`[P#H1,center#[T#B#对比这两张 X 光片]]
[Pic#ID/image1#][Pic#ID/image2#]
---
左图为正常胸片，右图为气胸表现。`

const demoPicMask = String.raw`[P#H1,center#[T#B#看图背诵：点击遮罩回忆对应脑区]]
[Pic#ID/1pCtz,MID/1pCtA#]`

const demoAudio = String.raw`[P#H1,center#[T#B#serendipity][Audio#A,ID/1kIC9#]]
[Audio#M,ID/1kIC9#再听一遍慢速发音]
---
n. 意外发现珍奇事物的运气；机缘凑巧`
</script>

# 🖼️ 图片、遮罩与语音

::: tip 普通用户最省事的做法
如果你只是在日常做卡片，**完全不需要手写图片和语音的代码**！
在电脑网页端或 App 编辑器里，直接点工具栏的「插入图片」「图片遮罩」「合成语音」，Markji 会自动上传文件并帮你生成好下面这些标签。
只有当你**手动调整排版**（比如把两张图并排成画廊、调音频自动/手动播放）或**批量写卡**时，才需要看懂这些语法。
:::

## 1. 插入图片与画廊

图片标签必须**单独另起一行顶格写**，格式是 `[Pic#ID/文件编号#]`（结尾固定是 `#]`）：

<CardPreview
  title="例子 1：单张图片识图卡"
  :code="demoPicSingle"
/>

### 多图拼成画廊
- **紧挨着写在同一行**（中间不要加空格、不要换行）→ 合并成同一个**画廊**；
- **分两行写** → 变成上下两个**独立图片块**。

<CardPreview
  title="例子 2：两张图并排拼成画廊"
  :code="demoPicGallery"
  note="把两个 [Pic#...#] 紧挨着写在同一行，就会变成画廊模式。"
/>

## 2. 图片遮罩

给图片盖上可以点击揭开的遮挡块，语法是在原图 `ID/` 后面多加一个遮罩文件的 `MID/`。**注意：图片遮罩本身就是提问测试，通常直接放在正面，不需要写 `---` 答案线！**

<CardPreview
  title="例子 3：图片遮罩卡（无答案线，直接点右边黄色遮罩）"
  :code="demoPicMask"
  note="原图 ID 在前、遮罩 MID 在后，中间用无空格的英文逗号分隔。不需要额外解析时，可以不写 ---。"
/>

## 3. 插入语音

音频语法是 `[Audio#参数,ID/文件编号#按钮上的文字]`，可以单独放一行，也可以直接跟在标题后面：

<CardPreview
  title="例子 4：标题自动发音 + 底部手动重听按钮"
  :code="demoAudio"
  note="A 表示翻到卡片时自动播放（省略不写时默认也是自动播放），M 表示手动点击才播放。"
/>

常用音频参数速查：

| 参数 | 效果 | 写法例子 |
| --- | --- | --- |
| `A`（或省略） | 翻到卡片时自动播放 | `[Audio#A,ID/1kIC9#]` |
| `M` | 手动点击才播放 | `[Audio#M,ID/1kIC9#点击播放]` |

## 4. 文件 ID 铁律

1. **不能直接填图片网址或文件名**：`[Pic#ID/demo.png#]` 和 `[Pic#ID/https://...#]` 都是错的，必须先上传到 Markji 拿到真实的 `file.id`。
2. **严格区分大小写**：`1lVnm` 和 `1lVNM` 可能是两张完全不同的图片！绝对不能把 ID 转成全小写或全大写（Windows 批量存图时建议用 `001-1lVnm.jpg` 防止文件名撞车，并用 manifest 记录真实 ID）。
3. **OpenAPI 返回的长 ID（如 `mkjf_` 开头）是正常的**：原样填进 `ID/...` 即可，写卡时记得配套 `grammar_version: 3`（详见 [OpenAPI 写卡规范](/templates/openapi-and-ai)）。

## 5. 脚本制作 `.msk1` 遮罩

::: details 点此展开：.msk1 遮罩文件制作五步法（适合脚本批量制卡）
普通用户直接在网页端用鼠标画框即可。如果你要用脚本批量生成遮罩，Markji 的遮罩文件是一份 UTF-8 编码的 `.msk1` JSON 文件（媒体类型 `markji/mask`），制作分 5 步：

1. **确定最终原图**：记录原图像素宽度 `W` 和高度 `H`。**生成遮罩后绝不要再裁剪、缩放或旋转原图**，否则遮罩会整体错位。
2. **框选目标区域**：以左上角为原点，记录每个矩形的左上角 `(x1, y1)` 和右下角 `(x2, y2)`。
3. **归一化换算到 `0～10000`**：
   ```text
   left   = round(x1 / W × 10000)
   top    = round(y1 / H × 10000)
   width  = round((x2 - x1) / W × 10000)
   height = round((y2 - y1) / H × 10000)
   ```
   例如原图 `1000 × 800`，矩形 `(100, 200)～(400, 300)` 换算后为 `left=1000, top=2500, width=3000, height=1250`。
4. **保存 `.msk1` JSON**（`index` 从 `1` 递增，当前仅验证 `"type": "rect"`）：
   ```json
   [
     {
       "width": 3000,
       "height": 1250,
       "top": 2500,
       "left": 1000,
       "index": 1,
       "type": "rect"
     }
   ]
   ```
5. **分别上传原图和 `.msk1` 文件**：把两者的 `file.id` 写入 `[Pic#ID/<原图file.id>,MID/<遮罩file.id>#]`。
   > **注意**：人工检查用的半透明预览 PNG/JPG 不能填进 `MID`，`MID` 必须指向 `.msk1` 文件。
:::
