import { defineConfig } from 'vitepress'

const guideTitle = '墨墨记忆卡 · 人类制卡指南'

export default defineConfig({
  base: '/markji-card-guide/',
  lang: 'zh-CN',
  title: guideTitle,
  description: '写给普通用户的墨墨记忆卡制卡教程：看懂就上手、例子可直接点、模板一键抄',
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/markji-card-guide/logo.svg' }]
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '墨墨记忆卡<span class="nav-badge">人类制卡指南</span>',

    nav: [
      { text: '新手上手', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '直接抄模板', link: '/templates/', activeMatch: '^/templates/$' },
      { text: '常用排版与卡型', link: '/syntax/text-and-paragraph', activeMatch: '/syntax/' },
      { text: 'AI 与批量提效', link: '/workflow/ai-prompts', activeMatch: '/workflow/' },
      { text: '进阶与排错', link: '/reference/common-errors', activeMatch: '/reference/|/templates/openapi-and-ai' }
    ],

    sidebar: [
      {
        text: '新手 3 分钟上手',
        collapsed: false,
        items: [
          { text: '🚀 3 分钟做出第一张卡', link: '/guide/getting-started' },
          { text: '🏆 高质量制卡标准', link: '/guide/best-practices' },
          { text: '📋 常用卡片模板库', link: '/templates/' },
          { text: '🎬 视频教程与创作者', link: '/guide/resources' }
        ]
      },
      {
        text: '常用卡型与排版',
        collapsed: false,
        items: [
          { text: '✏️ 富文本、列表与挖空', link: '/syntax/text-and-paragraph' },
          { text: '☑️ 选择题与答案解析', link: '/syntax/choices' },
          { text: '∑ 数学公式与公式挖空', link: '/syntax/formulas' },
          { text: '🖼️ 图片、遮罩与语音', link: '/syntax/media-and-mask' },
          { text: '🔗 网页链接与卡片引用', link: '/syntax/links-and-refs' }
        ]
      },
      {
        text: 'AI 与批量提效',
        collapsed: false,
        items: [
          { text: '🤖 0 门槛 AI 制卡', link: '/workflow/ai-prompts' },
          { text: '📦 批量制卡与导入', link: '/workflow/batch-making' },
          { text: '🔊 快捷语音与补语音', link: '/workflow/batch-audio' },
          { text: '🧱 Markdown 与表格说明', link: '/guide/markdown-and-boundaries' }
        ]
      },
      {
        text: '进阶与开发者专区',
        collapsed: true,
        items: [
          { text: '⚙️ 底层语法、转义与嵌套', link: '/syntax/basics' },
          { text: '🔌 OpenAPI 写卡规范', link: '/templates/openapi-and-ai' },
          { text: '🚨 18 个常见报错排查', link: '/reference/common-errors' },
          { text: '✅ 批量发布前自查清单', link: '/reference/checklist' }
        ]
      },
      {
        text: '关键参考来源',
        collapsed: true,
        items: [
          {
            text: '📄 AI 制卡注意文档',
            link: 'https://tutuji333.github.io/markji-faq/questions/content/card-syntax-guide/'
          },
          { text: '🔌 墨墨开放 API 文档', link: 'https://open.maimemo.com/#/' }
        ]
      }
    ],

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (text) => {
              if (typeof Intl !== 'undefined' && Intl.Segmenter) {
                const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' })
                const tokens = []
                for (const { segment, isWordLike } of segmenter.segment(text)) {
                  if (isWordLike) tokens.push(segment.toLowerCase())
                }
                return tokens
              }
              return text.toLowerCase().split(/[\s\-_.,，。、：:；;！？!?()（）[\]【】/]+/).filter(Boolean)
            }
          },
          searchOptions: {
            fuzzy: 0.1,
            prefix: true,
            boost: {
              title: 8,
              titles: 5,
              text: 1
            }
          }
        },
        translations: {
          button: {
            buttonText: '搜索教程或例子',
            buttonAriaLabel: '搜索教程或例子'
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    docFooter: {
      prev: '上一节',
      next: '下一节'
    },

    darkModeSwitchLabel: '外观模式',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/tutuji333/markji-card-guide' }
    ],

    footer: {
      message: '墨墨记忆卡制卡实用指南 · 左侧看写法，右侧直接点效果',
      copyright:
        '内容整理自官方文档与社区实测样本 · 更新至 2026-11-12 · ' +
        '<a href="https://tutuji333.github.io/markji-faq/questions/content/card-syntax-guide/" target="_blank" rel="noreferrer">AI 制卡注意文档</a> / ' +
        '<a href="https://open.maimemo.com/#/" target="_blank" rel="noreferrer">墨墨开放 API</a>'
    }
  }
})
