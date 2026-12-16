import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'

const essays = [
  { text: '六天的录像', link: '/story' },
  { text: '账号停用之后', link: '/claude' },
  { text: '晚上八点', link: '/evening' },
  { text: '同一个梦想', link: '/hope' }
]

export default defineConfig({
  lang: 'zh-CN',
  title: '窗外，八月八日',
  description: '富贵平安yyy《带着2026年的AI穿越回2008，它能帮我抓到凶手吗》观影札记',
  base: '/claude-2008/',
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/claude-2008/window.svg', type: 'image/svg+xml' }]],
  vite: {
    resolve: {
      alias: [{
        find: './VPNavBarTitle.vue',
        replacement: fileURLToPath(new URL('./theme/Brand.vue', import.meta.url))
      }]
    },
    ssr: { noExternal: ['@nolebase/vitepress-plugin-enhanced-readabilities', '@nolebase/ui'] }
  },
  themeConfig: {
    nav: [{ text: '首页', link: '/' }, { text: '观影札记', items: essays }],
    sidebar: [
      { text: '剧情与线索', items: essays.slice(0, 2) },
      { text: '片尾随笔', items: essays.slice(2) }
    ],
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Shanghai' }
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/SomeVincentZyuMaths/claude-2008' }],
    outline: { label: '本篇目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    footer: {
      message: '原片与画面来自 B 站 UP 主富贵平安yyy · 非官方观影札记，含完整剧透',
      copyright: '2026年12月16日 · GPT-6.3-Astra Low in Codex CLI'
    }
  }
})
