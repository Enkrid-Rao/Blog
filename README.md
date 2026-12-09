# rxx — 个人索引

`rxx` 的个人博客：数学、代码与文字之间的一些记录。笔记长期维护，日志按时间走，实验室留给还没成型的东西。

在线访问：https://www.251890411.xyz（`251890411.xyz` 会跳到 www）

## 技术栈

- **框架**：Astro 6（静态输出）+ TypeScript + 原生 CSS（无 Tailwind）
- **数学渲染**：KaTeX（构建时 `remark-math` + `rehype-katex`）；`package.json` 的 `overrides.katex` 锁定 0.19.1，必须与根依赖一致，否则 `rehype-katex` 会拉入 0.16.47，生成的旧 class（`base`/`sizing`）与新版 CSS（`katex-base`/`katex-sizing`）不匹配，导致下标、分式等缩放样式失效。
- **搜索**：构建时生成 `search-index.json`，浏览器内匹配，⌘K / Ctrl+K 打开，无第三方搜索库
- **字体**：JetBrains Mono（本地优先）、Noto Serif SC（显示子集）、Inter、Instrument Serif
- **部署**：Vercel 静态（`outputDirectory: dist`）
- **许可证**：内容 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)，代码 MIT

## 本地开发

```bash
npm install          # 安装依赖
npm run dev          # 开发服务器（热重载），默认 http://localhost:4321
npm run build        # 构建到 dist/
npm run preview      # 预览生产构建
npx astro check      # 类型检查
```

## 目录结构

```
src/
├─ content.config.ts            # 内容集合 schema
├─ content/notes/**/*.md        # 34 篇笔记（数论 / 线性代数 / 力学 / 数据结构）
├─ data/
│  ├─ site.ts                   # 站点名 / 导航 / hero
│  ├─ taxonomy.ts               # 学科 / 课程 / 章节元数据
│  ├─ posts.ts                  # 日志与类型路由
│  └─ projects.ts               # 实验室项目
├─ lib/
│  ├─ notes.ts                  # 排序、阅读时长、日期
│  ├─ math.ts                   # 标题行内公式
│  ├─ tags.ts                   # 标签聚合
│  └─ search.ts                 # 搜索匹配
├─ layouts/                     # BaseLayout、NoteLayout
├─ components/                  # 导航、页脚、笔记树、目录、⌘K 搜索等
├─ pages/                       # 首页 / 笔记（学科·课程·详情）/ 日志（类型·详情）
│                               # 实验室（详情·资源）/ 标签 / 归档 / 使用说明
│                               # 搜索 / RSS / search-index.json / 404
└─ styles/                      # global / home / pages / note / search
```

## 页面与交互

- 笔记：`/notes` 为课程总览（课程卡 + 最近更新，不放侧栏）；`/notes/[subject]` 按学科列课程；`/notes/[subject]/[course]` 用可折叠章节展示篇目，支持「全部展开 / 收起」和章节锚点。
- 笔记详情：桌面三栏（课程树 256px / 正文 720px / 本页目录），移动端目录折叠；行间公式不加边框和底色，长公式独立横向滚动。
- 阅读样式：笔记页页头的 `Aa` 按钮可切换标准 / 书卷 / 紧凑 / 专注四种样式，并可调整字号；偏好存在 `localStorage`。`专注` 会收起两侧栏，正文居中。
- 正文增强：GitHub 风格提示块（`> [!THEOREM]`、`> [!PROOF]`、`> [!NOTE]` 等）在构建时转成带颜色的卡片；标题悬停出现锚点；代码块带语言标签与复制按钮；亮色主题使用浅色代码高亮。
- 日志：`/writing` 与 `/writing/[type]`（随笔 / CTF / 项目），详情页 `/writing/[slug]`。
- 实验室：`/lab`、`/lab/diary`、`/lab/resources`（预留，不实现上传）。
- 索引：`/tags`、`/tags/[tag]`、`/archive`、`/guide`。
- 搜索：页头按钮或 ⌘K / Ctrl+K 打开面板，`/search` 为完整结果页；索引按需加载，不预取。

## 新增笔记

新建 `src/content/notes/<subject>/<course>/<chapter>/<order>-<slug>.md`，例如：

```
src/content/notes/math/number-theory/03-arithmetic-functions/07-example.md
```

```yaml
---
title: "§3.7 标题（可含 $公式$）"
description: "一句话摘要"
subject: math
course: number-theory
chapter: 03-arithmetic-functions
order: 7
updated: 2026-11-12
tags: [数论, 数论函数]
featured: false
draft: false
---
```

`order` 控制章内顺序，`updated` 用于归档和「最后更新」，`tags` 会自动进入 `/tags`，`draft: true` 不参与构建。新增章节或课程时，先在 `src/data/taxonomy.ts` 补 `ChapterId` / `CourseId` 和对应记录。

公式写法约定：符号和短表达式用 `$...$`；独立单式用 `$$...$$`；多步推导用 `$$\begin{aligned}...\end{aligned}$$` 并以 `&=` 对齐；分段函数用 `cases`。不要把整段中文塞进 `\text{}`，定理陈述和证明步骤放回正文。

## 字体说明

- **JetBrains Mono**：本地优先。`src/styles/global.css` 顶部用 `@font-face` 的 `local(...)` 先找本地安装的字体，找不到再回退到 `public/fonts/jetbrains-mono/*.woff2`。代码统一用 `var(--font-mono)`。
- **Noto Serif SC**：`public/fonts/noto-serif-sc-display-v2.woff2` 是**仅含显示字符的子集**（Google Fonts `text=` 生成，当前 508 字）。新增标题用到了新汉字后，需要重新生成子集，否则会回退到系统宋体。必须用固定字重 `wght@500` 生成静态字体；可变字体 `wght@400..600` 会让个别字显示成不同粗细。字体文件名带 `-vN` 版本号：更新子集时递增版本号并同步改 `global.css` 的引用，否则浏览器缓存会让访客继续用旧字体。

## 部署到 Vercel

1. 仓库已与 Vercel 项目 `blog` 关联（`.vercel/project.json`），`buildCommand` 和 `outputDirectory` 已写在 `vercel.json`。
2. Vercel 项目的主域名是 `www.251890411.xyz`，apex 会 307 到 www；`vercel.json` 只保留 `blog` → www 的 301，**不要再加 www → apex**，否则两边会互相跳转。
3. 若以后想让 `blog.251890411.xyz` 直接服务：在 Spaceship 加 CNAME 指向 `cname.vercel-dns.com`，在 Vercel 绑定域名，删掉 `vercel.json` 里的 blog 301，并设置环境变量 `SITE_URL=https://blog.251890411.xyz`。

## 旧站迁移说明

旧的 MkDocs 内容保留在 `docs/` 与 `mkdocs.yml`，本地 `site/` 保留但已不再跟踪。旧站的 26 条中文路径已在 `vercel.json` 中 301 到新站对应页面（首页不跳）。需要回滚时，用 `docs/` 重新构建 MkDocs 即可。
