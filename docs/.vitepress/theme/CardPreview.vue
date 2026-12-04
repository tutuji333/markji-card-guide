<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  title: { type: String, default: '卡片效果预览' },
  code: { type: String, required: true },
  note: { type: String, default: '' },
  defaultRevealed: { type: Boolean, default: false }
})

const revealedStage = ref(props.defaultRevealed ? 99 : 0)
const revealedClozes = ref({})
const revealedMasks = ref({})
const selectedChoices = ref({})
const choiceSubmitted = ref({})
const copied = ref(false)

function toggleMask(key) {
  revealedMasks.value = {
    ...revealedMasks.value,
    [key]: !revealedMasks.value[key]
  }
}

function copyCode() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(props.code.trim())
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  }
}

function toggleCloze(id) {
  revealedClozes.value = {
    ...revealedClozes.value,
    [id]: !revealedClozes.value[id]
  }
}

function resetPreview() {
  revealedStage.value = props.defaultRevealed ? 99 : 0
  revealedClozes.value = {}
  revealedMasks.value = {}
  selectedChoices.value = {}
  choiceSubmitted.value = {}
}

// 将墨墨记忆卡语法按答案线 --- 切分为多个揭示阶段
const sections = computed(() => {
  const lines = props.code.trim().split('\n')
  const parts = []
  let current = []
  for (const line of lines) {
    if (line.trim() === '---') {
      parts.push(current)
      current = []
    } else {
      current.push(line)
    }
  }
  parts.push(current)
  return parts.map((partLines, sIdx) => parseBlockLines(partLines, sIdx))
})

function parseBlockLines(lines, sIdx) {
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      blocks.push({ type: 'spacer' })
      i++
      continue
    }

    // 选择题块
    const choiceMatch = line.match(/^\[Choice#([^#]*)#$/)
    if (choiceMatch) {
      const params = choiceMatch[1].split(',').filter(Boolean)
      const isMulti = params.includes('multi')
      const isFixed = params.includes('fixed')
      const options = []
      i++
      while (i < lines.length && lines[i].trim() !== ']') {
        const optLine = lines[i]
        if (optLine.startsWith('* ') || optLine.startsWith('- ')) {
          options.push({
            correct: optLine.startsWith('* '),
            text: optLine.slice(2)
          })
        }
        i++
      }
      blocks.push({
        type: 'choice',
        id: `c-${sIdx}-${blocks.length}`,
        isMulti,
        isFixed,
        options
      })
      i++ // skip ]
      continue
    }

    // 图片块（支持同行画廊）
    if (line.startsWith('[Pic#')) {
      const pics = []
      const regex = /\[Pic#([^#]*)#\]/g
      let m
      while ((m = regex.exec(line)) !== null) {
        const paramStr = m[1]
        const hasMask = paramStr.includes('MID/')
        const idMatch = paramStr.match(/ID\/([^,]+)/)
        const midMatch = paramStr.match(/MID\/([^,]+)/)
        pics.push({
          id: idMatch ? idMatch[1] : 'image',
          maskId: midMatch ? midMatch[1] : '',
          hasMask
        })
      }
      blocks.push({ type: 'gallery', pics })
      i++
      continue
    }

    // 独立公式块（支持单行和多行 [E##\begin{aligned} ... \end{aligned}]）
    if (line.startsWith('[E##')) {
      if (line.endsWith(']') && !line.slice(4, -1).includes(']')) {
        blocks.push({ type: 'formula', expr: line.slice(4, -1) })
        i++
        continue
      }
      // 多行公式块
      const formulaLines = [line.slice(4)]
      let j = i + 1
      let closed = false
      while (j < lines.length) {
        const cur = lines[j]
        if (cur.trim().endsWith(']')) {
          formulaLines.push(cur.slice(0, cur.lastIndexOf(']')))
          closed = true
          break
        }
        formulaLines.push(cur)
        j++
      }
      if (closed) {
        blocks.push({ type: 'formula', expr: formulaLines.join('\n') })
        i = j + 1
        continue
      }
    }

    // 段落标签 [P#params#content]
    const pMatch = line.match(/^\[P#([^#]*)#(.*)\]$/)
    if (pMatch) {
      const params = pMatch[1].split(',').filter(Boolean)
      const isH1 = params.includes('H1')
      const align = params.includes('center')
        ? 'center'
        : params.includes('right')
        ? 'right'
        : 'left'
      const isList = params.includes('L')
      const indentParam = params.find((p) => /^I\d+$/.test(p))
      const indent = indentParam ? parseInt(indentParam.slice(1), 10) : 0
      blocks.push({
        type: 'paragraph',
        isH1,
        align,
        isList,
        indent,
        tokens: parseInline(pMatch[2])
      })
      i++
      continue
    }

    // 普通段落
    blocks.push({
      type: 'paragraph',
      isH1: false,
      align: 'left',
      isList: false,
      indent: 0,
      tokens: parseInline(line)
    })
    i++
  }
  return blocks
}

function parseInline(text) {
  const tokens = []
  let i = 0
  let buf = ''

  const flush = () => {
    if (buf) {
      tokens.push({ type: 'text', text: buf })
      buf = ''
    }
  }

  while (i < text.length) {
    // 转义 \[ 或 \]
    if (text[i] === '\\' && (text[i + 1] === '[' || text[i + 1] === ']')) {
      buf += text[i + 1]
      i += 2
      continue
    }

    if (text[i] === '[') {
      // 找到匹配的闭合 ]（考虑一层嵌套，如 E 内嵌 F）
      const endIdx = findClosingBracket(text, i)
      if (endIdx !== -1) {
        const inner = text.slice(i + 1, endIdx)
        const firstHash = inner.indexOf('#')
        const secondHash = firstHash !== -1 ? inner.indexOf('#', firstHash + 1) : -1
        if (firstHash !== -1 && secondHash !== -1) {
          const tag = inner.slice(0, firstHash)
          const params = inner.slice(firstHash + 1, secondHash)
          const content = inner.slice(secondHash + 1)

          if (['T', 'F', 'Audio', 'Card', 'E'].includes(tag)) {
            flush()
            if (tag === 'T') {
              tokens.push({ type: 'T', ...parseTParams(params), text: unescapeBrackets(content) })
            } else if (tag === 'F') {
              tokens.push({ type: 'F', num: params || '1', text: unescapeBrackets(content) })
            } else if (tag === 'Audio') {
              tokens.push({ type: 'Audio', label: content || '点击播放发音', manual: params.split(',').includes('M') })
            } else if (tag === 'Card') {
              tokens.push({ type: 'Card', label: content || '相关卡片' })
            } else if (tag === 'E') {
              // 检查公式内嵌挖空 [F#1#...]
              tokens.push({ type: 'E', parts: parseFormulaParts(content) })
            }
            i = endIdx + 1
            continue
          }
        }
      }
    }

    buf += text[i]
    i++
  }
  flush()
  return tokens
}

function findClosingBracket(str, start) {
  let depth = 0
  for (let i = start; i < str.length; i++) {
    if (str[i] === '\\' && (str[i + 1] === '[' || str[i + 1] === ']')) {
      i++
      continue
    }
    if (str[i] === '[') depth++
    else if (str[i] === ']') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function unescapeBrackets(s) {
  return s.replace(/\\\[/g, '[').replace(/\\\]/g, ']')
}

function parseTParams(paramStr) {
  const parts = paramStr.split(',').filter(Boolean)
  const style = {}
  let isLink = false
  let sup = false
  let sub = false
  for (const p of parts) {
    if (p === 'B') style.fontWeight = '700'
    else if (p === 'U') style.textDecoration = (style.textDecoration ? style.textDecoration + ' ' : '') + 'underline'
    else if (p === 'I') style.fontStyle = 'italic'
    else if (p === 'D') style.textDecoration = (style.textDecoration ? style.textDecoration + ' ' : '') + 'line-through'
    else if (p === 'up') sup = true
    else if (p === 'down') sub = true
    else if (p.startsWith('!!')) {
      style.backgroundColor = '#' + p.slice(2)
      style.padding = '1px 4px'
      style.borderRadius = '4px'
      style.color = '#1f2937'
    } else if (p.startsWith('!')) {
      style.color = '#' + p.slice(1)
    } else if (p.startsWith('link/')) {
      isLink = true
      style.color = style.color || '#0284c7'
      style.textDecoration = 'underline'
    }
  }
  return { style, isLink, sup, sub }
}

function parseFormulaParts(expr) {
  const parts = []
  const regex = /\[F#(\d+)#([^\]]+)\]/g
  let last = 0
  let m
  while ((m = regex.exec(expr)) !== null) {
    if (m.index > last) parts.push({ kind: 'math', text: prettyMath(expr.slice(last, m.index)) })
    parts.push({ kind: 'cloze', num: m[1], text: prettyMath(m[2]) })
    last = regex.lastIndex
  }
  if (last < expr.length) parts.push({ kind: 'math', text: prettyMath(expr.slice(last)) })
  return parts
}

function prettyMath(raw) {
  return raw
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\pm/g, '±')
    .replace(/\\times/g, '×')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\xrightarrow\{([^}]+)\}/g, '—[$1]→')
    .replace(/\\begin\{aligned\}|\\end\{aligned\}/g, '')
    .replace(/&=/g, ' = ')
    .replace(/\\\\/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n')
}

function revealNextStage() {
  revealedStage.value++
  // 展开答案时，同步把当前卡片里的选择题标记为已揭晓，高亮正确答案
  const nextSubmitted = { ...choiceSubmitted.value }
  for (const blocks of sections.value) {
    for (const b of blocks) {
      if (b.type === 'choice') nextSubmitted[b.id] = true
    }
  }
  choiceSubmitted.value = nextSubmitted
}

function toggleOption(block, optIdx) {
  const cur = selectedChoices.value[block.id] || []
  if (block.isMulti) {
    const next = cur.includes(optIdx) ? cur.filter((x) => x !== optIdx) : [...cur, optIdx]
    selectedChoices.value = { ...selectedChoices.value, [block.id]: next }
  } else {
    selectedChoices.value = { ...selectedChoices.value, [block.id]: [optIdx] }
    choiceSubmitted.value = { ...choiceSubmitted.value, [block.id]: true }
    if (revealedStage.value === 0 && sections.value.length > 1) {
      revealedStage.value = 1
    }
  }
}

function submitMulti(block) {
  choiceSubmitted.value = { ...choiceSubmitted.value, [block.id]: true }
  if (revealedStage.value === 0 && sections.value.length > 1) {
    revealedStage.value = 1
  }
}

function getOptionState(block, optIdx, opt) {
  const chosen = (selectedChoices.value[block.id] || []).includes(optIdx)
  const submitted = !!choiceSubmitted.value[block.id]
  if (!submitted) return chosen ? 'selected' : ''
  if (opt.correct && chosen) return 'correct'
  if (opt.correct && !chosen) return 'correct-reveal'
  if (!opt.correct && chosen) return 'wrong'
  return ''
}
</script>

<template>
  <div class="mk-demo">
    <div class="mk-demo-header">
      <span class="mk-demo-title">{{ title }}</span>
      <div class="mk-demo-actions">
        <button class="mk-btn" @click="copyCode">{{ copied ? '已复制 ✓' : '复制写法' }}</button>
        <button class="mk-btn" @click="resetPreview">重置演示</button>
      </div>
    </div>

    <div class="mk-demo-grid">
      <!-- 左侧：写法代码 -->
      <div class="mk-pane mk-code-pane">
        <div class="mk-pane-label">📝 墨墨记忆卡语法源码（网页端切到右上角「⇄ 语法模式」后直接粘贴）</div>
        <pre class="mk-code-pre"><code>{{ code.trim() }}</code></pre>
      </div>

      <!-- 右侧：模拟墨墨记忆卡卡片效果 -->
      <div class="mk-pane mk-preview-pane">
        <div class="mk-pane-label">📱 卡片实际效果（可点击交互）</div>
        <div class="mk-card-surface">
          <template v-for="(blocks, sIdx) in sections" :key="sIdx">
            <div v-if="sIdx > 0 && revealedStage >= sIdx" class="mk-divider">
              <span>答案面{{ sections.length > 2 ? ` ${sIdx}` : '' }}</span>
            </div>

            <div v-if="sIdx <= revealedStage" class="mk-section">
              <template v-for="(block, bIdx) in blocks" :key="bIdx">
                <div v-if="block.type === 'spacer'" class="mk-spacer"></div>

                <!-- 段落 -->
                <div
                  v-else-if="block.type === 'paragraph'"
                  class="mk-p"
                  :class="{ 'mk-h1': block.isH1, 'mk-list': block.isList }"
                  :style="{
                    textAlign: block.align,
                    marginLeft: block.indent > 1 ? `${(block.indent - 1) * 18}px` : '0'
                  }"
                >
                  <span v-if="block.isList" class="mk-bullet">•</span>
                  <div class="mk-p-content">
                    <template v-for="(tok, tIdx) in block.tokens" :key="tIdx">
                      <span v-if="tok.type === 'text'">{{ tok.text }}</span>
                      <sup v-else-if="tok.type === 'T' && tok.sup" :style="tok.style">{{ tok.text }}</sup>
                      <sub v-else-if="tok.type === 'T' && tok.sub" :style="tok.style">{{ tok.text }}</sub>
                      <span v-else-if="tok.type === 'T'" :style="tok.style">
                        {{ tok.text }}<span v-if="tok.isLink" class="mk-ext-icon">↗</span>
                      </span>
                      <button
                        v-else-if="tok.type === 'F'"
                        class="mk-cloze"
                        :class="{ revealed: revealedClozes[tok.num] }"
                        @click="toggleCloze(tok.num)"
                        title="点击显示/隐藏挖空"
                      >
                        {{ revealedClozes[tok.num] ? tok.text : `［ 挖空 ${tok.num} · 点我揭晓 ］` }}
                      </button>
                      <span v-else-if="tok.type === 'Audio'" class="mk-audio-pill">
                        🔊 {{ tok.label }}
                      </span>
                      <span v-else-if="tok.type === 'Card'" class="mk-card-ref">
                        🗂️ {{ tok.label }}
                      </span>
                      <span v-else-if="tok.type === 'E'" class="mk-inline-math">
                        <template v-for="(part, pIdx) in tok.parts" :key="pIdx">
                          <span v-if="part.kind === 'math'">{{ part.text }}</span>
                          <button
                            v-else
                            class="mk-cloze mk-math-cloze"
                            :class="{ revealed: revealedClozes['m-' + part.num] }"
                            @click="toggleCloze('m-' + part.num)"
                          >
                            {{ revealedClozes['m-' + part.num] ? part.text : `［ 公式空 ${part.num} ］` }}
                          </button>
                        </template>
                      </span>
                    </template>
                  </div>
                </div>

                <!-- 独立公式 -->
                <div v-else-if="block.type === 'formula'" class="mk-block-math">
                  {{ prettyMath(block.expr) }}
                </div>

                <!-- 图片 / 画廊 / 遮罩 -->
                <div v-else-if="block.type === 'gallery'" class="mk-gallery" :class="{ multi: block.pics.length > 1 }">
                  <div v-for="(pic, pIdx) in block.pics" :key="pIdx" class="mk-pic-box" :class="{ 'has-mask': pic.hasMask }">
                    <div class="mk-pic-icon">🖼️ 示例配图（ID: {{ pic.id }}）</div>
                    <div v-if="pic.hasMask" class="mk-mask-canvas">
                      <div class="mk-mask-row">
                        <span class="mk-mask-label">结构 A →</span>
                        <button
                          class="mk-mask-rect"
                          :class="{ open: revealedMasks[`${sIdx}-${bIdx}-${pIdx}-1`] }"
                          @click="toggleMask(`${sIdx}-${bIdx}-${pIdx}-1`)"
                        >
                          {{ revealedMasks[`${sIdx}-${bIdx}-${pIdx}-1`] ? '海马体（负责记忆转化）' : '🟨 遮罩 1 · 点我揭开' }}
                        </button>
                      </div>
                      <div class="mk-mask-row">
                        <span class="mk-mask-label">结构 B →</span>
                        <button
                          class="mk-mask-rect"
                          :class="{ open: revealedMasks[`${sIdx}-${bIdx}-${pIdx}-2`] }"
                          @click="toggleMask(`${sIdx}-${bIdx}-${pIdx}-2`)"
                        >
                          {{ revealedMasks[`${sIdx}-${bIdx}-${pIdx}-2`] ? '杏仁核（负责情绪反应）' : '🟨 遮罩 2 · 点我揭开' }}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 选择题 -->
                <div v-else-if="block.type === 'choice'" class="mk-choice-box">
                  <div class="mk-choice-meta">
                    <span>{{ block.isMulti ? '多选题' : '单选题' }}</span>
                    <span v-if="block.isFixed" class="mk-tag">固定顺序</span>
                  </div>
                  <div class="mk-options">
                    <button
                      v-for="(opt, oIdx) in block.options"
                      :key="oIdx"
                      class="mk-option"
                      :class="getOptionState(block, oIdx, opt)"
                      @click="toggleOption(block, oIdx)"
                    >
                      <span class="mk-opt-letter">{{ String.fromCharCode(65 + oIdx) }}.</span>
                      <span class="mk-opt-text">
                        <template v-for="(tok, tIdx) in parseInline(opt.text)" :key="tIdx">
                          <span v-if="tok.type === 'text'">{{ tok.text }}</span>
                          <span v-else-if="tok.type === 'T'" :style="tok.style">{{ tok.text }}</span>
                          <span v-else-if="tok.type === 'E'" class="mk-inline-math">
                            {{ tok.parts.map((p) => p.text).join('') }}
                          </span>
                        </template>
                      </span>
                      <span v-if="choiceSubmitted[block.id] && opt.correct" class="mk-opt-badge ok">✓ 正确答案</span>
                      <span
                        v-else-if="choiceSubmitted[block.id] && !opt.correct && (selectedChoices[block.id] || []).includes(oIdx)"
                        class="mk-opt-badge err"
                      >✕ 选错了</span>
                    </button>
                  </div>
                  <button
                    v-if="block.isMulti && !choiceSubmitted[block.id]"
                    class="mk-submit-multi"
                    @click="submitMulti(block)"
                  >
                    确认所选答案
                  </button>
                </div>
              </template>
            </div>
          </template>

          <button
            v-if="revealedStage < sections.length - 1"
            class="mk-reveal-btn"
            @click="revealNextStage"
          >
            点此显示答案{{ sections.length > 2 ? `（第 ${revealedStage + 1} 层）` : '' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="note" class="mk-demo-note">💡 {{ note }}</div>
  </div>
</template>

<style scoped>
.mk-demo {
  margin: 18px 0 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.mk-demo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-mute);
  gap: 10px;
  flex-wrap: wrap;
}

.mk-demo-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--vp-c-text-1);
}

.mk-demo-actions {
  display: flex;
  gap: 8px;
}

.mk-btn {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.15s;
}

.mk-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.mk-demo-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

@media (max-width: 768px) {
  .mk-demo-grid {
    grid-template-columns: 1fr;
  }
}

.mk-pane {
  padding: 12px 14px;
  min-width: 0;
}

.mk-code-pane {
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-code-block-bg);
}

@media (max-width: 768px) {
  .mk-code-pane {
    border-right: none;
    border-bottom: 1px solid var(--vp-c-divider);
  }
}

.mk-pane-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  margin-bottom: 10px;
}

.mk-code-pre {
  margin: 0;
  padding: 0;
  background: transparent;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.65;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  white-space: pre-wrap;
  word-break: break-word;
}

.mk-card-surface {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 16px;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.mk-p {
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-1);
}

.mk-p.mk-list {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}

.mk-p-content {
  flex: 1;
  min-width: 0;
}

.mk-h1 {
  font-size: 18px;
  line-height: 1.4;
}

.mk-bullet {
  color: var(--vp-c-brand-1);
  font-weight: 700;
  flex-shrink: 0;
  line-height: 1.7;
}

.mk-spacer {
  height: 6px;
}

.mk-divider {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0 4px;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.mk-divider::before,
.mk-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  border-top: 1px dashed var(--vp-c-divider);
}

.mk-reveal-btn {
  margin-top: 8px;
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px dashed var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}

.mk-reveal-btn:hover {
  opacity: 0.85;
}

.mk-cloze {
  display: inline-block;
  margin: 0 3px;
  padding: 1px 8px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.mk-cloze.revealed {
  background: #dcfce7;
  color: #166534;
  border-color: #86efac;
}

.mk-audio-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 0 4px;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(14, 165, 233, 0.14);
  color: #0284c7;
  font-size: 12px;
  font-weight: 600;
}

.mk-card-ref {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 7px;
  border-radius: 6px;
  background: rgba(139, 92, 246, 0.14);
  color: #7c3aed;
  font-size: 13px;
  font-weight: 500;
}

.mk-inline-math {
  font-family: 'Cambria Math', 'Times New Roman', serif;
  font-style: italic;
  background: var(--vp-c-bg-soft);
  padding: 1px 6px;
  border-radius: 4px;
  margin: 0 2px;
}

.mk-block-math {
  font-family: 'Cambria Math', 'Times New Roman', serif;
  font-size: 16px;
  line-height: 1.8;
  text-align: center;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  white-space: pre-line;
}

.mk-gallery {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mk-gallery.multi {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.mk-pic-box {
  border: 1px dashed var(--vp-c-divider);
  border-radius: 8px;
  padding: 14px 10px;
  text-align: center;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.mk-mask-canvas {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;
  padding: 10px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.mk-mask-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.mk-mask-label {
  color: var(--vp-c-text-2);
  font-weight: 600;
  flex-shrink: 0;
}

.mk-mask-rect {
  flex: 1;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid #eab308;
  background: rgba(250, 204, 21, 0.25);
  color: #854d0e;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  transition: all 0.15s;
}

.mk-mask-rect:hover {
  background: rgba(250, 204, 21, 0.38);
}

.mk-mask-rect.open {
  border-color: #86efac;
  background: #dcfce7;
  color: #166534;
}

.mk-choice-box {
  margin-top: 4px;
}

.mk-choice-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--vp-c-text-3);
  margin-bottom: 6px;
}

.mk-tag {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-bg-mute);
}

.mk-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mk-option {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
}

.mk-option:hover {
  border-color: var(--vp-c-brand-1);
}

.mk-option.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.mk-option.correct,
.mk-option.correct-reveal {
  border-color: #16a34a;
  background: rgba(22, 163, 74, 0.12);
  color: #15803d;
}

.mk-option.wrong {
  border-color: #dc2626;
  background: rgba(220, 38, 38, 0.12);
  color: #b91c1c;
}

.mk-opt-text {
  flex: 1;
}

.mk-opt-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  flex-shrink: 0;
}

.mk-opt-badge.ok {
  background: #dcfce7;
  color: #15803d;
}

.mk-opt-badge.err {
  background: #fee2e2;
  color: #b91c1c;
}

.mk-opt-letter {
  font-weight: 700;
  flex-shrink: 0;
}

.mk-submit-multi {
  margin-top: 8px;
  padding: 6px 14px;
  border-radius: 6px;
  border: none;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.mk-demo-note {
  padding: 9px 14px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.mk-ext-icon {
  font-size: 11px;
  margin-left: 2px;
}
</style>
