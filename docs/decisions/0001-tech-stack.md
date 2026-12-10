# 0001 用 Next.js + Payload 3 + Postgres 做 TypeScript 全栈底座

- 日期：2026-12-10
- 状态：已采纳

## 要解决什么

一个人、业余时间，要做一个能反复复用的出海内容站底座：前台给读者看，后台自己管内容，换方向时成本低。

## 决定

- 框架：Next.js 16，前后台一套代码。
- 后台和内容：Payload 3（MIT，嵌在 Next.js 里，自动生成后台）。4.0 还是测试版，暂不使用。官方托管已暂停新注册，自托管。
- 数据库：Postgres。本地用 docker compose，线上用 Neon（免费版 100 个项目，一个站一个项目）。
- 部署：Vercel 起步（开始商用时升级 Pro），代码不依赖 Vercel 独有 API，保留迁移到 Cloudflare 的可能。
- 结构：`src/core`（底座）与 `src/niche`（行业层）分开，ESLint 禁止 core 引用 niche。开第二个站时再把 core 抽成共享包（Turborepo）。

## 放弃的选项

- Astro：纯内容站更快，但底座要放会员、后台和 AI，而 Payload 只能跑在 Next.js 里。
- Java 后端：熟悉，但前后端两套语言，一个人维护成本高。
- 每个站复制一份模板：框架安全更新频繁，站点越多打补丁越累。

## 结果（做完后补）
