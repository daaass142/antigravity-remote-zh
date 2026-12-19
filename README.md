# antigravity-remote-zh

Google Antigravity Remote Control 网页端中文汉化与界面增强油猴脚本（v2.4.0），本地离线运行，无外部网络请求。

## 安装

安装 Tampermonkey、Violentmonkey，或在 iOS Safari 中使用 Userscripts / Stay，打开以下链接安装：

https://raw.githubusercontent.com/daaass142/antigravity-remote-zh/main/dist/antigravity-remote-zh.user.js

## 功能

- **界面汉化**：覆盖桌面端、移动端及 `antigravity.static.usercontent.goog` 沙箱 `iframe`，支持在油猴菜单中开关。
- **Git 分支展示与复制**：从前端 Redux 状态读取当前会话分支，在模型选择器右侧显示分支名和 `ahead/behind`；点击弹出分支列表（当前分支置顶，分支较多时默认展示前 20 个并支持关键词搜索全部分支），点击任意分支复制到剪贴板，非 Git 对话自动隐藏。
- **菜单描述换行**：取消斜杠命令等菜单描述的单行省略截断，改为自动换行。
- **隐藏下载按钮**：隐藏左下角 `Download Desktop App` 入口。
- **降低监听开销**：用 `takeRecords()` 替代周期性重建 Observer，移除 `class` 监听与 `pointerenter` 触发，跳过流式 Markdown 正文区域。

## 目录结构

```text
src/
  meta.js                       # UserScript 元数据头
  main.js                       # 入口、来源校验与油猴菜单
  core/i18n-engine.js           # 文本替换与 MutationObserver 调度
  features/ui-enhancements.js   # 样式注入（描述换行、隐藏下载按钮）
  features/branch-indicator.js  # Git 分支徽章与分支列表弹窗
  i18n/exact.json               # 精确词条映射
  i18n/patterns.json            # 正则替换规则
scripts/build.mjs               # 打包脚本
test/build.test.mjs             # 词库、构建与单元测试
dist/antigravity-remote-zh.user.js
```

## 构建与测试

需要 Node.js >= 18，无第三方依赖：

```bash
npm run build   # 打包生成 dist/antigravity-remote-zh.user.js
npm test        # 运行测试
npm run check   # 语法检查
```

## 许可

[MIT](./LICENSE)
