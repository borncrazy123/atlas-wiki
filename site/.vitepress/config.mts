import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Atlas Wiki',
  description: 'Atlas Wiki 知识库',
  base: '/atlas-wiki/',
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
      { icon: 'github', link: 'https://github.com/borncrazy123/atlas-wiki' },
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
  },
})
