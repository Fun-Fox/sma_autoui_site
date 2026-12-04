# 灵犀中枢 · 官网

灵犀自动化（Lingxi Studio）的产品与下载页。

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

脚本会更新 `public/release/`、提交并推送本仓库，Vercel 自动重新部署；
桌面安装包约 755MB，上传到 GitHub Release，manifest 中使用绝对地址。