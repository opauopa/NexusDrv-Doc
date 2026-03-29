import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Nexus-Driver',
  description: '高性能 Windows 内核驱动通信 SDK，提供物理内存读写、模块查询、输入模拟等能力',
  lang: 'zh-CN',
  base: '/NexusDrv-Doc/',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'Nexus-Driver',

    nav: [
      { text: '首页', link: '/' },
      { text: 'API 文档', link: '/api/overview' },
      { text: '更新日志', link: '/changelog' },
    ],

    sidebar: {
      '/api/': [
        {
          text: '开始使用',
          items: [
            { text: '免责声明与快速上手', link: '/api/overview' },
            { text: '状态码说明', link: '/api/status-codes' },
          ],
        },
        {
          text: 'API 参考',
          items: [
            { text: '模块初始化', link: '/api/init' },
            { text: '驱动管理', link: '/api/driver' },
            { text: '内存读写', link: '/api/memory' },
            { text: '模块信息', link: '/api/module' },
            { text: '特征码搜索', link: '/api/pattern' },
            { text: '内存分配', link: '/api/alloc' },
            { text: 'DLL 注入', link: '/api/injection' },
            { text: '输入模拟', link: '/api/input' },
            { text: '安全检测', link: '/api/security' },
          ],
        },
      ],
    },

    socialLinks: [],

    footer: {
      message: '仅供合法软件开发与安全研究使用',
      copyright: 'Copyright © 2024 NexusDrv Team',
    },
  },
})
