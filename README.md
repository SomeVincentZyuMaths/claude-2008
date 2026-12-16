# 窗外，八月八日

[![哔哩哔哩 · 观看原片](https://img.shields.io/badge/哔哩哔哩-观看原片-FB7299?style=for-the-badge&logo=bilibili&logoColor=white)](https://www.bilibili.com/video/BV1hMkWzVEXW/)
[![阅读观影札记](https://img.shields.io/badge/GitHub%20Pages-阅读观影札记-1854A1?style=for-the-badge&logo=github)](https://somevincentzyumaths.github.io/claude-2008/)

富贵平安yyy《带着2026年的AI穿越回2008，它能帮我抓到凶手吗》（[BV1hMkWzVEXW](https://www.bilibili.com/video/BV1hMkWzVEXW/)）非官方观影札记，含完整剧透。

- [六天的录像](https://somevincentzyumaths.github.io/claude-2008/story.html) · 重排时间线，追查录像中断的十四秒。
- [账号停用之后](https://somevincentzyumaths.github.io/claude-2008/claude.html) · 对照片中提示和 Anthropic 公开资料。
- [晚上八点](https://somevincentzyumaths.github.io/claude-2008/evening.html) · 一扇新闻弹窗，两场倒计时。
- [同一个梦想](https://somevincentzyumaths.github.io/claude-2008/hope.html) · 再读一次片尾，看看谁还来得及打那通电话。

## 本地阅读

使用 Node.js 22 或 24，依次运行 `npm ci` 和 `npm run dev`。运行 `npm run build` 构建静态站点。主分支推送后由 GitHub Actions 发布。

## 画面来源与复现

文中画面均截自上方原片，供对应段落的评论与说明使用，原作权利归原权利人所有。时间码以 19 分 48.736 秒版本为准。首页取自 19:37 的桌面。

已提交 WebP 配图，可直接构建。重做配图需要本地原片和支持 WebP 的 FFmpeg。

```sh
node scripts/stills.mjs "path/to/video.mp4"
```

[截帧脚本](scripts/stills.mjs) 中的 second 指定原片秒数，box 指定橙框的位置和大小，crop 指定输出区域。脚本会覆盖同名配图。
