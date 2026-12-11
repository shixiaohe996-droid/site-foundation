# site-foundation

可复用的出海内容站底座。第一个站：面向美国读者的中国食补与饮食文化。

- 前台：Next.js 16（文章、食材、菜谱、订阅、法律页面、sitemap、RSS）
- 后台：Payload 3，访问 `/admin`
- 数据库：Postgres（本地 docker，线上 Neon）

项目规则见 [AGENTS.md](./AGENTS.md)，决策记录见 [docs/decisions](./docs/decisions)。

## 本地运行

```bash
cp .env.example .env              # 填 PAYLOAD_SECRET：openssl rand -hex 32
docker compose up -d              # 启动本地 Postgres
pnpm install
pnpm dev                          # http://localhost:3000 ，后台 /admin
```

第一次打开 `/admin` 会让你创建管理员账号。

`pnpm test:int` 会自动使用单独的 `site_foundation_test` 库（第一次需要先创建它），不要让测试连到 `pnpm start` 用的库：测试会以开发模式直接改库结构，之后生产迁移就会拒绝执行。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | 本地开发 |
| `pnpm typecheck` | TypeScript 检查 |
| `pnpm lint` | ESLint（含 core 不能引用 niche 的规则） |
| `pnpm test:int` | 单元和集成测试 |
| `pnpm build` | 生产构建（需要数据库） |
| `pnpm generate:types` | 改了 collection 后重新生成类型 |
| `pnpm generate:importmap` | 改了后台组件后重新生成 |

## 结构

```
src/
  core/            底座：SEO、合规、订阅、商品、支付接口、AI 接口
  niche/           行业层：Articles、Ingredients、Recipes 及查询
  site.config.ts   品牌、颜色、导航、功能开关、合规文案
  app/(frontend)/  前台页面
  app/(payload)/   后台（Payload 生成，一般不用改）
docs/
  decisions/       决策笔记
  worklog/         工作日志（写文章的素材）
```

## 换一个方向

1. 改 `src/site.config.ts`：品牌、颜色、导航、合规文案。
2. 替换 `src/niche/collections` 和 `src/niche/data.ts`。
3. 替换 `src/app/(frontend)` 下对应的页面。
4. `src/core` 不动。

## 已有功能

- 文章、食材、菜谱三类内容，支持草稿；文章和食材发布前必须勾选"健康措辞已检查"。
- schema.org 结构化数据：Article、FAQ、Recipe、WebSite。
- sitemap、robots、RSS、canonical 和 Open Graph。
- 邮件订阅（存在自己的数据库，带防垃圾字段）。
- 联盟商品：`rel="sponsored"` 外链，页面自动显示联盟披露。
- 健康免责声明、披露页、隐私政策模板。

## 还没做（有开关或接口，默认关闭）

- 数字产品和会员（`src/core/payments`，计划用 Stripe Managed Payments）
- AI 顾问（`src/core/ai`，计划用 pi-ai + Gemini API key）
- 订阅者同步到邮件服务（如 Resend）
- 图片云存储（线上部署时接 Vercel Blob 或 Cloudflare R2）
- Tailwind / 组件库（目前是精简的 CSS 变量，换品牌只改 `site.config.ts` 的颜色）

## 部署（Vercel + Neon）

1. 在 Neon 新建项目，拿到连接串。
2. 在 Vercel 导入仓库，设置 `DATABASE_URL`、`PAYLOAD_SECRET`、`NEXT_PUBLIC_SITE_URL`。
3. 接入图片存储（Vercel 的文件系统不持久，上传前必须接 Blob 或 R2）。
4. Vercel 免费版仅限非商业用途，开始放联盟链接或收款前升级 Pro。
