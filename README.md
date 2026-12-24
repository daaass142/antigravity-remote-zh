# antigravity-remote-zh

Google Antigravity Remote Control 网页端中文汉化与界面增强油猴脚本（v2.10.0）。

## 安装

安装 Tampermonkey、Violentmonkey，或在 iOS Safari 中使用 Userscripts / Stay，打开以下链接安装：

https://raw.githubusercontent.com/daaass142/antigravity-remote-zh/main/dist/antigravity-remote-zh.user.js

## 功能

- **界面汉化与自动补全词典**：内置词库覆盖桌面端、移动端及 `antigravity.static.usercontent.goog` 沙箱 `iframe`；遇到词库未收录的新英文 UI 文案时，自动调用 Google 公开翻译接口（`translate.googleapis.com`）批量补全并持久化缓存到本地，可在油猴菜单中独立开关或清空缓存。
- **模型用量双限额常驻展示**：在输入框底部工具栏直接显示当前所选模型分组的 **5 小时限额** 与 **周限额**（自动按剩余比例红/黄/绿高亮），切换 Gemini / Claude / GPT 模型自动切换对应分组，点击可弹出全部模型分组的用量进度条与重置倒计时。
- **标签页同步会话标题**：自动从当前活跃会话状态或侧边栏读取会话名称，实时更新浏览器标签页标题，切换或重命名会话时自动跟随，退出会话后恢复默认标题。
- **Git 分支展示与复制**：从前端 Redux 状态读取当前会话分支，在模型选择器右侧显示分支名和 `ahead/behind`；单击直接复制当前分支名，双击弹出分支列表（当前分支与主干优先，支持在数百个分支中关键词搜索并点击/回车复制），非 Git 对话自动隐藏。
- **菜单描述换行**：取消斜杠命令等菜单描述的单行省略截断，改为自动换行。
- **隐藏下载按钮**：隐藏左下角 `Download Desktop App` 入口。
- **降低监听开销**：用 `takeRecords()` 替代周期性重建 Observer，移除 `class` 监听与 `pointerenter` 触发，跳过流式 Markdown 正文区域。

## 目录结构

```text
src/
  meta.js                       # UserScript 元数据头
  main.js                       # 入口、来源校验与油猴菜单
  core/i18n-engine.js           # 文本替换与 MutationObserver 调度
  core/dom-bus.js               # 共享 document.body 轻量化观察总线
  features/ui-enhancements.js   # 样式注入（描述换行、隐藏下载按钮）
  features/auto-translate.js    # Google 翻译自动补全与本地持久化词典
  features/branch-indicator.js  # Git 分支徽章与分支列表弹窗
  features/quota-indicator.js   # 当前模型 5 小时与周限额常驻徽章与详情弹窗
  features/page-title.js        # 浏览器标签页自动同步当前会话标题
  i18n/exact.json               # 基础精确词条映射
  i18n/extra.json               # 补充与润色 UI 词条映射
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
