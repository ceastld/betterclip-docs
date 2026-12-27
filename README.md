# EaClip 官网

EaClip 的产品主页、下载页、使用手册和社区入口，使用 [Docusaurus](https://docusaurus.io/) 生成。

- 官网：https://clip.alinko.cc/ （Cloudflare Workers，push `main` 自动部署）
- 使用文档：https://clip.alinko.cc/docs/
- 讨论与反馈：https://clip.alinko.cc/community
- Cloudflare Pages 项目 `betterclip-docs`：https://betterclip-docs.pages.dev/ （需配置 `CLOUDFLARE_API_TOKEN` 后由 Actions 上传）
- 下载：[ceastld/eaclip Releases](https://github.com/ceastld/eaclip/releases/latest)

## 内容来源

文档同步脚本读取 `ceastld/eaclip` 的 `main` 分支，只发布下表列出的用户文档。请在产品仓修改正文，网站上的 `docs/*.md` 由脚本生成。

### 给某一版配图或改写说明

在 `updates/<版本号>.md` 写这一版的正文，例如 [0.32.22](updates/0.32.22.md)。图片放到 `static/img/updates/`，在正文用 `![说明](/img/updates/文件名.svg)` 引用。正文小标题从三级开始。同步保留产品仓的版本顺序、日期、平台、版本说明和下载链接。没有改写稿的版本直接显示原文。撤掉改写稿并重新同步即可恢复原文。

执行 `npm run sync-docs`、`node --test scripts/edit-changelog.test.mjs` 和 `npm run build`，在 `/docs/changelog/` 核对结果。请用最新的产品仓 main，避免生成过时的记录。

| 分组 | 产品仓 docs/ 下的来源 |
| --- | --- |
| 手册首页 | README.md |
| 开始使用 | quick-start.md、install.md、fusion.md |
| 剪贴板与收藏 | usage.md、favorites.md、cloud.md、devices.md、menu.md |
| 截图与录屏 | screenshot.md、pin.md、raishot.md、recording.md |
| 设置与进阶 | hotkeys.md、settings.md、features.md、favorite-image.md |
| 帮助与更新 | faq.md、known-issues.md、CHANGELOG.md |

首页、下载页、讨论入口在 `src/pages/`。下载链接取自同步后更新日志里首个正式版 `rust-v` 标签，没有匹配项时回退到 GitHub 最新正式版。应用图标来自 EaClip 的 `host/resources/fusion.svg` 和 `fusion.ico`，草地与小屋为本站生成的原创插画。

手册使用纯 Markdown。站点的 `src/components/GuideTools.tsx` 为部分小节增加练习和下载按钮。修改这些标题后，检查相应的章节锚点。旧文档路径通过 `static/_redirects` 跳转，从使用说明拆出的书签由同一组件定位。旧版更新记录 `legacy/legacy-changelog.md` 仅保留原页面，侧栏和手册搜索不再显示。

`scripts/sync-user-docs.mjs` 负责：映射文件名与侧栏顺序、改写相对链接、去掉 `> TODO（…）` 内部备注、生成 front matter 和 `sidebars.generated.json`，并在发现 token、本机路径、内网 IP 等疑似私有内容时拒绝生成。

## 自动更新

`.github/workflows/site.yml`：

- 触发：push `main`、手动、每 30 分钟定时、`repository_dispatch`（`user-docs-updated` / `clip-release`）。
- 从公开产品仓拉取 `docs/`，有变化时先构建验证，再提交生成的页面。
- 有 `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` 时，同时把 `build/` 上传到 Pages 项目 `betterclip-docs`。

| Secret | 用途 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | 可选：Account → Cloudflare Pages → Edit |
| `CLOUDFLARE_ACCOUNT_ID` | 可选：Cloudflare 账户 ID |

## 本地命令

```powershell
npm ci
npm run sync-docs        # 读取 ../eaclip/docs
npm run start -- --host 127.0.0.1 --port 3000 --no-open
npm run typecheck
npm run build
node scripts/check-handbook.mjs  # 核对生成页面、练习及下载入口
npm run workers:deploy   # 手动部署 Worker（需 wrangler 登录）
npm run pages:deploy     # 手动上传 Pages（需 Pages 权限）
```

其它位置的 docs：`node scripts/sync-user-docs.mjs --src <路径>/docs`；`--check` 只检查是否需要更新。
