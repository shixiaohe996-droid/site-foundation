# AGENTS.md

本文件是给 AI 编程助手（Claude Code、Codex 等）和人共用的项目规则。动手前先读完。

## 项目是什么

一个可复用的出海内容站底座。第一个站是面向美国读者的中国食补和饮食文化站。
目标：换方向时只换"行业层"，底座不动。

## 目录与边界

| 目录 | 归属 | 说明 |
| --- | --- | --- |
| `src/core/` | 底座 | SEO、合规组件、邮件订阅、商品模型、支付和 AI 的接口。每个站都一样。 |
| `src/niche/` | 行业层 | 本站的内容类型（Articles、Ingredients、Recipes）和查询。换方向时替换。 |
| `src/site.config.ts` | 站点配置 | 品牌、颜色、导航、功能开关、合规文案。 |
| `src/app/(frontend)/` | 页面 | 组合 core 和 niche。 |
| `docs/decisions/` | 决策笔记 | 每个重要决定一篇，见下文。 |

硬规则：

- `src/core` 不能引用 `src/niche`。ESLint 会报错，不要绕过。
- `src/core` 里不出现任何行业词（食补、枸杞等）。行业相关的文案放 `site.config.ts` 或 `src/niche`。
- 新功能先加开关（`siteConfig.features`），默认关闭，用到时再打开。

## 内容规则（健康声明）

站点讨论食物和身体，必须遵守：

- 只用传统和一般性表述：如 "traditionally used"、"in Chinese food culture"、"may support"、"helps maintain"。
- 不说某种食物能治疗、治愈、预防或缓解某种疾病（treat / cure / prevent / heal + 疾病名）。
- 不写剂量建议；只写菜谱里的常见用量。
- 涉及孕期、哺乳、服药、慢性病的人群，写进 `cautions`，并建议咨询医生。
- 文章和食材在发布前必须勾选 "Health wording checked"，代码会拦截未勾选的发布。
- 每个含联盟链接的页面都显示联盟披露；联盟链接一律 `rel="sponsored nofollow noopener"`。

## 商品与变现

- 第一版只实现 `affiliate`（外链）。`digital`、`membership` 只保留字段和接口。
- 不做实物销售（进口食品涉及 FDA 设施注册、Prior Notice 和各州销售税）。
- 支付走 `src/core/payments` 的 `PaymentProvider` 接口，不要在页面里直接调用 Stripe。

## AI

- `src/core/ai` 默认关闭。实现时只用项目的 API key（如 `GEMINI_API_KEY`），绝不用个人订阅额度服务访客。

## 工作方式

- 动手前先在 `docs/decisions/` 写决策笔记（模板见 `docs/decisions/TEMPLATE.md`）：要解决什么、选了什么、放弃了什么、为什么。做完补上结果。
- 每次工作结束，在 `docs/worklog/` 当月文件里记几行：做了什么、卡在哪、怎么解决、有什么数据。这些是以后写文章的素材。
- 改了 collection 字段后运行 `pnpm generate:types` 和 `pnpm generate:importmap`。
- 只改任务需要的文件；不提交 `.env`、密钥、构建产物。

## 验证

提交前至少运行：

```bash
pnpm typecheck
pnpm lint
pnpm test:int
pnpm build   # 需要本地 Postgres，见 README
```
