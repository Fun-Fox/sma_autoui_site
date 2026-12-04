/**
 * 产品页配置：发布仓库、下载兜底地址与文案里的版本信息。
 * 正式发布后只需改这里，或让页面运行时从 manifest.json 覆盖。
 */
export const siteConfig = {
  name: "灵犀中枢",
  nameEn: "Lingxi Hub",

  // 站点同源的发布清单（由 public/release 提供，客户端更新源也可用这个地址）
  manifestUrl: "/release/manifest.json",

  // 读不到清单时的兜底下载地址：安装包体积大，放在 GitHub Release
  downloadUrl:
    "https://github.com/Fun-Fox/sma_autoui_site/releases/download/v1.20261204.1159/LingxiStudio-Setup.exe",

  docsUrl: "https://gitee.com/callfans/sma_autoui/tree/master/docs",
  repoUrl: "https://gitee.com/callfans/sma_autoui",
  feedbackUrl: "https://gitee.com/callfans/sma_autoui/issues",

  // 兜底版本信息，页面加载后会尝试用 manifest.json 覆盖
  version: "1.20261204.1159",
  releaseDate: "2026-12-04",
  packageSize: 0,
  sha256: "",

  system: {
    os: "Windows 10 / 11（64 位）",
    memory: "8GB 及以上",
    disk: "2GB 可用空间",
  },
};
