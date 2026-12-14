import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'HelloWorld_cc',
  description: 'HelloWorld_cc 项目文档',
  base: '/HelloWorld_cc/',
  outDir: '../docs',
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: '模块', link: '/modules/bubble-sort' },
    ],
    sidebar: [
      {
        text: '指南',
        items: [{ text: '快速开始', link: '/guide/getting-started' }],
      },
      {
        text: '模块文档',
        items: [
          { text: 'bubble_sort', link: '/modules/bubble-sort' },
          { text: 'review_agent_probe', link: '/modules/review-agent-probe' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/borncrazy123/HelloWorld_cc' },
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
  },
})
