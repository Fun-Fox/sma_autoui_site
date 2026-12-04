# 灵犀中枢 · 官网

灵犀自动化（Lingxi Studio）的产品与下载页。Astro 静态站，部署在 Vercel，
只提供桌面端安装包下载，不包含框架与脚本源码。

## 目录结构

```text
src/                     页面、组件与样式
public/release/          发布清单与成品
  manifest.json          客户端更新源
  framework/*.whl        编译后的框架（.pyd）
  scripts/scripts-*.zip  脚本包
astro.config.mjs
```

## 本地开发

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # 产物输出到 dist/
npm run preview
```

## 发布

页面运行时读取 `/release/manifest.json` 显示版本、大小与 SHA256；读取失败时
回落到 `src/config.ts` 里的兜底值。

发布由主仓库 `sma_autoui` 的脚本完成：

```powershell
powershell -ExecutionPolicy Bypass -File tools\release.ps1
```

脚本会更新 `public/release/`、提交并推送本仓库，Vercel 自动重新部署；
桌面安装包约 755MB，上传到 GitHub Release，manifest 中使用绝对地址。

## 部署

Vercel 导入本仓库后保持默认配置即可：

| 配置 | 值 |
| --- | --- |
| Framework Preset | `Astro` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | 无 |

## 说明

- 仓库只放成品，不放框架源码；
- 安装包放在 GitHub Release，不进入仓库；
- 更新源：
  `https://raw.githubusercontent.com/Fun-Fox/sma_autoui_site/main/public/release/manifest.json`