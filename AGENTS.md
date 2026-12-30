# AGENTS — eaclip-docs（EaClip 官网）

Docusaurus 3 静态站。手册由产品仓 `ceastld/eaclip` main 的 `docs/` 生成。生产同步时，更新日志取自 GitHub Latest 对应标签。更新说明可在 `updates/<版本号>.md` 单独改写和配图，见 README。

## 边界

| 做 | 不做 |
|----|------|
| 改站点外壳：配置、样式、同步脚本、workflow | 直接改 `docs/*.md`（会被下一次同步覆盖） |
| 内容问题 → 改产品仓 `docs/` 并通过其公开安全检查 | 往站点放 token、内部路径、私有信息 |
| 推 `main` → Cloudflare Workers Builds 部署 | `docusaurus deploy`（GitHub Pages） |

## 命令

```powershell
npm ci
node scripts/sync-user-docs.mjs --src ../eaclip/docs
npm run build
```

- 产品主页与讨论入口在 `src/pages/`，文档使用 `routeBasePath: 'docs'`。旧文档路径在 `static/_redirects` 保留跳转。
- `.md` 按 CommonMark 解析（`markdown.format: 'detect'`），不支持 MDX 组件。
- 侧栏来自 `sidebars.generated.json`（脚本生成）。
- `wrangler.jsonc` 是 Workers 配置（`assets.directory: build`），**不要**写 `pages_build_output_dir`。
- push `main` = 生产发布；未经用户要求不 push。
