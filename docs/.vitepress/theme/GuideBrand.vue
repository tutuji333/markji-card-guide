<script setup>
import { useData, withBase } from 'vitepress'
const { site, theme } = useData()
</script>

<template>
  <div class="guide-brand">
    <a class="brand-home" :href="withBase('/')">
      <img :src="withBase(theme.logo)" alt="" width="21" height="21">
      <span>{{ site.title }}</span>
    </a>
    <p class="brand-sources">参考：<a href="https://tutuji333.github.io/markji-faq/questions/content/card-syntax-guide/">AI 制卡注意文档</a><span aria-hidden="true"> · </span><a href="https://open.maimemo.com/#/">墨墨开放 API</a></p>
  </div>
</template>

<style scoped>
.guide-brand { height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 1px; white-space: nowrap; }
.brand-home { display: inline-flex; align-items: center; gap: 6px; color: var(--vp-c-text-1); font-size: 16px; font-weight: 600; line-height: 24px; }
.brand-sources { margin: 0; font-size: 12px; line-height: 18px; color: var(--vp-c-text-2); }
.brand-sources a { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 2px; }
@media (max-width: 420px) { .brand-home { font-size: 14px; } }
</style>
