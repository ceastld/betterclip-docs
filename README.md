# EaClip 官网

EaClip 的产品主页、下载页、使用手册和社区入口，使用 [Docusaurus](https://docusaurus.io/) 生成。

- 官网：https://clip.alinko.cc/ （[ceastld/eaclip-docs](https://github.com/ceastld/eaclip-docs) 的 `main` 由 Cloudflare Workers 自动部署，Worker 沿用名称 `betterclip-docs`）
- 使用文档：https://clip.alinko.cc/docs/
- 讨论与反馈：https://clip.alinko.cc/community
- Cloudflare Pages 项目 `betterclip-docs`：https://betterclip-docs.pages.dev/ （需配置 `CLOUDFLARE_API_TOKEN` 后由 Actions 上传）
- 下载：[ceastld/eaclip Releases](https://github.com/ceastld/eaclip/releases/latest)

## 内容来源

文档同步脚本读取 `ceastld/eaclip` 的 `main` 分支，只发布下表列出的用户文档。生产同步时，`CHANGELOG.md` 单独读取 GitHub Latest 对应的正式标签，防止候选版本提前出现在下载页。请在产品仓修改正文，网站上的 `docs/*.md` 由脚本生成。新增手册页面要同时登记到 `scripts/sync-user-docs.mjs` 的 `PAGES`。

### 给某一版配图或改写说明

在 `updates/<版本号>.md` 写这一版的正文，例如 [0.32.22](updates/0.32.22.md)。图片放到 `static/img/updates/`，在正文用 `![说明](/img/updates/文件名.svg)` 引用。正文小标题从三级开始。同步保留产品仓的版本顺序、平台、版本说明和下载链接。没有改写稿的版本直接显示原文。撤掉改写稿并重新同步即可恢复原文。

正文和目录在版本号右侧显示发布日期。官网同步时按更新日志中的 Release 链接匹配 GitHub 正式发布，将 `published_at` 换算为北京时间，写入 `src/releaseDates.generated.json`。历史标题中的日期仅用于保持原有锚点。发版前试构建时，新版本没有发布日期，日期栏留空。正式同步若缺少对应的公开 Release，会在提交前报错。

执行 `npm run sync-docs`、`node --test scripts/edit-changelog.test.mjs` 和 `npm run build`，在 `/docs/changelog/` 核对结果。请用最新的产品仓 main，避免生成过时的记录。

| 分组 | 产品仓 docs/ 下的来源 |
| --- | --- |
| 手册首页 | README.md |
| 开始使用 | quick-start.md、install.md、macos.md、fusion.md |
| 剪贴板与收藏 | usage.md、favorites.md、cloud.md、devices.md、menu.md |
| 截图与录屏 | screenshot.md、pin.md、raishot.md、recording.md |
| 设置与进阶 | hotkeys.md、settings.md、features.md、favorite-image.md |
| 帮助与更新 | faq.md、known-issues.md、CHANGELOG.md |

首页、下载页、讨论入口在 `src/pages/`。下载链接取自同步后更新日志里首个正式版 `rust-v` 标签，没有匹配项时回退到 GitHub 最新正式版。应用图标来自 EaClip 的 `host/resources/fusion.svg` 和 `fusion.ico`，草地与小屋为本站生成的原创插画。

手册使用纯 Markdown。站点的 `src/components/GuideTools.tsx` 为部分小节增加练习和下载按钮。修改这些标题后，检查相应的章节锚点。旧文档路径通过 `static/_redirects` 跳转，从使用说明拆出的书签由同一组件定位。旧版更新记录 `legacy/legacy-changelog.md` 仅保留原页面，侧栏和手册搜索不再显示。

`scripts/sync-user-docs.mjs` 负责：映射文件名与侧栏顺序、改写相对链接、去掉 `> TODO（…）` 内部备注、生成 front matter 和 `sidebars.generated.json`，并在发现 token、本机路径、内网 IP 等疑似私有内容时拒绝生成。

## 自动更新

`.github/workflows/site.yml`：

- EaClip 正式发布后推送本站的 `clip-release` 通知分支。同步任务始终检出本站最新的 `main`，从产品仓读取文档，构建并核对更新日志、下载入口与手册后提交生成的页面。不要向通知分支合入代码。
- 推送 `main`、手动运行和 `repository_dispatch`（`user-docs-updated` / `clip-release`）也会触发同步。保留每半小时的定时任务作为补偿。
- 有 `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` 时，同时把 `build/` 上传到 Pages 项目 `betterclip-docs`。

| Secret | 用途 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | 可选：Account → Cloudflare Pages → Edit |
| `CLOUDFLARE_ACCOUNT_ID` | 可选：Cloudflare 账户 ID |

## 本地命令

```powershell
npm ci
npm run sync-docs        # 读取 ../eaclip/docs
# 仅在核对已发布版本时刷新日期，日常开发可直接使用仓库中的日期文件
gh api --paginate --slurp 'repos/ceastld/eaclip/releases?per_page=100' | node scripts/sync-release-dates.mjs
npm run start -- --host 127.0.0.1 --port 3000 --no-open
npm run typecheck
npm run build
node scripts/check-handbook.mjs  # 核对生成页面、练习及下载入口
npm run workers:deploy   # 手动部署 Worker（需 wrangler 登录）
npm run pages:deploy     # 手动上传 Pages（需 Pages 权限）
```

其它位置的 docs：`node scripts/sync-user-docs.mjs --src <路径>/docs`；`--check` 只检查是否需要更新。
