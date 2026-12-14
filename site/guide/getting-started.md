# 快速开始

## 项目简介

HelloWorld_cc 是 `dsh-superagent` 原型的测试仓库：代理会响应 Issue 或评论中的 @ 提及，在 `agent/` 前缀的分支上创建 Pull Request，并在原线程中回复。

## 目录结构

```text
HelloWorld_cc/
├── bubble_sort.py             # 冒泡排序示例
├── review_agent_probe.py      # PR 评审探测脚本
├── site/                      # VitePress 文档源码
│   ├── .vitepress/config.mts  # 站点配置
│   ├── guide/                 # 指南
│   └── modules/               # 模块文档
├── docs/                      # 构建产物（GitHub Pages 发布目录）
└── .github/workflows/         # CI 工作流
```

## 本地预览文档

需要 Node.js 18+。

```bash
npm install
npm run docs:dev      # 启动开发服务器
npm run docs:build    # 构建到 docs/
npm run docs:preview  # 本地预览构建产物
```

::: tip 提示
站点 `base` 为 `/HelloWorld_cc/`，本地开发服务器地址为 `http://localhost:5173/HelloWorld_cc/`。
:::

## 运行 Python 示例

```bash
python bubble_sort.py
python review_agent_probe.py
```
