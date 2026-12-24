// ==UserScript==
// @name         Antigravity 远程控制网页全量汉化 (Remote Control 中文)
// @namespace    https://antigravity.google/
// @version      2.10.0
// @description  为 Google Antigravity Remote Control 手机端与桌面端网页界面（含 antigravity.static.usercontent.goog 沙箱 iframe）提供全量中文本地化、Google 翻译自动补全本地词典、标签页自动同步会话标题、当前模型 5 小时与周限额常驻展示、模型右侧 Git 分支展示与搜索复制、菜单描述自动换行及界面精简优化；兼容 iOS Safari（拦截 100 / Userscripts / Stay）与 Tampermonkey。
// @author       antigravity-zh-auto
// @license      MIT
// @match        https://antigravity.google/*
// @match        https://*.antigravity.google/*
// @match        https://antigravity.google.com/*
// @match        https://*.antigravity.google.com/*
// @match        https://antigravity.static.usercontent.goog/*
// @match        https://*.usercontent.goog/*
// @match        https://*.static.usercontent.goog/*
// @run-at       document-end
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @grant        GM_info
// @connect      translate.googleapis.com
// ==/UserScript==

(function () {
  'use strict';

  var AGY_SCRIPT_VERSION = "2.10.0";

  var I18N_DATA = {
    "exact": {
      "Working": "正在运行",
      "Projects": "项目列表",
      "No items found": "未找到任何内容",
      "No matching results": "无匹配结果",
      "Something went wrong": "出错了",
      "Something went wrong!": "出错了！",
      "Save": "保存",
      "Cancel": "取消",
      "Cancel Sending Message": "取消发送消息",
      "Confirm": "确认",
      "Edit": "编辑",
      "Change": "更改",
      "Close": "关闭",
      "Back": "返回",
      "Delete": "删除",
      "Rename": "重命名",
      "Renamed": "已重命名",
      "Refresh": "刷新",
      "Submit": "提交",
      "Try Again": "重试",
      "Dismiss": "关闭",
      "Toggle Fullscreen": "切换全屏",
      "Open Editor": "打开编辑器",
      "Configure": "配置",
      "Learn more.": "了解更多。",
      "Learn more": "了解更多",
      "Search by name": "按名称搜索",
      "Type to search...": "输入以搜索...",
      "Filter": "筛选",
      "All": "全部",
      "Proceed": "继续执行",
      "Approve": "批准",
      "Reject": "拒绝",
      "Accept": "接受",
      "Accept and continue": "同意并继续",
      "Accept all": "全部接受",
      "Reject all": "全部拒绝",
      "Send all": "全部发送",
      "Skip": "跳过",
      "Copy": "复制",
      "Create": "创建",
      "Copied": "已复制",
      "Copied!": "已复制！",
      "Get Started": "开始体验",
      "Go Back": "后退",
      "Terminal": "终端",
      "Browser": "浏览器",
      "Editor": "编辑器",
      "Editor Window": "编辑器窗口",
      "Toggle Editor": "切换编辑器",
      "Output:": "输出:",
      "Description:": "描述:",
      "Prompt": "提示词",
      "Files Changed": "已修改文件",
      "Files modified by the agent in this conversation": "智能体在此会话中修改的文件",
      "File": "文件",
      "Files": "文件列表",
      "File not found": "文件未找到",
      "Recent Files": "最近使用的文件",
      "Search for files in the project...": "在项目中搜索文件...",
      "Search for commands...": "搜索命令...",
      "Search for conversations...": "搜索会话...",
      "Select category to search...": "选择要搜索的类别...",
      "Code Search": "代码搜索",
      "Artifact": "产物",
      "Artifacts": "产物文档",
      "Artifact Name": "产物名称",
      "Implementation Plan": "实施方案文档",
      "Walkthrough": "完成总结文档",
      "Comments": "评论",
      "Context": "上下文",
      "Thought Process": "思考过程",
      "Action required": "需要操作",
      "Blocked, needs input": "已受阻，需要输入",
      "Encountered an error": "遇到错误",
      "Error Details": "错误详情",
      "An error was thrown.": "抛出了一个错误.",
      "Failed to load image": "加载图片失败",
      "No results found": "未找到结果",
      "Clear": "清除",
      "Overview": "概览",
      "Review": "审查",
      "Review Changes": "审查更改",
      "Get Anything Done with Antigravity": "借助 Antigravity 搞定一切",
      "Build new features": "构建新功能",
      "Hand off a feature and come back to working code.": "交付功能需求，回来即可收获可用代码。",
      "Debug and fix": "调试与修复",
      "Automatically reproduce bugs, trace causes, test fixes.": "自动复现 Bug、追踪根因并测试修复方案。",
      "Research anything": "探索任何问题",
      "Ask about your code or any topic, get clear answers.": "询问代码或任何主题，获取清晰解答。",
      "Write and edit docs": "撰写与编辑文档",
      "Draft documents, emails, and notes that sound like you.": "起草贴合您个人风格的文档、邮件与笔记。",
      "Full View": "完整视图",
      "System": "跟随系统",
      "AI coding agents are known to have certain security limitations. Users should be aware of potential risks, including data exfiltration and possible code execution. Avoid processing highly sensitive data and verify all the actions taken by the agent.": "AI 编码智能体已知存在一定的安全局限性。用户应注意潜在风险，包括数据外泄和潜在的代码执行。请避免处理高度敏感的数据，并核实智能体执行的所有操作。",
      "Yes, I agree to help improve": "是的，我同意协助改进",
      "by allowing Google to collect and use my Interactions data, subject to the": "，允许 Google 收集并使用我的交互数据，并遵守",
      "Google Privacy Policy": "Google 隐私政策",
      "Legal Help": "法律帮助",
      "Visit Legal Help to ask for content changes for legal reasons.": "若出于法律原因需要申请更改内容，请访问法律帮助页面.",
      ". I understand I can choose to opt out later whenever I want via my settings.": ". 我理解我随时可以根据需要通过设置选择退出.",
      "Google does not control the availability or functionality of third party developer tools.": "Google 无法控制第三方开发者工具的可用性或功能.",
      "Your data from third party developer tools connected to your Antigravity instance may be shared with Google.": "从连接到您 Antigravity 实例的第三方开发者工具中获取的数据可能会与 Google 共享.",
      "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here:": "Google 不控制第三方开发者工具的可用性或功能。您在连接到 Antigravity 实例的第三方开发者工具中的数据可能会与 Google 共享。Google 将依据其隐私权政策保护此类数据，详见：",
      "Use Google Cloud project instead": "改用 Google Cloud 项目",
      "Continue with Google": "通过 Google 继续",
      "Previous": "上一步",
      "Next": "下一步",
      "Finish": "完成",
      "Yes, allow this time": "是，仅本次允许",
      "No": "否",
      "Yes, and always allow": "是，始终允许",
      "in this project": "此项目中",
      "when not in a project": "在不属于任何项目时",
      "Connect to WSL": "连接到 WSL",
      "Authentication Required": "需要身份认证",
      "Sign In": "登录",
      "There was an unexpected issue setting up your account.": "设置您的账户时出现意外问题。",
      "Continue with different account": "使用其他账号继续",
      "No conversations yet": "暂无会话",
      "Not Signed In": "未登录",
      "App": "应用设置",
      "Show all": "显示全部",
      "Bug Report": "问题报告 (Bug)",
      "Feature Request": "功能建议 (Feature)",
      "Auth and Billing": "身份验证与计费",
      "General Feedback": "通用反馈",
      "Description": "描述",
      "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:": "请详细描述您遇到的问题。您的反馈越具体详实，我们的团队就能越快跟进解决。建议包含以下信息：",
      "Steps to reproduce the issue": "重现问题的操作步骤",
      "Any error messages": "任何错误提示或异常报错",
      "Any relevant information": "其他任何相关信息或上下文",
      "Describe the bug you encountered...": "请详细描述您遇到的问题或缺陷…",
      "Please list the steps to reproduce the issue": "请列出重现该问题的具体操作步骤…",
      "Attach a screenshot (optional)": "附上屏幕截图（可选）",
      "Attach Antigravity server logs": "附加 Antigravity 服务端运行日志",
      "See Activity": "查看活动记录",
      "Get More AI Credits": "获取更多 AI 积分",
      "Check for Updates": "检查更新",
      "No updates available": "暂无可用更新",
      "Version": "版本信息",
      "Ask anything, @ to mention, / for actions": "输入任何问题，输入 @ 提及，输入 / 执行操作",
      "Commands": "命令",
      "to navigate": "进行导航",
      "to select": "进行选择",
      "Select Folder(s)": "选择文件夹",
      "Add Folder": "添加文件夹",
      "Display Options": "显示选项",
      "Delete Project": "删除项目",
      "Project deleted": "项目已删除",
      "Project already exists": "项目已存在",
      "Create New": "新建",
      "Use Existing": "使用现有项",
      "Create New Project": "新建项目",
      "New Conversation in Project": "在项目中新建会话",
      "Search tasks...": "搜索任务...",
      "Search conversations...": "搜索会话...",
      "Pin conversation": "置顶会话",
      "Unpin conversation": "取消置顶会话",
      "Archive Conversation": "归档会话",
      "Archive": "归档",
      "Conversation Archived": "会话已归档",
      "Undo": "撤销",
      "Delete Permanently": "永久删除",
      "Restore Conversation": "恢复会话",
      "Good response": "优质回答",
      "Bad response": "不佳回答",
      "Stop Execution": "停止执行",
      "Undo to this point": "撤销到此节点",
      "Name": "名称",
      "Schedule": "定时计划",
      "around": "大约",
      "Daily": "每天",
      "Monthly": "每月",
      "Monday": "周一",
      "Tuesday": "周二",
      "Wednesday": "周三",
      "Thursday": "周四",
      "Friday": "周五",
      "Saturday": "周六",
      "Sunday": "周日",
      "No scheduled tasks configured.": "尚未配置任何定时任务。",
      "New Scheduled Task": "新建定时任务",
      "Add Scheduled Task": "添加定时任务",
      "Cron expression e.g. 0 */6 * * *": "Cron 表达式，例如:0 */6 * * *",
      "New Project": "新建项目",
      "Quick Start": "快速入门",
      "No Project": "无项目关联",
      "Instantly create a new project and folder to start building.": "即刻创建新项目和文件夹以开始构建。",
      "Finalizing...": "正在完成...",
      "Record Audio": "录制音频",
      "Stop Recording": "停止录制",
      "Stop Recording and Send": "停止录制并发送",
      "See less": "收起",
      "Add Context": "添加到上下文",
      "Media": "媒体",
      "Mentions": "提及",
      "Actions": "操作",
      "Complete": "已完成",
      "Archived": "已归档",
      "Archived Only": "仅已归档",
      "Pinned Chats Only": "仅固定会话",
      "Run until the specified goal is completely finished.": "持续运行，直到指定的目标完全完成.",
      "Run an instruction on a recurring schedule or as a one-time timer.": "按周期计划或作为一次性定时器运行指令.",
      "Invoke a browser agent for web tasks.": "调用浏览器智能体执行网页任务.",
      "Interview me to align on a plan.": "通过访谈与我对齐方案.",
      "Invoke a team of agents to autonomously tackle large projects.": "调用智能体团队自主应对大型项目.",
      "Invoke the Boost multi-agent orchestrator for complex tasks.": "调用 Boost 多智能体编排器处理复杂任务.",
      "Plan carefully before executing a task.": "在执行任务前进行周密规划.",
      "Interactive guide to design and create a scheduled background automation. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\"). Also triggered by the /automation slash command.": "设计并创建后台定时自动化任务的交互式指南。当用户希望创建自动或周期性执行的定时任务（例如“每天早上汇总我的邮件”、“每周一发送待办清单”）时使用此技能，也可通过 /automation 斜杠命令触发。",
      "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill for those.": "管理与创建插件的完整指南——插件是将技能、智能体、规则、MCP 服务与钩子打包在命名空间下的组合包，可作为整体安装、启用或禁用。当用户需要管理或创建插件时使用此技能（也可通过 /plugin 斜杠命令触发）。",
      "Build, package, run, and debug UI extensions for Antigravity: interactive web panels that render in the side pane, served by a Node.js sidecar using the built-in Sidecar SDK.": "构建、打包、运行与调试 Antigravity 的 UI 扩展：在侧边栏面板中渲染交互式 Web 面板，由使用内置 Sidecar SDK 的 Node.js sidecar 提供服务。",
      "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy.": "发现与当前任务相关的 UI 插件面板，并在对话中呈现一键胶囊按钮以便在侧边栏面板中快速打开（切换）它们。当正在运行的 UI 插件面板有助于用户操作，或者用户刚启用新的 UI 插件面板需要便捷快捷方式时使用。",
      "Build, package, and debug MCP Apps for Antigravity: MCP server tools whose results render as interactive UI in the conversation, in the side pane, or full-page from the sidebar. Use when adding a UI to an MCP tool, building or theming the app itself, packaging it as a plugin, or debugging an app that doesn't render or behave as expected.": "为 Antigravity 构建、打包和调试 MCP 应用: 其结果可在对话中、侧边面板或从侧边栏以全页形式呈现为交互式界面的 MCP 服务器工具. 当向 MCP 工具添加界面、构建或设置应用主题、将其打包为插件，或调试无法按预期渲染或运行的应用时使用.",
      "Research subagent with read-only tools for exploring the codebase, searching the web, and reading files. Delegate to this agent when you need to run a task in a separate conversation context but with the same capabilities as the current agent, when a research task requires many search and file-reading steps that would clutter your context, or when you need a broad survey of the codebase or documentation. Prefer doing research yourself for quick, targeted lookups.": "具备只读工具的调研子智能体，用于探索代码库、搜索网络和阅读文件. 当您需要在独立的会话上下文中运行具有与当前智能体相同能力的任务、研究任务需要执行大量会使上下文变得混乱的搜索与文件读取步骤，或需要对代码库或文档进行广泛调研时，请委托给该智能体. 对于快速、有针对性的查询，建议由主智能体自行完成.",
      "Research subagent with read-only tools for exploring the codebase, searching the web, and reading files.": "具备只读工具的调研型子智能体，用于探索代码库、搜索网络和阅读文件.",
      "See all": "查看全部",
      "Goals": "目标",
      "Goal": "目标",
      "Select Environment": "选择环境",
      "Local": "本地",
      "Remote": "远程",
      "Download": "下载",
      "Downloading": "正在下载",
      "Downloading...": "正在下载...",
      "Downloaded": "已下载",
      "Download File": "下载文件",
      "Install": "安装",
      "Installing": "安装中",
      "Installing...": "正在安装...",
      "Installed": "已安装",
      "Submitting...": "正在提交...",
      "Uninstall": "卸载",
      "Uninstalling": "正在卸载",
      "Uninstalling...": "正在卸载...",
      "Uninstalled": "已卸载",
      "Update": "更新",
      "Updating": "正在更新",
      "Updated": "更新于",
      "Stop": "停止",
      "Mark as Unread": "标记为未读",
      "Mark as Read": "标记为已读",
      "Unread": "未读",
      "Are you sure you want to delete this conversation? This action cannot be undone.": "确定要删除此会话吗？此操作无法撤销。",
      "active conversation": "个活跃会话",
      "active conversations": "个活跃会话",
      "archived conversations": "已归档会话",
      "There are no customizations enabled.": "当前未启用任何自定义扩展。",
      "Permanently delete": "永久删除",
      "Conversation Name": "会话名称",
      "Conversation ID": "会话 ID",
      "No background tasks": "暂无后台任务",
      "No active tasks.": "暂无活动任务.",
      "No artifacts generated": "暂未生成任何产物",
      "Goal Verification": "目标验证",
      "Pages": "页面",
      "Uploads": "上传内容",
      "View Split Diff": "分屏对比",
      "Open File": "打开文件",
      "Rules": "规则库",
      "Copy Content": "复制内容",
      "Copy Path": "复制路径",
      "Search": "搜索",
      "Error": "错误",
      "Error ID:": "错误 ID：",
      "Error ID": "错误 ID",
      "Failed to stop agent": "停止智能体失败",
      "This chat is archived.": "此会话已归档。",
      "Mark Read": "标记为已读",
      "Connect": "连接",
      "Connected": "已连接",
      "Proceed with Plan": "继续执行方案",
      "Open Preview": "打开预览",
      "Open in Preview Pane": "在预览面板中打开",
      "Open with External Browser": "使用外部浏览器打开",
      "Failed to reveal file in native file manager": "无法在本地文件管理器中定位文件",
      "Toggle Between Light/Dark Themes": "切换浅色/深色主题",
      "Save Video": "保存视频",
      "Save Image": "保存图片",
      "Failed to save video:": "保存视频失败:",
      "Failed to save image:": "保存图片失败:",
      "Videos must be at least 1 second long": "视频时长必须至少为 1 秒",
      "Before": "修改前",
      "After": "修改后",
      "Not available": "不可用",
      "Not set": "未设置",
      "Browse": "浏览",
      "Creating…": "正在创建...",
      "Connecting…": "正在连接…",
      "Skills": "技能库",
      "MCP": "MCP",
      "Hooks": "钩子函数",
      "UI Extensions": "UI 扩展",
      "Plugin details": "插件详情",
      "Browse the Marketplace": "浏览插件市场",
      "Find skills, agents, and more in the Marketplace.": "在扩展市场中发现技能、智能体及更多扩展。",
      "No plugins available in the marketplace.": "扩展市场中暂无可用插件。",
      "No matching plugins found.": "未找到匹配的插件。",
      "No plugins match your search.": "没有匹配搜索条件的插件。",
      "No plugin found for": "未找到对应的插件：",
      "No description available.": "暂无描述。",
      "Loading installed plugins...": "正在加载已安装插件...",
      "Customizations views": "自定义扩展视图",
      "This plugin is disabled, so nothing shown below is active. Enable it above to use it.": "此插件已禁用，因此下方显示的内容均未生效。请在上方启用该插件以使用它。",
      "This plugin was force disabled.": "此插件已被强制禁用。",
      "This plugin requires authentication before the agent can use its tools.": "智能体使用此插件的工具前需要先完成身份验证。",
      "Set up authentication": "设置身份验证",
      "Account connected.": "账号已连接。",
      "Disconnect": "断开连接",
      "Setup required": "需要配置",
      "Configured servers": "已配置的服务器",
      "This server needs you to sign in before the agent can use its tools.": "此服务器需要您先登录，然后智能体才能使用其工具。",
      "These servers need you to sign in before the agent can use their tools.": "这些服务器需要您先登录，然后智能体才能使用其工具。",
      "Enable this plugin to use this prompt": "启用此插件以使用该提示词",
      "Install this plugin to use this prompt": "安装此插件以使用该提示词",
      "Toggle Overview Panel": "切换概览面板",
      "Overview Panel": "概览面板",
      "See more in Plugins": "在插件中查看更多",
      "See less in Plugins": "在插件中收起",
      "This skill came from the marketplace, so you can add it again whenever you need it.": "此技能来自应用市场，您可以随时按需再次添加。",
      "MCP Authentication Error:": "MCP 身份验证错误：",
      "MCP Restart Error:": "MCP 重启错误：",
      "Custom Agents": "自定义智能体",
      "Custom Agent Error:": "自定义智能体错误：",
      "No skills or rules yet.": "暂无技能或规则。",
      "No skills or rules match this filter.": "没有匹配此筛选条件的技能或规则。",
      "Filter skills and rules:": "筛选技能与规则:",
      "Filter skills and rules": "筛选技能与规则",
      "Source": "来源",
      "No customizations match your search.": "没有匹配搜索条件的自定义扩展。",
      "Loading customizations...": "正在加载自定义扩展...",
      "What's Included": "包含内容",
      "What's Included?": "包含内容?",
      "Included Components": "包含的组件",
      "Available Skills": "可用技能",
      "Bundled Skills": "内置技能",
      "Core Disciplines": "核心学科",
      "Prerequisites": "前置准备",
      "SDK installation:": "SDK 安装:",
      "SDK Installation": "SDK 安装",
      "Example Prompts": "示例提示词",
      "Resources": "资源",
      "Skill": "技能",
      "Authentication & Setup": "身份验证与设置",
      "Configuration": "配置",
      "Usage": "用量",
      "Troubleshooting": "故障排除",
      "Routing Rules": "路由规则",
      "Usage Statistics": "使用情况统计",
      "Features and Common Uses": "功能与常见用途",
      "Licensing & Disclaimer": "许可与免责声明",
      "Plugin in Action": "插件实际操作",
      "Antigravity plugins marketplace catalog.": "Antigravity 插件市场目录.",
      "Antigravity partner plugins marketplace catalog.": "Antigravity 合作伙伴插件市场目录.",
      "Partner Plugins": "合作伙伴插件",
      "Official Plugins": "官方插件",
      "Featured Plugins": "精选插件",
      "Google Workspace": "Google Workspace",
      "Build with Google": "使用 Google 构建",
      "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.": "使用 Android、Chrome、Gemini 和 Google Cloud 等 Google 开发者平台构建项目。",
      "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, and Calendar.": "连接 Google Workspace，包括文档、表格、演示文稿、云端硬盘和日历。",
      "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.": "连接到 Google Workspace，包括 Docs、Sheets、Slides、Drive、Calendar 和 Gmail.",
      "Read, search, and manage files in Google Drive": "在 Google Drive 中读取、搜索并管理文件",
      "Design, Creative & Media": "设计、创意与媒体",
      "Design, creative, and media tools.": "用于设计、创意和媒体制作的工具。",
      "Productivity & Project Management": "生产力与项目管理",
      "Plan work, track issues, sign documents, and manage your notes and files.": "规划工作、跟踪事项、签署文档，以及管理笔记和文件。",
      "Cloud Hosting & Deployment": "云托管与部署",
      "Deploy and host your apps, sites, and their backends.": "部署和托管应用、网站及其后端服务。",
      "Developer Tools": "开发者工具",
      "APIs, services, and tools to build, test, secure, and run your apps.": "用于构建、测试、保护和运行应用的 API、服务与工具。",
      "Business": "商务",
      "Payments, CRM, accounting, data, identity, customer support, marketing, and workflow automation.": "涵盖支付、CRM、财务、数据、身份管理、客户支持、营销和工作流自动化。",
      "MANDATORY specialist subagent for Cloud Firestore Security Rules (firestore.rules). Whenever your task requires creating, authoring, or modifying Firestore Security Rules (firestore.rules), you MUST delegate rules authoring to this subagent rather than writing firestore.rules directly in the main agent.": "Cloud Firestore 安全规则 (firestore.rules) 专属专家子智能体。每当任务需要创建、编写或修改 Firestore 安全规则时，必须委派给此子智能体处理，而非在主智能体中直接编写。",
      "Expert at reviewing Flutter code for accessibility (a11y) issues. Invoke this agent to perform an a11y review of a codebase, pending changes, or PR.": "擅长审查 Flutter 代码中的无障碍 (a11y) 问题。调用此智能体对代码库、待定更改或 PR 进行无障碍审查。",
      "Proactively connect to running Dart/Flutter apps and trigger hot reload or hot restart upon editing .dart files under lib/.": "主动连接到正在运行的 Dart/Flutter 应用，并在编辑 lib/ 下的 .dart 文件时触发热重载或热重启。",
      "Routing map for the Google Cloud skill catalog.": "Google Cloud 技能目录的路由图.",
      "Core tools and knowledge required to develop for Android.": "开发 Android 应用所需的核心工具与知识。",
      "Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer": "在 Chrome 中使用 Chrome DevTools 和 Puppeteer 进行可靠的自动化、深度调试与性能分析",
      "This plugin provides a specialized suite of skills for data engineers and database practitioners working on Google Cloud. It acts as an expert assistant, allowing you to use natural language prompts in your preferred coding agent to architect complex data pipelines, transform data with dbt, write Spark and BigQuery SQL notebooks, and orchestrate end-to-end workflows across GCP's data ecosystem.": "此插件为在 Google Cloud 上工作的数据工程师和数据库从业者提供专业技能套件。它充当专家助手，支持在您偏好的编码智能体中使用自然语言提示词来设计复杂数据流水线、使用 dbt 转换数据、编写 Spark 与 BigQuery SQL 笔记本，并在 GCP 数据生态系统中编排端到端工作流。",
      "Prototype, build & run modern apps that users love with Firebase's backend, AI, and operational infrastructure.": "借助 Firebase 的后端、AI 与运维基础设施，快速构建、运行并打造深受用户喜爱的现代应用原型。",
      "Using the Google Antigravity Python SDK to build AI agents": "使用 Google Antigravity Python SDK 构建 AI 智能体",
      "Search and retrieve official documentation across Google Cloud, Gemini, Android, Firebase, Flutter, and Web. Requires Google Cloud credentials (ADC) or an API key.": "搜索并获取 Google Cloud、Gemini、Android、Firebase、Flutter 和 Web 的官方文档。需要 Google Cloud 凭据（ADC）或 API 密钥。",
      "Integration skill and tools for Google Maps Platform APIs": "用于 Google Maps Platform API 的集成技能与工具",
      "Keep your coding agent up to date with the latest web best practices.": "让您的编码智能体紧跟最新的 Web 最佳实践。",
      "Curated collection of agent skills for science tasks.": "精选用于科学计算与科研任务的智能体技能集合。",
      "Develop ideas with context and review documents with fresh eyes.": "结合上下文打磨构思，并以全新视角审阅文档.",
      "Google Cloud guidance for coding agents: first-project onboarding, authentication and credential selection, and safety-critical validation for gcloud CLI commands. Includes the Google Developer Knowledge MCP server for grounded, up-to-date Google Cloud documentation.": "为编程智能体提供 Google Cloud 指南，涵盖首个项目的上手流程、身份验证与凭据选择，以及 gcloud CLI 命令的安全校验。内置 Google Developer Knowledge MCP 服务器，可查询最新官方文档。",
      "Official plugin for Dart and Flutter that installs Flutter/Dart Skills, Rules, Custom Agents, and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase": "Dart 与 Flutter 官方插件，集成 Flutter/Dart 技能、规则、自定义智能体及 Dart MCP 服务，助力通过单一代码库为移动端、Web、桌面端和嵌入式设备构建原生编译的精美应用",
      "Equip your agent with current SDK patterns, model identifiers, and live documentation lookup for building applications with the Gemini API.": "为您的智能体配备最新的 SDK 模式、模型标识符和实时文档查找功能，以便使用 Gemini API 构建应用程序.",
      "Run your Google Calendar. Find a time that works for everyone, send invites, block focus time, and get briefed on your day with any conflicts flagged.": "运行您的 Google Calendar. 找到适合每个人的时间、发送邀请、锁定专注时间，并在标记任何冲突的情况下了解您一天的安排.",
      "Read and write your Google Docs. Summarize any doc from its link, draft proposals and announcements in a new doc, and reply to and resolve open comments.": "阅读并编写您的 Google Docs. 通过链接总结任何文档、在新建文档中起草方案和公告，并回复和解决未结评论.",
      "Find and organize your Google Drive. Search across your files, tidy up folders, share them with the right people, and download or export them as PDF, CSV, or Markdown.": "查找并整理您的 Google Drive. 跨文件进行搜索、整理文件夹、与合适的人共享，并将其下载或导出为 PDF、CSV 或 Markdown.",
      "Read, write, and format your Google Sheets. Fill in formulas, sort and clean columns, import CSVs, build charts and pivot tables, and export the result.": "阅读、编写和格式化您的 Google Sheets. 填充公式、对列进行排序和清洗、导入 CSV、构建图表和数据透视表，并导出结果.",
      "Build and polish your Google Slides. Turn notes into a deck, add slides, images, and speaker notes, and export the result to PDF or PowerPoint.": "构建并润色您的 Google Slides. 将笔记整理成演示文稿、添加幻灯片、图片和演讲者备注，并将结果导出为 PDF 或 PowerPoint.",
      "Build applications and shell workflows with the Gemini Interactions API, Decisions API, Live API, and Gemini API CLI, including text, image, video, and speech generation, managed agents, and real-time multimodal streaming.": "使用 Gemini Interactions API、Decisions API、Live API 和 Gemini API CLI 构建应用及 Shell 工作流，包括文本、图像、视频和语音生成、托管智能体及实时多模态流式传输.",
      "Check availability, schedule events, and RSVP.": "查看忙闲状态、安排日程并回复邀请 (RSVP)。",
      "Read, draft, and edit docs.": "读取、起草和编辑文档。",
      "Search, upload, download, and share files.": "搜索、上传、下载和共享文件。",
      "Read, write, and format spreadsheets.": "读取、写入和格式化电子表格。",
      "Read, edit, and export presentations.": "读取、编辑和导出演示文稿。",
      "The google-cloud-developer plugin equips Antigravity with foundational skills, safety guardrails, and live documentation grounding for building on Google Cloud.": "google-cloud-developer 插件为 Antigravity 配备了在 Google Cloud 上进行构建的基础技能、安全防护措施和实时文档检索支持.",
      "Equip your agent with direct access to Google's official developer documentation and knowledge base. Search documentation, retrieve full reference pages, and get grounded answers across Google's developer ecosystem.": "为您的智能体配备直接访问 Google 官方开发者文档和知识库的能力. 搜索文档、检索完整参考页面，并在 Google 开发者生态系统中获取有据可查的解答.",
      "The official plugin for Dart and Flutter maintained by the Flutter team. This plugin is designed to extend AI agent capabilities for Flutter development. It bundles together skills, MCP server configuration, and rules to provide comprehensive Flutter development workflows.": "由 Flutter 团队维护的 Dart 和 Flutter 官方插件. 此插件旨在扩展用于 Flutter 开发的 AI 智能体能力. 它整合了技能、MCP 服务器配置和规则，以提供全面的 Flutter 开发工作流.",
      "A collection of extensions (e.g. skills) for scientific research tasks, spanning genomics, structural biology, cheminformatics, scientific literature, and more. Each extension provides structured instructions, scripts, and resources that enable LLMs to perform domain-specific scientific workflows.": "用于科学研究任务的扩展集合(如技能)，涵盖基因组学、结构生物学、化学信息学、科学文献等领域. 每个扩展都提供结构化的说明、脚本和资源，使大语言模型能够执行特定领域的科学工作流.",
      "Data Agent Kit is a free plugin that connects your coding agent to 15+ Google Data Cloud services, including BigQuery, Cloud Storage, Spanner, AlloyDB, Managed Service for Apache Spark, and Knowledge Catalog.": "Data Agent Kit 是一款免费插件，可将您的编码智能体连接到 15 多个 Google Data Cloud 服务，包括 BigQuery、Cloud Storage、Spanner、AlloyDB、Managed Service for Apache Spark 以及 Knowledge Catalog.",
      "Book 30 minutes with Priya and Sam next week": "下周与 Priya 和 Sam 预订 30 分钟会议",
      "What's on my calendar today? Flag any conflicts": "今天我的日历上有什么安排?标记任何冲突",
      "Block focus time before Friday's launch review": "在周五的发布评审前预留专注时间",
      "Summarize this design doc and list the open questions": "总结此设计文档并列出待办问题",
      "Draft a launch announcement in a new doc from my notes": "根据我的笔记在新建文档中起草发布公告",
      "Reply to the open comments on my doc and resolve them": "回复我文档中的未决评论并将其解决",
      "Find last quarter's budget and share it with Alex": "查找上季度的预算并分享给 Alex",
      "Move this week's design exports into the Launch folder": "将本周的设计导出文件移动到 Launch 文件夹",
      "Download the Q3 report as a PDF": "将第三季度报告下载为 PDF",
      "Find the trends and outliers in this sales sheet": "查找此销售表格中的趋势和异常值",
      "Build a monthly budget tracker with formulas and a chart": "使用公式和图表构建月度预算跟踪器",
      "Import this CSV and turn it into a pivot table by region": "导入此 CSV 并将其转换为按区域划分的数据透视表",
      "Turn my project notes into a 10-slide pitch deck": "将我的项目笔记整理成一份 10 页的展示幻灯片",
      "Add a summary slide and speaker notes to my review deck": "为我的评审演示文稿添加总结幻灯片和演讲者备注",
      "Export the final deck as a PDF": "将最终演示文稿导出为 PDF",
      "Create a PySpark notebook to train a distributed Random Forest model on the BigQuery table my_transactions": "创建 PySpark 笔记本以在 BigQuery 表 my_transactions 上训练分布式随机森林模型",
      "Find datasets about customer orders in Knowledge Catalog and show their lineage": "在 Knowledge Catalog 中查找有关客户订单的数据集并显示其血缘关系",
      "My last Dataflow job failed. Find the root cause in the logs and propose a fix": "我上次的 Dataflow 作业失败了. 在日志中查找根本原因并提出修复方案",
      "Set up Firebase in my app and connect it to a Firebase project": "在我的应用中设置 Firebase 并将其连接到 Firebase 项目",
      "Add Firebase Authentication with Google sign-in to my app": "为我的应用添加带有 Google 登录的 Firebase Authentication",
      "Write and audit Firestore security rules for my data model": "为我的数据模型编写并审计 Firestore 安全规则",
      "Add a Gemini-powered feature to my app with Firebase AI Logic": "使用 Firebase AI Logic 为我的应用添加由 Gemini 驱动的功能",
      "Deploy my web app with Firebase App Hosting": "使用 Firebase App Hosting 部署我的 Web 应用",
      "Build a stateful multi-turn chat script using the Interactions API and the latest models": "使用 Interactions API 和最新模型构建有状态的多轮对话脚本",
      "Create a real-time voice agent using the Gemini Live API and non-blocking function calling": "使用 Gemini Live API 和非阻塞函数调用创建实时语音智能体",
      "Migrate my project from client.models.generate_content to the Interactions API": "将我的项目从 client.models.generate_content 迁移到 Interactions API",
      "Look up the exact gcloud CLI command and IAM roles needed to deploy a Cloud Run service with Secret Manager": "查找使用 Secret Manager 部署 Cloud Run 服务所需的具体 gcloud CLI 命令和 IAM 角色",
      "Search official Google documentation for how to implement structured outputs with the Gemini API": "搜索 Google 官方文档以了解如何使用 Gemini API 实现结构化输出",
      "Compare Cloud Run, GKE Autopilot, and App Engine based on official Google Cloud architecture guides": "根据官方 Google Cloud 架构指南对比 Cloud Run、GKE Autopilot 和 App Engine",
      "Help me set up a new Google Cloud project, link billing, and configure local authentication.": "帮助我设置新的 Google Cloud 项目、关联结算账户并配置本地身份验证.",
      "Configure Application Default Credentials (ADC) and IAM permissions for my local development environment.": "为我的本地开发环境配置应用默认凭据 (ADC) 和 IAM 权限.",
      "Search official Google Cloud documentation using Developer Knowledge and validate my gcloud CLI commands.": "使用 Developer Knowledge 搜索 Google Cloud 官方文档并验证我的 gcloud CLI 命令.",
      "Build a responsive Flutter layout that adapts across mobile, tablet, and desktop form factors": "构建自适应移动设备、平板电脑和桌面设备外观的响应式 Flutter 布局",
      "Write a widget test using WidgetTester to verify UI rendering and user interactions": "使用 WidgetTester 编写微件测试以验证 UI 渲染和用户交互",
      "Audit my app for accessibility": "审查我的应用的无障碍支持",
      "Read, create, and manage Google Calendar events. Use when the user shares a calendar.google.com URL, asks what is on their schedule, wants an event found, created, updated, deleted, or moved, wants to RSVP, wants free/busy or scheduling conflicts checked before proposing a time, wants focus time or an out-of-office block created, wants an event quick-added from a phrase or imported from an ICS file, or wants to know where someone is working from and which timezone they are in. Don't use for Gmail, Chat, or Tasks.": "读取、创建和管理 Google Calendar 日程事件。适用于用户分享 calendar.google.com 链接、询问日程安排、查找/创建/更新/删除/移动日程、回复邀请 (RSVP)、在提议时间前检查忙闲状态或日程冲突、创建专注时间或外出时段、通过短语快速添加日程或从 ICS 文件导入日程，或查询工作地点与所在时区。不适用于 Gmail、Chat 或 Tasks。",
      "Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — to find documents, use the gdrive skill from the Google Drive plugin; if it isn't installed, ask the user for the doc link. Don't use for Google Sheets, Slides, or Drive file management.": "读取、创建、编辑和管理 Google Docs 文档。适用于用户分享 docs.google.com 链接、总结或提取文档内容、起草/编辑/排版/评论文档、插入表格/图片/智能芯片、导入或同步 Markdown 内容，或导出文档。需要已知的文档 ID——如需查找文档，请使用 Google Drive 插件中的 gdrive 技能；若未安装该插件，请向用户索取文档链接。不适用于 Google Sheets、Slides 或 Drive 文件管理。",
      "Browse, search, and manage Google Drive files and folders. Use when the user shares a drive.google.com URL, asks what is in a folder, wants a file found, downloaded, uploaded, updated in place, moved, copied, or renamed, wants a Google file exported to PDF, Markdown, or CSV, wants comments read or added, wants sharing and permissions checked or changed, or wants Drive activity watched. Don't use for editing the contents of a Doc, Sheet, or Slides deck.": "浏览、搜索和管理 Google Drive 云端硬盘文件与文件夹。适用于用户分享 drive.google.com 链接、查看文件夹内容、查找/下载/上传/就地更新/移动/复制/重命名文件、将 Google 文档导出为 PDF/Markdown/CSV、读取或添加评论、检查或更改共享权限，或监控云端硬盘动态。不适用于编辑 Google Docs、Sheets 或 Slides 的正文内容。",
      "Read, write, format, and manage Google Sheets. Use when the user shares a sheets.google.com or docs.google.com/spreadsheets URL, asks to read or summarize spreadsheet data, wants cells written, formatted, sorted, merged, or validated, wants rows/columns inserted or deleted, wants charts, pivot tables, or tables added, wants CSV imported, or wants a spreadsheet created, copied, shared, or exported. Don't use for Google Docs, Slides, or Drive file management.": "读取、写入、格式化和管理 Google Sheets 电子表格。适用于用户分享 sheets.google.com 或 docs.google.com/spreadsheets 链接、读取或汇总表格数据、写入/格式化/排序/合并/校验单元格、插入或删除行列、添加图表/数据透视表/表格、导入 CSV，或创建/复制/共享/导出电子表格。不适用于 Google Docs、Slides 或 Drive 文件管理。",
      "Read, create, and edit Google Slides presentations. Use when creating presentations, when the user shares a slides.google.com URL, asks to summarize or extract content from a deck, wants slides drafted or updated, or wants a presentation exported. Don't use for Google Docs, Sheets, or Drive file management.": "读取、创建和编辑 Google Slides 演示文稿。适用于创建演示文稿、用户分享 slides.google.com 链接、总结或提取幻灯片内容、起草或更新幻灯片，或导出演示文稿。不适用于 Google Docs、Sheets 或 Drive 文件管理。",
      "Diagnose and fix layout overflows or constraint issues in this Flutter widget": "诊断并修复此 Flutter 微件中的布局溢出或约束问题",
      "Create a new Android project called MyFirstApp using the empty-activity template": "使用 empty-activity 模板创建一个名为 MyFirstApp 的新 Android 项目",
      "Run my app on a Samsung Galaxy Ultra device.": "在 Samsung Galaxy Ultra 设备上运行我的应用.",
      "Test my app and make sure that it's ready to publish to Google Play.": "测试我的应用并确保其已准备好发布到 Google Play.",
      "Audit this project for modern web best practices and modernization opportunities": "审查此项目的现代 Web 最佳实践和现代化机会",
      "What is the recommended modern way to implement responsive dialogs and popovers?": "实现响应式对话框和浮层 (popover) 的推荐现代方式是什么?",
      "Build a Chrome Extension with a side panel using Manifest V3 best practices": "遵循 Manifest V3 最佳实践构建带有侧边栏面板的 Chrome 扩展",
      "Accept payments and grow your business. Stripe's official MCP server enables AI agents to manage customers, products, prices, payment links, invoices, subscriptions, and refunds, as well as search Stripe documentation.": "使用 Stripe 收款并发展业务。官方 MCP 服务器支持管理客户、产品、价格、付款链接、发票、订阅和退款，以及搜索 Stripe 文档。",
      "List our active Stripe products and their recurring subscription prices": "列出我们处于有效状态的 Stripe 产品及其周期性订阅价格",
      "Create a Stripe payment link for a $49/month Pro plan": "为每月 $49 的 Pro 方案创建 Stripe 支付链接",
      "Search Stripe documentation for how to verify webhook signatures": "在 Stripe 文档中搜索如何验证 Webhook 签名",
      "Teamwork Graph CLI is Atlassian's agent-first interface to your entire work context: Jira issues, Confluence pages, Bitbucket PRs, along with your connected third-party data sources. Purpose-built for coding agents like Antigravity (terminal or desktop), and powered by Atlassian's context graph. Try: \"draft a Jira issue from this PR and link it to the epic.\" Run /twg-setup after install to connect Atlassian Teamwork Graph CLI to Antigravity.": "为智能体提供统一工作上下文，包括 Jira 事项、Confluence 页面、Bitbucket PR 和已连接的第三方数据。由 Atlassian 上下文图谱提供支持。安装后运行 /twg-setup，将其连接到 Antigravity。",
      "Help me implement [JIRA-123]. Retrieve the requirements, acceptance criteria, and linked design decisions. Inspect this repository and propose an implementation plan before changing code.": "协助我实现 [JIRA-123]. 获取需求、验收标准以及关联的设计决策. 在修改代码前检查此仓库并提出实现计划.",
      "Investigate [JIRA-123] in this repository. Find related bugs, previous fixes, and relevant technical decisions. Recommend a fix and the tests needed to verify it.": "在此仓库中调查 [JIRA-123]. 查找相关缺陷、历史修复方案及相关技术决策. 推荐修复方案以及验证所需的测试.",
      "Review my current changes against [JIRA-123] and its linked specification. Flag missed requirements, conflicting decisions, and missing tests.": "对照 [JIRA-123] 及其关联规格审查我当前的更改. 标出遗漏的需求、冲突的决策以及缺失的测试.",
      "Add Auth0 authentication to any app: login, MFA, SSO, Organizations, RBAC, custom domains, and branding. Debug auth errors and migrate from other providers.": "为应用接入 Auth0 登录、多因素认证、单点登录、组织管理、基于角色的访问控制、自定义域名和品牌设置。支持排查认证错误与迁移。",
      "Add Auth0 login to my app": "为我的应用添加 Auth0 登录",
      "Debug why my Auth0 login is failing": "排查我的 Auth0 登录失败的原因",
      "Audit my Auth0 tenant's health and security": "审计我的 Auth0 租户健康状况与安全性",
      "Build and deploy Base44 full-stack apps: CLI project management, JavaScript/TypeScript SDK development, and production troubleshooting skills.": "构建并部署 Base44 全栈应用，包含 CLI 项目管理、JavaScript/TypeScript SDK 开发和生产故障排查技能。",
      "Create a new Base44 app with a Task entity and deploy it": "创建一个包含 Task 实体的全新 Base44 应用并部署它",
      "Add a backend function to my Base44 app that sends a welcome email": "为我的 Base44 应用添加一个用于发送欢迎邮件的后端函数",
      "Check my Base44 function logs and find why requests are failing": "检查我的 Base44 函数日志并查找请求失败的原因",
      "Give your agent a real browser: navigate, click, type, screenshot, and extract data from any site, locally or on Browserbase cloud browsers.": "为智能体提供本地或 Browserbase 云端浏览器，支持浏览、点击、输入、截图和提取网页数据。",
      "Go to Hacker News and get the top 5 stories": "前往 Hacker News 并获取排名前 5 的热门故事",
      "Open browserbase.com and take a screenshot of the pricing page": "打开 browserbase.com 并对价格页面进行截屏",
      "Find the latest release notes for Stagehand and summarize them": "查找 Stagehand 的最新发布说明并进行总结",
      "Create, edit, review, resize, and brand-check Canva designs with the Canva MCP server.": "通过 Canva MCP 服务器创建、编辑、审查和调整设计尺寸，并检查设计是否符合品牌规范。",
      "Resize this Canva design for Instagram and LinkedIn": "针对 Instagram 和 LinkedIn 调整此 Canva 设计的尺寸",
      "Review this Canva design and suggest improvements": "审查此 Canva 设计并提出改进建议",
      "Check this Canva design against my brand kit": "对照我的品牌工具包检查此 Canva 设计",
      "AI-powered code review, review-comment autofix, and repository configuration, powered by CodeRabbit.": "由 CodeRabbit 驱动的 AI 代码审查、审查评论自动修复与仓库配置.",
      "Up-to-date documentation lookup. Pull version-specific documentation and code examples directly from source repositories into your coding agent's context.": "最新的文档查询. 直接从源仓库将特定版本的文档和代码示例提取到您的编程智能体上下文中.",
      "How do I set up a proxy in the latest Next.js?": "如何在最新的 Next.js 中设置代理?",
      "Show me how to define relations in Prisma": "向我展示如何在 Prisma 中定义关联关系",
      "What are the Supabase auth methods?": "Supabase 有哪些身份验证方法?",
      "Use the official CrowdStrike-hosted MCP server to work across Falcon: detections, cases, threat intel, SIEM, hosts, vulnerabilities, cloud, and more.": "通过 CrowdStrike 托管的官方 MCP 服务器使用 Falcon，涵盖检测、事件、威胁情报、SIEM、主机、漏洞和云安全。",
      "Show me new high severity detections from the last 7 days": "向我展示过去 7 天内新增的高严重级别检测",
      "Find threat actors targeting financial services": "查找以金融服务为攻击目标的威胁发起者",
      "Which MCP servers have AI agents connected to across the fleet?": "全网舰队中有哪些 MCP 服务器连接了 AI 智能体?",
      "Databricks skills for the CLI, Apps, Lakebase, Model Serving, Lakeflow Jobs, Spark Declarative Pipelines, Declarative Automation Bundles (DABs), and classic-to-serverless migration.": "提供 Databricks CLI、Apps、Lakebase、Model Serving、Lakeflow Jobs、Spark 声明式流水线、DAB 和无服务器迁移技能。",
      "Use Datadog directly in Antigravity through a preconfigured Datadog MCP server. Query logs, metrics, traces, dashboards, and more through natural conversation. This plugin is in preview.": "通过预配置的 Datadog MCP 服务器在 Antigravity 中查询日志、指标、链路追踪与仪表板。此插件处于预览阶段。",
      "Show me error logs for the \"checkout\" service from the last hour": "向我展示过去一小时内 \"checkout\" 服务的错误日志",
      "What monitors are currently alerting?": "目前有哪些监控器正在发出告警?",
      "Find traces for service \"api-gateway\" with latency > 500ms": "查找延迟大于 500ms 的 \"api-gateway\" 服务链路追踪",
      "Connect Antigravity to Dropbox to search, inspect, summarize, share, collect uploads, organize folders, and clean up files with confirmation for write actions.": "连接 Dropbox 后，可在 Antigravity 中搜索、查看、总结和共享文件，收集上传内容，整理文件夹。写入操作需要确认。",
      "Find and summarize the Q4 planning deck in Dropbox": "在 Dropbox 中查找并总结 Q4 规划演示文稿",
      "Create a shared link for the Launch folder": "为 Launch 文件夹创建共享链接",
      "Review duplicate exports in this folder and ask before deleting anything": "审查此文件夹中的重复导出项，在删除任何内容前征询确认",
      "Investigate production issues with real Dynatrace data: problems and root causes, logs, metrics, traces, and vulnerabilities, via skills and the MCP server.": "通过技能和 MCP 服务器访问实际 Dynatrace 数据，排查生产问题及根因，并查看日志、指标、链路追踪和漏洞。",
      "What are the active problems in my Dynatrace environment and their root causes?": "我的 Dynatrace 环境中有哪些活跃问题及其根本原因是什么?",
      "Show me the top error logs from the last hour and the services producing them": "向我展示过去一小时内排名前列的错误日志及其产生的服务",
      "Write a DQL query for the p95 response time of my slowest services": "为我最慢服务的 p95 响应时间编写 DQL 查询",
      "Packaged workflows for SCA remediation, AI SAST triage, CI/CD posture, malware response, findings review, Endor Labs setup, and more.": "提供软件成分分析修复、AI 静态分析初筛、CI/CD 安全状况检查、恶意软件响应、发现审查及 Endor Labs 配置流程。",
      "Use the SCA remediation agent to fix the P0 findings in this repo for my tenant": "使用 SCA 修复智能体为我的租户修复此仓库中的 P0 发现项",
      "Triage the top AI SAST findings for my repo and propose a PR to fix them": "分流我仓库中顶级的 AI SAST 发现项并提出用于修复它们的 PR",
      "Plan a safe dependency remediation using Endor Labs evidence": "利用 Endor Labs 证据规划安全的依赖项修复方案",
      "Turn Figma designs into production code, map components with Code Connect, and create or edit Figma files in Antigravity.": "将 Figma 设计转为可用代码，通过 Code Connect 映射组件，并在 Antigravity 中创建或编辑 Figma 文件。",
      "Implement this Figma frame as a React component: <link>": "将此 Figma 画框实现为 React 组件: <link>",
      "Connect my Button component to its Figma component with Code Connect": "使用 Code Connect 将我的 Button 组件连接到其对应的 Figma 组件",
      "Create a Figma design for a login screen that matches my design system": "为符合我设计系统的登录界面创建 Figma 设计",
      "Build and debug pipelines, manage deployments, investigate security findings, and operate Harness with connected tools and reusable workflow skills.": "通过已连接的工具和可复用流程技能构建及调试流水线、管理部署、调查安全发现并操作 Harness。",
      "List recent failed pipelines in my Harness project and explain the failures.": "列出我 Harness 项目中近期失败的流水线并解释失败原因.",
      "Create a CI pipeline for this repository and show me the YAML before saving.": "为此仓库创建 CI 流水线并在保存前向我展示 YAML.",
      "Review deployment readiness for my Harness service.": "审查我 Harness 服务的部署就绪状态.",
      "Search Intercom conversations, contacts, and companies, spot support trends, and install the Intercom Messenger with secure identity verification.": "搜索 Intercom 会话、联系人和公司，识别客服趋势，并安装带安全身份验证的 Intercom Messenger。",
      "Show me the most common topics in open Intercom conversations this week": "向我展示本周未结 Intercom 会话中最常见的主题",
      "Summarize every Intercom conversation from jane@example.com": "总结来自 jane@example.com 的每条 Intercom 会话",
      "Install the Intercom Messenger in this app with identity verification": "在此应用中安装带有身份验证的 Intercom Messenger",
      "Search the web and read any page as clean markdown with Keenable, a search engine built for AI agents. Keyless: no signup or API key needed.": "使用面向 AI 智能体的 Keenable 搜索网页，并将页面提取为简洁的 Markdown。无需注册或 API 密钥。",
      "Find the release notes for the libraries in this project since our pinned versions and list the breaking changes": "查找自我们锁定版本以来此项目中各库的发布说明，并列出重大变更",
      "Search github.com for reports of this error from the last 30 days and tell me if there is a known fix": "在 github.com 上搜索过去 30 天内关于此错误的报告，并告知是否存在已知修复方案",
      "Research the leading agent observability tools and compare them in a table with a source for every claim": "调研主流的智能体可观测性工具，并在表格中对比它们，每项声明均附带来源",
      "Create, run and debug Leapwork Play tests and runlists, build agents, and hand work to Play's AI workflows, right from Antigravity.": "在 Antigravity 中创建、运行并调试 Leapwork Play 测试和运行列表，构建智能体，并将工作交给 Play 的 AI 流程。",
      "Create a test case for this bug in Leapwork": "在 Leapwork 中为此缺陷创建测试用例",
      "Run my Leapwork runlist and show me what failed": "运行我的 Leapwork 运行列表并向我展示失败项",
      "Find out why my last Leapwork run failed and fix the failing step": "找出我上次 Leapwork 运行失败的原因并修复失败的步骤",
      "The product development system for teams and agents. Manage issues, projects, and documents across your Linear workspace from Antigravity.": "面向团队和智能体的产品开发系统。通过 Antigravity 管理 Linear 工作区中的事项、项目与文档。",
      "Show my assigned Linear issues, grouped by priority.": "按优先级分组显示分配给我的 Linear 议题.",
      "Summarize recent updates to my Linear projects.": "总结我 Linear 项目的最新更新.",
      "Find Linear issues related to the code I am working on.": "查找与我当前处理代码相关的 Linear 议题.",
      "Give your AI agent 600,000+ real app screens, and the skills to use them. Includes the Mobbin MCP and a skill that redesigns your screen from patterns real apps ship, in your own design system, with the references behind every change.": "提供 60 多万张真实应用界面和配套技能。包含 Mobbin MCP，可参考已上线应用的设计模式，在您自己的设计系统中改进界面，并给出各项改动的参考来源。",
      "Find home screen examples from banking apps and save them to a collection": "从银行应用中查找主屏幕示例并将其保存到收藏夹",
      "Compare how AI tools design their pricing sections": "对比各 AI 工具如何设计其定价版块",
      "Review my paywall screen against the ones I saved in collections": "对照我保存在收藏夹中的界面审查我的付费墙界面",
      "Plan and track work in monday.com from Antigravity: create, update and assign items, write docs, and build forms that turn requests into items.": "通过 Antigravity 在 monday.com 中计划和跟踪工作，创建、更新和分配工作项，撰写文档，并用表单将请求转为工作项。",
      "Onboard me to monday.com": "引导我上手使用 monday.com",
      "Create a monday.com item for each TODO in this file and assign them to me": "为此文件中的每个 TODO 创建一个 monday.com 任务项并指派给我",
      "Create a monday.com bug report form with summary, steps to reproduce and severity questions": "创建一个包含摘要、重现步骤和严重程度问题的 monday.com 缺陷报告表单",
      "Official Antigravity plugin for MongoDB Atlas (hosted MCP Server + Skills). Connect to the MongoDB-hosted Atlas MCP server, explore data, manage collections, optimize queries, generate reliable code, implement best practices, develop advanced features, and more.": "MongoDB Atlas 官方插件，提供托管 MCP 服务器和技能。连接 Atlas 后可探索数据、管理集合、优化查询、生成代码并采用最佳实践。",
      "List my Atlas clusters and the databases on each one": "列出我的 Atlas 集群以及各集群上的数据库",
      "Review the schema of my orders collection and suggest improvements": "审查我 orders 集合的模式并提出改进建议",
      "Find slow queries on my Atlas cluster and recommend indexes": "查找我 Atlas 集群上的慢查询并推荐索引",
      "Build and deploy on Netlify: functions, edge functions, blobs, database, identity, forms, image CDN, caching, and AI Gateway, plus the Netlify MCP server.": "在 Netlify 上构建和部署项目，支持函数、边缘函数、Blob 存储、数据库、身份服务、表单、图片 CDN、缓存和 AI Gateway，并提供 Netlify MCP 服务器。",
      "Deploy this project to Netlify": "将此项目部署到 Netlify",
      "Add a Netlify Function that serves a JSON API endpoint": "添加一个提供 JSON API 端点的 Netlify 函数",
      "Store and query this app's data with Netlify Database": "使用 Netlify Database 存储和查询此应用的数据",
      "Agent skills for Neo4j graph database — write Cypher queries, design graph models, use drivers, run imports, build GraphRAG pipelines, run GDS algorithms, and manage Aura instances.": "为 Neo4j 图数据库提供智能体技能，支持编写 Cypher 查询、建模、使用驱动程序、导入数据、构建 GraphRAG、运行 GDS 算法和管理 Aura 实例。",
      "Design a graph data model for my application's domain": "为我的应用领域设计图数据模型",
      "Write and optimize a Cypher query to find related nodes": "编写并优化查找关联节点的 Cypher 查询",
      "Build a GraphRAG pipeline with Neo4j vector indexes": "使用 Neo4j 向量索引构建 GraphRAG 流水线",
      "Connect Antigravity to your Notion workspace with the Notion MCP server, plus skills for research, documentation, meeting prep, specs, trackers, and project updates.": "通过 Notion MCP 服务器连接工作区，并使用研究、文档编写、会议准备、规格说明、跟踪和项目更新技能。",
      "Set up Notion so you can use my workspace as context": "设置 Notion 以便您可以将我的工作区作为上下文使用",
      "Turn this spec in Notion into an implementation plan with tasks": "将 Notion 中的此规格说明转化为包含任务的实施计划",
      "Write a weekly update for my project from what changed in Notion": "根据 Notion 中的变动内容为我的项目撰写周报",
      "Create and send proposals, quotes, and contracts for e-signature. Track signing progress and identify documents that need follow-up.": "创建并发送提案、报价单及合同以供电子签署。跟踪签署进度，找出需要跟进的文档。",
      "List my 5 most recently modified PandaDoc documents with their status.": "列出我最近修改的 5 份 PandaDoc 文档及其状态.",
      "Show my signing pipeline and identify documents that are stuck.": "显示我的签署漏斗并识别受阻的文档.",
      "Find unsigned documents and draft follow-up messages without sending them.": "查找未签署的文档并起草跟进消息(不直接发送).",
      "Search the live web and fetch page content with Parallel's hosted MCP server. Free access with no Parallel account, API key, or Parallel CLI required.": "使用 Parallel 托管的 MCP 服务器搜索实时网络并获取网页内容。免费使用，无需 Parallel 账号、API 密钥或 CLI。",
      "Use Parallel to find the upgrade guide for this project's main framework and tell me what we'd need to change.": "使用 Parallel 查找此项目主框架的升级指南，并告知我们需要做哪些改动.",
      "Use Parallel to find official docs and examples for the feature we're building. Match the versions in this project.": "使用 Parallel 查找我们正在构建的功能的官方文档和示例. 匹配此项目中的版本.",
      "Use Parallel to look up this error in official docs and GitHub issues, then suggest a fix with sources.": "使用 Parallel 在官方文档和 GitHub Issue 中查找此错误，然后提出附带来源的修复建议.",
      "Agent plugin for PingOne multi-tenant. Includes skills and a remote MCP server that lets AI agents configure and monitor your PingOne environments.": "面向 PingOne 多租户环境的智能体插件，提供技能与远程 MCP 服务器，用于配置和监控环境。",
      "Register a new OIDC application and connect it to a login flow in my PingOne environment.": "注册一个新的 OIDC 应用程序并将其连接到我 PingOne 环境中的登录流程.",
      "Enable MFA for this user — complete common user security and access tasks.": "为此用户启用 MFA —— 完成常用用户安全和访问任务.",
      "Investigate audit logs for suspicious activity, jamie@example.com had trouble signing on this afternoon. What happened?": "调查审计日志中的可疑活动，jamie@example.com 今天下午登录遇到问题. 发生了什么?",
      "Equip Antigravity with specialized Postman skills for the complete API lifecycle. Discover, design, test, document, mock, monitor, and improve APIs through agent-friendly, filesystem-first workflows.": "通过 Postman 技能管理 API 生命周期，涵盖发现、设计、测试、文档编写、模拟、监控和改进。流程以文件为基础，便于智能体操作。",
      "Create a collection for the API in this repo, add tests, and run them.": "为此仓库中的 API 创建一个集合，添加测试并运行它们.",
      "I'm changing the credit card service. What APIs in my company use it?": "我正在修改信用卡服务. 我们公司有哪些 API 使用了它?",
      "What depends on the billing-api collection, and what would changing its response schema break?": "有哪些项目依赖 billing-api 集合，修改其响应模式会导致什么破坏?",
      "Set up Qodo, explore code and repository history, review local changes, and resolve pull-request findings directly from Antigravity.": "直接从 Antigravity 设置 Qodo、探索代码与仓库历史、审查本地更改并解决 Pull Request 发现项.",
      "Connect my Qodo account and verify this coding agent is ready.": "连接我的 Qodo 账号并验证此编程智能体已就绪.",
      "Explain how this code works, including its history and cross-repository impact.": "解释此代码的工作原理，包括其历史沿革和跨仓库影响.",
      "Review my local changes with Qodo before I push them.": "在我推送本地更改之前使用 Qodo 进行审查.",
      "Deploy, configure, monitor, and troubleshoot apps, databases, and infrastructure on Railway from Antigravity with Railway's agent skill and hosted MCP server.": "借助 Railway 智能体技能和托管 MCP 服务器，在 Antigravity 中部署、配置、监控和排查应用、数据库及基础设施。",
      "Deploy this app to Railway": "将此应用部署到 Railway",
      "Check the Railway status for this project": "检查此项目的 Railway 状态",
      "Debug my latest failed Railway deployment": "调试我最新失败的 Railway 部署",
      "SEO workflows on live Semrush data: keyword research, site audits, backlinks, competitor, traffic and market analytics, PPC, and AI brand visibility.": "基于实时 Semrush 数据开展 SEO 工作，涵盖关键词研究、网站审计、外链、竞争对手、流量、市场、PPC 和 AI 品牌曝光分析。",
      "Run a technical SEO audit on example.com": "对 example.com 执行技术性 SEO 审计",
      "Find keyword ideas for project management software": "查找项目管理软件的关键词灵感",
      "Who are the real search competitors of example.com?": "example.com 的真正搜索竞争对手是谁?",
      "Query your SentinelOne Singularity Console from Antigravity through a self-hosted, read-only Purple AI MCP server. Requires an active console deployment, your console URL, and an API token.": "通过自托管的只读 Purple AI MCP 服务器，在 Antigravity 中查询 SentinelOne Singularity 控制台。需要可用的控制台、其地址和 API 令牌。",
      "Summarize the highest-severity open alerts in my SentinelOne console": "总结我 SentinelOne 控制台中最高严重级别的未结告警",
      "Ask Purple AI which endpoints showed suspicious PowerShell activity this week": "询问 Purple AI 本周有哪些终端显示了可疑的 PowerShell 活动",
      "Show me the vulnerable applications in my SentinelOne inventory": "向我展示我 SentinelOne 清单中存在漏洞的应用程序",
      "Set up Sentry monitoring, investigate production errors, and configure alerts and releases with expert skills and live context from your Sentry projects.": "凭借专家技能以及来自 Sentry 项目的实时上下文设置 Sentry 监控、调查生产错误并配置告警与发布版本.",
      "Set up Sentry in this project": "在此项目中设置 Sentry",
      "Investigate my most frequent production errors": "调查我最频繁出现的生产错误",
      "Configure alerts for my Sentry project": "为我的 Sentry 项目配置告警",
      "Triage Exabeam New-Scale alerts and cases end to end: gather the evidence, map MITRE, reach a verdict, and record it behind an approval step.": "处理 Exabeam New-Scale 告警和事件，收集证据、映射 MITRE 框架、作出判断，并在获得批准后记录结果。",
      "Triage my open Exabeam cases and tell me what to look at first": "分流我未结的 Exabeam 案件并告知我应先查看什么",
      "Investigate the highest-risk Exabeam alert from the last 24 hours and give me a verdict": "调查过去 24 小时内风险最高的 Exabeam 告警并给出裁决",
      "Find the noisiest Exabeam detection rules and propose tuning": "查找误报最多的 Exabeam 检测规则并提出调优建议",
      "Official Supabase plugin for Antigravity with Supabase skills and MCP access for project management, database work, auth, storage, and Postgres best practices.": "Supabase 官方 Antigravity 插件，提供项目管理、数据库、认证、存储及 Postgres 最佳实践技能，并支持 MCP 访问。",
      "Set up Supabase Auth and protected routes for my app": "为我的应用设置 Supabase Auth 和受保护路由",
      "Review my Supabase schema and RLS policies for security issues": "审查我的 Supabase 模式和 RLS 策略是否存在安全问题",
      "Optimize my Postgres queries and indexes using Supabase best practices": "使用 Supabase 最佳实践优化我的 Postgres 查询和索引",
      "Make your coding agent a better engineer": "提升编程智能体的工程实践能力。",
      "I've got an idea for something I'd like to build": "我有一个想构建的项目灵感",
      "Let's figure out why this broke": "让我们找出它损坏的原因",
      "Official Trello plugin with the Trello MCP server and a skill for boards, lists, cards, checklists, Inbox, and Planner.": "Trello 官方插件，包含 MCP 服务器及用于看板、列表、卡片、清单、收件箱与计划器的技能。",
      "Summarize the cards that are due this week across my Trello boards.": "总结我所有 Trello 看板中本周到期的卡片.",
      "Create a Trello card on my board for each TODO in this file.": "为此文件中的每个 TODO 在我的看板上创建一张 Trello 卡片.",
      "Show what is in my Trello Inbox and suggest a board and list for each card.": "显示我的 Trello 收件箱中的内容，并为每张卡片推荐一个看板和列表.",
      "Unity's official plugin for Antigravity, with curated skills for game development, monetization, and performance optimization.": "Unity 官方 Antigravity 插件，精选游戏开发、商业化和性能优化技能。",
      "Set up a tilemap level with rule tiles for my 2D Unity game.": "为我的 2D Unity 游戏设置带有规则瓦片的瓦片地图关卡.",
      "Help me implement in-app purchases and set up ad mediation with LevelPlay.": "协助我实现应用内购买并使用 LevelPlay 设置广告聚合.",
      "Set up multiplayer lobbies and networking for my Unity game.": "为我的 Unity 游戏设置多人大厅和网络功能.",
      "Build and deploy web apps and AI agents on Vercel with skills for Next.js, AI SDK, and cloud services, plus the official Vercel MCP server.": "使用 Next.js、AI SDK 和云服务技能，在 Vercel 构建并部署 Web 应用与 AI 智能体。包含 Vercel 官方 MCP 服务器。",
      "Help me deploy this app to Vercel": "协助我将此应用部署到 Vercel",
      "Investigate my latest failed Vercel deployment": "调查我最新失败的 Vercel 部署",
      "Build an AI agent with the Vercel AI SDK": "使用 Vercel AI SDK 构建 AI 智能体",
      "Investigate files, URLs, domains and IP addresses with VirusTotal threat intelligence, analysis and submission recovery.": "利用 VirusTotal 的威胁情报、分析结果及历史提交记录调查文件、URL、域名和 IP 地址。",
      "Check a file I downloaded before I run it. Ask me for its local path, compute SHA-256 without executing it, and look up its existing VirusTotal report. Do not upload it.": "在运行我下载的文件之前对其进行检查. 询问我其本地路径，在不执行它的情况下计算 SHA-256，并查询其现有的 VirusTotal 报告. 请勿上传该文件.",
      "Help me assess a suspicious link. Explain what a URL lookup shares before asking for it, then retrieve its existing VirusTotal report. Do not open the link or submit it for analysis.": "帮助我评估可疑链接. 在索要该链接之前说明 URL 查询会共享哪些信息，然后检索其现有的 VirusTotal 报告. 请勿打开该链接或提交以供分析.",
      "Investigate an IP address from my logs. Ask for the IP and a brief description of the activity, retrieve its existing VirusTotal report, and explain the evidence and its limits. Do not request a new analysis.": "调查我日志中的 IP 地址. 询问该 IP 和活动的简要说明，检索其现有的 VirusTotal 报告，并解释证据及其局限性. 请勿请求新的分析.",
      "Search and read your Wispr Flow meeting notes, transcripts, scratchpad notes, and calendar events. Read-only access to your own account.": "搜索并阅读 Wispr Flow 会议笔记、转写、便笺和日历事件。仅对自己的账号提供只读访问。",
      "What did we decide in yesterday's pricing meeting?": "我们在昨天的定价会议上决定了什么?",
      "Summarize my calls with Acme this month and list open action items.": "总结我本月与 Acme 的通话并列出未结待办事项.",
      "Prep me for my next meeting.": "为我的下一场会议做准备.",
      "Build Wix apps and headless sites, and manage Wix stores, bookings, CMS and more, with Wix CLI skills and the official Wix MCP server.": "使用 Wix CLI 技能和官方 MCP 服务器构建 Wix 应用和无头网站，管理商店、预约和 CMS 等功能。",
      "Build a headless online store on Wix and release it to Wix hosting": "在 Wix 上构建无头在线商店并发布到 Wix 托管服务",
      "Add a dashboard page with Wix Design System UI to my Wix app": "为我的 Wix 应用添加一个带有 Wix Design System UI 的仪表板页面",
      "List my Wix sites and add three products to my store": "列出我的 Wix 网站并向我的商店添加三个产品",
      "Build, publish, and manage WordPress.com and Jetpack-connected sites. Draft posts, edit blocks, check traffic stats, moderate comments, and manage plugins.": "构建、发布和管理 WordPress.com 与连接 Jetpack 的网站。支持起草文章、编辑区块、查看流量、审核评论和管理插件。",
      "Review my site's traffic and suggest what I should publish next.": "审查我网站的流量并对接下来应发布的内容提出建议.",
      "Update the \"Learn more\" button on my page to \"Book a consultation\" and link it to my Contact page.": "将我页面上的\"了解更多\"按钮更新为\"预约咨询\"，并将其链接到我的联系方式页面.",
      "Draft a blog post announcing 20% off all products this weekend.": "起草一篇宣布本周末所有产品八折优惠的博客文章.",
      "Connect 9,000+ apps to your AI workflow. Discover, enable, and execute Zapier actions and workflows directly from your client.": "将 9,000 多款应用接入 AI 工作流，直接在客户端查找、启用并执行 Zapier 操作和流程。",
      "Show me around the Zapier MCP plugin and get me set up": "带我浏览 Zapier MCP 插件并帮我完成设置",
      "Find a Zapier action that sends a Slack message and try it": "查找用于发送 Slack 消息的 Zapier 操作并尝试运行它",
      "List the Zapier apps I have connected and what actions are available": "列出我已连接的 Zapier 应用以及可用的操作",
      "Manage your Bigin CRM from Antigravity: review pipelines, find contacts and deals, log calls, plan follow-ups, and email customers.": "在 Antigravity 中管理 Bigin CRM，查看销售流程，查找联系人和商机，记录通话，安排跟进并给客户发邮件。",
      "Show my open deals in Bigin": "显示我在 Bigin 中未完成的交易",
      "List my Bigin tasks due this week": "列出我本周到期的 Bigin 任务",
      "Add a new contact to Bigin": "在 Bigin 中添加新联系人",
      "Build on Zoho CRM v8: REST API, Deluge functions, ClientScript, widgets, COQL and connections, with live CRM data through your Zoho MCP server.": "在 Zoho CRM v8 上开发，支持 REST API、Deluge 函数、ClientScript、小组件、COQL 和连接，并通过 Zoho MCP 服务器访问实时 CRM 数据。",
      "Write a Deluge function that updates a Deal's stage when its related Task is closed": "编写一个 Deluge 函数，在关联的 Task 关闭时更新 Deal 的阶段",
      "Write a COQL query for all open Leads created this month, with their owner names": "编写一个 COQL 查询，检索本月创建的所有未关闭 Lead 及其所有者名称",
      "Create a ClientScript that hides the Fax field on Contacts when Lead Source is Web": "创建一个 ClientScript，当 Lead Source 为 Web 时隐藏 Contacts 上的 Fax 字段",
      "Zoho Desk plugin for Antigravity. Review, prioritize, and update Zoho Desk tickets directly from Antigravity through Zoho Desk MCP and includes a Ticket Prioritization Agent for triage and priority updates.": "通过 Zoho Desk MCP 在 Antigravity 中查看、排序和更新工单。包含用于初筛和调整优先级的工单智能体。",
      "Prioritize Zoho Desk ticket 12345 and explain the evidence.": "为 Zoho Desk 工单 12345 排定优先级并说明依据.",
      "Review this ticket and recommend High, Medium, or Low priority.": "审查此工单并推荐高、中或低优先级.",
      "Triage a ticket and recommend the right support team.": "分流工单并推荐合适的支持团队.",
      "Connect Zoho Projects to Antigravity to turn tasks and issues into working code. Access project context, investigate bugs, and update work items as you develop.": "将 Zoho Projects 接入 Antigravity，把任务和问题落实到代码。开发期间可获取项目上下文、排查故障并更新工作项。",
      "Show my open tasks and issues in Zoho Projects.": "显示我在 Zoho Projects 中未完成的任务和问题.",
      "Help me implement a Zoho Projects task or fix an issue in this repository.": "协助我实现 Zoho Projects 任务或在此仓库中修复问题.",
      "Update my task with the changes made and tests performed and log 2 hours today for it.": "根据所做的更改和执行的测试更新我的任务，并在今天为其登记 2 小时工时.",
      "Run Zoho Books from Antigravity: invoicing, bills, banking, journals, projects, items, taxes, customization and automation.": "通过 Antigravity 使用 Zoho Books，处理发票、账单、银行业务、会计分录、项目、商品、税务、自定义和自动化。",
      "List my overdue Zoho Books invoices and summarize what each customer owes": "列出我逾期的 Zoho Books 发票并总结每位客户的欠款金额",
      "Show uncategorized bank transactions and suggest matches": "显示未分类的银行交易并推荐匹配项",
      "Create an invoice for customer Acme Corp with 10 hours of consulting at 150 per hour": "为客户 Acme Corp 创建一张发票，包含 10 小时咨询服务，费率为每小时 150",
      "Ask a question of the live web and get a table back. Keenable SELECT runs many searches, reads the pages and extracts the fields you need in one call. Sign in with a Keenable account.": "向实时网络提出问题并获取表格结果。一次调用可执行多次搜索、读取网页并提取所需字段。需要登录 Keenable。",
      "Which open-source vector databases come up most in 2026 comparisons? Give me a table with license, latest version and a source for each": "在 2026 年的对比中，哪些开源向量数据库出现得最频繁? 为我提供一个包含许可证、最新版本和各自来源的表格",
      "List AI agent startups that announced a seed round in the last 30 days, with amount, lead investor and source": "列出在过去 30 天内宣布种子轮融资的 AI 智能体初创企业，包括金额、领投方和来源",
      "Compare the pricing of the main LLM observability tools in one table: free tier, paid entry price, what is metered": "在同一张表格中对比主流大语言模型可观测性工具的价格: 免费层级、付费入门价格、计费项",
      "Connect to your managed Looker MCP server to explore data, run saved Looks, build dashboards, and validate LookML.": "连接托管的 Looker MCP 服务器以探索数据、运行已保存的 Look、制作仪表板并验证 LookML。",
      "List available Looker models and explores in my instance": "列出我实例中可用的 Looker 模型与 Explore",
      "Run a query against an explore and summarize the top trends": "针对 Explore 运行查询并总结主要趋势",
      "Check the health of my Looker instance and dashboards": "检查我的 Looker 实例和仪表板的运行状况",
      "Connect your agent to invideo's AI-native video editor. It trims, grades and mixes on a real timeline while you watch every change land.": "将智能体连接到 invideo 的 AI 视频编辑器，在实际时间线上剪辑、调色和混音，可实时查看改动。",
      "List my invideo projects": "列出我的 invideo 项目",
      "Edit the clips in this folder into a 30-second vertical ad in invideo with captions and music": "将此文件夹中的片段在 invideo 中剪辑为一段带字幕和配乐的 30 秒竖屏广告",
      "Edit this video in invideo: trim the pauses, grade it golden hour, duck the music": "在 invideo 中编辑此视频: 裁剪停顿片段、调出黄金时段色调并压低背景音乐音量",
      "Search, read, draft, and send emails in Gmail.": "搜索、阅读、起草和发送 Gmail 邮件。",
      "Run your Gmail inbox. Search and summarize threads, draft replies, organize labels, and send messages with your approval.": "管理您的 Gmail 收件箱. 搜索并总结邮件会话、起草回复、整理标签，并在您批准后发送邮件.",
      "Read, search, send, and manage Gmail messages, drafts, labels, and emoji reactions using a Go CLI. Use when reading emails, searching inbox, sending messages, reacting to messages with emoji, managing drafts, forwarding, checking vacation responder, managing labels, downloading attachments, or decoding `mail.google.com` Web UI URLs. Don't use for Google Chat messages or Calendar invites.": "使用 Go CLI 读取、搜索、发送和管理 Gmail 邮件、草稿、标签及表情符号回应. 在阅读邮件、搜索收件箱、发送邮件、使用表情符号回应邮件、管理草稿、转发、检查自动休假回复、管理标签、下载附件或解码 `mail.google.com` Web 界面 URL 时使用. 请勿用于 Google Chat 消息或日历邀请.",
      "Summarize my unread emails from today": "总结我今天的未读邮件",
      "Draft a reply to the latest thread about launch readiness": "起草回复关于发布准备就绪的最新邮件会话",
      "Find emails with attachments from last week": "查找上周带有附件的邮件",
      "Query Arize AX projects, traces, datasets, and experiments from Antigravity, with skills for tracing, evals, and prompt optimization.": "在 Antigravity 中查询 Arize AX 项目、链路追踪、数据集和实验，并使用追踪、评估和提示词优化技能。",
      "List my Arize projects and show recent traces with errors": "列出我的 Arize 项目并显示最近包含错误的链路追踪",
      "Add Arize tracing to this application": "为此应用添加 Arize 链路追踪",
      "Show the prompt version labeled production in my Arize Prompt Hub": "显示我在 Arize Prompt Hub 中标记为 production 的提示词版本",
      "Turn an idea into a website, dashboard, report, or small web tool you can share. Build it in chat or bring your own work, and publish it with Spacefast.": "将创意转化为可分享的网站、仪表盘、报告或小型 Web 工具. 可在对话中构建或导入您自己的作品，并通过 Spacefast 发布.",
      "Build a website for my project and publish it on Spacefast.": "为我的项目构建一个网站并在 Spacefast 上发布.",
      "Publish this dashboard and give me a link to share.": "发布此仪表盘并向我提供可分享的链接.",
      "Update the content and design of my existing Spacefast site.": "更新我现有 Spacefast 网站的内容和设计.",
      "Query Grafana Cloud metrics, logs, traces and profiles, manage dashboards, alerts and incidents, and ask Grafana Assistant through the hosted MCP server.": "通过托管的 MCP 服务器查询 Grafana Cloud 的指标、日志、链路追踪与性能剖析，管理仪表盘、告警和事件，并向 Grafana Assistant 提问.",
      "Ask Grafana Assistant why checkout latency is spiking right now": "向 Grafana Assistant 询问为何当前结账延迟正在飙升",
      "Investigate errors from the latest deployment": "排查最新一次部署中的错误",
      "Summarize active incidents and related alerts": "汇总当前活跃事件及相关告警",
      "The AI notepad for meetings. Connect to your meeting history and use your conversation context to get things done.": "面向会议的 AI 记事本. 连接到您的会议历史记录，并利用对话上下文高效推进工作.",
      "What did we decide in my meetings this week?": "我们本周的会议中做出了哪些决定?",
      "What action items came out of my last meeting?": "我上一次会议产生了哪些待办事项?",
      "Summarize what my team discussed about this project": "总结我的团队围绕此项目讨论的内容",
      "SonarQube is the AI code quality and security verification platform used by millions of developers to catch bugs, vulnerabilities, and leaked secrets. This plugin enforces those standards in the agent coding loop: 7,500+ distinct issue types, secrets scanning, agentic analysis, and quality gates across 40+ languages.": "SonarQube 是深受数百万开发者信赖的 AI 代码质量与安全验证平台，用于捕获缺陷、漏洞与泄露密钥. 本插件在智能体编码循环中强制执行这些标准: 涵盖 40 多种语言的 7,500+ 种不同问题类型、密钥扫描、智能体分析及质量门限.",
      "Investigate incidents, check who's on call, and query logs, metrics, traces, errors and RUM in Better Stack. Build dashboards and manage uptime monitors.": "在 Better Stack 中调查事件、查看当前值班人员，并查询日志、指标、链路追踪、错误与 RUM 数据. 构建仪表盘并管理正常运行时间监控项.",
      "Show me all monitors that are currently down.": "显示当前所有处于宕机状态的监控项.",
      "Who's on call right now?": "现在谁在值班?",
      "Create a dashboard showing error rates for my API service.": "创建一个展示我 API 服务错误率的仪表盘.",
      "Build, deploy and manage apps on Cloudflare Workers, storage and AI, with platform skills and the Cloudflare API through one MCP server.": "通过单一 MCP 服务器结合平台技能与 Cloudflare API，在 Cloudflare Workers、存储与 AI 上构建、部署并管理应用.",
      "Deploy this project to Cloudflare Workers": "将此项目部署到 Cloudflare Workers",
      "Which Cloudflare storage fits this app: D1, KV, R2 or Durable Objects?": "哪种 Cloudflare 存储方案适合此应用: D1、KV、R2 还是 Durable Objects?",
      "List my Cloudflare zones and Workers and flag anything that needs attention": "列出我的 Cloudflare 区域与 Workers，并标出需要注意的任何项目",
      "Respond to and investigate incidents, manage on-call schedules and escalations, and write runbooks and skills. Bundles the official incident.io MCP server.": "响应和调查事件、管理值班排班与升级流程，并编写运维手册和技能. 内置官方 incident.io MCP 服务器.",
      "Run the extensions skill": "运行 extensions 技能",
      "What incidents are open right now?": "当前有哪些未解决的事件?",
      "Who's on call this week?": "本周谁在值班?",
      "Real salaries and company levels from Levels.fyi: check if an offer is fair, compare offers, find jobs with pay shown and add your own salary.": "来自 Levels.fyi 的真实薪资与公司职级数据: 评估录用通知是否合理、对比多个 Offer、查找标明薪资的职位并提交您自己的薪资记录.",
      "I'm a Google L5 in Seattle making $190k base and $120k stock a year. Am I underpaid?": "我是西雅图 Google L5 工程师，年基础薪资 $190k、股票 $120k. 我的薪资偏低吗?",
      "I have a Stripe offer: $210k base, $400k RSUs over 4 years. Is it good?": "我收到一份 Stripe 录用通知: 基础薪资 $210k，4 年限制性股票 $400k. 这份待遇如何?",
      "Find remote product manager jobs that pay at least $200k base.": "查找基础年薪至少 $200k 的远程产品经理职位.",
      "Web search, content extraction, website crawling, URL discovery, and deep research for Antigravity via Tavily's hosted MCP server and skills.": "通过 Tavily 托管的 MCP 服务器和技能，为 Antigravity 提供网页搜索、内容提取、网站抓取、URL 发现与深度研究能力.",
      "Find key decision-makers at [company] and summarize their professional backgrounds.": "查找 [company] 的关键决策人并总结他们的职业背景.",
      "Research [company], including its products, competitors, and latest news.": "调研 [company]，包括其产品、竞争对手和最新动态.",
      "Find the latest documentation and code examples for integrating [API or library] into my project.": "查找将 [API or library] 集成到我项目中的最新文档与代码示例.",
      "Settings": "设置",
      "Conversation": "会话",
      "Conversations": "会话列表",
      "Conversations (Status)": "会话 (状态)",
      "New Conversation": "新建会话",
      "Delete Conversation": "删除会话",
      "Other Conversations": "其他会话",
      "Search Conversations": "搜索会话",
      "Sort Conversations": "会话排序",
      "History": "历史记录",
      "Recent": "最近",
      "Background Commands": "后台命令",
      "Marketplace": "插件市场",
      "Marketplace Item URL": "插件市场项目 URL",
      "Toggle Sidebar": "切换侧边栏",
      "Open Folder": "打开文件夹",
      "Help": "帮助",
      "About": "关于",
      "Account": "账户",
      "Scheduled Tasks": "定时任务",
      "Workspace": "工作区",
      "View": "视图",
      "Window": "窗口",
      "Create Project": "创建项目",
      "Sort Projects": "项目排序",
      "Command Palette": "命令面板",
      "Minimize": "最小化",
      "Maximize": "最大化",
      "Toggle Maximize Auxiliary Pane": "切换辅助面板最大化",
      "Zoom In": "放大",
      "Zoom Out": "缩小",
      "Reset Zoom": "重置缩放",
      "New Window": "新建窗口",
      "Close Tab": "关闭标签页",
      "Close Other Tabs": "关闭其他标签页",
      "Close Tabs to the Left": "关闭左侧标签页",
      "Close Tabs to the Right": "关闭右侧标签页",
      "Pin Tab": "置顶标签页",
      "Unpin Tab": "取消置顶标签页",
      "Keep Open": "保持打开",
      "Reopen Closed Tab": "重新打开关闭的标签页",
      "New Editor Window": "新建编辑器窗口",
      "Open Conversation History": "打开历史会话",
      "Open Launchpad": "打开启动台",
      "Open Keyboard Shortcuts": "打开快捷键设置",
      "Copy Conversation Markdown": "复制会话 Markdown",
      "Copy Message": "复制消息",
      "Undo to Here": "撤销至此处",
      "Move Conversation Up": "上移会话",
      "Move Conversation Down": "下移会话",
      "Open Command Palette": "打开命令面板",
      "Open Project Picker": "打开项目选择器",
      "Split": "分屏",
      "Split Right": "向右拆分",
      "Split Down": "向下拆分",
      "Split Conversation Horizontally": "水平分屏会话",
      "Split Conversation Vertically": "垂直分屏会话",
      "Remove from Split": "从分屏中移除",
      "Replace with New": "替换为新会话",
      "Hide breakdown": "隐藏明细",
      "Hide Error": "隐藏错误",
      "Hide tools": "隐藏工具",
      "Hide Whitespace Changes": "隐藏空白字符更改",
      "Open Diff": "打开差异对比",
      "Open Conversation": "打开会话",
      "Open allowlist": "打开白名单",
      "Built-in Browser (Default)": "内置浏览器 (默认)",
      "Open in Browser": "在浏览器中打开",
      "Open in Built-in Browser": "在内置浏览器中打开",
      "Open in External Browser": "在外部浏览器中打开",
      "Open in Remote Control": "在远程控制中打开",
      "Pin": "置顶",
      "Unpin": "取消置顶",
      "Auto Pin": "自动置顶",
      "Customize Sections": "自定义分区",
      "Links": "链接",
      "New Tab": "新建标签页",
      "Background Tasks": "后台任务",
      "Toggle Side Panel": "切换侧面板",
      "Next Side Panel Tab": "下一个侧面板标签页",
      "Previous Side Panel Tab": "上一个侧面板标签页",
      "Toggle Maximize Side Panel": "切换侧面板最大化",
      "Open In": "打开方式",
      "Agent": "智能体",
      "Agents": "智能体",
      "Delete agent": "删除智能体",
      "Subagents": "子智能体",
      "Message subagent, @ to mention, / for actions": "给子智能体发送消息，输入 @ 提及，输入 / 选择操作",
      "Message subagent, @ to mention": "给子智能体发送消息，输入 @ 提及",
      "Installed Skills": "已安装技能",
      "Active": "活跃",
      "Disabled": "已禁用",
      "Running": "正在运行",
      "Stopped": "已停止",
      "Idle": "空闲",
      "In Progress": "处理中",
      "No Custom Agents or Plugins": "暂无自定义智能体或插件",
      "No subagents": "无子智能体",
      "Agent Edits": "智能体代码编辑",
      "Agent finished": "智能体已完成",
      "Agent response": "智能体回复",
      "Agent ID:": "智能体 ID:",
      "Agent data is not available": "智能体数据不可用",
      "Agent encountered an internal error.": "智能体遇到了内部错误。",
      "Agent execution failed.": "智能体执行失败.",
      "Agent Hooks Configuration": "智能体钩子配置",
      "Message from Parent Agent": "来自父级智能体的消息",
      "Loading MCP servers...": "正在加载 MCP 服务...",
      "No resources available": "暂无可用资源",
      "MCP Servers": "MCP 服务",
      "MCP server": "MCP 服务器",
      "Installed MCP Servers": "已安装的 MCP 服务",
      "Add MCP Servers": "添加 MCP 服务",
      "Search for MCP servers to add to your configuration": "搜索 MCP 服务以添加到您的配置中",
      "No MCP Servers": "暂无 MCP 服务",
      "MCP Configuration Error:": "MCP 配置错误：",
      "No MCP servers installed": "未安装 MCP 服务",
      "No MCP servers yet. Use Add to browse the store.": "暂无 MCP 服务。使用“添加”浏览应用商店。",
      "Create, inspect, restrict, and manage the lifecycle of API keys in your Google Cloud projects using natural language.": "使用自然语言创建、检查、限制并管理您的 Google Cloud 项目中 API 密钥的生命周期.",
      "Interact with your Vercel projects using natural language. Vercel MCP allows AI tools to search Vercel documentation, inspect projects and deployments, analyze deployment and build logs, and manage supported Vercel resources securely.": "使用自然语言与您的 Vercel 项目进行交互. Vercel MCP 允许 AI 工具搜索 Vercel 文档、检查项目与部署、分析部署与构建日志，并安全地管理受支持的 Vercel 资源.",
      "Connect to FactSet AI-Ready Data to search and read institutional-grade financial data using natural language. This MCP server provides unified access to company fundamentals, consensus estimates, global prices, ownership, M&A transactions, debt capital structure, supply chain relationships, funds/ETFs, and unstructured content directly from your AI tools.": "连接到 FactSet AI-Ready Data，使用自然语言搜索并读取机构级金融数据. 此 MCP 服务器提供直接从您的 AI 工具统一访问公司基本面、共识预期、全球价格、股权结构、并购交易、债务资本结构、供应链关系、基金/ETF 以及非结构化内容的能力.",
      "Stand up matters, shape workspace schema, govern access, and analyze usage in RelativityOne. This MCP server allows you to securely connect to your RelativityOne instance to search and locate content, create and edit matters, workspaces, and clients, manage user and group permissions, and generate usage reports using natural language.": "在 RelativityOne 中建立案件、构建工作区架构、管控访问权限并分析使用情况. 此 MCP 服务器允许您安全连接到 RelativityOne 实例，以使用自然语言搜索并定位内容、创建和编辑案件、工作区与客户、管理用户和用户组权限，并生成使用情况报告.",
      "Connect to Daloopa to discover companies, series, get company fundamentals, search financial documents, and get stock prices. Access verified financial data and KPIs from SEC filings, investor presentations, and earnings reports with source traceability.": "连接到 Daloopa 以发现公司与数据序列、获取公司基本面、搜索财务文档并获取股票价格. 访问来自 SEC 申报文件、投资者演示文稿和财报且支持来源追溯的权威财务数据与 KPI.",
      "Search and retrieve real-time financial and stock market data from Finnhub using natural language. This MCP server connects to your Finnhub account to access stock quotes, historical OHLCV candles, company profiles, standardized financial statements (balance sheets, income statements, cash flow), earnings call transcripts, analyst estimates and price targets, SEC filings, ETF and mutual fund holdings, forex, crypto, and economic indicators directly from your AI tools.": "使用自然语言搜索并检索来自 Finnhub 的实时金融与股市数据. 此 MCP 服务器连接到您的 Finnhub 账户，以便直接从您的 AI 工具访问股票行情、历史 OHLCV K 线、公司资料、标准化财务报表(资产负债表、利润表、现金流量表)、业绩电话会纪要、分析师预期与目标价、SEC 申报文件、ETF 及共同基金持仓、外汇、加密货币和经济指标.",
      "Search and retrieve comprehensive financial and corporate data from S&P Global using natural language. This MCP server connects to S&P Global Market Intelligence (via Kensho) to query company profiles, identifiers (CUSIP, ISIN), financial statements (balance sheets, income statements, cash flows), historical stock prices, market capitalization, earnings call transcripts, M&A transactions, funding rounds, consensus analyst estimates, and executive profiles directly from your AI tools.": "使用自然语言搜索并检索来自 S&P Global 的全面金融与企业数据. 此 MCP 服务器连接到 S&P Global Market Intelligence(通过 Kensho)，以便直接从您的 AI 工具查询公司概况、证券标识码(CUSIP、ISIN)、财务报表(资产负债表、利润表、现金流量表)、历史股价、市值、业绩电话会纪要、并购交易、融资轮次、分析师共识预期与高管资料.",
      "Explore deep global markets data and financial analytics from LSEG (London Stock Exchange Group). This MCP server connects your AI tools to LSEG Financial Analytics (LFA) to price bonds and bond futures, analyze yield and credit curves, evaluate FX spot and forward carry trades, value options with full Greeks, and access IBES consensus estimates, company fundamentals, historical pricing, and macroeconomic indicators.": "探索来自 LSEG(伦敦证券交易所集团)的深度全球市场数据与金融分析. 此 MCP 服务器将您的 AI 工具连接到 LSEG Financial Analytics (LFA)，以对债券及债券期货定价、分析收益率与信用曲线、评估外汇即期与远期套息交易、计算包含全套希腊值(Greeks)的期权估值，并获取 IBES 共识预期、公司基本面、历史行情与宏观经济指标.",
      "Bring Harvey's legal intelligence into your AI tools for general legal inquiries, Vault project analysis, and specialized knowledge source research. The Harvey MCP server lets you ask general legal questions, analyze documents in your Vault projects, and query specialized legal research knowledge sources.": "将 Harvey 的法律智能引入您的 AI 工具，用于日常法律咨询、Vault 项目分析与专业知识库研究. Harvey MCP 服务器允许您提出通用法律问题、分析 Vault 项目中的文档，并查询专业法律研究知识源.",
      "Search Guidepoint's expert network for interview transcripts, browse curated event catalogs, and retrieve your personal event schedule. This MCP server also allows you to manage your event participation by registering for, requesting approval for, or canceling upcoming Guidepoint events directly from your AI tools.": "在 Guidepoint 专家网络中搜索访谈纪要、浏览精选活动目录并检索您的个人活动日程. 此 MCP 服务器还允许您直接从 AI 工具管理活动参与情况，包括报名、申请审批或取消即将举行的 Guidepoint 活动.",
      "Access institutional-grade financial data in your AI tools, delivering fundamentals, ratios, KPIs, segments, adjusted metrics, SEC filings, earnings calls, and market quotes within minutes of earnings.": "在您的 AI 工具中访问机构级金融数据，在财报发布后数分钟内提供基本面、财务比率、KPI、分部数据、调整后指标、SEC 申报文件、业绩电话会及市场行情.",
      "Connect with your Docusign account using natural language. This MCP server allows you to search and locate Docusign envelopes, templates, and documents, read item details and metadata, create and update envelopes, and trigger or cancel workflow instances directly from your AI tools.": "使用自然语言连接到您的 Docusign 账户. 此 MCP 服务器允许您直接从 AI 工具搜索并定位 Docusign 信封、模板与文档，读取项目详情与元数据，创建和更新信封，以及触发或取消工作流实例.",
      "LegalZoom's MCP connector gives users instant access to legal product information, business formation guidance, and on-demand attorney consultations, all without leaving the conversation.": "LegalZoom 的 MCP 连接器让用户无需离开会话即可即时获取法律产品信息、企业设立指引以及按需律师咨询.",
      "Search and retrieve documents from your NetDocuments repository using natural language. This MCP server allows AI tools to securely search documents and emails, filter by metadata, and read document contents and details while respecting your existing NetDocuments permissions and governance controls.": "使用自然语言搜索并检索来自 NetDocuments 存储库的文档. 此 MCP 服务器允许 AI 工具安全地搜索文档与电子邮件、按元数据筛选，并读取文档内容与详情，同时严格遵循您现有的 NetDocuments 权限与管控策略.",
      "Interact with your iManage Work platform using natural language. This MCP server connects to your iManage account to search workspaces, folders, and documents, inspect document profiles and version histories, read document contents, and manage legal and knowledge work workflows directly from your AI tools.": "使用自然语言与您的 iManage Work 平台进行交互. 此 MCP 服务器连接到您的 iManage 账户，以便直接从您的 AI 工具搜索工作区、文件夹与文档，查看文档属性与版本历史，读取文档内容，并管理法律与知识工作流程.",
      "Search and manage Salesforce records from your Salesforce remote MCP server. Connect to your Salesforce instance to search across objects (SOSL), execute SOQL queries, inspect object schemas, traverse related records, and create, update, or delete records.": "通过您的 Salesforce 远程 MCP 服务器搜索并管理 Salesforce 记录. 连接到您的 Salesforce 实例以进行跨对象搜索(SOSL)、执行 SOQL 查询、检查对象模型、遍历关联记录，并创建、更新或删除记录.",
      "Civil legal guidance for people navigating court without a lawyer. This MCP server provides educational guidance for self-represented litigants in U.S. civil legal matters across all 50 states, including case intake assessments, procedural deadline calculations, and prioritized next-step guidance directly from your AI tools.": "为无律师代理出庭的人士提供民事法律指引. 此 MCP 服务器直接从您的 AI 工具为全美 50 个州民事法律事务中亲自出庭的当事人提供普法指导，包括立案评估、程序时限计算以及按优先级排序的下一步操作建议.",
      "Intelligent DevSecOps automation for your development workflow, powered by natural language. Connects your AI coding agent (Antigravity) to 150+ integrated DevOps tools via MCP — security scanning, pipeline generation, compliance auditing, and documentation, all via plain-English commands without leaving the IDE. Source code analysis runs locally; only structured results are returned to the portal.": "由自然语言驱动、面向开发工作流的智能 DevSecOps 自动化. 通过 MCP 将您的 AI 编程智能体(Antigravity)连接到 150 多个集成的 DevOps 工具 —— 无需离开 IDE，即可通过通俗指令完成安全扫描、流水线生成、合规审计与文档编写. 源代码分析在本地运行; 仅将结构化结果返回至门户.",
      "Forge is an AI-powered platform that automates the earliest, most time-consuming phase of software development — the \"Day 0\" planning that typically takes weeks of meetings, documents, and back-and-forth. Exposes project/repo linking, PRD/BRD/architecture artifact retrieval, work-order management, commit/PR automation, and CI/CD pipeline tools directly to your AI coding agent.": "Forge 是一款 AI 驱动的平台，用于自动化软件开发中最初期、最耗时的阶段 —— 通常需要数周会议、文档与反复沟通的\"Day 0\"规划. 直接向您的 AI 编程智能体开放项目/代码仓关联、PRD/BRD/架构交付件检索、工单管理、Commit/PR 自动化以及 CI/CD 流水线工具.",
      "A Model Context Protocol server for interacting with MongoDB Atlas.": "用于与 MongoDB Atlas 进行交互的模型上下文协议服务器.",
      "A Model Context Protocol server that provides structured thinking and reasoning capabilities for LLM conversations.": "一个模型上下文协议服务器，为大语言模型会话提供结构化思考与推理能力.",
      "Access enterprise mobility data using natural language queries about device fleets, automated auditing of policy compliance, and the integration of device management data into broader automated workflows.": "使用关于设备机群的自然语言查询、自动化策略合规性审计以及将设备管理数据集成到更广泛的自动化工作流中，来访问企业移动数据.",
      "Access Personalized Service Health events impacting Google Cloud products and services relevant to your projects using natural language.": "使用自然语言访问影响与您的项目相关的 Google Cloud 产品和服务的 Personalized Service Health 事件.",
      "Access resources in the Cloud Monitoring platform using natural language.": "使用自然语言访问 Cloud Monitoring 平台中的资源.",
      "An MCP server implementation that integrates the Perplexity Sonar API to provide real-time, web-wide research capabilities.": "集成 Perplexity Sonar API 的 MCP 服务器实现，以提供实时、全网范围的研究能力.",
      "Atlassian MCP Server for interacting with Atlassian products.": "用于与 Atlassian 产品交互的 Atlassian MCP 服务器.",
      "Connect your AI assistants to Looker business intelligence. This MCP server enables data exploration and content management by allowing you to execute natural language queries, run saved Looks, create and manage dashboards, and perform instance health checks within your Looker environment.": "将您的 AI 助手连接到 Looker 商业智能. 此 MCP 服务器通过允许您执行自然语言查询、运行保存的 Looks、创建和管理仪表板以及在 Looker 环境中执行实例健康检查，从而实现数据探索和内容管理.",
      "Connect your AI assistants to the Knowledge Catalog (formerly known as Dataplex). This MCP server enables data discovery and governance by allowing you to search for data assets, retrieve detailed metadata such as schemas and ownership, and explore aspect types across your distributed data.": "将您的 AI 助手连接到知识目录(原名 Dataplex). 此 MCP 服务器通过允许您搜索数据资产、检索详细的元数据(如架构模式和所有权)以及探索分布式数据中的方面类型，从而实现数据发现和治理.",
      "Connect your Supabase projects to AI assistants. This MCP server allows managing tables, fetching config, executing SQL queries, managing edge functions, and working with database schema in your Supabase projects.": "将您的 Supabase 项目连接到 AI 助手. 此 MCP 服务器允许管理表、获取配置、执行 SQL 查询、管理边缘函数以及处理 Supabase 项目中的数据库架构模式.",
      "Discover, manage, and audit organization policies and custom constraints across your Google Cloud resources using natural language.": "使用自然语言发现、管理和审计跨 Google Cloud 资源的组织政策与自定义约束.",
      "Interact with documents stored in a Firestore database using natural language.": "使用自然语言与存储在 Firestore 数据库中的文档进行交互.",
      "Interact with your BigQuery data using natural language. This MCP server allows you to securely connect to your datasets to search the datasets, inspect table metadata, execute SQL queries, generate time-series forecasts, and perform contribution analysis directly from your AI tools.": "使用自然语言与您的 BigQuery 数据进行交互. 此 MCP 服务器允许您安全地连接到数据集，以搜索数据集、检查表元数据、执行 SQL 查询、生成时间序列预测，并直接从您的 AI 工具执行贡献度分析.",
      "Interact with your Harness account using natural language. This MCP server lets AI agents inspect and manage CI/CD pipelines, executions, services, environments, connectors, feature flags, cloud costs, security findings, chaos experiments, and other Harness platform resources.": "使用自然语言与您的 Harness 账户进行交互. 此 MCP 服务器允许 AI 智能体检查和管理 CI/CD 流水线、执行、服务、环境、连接器、特性标志、云成本、安全发现、混沌实验以及其他 Harness 平台资源.",
      "Interact with your Oracle Database data using natural language. This MCP server allows you to securely connect to your databases for executing SQL queries, inspecting table schemas, and troubleshooting database performance issues directly from your AI tools.": "使用自然语言与您的 Oracle 数据库数据进行交互. 此 MCP 服务器允许您安全地连接到数据库，以直接从您的 AI 工具执行 SQL 查询、检查表模式并排查数据库性能问题.",
      "Investigate and fix software issues using AI-powered root cause analysis. This MCP server connects to your Antimetal account to search issues, read investigative reports with causal graphs, retrieve observability artifacts (logs, traces, metrics), and apply remediations—directly from your AI tools.": "使用 AI 驱动的根因分析调查并解决软件问题. 此 MCP 服务器连接到您的 Antimetal 账户，以搜索问题、读取带有因果关系图的调查报告、检索可观测性构件(日志、追踪、指标)并直接从您的 AI 工具应用修复.",
      "Let your agents talk to your Splunk data. Ask what broke, why, and what changed -- in plain English -- and agents search your events, surface the saved searches and lookups that matter, and write the SPL for you.": "让您的智能体与您的 Splunk 数据对话. 直接用通俗英文询问哪里发生故障、原因是什么以及发生了哪些变更——智能体将搜索您的事件，提取出相关的已保存搜索与查找项，并为您编写 SPL.",
      "Manage clusters for Managed Service for Apache Kafka and Kafka Connect using natural language.": "使用自然语言管理 Managed Service for Apache Kafka 和 Kafka Connect 的集群.",
      "Manage Google Cloud resources with gcloud and bq CLI tools in a remote sandbox environment": "在远程沙箱环境中使用 gcloud 和 bq CLI 工具管理 Google Cloud 资源",
      "Manage Pub/Sub resources and publish messages. Create, list, get, update, and delete Pub/Sub topics, subscriptions, and snapshots, as well as publish messages to topics.": "管理 Pub/Sub 资源并发布消息. 创建、列出、获取、更新和删除 Pub/Sub 主题、订阅和快照，以及向主题发布消息.",
      "Manage your Neon backend with the Neon MCP Server: Lakebase Postgres, branching, Object Storage, Functions, and the AI Gateway": "使用 Neon MCP 服务器管理您的 Neon 后端:Lakebase Postgres、分支、对象存储、函数以及 AI 网关",
      "Netlify MCP Server enables AI assistants to interact with Netlify's platform for managing sites, deployments, domains, and other web development workflows.": "Netlify MCP 服务器使 AI 助手能够与 Netlify 平台进行交互，以管理站点、部署、域名以及其他 Web 开发工作流.",
      "Official Linear.app MCP Server for interacting with Linear projects, issues, and workflows.": "官方 Linear.app MCP 服务器，用于与 Linear 项目、议题和工作流进行交互.",
      "Official Notion MCP Server that allows interaction with Notion workspaces, pages, databases, and comments via the Notion API.": "官方 Notion MCP 服务器，允许通过 Notion API 与 Notion 工作区、页面、数据库和评论进行交互.",
      "Official PayPal MCP Server that allows integration with PayPal APIs for payment processing, transaction management, and account operations.": "官方 PayPal MCP 服务器，允许与 PayPal API 集成以进行支付处理、交易管理和账户操作.",
      "Perform a range of infrastructure management tasks, including: manage virtual machine (VM) instances, manage instance group managers and instance templates, manage disks and snapshots, retrieve information about reservations and commitments.": "执行一系列基础设施管理任务，包括:管理虚拟机 (VM) 实例、实例组管理器和实例模板，管理磁盘与快照，以及获取预留和承诺相关信息.",
      "Query and act on your marketing, analytics, CRM, e-commerce, and warehouse data across 325+ connectors (Meta Ads, Google Ads, TikTok Ads, GA4, HubSpot, Salesforce, Shopify, Stripe, BigQuery, Snowflake, and more) using natural language. Read live data and write changes back (pause or enable campaigns, set budgets, upload conversions) with no SQL and no custom integrations.": "使用自然语言查询并操作 325+ 个连接器(Meta 广告、Google 广告、TikTok 广告、GA4、HubSpot、Salesforce、Shopify、Stripe、BigQuery、Snowflake 等)的营销、分析、CRM、电子商务和数据仓库数据. 无需 SQL，无需自定义集成，即可读取实时数据并写回更改(暂停或启用广告系列、设置预算、上传转化).",
      "Query your GitLab SDLC as a knowledge graph. Orbit indexes groups, projects, source code, merge requests, pipelines, work items, and security findings into a single graph so agents can answer blast radius, onboarding, and dependency mapping questions by traversing real relationships instead of grepping across separate systems.": "将您的 GitLab 软件开发生命周期作为知识图谱进行查询. Orbit 将分组、项目、源代码、合并请求、流水线、工作项和安全发现索引到单个图谱中，以便智能体可以通过遍历真实的关联关系来回答影响范围、引导注册和依赖关系映射等问题，而无需在不同系统中进行全局搜索.",
      "SonarQube MCP Server enables AI assistants to interact with SonarQube instances for code quality analysis, project management, and quality gate operations.": "SonarQube MCP 服务器使 AI 助手能够与 SonarQube 实例进行交互，以进行代码质量分析、项目管理和质量门限操作.",
      "Sonatype MCP server for interacting with our dependency management and security intelligence platform.": "用于与我们的依赖项管理和安全智能平台进行交互的 Sonatype MCP 服务器.",
      "The AlloyDB for PostgreSQL remote MCP server lets you access and run AlloyDB tools to manage AlloyDB clusters and instances, manage users, create and restore backups, administer users, import and export data, and run SQL queries from your AI-enabled development environments and AI agent platforms.": "AlloyDB for PostgreSQL 远程 MCP 服务器允许您从支持 AI 的开发环境和 AI 智能体平台访问并运行 AlloyDB 工具，以管理 AlloyDB 集群和实例、管理用户、创建和恢复备份、管理用户权限、导入和导出数据以及运行 SQL 查询.",
      "The Bigtable Admin remote MCP server lets you manage Bigtable resources.": "Bigtable Admin 远程 MCP 服务器允许您管理 Bigtable 资源.",
      "The Canva MCP server enables AI assistants to seamlessly interact with Canva's design capabilities. By exposing Canva's capabilities (including design creation and editing, asset and brand management, library search, export, and commenting) as MCP-compatible tools, you can give your users access to Canva's design capabilities through natural language, directly from the AI tools they already use.": "Canva MCP 服务器使 AI 助手能够与 Canva 的设计能力无缝交互. 通过将 Canva 的功能(包括设计创建与编辑、资产与品牌管理、素材库搜索、导出与评论)作为兼容 MCP 的工具开放，您可以让用户直接从他们已在使用的 AI 工具中，通过自然语言使用 Canva 的设计能力.",
      "The ClickHouse MCP server enables agents to securely interact with ClickHouse databases. It provides a universal interface to execute SQL, explore data, and view backup & billing details, allowing agentic tooling to leverage ClickHouse's high-performance analytical capabilities.": "ClickHouse MCP 服务器允许智能体安全地与 ClickHouse 数据库进行交互. 它提供了一个通用的接口来执行 SQL、探索数据以及查看备份与账单详细信息，从而使智能体工具能够利用 ClickHouse 的高性能分析功能.",
      "The Cloud Audit Manager remote MCP server allows you to enroll projects, generate audit and scope reports, and check resource enrollment statuses in the europe-west1 region.": "Cloud Audit Manager 远程 MCP 服务器允许您登记项目、生成审计与范围报告，并检查 europe-west1 区域中的资源登记状态.",
      "The Cloud Audit Manager remote MCP server allows you to enroll projects, generate audit and scope reports, and check resource enrollment statuses in the us-central1 region.": "Cloud Audit Manager 远程 MCP 服务器允许您登记项目、生成审计与范围报告，并检查 us-central1 区域中的资源登记状态.",
      "The Cloud Quotas MCP server allows you to view quota allocations, request quota increases, and manage Quota Adjuster configurations.": "Cloud Quotas MCP 服务器允许您查看配额分配、申请增加配额以及管理配额调整器配置.",
      "The Cloud SQL remote MCP server lets you access and run Cloud SQL tools to manage Cloud SQL instances, manage users, create and restore backups, administer users, import and export data, and run SQL queries from your AI-enabled development environments and AI agent platforms.": "Cloud SQL 远程 MCP 服务器允许您访问和运行 Cloud SQL 工具，以从启用了 AI 的开发环境和 AI 智能体平台管理 Cloud SQL 实例、管理用户、创建和恢复备份、管理用户权限、导入/导出数据以及运行 SQL 查询.",
      "The Dart and Flutter MCP server exposes Dart (and Flutter) development tool actions to compatible AI-assistant clients.": "Dart 和 Flutter MCP 服务器向兼容的 AI 助手客户端开放 Dart (以及 Flutter) 开发工具操作与功能.",
      "The Dev Mode MCP Server brings Figma directly into your workflow by providing important design information and context to AI agents generating code from Figma design files.": "Figma Dev Mode MCP 服务器通过向从 Figma 设计文件生成代码的 AI 智能体提供重要的设计信息和上下文，将 Figma 直接融入您的工作流.",
      "The Firebase Model Context Protocol (MCP) Server gives AI-powered development tools the ability to work with your Firebase projects and your app's codebase.": "Firebase 模型上下文协议服务器使 AI 驱动的开发工具能够与您的 Firebase 项目和应用的代码库协同工作.",
      "The Genkit Model Context Protocol (MCP) Server gives AI-powered development tools the ability to build, debug and inspect your Genkit app.": "Genkit 模型上下文协议服务器使 AI 驱动的开发工具能够构建、调试和检测您的 Genkit 应用.",
      "The GitHub MCP Server is a Model Context Protocol (MCP) server that provides seamless integration with GitHub APIs, enabling advanced automation and interaction capabilities for developers and tools.": "GitHub MCP 服务器是一个模型上下文协议服务器，可提供与 GitHub API 的无缝集成，从而为开发人员和工具实现高级自动化和交互能力.",
      "The Google Developer Knowledge MCP server gives AI-powered development tools the ability to search Google's official developer documentation and retrieve information for Google's products such as Firebase, Google Cloud, Android, Maps, and more. By connecting your AI application straight to our official library of documentation, it ensures the code and guidance you receive are up-to-date and based on authoritative context.": "Google Developer Knowledge MCP 服务器使 AI 驱动的开发工具能够搜索 Google 的官方开发者文档并获取 Google 产品 (如 Firebase、Google Cloud、Android、Maps 等) 的信息. 通过将您的 AI 应用直接连接到我们的官方文档库，可确保您获得的代码和指导是最新且基于权威上下文的.",
      "The Google Maps Platform Code Assist MCP server provides your favorite AI coding assistant with up-to-date, official Google Maps Platform documentation, code samples, and best practices. By grounding your AI assistant in our official resources, it can generate more accurate, reliable, and useful code.": "Google Maps Platform Code Assist MCP 服务器为您最喜爱的 AI 编码助手提供最新的官方 Google Maps 平台文档、代码示例和最佳实践. 通过让您的 AI 助手基于我们的官方资源，它可以生成更准确、可靠且有用的代码.",
      "The Google Home Developer MCP server allows you to search through Google Home documentation, OpenThread and Matter specifications documentation.": "Google Home 开发者 MCP 服务器允许您搜索 Google Home 文档、OpenThread 和 Matter 规范文档.",
      "The Heroku Platform MCP Server enables seamless interaction with Heroku Platform resources, allowing LLMs to read, manage, and operate applications, add-ons, databases, and more.": "Heroku 平台 MCP 服务器可实现与 Heroku 平台资源的无缝交互，允许大语言模型读取、管理和运行应用、附加组件、数据库等.",
      "The Locofy MCP Server enables Locofy.ai code to be integrated and extended with your IDE.": "Locofy MCP 服务器允许将 Locofy.ai 代码集成并扩展到您的 IDE 中.",
      "The MCP Toolbox for Databases is an open-source MCP server designed to simplify and secure the development of tools for interacting with databases.": "MCP Toolbox for Databases 是一个开源的 MCP 服务器，旨在简化和保护用于与数据库交互的工具开发.",
      "The Pinecone MCP Server enables AI tools to search Pinecone documentation, configure indexes, generate code informed by your index configuration, and upsert/search data in your Pinecone indexes.": "Pinecone MCP 服务器使 AI 工具能够搜索 Pinecone 文档、配置索引、生成基于您的索引配置的代码以及在您的 Pinecone 索引中插入/搜索数据.",
      "The Postman MCP Server connects Postman to AI tools, giving AI agents and assistants the ability to access workspaces, manage collections and environments, evaluate APIs, and automate workflows through natural language interactions.": "Postman MCP 服务器将 Postman 连接到 AI 工具，使 AI 智能体和助手能够通过自然语言交互访问工作区、管理集合与环境、评估 API 并自动执行工作流.",
      "The Prisma MCP Server enables AI tools to interact with Prisma for creating and managing Postgres databases easily.": "Prisma MCP 服务器使 AI 工具能够与 Prisma 进行交互，以轻松创建和管理 Postgres 数据库.",
      "The Spanner remote MCP server lets you access and run Spanner tools to create, manage, and query Spanner resources from your AI-enabled development environments and AI agent platforms.": "Spanner 远程 MCP 服务器允许您从支持 AI 的开发环境和 AI 智能体平台访问并运行 Spanner 工具，以创建、管理和查询 Spanner 资源.",
      "The Stitch MCP server enables AI assistants to interact with Stitch for vibe design: generating UI designs from text and images, and accessing project and screen details. See https://stitch.withgoogle.com/docs for more details.": "Stitch MCP 服务器让 AI 助手能够使用 Stitch 进行氛围式设计:根据文本和图像生成 UI 设计，并访问项目及界面详情. 更多信息请参阅 https://stitch.withgoogle.com/docs.",
      "The Stripe Model Context Protocol server allows you to integrate with Stripe APIs through function calling. This protocol supports various tools to interact with different Stripe services.": "Stripe 模型上下文协议服务器允许您通过函数调用与 Stripe API 进行集成. 该协议支持多种工具与不同的 Stripe 服务进行交互.",
      "The Unified Maintenance MCP server allows you to discover and query planned disruptive maintenance events across Google Cloud resources.": "Unified Maintenance MCP 服务器允许您发现并查询跨 Google Cloud 资源的计划内中断性维护事件.",
      "This MCP server provides your LLM with docs and examples to instrument your AI apps with Arize AX. It also provides access to Arize support. Connect it to your IDE or LLM and get curated tracing examples, best practices and Arize support!": "此 MCP 服务器为您的大语言模型提供文档和示例，以便使用 Arize AX 检测您的 AI 应用. 它还提供对 Arize 支持的访问. 将其连接到您的 IDE 或大语言模型，即可获取精心策划的追踪示例、最佳实践和 Arize 支持!",
      "The gopls Model Context Protocol (MCP) server provides tools for semantic code analysis, live diagnostics, and transformation of your Go codebase.": "gopls 模型上下文协议服务器为您的 Go 代码库提供语义代码分析、实时诊断和转换工具.",
      "Ask questions. Get answers. The MCP is a server your coding agent talks to. Ask a question in English. It runs the query against your PostHog data. The answer lands in your editor. No SQL. No dashboards. No tabs full of charts you forgot you opened. Try things like: - \"How many unique users signed up in the last 7 days, broken down by day?\" - \"Create an A/B test for our pricing page that measures conversion to checkout.\" - \"What are the top 5 errors in my project this week?\"": "提问，获得解答. MCP 是您的编程智能体与之对话的服务器. 使用英文提问，它将针对您的 PostHog 数据运行查询. 答案将直接呈现在您的编辑器中. 无需 SQL，无需仪表板，无需满屏忘记关闭的图表标签页. 可以尝试以下提问方式: - \"过去 7 天内有多少独立用户注册，按天细分?\" - \"为我们的定价页面创建一个 A/B 测试，衡量到结账页面的转化率. \" - \"本周我的项目中最主要的 5 个错误是什么?\"",
      "Search and reference over 600,000 real-world app screens, user flows, and UI patterns from Mobbin directly within your AI tools.": "直接在您的 AI 工具中搜索和参考来自 Mobbin 的超过 600,000 个真实应用界面、用户流程和 UI 设计模式.",
      "The GKE remote MCP server provides read write access to your GKE Kubernetes resources. It allows an AI agent to inspect and observe your environment.": "GKE 远程 MCP 服务器提供对您的 GKE Kubernetes 资源的读写访问权限. 它允许 AI 智能体检查和观察您的环境.",
      "Build, edit, deploy, and manage full-stack web apps with Lovable, the AI-powered app builder, using natural language. This MCP server connects your AI client to Lovable so you can create projects and workspaces, send build instructions to the Lovable agent, inspect generated code via diffs and file trees, read and write project knowledge, manage Postgres databases and connectors, and deploy apps directly from your AI tools.": "使用自然语言与 AI 驱动的应用构建器 Lovable 一起构建、编辑、部署和管理全栈 Web 应用. 该 MCP 服务器将您的 AI 客户端连接到 Lovable，以便您创建项目和工作区，向 Lovable 智能体发送构建指令，通过 Code Diff 和文件树审查生成的代码，读写项目知识库，管理 Postgres 数据库与连接器，并直接从您的 AI 工具中部署应用.",
      "The Apigee API hub remote MCP server lets you manage the APIs, versions, specs, operations, deployments, attributes, external APIs, and dependencies registered in your API hub instance - including creating, reading, updating, and deleting them - and search across resources, using natural language.": "Apigee API hub 远程 MCP 服务器允许您使用自然语言管理注册在 API hub 实例中的 API、版本、规范、操作、部署、属性、外部 API 以及依赖项 (包括创建、读取、更新和删除它们)，并能跨资源进行搜索.",
      "The Wiz MCP Server connects multiple security data sources through a central host and server setup. This creates a single, contextual view of your security posture—simplifying investigations and speeding up incident response and remediation. Wiz MCP also gives users instant access to cloud inventory, configurations, and security issues, all through a single host with just a simple prompt. By using Wiz MCP, customers can enrich security investigations with precise business context. This allows security teams to prioritize responses based on relevance, drastically improving the accuracy and effectiveness of threat mitigation.": "Wiz MCP 服务器通过集中式主机与服务器架构连接多个安全数据源. 这为您的安全态势构建了单一且具备上下文关联的全局视图 —— 简化调查流程并加快事件响应与修复速度. Wiz MCP 还允许用户仅凭一条简单的提示词，即可通过单个主机即时访问云端资产清单、配置与安全问题. 通过使用 Wiz MCP，客户能够为安全调查注入精准的业务上下文. 这有助于安全团队根据关联度划分响应优先级，从而大幅提升威胁缓解的准确性与有效性.",
      "The App Optimize (AppOptimize) remote MCP server allows you to create, manage, and analyze cloud cost, usage, and optimization reports for your Google Cloud resources.": "App Optimize (AppOptimize) 远程 MCP 服务器允许您为 Google Cloud 资源创建、管理和分析云成本、使用情况及优化报告.",
      "Google Cloud App Optimize": "Google Cloud 应用优化",
      "Interact with your Neo4j graph database using natural language. This MCP server connects directly to your Neo4j instance to explore your graph schema, run read and write Cypher queries, and inspect nodes, relationships, and paths directly from your AI tools.": "使用自然语言与您的 Neo4j 图数据库进行交互. 此 MCP 服务器直接连接到您的 Neo4j 实例，以便直接从您的 AI 工具中探索图架构模式、运行读写 Cypher 查询，并检查节点、关系与路径.",
      "Author, run, and maintain mabl end-to-end tests from your AI tools. Connect to your mabl workspaces to generate and edit tests, trigger cloud or local runs, diagnose failures with AI analysis, and query results across environments — with every run and its evidence retained in mabl for auditability and compliance.": "直接从您的 AI 工具中编写、运行和维护 mabl 端到端测试. 连接到您的 mabl 工作区以生成和编辑测试、触发云端或本地运行、借助 AI 分析诊断失败原因，并跨环境查询结果 —— 每次运行及其凭据均留存在 mabl 中，以满足可审计性与合规性要求.",
      "Connect your Miro boards to AI assistants. This MCP server allows summarizing and searching boards, creating and updating board items (sticky notes, shapes, frames, connectors), generating Mermaid diagrams, and acting on board comments - all while respecting existing Miro permissions and access controls.": "将您的 Miro 白板连接到 AI 助手. 此 MCP 服务器允许总结和搜索白板、创建和更新白板元素(便签、形状、画框、连接线)、生成 Mermaid 图表以及处理白板评论——同时完全遵循现有的 Miro 权限与访问控制.",
      "Search the live web and extract content from URLs directly in Antigravity. Parallel provides relevant search results and readable page content for your agent. Free to get started, with no API key required.": "直接在 Antigravity 中搜索实时网络并从 URL 提取内容. Parallel 为您的智能体提供相关的搜索结果与可读的页面内容. 免费起步，无需 API 密钥.",
      "The Grafana Cloud MCP server is a remotely hosted Model Context Protocol (MCP) server that lets external AI agents connect directly to your Grafana Cloud data. MCP-compatible clients can query metrics, logs, and other observability data from your Grafana environment without any local installation.": "Grafana Cloud MCP 服务器是一个远程托管的模型上下文协议(MCP)服务器，允许外部 AI 智能体直接连接到您的 Grafana Cloud 数据. 兼容 MCP 的客户端无需任何本地安装即可从您的 Grafana 环境中查询指标、日志和其他可观测性数据.",
      "Give your agent real-time web search and content retrieval. This MCP server connects to Exa's search API so you can run web searches, read full page content as clean markdown, and run multi-step research agents for list-building and enrichment directly from your AI tools.": "为您的智能体提供实时网络搜索和内容检索能力. 此 MCP 服务器连接到 Exa 的搜索 API，以便您可以直接从 AI 工具执行网络搜索、将完整页面内容读取为干净的 Markdown，并运行多步研究智能体以进行列表构建与数据丰富.",
      "Use natural language to find hosts, review detections, search events, and perform other security operations across your Falcon environment. CrowdStrike MCP securely connects AI applications to Falcon platform capabilities through the Model Context Protocol (MCP).": "使用自然语言在整个 Falcon 环境中查找主机、审查检测项、搜索事件并执行其他安全操作. CrowdStrike MCP 通过模型上下文协议(MCP)安全地将 AI 应用程序连接到 Falcon 平台功能.",
      "Bring Endor Labs security into your AI tools. With this MCP server, you can check dependency safety before adding a new package, scan your open source dependencies for vulnerabilities and malware, find leaked secrets accidentally committed in your Git history, run static analysis (SAST) on your code, and perform AI security reviews on your code changes.": "将 Endor Labs 的安全能力引入您的 AI 工具. 借助此 MCP 服务器，您可以在添加新软件包前检查依赖项安全性、扫描开源依赖项中的漏洞与恶意软件、查找意外提交到 Git 历史记录中的泄露密钥、对代码运行静态分析(SAST)，并针对您的代码变更执行 AI 安全审查.",
      "Add MCP": "添加 MCP",
      "Refresh MCP servers": "刷新 MCP 服务",
      "Search MCP servers by name": "按名称搜索 MCP 服务",
      "Open MCP Config": "打开 MCP 配置",
      "View MCP settings": "查看 MCP 设置",
      "Could not read MCP config file": "无法读取 MCP 配置文件",
      "Failed to open MCP config file": "打开 MCP 配置文件失败",
      "Failed to write MCP config:": "写入 MCP 配置失败:",
      "Failed to load MCP servers": "加载 MCP 服务失败",
      "Error deleting MCP server:": "删除 MCP 服务器时出错:",
      "Error fetching MCP prompt": "获取 MCP 提示词出错",
      "Error fetching MCP resources:": "获取 MCP 资源时出错:",
      "Error fetching workflows, skills, and MCP prompts:": "获取工作流、技能和 MCP 提示词时出错:",
      "Error installing MCP server:": "安装 MCP 服务器时出错:",
      "Error toggling MCP server:": "切换 MCP 服务器状态时出错:",
      "Error while running MCP tool": "运行 MCP 工具时出错",
      "MCP error:": "MCP 错误:",
      "MCP Servers Disabled": "MCP 服务已禁用",
      "MCP Tool:": "MCP 工具：",
      "Used MCP tool": "已使用 MCP 工具",
      "Used MCP tool:": "已使用的 MCP 工具:",
      "No installation command found for MCP server \"": "未找到 MCP 服务器的安装命令:\"",
      "No MCP servers found for \"": "未找到适用于以下的 MCP 服务器:\"",
      "MCP server \"": "MCP 服务器 \"",
      "Plugins are packaged collections of skills and MCPs to help the Agent": "插件是技能与 MCP 的打包集合，用于辅助智能体",
      "Enable Antigravity to deploy apps to Google Cloud Run.": "允许 Antigravity 将应用部署到 Google Cloud Run.",
      "Interact with Redis key-value stores": "与 Redis 键值存储进行交互",
      "Airweave lets agents search any app.": "Airweave 允许智能体搜索任何应用.",
      "Search your Google Cloud projects using natural language.": "使用自然语言搜索您的 Google Cloud 项目.",
      "Perform searches on ingested data in Google-owned data stores.": "对 Google 拥有的数据存储中摄取的数据进行搜索.",
      "Access resources in the Cloud Logging platform using natural language.": "使用自然语言访问 Cloud Logging 平台中的资源.",
      "Enable Antigravity to control and inspect a live Chrome browser, with access to the full power of Chrome DevTools for reliable automation, in-depth debugging, and performance analysis.": "允许 Antigravity 控制和检查运行中的 Chrome 浏览器，并能访问 Chrome DevTools 的全部功能，以实现可靠的自动化、深度调试和性能分析.",
      "General": "通用",
      "App version": "应用版本",
      "Advanced": "高级",
      "Model": "模型",
      "Select Model": "选择模型",
      "Token Usage": "Token 用量",
      "Strict Mode": "严格模式",
      "Always Ask": "始终询问",
      "Always Allow": "始终允许",
      "Allow List Terminal Commands": "允许自动执行的终端命令白名单",
      "Deny List Terminal Commands": "终端命令黑名单",
      "Enable Browser Tools": "启用浏览器工具",
      "Enable Terminal Sandbox": "启用终端沙箱",
      "Review Policy": "审查策略",
      "Browser Javascript Execution Policy": "浏览器 JavaScript 执行策略",
      "Always run": "始终运行",
      "Ask first": "先询问",
      "Allow Once": "允许一次",
      "Deny": "拒绝",
      "Actual behavior": "实际表现",
      "Expected behavior": "预期表现",
      "Steps to Reproduce": "重现步骤",
      "Feedback": "用户反馈",
      "Feedback Type": "反馈类型",
      "Security": "安全",
      "Extensions": "扩展插件",
      "Keybindings": "键位绑定",
      "Keyboard Shortcuts": "键盘快捷键设置",
      "Theme": "主题风格",
      "Notification Settings": "通知设置",
      "Enable Notifications": "启用通知",
      "Telemetry": "遥测诊断",
      "Enable Telemetry": "启用遥测诊断",
      "Shell Integration": "Shell 集成",
      "Enable Shell Integration": "启用 Shell 终端集成",
      "Get notified when the agent needs your attention or completes a task.": "当智能体需要您的注意或完成任务时获得通知.",
      "Artifacts are created when the agent performs more complex, longer running tasks while in Planning mode.": "当智能体在规划模式下执行更复杂、耗时较长的任务时，将创建产物文档。",
      "Model Credits": "模型积分",
      "Purchase Credits": "购买积分",
      "Insufficient AI Credits": "AI 积分不足",
      "Model quota reached": "已达到模型配额上限",
      "troubleshooting guide": "故障排查指南",
      "Notifications": "通知",
      "Models": "模型配置",
      "Customizations": "自定义扩展",
      "Marketing Emails": "营销与产品动态邮件",
      "Upgrade": "立即升级",
      "Enable AI Credit Overages": "启用超额 AI 积分计费",
      "hours": "小时",
      "minutes": "分钟",
      "Whether the agent asks you to review its documents.": "智能体在创建产物文档时是否请求您审查。",
      "Always Proceed": "总是直接继续",
      "Request Review": "请求审查",
      "To modify notification settings, open your operating system's system preferences.": "若要修改通知设置，请打开您操作系统的系统设置。",
      "Open System Preferences": "打开系统偏好设置",
      "+ Add": "+ 添加",
      "hour": "小时",
      "minute": "分钟",
      "Tab to Import": "按 Tab 导入",
      "Navigation": "导航",
      "Tab to Jump": "按 Tab 跳转",
      "Agent Non-Workspace File Access": "智能体工作区外文件访问",
      "Auto-Open Edited Files": "自动打开已编辑文件",
      "Terminal Command Auto Execution": "终端命令自动执行",
      "Customize Global Skills": "自定义全局技能",
      "Skill Custom Paths": "技能自定义路径",
      "File Access": "文件访问",
      "Open files in the background if Agent creates or edits them": "当智能体创建或编辑文件时在后台打开",
      "When enabled, Agent is given awareness of lint errors created by its edits and may fix them without explicit user prompting.": "启用后，智能体将感知其编辑产生的 lint 错误，并可在无需用户明确提示的情况下修复它们。",
      "When enabled, the agent will be able to access past conversations to inform its responses.": "启用后，智能体将能够访问过去的会话来辅助其回复。",
      "Explain and Fix in Current Conversation": "在当前会话中解释并修复",
      "Open Agent on Reload": "重载时打开智能体",
      "Open Agent panel on window reload": "窗口重新加载时打开智能体面板",
      "Enable Sounds for Agent": "启用智能体提示音",
      "When enabled, Antigravity will play a sound when Agent finishes generating a response.": "启用后，当智能体完成回复生成时，Antigravity 将播放提示音。",
      "Auto-Expand Changes Overview": "自动展开代码更改概览",
      "When enabled, the Changes Overview toolbar will automatically expand when Agent finishes generating a response.": "启用后，当智能体完成回复生成时，“变更概览”工具栏将自动展开。",
      "[Dev] GCP Project ID": "[开发] GCP 项目 ID",
      "GCP Project ID for enterprise features.": "用于连接 Google Cloud Platform 企业级特性的项目 ID.",
      "Advanced Settings": "高级设置",
      "Permissions": "权限",
      "day": "天",
      "days": "天",
      "Model Quota": "模型配额",
      "AI Credit": "AI 额度",
      "AI Credits": "AI 积分",
      "Marketplace Gallery URL": "插件市场画廊 URL",
      "Show Selection Actions": "显示选中内容操作",
      "Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.": "在编辑器中选中文本时显示“编辑”与“对话”浮动按钮。",
      "Editor Settings": "编辑器设置",
      "By using this app, you agree to its": "使用此应用即表示您同意其",
      "Terms of Service": "服务条款",
      "Give Feedback": "提供反馈",
      "Provide Feedback": "提供反馈",
      "Sign out": "退出登录",
      "Global": "全局",
      "Autocomplete": "Tab 键补全",
      "Auto Execution": "自动执行",
      "Manage": "管理",
      "Start": "启动",
      "On": "开启",
      "Off": "关闭",
      "Security Preset": "安全预设",
      "Controls the actions the agent can take.": "控制智能体可以执行的操作。",
      "Local Permissions": "本地权限",
      "File Access Rules": "文件访问规则",
      "Configure allowed and denied paths for file reads and writes.": "配置文件读写的允许与禁止路径。",
      "Network Access Rules": "网络访问规则",
      "Configure allowed and denied URLs for reading.": "配置网络请求允许与禁止访问的 URL 地址。",
      "Terminal Commands": "终端命令权限",
      "Configure allowed terminal commands.": "配置允许自动执行的终端命令规则。",
      "Commands Outside Sandbox": "沙箱外命令执行",
      "Configure allowed commands outside the sandbox.": "配置沙箱外允许执行的命令。",
      "MCP Tools": "MCP 工具",
      "Configure external tools via Model Context Protocol.": "通过模型上下文协议 (Model Context Protocol) 配置外部工具。",
      "Appearance": "外观",
      "Configure default behaviors, skills, and MCP servers.": "配置默认行为策略、技能库及 MCP 服务。",
      "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "下方的明细展示了来自规则、技能及 MCP 等自定义扩展的 Token 占用情况。如果超出预算，大型规则将自动降级为路径指针，大型自定义扩展将被自动排除。",
      "Other Customizations": "其他自定义扩展",
      "agent settings,": "智能体设置，",
      "and permissions.": "与权限.",
      "Build With Google Plugins": "Build With Google 插件目录",
      "Customize": "自定义",
      "Shortcuts": "快捷键",
      "Not in Project": "未归属项目",
      "Configure the agent's visual theme and display preferences.": "配置智能体的视觉主题与显示偏好。",
      "Chat Settings": "对话设置",
      "Verbose Agent Chat": "详细智能体对话输出",
      "Display and preserve intermediate thinking steps.": "显示并保留中间思考过程步骤。",
      "Light": "浅色",
      "Dark": "深色",
      "Light Theme": "浅色主题",
      "Dark Theme": "深色主题",
      "Preset": "预设",
      "Background": "背景色",
      "Foreground": "前景色",
      "Accent": "强调色",
      "Default Light": "默认浅色",
      "Default Dark": "默认深色",
      "Manage your plan, credentials, and general preferences.": "管理您的套餐方案、凭据及通用偏好。",
      "Email": "电子邮箱",
      "global settings": "全局设置",
      "Open": "打开",
      "Agent Behavior": "智能体行为",
      "Configure global allowed and denied resource permissions.": "配置全局的允许和禁止资源权限。",
      "File Permissions": "文件权限",
      "Network Permissions": "网络权限",
      "Tool Permissions": "工具权限",
      "Permission Details": "权限详情",
      "Terminal & Tooling Permissions": "终端与工具权限",
      "Modify permissions for file, terminal, and MCP tools.": "修改文件、终端及 MCP 工具的访问权限。",
      "Modify permissions for file and terminal tools.": "修改文件和终端工具的权限。",
      "Prevent Sleep": "阻止系统休眠",
      "Prevent the computer from sleeping while the app is running.": "在应用运行期间阻止计算机进入休眠状态。",
      "Keep In Menu Bar": "保持在菜单栏/托盘",
      "Browser Subagent": "浏览器子智能体",
      "Built-in Browser": "内置浏览器",
      "Configure link opening and built-in browser preferences.": "配置链接打开方式与内置浏览器偏好设置。",
      "Configure built-in browser, link opening, and browser subagent preferences.": "配置内置浏览器、链接打开方式和浏览器子智能体的偏好设置。",
      "Open Links In": "链接打开方式",
      "Choose where links open by default when clicked.": "选择点击链接时的默认打开方式。",
      "External Browser": "外部浏览器",
      "Browser Actuation Rules": "浏览器操作执行规则",
      "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.": "配置浏览器子智能体允许和禁止访问的 URL。它在内置浏览器中运行，无需单独安装浏览器。",
      "File Reads": "文件读取",
      "File Writes": "文件写入",
      "Allow/deny agent read access to specific files or directories.": "允许/禁止智能体对特定文件或目录的读取权限。",
      "Allow/deny agent write access to specific files or directories.": "允许/禁止智能体对特定文件或目录的写入权限。",
      "Read URLs": "读取 URL 列表",
      "Allow/deny agent read access to specific URLs or domains.": "允许/禁止智能体对特定 URL 或域名的读取访问。",
      "Allow/deny specific terminal commands.": "允许/禁止特定的终端命令执行。",
      "Allow/deny agent command execution outside the sandbox.": "允许/禁止智能体在沙箱外执行命令。",
      "External tools the agent can call via Model Context Protocol.": "智能体可通过模型上下文协议 (Model Context Protocol) 调用的外部工具。",
      "Allow": "允许",
      "Ask": "询问",
      "Add": "添加",
      "e.g., https://example.com": "例如:https://example.com",
      "e.g., npm test": "例如:npm test",
      "Enter tool name or server...": "输入工具名称或服务...",
      "Default": "默认",
      "Full machine": "完整机器权限",
      "Turbo": "极速",
      "Turbo mode": "极速模式",
      "Requires manual review for all terminal commands and file accesses outside of the working folders.": "对所有终端命令和工作目录之外的文件访问均需手动审查。",
      "All terminal commands require review. The agent can read or write to any file in the machine.": "所有终端命令均需审查。智能体可读写本机上的任意文件。",
      "Disables all safety barriers for maximal iteration velocity.": "禁用所有安全屏障，最大化迭代速度。",
      "Custom": "自定义",
      "Manually customize individual settings.": "手动自定义各项设置。",
      "Group By": "分组依据",
      "Project": "项目",
      "Status": "状态",
      "None": "无",
      "Sort By": "排序方式",
      "Custom Order": "自定义顺序",
      "Last Updated": "最近更新",
      "Subtitles": "副标题",
      "Worktree": "工作树",
      "Danger Zone": "危险区域",
      "Outside of folders file access policy": "工作目录外文件访问策略",
      "Configures how the agent tries to access files outside of its working folders.": "配置智能体如何尝试访问其工作目录之外的文件。",
      "Require Review": "需要复核",
      "Enable Sandbox Mode (Preview)": "启用沙箱模式（预览）",
      "Restricts agent tools to a secure, isolated local sandbox.": "将智能体工具限制在安全隔离的本地沙箱中。",
      "Block all browser JavaScript execution.": "禁止执行所有浏览器 JavaScript 脚本。",
      "Prompt for approval before running browser scripts.": "在运行浏览器脚本前提示以征得批准。",
      "Allow full browser script execution without prompting.": "允许执行完整的浏览器脚本而无需弹窗提示。",
      "Browser Actuation Permissions": "浏览器交互控制权限",
      "Execute URLs": "执行 URL",
      "Allow/deny agent browser actuation access to specific URLs.": "允许/禁止智能体对特定 URL 进行浏览器操作交互。",
      "Download files": "下载文件",
      "Allow/deny agent browser file downloads from specific sites.": "允许或禁止智能体浏览器从特定网站下载文件。",
      "Keyboard shortcuts for quick navigation and control.": "用于快速导航与控制的键盘快捷键。",
      "RECOMMENDED": "推荐",
      "Open Conversation Picker": "打开会话选择器",
      "Open File Search": "打开文件搜索",
      "Focus Input": "聚焦输入框",
      "Go Forward": "前进",
      "File Picker": "文件选择器",
      "Select Previous Conversation": "选择上一会话",
      "Select Next Conversation": "选择下一会话",
      "Toggle Model Selector": "切换模型选择器",
      "Start Voice Recording": "开始语音录制",
      "Stop Voice Recording": "停止语音录制",
      "Toggle Voice Recording": "切换语音录音",
      "Find in Pane": "在面板中查找",
      "Layout Controls": "布局控制",
      "Toggle Auxiliary Pane": "切换辅助面板",
      "Submit Prompt (Alternate to Enter)": "提交提示词（替代 Enter）",
      "Enter always submits. This adds a second shortcut.": "Enter 始终用于提交。此处可添加第二个提交快捷键。",
      "Jump to Previous Prompt": "跳转到上一条提示词",
      "Jump to Next Prompt": "跳转到下一条提示词",
      "Pin / Unpin Conversation": "置顶 / 取消置顶会话",
      "Environment Setup Script": "环境设置脚本",
      "A bash script run in your cloud environment after cloning repositories (or configure interactively in chat with /env-setup).": "在克隆仓库后于您的云端环境中运行的 Bash 脚本 (或在聊天中使用 /env-setup 进行交互式配置).",
      "Catppuccin": "Catppuccin (猫布奇诺)",
      "One Light": "One Light 浅色",
      "Solarized Light": "Solarized Light 浅色",
      "Dracula": "Dracula (德古拉)",
      "Monokai": "Monokai (莫诺凯)",
      "One Dark Pro": "One Dark Pro (深色)",
      "Tokyo Night": "Tokyo Night (东京之夜)",
      "Solarized Dark": "Solarized Dark (深色)",
      "Vesper": "Vesper (暮色)",
      "Everforest": "Everforest (常青林)",
      "Gruvbox Material": "Gruvbox Material (复古质感)",
      "Useful for typical development with an emphasis on security. It prioritizes safety over speed by requiring manual approval for all terminal commands and files outside the project directory.": "适用于注重安全性的常规开发场景。优先保障安全，所有终端命令以及项目目录外的文件访问均需手动审批。",
      "Useful for tasks that require file access across your full machine. The agent has full read and write access to all local files, but all proposed terminal commands require manual review and approval before running.": "适用于需要跨整机访问文件的任务。智能体拥有所有本地文件的完整读写权限，但所有终端命令在运行前仍需手动审查与批准。",
      "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.": "一种禁用所有安全屏障的高风险模式。智能体将以完全系统权限运行，自动执行所有终端命令，读写所有本地文件且不弹出审查提示。",
      "Artifact Review Policy": "产物审查策略",
      "Plan Review Policy": "计划审查策略",
      "Controls whether terminal commands require your approval before running.": "控制终端命令在执行前是否需要您的批准。",
      "Configure agent execution, queued message delivery, and permissions.": "配置智能体执行策略、排队消息发送规则及权限。",
      "Execution": "执行策略",
      "Queued Messages": "排队消息",
      "Configure when follow-up messages are sent.": "配置后续追问消息的发送时机。",
      "Send Immediately": "立即发送",
      "See our": "请参阅我们的",
      "for more help.": "以获取更多帮助。",
      "Context usage": "上下文占用",
      "Modified in": "修改于",
      "Untitled project": "未命名项目",
      "Outside of Project": "项目外",
      "Global Permissions": "全局权限",
      "Permission Settings": "权限设置",
      "Permission Preset": "权限预设",
      "Inherit Global": "继承全局设置",
      "Use Global Settings": "使用全局设置",
      "Inherits your Global Permissions when working in this project.": "在此项目中工作时，继承您的全局权限。",
      "Inherits your Global Permissions when working in these conversations.": "在此类会话中工作时，继承您的全局权限。",
      "Every command requires approval.": "每条命令均需审批。",
      "Ask before sensitive operations.": "在执行敏感操作前询问。",
      "Run all commands without restrictions.": "无限制运行所有命令。",
      "Vetted (Preview)": "已审查 (预览)",
      "Auto (Preview)": "自动 (预览版)",
      "Automatically decide if commands run.": "自动决定是否运行命令。",
      "Review permissions": "审查权限",
      "Windows Subsystem for Linux": "Windows 的 Linux 子系统 (WSL)",
      "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.": "在 Linux 环境中运行此应用。连接后将把应用重新启动到所选的 WSL 发行版中。",
      "Local Windows environment": "本地 Windows 环境",
      "The app is currently connected to a WSL distro. Reopening locally relaunches it directly on Windows.": "此应用当前已连接到 WSL 发行版。在本地重新打开将直接在 Windows 上重新启动该应用。",
      "Reopen Locally": "在本地重新打开",
      "Project Settings": "项目配置",
      "Open Settings": "打开设置",
      "Manage Antigravity app settings.": "管理 Antigravity 应用设置。",
      "Agent Settings": "智能体设置",
      "Agent Security Settings": "智能体安全设置",
      "Use theme to be imported with settings": "使用随设置导入的主题",
      "Open project settings": "打开项目设置",
      "Skills & Rules": "技能与规则",
      "Built In": "内置",
      "Settings for conversations outside of projects.": "项目外会话的设置。",
      "Chat": "对话",
      "Conversation Steps": "对话步骤",
      "Choose how much detail is shown during a conversation.": "选择对话过程中显示的详细程度。",
      "Verbose": "详细",
      "Chat Width": "聊天宽度",
      "Chat Layout": "对话布局",
      "Interface Layout": "界面布局",
      "Knowledge Work": "知识工作",
      "Simplified interface for research, writing, and everyday tasks.": "适用于研究、写作和日常任务的简洁界面。",
      "Software Engineering": "软件工程",
      "Full interface for coding, developer tools, and managing agents.": "提供编程、开发工具和智能体管理的完整界面。",
      "Fill": "铺满",
      "System UI": "系统界面字体",
      "Font": "字体",
      "Font Size": "字体大小",
      "Legacy Light": "经典浅色",
      "Legacy Dark": "经典深色",
      "Accessibility": "无障碍",
      "Screen Reader Mode": "屏幕阅读器模式",
      "Optimize the interface and terminal output for screen readers.": "为屏幕阅读器优化界面和终端输出。",
      "Voice mode": "语音模式",
      "Microphone": "麦克风",
      "Input device for voice mode and dictation.": "语音模式和听写使用的输入设备。",
      "System default": "系统默认",
      "Voice": "语音",
      "The voice used in Voice mode. Powered by Gemini Live.": "语音模式使用的声音，由 Gemini Live 提供支持。",
      "How loud Antigravity's voice is.": "Antigravity 的语音音量。",
      "Choose Antigravity's Voice": "选择 Antigravity 的声音",
      "Clear and friendly": "清晰友好",
      "Confident and clear": "自信清晰",
      "Warm and engaging": "温暖生动",
      "Warm and approachable": "亲切温和",
      "Deep and velvety": "深沉醇厚",
      "Light and precise": "轻快精准",
      "Powered by Gemini Live · You can change this in Settings later.": "由 Gemini Live 提供支持 · 稍后可在设置中进行更改.",
      "Controls permissions for remote conversations.": "管理远程会话的权限。",
      "Configure what the agent can do in local and remote conversations.": "配置智能体在本地和远程会话中可以执行的操作。",
      "Remote Agents Data": "远程智能体数据",
      "Delete All Remote Agents Data": "删除所有远程智能体数据",
      "Permanently delete your remote conversations, projects, scheduled tasks, connected plugins and settings. Data in the desktop app and your Google account are not affected.": "永久删除您的远程会话、项目、定时任务、已连接插件和设置. 桌面应用和您的 Google 账号中的数据不受影响.",
      "This permanently deletes all of your Remote Agents conversations, projects, scheduled tasks, connected plugins and settings, and stops any running remote agents. It can't be undone. Data in the desktop app and your Google account are not affected, and you can keep using Remote Agents afterwards.": "这会永久删除您的所有远程智能体会话、项目、定时任务、已连接插件和设置，并停止正在运行的远程智能体。此操作无法撤销。桌面应用和 Google 账号中的数据不受影响，之后仍可继续使用远程智能体。",
      "Delete All Data": "删除所有数据",
      "Couldn't delete your data. Try again.": "无法删除您的数据，请重试。",
      "Download Location": "下载位置",
      "Folder where files downloaded in the built-in browser are saved.": "内置浏览器下载文件的保存文件夹。",
      "Change...": "更改...",
      "Browsing History": "浏览历史",
      "Clear visited URLs and autocomplete suggestions from the built-in browser.": "清除内置浏览器的访问记录和自动补全建议。",
      "Clear cookies and site data": "清除 Cookie 和网站数据",
      "Change…": "更改...",
      "Press keys...": "请按下快捷键...",
      "Press keys…": "按下按键...",
      "Stop Editing": "结束编辑",
      "Manage project folders and settings.": "管理项目文件夹和设置。",
      "Manage project resources and settings.": "管理项目资源和设置.",
      "Reset to Default": "恢复默认设置",
      "Reset to Defaults": "重置为默认值",
      "Reset All to Defaults": "全部恢复默认设置",
      "Reset All to Default": "全部重置为默认值",
      "Failed to load conversation": "加载会话失败",
      "Failed to delete conversation": "删除会话失败",
      "Conversation History": "历史会话",
      "Conversation unavailable": "会话不可用",
      "The conversation could not be loaded because its data was not found.": "找不到该会话的数据，因此无法加载.",
      "New Worktree": "新建工作树",
      "Worktrees are available for Git repositories": "Git 仓库支持使用工作树 (Worktrees)",
      "Previous Worktrees": "历史工作树 (Worktrees)",
      "Select branch": "选择分支",
      "Local Checkout": "本地检出",
      "Work in a New Worktree": "在新工作树中工作",
      "Keeps your checkout untouched": "保持当前检出的工作区不变",
      "Search Projects": "搜索项目",
      "Search Projects…": "搜索项目...",
      "A project with this name already exists.": "已存在同名项目。",
      "(Press 'Enter' to confirm or 'Escape' to cancel)": "(按 'Enter' 确认或按 'Escape' 取消)",
      "(tell the agent what to do instead)": "(告知智能体应当改做什么)",
      "5h limit": "5 小时限额",
      "A task with ID": "任务 ID 为",
      "AI Credits Used to Generate Response": "生成回复所消耗的 AI 积分",
      "AI Credits to send messages. To continue using": "发送消息所需的 AI 额度. 如需继续使用",
      "API key": "API 密钥",
      "Abort": "中止",
      "Accept Step": "接受此步骤",
      "Accepted": "已接受",
      "Access": "访问",
      "Accounts": "账号",
      "Actionable": "可操作",
      "Activate this skill when the user asks questions about how to use, configure, or customize Antigravity, AGY, the agy CLI, the Antigravity IDE, or Antigravity 2.0.": "当用户询问如何使用、配置或自定义 Antigravity、AGY、agy CLI、Antigravity IDE 或 Antigravity 2.0 时，请启用此技能.",
      "Add Automation": "添加自动化",
      "Add Comment": "添加评论",
      "Add MCP Server": "添加 MCP 服务",
      "Add Terminal": "添加终端",
      "Add Workspace": "添加工作区",
      "Add account": "添加账号",
      "Add files": "添加文件",
      "Add inline comment": "添加内联批注",
      "Add label": "添加标签",
      "Add screenshot to conversation": "将屏幕截图添加到会话",
      "Add to Chat": "添加到对话",
      "Add to Chat/Quote": "添加到对话 / 引用",
      "Add to Chat/Quote Ctrl L": "添加到聊天/引用 Ctrl L",
      "Add to Chat/Quote Ctrl+L": "添加到聊天/引用 Ctrl+L",
      "Added": "已添加",
      "Added to allowlist": "已添加到白名单",
      "Again": "再次",
      "Agent Script": "智能体脚本",
      "Agent Script Command Configuration": "智能体脚本命令配置",
      "Agent Stopped": "智能体已停止",
      "Agent Team": "智能体团队",
      "Agent can retrieve console logs from the browser and return it for further processing.": "智能体可获取浏览器控制台日志并返回以作进一步处理。",
      "Agent execution terminated due to error.": "智能体的执行过程因发生错误而终止.",
      "Agent is analyzing videos": "智能体正在分析视频",
      "Agent needs permission to act on": "智能体需要操作的权限",
      "Agent security mode": "智能体安全模式",
      "Agent terminated due to error": "智能体因错误而终止",
      "Agent will always ask to review in strict mode.": "在严格模式下，智能体将始终请求审查确认。",
      "Agents created by this automation run in a dedicated project with its own permissions. You can change the permissions in the project settings page.": "由此自动化创建的智能体会在具有独立权限的专用项目中运行. 您可以在项目设置页面中更改这些权限.",
      "Agents have full access to your machine and external resources.": "智能体拥有对您机器和外部资源的完全访问权限。",
      "All Files": "所有文件",
      "All automations run as Flash.": "所有自动化任务均以 Flash 模型运行。",
      "All conversations": "全部会话",
      "All of your conversations are grouped under a single": "您的所有会话都归组在单个",
      "All scheduled tasks run as Flash.": "所有定时任务均以 Flash 模型运行。",
      "Allow in Conversation": "在当前会话中允许",
      "Allow options": "允许选项",
      "Allow reading this URL?": "是否允许读取此 URL?",
      "Already exists": "已经存在",
      "Alt+Enter On empty prompt, sends next in queue": "Alt+Enter 在输入框为空时发送队列中的下一条消息",
      "Alt+Enter Queues after the turn": "Alt+Enter 轮次结束后进入排队",
      "Always": "始终",
      "Amend": "修补提交 (Amend)",
      "Amend succeeded": "修改提交成功",
      "An error ID that helps the team investigate the error.": "可帮助团队调查此错误的错误 ID.",
      "An error occurred while submitting your feedback. Please try again.": "提交反馈时发生错误，请重试。",
      "Analyzed Task Log": "已分析任务日志",
      "Analyzing Task Log": "正在分析任务日志",
      "Animation": "动画",
      "Annotation": "批注",
      "Antigravity Starter Quota": "Antigravity 入门配额",
      "Any error messages seen when trying to log in": "登录时看到的任何错误信息",
      "Application": "应用设置",
      "Approved": "已批准",
      "Archive Project": "归档项目",
      "Archive this conversation": "归档此会话",
      "Are you sure you want to delete this side question? This action cannot be undone.": "确定要删除此旁路提问吗？此操作无法撤销。",
      "Arguments": "参数",
      "Artifact Comments": "产物评论",
      "Artifact Viewer": "产物查看器",
      "Artifact image": "交付件图片",
      "Artifacts like Google Docs, PDFs, Office documents (Word, Excel, PowerPoint), etc. Everything else the agent creates is under Artifacts.": "诸如 Google Docs、PDF、Office 文档(Word、Excel、PowerPoint)等交付件. 智能体创建的所有其他内容均位于交付件下.",
      "Ask Agent for Help": "向智能体寻求帮助",
      "Ask a quick question without interrupting the main conversation.": "在不打断主会话的情况下快速提问。",
      "Assertion Failed": "断言失败",
      "At Mention Code Block": "在对话中引用代码块",
      "Attach the trajectory ID to the feedback form": "将轨迹 ID 附加到反馈表单",
      "Attaching logs requires an email address": "附加日志需要提供电子邮箱地址",
      "Attachment error:": "附件错误:",
      "Authenticate": "验证身份",
      "Authenticating": "正在进行身份验证",
      "Authentication failed": "身份验证失败",
      "Authorization Required": "需要授权",
      "Auto-proceeded with": "已自动继续处理",
      "Automatic Check for Updates": "自动检查更新",
      "Automatically create a new": "自动创建一个新的",
      "Automatically migrate legacy workflows to modern skills across global and workspace configurations.": "自动跨全局和工作区配置将旧版工作流迁移至现代技能.",
      "Automatically migrate legacy workflows to modern skills across global and workspace configurations. Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.": "在全局和工作区配置中自动将旧版工作流 (Workflows) 迁移为现代技能 (Skills)。自动扫描现有工作流、创建目标 SKILL.md 文件并安全归档旧工作流文件。",
      "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.": "当有新版本可用时，自动提示您重启应用程序完成更新。禁用后，您仍可随时从应用菜单手动检查更新。",
      "Automation saved": "自动化已保存",
      "Automations": "自动化",
      "Auxiliary Pane": "辅助面板",
      "Back to Automations": "返回自动化列表",
      "Backoff": "退避等待",
      "Backslash": "反斜杠",
      "Backspace": "退格键",
      "Bar": "栏",
      "Baseline model quota reached": "已达到基础模型配额上限",
      "Basic auth": "基本身份验证",
      "Battle start failed": "多方案对比启动失败",
      "Best of N Models": "Best-of-N 多模型优选",
      "Binary file": "二进制文件",
      "Blocked": "已受阻",
      "Bold": "粗体",
      "Bot Name": "机器人名称",
      "Branch": "分支",
      "Branch Changes": "分支更改",
      "Browse and enable plugins from the Build With Google catalog.": "浏览并启用 Build With Google 目录中的插件。",
      "Browser Automation Agent": "浏览器自动化智能体",
      "Browser Subagent Viewer": "浏览器子智能体查看器",
      "Browser task": "浏览器任务",
      "Browser task: \"": "浏览器任务:\"",
      "Cancel All Tasks": "取消所有任务",
      "Cancel questionnaire and stop the agent": "取消问卷并停止智能体",
      "Collapse Questionnaire": "折叠问卷",
      "Cancel recording": "取消录音",
      "Cancel step": "取消步骤",
      "Cancel task": "取消任务",
      "Canceled": "已取消",
      "Canceled creation of": "已取消创建",
      "Canceled deletion of": "已取消删除",
      "Canceled edit to": "已取消编辑",
      "Cancelled": "已取消",
      "Cannot dispose a disposable on itself!": "无法在自身上销毁可销毁对象!",
      "Cannot enable accessibility before Terminal.open": "在 Terminal.open 之前无法启用辅助功能",
      "Cannot promote a subagent's side question": "无法将子智能体的侧边提问转为正式会话",
      "Cannot promote during Battle Mode — end the battle first": "主会话正在进行多方案对比，暂无法转为正式会话 — 请先结束对比",
      "Cannot promote while side question is running": "侧边提问运行中，无法转为正式会话",
      "Cannot register a disposable on itself!": "无法在自身上注册可销毁对象!",
      "Cannot revert messages before or at the point where Best of N mode was triggered": "无法撤回触发多候选对决模式 (Best-of-N) 之前或当时的消息",
      "Cannot revert messages with artifact comments": "无法撤回包含产物评论的消息",
      "Cannot revert messages with file comments": "无法撤销包含文件批注的消息",
      "Cannot revert messages with file diff comments": "无法撤回包含文件差异评论的消息",
      "Cannot revert this message": "无法撤回此消息",
      "Cannot revert to a message that was cleared to save space": "无法还原到为节省空间已清除的消息",
      "Cannot send, passive connection": "无法发送，被动连接",
      "Cannot start best of N mode while the agent is running": "智能体运行时无法启动多方案对比模式",
      "Cannot start best-of-N mode: some subagents are still running.": "无法启动多方案对比模式:部分子智能体仍在运行.",
      "Cannot stop child actor": "无法停止子 Actor",
      "Cannot use method in read-only mode.": "在只读模式下无法使用该方法.",
      "Changes": "更改",
      "Changes Overview (": "更改概览 (",
      "Check again": "再次检查",
      "Checking agent Google Drive access...": "正在检查智能体的 Google Drive 访问权限...",
      "Choose whether to be notified when the agent needs your attention or completes a task.": "选择是否在智能体需要您关注或完成任务时接收通知。",
      "Chrome DevTools for agents": "面向智能体的 Chrome DevTools",
      "Chunk": "分块",
      "Claude and GPT models": "Claude 与 GPT 模型",
      "Clear Search": "清除搜索",
      "Clear filter": "清除筛选",
      "Click on \"Send feedback\"": "点击\"发送反馈\"",
      "Click the dropdown in the input selector and select from the list.": "点击输入选择器中的下拉菜单并从列表中选择.",
      "Click to Open Docs": "点击打开文档",
      "Click to learn more about sources": "点击了解更多关于来源的信息",
      "Close (Esc)": "关闭 (Esc)",
      "Close (Escape)": "关闭 (Escape)",
      "Close Folder": "关闭文件夹",
      "Close skills panel": "关闭技能面板",
      "Cloud CLI Execution": "Cloud CLI 命令执行",
      "Collapse All": "全部折叠",
      "Collapse All Folders": "全部折叠文件夹",
      "Collapse Diff": "折叠代码差异",
      "Collapse Diffs": "折叠代码差异",
      "Combining Projects": "正在合并项目",
      "Command Center loaded": "控制中心已加载",
      "Command execution": "命令执行",
      "Command picker": "命令选择器",
      "Commands the agent can run outside the sandbox.": "智能体可在沙箱外运行的命令。",
      "Comment": "评论",
      "Comment (C)": "评论 (C)",
      "Commented on:": "评论于：",
      "Comments unavailable at this screen size": "当前屏幕尺寸下评论不可用",
      "Commit": "提交",
      "Commit staged changes": "提交暂存的更改",
      "Commit succeeded": "提交成功",
      "Communication": "沟通表达",
      "Compact the conversation now (summarize history to free up the context window).": "立即压缩会话(总结历史记录以释放上下文窗口).",
      "Complete Setup": "完成设置",
      "Complete verification": "完成验证",
      "Completed": "已完成",
      "Comprehensive guide and reference for the Antigravity Customization System.": "Antigravity 个性化定制系统的综合指南与参考资料.",
      "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "Antigravity 自定义扩展系统的全面指南与参考手册。用于解释自定义扩展的工作原理、加载优先级与发现机制，并指导创建技能 (Skills)、规则 (Rules)、插件 (Plugins)、钩子 (Hooks) 与 MCP 服务。",
      "Configuration saved successfully!": "配置已保存成功!",
      "Configure agent hooks": "配置智能体钩子",
      "Configure editor-specific behaviors and shortcuts.": "配置编辑器专属行为与快捷键。",
      "Configure the maximum width of the conversation panel.": "配置对话面板的最大显示宽度。",
      "Confirm Browser Interaction": "确认浏览器交互",
      "Confirm Undo": "确认撤销",
      "Confirm the command is safe to run outside of the sandbox with full network and disk access.": "确认该命令可以安全地在沙箱外以完整网络和磁盘权限运行。",
      "Confirmation required to execute this step": "执行此步骤需要您的确认",
      "Confirming this undo action will make the following changes:": "确认此撤销操作将进行以下更改:",
      "Console logs": "控制台日志",
      "Continue": "继续",
      "Continue (Enter)": "继续(Enter)",
      "Continue with Google Cloud": "通过 Google Cloud 继续",
      "Continue your work from another device with Remote Control. Scan the QR code or open the link below.": "通过远程控制从其他设备继续您的工作。请扫描二维码或打开下方链接。",
      "Contrast": "对比度",
      "Control": "控制",
      "Conversation Width": "对话面板宽度",
      "Conversation copied as Markdown to clipboard": "会话已作为 Markdown 复制到剪贴板",
      "Conversation picker": "会话选择器",
      "Conversations (Archived)": "会话(已归档)",
      "Convert": "转换",
      "Copy Command": "复制命令",
      "Copy Config File Path": "复制配置文件路径",
      "Copy Conversation ID": "复制会话 ID",
      "Copy Conversation Name": "复制会话名称",
      "Copy File Name": "复制文件名",
      "Copy File Path": "复制文件路径",
      "Copy Image": "复制图片",
      "Copy Project Name": "复制项目名称",
      "Copy code": "复制代码",
      "Copy debug info": "复制调试信息",
      "Copy Link": "复制链接",
      "Copy project": "复制项目",
      "Copy prompt": "复制提示词",
      "Copy trajectory ID": "复制轨迹 ID",
      "Copy Video": "复制视频",
      "Correct code": "代码准确无误",
      "Correctness": "准确性",
      "Could not start conversation.": "无法开始会话.",
      "Create Documents": "创建文档",
      "Create Extension": "创建扩展",
      "Create a Plugin with the Agent": "与智能体一起创建插件",
      "Create a Project": "创建项目",
      "Create project from scratch": "从头创建项目",
      "Create with Prompt": "使用提示词创建",
      "Created At": "创建时间",
      "Created a new branch on GitHub.": "已在 GitHub 上创建新分支。",
      "Created outline": "已创建大纲",
      "Creating Sidecar": "正在创建 Sidecar",
      "Creating a Project": "创建项目",
      "Creating environment...": "正在创建环境...",
      "Creating projects for your conversations": "正在为您的会话创建项目",
      "Current": "当前",
      "Current Page": "当前页面",
      "Custom View": "自定义视图",
      "Cut": "剪切",
      "Cycle detected": "检测到循环",
      "Data loss": "数据丢失",
      "Date": "日期",
      "Deadline exceeded": "截止时间已超出",
      "Debug Mode": "调试模式",
      "Debug Sidebar": "调试侧边栏",
      "Decline": "拒绝",
      "Decorations": "装饰标识",
      "Default Branch": "默认分支",
      "Default Customizations": "默认自定义扩展",
      "Delete Group": "删除分组",
      "Delete Side Question": "删除旁路提问",
      "Delete Task": "删除任务",
      "Delete Terminal": "删除终端",
      "Delete comment": "删除批注",
      "Delete plugin": "删除插件",
      "Delete server": "删除服务",
      "Deleted": "已删除",
      "Deleted \"": "已删除 \"",
      "Denied Sites": "已拒绝的站点",
      "Describe the feature you would like to see...": "描述您希望看到的功能...",
      "Describe your Remote Control issue...": "请描述您遇到的远程控制问题...",
      "Describe your auth or billing issue...": "描述您的身份验证或账单问题...",
      "Describe your changes, or leave empty to auto-generate": "描述您的更改，或留空以自动生成",
      "Details": "详情",
      "Device Name": "设备名称",
      "Dialog": "对话框",
      "Did restarting the desktop app help?": "重启桌面应用是否有帮助？",
      "Diff contents are no longer available.": "差异内容已不可用。",
      "Digit": "数字",
      "Directories": "目录",
      "Directory": "目录",
      "Directory Viewer": "目录查看器",
      "Disable": "禁用",
      "Disable Task": "禁用任务",
      "Disable Text Selection": "禁用文本选择",
      "Discard unstaged changes": "放弃未暂存的更改",
      "Dismiss error": "关闭错误",
      "Display": "显示方式",
      "Documents": "文档",
      "Domains:": "域名：",
      "Done": "完成",
      "Down": "向下",
      "Download Diagnostics": "下载诊断日志",
      "Download PDF": "下载 PDF",
      "Download feature is not available.": "下载功能不可用.",
      "Downloading Update": "正在下载更新",
      "Drag to select a region to comment": "拖拽选择区域以添加评论",
      "Drive settings are also managed": "云端硬盘设置也由其管理",
      "Edge": "边缘",
      "Edit Conversation Title": "编辑会话标题",
      "Edit Extension": "编辑扩展",
      "Edit Model": "编辑模型",
      "Edit automation title": "编辑自动化标题",
      "Edit comment": "编辑评论",
      "Edit config": "编辑配置",
      "Edit permission target": "编辑权限目标",
      "Edit project name": "编辑项目名称",
      "Edit task title": "编辑任务标题",
      "Edition": "版本",
      "Eject": "弹出",
      "Elegant code": "代码优雅整洁",
      "Empty directory": "空目录",
      "Enable": "启用",
      "Enable Antigravity to interact with Google Kubernetes Engine (GKE).": "允许 Antigravity 与 Google Kubernetes Engine (GKE) 进行交互.",
      "Enable Chat": "启用对话",
      "Enable Notifications for Agent": "启用智能体系统通知",
      "Enable Overages": "启用超额使用",
      "Enable Remote Control": "启用远程控制",
      "Enable Sandbox Mode": "启用沙箱模式",
      "Enable Task": "启用任务",
      "Enable Text Selection": "启用文本选择",
      "Enabled": "已启用",
      "Encountered an error while sending a message.": "发送消息时遇到错误.",
      "Encountered and error while running the sidecar.": "运行 sidecar 时遇到错误.",
      "Encountered errors while disposing of store": "销毁存储时遇到错误",
      "End": "结束",
      "Enter Sends immediately": "Enter 立即发送",
      "Enter a prompt for the agent to run...": "输入供智能体执行的提示词...",
      "Enter automation name...": "输入自动化名称...",
      "Enter device name...": "输入设备名称...",
      "Enter project name...": "输入项目名称...",
      "Enter scheduled task name...": "输入定时任务名称...",
      "Enter Time Zone...": "输入时区...",
      "Enter your feedback here...": "在此处输入您的反馈...",
      "Environment": "环境",
      "Environment Selection": "环境选择",
      "Error Details:": "错误详情：",
      "Error checking step visibility:": "检查步骤可见性时出错:",
      "Error during tool execution": "工具执行期间出错",
      "Error editing file": "编辑文件出错",
      "Error editing notebook": "编辑笔记本出错",
      "Error fetching system slash commands:": "获取系统斜杠命令时出错:",
      "Error loading Browser recording": "加载浏览器录屏出错",
      "Error occurred during import.": "导入过程中出错.",
      "Error reading notebook": "读取笔记本出错",
      "Error refreshing user status:": "刷新用户状态时出错:",
      "Error rendering playback": "渲染回放出错",
      "Error toggling tool:": "切换工具状态时出错:",
      "Error viewing file": "查看文件出错",
      "Error while analyzing directory": "分析目录时出错",
      "Error while editing": "编辑时出错",
      "Error while editing notebook": "编辑笔记本时出错",
      "Error while reading notebook": "读取笔记本时出错",
      "Error while running command": "运行命令时出错",
      "Error while running:": "运行时出错:",
      "Error while searching": "搜索时出错",
      "Error while searching filesystem": "搜索文件系统时出错",
      "Error while searching the web": "网页搜索时出错",
      "Error while semantic searching": "语义搜索时出错",
      "Error while sending a message:": "发送消息时出错:",
      "Error while viewing": "查看时出错",
      "Errored": "出错",
      "Errors": "错误",
      "Escape": "Esc 键",
      "Events": "事件",
      "Executing task:": "正在执行任务:",
      "Execution Command": "执行命令",
      "Exit code": "退出代码",
      "Expand": "展开",
      "Expand All": "全部展开",
      "Expand All Folders": "全部展开文件夹",
      "Expand Diff": "展开代码差异",
      "Expand Diffs": "展开代码差异",
      "Expected": "期望的",
      "Expected a redirect error": "预期重定向错误",
      "Expected event": "期望的事件",
      "Expired": "已过期",
      "Explore other marketplace customizations": "探索市场中的其他自定义扩展。",
      "Export": "导出",
      "Export artifact": "导出产物",
      "Export as PDF": "导出为 PDF",
      "Extension is loading": "扩展正在加载",
      "Extension view is not available": "扩展视图不可用",
      "Failed": "失败",
      "Failed precondition": "前置条件失败",
      "Failed target:": "失败的目标:",
      "Failed to": "失败",
      "Failed to Commit": "提交失败",
      "Failed to approve browser interaction": "批准浏览器交互失败",
      "Failed to approve execution": "批准执行失败",
      "Failed to approve file access": "批准文件访问失败",
      "Failed to archive project": "归档项目失败",
      "Failed to build": "构建失败",
      "Failed to cancel side question:": "取消侧边提问失败:",
      "Failed to check auth status": "检查认证状态失败",
      "Failed to compress image to fit within": "压缩图片失败，图片需限制在",
      "Failed to connect to": "连接失败",
      "Failed to create automation.": "创建自动化失败.",
      "Failed to create environment": "创建环境失败",
      "Failed to create extension client:": "创建扩展客户端失败:",
      "Failed to create extension:": "创建扩展失败:",
      "Failed to create project from scratch:": "从头创建项目失败:",
      "Failed to create project:": "创建项目失败:",
      "Failed to create scheduled task.": "创建计划任务失败.",
      "Failed to delete project": "删除项目失败",
      "Failed to delete workspace": "删除工作区失败",
      "Failed to deny file access": "拒绝文件访问失败",
      "Failed to disconnect OAuth:": "断开 OAuth 连接失败:",
      "Failed to download Firebase skill.": "下载 Firebase 技能失败.",
      "Failed to edit": "编辑失败",
      "Failed to enable Drive access:": "启用云端硬盘访问失败:",
      "Failed to end battle mode": "结束多方案对比模式失败",
      "Failed to end session": "结束会话失败",
      "Failed to establish connection.": "建立连接失败.",
      "Failed to execute": "执行失败",
      "Failed to fetch branches and default in wizard": "向导中获取分支和默认值失败",
      "Failed to fetch branches for project": "获取项目分支失败",
      "Failed to fetch branches in wizard": "向导中获取分支失败",
      "Failed to fetch credits:": "获取额度失败:",
      "Failed to fetch file:": "获取文件失败:",
      "Failed to fetch plugins": "获取插件失败",
      "Failed to fetch recommended skills:": "获取推荐技能失败:",
      "Failed to fetch skills:": "获取技能失败:",
      "Failed to generate environment name:": "生成环境名称失败:",
      "Failed to generate skill installation CL:": "生成技能安装 CL 失败:",
      "Failed to handle jetski-add-skills message:": "处理 jetski-add-skills 消息失败:",
      "Failed to load PDF:": "加载 PDF 失败:",
      "Failed to load custom agents": "加载自定义智能体失败",
      "Failed to load customizations": "加载个性化设置失败",
      "Failed to load hooks.json:": "加载 hooks.json 失败：",
      "Failed to load image frame": "加载图像帧失败",
      "Failed to load plugins": "加载插件失败",
      "Failed to load skills paths:": "加载技能路径失败：",
      "Failed to load skills:": "加载技能失败:",
      "Failed to load trajectory": "加载执行轨迹失败",
      "Failed to load video": "加载视频失败",
      "Failed to move changes": "移动更改失败",
      "Failed to open Review Changes:": "打开审查更改失败:",
      "Failed to open agent config file": "打开智能体配置文件失败",
      "Failed to open plugin config file": "打开插件配置文件失败",
      "Failed to process PDF": "处理 PDF 失败",
      "Failed to process image": "处理图片失败",
      "Failed to process video": "处理视频失败",
      "Failed to read": "读取失败",
      "Failed to read directory": "读取目录失败",
      "Failed to read file": "读取文件失败",
      "Failed to read file content": "读取文件内容失败",
      "Failed to register interaction:": "注册交互失败:",
      "Failed to reject browser interaction": "拒绝浏览器交互失败",
      "Failed to reject execution": "拒绝执行失败",
      "Failed to rename conversation": "重命名会话失败",
      "Failed to render diagram": "渲染图表失败",
      "Failed to render math": "渲染数学公式失败",
      "Failed to request Drive access:": "请求云端硬盘访问权限失败:",
      "Failed to resolve folder type": "解析文件夹类型失败",
      "Failed to resolve folder:": "解析文件夹失败:",
      "Failed to retrieve slash commands metadata:": "检索斜杠命令元数据失败:",
      "Failed to retrieve user quota summary:": "检索用户配额摘要失败:",
      "Failed to revoke Drive access:": "撤销云端硬盘访问权限失败:",
      "Failed to save configuration:": "保存配置失败:",
      "Failed to save hooks.json:": "保存 hooks.json 失败:",
      "Failed to save project": "保存项目失败",
      "Failed to save projects onboarding dismissal:": "保存拒绝项目引导状态失败:",
      "Failed to save task updates": "保存任务更新失败",
      "Failed to scan skills config file:": "扫描技能配置文件失败:",
      "Failed to search files in command palette:": "在命令面板中搜索文件失败:",
      "Failed to send": "发送失败",
      "Failed to send command input": "发送命令输入失败",
      "Failed to send message": "发送消息失败",
      "Failed to start Best of N mode:": "启动多方案对比模式失败:",
      "Failed to start audio streaming": "启动音频流失败",
      "Failed to stop conversation": "停止会话失败",
      "Failed to submit auth code:": "提交授权码失败:",
      "Failed to unpin conversation": "取消置顶会话失败",
      "Failed to update conversation annotations:": "更新会话注释失败:",
      "Failed to update extension:": "更新扩展失败:",
      "Failed to update project:": "更新项目失败:",
      "Failed to update task title": "更新任务标题失败",
      "File Comments": "文件评论",
      "File Diff Comments": "文件差异评论",
      "File Viewer": "文件查看器",
      "File location": "文件位置",
      "Files to edit:": "要编辑的文件:",
      "Find": "查找",
      "Find in conversation": "在会话中查找",
      "Fires before the model is called.": "在调用模型前触发。",
      "Fit to Page": "适应页面",
      "Fit to Width": "适应页宽",
      "Five Hour Limit": "5 小时配额限制",
      "Five Hour Limit Remaining": "5 小时剩余额度",
      "Folder": "文件夹",
      "Folders": "文件夹列表",
      "For Turn": "针对轮次",
      "For any feedback that does not fit into the above categories.": "对于不属于上述类别的任何反馈.",
      "For paid Pro plans, Argon quota is separate. Higher Argon quota (included as part of the larger Gemini quota bucket) is available on Ultra plans.": "对于付费 Pro 计划，Argon 配额是独立的. 更高的 Argon 配额 (包含在更大的 Gemini 配额池中) 在 Ultra 计划中提供.",
      "Forward": "前进",
      "Found Subagents": "已找到子智能体",
      "Full Error": "完整错误信息",
      "Gcert Authentication": "Gcert 认证",
      "Gcert renewed successfully!": "Gcert 已成功续期!",
      "Gemini Models": "Gemini 模型",
      "Generated image": "生成的图片",
      "Generated image preview": "生成图片预览",
      "Generating commit message...": "正在生成提交信息...",
      "Getting started with a Project": "开始使用项目",
      "Gives the agent permission to create and upload documents to Google Drive.": "授予智能体向 Google Drive 创建和上传文档的权限.",
      "Global Artifact": "全局交付件",
      "Global Artifact Viewer": "全局交付件查看器",
      "Go Back in Pane": "在面板中后退",
      "Go Forward in Pane": "在面板中前进",
      "Go to Accounts": "前往账号",
      "Google Cloud CLI (Preview)": "Google Cloud CLI (预览)",
      "Google Cloud Organization Policy": "Google Cloud 组织政策",
      "Got it": "知道了",
      "Grant the agent access to interact with your Google Drive documents.": "授予智能体与您的 Google Drive 文档进行交互的访问权限.",
      "Group Actions": "分组操作",
      "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.": "与 GitHub 交互的规范指南，当命令因智能体环境限制而失败时向用户请求相应权限。",
      "Having trouble signing in?": "登录遇到问题?",
      "Hide Thumbnail Sidebar": "隐藏缩略图侧边栏",
      "Home": "主页",
      "Hook will trigger if any tool is executed.": "执行任何工具时均会触发此钩子。",
      "Hook with this name already exists": "已存在同名钩子",
      "Hourly": "每小时",
      "How this feature would help you and other users": "该功能将如何帮助您和其他用户",
      "How to render rich interactive HTML widgets inline in the chat or as standalone artifacts. Use this skill when you want to show the user diagrams, data visualizations, interactive controls, educational walkthroughs, or any rich visual content beyond plain text and markdown.": "指导如何在对话内联或作为独立产物渲染丰富的交互式 HTML 小部件。当需要向用户展示图表、数据可视化、交互式控件、教学演示或超越纯文本与 Markdown 的视觉内容时使用此技能。",
      "How to write and run a dynamic workflow script with the `run_workflow` tool: a Python script that orchestrates many agents with `agent`, `parallel`, `pipeline`, and `phase`. Use when a task splits into many independent or staged pieces of agent work (fan out over files, modules, bugs, or review angles, then aggregate), or when the user asks for a workflow. Don't use for a single delegated task (use a subagent) or for legacy workflow files (see migrate-workflows).": "如何使用 run_workflow 工具编写并运行动态工作流 Python 脚本，通过 agent、parallel、pipeline 与 phase 编排多个智能体，适用于将任务拆分为多项独立或分阶段并行工作后再汇总的场景。",
      "IDE Name:": "IDE 名称:",
      "IFRAME sandbox": "IFRAME 沙箱",
      "Ignore": "忽略",
      "Ignored": "忽略指令要求",
      "Image attachment": "图片附件",
      "Images": "图片",
      "Import AI Studio Project": "导入 AI Studio 项目",
      "Import failed:": "导入失败:",
      "In addition to the custom skills folder,": "除了自定义技能文件夹之外，",
      "Include unstaged changes": "包含未暂存的更改",
      "Inherit Editor": "继承编辑器设置",
      "Inherit General": "继承通用设置",
      "Inline PDF preview is not available in this environment.": "当前环境下内联 PDF 预览不可用。",
      "Insert": "插入",
      "Install Update": "安装更新",
      "Installing Update": "正在安装更新",
      "Internal": "内部",
      "Internal Lexical error: invariant() called without a message": "内部 Lexical 错误:调用 invariant() 但没有消息",
      "Internal search": "内部搜索",
      "Interrupt the agent and send immediately.": "打断智能体并立即发送。",
      "Introducing the Terminal": "终端功能介绍",
      "Invalid": "无效的",
      "Invalid Media": "无效的媒体文件",
      "Invalid date": "无效的日期",
      "Invalid input": "无效的输入",
      "Invalid list": "无效的列表",
      "Invalid value:": "无效的值:",
      "Invariant failed": "不变量检查失败",
      "Invariant failed:": "不变量检查失败:",
      "Invoked browser": "已调用浏览器",
      "Invoked browser subagent": "已调用浏览器子智能体",
      "Invoked subagent": "已调用的子智能体",
      "Invoked subagent:": "已调用的子智能体:",
      "Keep building!": "继续构建!",
      "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "在关闭所有窗口后，保持应用在菜单栏/托盘中可访问并在后台继续运行。",
      "Killed": "已终止",
      "Label": "标签",
      "Last 7 days": "过去 7 天",
      "Last Prompt": "最近提示词",
      "Last page": "最后一页",
      "Layout Position Preview": "布局位置预览",
      "Leave a comment": "留下评论",
      "Light preview": "浅色预览",
      "Line": "行",
      "List resources:": "列出资源：",
      "Loading Browser recording...": "正在加载浏览器录屏...",
      "Loading Notebook View...": "正在加载笔记本视图...",
      "Loading available plugins...": "正在加载可用插件...",
      "Loading events...": "正在加载事件...",
      "Loading hooks...": "正在加载钩子...",
      "Loading logs...": "正在加载日志...",
      "Loading plugin...": "正在加载插件...",
      "Loading plugins...": "正在加载插件...",
      "Loading summary...": "正在加载摘要...",
      "Loading token usage...": "正在加载 Token 用量...",
      "Loading trajectory...": "正在加载执行轨迹...",
      "Location": "位置",
      "Log in to use the agent": "登录以使用智能体",
      "Login failed": "登录失败",
      "Login to give your agent access to Google Drive": "登录以授予您的智能体访问 Google Drive 的权限",
      "Logs": "日志记录",
      "Lost connection to the language server. Agent features may not work.": "与语言服务器断开连接. 智能体功能可能无法正常工作.",
      "Main Agent": "主智能体",
      "Manage Hooks": "管理钩子",
      "Manage Permissions": "管理权限",
      "Manage Skills": "管理技能",
      "Manage your model quota and credits.": "管理您的模型配额与积分。",
      "Manage your notification preferences.": "管理您的通知偏好设置。",
      "Manager": "管理器",
      "Manager Error:": "管理器错误:",
      "Mark Unread": "标记为未读",
      "Mark This Conversation as Read": "将此会话标为已读",
      "Mark This Conversation as Unread": "将此会话标为未读",
      "Match case (Aa)": "区分大小写 (Aa)",
      "Match whole word (ab)": "全字匹配 (ab)",
      "Maximize Pane": "最大化面板",
      "Mention Selection": "提及选择",
      "Menu": "菜单",
      "Message from Root Agent": "来自主智能体的消息",
      "Message input": "消息输入",
      "Message this chat": "在此对话中输入消息",
      "Messages sent while the agent is working are queued and delivered when it finishes. Configure in": "智能体工作期间发送的消息会进入队列，并在其完成后送达. 可在",
      "Messages sent while the agent is working are queued and delivered when it finishes. Configure in Settings.": "智能体工作期间发送的消息会进入队列，并在其完成后送达. 可在\"设置\"中配置.",
      "Meta-agent for managing conversations": "用于管理会话的元智能体",
      "Metadata": "元数据",
      "Migrates the user's MCP servers, skills, slash commands, subagents, and instruction files from other coding agents (Claude Code, Codex, Cursor, Gemini CLI) into one new Antigravity plugin.": "将用户的 MCP 服务器、技能、斜杠命令、子智能体及指令文件从其他编程智能体(Claude Code、Codex、Cursor、Gemini CLI)迁移到一个新的 Antigravity 插件中.",
      "Migrates the user's MCP servers, skills, slash commands, subagents, and instruction files from other coding agents (Claude Code, Codex, Cursor, Gemini CLI) into one new Antigravity plugin. Use when the user wants to bring over, import, or migrate their setup or config from another agent or tool. Don't use for installing Marketplace plugins or authoring a new plugin from scratch (use the plugin skill).": "将用户的 MCP 服务器、技能、斜杠命令、子智能体及指令文件从其他编程智能体(Claude Code、Codex、Cursor、Gemini CLI)迁移到一个新的 Antigravity 插件中. 当用户希望从其他智能体或工具迁入、导入或迁移其设置或配置时使用. 请勿用于安装插件市场插件或从头编写新插件(请使用 plugin 技能).",
      "Missing Folder": "缺失文件夹",
      "Missing Folders": "缺失文件夹",
      "Mode": "模式",
      "Model Label": "模型名称标签",
      "Model must be available on the Gemini API and use the gemini-api scheme.": "模型必须在 Gemini API 上可用，且使用 gemini-api 协议头。",
      "Model selector loading": "模型选择器正在加载",
      "Models & Usage": "模型与用量",
      "Modified": "已修改",
      "Modified files:": "已修改的文件：",
      "Modified Files": "已修改文件",
      "More Plugins": "更多插件",
      "More actions": "更多操作",
      "Move Down": "下移",
      "Move Up": "上移",
      "Multi-conversation view is not available": "多会话视图不可用",
      "Multi-select": "多选",
      "Narrow": "窄",
      "Narrow Wide": "窄   宽",
      "Follow": "关注",
      "Needs Attention": "需要处理",
      "Needs re-auth": "需要重新授权",
      "Network": "网络",
      "New Agent Script": "新建智能体脚本",
      "New Automation": "新建自动化",
      "New Extension": "新建扩展",
      "New Side Question": "新建侧边提问",
      "New Terminal": "新建终端",
      "New Terminal Tab": "新建终端标签页",
      "New hook name": "新钩子名称",
      "Next Aux Pane Tab": "下一个辅助面板标签页",
      "Next Page": "下一页",
      "Next Pane Tab": "下一个面板标签页",
      "Next match": "下一个匹配",
      "Next match (Enter)": "下一个匹配项 (Enter)",
      "Next question": "下一个问题",
      "No Model Selected": "未选择模型",
      "No active terminals": "暂无活跃终端",
      "No agent client available to start conversation": "没有可用的智能体客户端来启动会话",
      "No automations configured.": "尚未配置任何自动化任务。",
      "No automations matching your search": "没有与您的搜索匹配的自动化",
      "No changes to amend": "没有可修补的更改",
      "No changes to review": "暂无待审查的更改",
      "No chat model metadata available for this generator": "此生成器没有可用的聊天模型元数据",
      "No chat model metadata available in latest generator metadata": "最新生成器元数据中没有可用的聊天模型元数据",
      "No children conversation IDs returned from server": "服务器未返回子会话 ID",
      "No commits to push": "无待推送的提交",
      "No conversation found": "未找到会话",
      "No conversation selected": "未选择会话",
      "No conversations available": "暂无可用会话",
      "No conversations found": "未找到会话",
      "No conversations matching your search": "没有匹配您搜索的会话",
      "No custom agents yet.": "暂无自定义智能体。",
      "No events recorded.": "暂无事件记录.",
      "No extensions available": "暂无可用扩展",
      "No file changes": "无文件更改",
      "No files or folders found": "未找到文件或文件夹",
      "No folders added yet.": "暂未添加任何文件夹。",
      "No internet. Agent features may not work.": "无网络连接，智能体功能可能无法正常工作。",
      "No log outputs for this task": "该任务无日志输出",
      "No model specified for Battle Mode, falling back to use current selected model": "未为多方案对比模式指定模型，将回退使用当前选择的模型",
      "No project selected": "未选择项目",
      "No project selected or project management not available.": "未选择项目，或项目管理功能不可用。",
      "No projects created": "尚未创建任何项目",
      "No projects found": "未找到项目",
      "No remote configured": "未配置远程仓库",
      "No results": "无结果",
      "No skills available": "暂无可用技能",
      "No skills loaded.": "尚未加载任何技能。",
      "No suggestions.": "无建议.",
      "No system instructions available for this model": "该模型无可用系统指令",
      "No trajectory": "无轨迹",
      "No uploads": "无上传内容",
      "Not found": "未找到",
      "Not now": "暂不",
      "Not scheduled": "未设置定时计划",
      "Notification": "通知",
      "Now that you've created a project, configure your project's agent settings or start a conversation.": "现在您已创建项目，请配置您项目的智能体设置或开始会话.",
      "On empty prompt, sends next in queue": "在输入框为空时，发送队列中的下一条消息",
      "Only Archived": "仅已归档",
      "Only Automations": "仅自动化",
      "Only Unread": "仅未读",
      "Only the conversation will be rewound; your files will be left as-is.": "仅回退会话历史; 您的本地文件将保持原样.",
      "Search members": "搜索成员",
      "Open Search": "打开搜索",
      "Open Terminal": "打开终端",
      "Open a pull request": "创建拉取请求",
      "Open extracted DOM in editor": "在编辑器中打开提取的 DOM",
      "Open in Notebook View": "在笔记本视图中打开",
      "Open overview": "打开概览",
      "Opened browser": "已打开浏览器",
      "Opened browser:": "已打开浏览器:",
      "Other": "其他",
      "Other (write your answer)": "其他(自定义回答)",
      "Other Projects": "其他项目",
      "Our servers are experiencing high traffic right now, please try again in a minute.": "我们的服务器目前流量较高，请一分钟后重试.",
      "Output": "输出",
      "PDF document": "PDF 文档",
      "PDF file size exceeds 10MB limit": "PDF 文件大小超过 10MB 限制",
      "Page title:": "页面标题：",
      "Parent Conversation": "父级会话",
      "Paste": "粘贴",
      "Paste auth code": "粘贴授权码",
      "Paste key": "粘贴密钥",
      "Paths the agent can modify.": "智能体可修改的路径。",
      "Paths the agent can read.": "智能体可读取的路径。",
      "Pending messages": "待处理消息",
      "Permission denied": "权限已拒绝",
      "Pin This Conversation": "置顶此会话",
      "Pinned Conversations": "置顶会话",
      "Plan": "套餐方案",
      "Play a sound when your action is needed or the agent finishes.": "当需要您采取操作或智能体完成任务时，播放提示音。",
      "Please describe the feature you'd like to see. The more detailed the requirements, the easier it will be for our team to incorporate your ideas. Some helpful information includes:": "请描述您希望新增的功能。需求越详细，团队越容易采纳您的想法。可提供以下信息：",
      "Please describe your auth or billing issue. More details will help our support team resolve your issue quicker. Some helpful information includes:": "请描述您遇到的身份验证或计费问题。更多细节有助于支持团队更快解决问题。可提供以下信息：",
      "Plugin Operation Error:": "插件操作错误：",
      "Plugins": "插件",
      "Preview": "预览",
      "Preview unavailable": "预览不可用",
      "Previous Aux Pane Tab": "上一个辅助面板标签页",
      "Previous Page": "上一页",
      "Previous Pane Tab": "上一个面板标签页",
      "Previous match": "上一个匹配",
      "Previous match (Shift+Enter)": "上一个匹配项 (Shift+Enter)",
      "Previous question": "上一问题",
      "Proceed in Sandbox": "在沙箱中执行",
      "Proceeded with": "已继续执行",
      "Process Error:": "进程错误:",
      "Project Agent": "项目智能体",
      "Project Detected": "项目检测到",
      "Project Folders": "项目文件夹",
      "Project General": "项目常规设置",
      "Project Name": "项目名称",
      "Project archived": "项目已归档",
      "Project options": "项目选项",
      "Project picker": "项目选择器",
      "Project validation failed": "项目验证失败",
      "Projects (Archived)": "项目(已归档)",
      "Promote to Conversation": "转为正式会话",
      "Prompt Sections (": "提示词分段 (",
      "Prompt to execute on schedule...": "按计划执行的提示词...",
      "Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity (AGY), including the Antigravity CLI (agy), Antigravity 2.0, Antigravity IDE, Python SDK, slash commands, keybindings, and customizations (skills, rules, MCP, sidecars).": "为 Google Antigravity(AGY)提供全面指南、快速参考和网站地图，涵盖 Antigravity CLI(agy)、Antigravity 2.0、Antigravity IDE、Python SDK、斜杠命令、快捷键及个性化定制(技能、规则、MCP 和 Sidecar).",
      "Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity (AGY), including the Antigravity CLI (agy), Antigravity 2.0, Antigravity IDE, Python SDK, slash commands, keybindings, and customizations (skills, rules, MCP, sidecars). Activate this skill when the user asks questions about how to use, configure, or customize Antigravity, AGY, the agy CLI, the Antigravity IDE, or Antigravity 2.0.": "提供 Google Antigravity (AGY) 的全面指南、快速参考与站点地图，涵盖 Antigravity CLI (agy)、Antigravity 2.0、Antigravity IDE、Python SDK、斜杠命令、快捷键以及自定义扩展（技能、规则、MCP、边车服务）。",
      "Push": "推送 (Push)",
      "Push succeeded": "推送成功",
      "Pushing...": "正在推送...",
      "Queue": "排队等待",
      "Queue until after the current turn.": "排队等待，直至当前轮次结束。",
      "Queues after the turn": "轮次结束后进入排队",
      "Quota": "配额",
      "Quote": "引用",
      "Quote Ctrl+L": "引用 Ctrl+L",
      "Randomly select one of the responses as the winner.": "随机选择其中一个回复作为获胜者.",
      "Range": "范围",
      "Read Files": "读取文件",
      "Read page": "读取页面",
      "Read resource:": "读取资源：",
      "Reading page": "正在读取页面",
      "Received error for unknown request ID": "收到未知请求 ID 的错误",
      "Recommended Skills": "推荐技能",
      "Reconnect": "重新连接",
      "Reference": "参考",
      "Reflect on recent successes or corrections to capture reusable skills or rules.": "反思最近的成功或改进，以捕获可复用的技能或规则.",
      "Refresh custom agents": "刷新自定义智能体",
      "Refresh quota and credits data": "刷新配额与积分数据",
      "Refresh skills": "刷新技能",
      "Refresh skills paths": "刷新技能路径",
      "Refreshing": "正在刷新",
      "Refreshing...": "正在刷新...",
      "Rejected": "已拒绝",
      "Release": "发布",
      "Reload": "重新加载",
      "Remote Control": "远程控制",
      "Remote Control Issue": "远程控制问题",
      "New Remote Project": "新建远程项目",
      "Remote Projects": "远程项目",
      "Access and clone GitHub repositories in remote projects": "在远程项目中访问并克隆 GitHub 仓库",
      "Create a project whose conversations run remotely.": "创建一个会话在远程运行的项目。",
      "Select Resource(s)": "选择资源",
      "Add Resource": "添加资源",
      "No resources added yet.": "尚未添加资源。",
      "Uploaded files and connected resources are mounted in your cloud environment.": "上传的文件和已连接资源会挂载到您的云端环境。",
      "Upload Files": "上传文件",
      "Clones this repo in a cloud environment": "在云环境中克隆此仓库",
      "Search Remote…": "搜索远程项目…",
      "GitHub Repositories": "GitHub 仓库",
      "Loading Repositories…": "正在加载仓库...",
      "Loading branches…": "正在加载分支...",
      "Connect GitHub": "连接 GitHub",
      "Files and resources in cloud workspaces": "云端工作区中的文件和资源",
      "Here's how uploaded files, attachments, and connected resources work in your cloud environment": "了解上传文件、附件和已连接资源在云端环境中的使用方式",
      "Stored and mounted in your cloud environment": "存储并挂载到您的云端环境",
      "Uploaded project files and in-chat attachments are stored on Google servers and mounted into your cloud sandbox so your agent can read and work with them.": "上传的项目文件和会话附件存储在 Google 服务器上，并挂载到您的云端沙箱中，供智能体读取和处理。",
      "Connected Google Drive and GitHub resources": "已连接的 Google Drive 和 GitHub 资源",
      "Files, folders, and repositories you connect are accessible to your agent in this project, including during background or scheduled runs.": "智能体可在此项目中访问您连接的文件、文件夹和仓库，包括在后台或定时运行时。",
      "Manage and delete your data anytime": "随时管理和删除您的数据",
      "Remove individual uploaded files or connected resources in Project Settings, or delete a project or conversation to remove its stored files.": "在项目设置中移除单个上传文件或已连接资源，或删除项目、会话以移除其中存储的文件。",
      "Failed to create remote project": "创建远程项目失败",
      "Runs in a cloud environment": "在云环境中运行",
      "Repo": "仓库",
      "Repo default": "仓库默认",
      "necessary rights": "必要权利",
      "Google's Prohibited Use Policy": "Google 禁止使用政策",
      "Google Antigravity Terms of Service": "Google Antigravity 服务条款",
      "Remove": "移除",
      "Rename Group": "重命名分组",
      "Rename this conversation": "重命名此会话",
      "Renewal failed": "续期失败",
      "Reopen sign-in page": "重新打开登录页面",
      "Request ack error:": "请求确认错误:",
      "Required": "需要",
      "Requires Input": "需要输入",
      "Reset": "重置",
      "Reset Onboarding": "重置新手引导",
      "Restart": "重启",
      "Restart Policy": "重新启动策略",
      "Restart Task": "重新启动任务",
      "Restart sign-in": "重新登录",
      "Restart to Update": "重启以更新",
      "Restore": "还原",
      "Restore Pane": "还原面板",
      "Retry": "重试",
      "Reveal in File Explorer": "在文件资源管理器中显示",
      "Reveal in Finder": "在访达中显示",
      "Revert file changes": "还原文件更改",
      "Review requested": "已请求审查",
      "Run": "运行",
      "Run (unsandboxed)": "运行 (沙箱外)",
      "Run Now": "立即运行",
      "Same Project": "同一项目",
      "Sandbox Allow Network": "沙箱允许网络访问",
      "Sandboxed": "沙箱模式",
      "Save Changes": "保存更改",
      "Save Comment": "保存评论",
      "Save Configuration": "保存配置",
      "Save rule to always allow": "保存为始终允许规则",
      "Scan the code to open this device in Remote Control, or": "扫描二维码在远程控制中打开此设备，或",
      "Scanning skills config file...": "正在扫描技能配置文件...",
      "Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.": "扫描现有工作流，创建目标 SKILL.md 文件，并安全归档旧工作流文件.",
      "Scheduled": "已计划",
      "Scopes:": "权限范围：",
      "Scroll to Bottom": "滚动到底部",
      "Search Across Conversations": "跨会话搜索",
      "Search all convos...": "搜索所有会话...",
      "Search automations...": "搜索自动化任务...",
      "Search customizations...": "搜索自定义扩展...",
      "Search extensions...": "搜索扩展...",
      "Search files...": "搜索文件...",
      "Search in document...": "在文档中搜索...",
      "Search projects...": "搜索项目...",
      "Search shortcuts...": "搜索快捷键...",
      "Search tabs, files and more": "搜索标签页、文件及更多内容",
      "Searching...": "正在搜索...",
      "See Plans": "查看套餐方案",
      "See more results": "查看更多结果",
      "Select All": "全选",
      "Select Default Branch": "选择默认分支",
      "Select Environment (": "选择环境 (",
      "Select Model to Send Message": "选择发送消息所用的模型",
      "Select Project": "选择项目",
      "Select Project Ctrl+;": "选择项目 Ctrl+;",
      "Select a folder.": "选择一个文件夹。",
      "Select a model to send message": "选择模型以发送消息",
      "Select a model using the model selector in the input box": "使用输入框中的模型选择器选择模型",
      "Select an option...": "选择一个选项...",
      "Select another model": "选择其他模型",
      "Select at least": "至少选择",
      "Select at most": "最多选择",
      "Select model, current:": "选择模型，当前:",
      "Select one of the": "选择以下",
      "Select text in the PDF and click + Add to start commenting.": "在 PDF 中选择文本并点击\"+ 添加\"以开始评论.",
      "Selected Option in Browser": "已在浏览器中选择选项",
      "Selected model does not support this media type": "所选模型不支持此媒体类型",
      "Selected region": "选定区域",
      "Selecting Option in Browser": "正在浏览器中选择选项",
      "Selecting a Thinking Level": "选择思维等级",
      "Selecting your Environment": "正在选择您的环境",
      "Selection Actions": "选区操作",
      "Send Feedback": "发送反馈",
      "Send feedback as": "以此身份发送反馈",
      "Send message": "发送消息",
      "Send message Enter": "发送消息 Enter",
      "Sending": "正在发送",
      "Sends immediately": "立即发送",
      "Sent": "已发送",
      "Sent Message": "已发送消息",
      "Services this plugin connects to on your behalf. Credentials stay on this machine and are only sent to the domains listed.": "此插件代表您连接的外部服务。凭据仅保存在本机，且仅发送至下方列出的域名。",
      "Set Project Name": "设置项目名称",
      "Set the volume of agent sounds.": "设置智能体提示音的音量。",
      "Setting": "设置",
      "Setting up...": "正在设置...",
      "Show Error": "显示错误",
      "Show Sidebar": "显示侧边栏",
      "Show Thumbnail Sidebar": "显示缩略图侧边栏",
      "Show Whitespace Changes": "显示空白字符更改",
      "Show all resources": "显示全部资源",
      "Show in File Explorer": "在文件资源管理器中显示",
      "Show in File Manager": "在文件管理器中显示",
      "Show in Finder": "在访达中显示",
      "Show less": "收起",
      "Show more": "显示更多",
      "Show system notifications when your action is needed or the agent finishes.": "当需要您采取操作或智能体完成任务时，显示系统通知。",
      "Side Question": "旁路提问",
      "Side Question:": "旁路提问：",
      "Side Questions": "旁路提问",
      "Sidebar": "侧边栏",
      "Sidecar view does not exist.": "Sidecar 视图不存在.",
      "Sign in required.": "需要登录.",
      "Signed-in accounts": "已登录账号",
      "Site Allowlist": "站点白名单",
      "Skill download failed:": "技能下载失败:",
      "Skills Configuration Error:": "技能配置错误：",
      "Skills Used": "已使用技能",
      "Skills are instructions that extend what Agent can do.": "技能是用于拓展智能体能力边界的指令集合。",
      "Skip (esc), Skip All (Ctrl+esc)": "跳过 (Esc)，全部跳过 (Ctrl+Esc)",
      "Skipped": "已跳过",
      "Source Control": "源代码管理",
      "Sources": "来源",
      "Sound": "声音",
      "Space": "空间",
      "Split Terminal": "分屏终端",
      "Stage and commit all changes": "暂存并提交所有更改",
      "Stage change": "暂存更改",
      "Staged": "已暂存",
      "Staged Changes": "暂存的更改",
      "Staged index changes and working tree changes": "暂存区索引更改与工作区更改",
      "Standalone Conversation": "独立会话",
      "Standalone Terminals": "独立终端",
      "Start Automation": "启动自动化任务",
      "Start first conversation": "启动首个会话",
      "Step Type": "步骤类型",
      "Stop All Subagents": "停止所有子智能体",
      "Stop Side Question": "停止侧边提问",
      "Stop Subagent": "停止子智能体",
      "Stop Task": "停止任务",
      "Strict": "严格",
      "Strong": "高对比度",
      "Subagent": "子智能体",
      "Subagent Overview": "子智能体概览",
      "Subagent ended": "子智能体已结束",
      "Subagents (": "子智能体 (",
      "Submit (Enter)": "提交 (Enter)",
      "Submit (↵)": "提交 (↵)",
      "Submit comment": "提交评论",
      "Successfully imported project:": "已成功导入项目：",
      "Switch to Dark Mode": "切换至深色模式",
      "Switch to Light Mode": "切换至浅色模式",
      "System Message": "系统消息",
      "System Prompt": "系统提示词",
      "Tabs": "标签页",
      "Target text in PDF...": "PDF 中的目标文本...",
      "Task Log": "任务日志",
      "Task Logs": "任务日志",
      "Task not found": "任务未找到",
      "Team of subagents to do long running work": "由多个子智能体协作完成长周期任务",
      "Terminal commands the agent can execute.": "智能体可执行的终端命令。",
      "Terminals": "终端列表",
      "Thanks for your feedback!": "感谢您的反馈！",
      "The Agent attempted to interact with some sites that are not allowlisted": "智能体尝试与部分未列入白名单的站点进行交互",
      "The agent is requesting your attention.": "智能体正在请求您的注意.",
      "The agent is waiting for your input.": "智能体正在等待您的输入。",
      "The agent made no code changes, but other files may still be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.": "智能体未进行任何代码更改，但若在此期间您的工作区因其他原因(如同步)发生变动，其他文件仍可能会受到影响.",
      "The agent was prevented from accessing some sites": "智能体已被阻止访问部分站点",
      "The conversation was compacted while generating this response.": "在生成此回复期间，会话上下文已执行压缩。",
      "The files below were changed by the agent and will be reverted, but other files may also be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.": "下方文件由智能体更改并将被回退，但若在此期间您的工作区因其他原因(如同步)发生变动，其他文件也可能会受到影响.",
      "The server cleared a prefix of the conversation as it grew too large.": "由于会话过长，服务器已清除会话开头的一部分内容.",
      "There was a network issue connecting to the server, please try again.": "连接到服务器时出现网络问题，请重试.",
      "There was an error determining the code changes that this undo action will make:": "确定此撤销操作将产生的代码更改时出错:",
      "There was an error with your authentication. To log in, click": "您的身份验证出错。要登录，请点击",
      "This Computer": "此电脑",
      "This account is ineligible for higher rate limits through a Google AI plan at this time.": "此账号目前无法通过 Google AI 计划获得更高的速率限制.",
      "This automation is currently stopped. Events and stdout streams will appear here once started.": "此自动化任务当前已停止。启动后，事件与标准输出流将显示在此处。",
      "This error is likely temporary. You can prompt the model to try again after some time.": "此错误可能是暂时的。您可以稍后让模型再试一次。",
      "This is a preview of the plugin's source. Nothing below is active until you install it.": "以下是该插件源码的预览。在您安装此插件之前，下方内容均不会生效。",
      "This page is going away soon": "此页面即将下线",
      "This project overrides your global permission settings.": "此项目已覆盖您的全局权限设置。",
      "This project uses Firebase. Do you want to download the Firebase skill?": "该项目使用 Firebase. 是否要下载 Firebase 技能?",
      "This setting cannot be changed while strict mode is enabled.": "启用严格模式时无法更改此设置.",
      "This subagent was killed and can no longer be messaged.": "该子智能体已被终止，无法再发送消息。",
      "This undo action will not make any code changes.": "此撤销操作将不会对代码进行任何更改.",
      "This will permanently delete": "这将永久删除",
      "Time Zone": "时区",
      "To continue using this model now, enable AI Credit overages.": "若要立即继续使用此模型，请启用超额 AI 积分计费。",
      "To provide feedback": "提供反馈",
      "To use the agent, please login": "请先登录以使用智能体",
      "Toggle Environment Selector": "切换环境选择器",
      "Toggle Project Selector": "切换项目选择器",
      "Toggle Terminal": "切换终端显示",
      "Toggle Thumbnails": "切换缩略图",
      "Tool": "工具",
      "Tool Output": "工具输出",
      "Tool arguments": "工具参数",
      "Tools": "工具",
      "Touch your security key now": "请立即触摸您的安全密钥",
      "Trajectory Debug View": "执行轨迹调试视图",
      "Trajectory ID": "轨迹 ID",
      "Trajectory ID:": "轨迹 ID:",
      "Trigger": "触发器",
      "Triggered": "已触发",
      "Try Remote Control": "体验远程控制",
      "Type": "类型",
      "URLs the agent can actuate on using the browser.": "智能体可使用浏览器执行交互操作的 URL。",
      "URLs the agent can read or open in the browser.": "智能体可在浏览器中读取或打开的 URL。",
      "Unable to load PDF:": "无法加载 PDF:",
      "Unable to resolve PDF source URL": "无法解析 PDF 源 URL",
      "Unauthenticated": "未认证",
      "Uncommitted": "未提交",
      "Unknown": "未知",
      "Unknown Environment": "未知环境",
      "Unknown Project": "未知项目",
      "Unknown Server": "未知服务器",
      "Unknown edit": "未知编辑",
      "Unknown error": "未知错误",
      "Unknown file edit": "未知文件编辑",
      "Unknown line": "未知行",
      "Unknown notification:": "未知通知:",
      "Unpin This Conversation": "取消置顶此会话",
      "Unstage change": "取消暂存更改",
      "Unstage changes": "取消暂存更改",
      "Unstaged": "未暂存",
      "Unsupported file format": "不支持的文件格式",
      "Untitled Conversation": "无标题会话",
      "Untracked": "未跟踪",
      "Untracked (Unstaged)": "未跟踪 (未暂存)",
      "Update Available": "发现可用更新",
      "Upload error:": "上传错误:",
      "Upload to Agent": "上传至智能体",
      "Uptime": "运行时长",
      "Use advanced SSO config": "使用高级 SSO 配置",
      "Use business account": "使用企业账号",
      "Use regular expression (.*)": "使用正则表达式 (.*)",
      "Use regular expression (Alt+R)": "使用正则表达式 (Alt+R)",
      "Use this form if you cannot connect to Remote Control. If your instance is already connected and you are experiencing issues in the browser, report directly from the Remote Control web page so that relevant logs are included. Some helpful information includes:": "如果无法连接远程控制，请使用此表单。如果实例已经连接，但浏览器中出现问题，请直接从远程控制网页提交反馈，以便附上相关日志。可提供以下信息：",
      "Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "用于说明个性化定制的工作方式、加载优先级和发现机制，并指导创建技能、规则、插件、钩子及 MCP 服务器.",
      "User": "用户",
      "User cancelled agent execution.": "用户已取消智能体执行。",
      "User message": "用户消息",
      "User uploaded image": "用户上传的图片",
      "User uploaded media": "用户上传的媒体",
      "Validation failed but no issues detected.": "验证失败，但未检测到任何问题.",
      "Validation failed. Please verify requirements and try again.": "验证失败，请检查要求后重试。",
      "Verification required": "需要验证身份",
      "Verify": "验证",
      "Video attachment": "视频附件",
      "View Debug": "查看调试信息",
      "View Diff": "查看差异 (Diff)",
      "View Diff for": "查看差异",
      "View File": "查看文件",
      "View Logs": "查看日志",
      "View Page": "查看页面",
      "View Stacked Diff": "查看堆叠差异",
      "View Usage": "查看用量明细",
      "View conversation": "查看会话",
      "View could not be opened": "无法打开视图",
      "View documentation": "查看文档",
      "View network request": "查看网络请求",
      "View network requests": "查看网络请求",
      "View plan": "查看计划",
      "View plans": "查看套餐方案",
      "View side question": "查看侧边提问",
      "View site information": "查看网站信息",
      "Viewing Diff": "正在查看差异",
      "Virtual File Viewer": "虚拟文件查看器",
      "Volume": "音量",
      "Business Account Sign In": "企业账号登录",
      "Use this if your admin gave you a WIF config. Paste it below to sign in.": "如果您的管理员提供了工作负载身份联合 (WIF) 配置，请将其粘贴至下方以登录。",
      "WIF Config": "WIF 配置",
      "E.g. locations/global/workforcePools…": "例如 locations/global/workforcePools...",
      "Sign In with SSO": "使用 SSO 登录",
      "Waiting for you to finish signing in…": "正在等待您完成登录…",
      "Weekly": "每周",
      "Weekly Limit": "周限额",
      "Weekly Limit Remaining": "每周剩余额度",
      "Welcome to Antigravity": "欢迎使用 Antigravity",
      "What did you like? Select any that apply (optional).": "您满意哪些方面?选择所有适用的选项 (可选).",
      "What functionality you expect your account tier to have available that is missing": "您的账号等级应当提供但实际缺少哪些功能",
      "What is missing in your workflow": "您的工作流程缺少什么",
      "What quota or feature is being incorrectly limited": "哪些配额或功能受到了错误限制",
      "What was off? Select any that apply (optional).": "有哪些不足?选择所有适用的选项 (可选).",
      "What you would like to see to address this gap in your workflow": "您希望如何弥补工作流程中的不足",
      "When debug mode is on, you can see additional information about each steps in the conversation.": "开启调试模式后，您可以查看会话中每个步骤的详细诊断信息。",
      "When enabled, sandboxed commands are allowed to make network requests.": "启用后，沙箱命令将被允许发起网络请求。",
      "When enabled, terminal commands run with sandbox restrictions.": "启用后，终端命令将在沙箱限制下运行.",
      "When enabled, the agent will include default customizations, including default skills.": "启用后，智能体将包含默认的自定义设置，包括默认技能。",
      "Whether it never connects or is intermittent/flaky": "是始终无法连接，还是连接不稳定",
      "Wide": "宽",
      "Work with local agents from another device.": "从其他设备与本地智能体协同工作。",
      "Would you like to grant the agent access to google drive?": "您是否希望授予智能体访问 Google Drive 的权限?",
      "Write Files": "写入文件",
      "Write a message": "撰写消息",
      "Yes, and always allow in this conversation": "是，在此会话中始终允许",
      "Yes, save rule": "是，保存规则",
      "Yes, save rule globally": "是，将规则保存到全局",
      "You can prompt the model to try again or start a new conversation if the error persists.": "您可以让模型重试，或在错误持续时开始新会话。",
      "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "您可以升级至 Google AI Ultra 以获取更高的请求配额与速率上限。",
      "You can't create new projects in Remote Control mode.": "在远程控制模式下，您无法创建新项目.",
      "You don't have any projects created. Please create a project first.": "您尚未创建任何项目，请先创建一个项目。",
      "You have hit your 5-hour limit, so the weekly limit does not currently apply.": "您已达到 5 小时配额限制，因此当前不适用每周配额限制.",
      "Your AI credits balance is too low to continue.": "您的 AI 积分余额不足，无法继续。",
      "Your Plan": "当前方案",
      "Your Plan:": "您的计划:",
      "Your changes were not saved. Please try again.": "您的更改未保存. 请重试.",
      "Your quota for this model is running low.": "您在此模型上的剩余配额即将耗尽。",
      "Zoom Level": "界面缩放",
      "in this conversation": "在此会话中",
      "task running": "任务运行中",
      "Search or enter a URL": "搜索或输入网址",
      "Downloads": "下载",
      "No recent downloads": "无最近下载",
      "Kill Terminal": "终止终端",
      "Connections": "连接",
      "Connectors": "连接器",
      "Browse Connectors": "浏览连接器",
      "Browse rules": "浏览规则",
      "No connectors available in this project": "此项目中没有可用的连接器",
      "Untitled": "无标题",
      "Instructions": "说明",
      "What should the agent do on each run? For example: summarize new bugs assigned to me and anything that changed overnight.": "智能体每次运行时应该做什么? 例如: 汇总分配给我的新 Bug 以及夜间发生的任何更改.",
      "Uses your local files and tools. Schedules only.": "使用您的本地文件和工具. 仅按计划执行.",
      "Every hour": "每小时",
      "Every day": "每天",
      "Every weekday": "每个工作日",
      "Every week": "每周",
      "Custom…": "自定义…",
      "Repeat every": "每隔",
      "No automations yet": "暂无自动化",
      "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.": "按计划运行提示词，例如每天早晨汇总昨天的更改。运行记录将显示在此处。",
      "Add Shortcut": "添加快捷键",
      "Edit Shortcut": "编辑快捷键",
      "Remove Shortcut": "移除快捷键",
      "Runs": "运行记录",
      "No runs yet": "暂无运行记录",
      "Next run": "下次运行",
      "Last run": "上次运行",
      "Start Voice mode": "启动语音模式",
      "End Voice mode": "结束语音模式",
      "Still connecting…": "仍在连接…",
      "Listening. Ask anything.": "正在聆听，您可以随时提问。",
      "Voice speed": "语速",
      "Mute Voice Mic": "将语音麦克风静音",
      "Mute Voice Speaker": "将语音扬声器静音",
      "Mute Antigravity": "将 Antigravity 静音",
      "Mute mic": "将麦克风静音",
      "Copy transcript": "复制逐字稿",
      "Voice transcript": "语音转写",
      "Voice chat": "语音会话",
      "Unmute Voice Mic": "取消静音语音麦克风",
      "Unmute Voice Speaker": "取消静音语音扬声器",
      "Unmute Antigravity": "取消 Antigravity 静音",
      "Unmute mic": "取消麦克风静音",
      "Select Billing Model": "选择计费模式",
      "Subscription": "订阅套餐",
      "Use Antigravity through your Gemini subscription.": "通过您的 Gemini 订阅使用 Antigravity.",
      "Pay As You Go": "按量计费 (Pay As You Go)",
      "Pay only for the tokens you use, billed through Gemini platform.": "仅为您使用的 Token 付费，通过 Gemini 平台计费.",
      "Provide Google Cloud Project": "提供 Google Cloud 项目",
      "Your Antigravity use will be associated with provided project.": "您的 Antigravity 使用情况将与所提供的项目关联。",
      "Your Antigravity use will be associated with provided project. Make sure you trust the project ID before proceeding. Account activity and data may be logged by your organization.": "您的 Antigravity 使用情况将与所提供的项目关联。继续操作前请确保您信任该项目 ID。您的账号活动与数据可能会被所在组织记录。",
      "Make sure you trust the project ID before proceeding.": "在继续之前，请确保您信任该项目 ID.",
      "Account activity and data may be logged by your organization.": "您的组织可能会记录账号活动和数据.",
      "No swarm in this conversation": "当前会话中暂无蜂群协作",
      "Watching for a swarm": "正在监听蜂群动态",
      "Looking for this conversation's swarm…": "正在查找当前会话的蜂群协作...",
      "Paused. Resume it to schedule the next run.": "已暂停. 请恢复该任务以安排下次运行.",
      "(Preview & Quota Heavy) Run a swarm: several agents working in parallel on one task, each in its own conversation, collaborating through a shared message board. Use when the work splits into pieces that can be done at the same time, or when a second pair of eyes should check the first pair's work.": "(预览且配额消耗较高) 运行蜂群协作: 多个智能体各自在独立会话中并行处理同一任务，并通过共享消息板协同配合. 当工作可拆分为可同时推进的多个部分，或需要引入独立第二视角复核把关先前工作成果时使用.",
      "ONLY for the native-swarm worker whose brief says it is the monitor. On a timer, it checks whether the whole swarm has stalled and calls on the one member who can unstick it. Coordinators and other workers: do not load this.": "仅限任务简报中指定为监控员的原生蜂群工作节点使用. 它会按定时器检查整个蜂群是否处于停滞状态，并唤醒唯一能推动进展的成员打破僵局. 协调者及其他工作节点: 请勿加载此技能.",
      "Unlock the power of agent swarms.": "解锁智能体蜂群的强大能力.",
      "Bundled With the App": "应用内置随附",
      "Side Pane UI Available": "侧边面板界面可用",
      "Open in Side Pane": "在侧边面板中打开",
      "Live view of the native swarm board, roster and @mention graph for the current conversation's swarm.": "当前会话蜂群的原生消息板、成员名单与 @提及 关系图实时视图.",
      "Argon that may offload routine steps to Hydrogen. Same Argon-level quality, fewer tokens used.": "以 Argon 为主，可能会将常规步骤交由 Hydrogen 处理. 质量与 Argon 相当，Token 消耗更少.",
      "Orchestrator (Argon)": "编排器 (Argon)",
      "Copy as Markdown": "复制为 Markdown",
      "Maximize Width": "最大化宽度",
      "Minimize Width": "最小化宽度",
      "Table options": "表格选项",
      "Ask /btw": "提问 /btw",
      "Ask a side question without interrupting the main conversation": "在不中断主会话的情况下发起侧边提问",
      "Services this plugin connects to on your behalf.": "此插件代表您连接的外部服务。",
      "Credentials stay on this machine and are only sent to the domains listed.": "凭据仅保存在本机上，且只会发送至所列出的域名.",
      "If you add multiple accounts, MCP servers use the one marked Default.": "如果添加多个账号，MCP 服务器将使用标记为默认的账号。",
      "Other credentials stay on this machine.": "其他凭据仍保存在本机上.",
      "Credentials are only sent to the domains listed.": "凭据只会发送至所列出的域名.",
      "Notice": "通知",
      "Unavailable": "不可用",
      "Gemini 4 Carbon is currently available to Ultra plan subscribers.": "Gemini 4 Carbon 目前面向 Ultra 订阅方案用户开放.",
      "Build me a web app": "帮我构建网页应用",
      "Add a Gemini feature to my app": "为我的应用添加 Gemini 功能",
      "Bring over my setup from other Agentic Developer Tools": "从其他智能体开发工具导入我的配置",
      "Dismiss suggestion": "关闭建议",
      "Announcements and tips": "公告与提示",
      "Record voice memo": "录制语音备忘录",
      "Voice volume": "语音音量",
      "Hey there, what should we build today?": "你好，今天想构建什么？",
      "Welcome back. Where should we pick up?": "欢迎回来。我们从哪里继续？",
      "Good to see you. What's next?": "很高兴见到你。接下来做什么？",
      "Notification Preferences": "通知偏好设置",
      "Open Preferences": "打开首选项",
      "Conversation Log": "会话日志",
      "You said": "您的消息",
      "Agent said": "智能体回复",
      "Agent working": "智能体正在处理",
      "More options": "更多选项",
      "No more older messages": "没有更多历史消息了",
      ", or": "，或",
      ", or ": "，或 ",
      "? This removes it from your config directory.": "吗？这将从您的配置目录中将其移除。",
      "\"Always Proceed\"": "“总是直接继续”",
      "(Archived)": "（已归档）",
      "+ Add folder": "+ 添加文件夹",
      "+ Add Folder": "+ 添加文件夹",
      "+ Add Hook": "+ 添加钩子",
      "+ Add Project Folder": "+ 添加项目文件夹",
      "+ New": "+ 新建",
      "+ New Chat": "+ 新建对话",
      "1 agent running": "1 个正在运行的智能体",
      "1 Comment": "1 条评论",
      "2. Make sure that your selected workspace is synced to head. This ensures that the installed skills are available in your workspace.": "2. 请确保您所选的工作区已同步至最新提交（Head）。这可确保安装的技能在您的工作区中可用。",
      "A copy of the workspace snapshot recorded at this step.": "在此步骤记录的工作区快照副本。",
      "A full copy of this workspace, uncommitted changes included.": "此工作区的完整副本，包含未提交的更改。",
      "A group with this name already exists.": "已存在同名分组。",
      "A new version is available.": "发现新版本可用。",
      "A nickname for identifying this application in the companion website. Changing this will restart the connection.": "用于在配套网站中标识此应用程序的昵称。更改此项将重启连接。",
      "A shell setup script run before every command the agent executes in this project. Overrides the global script.": "在此项目中智能体每次执行命令前运行的 Shell 初始化脚本。将覆盖全局脚本。",
      "A shell setup script run before every command the agent executes.": "智能体每次执行命令前运行的 Shell 初始化脚本。",
      "A snapshot was saved before running. To restore your previous output:": "运行前已保存快照。若要恢复之前的输出：",
      "Aborted": "已中止",
      "about 1 hour": "约 1 小时",
      "About Antigravity": "关于 Antigravity",
      "Accept Changes": "接受更改",
      "Accept Suggestion": "接受建议",
      "Account Details": "账户详情",
      "Action": "操作",
      "Action Required": "需要采取操作",
      "Active Browser page": "活动浏览器页面",
      "Active Browser pages": "活动浏览器页面列表",
      "Activity Bar": "活动栏",
      "Actuation": "操作执行",
      "Add a message...": "输入消息...",
      "Add context": "添加到上下文",
      "Add context browser": "添加到上下文",
      "Add Context Browser": "添加到上下文",
      "Add Context Picker": "添加上下文",
      "Add Context Server": "添加上下文服务",
      "Add Context Servers": "添加上下文服务",
      "Add context...": "添加上下文...",
      "Add Context...": "添加上下文...",
      "Add Denied Path": "添加禁止路径",
      "Add folder": "添加文件夹",
      "Add Hook Card": "添加钩子配置卡片",
      "Add project folder": "添加项目文件夹",
      "Add Project Folder": "添加项目文件夹",
      "Add recent remote workspace": "添加最近使用的远程工作区",
      "Add terminal": "添加终端",
      "Add to context": "添加到上下文",
      "Add to Context": "添加到上下文",
      "Added (Staged)": "已添加 (暂存)",
      "Adding...": "正在添加...",
      "Address bar": "地址栏",
      "Advanced Search": "高级搜索",
      "Agent Auto-Fix Lints": "智能体自动修复 Lint 代码规范错误",
      "Agent cannot modify files outside of the workspace in strict mode.": "在严格模式下，智能体不能修改工作区以外的文件。",
      "Agent Host Address": "智能体主机地址",
      "Agent needs permission to execute JavaScript": "智能体需要获准才能执行 JavaScript",
      "Agent options": "智能体选项",
      "All automations run as Flash": "所有自动化任务均以 Flash 模型运行",
      "All changes since origin/main": "自 origin/main 以来的全部更改",
      "All changes since origin/main.": "自 origin/main 以来的全部更改。",
      "All changes since origin/master": "自 origin/master 以来的全部更改",
      "All plugins run as Flash": "所有插件均以 Flash 模型运行",
      "All plugins run as Flash.": "所有插件均以 Flash 模型运行。",
      "All tools (*)": "所有工具 (*)",
      "Alphabetical (A-Z)": "按字母顺序 (A-Z)",
      "Also includes": "也包含",
      "Also includes global settings when working in this project": "在此项目中工作时也包含全局设置",
      "Also includes global settings when working in this project.": "在此项目中工作时也包含全局设置。",
      "Alt+Enter Sends immediately": "Alt+Enter 立即发送",
      "Alternatively, request the agent to add the skills:": "或者，请求智能体添加所需技能：",
      "Always proceed": "总是直接继续",
      "Always Require Approval": "始终需要审批",
      "An error occurred while checking the port. Please try again.": "检查端口时发生错误，请重试。",
      "Analyzed": "已分析",
      "Analyzed content": "已分析内容",
      "Analyzing": "正在分析",
      "Analyzing content": "正在分析内容",
      "Analyzing...": "正在分析...",
      "and select": "并选择",
      "Antigravity Agent": "Antigravity 智能体",
      "Antigravity would like to use the browser.": "Antigravity 请求使用浏览器。",
      "API Endpoint": "API 端点接口",
      "API Key": "API 密钥",
      "API Key is configured": "API 密钥已配置",
      "App Data Directory": "应用数据保存路径",
      "App Settings": "应用设置",
      "Apply": "应用",
      "Archive / Restore": "归档 / 恢复",
      "Archive conversation": "归档会话",
      "Archive Environment": "归档环境",
      "Archive project": "归档项目",
      "Archive This Conversation": "归档此会话",
      "Archive Workspace": "归档工作区",
      "Are you sure you want to delete this hook card?": "确定要删除此钩子配置卡片吗？",
      "Are you sure you want to delete this project?": "您确定要删除此项目吗？",
      "Are you sure you want to mark 1 conversation as read? This action cannot be undone.": "您确定要将 1 个会话标记为已读吗？此操作无法撤销。",
      "Are you sure you want to quit?": "您确定要退出吗？",
      "At mention code block": "在对话中引用代码块",
      "Attach a screenshot": "附上屏幕截图",
      "Attach screenshot (optional)": "附上屏幕截图（可选）",
      "Attach screenshots": "附上屏幕截图",
      "Audio File": "音频文件",
      "Authenticated": "已认证",
      "Authenticated via Enterprise Gateway": "已通过企业网关认证",
      "Authenticating...": "正在认证...",
      "Authentication expired": "身份验证已过期",
      "Authentication Expired": "身份验证已过期",
      "Auto (detected)": "自动 (已检测)",
      "Auto Check for Updates": "自动检查更新",
      "Auto pin": "自动置顶",
      "Auto Update": "自动更新",
      "Auto-Approve Safe Actions": "自动批准安全操作",
      "Auto-Captured": "自动捕获",
      "Automatic": "自动",
      "Automatically check for updates": "自动检查更新",
      "Automatically download and install updates": "自动下载并安装更新",
      "Automatically expand the Changes Overview toolbar when the agent finishes generating a response.": "当智能体完成回复生成时，自动展开代码更改概览工具栏。",
      "automation": "自动化任务",
      "Automation": "自动化",
      "Automation credentials expired": "自动化凭据已过期",
      "Automation credentials expiring soon": "自动化凭据即将过期",
      "Autonomous": "自主模式",
      "Autonomous Execution": "自主执行模式",
      "Autonomous mode": "自主模式",
      "Autonomous Mode": "自主模式",
      "Autonomous mode active: the agent works independently and does not ask questions or request new permissions.": "自主模式已激活：智能体将独立工作，不会提问或请求新权限。",
      "Autopush": "Autopush 自动推送版",
      "Awaiting Authentication...": "正在等待认证...",
      "Back to home": "返回首页",
      "Bad clarification": "澄清提问不当",
      "bad response": "不佳回答",
      "Bad Response": "较差回复",
      "BAD RESPONSE": "不佳回答",
      "Balanced": "平衡模式",
      "Base URL": "基础请求 URL",
      "Battle mode": "对决模式",
      "Battle Mode": "对决模式",
      "Battle Mode Infos": "对决模式信息",
      "Battle Mode Overrides": "对决模式参数重载",
      "Battle Mode requires at least one commit in the Git repository": "对决模式要求 Git 仓库中至少包含一次提交",
      "Battle Mode requires at least one commit in the Git repository.": "对决模式要求 Git 仓库中至少包含一次提交。",
      "Best of N": "多候选对决",
      "Best of N mode": "多候选对决模式",
      "Best of N Mode": "多候选对决模式",
      "Best of N mode is not available": "多候选对决模式不可用",
      "Best-of-N": "多候选对决 (Best-of-N)",
      "Best-of-N Ended": "多选最优模式已结束",
      "Best-of-N mode": "多候选对决模式",
      "Best-of-N Mode": "多候选对决模式",
      "Best-of-N Started": "多选最优模式已开始",
      "Beta": "测试版 (Beta)",
      "Better code quality": "代码质量更高",
      "Better instruction following": "更好地遵循了指令",
      "Block all browser JavaScript execution": "禁止执行所有浏览器 JavaScript 脚本",
      "Blocked on Your Input": "等待您的输入反馈",
      "Blocked Terminal Commands": "已阻止的终端命令",
      "Both are bad": "两项均表现不佳",
      "Both are good": "两项均表现优秀",
      "Both were bad": "两项均表现不佳",
      "Both were good": "两项均表现优秀",
      "Branch main": "分支 main",
      "Branch name can only contain letters, numbers, underscores, dashes, dots, and slashes": "分支名称只能包含字母、数字、下划线、横线、点和斜杠",
      "Browser Agent Settings": "浏览器智能体设置",
      "Browser Automation": "浏览器自动化",
      "Browser Launch Args": "浏览器启动参数",
      "Browser Settings": "浏览器设置",
      "Browser settings have moved": "浏览器设置已迁移",
      "Browser settings have moved to the Browser section of General settings": "浏览器设置已迁移至“通用设置”中的“浏览器”板块",
      "Browser settings have moved to the Browser section of General settings.": "浏览器设置已迁移至“通用设置”中的“浏览器”板块。",
      "Browser settings have moved to the Browser section of General settings. Go to General settings": "浏览器设置已迁移至“通用设置”中的“浏览器”板块。前往通用设置",
      "Browser settings have moved to the Browser section of General settings. Go to General settings.": "浏览器设置已迁移至“通用设置”中的“浏览器”板块。前往通用设置。",
      "Browser Task": "浏览器任务",
      "Browser tools (browser_.*)": "浏览器工具 (browser_.*)",
      "Browser tools are disabled in the Antigravity Android desktop app.": "浏览器工具在 Antigravity Android 桌面应用中已禁用。",
      "Browser tools are not available in the Antigravity Android desktop app.": "浏览器工具在 Antigravity Android 桌面应用中不可用。",
      "Browser User Profile Path": "浏览器用户配置文件路径",
      "Browser Viewport Height": "浏览器视口高度",
      "Build applications with the Gemini Interactions API and Live API including text generation, multi-turn chat, streaming, function calling, managed agents, and real-time audio and video.": "使用 Gemini Interactions API 和 Live API 构建应用，包括文本生成、多轮对话、流式传输、函数调用、托管智能体以及实时音视频。",
      "Building": "正在构建",
      "Built-in Skills": "内置技能",
      "By step type": "按步骤类型",
      "By using this app, you agree to its Terms of Service": "使用此应用即表示您同意其服务条款",
      "Bypass Proxy For": "以下地址不使用代理",
      "Cache": "缓存",
      "Cancel (Cmd+D)": "取消 (Cmd+D)",
      "Cancel (Ctrl+D)": "取消 (Ctrl+D)",
      "Cancel questionnaire": "取消问卷",
      "Cancel Step": "取消步骤",
      "Cancel Task": "取消任务",
      "Canceling": "正在取消",
      "Candidate": "候选方案",
      "Candidate 1": "候选方案 1",
      "Candidate 2": "候选方案 2",
      "Candidate A": "候选方案 A",
      "Candidate B": "候选方案 B",
      "Candidate C": "候选方案 C",
      "Candidates": "候选方案",
      "Cannot parse folder URI.": "无法解析文件夹 URI。",
      "Cannot reroll a turn that was cleared to save space": "无法重新生成为节省空间已清除的轮次",
      "Cannot send message to subagent.": "无法向子智能体发送消息。",
      "Cannot store content under the reserved new-tab id": "无法在保留的 new-tab ID 下存储内容",
      "Capture console logs": "捕获控制台日志",
      "Capture screenshot": "截取屏幕截图",
      "Capturing": "正在截取",
      "Chat anyways": "仍然对话",
      "Check for Updates Automatically": "自动检查软件更新",
      "Check for Updates on Startup": "启动时检查更新",
      "Check for Updates...": "检查更新...",
      "Check pending conversations in the last 3 days that require action from me.": "检查最近 3 天内需要我处理的待办会话。",
      "Checked command status": "已检查命令状态",
      "Checking command status": "正在检查命令状态",
      "Checking for updates...": "正在检查更新...",
      "Checking for updates…": "正在检查更新...",
      "Checking...": "正在检查...",
      "Checkpoint": "检查点",
      "Child Subagent": "下级子智能体",
      "Choose the product skin that fits how you work.": "选择适合您工作方式的产品界面风格。",
      "Choose winner": "选择优胜方案",
      "Choose Winner": "选择优胜方案",
      "Chrome Binary Path": "Chrome 可执行文件路径",
      "CitC Workspace Type": "CitC 工作区类型",
      "CL details unavailable": "CL 详情不可用",
      "Cleanup Script": "清理脚本",
      "Clear all": "全部清除",
      "Clear Cache": "清理缓存",
      "Clear Cache and Reload": "清理缓存并重新加载",
      "Clear Chat History": "清空对话历史",
      "Clear Conversation": "清空会话",
      "Clear History": "清除历史",
      "Clear queue": "清空队列",
      "Clear search": "清除搜索",
      "Clear Terminal": "清空终端",
      "CLI Project": "CLI 项目",
      "Click to copy full command": "点击复制完整命令",
      "Click to copy URL": "点击复制链接",
      "Click to open docs": "点击打开文档",
      "Click to view more": "点击查看更多",
      "Clicked in Browser": "已在浏览器中点击",
      "Clicking in Browser": "正在浏览器中点击",
      "Client": "客户端",
      "Clone current workspace into a new independent workspace": "将当前工作区克隆为新的独立工作区",
      "Close Logs Modal": "关闭日志弹窗",
      "Close panel": "关闭面板",
      "Close Settings": "关闭设置",
      "Close sidebar": "关闭侧边栏",
      "Close Sidebar": "关闭侧边栏",
      "Close side panel": "关闭侧面板",
      "Close Side Panel": "关闭侧面板",
      "Close split view and go to forked conversation": "关闭分栏视图并前往派生会话",
      "Close Terminal Tab": "关闭终端标签页",
      "Close Window": "关闭窗口",
      "Cmd+Enter Queues after the turn": "Cmd+Enter 轮次结束后进入排队",
      "Cmd+Enter Sends immediately": "Cmd+Enter 立即发送",
      "Code Change Summary": "代码变更摘要",
      "Code search": "代码搜索",
      "Code search is not available.": "代码搜索不可用。",
      "Code snippet": "代码片段",
      "Collapse": "折叠",
      "Collapse (shift+click to collapse every level below)": "折叠（按住 Shift 点击可折叠下方所有层级）",
      "Collapse all": "全部折叠",
      "Collapse queued messages": "折叠排队中的消息",
      "Collapse subagents": "折叠子智能体",
      "Collapse toast": "折叠通知提示",
      "Command Setup Script": "命令初始配置脚本",
      "Comment on Selection": "针对所选内容添加批注",
      "Compact Mode": "紧凑模式",
      "Compacting": "正在压缩上下文",
      "companion website": "配套网页端",
      "Companion Website": "配套网页端",
      "Complete Onboarding Step": "完成新手入门步骤",
      "Configure automations": "配置自动化",
      "Configure Automations": "配置自动化",
      "Configure Branches": "配置分支",
      "Configure browser subagent": "配置浏览器子智能体",
      "Configure browser subagent .": "配置浏览器子智能体。",
      "Configure browser subagent.": "配置浏览器子智能体。",
      "Configure tab completion, suggestions, and navigation behavior.": "配置 Tab 代码补全、建议及导航行为。",
      "Configure Terminal Settings": "配置终端设置",
      "Configure the browser subagent": "配置浏览器子智能体",
      "Configure the browser subagent .": "配置浏览器子智能体。",
      "Configure the browser subagent.": "配置浏览器子智能体。",
      "Configure the browser subagent. It requires Google Chrome to be installed.": "配置浏览器子智能体。需要系统中已安装 Google Chrome 浏览器。",
      "Configure Worktree Branches": "配置工作树分支",
      "Confirm Quit": "确认退出",
      "Confirm the command is safe to run": "确认该命令可安全运行",
      "Confirm Window Reload": "确认重新加载窗口",
      "Conflict": "冲突",
      "Connecting to terminal...": "正在连接终端...",
      "Connection": "连接",
      "Connection Failed": "连接失败",
      "Connection Successful": "连接成功",
      "Context browser": "上下文浏览器",
      "Context Browser": "上下文浏览器",
      "Context Length Limit": "上下文长度上限",
      "Context Window": "上下文窗口大小",
      "Continue Response": "继续生成回复",
      "Continue with Advanced SSO": "通过高级 SSO 继续",
      "Continuous Execution": "连续执行模式",
      "Continuous Mode": "持续模式",
      "Controls the actions the agent can take": "控制智能体可以执行的操作",
      "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "控制智能体是否可以运行自定义 JavaScript 来实现复杂的浏览器自动化操作。",
      "Conversation name": "会话名称",
      "Conversation Sharing": "会话共享",
      "Conversation Telemetry": "会话遥测信息",
      "Copied error": "已复制错误信息",
      "Copied error to clipboard": "已复制错误信息到剪贴板",
      "copy code": "复制代码",
      "Copy Code": "复制代码",
      "copy command": "复制命令",
      "COPY COMMAND": "复制命令",
      "Copy config file path": "复制配置文件路径",
      "Copy conversation markdown": "复制会话 Markdown",
      "Copy error": "复制错误信息",
      "Copy error messages": "复制错误消息",
      "Copy error to clipboard": "复制错误信息到剪贴板",
      "Copy full URL to clipboard": "复制完整 URL 到剪贴板",
      "Copy Last Response": "复制最后一条回复",
      "copy link": "复制链接",
      "Copy link": "复制链接",
      "Copy output": "复制输出",
      "copy path": "复制路径",
      "Copy path": "复制路径",
      "copy project name": "复制项目名称",
      "Copy project name": "复制项目名称",
      "Copy project path": "复制项目路径",
      "Copy Project Path": "复制项目路径",
      "Copy raw string value": "复制原始字符串值",
      "Copy Sidecar ID": "复制 Sidecar ID",
      "Copy the folder elsewhere first if you might want it back.": "如果后续可能还需要该内容，请先将文件夹备份至其他位置。",
      "Copy the trajectory ID": "复制执行轨迹 ID",
      "Copy this subtree JSON": "复制该子树 JSON",
      "Copy to clipboard": "复制到剪贴板",
      "Copy value": "复制值",
      "Copy workspace": "复制工作区",
      "Core tools and knowledge required to develop for Android": "开发 Android 应用所需的核心工具与知识",
      "Could not create project": "无法创建项目",
      "Create Automation": "创建自动化",
      "Create conversation": "新建会话",
      "Create Conversation": "新建会话",
      "Create fork in current workspace": "在当前工作区中创建分支副本",
      "Create fork in new workspace": "在全新工作区中创建分支副本",
      "Create fork in shared workspace": "在共享工作区中创建分支副本",
      "Create Group": "创建分组",
      "Create new conversation": "新建会话",
      "Create New Conversation": "新建会话",
      "Create new project": "新建项目",
      "Create project": "创建项目",
      "Created": "创建于",
      "Credentials for one or more automations have expired.": "一个或多个自动化的凭据已过期。",
      "Credentials for one or more automations expire in less than a week.": "一个或多个自动化的凭据将在不到一周内过期。",
      "Created a new branch on Origin.": "已在远程源 (Origin) 上创建新分支。",
      "Creating": "正在创建",
      "Creating Fork...": "正在创建分支派生...",
      "Creating terminal...": "正在创建终端...",
      "Creating the forked conversation...": "正在创建分叉会话...",
      "Ctrl+Enter Queues after the turn": "Ctrl+Enter 轮次结束后进入排队",
      "Ctrl+Enter Sends immediately": "Ctrl+Enter 立即发送",
      "Current Plan": "当前套餐",
      "Current workspace": "当前工作区",
      "Current Workspace": "当前工作区",
      "Cursor Blinking": "光标闪烁样式",
      "Custom agents are not available in Best of N mode.": "多候选对决模式下不支持使用自定义智能体。",
      "Custom for this project": "为此项目单独配置",
      "Custom Skills": "自定义技能",
      "Custom System Prompt": "自定义系统提示词",
      "Custom Title Bar": "自定义标题栏",
      "customization budget is available": "自定义扩展预算可用",
      "customization budget is available.": "自定义扩展预算可用。",
      "Customization Rules": "自定义规则",
      "Customization token budget exceeded. Large customizations will be truncated.": "已超出自定义扩展的 Token 预算。超长自定义项将被截断。",
      "Daily Request Limit": "每日请求上限",
      "Date Added": "添加日期",
      "Debug Console": "调试控制台",
      "Default Execution Mode": "默认执行模式",
      "Delete Automation": "删除自动化",
      "Delete command": "删除命令",
      "Delete Handler": "删除处理器",
      "Delete Hook": "删除钩子",
      "Delete side question": "删除旁路提问",
      "Delete Skill": "删除技能",
      "Delete this project": "删除此项目",
      "Delete this project.": "删除此项目。",
      "Delete Workspace": "删除工作区",
      "Deleting": "正在删除",
      "Deny setting up browser": "拒绝设置浏览器",
      "Deselect All": "取消全选",
      "Developer-only tools. These settings are stored locally in this browser and do not affect other users.": "仅限开发者的工具。这些设置仅保存在此浏览器本地，不影响其他用户。",
      "DevTools port is still closed. Please make sure Chrome is running with remote debugging enabled.": "DevTools 端口仍处于关闭状态。请确保 Chrome 正在运行且已启用远程调试。",
      "Did what I wanted": "符合预期诉求",
      "Diff Options": "差异选项",
      "Disable Plugin": "禁用插件",
      "Disable Recommended Skills": "禁用推荐技能",
      "Discard": "放弃修改",
      "Discard Changes": "放弃所有更改",
      "Disconnected": "已断开连接",
      "Discover helpful skills & plugins": "发现实用技能与插件",
      "Discover Skills": "发现技能",
      "Dismiss announcement": "关闭公告",
      "Dismiss Skills": "忽略技能提示",
      "Dismiss text selection notice": "关闭文本选择通知",
      "Dismiss Tip": "忽略提示",
      "Dismiss toast": "忽略通知提示",
      "Docs": "官方文档",
      "Document": "文档",
      "Document Answers": "文档解答",
      "Documentation": "官方文档",
      "Don't show this for 2 days": "2 天内不再显示",
      "Download SVG": "下载 SVG",
      "Download Updates Automatically": "自动下载更新包",
      "Downloading update...": "正在下载更新...",
      "Downloading update…": "正在下载更新...",
      "Draft": "草稿",
      "Drag to resize, double-click to reset": "拖动以调整大小，双击以重置",
      "Dragged in Browser": "已在浏览器中拖拽",
      "Dragging in Browser": "正在浏览器中拖拽",
      "Edit Automation": "编辑自动化",
      "Edit Comment": "编辑评论",
      "Edit conversation title": "编辑会话标题",
      "Edit title": "编辑标题",
      "Edit Title": "编辑标题",
      "Edited": "已编辑",
      "Editing": "正在编辑",
      "Empty message": "空消息",
      "Empty pie chart": "饼图无数据",
      "Enable Best-of-2": "启用双候选对决 (Best-of-2)",
      "Enable Browser Tool": "启用浏览器工具",
      "Enable Demo Mode (Beta)": "启用演示模式 (Beta)",
      "Enable Personal Customizations": "启用个人自定义设置",
      "Enable Plugin": "启用插件",
      "Enable Recommended Skills": "启用推荐技能",
      "Enable Thinking Mode": "开启深度思考模式",
      "Enabling...": "正在启用...",
      "End battle mode": "结束对决模式",
      "End Battle Mode": "结束对决模式",
      "Enlarged Mermaid diagram": "放大的 Mermaid 流程图",
      "Enter a prompt for the agent to run": "输入供智能体执行的提示词",
      "Enter authorization code": "输入授权码",
      "Enter authorization code...": "输入授权码...",
      "Enter automation name": "输入自动化名称",
      "Enter command...": "输入命令...",
      "Enter Queues after the turn": "Enter 轮次结束后进入排队",
      "Enter target...": "输入目标...",
      "Environment Actions": "环境操作",
      "Environment Variables": "环境变量配置",
      "Equalize Split Panes": "均分分屏面板",
      "Every month": "每月",
      "Excellent tool usage": "工具调用出色",
      "Exceptional work": "表现极其出色",
      "Executed": "已执行",
      "Executing": "正在执行",
      "Execution ID": "执行 ID",
      "Execution Metadata": "执行元数据",
      "Execution Mode": "执行模式",
      "Execution Progress": "执行进度",
      "Exit": "退出",
      "Expand (shift+click to expand every level below)": "展开（按住 Shift 点击可展开下方所有层级）",
      "Expand all": "全部展开",
      "Expand queued messages": "展开排队中的消息",
      "Expand subagents": "展开子智能体",
      "Experimental": "实验性功能",
      "Experimental Features": "实验性功能",
      "Explored": "已浏览",
      "Explorer": "资源管理器",
      "Exploring": "正在探索",
      "Export Logs": "导出日志记录",
      "Extracted DOM elements": "已提取 DOM 元素",
      "Extracting DOM elements": "正在提取 DOM 元素",
      "Failed to add plugin.": "添加插件失败。",
      "Failed to add plugin. Please try again.": "添加插件失败。请重试。",
      "Failed to Amend": "修改提交失败",
      "Failed to archive workspace": "归档工作区失败",
      "Failed to continue": "继续操作失败",
      "Failed to copy:": "复制失败：",
      "Failed to create CitC clone workspace": "创建 CitC 克隆工作区失败",
      "Failed to create terminal": "创建终端失败",
      "Failed to create workspace.": "创建工作区失败。",
      "Failed to create worktree": "创建工作树失败",
      "Failed to fork conversation": "派生分支会话失败",
      "Failed to Generate Commit Message": "生成提交信息失败",
      "Failed to mark all as read": "无法全部标记为已读",
      "Failed to print document": "打印文档失败",
      "Failed to print document:": "打印文档失败：",
      "Failed to proceed": "继续执行失败",
      "Failed to Push": "推送失败",
      "Failed to revalidate slash commands:": "重新验证斜杠命令失败：",
      "Failed to start Best of N mode": "启动多候选对决模式失败",
      "Failed to start conversation": "启动会话失败",
      "Fallback Summary Used": "已使用回退摘要",
      "Faster response": "响应更快速",
      "Features": "功能",
      "Fetched network request": "已获取网络请求",
      "Fetched network requests": "已获取网络请求",
      "Fetching network request": "正在获取网络请求",
      "Fetching network requests": "正在获取网络请求",
      "Fewer bugs": "更少缺陷",
      "File attachment": "文件附件",
      "File changed": "已修改文件",
      "File Changed": "已修改文件",
      "File edits": "文件编辑",
      "File explorer": "文件浏览器",
      "File Explorer": "文件资源管理器",
      "File picker": "文件选择器",
      "File reads": "文件读取",
      "Files changed": "已修改文件",
      "Files modified by the agent in this conversation.": "智能体在此会话中修改的文件。",
      "Finalizing transcription...": "正在完成语音转写...",
      "Find in Conversation": "在会话中查找",
      "finished": "已完成",
      "Finished": "已完成",
      "Focus Chat Input": "聚焦对话输入框",
      "Fold code block": "折叠代码块",
      "Folder doesn't exist": "文件夹不存在",
      "Follow-up Messages": "追问消息",
      "for conversations outside of projects.": "用于项目外会话。",
      "For help, visit": "如需帮助，请访问",
      "for quick navigation and control.": "用于快速导航和操作控制。",
      "Forgot context": "遗忘上下文信息",
      "Fork conversation": "派生分支会话",
      "Fork Conversation": "派生分支会话",
      "Fork Environment Notice": "分支派生环境提示",
      "Fork warning": "分支警告",
      "Forked conversation": "分支派生会话",
      "Forked from": "派生自",
      "Found in This Workspace": "在当前工作区中找到",
      "Found references to": "找到相关引用：",
      "Frequency": "执行频率",
      "Frequency Penalty": "频率惩罚度",
      "from AI Studio": "（来自 AI Studio）",
      "Full output written to": "完整输出已写入至",
      "Function Calling": "函数调用支持",
      "Generate a link that lets any Googler load a read-only copy of a conversation. Sharing exports the conversation history to your public x20 folder, so it needs that folder to be readable by others.": "生成一个链接，允许任何 Googler 加载该会话的只读副本。分享会将对话历史导出到您的公共 x20 文件夹，因此需要该文件夹对他人可读。",
      "Generate personalized rules": "生成个性化规则",
      "Generate Share Link": "生成分享链接",
      "Generated media": "生成的媒体内容",
      "Generating Link": "正在生成链接",
      "Generations": "生成记录",
      "Generic Tool": "通用工具",
      "Getting scripts...": "正在获取脚本...",
      "Global Rules": "全局规则",
      "Go": "前往",
      "Go to General settings": "前往通用设置",
      "Go to Home": "返回首页",
      "Good questions": "提问精准得当",
      "good response": "优质回答",
      "Good Response": "优质回复",
      "GOOD RESPONSE": "优质回答",
      "Grasped nuance": "精准把握细节",
      "Group By Project": "按项目分组",
      "Group By Workspace": "按工作区分组",
      "Group name": "分组名称",
      "Hacky/lazy code": "代码粗糙敷衍",
      "Hallucinated": "产生幻觉捏造事实",
      "Headless Mode": "无头模式",
      "Help improve the product by sending anonymous usage data": "通过发送匿名使用数据帮助改进产品",
      "Helpful explanation": "解释清晰有帮助",
      "Hide": "隐藏",
      "Hide details": "隐藏详情",
      "Hide Details": "隐藏详情",
      "Hide sidebar": "隐藏侧边栏",
      "Hide Sidebar": "隐藏侧边栏",
      "Hide side panel": "隐藏侧面板",
      "Hide Side Panel": "隐藏侧面板",
      "High Contrast": "高对比度",
      "Highlight After Accept": "接受建议后高亮显示",
      "Highly independent": "高度自主独立",
      "Hold": "按住",
      "Hooks Management": "钩子管理",
      "Host": "主机地址",
      "HTTP Proxy": "HTTP 代理",
      "HTTPS Proxy": "HTTPS 代理",
      "I prefer an immediate single response to prioritize productivity right now.": "我目前希望优先保证效率，直接获取单个即时回复。",
      "Idle Guard Warning": "空闲守卫警告",
      "If enabled, you can manage your conversations from the companion website.": "启用后，您可以从配套网站管理您的会话。",
      "Ignored Files": "忽略的文件列表",
      "Image Answers": "图片解答",
      "Image preview not available": "图片预览不可用",
      "In a rush": "赶时间",
      "Inactive": "未激活 / 空闲",
      "Included Automatically in google3": "在 google3 中自动包含",
      "Incomplete / Gave up": "半途而废 / 未完成",
      "Info": "提示",
      "Inherit": "继承",
      "Inherit from System": "继承系统主题",
      "Inherit global": "继承全局设置",
      "Inherit global settings": "继承全局设置",
      "Inherit Global Settings": "继承全局设置",
      "Inherited from global": "继承自全局",
      "Inherited from global settings": "继承自全局设置",
      "Inherited from Global Settings": "继承自全局设置",
      "Inherits default settings": "继承默认设置",
      "Inherits General settings": "继承“通用”设置",
      "Inherits General settings.": "继承“通用”设置。",
      "Inherits your \"General\" settings when working in this project": "在此项目中工作时，继承您的“通用”设置",
      "Inherits your “General” settings when working in this project": "在此项目中工作时，继承您的“通用”设置",
      "Inherits your \"General\" settings when working in this project.": "在此项目中工作时，继承您的“通用”设置。",
      "Inherits your “General” settings when working in this project.": "在此项目中工作时，继承您的“通用”设置。",
      "Inherits your default settings": "继承您的默认设置",
      "Inherits your general settings": "继承您的“通用”设置",
      "Inherits your General settings": "继承您的“通用”设置",
      "Inherits your General settings.": "继承您的“通用”设置。",
      "Inline Actions": "内联操作",
      "Inline Diff": "内联对比",
      "Inline Widget": "内联组件",
      "Input required": "需要输入",
      "Insert in terminal": "插入终端",
      "Insert in Terminal": "插入终端",
      "inside of project": "项目内",
      "Inside of Project": "项目内",
      "Inside of workspace": "工作区内",
      "Inside of Workspace": "工作区内",
      "Insiders": "Insiders 体验版",
      "Inspected commit": "已检查提交",
      "Install Antigravity IDE to run and edit your workspace scripts": "安装 Antigravity IDE 以运行和编辑您的工作区脚本",
      "Install Antigravity IDE to run and edit your workspace scripts.": "安装 Antigravity IDE 以运行和编辑您的工作区脚本。",
      "Install IDE": "安装 IDE",
      "Install IDE Extension": "安装 IDE 插件",
      "Installation": "安装",
      "Installed by You": "由您安装",
      "Installed Plugins": "已安装插件",
      "Instruction": "指令",
      "Intent understanding": "意图理解问题",
      "Interface Scale": "界面比例",
      "Interrupt the agent and send immediately": "打断智能体并立即发送",
      "Invalid tool call": "无效的工具调用",
      "It requires": "需要安装",
      "It requires Google Chrome to be installed": "需要安装 Google Chrome 才能运行",
      "It requires Google Chrome to be installed.": "需要安装 Google Chrome 才能运行。",
      "It's a tie": "势均力敌（平局）",
      "JavaScript execution disabled in strict mode": "严格模式下已禁用 JavaScript 执行",
      "JavaScript Result": "JavaScript 执行结果",
      "JSON attachment": "JSON 附件",
      "just now": "刚刚",
      "Just now": "刚刚",
      "Keep Antigravity running in the background": "在后台保持 Antigravity 运行",
      "Keep Changes": "保留修改",
      "Keep computer awake": "保持电脑处于唤醒状态",
      "Keep Computer Awake": "保持电脑处于唤醒状态",
      "Keeps working in this workspace. Nothing is copied.": "继续在当前工作区中工作。不复制任何内容。",
      "Keyboard shortcuts for quick navigation and control": "用于快速导航与控制的键盘快捷键",
      "Kick off work on your computer and continue working with your agents from your phone or another device. Turn on Remote Control in app settings.": "在您的计算机上开启工作，并通过手机或其他设备继续与您的智能体协同。可在应用设置中开启远程控制。",
      "Knowledge": "知识库",
      "Knowledge Generation": "知识生成",
      "Labs": "实验室",
      "Lacked initiative": "缺乏主动性",
      "Laziness": "偷懒敷衍",
      "Learn More": "了解更多",
      "Link": "链接",
      "All Links": "所有链接",
      "Related Links": "相关链接",
      "Useful Links": "常用链接",
      "Shared Links": "共享链接",
      "Learn more about": "了解更多关于",
      "Learn more about Default": "了解“默认”预设的详情",
      "Learn more by visiting our": "欲了解更多信息，请访问我们的",
      "Line Height": "行高",
      "Listed in Your Config": "在您的配置中列出",
      "Load Global Rules": "加载全局规则",
      "Load older messages": "加载更早的消息",
      "Load Project Rules": "加载项目规则",
      "Loading": "加载中",
      "Loading added plugins...": "正在加载已添加的插件...",
      "Loading media...": "正在加载媒体...",
      "Loading subagent...": "正在加载子智能体...",
      "Loading worktrees...": "正在加载工作树...",
      "Loading...": "加载中…",
      "Log": "日志",
      "Log back in": "重新登录",
      "Log Back In": "重新登录",
      "Logged in as": "当前登录身份：",
      "Manage application settings.": "管理应用程序设置。",
      "Manage remote sessions": "管理远程会话",
      "Manage Sidecars": "管理伴随服务",
      "Manage Subscription": "管理订阅",
      "Manifest Changes": "清单更改",
      "Manual": "手动",
      "Manually Captured": "手动捕获",
      "Manually customize individual settings": "手动自定义各项设置",
      "Manually Rejected": "手动拒绝",
      "Mark 1 conversation as read": "将 1 个会话标记为已读",
      "Mark 1 conversation as read.": "将 1 个会话标记为已读。",
      "Mark all as read": "全部标记为已读",
      "Mark as read": "标记为已读",
      "Mark as unread": "标记为未读",
      "mark read": "标记为已读",
      "MARK READ": "标记为已读",
      "mark unread": "标记为未读",
      "MARK UNREAD": "标记为未读",
      "Match case": "区分大小写",
      "Match whole word": "全字匹配",
      "Max Autonomy": "最大自主性",
      "Max Output Tokens": "最大输出 Token 数",
      "Maximize pane": "最大化面板",
      "Mcp Tools": "MCP 工具",
      "Media Files": "媒体文件",
      "Memory": "内存",
      "Mention": "提及",
      "Mention Page": "引用页面",
      "Merge Conflict": "合并冲突",
      "Mermaid diagram": "Mermaid 流程图",
      "Message Delivery": "消息传递策略",
      "Minimize Pane": "最小化面板",
      "Minimize side question": "最小化旁路提问",
      "Misunderstood": "误解用户意图",
      "Model Summarization Failed": "模型摘要生成失败",
      "Modes": "模式",
      "More accurate": "更准确",
      "More Actions": "更多操作",
      "More comprehensive": "更全面详尽",
      "More creative": "更有创意",
      "More info": "更多信息",
      "More Info": "更多信息",
      "More Options": "更多选项",
      "Move to Group": "移动到分组",
      "Move to group": "移动到分组",
      "move to group": "移动到分组",
      "Move to New Group": "移动到新分组",
      "Moved Mouse in Browser": "已在浏览器中移动鼠标",
      "Moving Mouse in Browser": "正在浏览器中移动鼠标",
      "Navigate to": "导航至",
      "Needs attention": "需要关注",
      "Never": "从不",
      "Never Proceed Automatically": "从不自动继续",
      "Never run": "从未运行",
      "New": "新建",
      "New Chat": "新建对话",
      "New conversation": "新建会话",
      "New conversation in project": "在项目中新建会话",
      "New conversation in workspace": "在工作区中新建会话",
      "New Conversation in Workspace": "在工作区中新建会话",
      "New Group": "新建分组",
      "New tab": "新标签页",
      "New terminal": "新建终端",
      "New Workspace": "新建工作区",
      "New worktree": "新建工作树",
      "Next Change": "下一处变更",
      "Next side question": "下一个旁路提问",
      "Next Suggestion": "下一项建议",
      "Nickname": "昵称",
      "Nightly": "开发版 (Nightly)",
      "No answer provided": "未提供回答",
      "No Answer Provided": "未提供回答",
      "No active terminals. Click + to create one.": "暂无活跃终端，点击 + 创建一个新终端。",
      "No agents running": "无正在运行的智能体",
      "No automations": "暂无自动化任务",
      "No automations configured": "尚未配置任何自动化任务",
      "No automations.": "暂无自动化任务。",
      "No browser pages open": "当前未打开任何浏览器页面",
      "No content available for this resource": "此资源暂无可用内容",
      "No documents": "暂无文档",
      "No environments found": "未找到环境",
      "No files changed": "未修改任何文件",
      "No files changed.": "未修改任何文件。",
      "No folder selected": "未选择文件夹",
      "No folders added yet": "暂未添加任何文件夹",
      "No groups yet": "暂无分组",
      "No Javascript Result Output": "无 JavaScript 结果输出",
      "No matching flags": "无匹配的实验特性标记",
      "No previous worktrees": "暂无历史工作树",
      "no project": "无项目关联",
      "NO PROJECT": "无项目关联",
      "No project folders added yet": "暂未添加任何项目文件夹",
      "No project folders added yet.": "暂未添加任何项目文件夹。",
      "No projects yet": "暂无项目",
      "No Proxy": "不使用代理",
      "No Results": "无结果",
      "No results found.": "未找到结果。",
      "No skills used": "未使用任何技能",
      "No skills used.": "未使用任何技能。",
      "No Subtitle": "无副标题",
      "No workspaces open.": "当前未打开任何工作区。",
      "Non-technical": "非技术模式",
      "Not configured": "未配置",
      "Not Found": "未找到",
      "Not running": "未运行",
      "Not signed in": "未登录",
      "Not suitable for Best-of-N": "不适用于多选最优模式",
      "Number of responses": "回复方案数量",
      "of the customization budget is available": "的自定义扩展预算可用",
      "of the customization budget is available.": "的自定义扩展预算可用。",
      "Only unread": "仅未读",
      "Open Antigravity": "打开 Antigravity",
      "Open Commit Graph": "打开提交历史图",
      "Open Folder (Interactive)": "打开文件夹（交互式）",
      "Open full view": "打开完整视图",
      "Open IDE": "打开 IDE",
      "Open in Antigravity IDE": "在 Antigravity IDE 中打开",
      "Open in Code Search": "在代码搜索中打开",
      "Open in File Explorer": "在文件资源管理器中打开",
      "Open in new tab": "在新标签页中打开",
      "Open in New Tab": "在新标签页中打开",
      "Open in new window": "在新窗口中打开",
      "Open in Tab": "在标签页中打开",
      "Open Log Directory": "打开日志保存目录",
      "Open search in external browser": "在外部浏览器中打开搜索",
      "Open settings menu": "打开设置菜单",
      "Open side-by-side view": "打开并排视图",
      "Open sidebar": "打开侧边栏",
      "Open Sidebar": "打开侧边栏",
      "Open side panel": "打开侧面板",
      "Open Side Panel": "打开侧面板",
      "Open Source Code": "打开源代码",
      "Open System Browser": "打开系统浏览器",
      "Open URL": "打开 URL",
      "Open Workspace": "打开工作区",
      "Open Workspace Selector": "打开工作区选择器",
      "Opened URL in Browser": "已在浏览器中打开 URL",
      "Opening URL in Browser": "正在浏览器中打开 URL",
      "Opt-out": "退出体验",
      "Options": "选项",
      "or copy link": "或复制链接",
      "or copy link.": "或复制链接。",
      "Organization ID": "组织 ID",
      "Other reason": "其他原因",
      "Other sign-in options": "其他登录选项",
      "outside of project": "项目外",
      "OUTSIDE OF PROJECT": "项目外",
      "outside of projects": "项目外",
      "outside of projects.": "项目外。",
      "Outside of workspace": "工作区外",
      "Outside of Workspace": "工作区外",
      "Overfixated": "过度钻牛角尖",
      "Override feature environment": "替换特性环境",
      "Override global settings": "覆盖全局设置",
      "Override Global Settings": "覆盖全局设置",
      "overview": "概览",
      "Overview Button": "概览按钮",
      "Overview button": "概览按钮",
      "overview button": "概览按钮",
      "Overview panel": "概览面板",
      "overview panel": "概览面板",
      "Overwrite if exists": "若存在则覆盖",
      "Page contents": "页面内容",
      "Panel": "面板",
      "Paste plain text": "粘贴为纯文本",
      "Paste Plain Text": "粘贴为纯文本",
      "paste plain text": "粘贴为纯文本",
      "Paste code here": "在此处粘贴代码",
      "Pattern": "模式",
      "Pause queue": "暂停队列",
      "PDF attachment": "PDF 附件",
      "Pending": "等待中",
      "Permanently delete this project": "永久删除此项目",
      "Permanently delete this project.": "永久删除此项目。",
      "Pick a winner": "评选优胜方案",
      "Pick a Winner": "评选优胜方案",
      "Pie chart must contain at least one positive data slice": "饼图必须包含至少一个正数值数据切片",
      "pin": "置顶",
      "PIN": "置顶",
      "Pin Conversation": "置顶会话",
      "Pin this conversation": "置顶此会话",
      "Planning": "正在规划",
      "Planning Mode": "规划模式",
      "Playback available": "回放已就绪",
      "Please select a winner": "请选择一个优胜方案",
      "Please sign in using the Antigravity sidebar panel to view this page.": "请使用 Antigravity 侧边栏面板登录以查看此页面。",
      "Please verify your account, then sign in again to continue. Learn more by visiting our": "请先验证您的账号，然后重新登录以继续。欲了解更多信息，请访问我们的",
      "plugin": "插件",
      "Plugin is disabled": "插件已禁用",
      "Plugin Manager": "插件管理器",
      "Port": "端口",
      "Post-Tool Execution Hook": "工具执行后钩子",
      "Pre-Tool Execution Hook": "工具执行前钩子",
      "Preferences": "首选项",
      "Presence Penalty": "存在惩罚度",
      "Press Alt+Enter to queue": "按 Alt+Enter 排队",
      "Press Enter to send": "按 Enter 发送",
      "Press Shift+Enter for new line": "按 Shift+Enter 换行",
      "Previous Change": "上一处变更",
      "Previous side question": "上一个旁路提问",
      "Previous Suggestion": "上一项建议",
      "Previous toast": "上一条通知提示",
      "Proactive solution": "主动提供解决方案",
      "Problems": "问题",
      "Proceed Anyway": "仍然继续",
      "Processing": "处理中",
      "Product Skin": "产品界面风格",
      "Project + worktree": "项目 + 工作树",
      "Project + Worktree": "项目 + 工作树",
      "Project ID": "项目 ID",
      "Project Root": "项目根目录",
      "Project Rules": "项目规则",
      "Prompt for approval before running browser scripts": "在运行浏览器脚本前提示以征得批准",
      "Prompt too simple": "提示词过于简单",
      "Provide feedback": "提供反馈",
      "Proxy": "代理",
      "Proxy Configuration": "代理网络配置",
      "Proxy Settings": "代理设置",
      "Python Script": "Python 脚本",
      "Quality": "完成质量",
      "Questions": "问题",
      "Queue Delivery": "排队消息发送",
      "Queue for Next Turn": "排队至下一轮",
      "Queue message": "排队消息",
      "Queue messages": "排队消息",
      "Queue until after the current turn": "排队等待，直至当前轮次结束",
      "Queued message": "排队中的消息",
      "Queued message deleted": "已删除排队中的消息",
      "Queued Messages Behavior": "排队消息处理行为",
      "quick start": "快速入门",
      "Quit": "退出",
      "Quit Antigravity": "退出 Antigravity",
      "Quote Selection": "引用选中文本",
      "Ran": "已运行",
      "Ran command": "已运行命令",
      "Rate Limit": "速率限制",
      "Rate Limits": "速率限制",
      "Read Browser Page in Browser": "已读取浏览器页面",
      "Read URL": "读取 URL",
      "Read URL content?": "是否读取 URL 内容？",
      "Read URL rejected": "已拒绝读取 URL",
      "Read-Only Paths": "只读路径列表",
      "Read-Write Paths": "读写路径列表",
      "Reading": "正在读取",
      "Reading Browser Page in Browser": "正在读取浏览器页面",
      "Ready": "就绪",
      "Reason for opting out": "退出原因",
      "Receive product updates, tips, and promotions from Google Antigravity via email.": "通过电子邮件接收来自 Google Antigravity 的产品更新、使用技巧与促销信息。",
      "Recent Workspaces": "最近工作区",
      "Recommended": "推荐",
      "Reconnecting": "正在重新连接",
      "Recording": "录音中",
      "Redo": "重做",
      "Refresh customizations": "刷新自定义项",
      "Refresh gcert credentials": "刷新 gcert 凭据",
      "Refresh gcert Credentials": "刷新 gcert 凭据",
      "Refresh Skills": "刷新技能",
      "Refreshed Browser page": "已刷新浏览器页面",
      "Refreshed credentials for all automations.": "已刷新所有自动化的凭据。",
      "Refreshing Browser page": "正在刷新浏览器页面",
      "Reject Changes": "拒绝更改",
      "Reject Step": "拒绝此步骤",
      "Reject Suggestion": "拒绝建议",
      "Relaxed": "宽松",
      "Release Notes": "发行说明",
      "Reload app": "重新加载应用",
      "Reload Skills": "重新加载技能库",
      "Reload Window": "重新加载窗口",
      "Remaining": "剩余",
      "Remote Control, or": "远程控制，或",
      "Remote Control, or ": "远程控制，或 ",
      "Remote Debugging Port": "远程调试端口",
      "Remote session": "远程会话",
      "Remote sessions": "远程会话列表",
      "Remove from Group": "从分组中移除",
      "Remove From Split": "从分屏中移除",
      "Removing...": "正在移除...",
      "Rename Conversation": "重命名会话",
      "Rename Terminal": "重命名终端",
      "Rename This Conversation": "重命名此会话",
      "Rendering playback": "正在渲染回放",
      "Replace With New": "替换为新会话",
      "Replace with new": "替换为新会话",
      "Report an Issue": "报告问题",
      "Report Issue": "报告问题",
      "Requested changes": "请求修改",
      "Require Confirmation for Commands": "执行命令时需要用户确认",
      "requires Google Chrome to be installed": "需要安装 Google Chrome 才能运行",
      "requires Google Chrome to be installed.": "需要安装 Google Chrome 才能运行。",
      "Reset All Settings": "重置所有设置至默认值",
      "Reset to preset": "重置为预设",
      "Reset zoom": "重置缩放",
      "Resets in 2h 35m": "2 小时 35 分钟后重置",
      "Resets in 2h 35m.": "2 小时 35 分钟后重置。",
      "Resets in 4d 13h": "4 天 13 小时后重置",
      "Resets in 4d 13h.": "4 天 13 小时后重置。",
      "Resets in less than a minute": "不到 1 分钟后重置",
      "Resets in less than a minute.": "不到 1 分钟后重置。",
      "Resets soon": "即将重置",
      "Resets soon.": "即将重置。",
      "Resize side question panel": "调整旁路提问面板大小",
      "Resize terminal panes": "调整终端面板大小",
      "Resized Browser window": "已调整浏览器窗口大小",
      "Resizing Browser window": "正在调整浏览器窗口大小",
      "Response A": "回答 A",
      "Response A was better": "回答 A 表现更优",
      "Response B": "回答 B",
      "Response B was better": "回答 B 表现更优",
      "Restart Main Language Server": "重启主语言服务",
      "Restart Sidecar": "重启伴随服务",
      "Restart to apply update": "重启以应用更新",
      "Restart to apply updates": "重启以应用更新",
      "Restore Defaults": "恢复默认设置",
      "Restore pane": "还原面板",
      "Restore split view": "恢复分栏视图",
      "Resume": "恢复",
      "Resume queue": "恢复队列",
      "Retrieved Browser Pages": "已获取浏览器页面列表",
      "Retrieved Console Logs from Browser": "已从浏览器获取控制台日志",
      "Retrieving Browser Pages": "正在获取浏览器页面列表",
      "Retrieving Console Logs from Browser": "正在从浏览器获取控制台日志",
      "Retry Connection": "重试连接",
      "Revert and redo turn, best of N:": "撤回并重做本轮（多候选对决 Best-of-N）：",
      "Revert Changes": "撤回修改",
      "Revoke": "撤销",
      "Rewinds the conversation only. Files in this workspace stay as they are now.": "仅回退会话。此工作区中的文件将保持当前状态。",
      "Rule Files": "规则文件",
      "Rule Priority": "规则优先级",
      "Run and Debug": "运行与调试",
      "run as Flash": "均以 Flash 模型运行",
      "run as Flash.": "均以 Flash 模型运行。",
      "Run automation": "运行自动化",
      "Run Automation": "运行自动化",
      "Run command": "运行命令",
      "Run in a new worktree": "在新建工作树 (Worktree) 中运行",
      "Run in background": "在后台保持运行",
      "Run in Background": "在后台保持运行",
      "Run in Isolated Environment": "在隔离环境中运行",
      "Run in your current workspace": "在当前工作区中运行",
      "s run as Flash": "均以 Flash 模型运行",
      "s run as Flash.": "均以 Flash 模型运行。",
      "Save All": "全部保存",
      "Save Automation": "保存自动化",
      "Saving...": "正在保存...",
      "Scan the code to open this device in": "扫描二维码在此设备中打开",
      "Scan the code to open this device in ": "扫描二维码在此设备中打开 ",
      "Scan the code to open this device in Remote Control, or ": "扫描二维码在远程控制中打开此设备，或 ",
      "Scan the code to open this device in Remote Control, or copy link.": "扫描二维码在远程控制中打开此设备，或复制链接。",
      "Screen Recording": "屏幕录制",
      "Screenshot": "截图",
      "Scroll to bottom": "滚动至底部",
      "Scrolled down in Browser": "已在浏览器中向下滚动",
      "Scrolled in Browser": "已在浏览器中滚动页面",
      "Scrolled up in Browser": "已在浏览器中向上滚动",
      "Scrolling down in Browser": "正在浏览器中向下滚动",
      "Scrolling in Browser": "正在浏览器中滚动页面",
      "Scrolling up in Browser": "正在浏览器中向上滚动",
      "Search across files...": "跨文件搜索...",
      "Search by name or Cascade ID...": "按名称或级联会话 ID 搜索...",
      "Search conversations": "搜索会话",
      "Search conversations based on their contents": "基于内容搜索会话",
      "Search conversations based on their contents.": "基于内容搜索会话。",
      "Search file contents": "搜索文件内容",
      "Search file contents...": "搜索文件内容...",
      "Search for content to open": "搜索要打开的内容",
      "Search is still indexing your conversations, so results may be incomplete": "搜索服务仍在为您的对话建立索引，结果可能不完整",
      "Search is still indexing your conversations, so results may be incomplete.": "搜索服务仍在为您的对话建立索引，结果可能不完整。",
      "Search past workspaces...": "搜索历史工作区...",
      "Search past worktrees...": "搜索历史工作树...",
      "Search results": "搜索结果",
      "Search tabs, files, plugins, subagents, artifacts, tasks...": "搜索标签页、文件、插件、子智能体、产物文档、任务...",
      "Search tabs, files, subagents, artifacts, tasks...": "搜索标签页、文件、子智能体、产物、任务...",
      "Search workspaces...": "搜索工作区...",
      "Searched": "已搜索",
      "Searched files": "已搜索文件",
      "Searched for files": "已搜索文件",
      "Searching": "正在搜索",
      "Section header:": "章节标题：",
      "Section": "分区",
      "Sections": "分区",
      "See All": "查看全部",
      "Select": "选择",
      "Select a winner to continue": "选择一个优胜方案以继续",
      "Select Agent": "选择智能体",
      "Select an option": "选择一个选项",
      "Select Day": "选择日期",
      "Select Default Profile": "选择默认配置文件",
      "Select Hour": "选择时间",
      "Select light, dark, or inherit system settings.": "选择浅色、深色或跟随系统设置。",
      "Select modes": "选择模式",
      "select project": "选择项目",
      "Select Project to associate": "选择要关联的项目",
      "Select text in the artifact to add a comment": "在产物中选择文本以添加评论",
      "Select winner": "选择优胜方案",
      "Select Winner": "选择优胜方案",
      "Select workspace": "选择工作区",
      "Select Workspace": "选择工作区",
      "Select workspace...": "选择工作区...",
      "Select Worktree": "选择工作树",
      "Select your license": "选择您的许可证",
      "Selection": "选择",
      "Semantic searched": "已完成语义搜索",
      "Semantic searching": "正在执行语义搜索",
      "Send command input?": "是否发送命令输入？",
      "Send feedback": "发送反馈",
      "Send immediately": "立即发送",
      "Send Message": "发送消息",
      "Send message immediately": "立即发送消息",
      "Send next message in queue": "发送队列中的下一条消息",
      "send now": "立即发送",
      "Send now": "立即发送",
      "Send Now": "立即发送",
      "SEND NOW": "立即发送",
      "Sending transcribed message...": "正在发送转写消息...",
      "Sends after agent": "智能体结束后发送",
      "Sends after agent finishes": "智能体结束后发送",
      "sends after agent finishes working": "智能体结束工作后发送",
      "Sends after agent finishes working": "智能体结束工作后发送",
      "Server": "服务器",
      "Session Summary": "会话摘要",
      "Set API Key": "设置 API 密钥",
      "Setup may take over 5 minutes. Please keep this screen open during setup.": "设置可能需要 5 分钟以上，请在设置期间保持此屏幕打开。",
      "Setup Script": "项目初始化脚本",
      "Share": "分享",
      "share": "分享",
      "Shares this repository, with a working copy of its own. Uncommitted changes stay behind.": "共享此代码仓库，并拥有自己的工作副本。未提交的更改将保留在原处。",
      "Sharing this conversation will export its history. Anyone with the link will be able to load and view it.": "分享此会话将导出其历史记录。任何拥有链接的人都可以加载和查看。",
      "Shift+Enter Queues after the turn": "Shift+Enter 轮次结束后进入排队",
      "Shift+Enter Sends immediately": "Shift+Enter 立即发送",
      "Show": "显示",
      "Show All": "显示全部",
      "Show All Commands": "显示所有命令面板",
      "Show details": "显示详情",
      "Show Details": "显示详情",
      "Show Diff": "显示差异对比",
      "Show fewer resources": "收起部分资源",
      "Show in Explorer": "在文件资源管理器中显示",
      "Show JavaScript Result": "显示 JavaScript 结果",
      "Show Less": "收起",
      "Show Line Numbers": "显示行号",
      "Show More": "显示更多",
      "Show more results": "显示更多结果",
      "Show settings anyway": "仍然显示设置",
      "Show sidebar": "显示侧边栏",
      "Show side panel": "显示侧面板",
      "Show Side Panel": "显示侧面板",
      "Side by Side Diff": "并排对比",
      "Sidebar grouped by project": "侧边栏已按项目分组",
      "Sidebar grouped by workspace": "侧边栏已按工作区分组",
      "Sidebar on Left": "侧边栏靠左",
      "Sidebar on Right": "侧边栏靠右",
      "Sidebar Position": "侧边栏位置",
      "Sidecar Logs": "伴随服务日志",
      "Sidecar Port": "伴随服务端口",
      "Sidecar Services": "伴随服务管理",
      "Sidecars": "伴随服务",
      "Sign in": "登录",
      "Sign in again": "重新登录",
      "Sign in with a different account": "使用其他账号登录",
      "Sign in with business account": "使用企业账号登录",
      "Sign Out": "退出登录",
      "Signed in as": "当前登录身份：",
      "Signing in...": "登录中...",
      "Signing Out...": "正在退出登录...",
      "Simplified interface without developer tooling.": "无开发者工具的简化界面。",
      "Simulated Key Press in Browser": "已在浏览器中模拟按键",
      "Simulating Key Press in Browser": "正在浏览器中模拟按键",
      "Skill Directory": "技能目录",
      "Skill Parameters": "技能参数",
      "Skill used": "已使用技能",
      "Skill Used": "已使用技能",
      "Skills & rules settings": "技能与规则设置",
      "Skills and Rules Settings": "技能与规则设置",
      "Skills Management": "技能管理",
      "Skills used": "已使用技能",
      "Skin": "界面风格",
      "Skip survey": "跳过问卷",
      "Skip Survey": "跳过问卷",
      "Skipping...": "正在跳过...",
      "Smooth Scrolling": "平滑滚动",
      "Some older conversations are not searchable. Clear up large conversations to remediate.": "部分较早的会话无法被搜索。清理体积较大的会话可解决此问题。",
      "Something went wrong.": "出错了。",
      "Sort": "排序",
      "Sort conversations": "会话排序",
      "Sort projects": "项目排序",
      "Sort Workspaces": "工作区排序",
      "Sort workspaces": "工作区排序",
      "Split Diff": "分屏差异",
      "Split Left": "向左拆分",
      "Split Up": "向上拆分",
      "Stable": "稳定版",
      "Staged index changes and working tree changes.": "暂存区索引更改与工作区更改。",
      "Stale info": "信息陈旧过时",
      "Standalone Conversations": "独立会话",
      "Standalone terminals": "独立终端",
      "Start battle mode": "开启对决模式",
      "Start Battle Mode": "开启对决模式",
      "Start Sidecar": "启动伴随服务",
      "Status Bar": "状态栏",
      "Status Bar Visibility": "状态栏可见性",
      "steps to reproduce": "重现步骤",
      "Steps to reproduce": "重现步骤",
      "Steps To Reproduce": "重现步骤",
      "Stop automation": "停止自动化",
      "Stop Automation": "停止自动化",
      "Stop execution": "停止执行",
      "Stop Generating": "停止生成",
      "Stop Generation": "停止生成",
      "Stop recording": "停止录制",
      "Stop Sequences": "停止序列",
      "Stop Sidecar": "停止伴随服务",
      "Stop subagent": "停止子智能体",
      "Stopped after": "停止于",
      "Storage": "存储空间",
      "Streaming": "流式输出",
      "Streaming Generation": "正在流式生成",
      "Subagent Conversation": "子智能体会话",
      "Submit Appeal": "提交申诉",
      "Submit feedback": "提交反馈",
      "Submitted": "已提交",
      "Success": "成功",
      "Success, Continuing...": "认证成功，正在继续...",
      "Suggestions": "建议",
      "Suspend": "暂停",
      "Switch Account": "切换账户",
      "Switch IDE Workspace": "切换 IDE 工作区",
      "System Instructions": "系统指令",
      "Tab Speed": "标签切换速度",
      "Table of contents": "目录大纲",
      "Taking longer than usual to load": "加载耗时比平时更长",
      "Taking Screenshot": "正在截图",
      "Telemetry & Analytics": "遥测与分析",
      "Tell us more about your choice": "详细说明您的选择",
      "Tell us more about your choice (optional)": "详细说明您的选择（可选）",
      "Temperature": "采样温度",
      "Terminal commands": "终端命令",
      "Terminal commands the agent can execute in this workspace.": "智能体可在此工作区中执行的终端命令。",
      "Terminal: Add to Chat": "终端：添加到对话",
      "Test failed": "测试失败",
      "Testing": "正在测试",
      "Text attachment": "文本附件",
      "Thank you for your feedback": "感谢您的反馈",
      "Thank you for your feedback!": "感谢您的反馈！",
      "Thanks for helping make Gemini better! This is a critical part of evaluating and improving our models.": "感谢您帮助我们让 Gemini 变得更好！这是评估与改进模型的关键环节。",
      "The agent has encountered an internal error.": "智能体遇到了内部错误。",
      "The agent works with autonomy-enhancing features and does not ask questions or request new permissions.": "智能体将启用自主增强特性运行，期间不会向您提问或请求新权限。",
      "The browser subagent can be invoked by typing /browser in the conversation input box.": "可在会话输入框中输入 /browser 来调用浏览器子智能体。",
      "The conversation was compacted to fit within the context window.": "会话已被压缩以适应上下文窗口。",
      "The current trigger rate is too high.": "当前触发频率过高。",
      "the customization budget is available": "自定义扩展预算可用",
      "the customization budget is available.": "自定义扩展预算可用。",
      "The full developer experience.": "完整开发者体验。",
      "The Google3 project is deprecated": "Google3 项目已弃用",
      "The server returned no conversation to fork into": "服务器未返回可供分支的对话",
      "The server returned no conversation to fork into.": "服务器未返回可供分支的对话。",
      "Thinking": "深度思考中",
      "Thinking Budget": "思考预算",
      "Thinking Budget (Tokens)": "思考预算 (Token 数)",
      "Thinking for": "正在思考",
      "Thinking Process": "思考流程",
      "This action cannot be undone.": "此操作不可撤销。",
      "This cannot be undone.": "此操作无法撤销。",
      "This conversation grew too large, so the history before this point may be missing or incomplete.": "此会话体积过大，因此该节点之前的历史记录可能缺失或不完整。",
      "This Google Cloud project is not supported. Input a different project, or sign in with another account.": "不支持此 Google Cloud 项目。请输入其他项目，或使用其他账号登录。",
      "This is very dangerous and we do not recommend doing this": "这非常危险，我们不建议这样做",
      "This is very dangerous and we do not recommend doing this.": "这非常危险，我们不建议这样做。",
      "This plugin provides a specialized suite of skills for data engineers and database practitioners working on Google Cloud. It acts as an expert assistant, allowing you to easily interact with your database, analyze your data, and optimize your database workload.": "此插件为在 Google Cloud 上工作的数据工程师和数据库从业者提供专业技能套件。它充当专家助手，让您轻松与数据库交互、分析数据并优化数据库工作负载。",
      "This prompt is straightforward and does not need alternative comparisons.": "此提示词非常简单直接，无需多方案对比。",
      "This request is not well-suited for parallel Best-of-N generation.": "此请求不适合使用并行多候选对决 (Best-of-N) 生成。",
      "Thorough research": "调研深入全面",
      "Thorough testing": "测试全面彻底",
      "Thought": "思考",
      "Tie": "平局",
      "Time to First Token (TTFT)": "首 Token 响应时间 (TTFT)",
      "Timed": "已计时",
      "Timed out": "已超时",
      "Timed out waiting for the update to be installed.": "等待安装更新超时。",
      "Timed out waiting for the updated instance to load.": "等待更新后的实例加载超时。",
      "Timeout": "超时",
      "Timer expired": "定时器已到期",
      "timer has expired": "定时器已到期",
      "Timer has expired": "定时器已到期",
      "Tip: Complex tasks get better results with multiple responses.": "提示：复杂任务通过多方案对比可获得更佳结果。",
      "to add to Agent": "以添加到智能体",
      "to be installed": "才能运行",
      "to be installed.": "才能运行。",
      "to have the agent generate a plan.": "以让智能体生成计划。",
      "to upload": "以上传",
      "To use browser tools, you need to enable remote debugging:": "要使用浏览器工具，您需要启用远程调试：",
      "today": "今天",
      "Today": "今天",
      "Toggle": "切换",
      "Toggle Artifacts": "切换产物面板显示",
      "Toggle auxiliary pane": "切换辅助面板",
      "Toggle maximize auxiliary pane": "切换辅助面板最大化",
      "Toggle Developer Tools": "切换开发者工具",
      "Toggle File Viewer": "切换文件查看器",
      "Toggle Full Screen": "切换全屏",
      "Toggle overview panel": "切换概览面板",
      "Toggle side panel": "切换侧面板",
      "Toggle sidebar": "切换侧边栏",
      "Tokens": "Token 统计",
      "Tokens Used": "已用 Token",
      "Too many surveys": "问卷调查过多",
      "Took Screenshot": "已截图",
      "Tool Call Generation": "正在生成工具调用",
      "Tool Execution": "工具执行中",
      "Top P Sampling": "Top P 采样值",
      "Trigger multiple response variants from the same prompt.": "针对同一提示词触发生成多个候选回复方案。",
      "Troubleshoot": "故障排查",
      "Try again": "重试",
      "Try out early-stage features before they ship. These may change or be removed at any time.": "在正式发布前尝试早期功能。这些功能可能随时更改或移除。",
      "Type / and select plan to have the agent generate a plan.": "输入 / 并选择 plan 以让智能体生成计划。",
      "Type to search for code across your workspace.": "输入内容以在工作区中搜索代码。",
      "Typed into Browser": "已在浏览器中输入文本",
      "Typing into Browser": "正在浏览器中输入文本",
      "Under-researched": "调研不够深入",
      "Undercommunicated": "沟通说明不足",
      "Understanding Intent": "意图理解",
      "Undo restores your entire workspace to its state at this point.": "撤销会将整个工作区恢复到此节点的状态。",
      "Undo To Here": "撤销到此处",
      "Unfold code block": "展开代码块",
      "Unified Diff": "统一差异",
      "Unknown Workspace": "未知工作区",
      "Unnamed": "未命名",
      "Unnamed resource": "未命名资源",
      "Unnamed rule": "未命名规则",
      "unpin": "取消置顶",
      "UNPIN": "取消置顶",
      "Unpin Conversation": "取消置顶会话",
      "Unpin this conversation": "取消置顶此会话",
      "Unstaged Changes": "未暂存的更改",
      "Update Anyway": "仍然更新",
      "Update Channel": "更新通道",
      "Updated sidebar grouping": "已更新侧边栏分组",
      "Upload": "上传",
      "upload": "上传",
      "uploads": "上传内容",
      "Use full Git clones for Best of N": "Best of N 使用完整 Git 克隆",
      "Use full VCS clones for Best of N": "Best of N 使用完整 VCS 克隆",
      "Use regular expression": "使用正则表达式",
      "Used context well": "善用上下文信息",
      "Used tool": "已使用工具",
      "User Global Rules": "用户全局规则",
      "User Intent": "用户意图",
      "User Prompt Hook": "用户提示词钩子",
      "Using this option will attempt to revert all changes in this turn and redo the turn using N parallel trajectories. This will discard any changes made in this turn in order to redo it.": "使用此选项将尝试撤回本轮中的所有更改，并使用 N 条并行轨迹重新执行本轮。为完成重做，本轮已产生的所有更改将被丢弃。",
      "Validate": "验证",
      "Variables": "变量",
      "Verify API Connection": "验证 API 连接",
      "View child subagents": "查看下级子智能体",
      "View comments": "查看评论",
      "View Inline Diff": "行内对比",
      "View Log File": "查看日志文件",
      "View Release Notes": "查看发行说明",
      "View Unified Diff": "统一对比",
      "view usage": "查看用量明细",
      "View usage": "查看用量明细",
      "View Usage Details": "查看用量详情",
      "Viewed": "已查看",
      "Vision Support": "视觉多模态支持",
      "Waiting": "等待中",
      "Waiting for user input": "正在等待用户输入",
      "Warning": "警告",
      "We apologize for the inconvenience. Please try again later.": "给您带来不便，我们深表歉意。请稍后重试。",
      "Web Preview": "网页预览",
      "Weekdays": "工作日",
      "Weekends": "周末",
      "Welcome back!": "欢迎回来！",
      "Welcome to": "欢迎使用",
      "What counts as a document": "哪些内容计为文档",
      "What did you like about this response?": "您喜欢这条回复的哪些方面？",
      "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "开启后，Antigravity 将收集使用数据以帮助 Google 提升性能与产品功能。",
      "when working in this project": "在此项目中工作时",
      "When working in this project": "在此项目中工作时",
      "when working in this project.": "在此项目中工作时。",
      "When working in this project.": "在此项目中工作时。",
      "Why are you opting out of auto-triggered Best-of-N?": "您为什么退出自动触发的多候选对决 (Best-of-N)？",
      "Why are you opting out?": "您为什么选择退出？",
      "Why did you choose this winner?": "您为什么选择此优胜方案？",
      "Why did you prefer this response?": "您为什么更青睐此回答？",
      "Window Controls": "窗口控制按钮",
      "Winner": "优胜方案",
      "Winner survey": "优胜方案评选调查",
      "Winner Survey": "优胜方案评选调查",
      "Word Wrap": "自动换行",
      "Working Changes": "工作区变更",
      "Working Directory:": "工作目录：",
      "Working...": "正在运行...",
      "Workspace + Worktree": "工作区 + 工作树",
      "Workspace Actions": "工作区操作",
      "Workspace archived successfully": "工作区已成功归档",
      "Workspace CL Status": "工作区 CL 状态",
      "Workspace File Explorer": "工作区文件资源管理器",
      "Workspace Name": "工作区名称",
      "Workspace name can only contain letters, numbers, underscores, and dashes": "工作区名称只能包含字母、数字、下划线和横线",
      "Workspace Rules": "工作区规则",
      "Workspace Settings": "工作区专属设置",
      "Workspace setup warning": "工作区设置警告",
      "Workspace URI query parameter": "工作区 URI 查询参数",
      "Workspaces": "工作区列表",
      "Workspaces are not available for this project": "此项目不支持工作区",
      "Worktrees are a git feature. This folder is shared as is.": "工作树 (Worktrees) 是一项 Git 特性。此文件夹将按原样共享。",
      "Worktrees are not available for this project": "此项目不支持工作树 (Worktrees)",
      "Write a comment...": "撰写评论...",
      "write-in": "自行填写",
      " (write-in)": " (自行填写)",
      "yesterday": "昨天",
      "Yesterday": "昨天",
      "You are on the latest version": "您当前已是最新版本",
      "You cannot modify Remote Control settings from Remote Control. Please modify these settings on your local application.": "您无法在远程控制端修改远程控制设置。请在本地客户端应用中修改这些设置。",
      "You cannot sign out from Remote Control. Please sign out on your local application.": "您无法在远程控制端退出登录。请在本地客户端应用中退出登录。",
      "You've reached the maximum number of turns for this battle. End battle mode to continue.": "您已达到本次对决的最大轮次上限。请结束对决模式以继续。",
      "Your Plan: Google AI Pro": "当前方案：Google AI Pro",
      "Your session has expired. Please log back in to continue.": "您的会话已过期。请重新登录以继续。",
      "No commits to pull": "无待拉取的提交",
      "Ignore Whitespace Changes": "忽略空白字符更改",
      "Ignore Whitespace": "忽略空白字符",
      "Send message (Enter)": "发送消息 (Enter)",
      "Send message Return": "发送消息 Return",
      "Send message (Return)": "发送消息 (Return)",
      "Send message Ctrl+Enter": "发送消息 Ctrl+Enter",
      "Send message (Ctrl+Enter)": "发送消息 (Ctrl+Enter)",
      "Send message Cmd+Enter": "发送消息 Cmd+Enter",
      "Send message (Cmd+Enter)": "发送消息 (Cmd+Enter)",
      "Send Message Enter": "发送消息 Enter",
      "Send Message (Enter)": "发送消息 (Enter)",
      "Send Message Return": "发送消息 Return",
      "Send Message (Return)": "发送消息 (Return)",
      "Send Message Ctrl+Enter": "发送消息 Ctrl+Enter",
      "Send Message (Ctrl+Enter)": "发送消息 (Ctrl+Enter)",
      "Send Message Cmd+Enter": "发送消息 Cmd+Enter",
      "Send Message (Cmd+Enter)": "发送消息 (Cmd+Enter)",
      "All changes since the branch point": "自原分支分叉点以来的全部更改",
      "True changes vs the parent workspace": "相对于父工作区的实际更改",
      "Playback speed (< / >)": "播放倍速 (< / >)",
      "2x playback speed": "2x 倍速播放",
      "Play (k)": "播放 (k)",
      "Pause (k)": "暂停 (k)",
      "Back 5s (←)": "后退 5 秒 (←)",
      "Forward 5s (→)": "快进 5 秒 (→)",
      "Mute (m)": "静音 (m)",
      "Unmute (m)": "取消静音 (m)",
      "Fullscreen (f)": "全屏 (f)",
      "Exit fullscreen (f)": "退出全屏 (f)",
      "Zoom in (+)": "放大 (+)",
      "Zoom out (-)": "缩小 (-)",
      "Reset zoom (0)": "重置缩放 (0)",
      "Previous (←)": "上一个 (←)",
      "Next (→)": "下一个 (→)",
      "Download video": "下载视频",
      "Download image": "下载图片",
      "Copy image": "复制图片",
      "Failed to load media": "加载媒体失败",
      "Enlarged media": "放大查看媒体",
      "Media actions": "媒体操作",
      "Seek": "拖动进度",
      "Zoom": "缩放",
      "Zoom in": "放大",
      "Zoom out": "缩小",
      "Unable to resolve audio source URL": "无法解析音频源 URL",
      "does not exist.": "不存在。",
      "do not exist.": "不存在。",
      "Fix with Agent": "使用智能体修复",
      "Ask the agent to diagnose and fix this server": "让智能体诊断并修复此服务",
      "Sign-in required": "需要登录",
      "Paste code": "粘贴授权码",
      "Folder is empty": "文件夹为空",
      "Folder has more than 1000 files": "文件夹包含超过 1000 个文件",
      "Folder is larger than 20MB": "文件夹大小超过 20MB",
      "Zipping ": "正在压缩 ",
      "Add folder path": "添加文件夹路径",
      "Open folder": "打开文件夹",
      "Remove resource": "移除资源",
      "Back to resource menu": "返回资源菜单",
      "Filter resources...": "筛选资源...",
      "No matching resources found.": "未找到匹配的资源。",
      "Type absolute path or navigate folders...": "输入绝对路径或浏览文件夹...",
      "Enter directory path...": "输入目录路径...",
      "Mark All as Read": "全部标为已读",
      "Couldn't mark conversations as read": "无法将会话标为已读",
      "Fork conversation in this folder": "在此文件夹中分叉会话",
      "Keeps working in this folder. Nothing is copied.": "继续在此文件夹中工作，不复制任何文件。",
      "All Workspaces": "所有工作区",
      "Show temporary and forked workspaces": "显示临时与分叉工作区",
      "What best describes you?": "哪一项最符合您的身份？",
      "We'll tailor the experience to you.": "我们将为您量身定制使用体验。",
      "The full developer experience with code and tooling.": "包含代码与开发工具的完整开发者体验。",
      "General work": "通用办公",
      "Research, writing, and everyday tasks, without code.": "面向研究、写作与日常办公任务，无需编写代码。",
      "Get Anything Done with ": "借助以下工具搞定一切：",
      "Last Used": "上次使用",
      "Uploading to Google Drive…": "正在上传至 Google Drive…",
      "Uploaded to Google Drive": "已上传至 Google Drive",
      "Failed to upload HTML artifact to Drive": "上传 HTML 产物至 Google Drive 失败",
      "Artifact updated by agent": "智能体已更新产物",
      "Dismiss artifact update notice": "忽略产物更新通知",
      "Dismiss service announcement": "关闭服务公告",
      "Opens in the in-app preview pane. Some sites don't support iframe embedding and may not load.": "在应用内预览窗格中打开。部分网站不支持 iframe 嵌入，可能无法加载。",
      "Open in preview": "在预览窗格中打开",
      "Debug bundle uploaded!": "调试诊断包已上传！",
      "Can't open the Drive link?": "无法打开云端硬盘链接？",
      "Download the bundle manually and share it instead:": "请改为手动下载诊断包并分享：",
      "Uploads logs, settings, and conversation summaries to your Drive.": "将日志、设置与会话摘要上传至您的 Google Drive。",
      "We recommend attaching logs. Attaching logs will help the Antigravity team act on and prioritize your feedback.": "建议随附日志。附上日志有助于 Antigravity 团队快速定位并优先处理您的反馈。",
      "Trajectory Stats": "轨迹统计信息",
      "No cascade ID provided": "未提供会话流 (Cascade) ID",
      "Step Timing": "步骤耗时",
      "Sender Agent": "发送方智能体",
      "Step Preview": "步骤预览",
      "Excluded Step": "已排除的步骤",
      "This step is visible in the standard conversation view, but was excluded from the messages sent to the model.": "此步骤在标准会话视图中可见，但已从发送给模型的消息上下文中排除。",
      "Select a step in the timeline to inspect": "在时间线中选择一个步骤以查看详情",
      "Active Context Start": "活跃上下文起点",
      "Collapse idle": "折叠空闲时段",
      "By kind": "按类别",
      "By phase": "按阶段",
      "Emphasize": "高亮强调",
      "No steps with timestamps to place on a timeline.": "没有带时间戳的步骤可供在时间线上展示。",
      "← Parent": "← 父级",
      "Side-by-Side": "左右并排",
      "Side-by-side layout": "左右并排布局",
      "Stacked": "上下堆叠",
      "Stacked layout": "上下堆叠布局",
      "Debug view layout": "调试视图布局",
      "Double-click to reset panel sizes": "双击以重置面板大小",
      "Fit the whole trajectory": "适应完整轨迹视图",
      "Arguments Schema": "参数结构 (Schema)",
      "Unused Capacity": "未用容量",
      "Tool Defs": "工具定义",
      "No execution metadata available for this step.": "此步骤无可用的执行元数据。",
      "No Invocation Metadata": "无调用元数据",
      "No Invocation Associated": "未关联调用",
      "This step is not associated with an invocation.": "此步骤未关联任何模型调用。",
      "No Prompt or Tools Data": "无提示词或工具数据",
      "Prompt and tools metadata for this invocation has been cleared to save space. Full details are only preserved for the latest invocation.": "为节省空间，本次调用的提示词与工具元数据已被清理。完整详情仅保留在最新一次调用中。",
      "Time spent by the language model generating and streaming the tool call.": "语言模型生成并流式输出该工具调用所花费的时间。",
      "Time spent waiting in queue for previous tools to complete or move to background before execution began.": "开始执行前在队列中等待前置工具完成或转入后台所花费的时间。",
      "Non-model response token counts are estimations. The model API does not return per-message token counts.": "非模型回复的 Token 数量为估算值。模型 API 不会返回单条消息的精确 Token 计数。",
      "when working in these conversations.": "在此类会话中工作时。",
      "when working in these conversations": "在此类会话中工作时",
      "when working in": "在此工作中",
      "when working in ": "在此工作中",
      "when working": "工作中",
      "when working ": "工作中",
      "in this project.": "此项目中。",
      "this project.": "此项目中。",
      "this project": "此项目中",
      "in these conversations.": "此类会话中。",
      "in these conversations": "此类会话中",
      "these conversations.": "此类会话中。",
      "these conversations": "此类会话中",
      "Search conversations with": "可通过左上角的",
      "in the top left.": "图标搜索会话。",
      "View archived in the sidebar": "可在侧边栏查看已归档会话",
      "View archived in the sidebar (▾ menu).": "可在侧边栏查看已归档会话（▾ 菜单）。",
      "View archived in the sidebar (▾ menu)": "可在侧边栏查看已归档会话（▾ 菜单）",
      "View archived in the sidebar (▾ menu). ": "可在侧边栏查看已归档会话（▾ 菜单）。",
      "View archived in the sidebar (▼ menu).": "可在侧边栏查看已归档会话（▼ 菜单）。",
      "View archived in the sidebar (▼ menu)": "可在侧边栏查看已归档会话（▼ 菜单）",
      "View archived in the sidebar (▼ menu). ": "可在侧边栏查看已归档会话（▼ 菜单）。",
      "(▾ menu).": "（▾ 菜单）。",
      "(▾ menu)": "（▾ 菜单）",
      " (▾ menu).": "（▾ 菜单）。",
      " (▾ menu)": "（▾ 菜单）",
      "▾ menu)": "▾ 菜单）",
      "▾ menu": "▾ 菜单",
      "(▼ menu).": "（▼ 菜单）。",
      "(▼ menu)": "（▼ 菜单）",
      " (▼ menu).": "（▼ 菜单）。",
      " (▼ menu)": "（▼ 菜单）",
      "▼ menu)": "▼ 菜单）",
      "▼ menu": "▼ 菜单",
      "View archived": "查看已归档",
      "View Archived": "查看已归档",
      "View archived conversations": "查看已归档会话",
      "View Archived Conversations": "查看已归档会话",
      "Show archived": "显示已归档",
      "Show Archived": "显示已归档",
      "Show archived conversations": "显示已归档会话",
      "Show Archived Conversations": "显示已归档会话",
      "Hide archived": "隐藏已归档",
      "Hide Archived": "隐藏已归档",
      "Hide archived conversations": "隐藏已归档会话",
      "Hide Archived Conversations": "隐藏已归档会话",
      "Archived conversations": "已归档会话",
      "Archived Conversations": "已归档会话",
      "Active conversations": "活跃会话",
      "Active Conversations": "活跃会话",
      "All Conversations": "全部会话",
      "Unarchive": "取消归档",
      "Unarchive conversation": "取消归档会话",
      "Unarchive Conversation": "取消归档会话",
      "Unarchive this conversation": "取消归档此会话",
      "Unarchive This Conversation": "取消归档此会话",
      "Conversation Unarchived": "会话已取消归档",
      "Restore from archive": "从归档中恢复",
      "Restore From Archive": "从归档中恢复",
      "Filter conversations": "筛选会话",
      "Filter Conversations": "筛选会话",
      "Filter conversations...": "筛选会话...",
      "Search across conversations": "跨会话搜索",
      "Search across conversations.": "跨会话搜索。",
      "Search Across Conversations...": "跨会话搜索...",
      "Search across conversations...": "跨会话搜索...",
      "Search Across All Conversations": "跨所有会话搜索",
      "Search across all conversations": "跨所有会话搜索",
      "Search across all conversations...": "跨所有会话搜索...",
      "menu)": "菜单)",
      "Drop to add to group": "拖放以添加至分组",
      "Accept Focused Change": "接受当前选中的更改",
      "Reject Focused Change": "拒绝当前选中的更改",
      "Manage Data Sharing & Telemetry": "管理数据共享与遥测",
      "Sidebar Updates": "侧边栏更新",
      "Updates to your sidebar": "侧边栏的更新",
      "Show or Hide Plugins": "显示或隐藏插件",
      "Show in Sidebar": "在侧边栏中显示",
      "This is a preview of the plugin": "这是该插件的预览版",
      "Plugin update required": "需要更新插件",
      "Open plugin page": "打开插件页面",
      "Sidecar View": "Sidecar 视图",
      "Sidecar error": "Sidecar 错误",
      "No method available to manage sidecar": "无可用方法来管理 Sidecar",
      "Auto-assignment not configured": "未配置自动分配",
      "Auto-assignment": "自动分配",
      "Auto Assignment": "自动分配",
      "Create Cloud Project": "创建云端项目",
      "Creating Cloud Project": "正在创建云端项目",
      "Project Required": "需要选择项目",
      "License Required": "需要许可证",
      "Manage License": "管理许可证",
      "No license available for this project and location": "此项目和位置暂无可用许可证",
      "Workspace folder suggestions": "工作区文件夹建议",
      "Select Google Drive files or folders": "选择 Google 云端硬盘文件或文件夹",
      "Select a model in the model selector": "在模型选择器中选择模型",
      "Build with one agent or a team": "通过单个智能体或团队协作构建",
      "Review plans and walkthroughs": "审查方案与分步演练",
      "Review pending conversations": "审查挂起的会话",
      "No extensions available.": "暂无可用扩展。",
      "Search tabs, files, extensions, subagents, artifacts, tasks...": "搜索标签页、文件、扩展、子智能体、产物、任务...",
      "Search tabs, files, extensions, subagents, artifacts, tasks": "搜索标签页、文件、扩展、子智能体、产物、任务",
      "Click to respond to the questions.": "点击以回答问题。",
      "Click to respond to the question.": "点击以回答问题。",
      "Waiting for your input": "正在等待您的输入",
      "Cancel Questionnaire and Stop the Agent": "取消问卷并停止智能体",
      "Side question answered.": "旁支问题已回答。",
      "Cancel Generation": "取消生成",
      "Voice Mode": "语音模式",
      "Voice engine": "语音引擎",
      "Voice engine address": "语音引擎地址",
      "Voice disconnected.": "语音已断开连接。",
      "Audio file size exceeds 20MB limit": "音频文件大小超过 20MB 限制",
      "Audio streaming transcription not available": "音频流式转录不可用",
      "Streaming audio feature is not available": "音频流式传输功能不可用",
      "Type any voice server address.": "输入任何语音服务器地址。",
      "Amend staged changes into the current commit": "将暂存的更改追加合并至当前提交 (Amend)",
      "Stage and amend all changes into the current commit": "暂存并追加合并所有更改至当前提交",
      "Commit message cannot be empty": "提交信息不能为空",
      "No commit to amend": "没有可供追加合并的提交",
      "The branch was pushed to GitLab.": "分支已推送至 GitLab。",
      "Run in a new git worktree": "在新的 Git 工作树中运行",
      "A Google Cloud project is required to use Antigravity.": "使用 Antigravity 需要关联一个 Google Cloud 项目。",
      "A license or project selection is required to use Antigravity.": "使用 Antigravity 需要选择许可证或项目。",
      "Background Task": "后台任务",
      "Git commit": "Git 提交",
      "New models have been enabled for you!": "已为您启用新模型！",
      "Cannot revert a message sent while the agent was running": "无法撤销在智能体运行期间发送的消息",
      "Open preview in embedded pane": "在嵌入式窗格中打开预览",
      "Open in Preview": "在预览中打开",
      "Preview is not available for this file type.": "此文件类型不支持预览。",
      "Setting up WSL:": "正在准备 WSL 环境：",
      "Downloading the Antigravity binary…": "正在下载 Antigravity 二进制组件…",
      "Installing into": "正在安装至",
      "Update: Mode": "更新策略",
      "Failed to start host bridge server:": "启动宿主桥接服务失败：",
      "Failed to close host bridge server:": "关闭宿主桥接服务失败：",
      "Failed to close session connections:": "关闭会话连接失败：",
      "Language Server process is not running.": "语言服务器进程未在运行。",
      "5h limit.": "5 小时限额。",
      "5h rate limit": "5 小时速率限制",
      "Script aborted by host": "脚本已被宿主中止",
      "Script execution failed": "脚本执行失败",
      "Worker execution failed": "Worker 执行失败",
      "Script execution has already finished": "脚本执行已完成",
      "Script return value is not JSON-serializable": "脚本返回值无法被 JSON 序列化",
      "Failed to initialize pageFacadeBundle": "初始化 pageFacadeBundle 失败",
      "Failed to compile modelScript": "编译 modelScript 失败",
      "Invalid Worker outcome": "无效的 Worker 执行结果",
      "Requesting sender WebContents was destroyed": "请求发送方 WebContents 已销毁",
      "Requesting sender renderer process exited": "请求发送方渲染进程已退出",
      "Requesting sender WebContents navigated": "请求发送方 WebContents 已导航跳转",
      "Script jail WebContents was destroyed": "脚本沙箱 WebContents 已销毁",
      "Script jail returned an invalid bootstrap response": "脚本沙箱返回了无效的引导响应",
      "Script jail session has unexpected preload scripts registered": "脚本沙箱会话注册了非预期的预加载脚本",
      "Unauthorized script-jail sender: WebContents is missing or destroyed": "未授权的脚本沙箱发送方：WebContents 缺失或已销毁",
      "Unauthorized script-jail sender: subframe cannot invoke script jail": "未授权的脚本沙箱发送方：子框架无法调用脚本沙箱",
      "Unauthorized script-jail sender: WebContents is not an active Hub BrowserWindow": "未授权的脚本沙箱发送方：WebContents 不是活动状态的 Hub BrowserWindow",
      "Local checkout": "本地检出",
      "Remote Checkout": "远程检出",
      "Remote checkout": "远程检出",
      "Search tabs, files, extensions, subagents, artifacts, commands...": "搜索标签页、文件、扩展、子智能体、产物、命令...",
      "Search tabs, files, extensions, subagents, artifacts, commands": "搜索标签页、文件、扩展、子智能体、产物、命令",
      "Search tabs, files, extensions, subagents, artifacts, command...": "搜索标签页、文件、扩展、子智能体、产物、命令...",
      "Search tabs, files, extensions, subagents, artifacts, command": "搜索标签页、文件、扩展、子智能体、产物、命令",
      "Includes Global Permissions when working in this project.": "在此项目中工作时包含全局权限。",
      "Includes Global Permissions when working in this project": "在此项目中工作时包含全局权限",
      "\"Allow remote debugging for this browser instance\"": "“为此浏览器实例允许远程调试”",
      "1 task running": "1 个运行中的任务",
      "Access a file outside workspace": "访问工作区外部的文件",
      "Access grants": "授权访问列表",
      "Access to the browser agent tools is blocked by your organization's admin controls policy.": "您的组织管理员控制策略已阻止访问浏览器智能体工具。",
      "Active MCP Servers": "运行中的 MCP 服务",
      "Activity bar background color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏中处于活动状态项的背景颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity bar background color. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏背景颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity bar border color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏活动项的边框颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity bar border color separating to the side bar. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏与侧边栏之间的分隔边框颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity bar focus border color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏活动项获得焦点时的边框颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity bar item foreground color when it is active. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏项处于活动状态时的前景文本颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity bar item foreground color when it is inactive. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏项处于非活动状态时的前景文本颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity notification badge background color. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏通知角标的背景颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Activity notification badge foreground color. The activity bar is showing on the far left or right and allows to switch between views of the side bar.": "活动栏通知角标的前景文本颜色。活动栏显示在最左侧或最右侧，用于在侧边栏的视图之间进行切换。",
      "Actuation Permissions": "操作执行权限",
      "Add Allowed Path": "添加允许路径",
      "Add MCP server": "添加 MCP 服务",
      "Add an MCP server above": "在上方添加一个 MCP 服务",
      "Add an MCP server above or add a custom one via the MCP Config.": "在上方添加 MCP 服务，或通过 MCP 配置文件添加自定义服务。",
      "Add to allowlist": "添加到白名单",
      "Administrator access (UAC)": "管理员权限 (UAC)",
      "Advanced File Access": "高级文件访问策略",
      "Agent always asks for review before proceeding.": "在继续执行前，智能体始终请求审查确认。",
      "Agent always asks for review.": "智能体始终请求审查确认。",
      "Agent can scroll on browser pages to access more content.": "智能体可在浏览器页面上滚动以访问更多内容。",
      "Agent never asks for review. This maximizes the autonomy of the Agent, but also has the highest risk of the Agent operating over unsafe or injected Artifact content.": "智能体从不请求审查。这最大化了智能体的自主性，但智能体在不安全或注入的产物内容上操作的风险最高。",
      "Agent permissions preset selector": "智能体权限预设选择器",
      "Agent settings and permissions for conversations outside of projects.": "项目外会话的智能体设置与权限。",
      "Agents run in a secure sandbox that restricts access to external resources outside of your trusted folders.": "智能体运行在安全沙箱中，限制对您信任文件夹之外的外部资源的访问。",
      "Allow Cookie Access": "允许访问 Cookie",
      "Allow Form Input": "允许表单数据输入",
      "Allow Page Navigation": "允许页面跳转导航",
      "Allow Path": "允许访问路径",
      "Allow Screenshots": "允许截取屏幕截图",
      "Allow commands outside workspace sandbox": "允许在工作区沙箱外执行命令",
      "Allow once": "允许一次",
      "Allowed Terminal Commands": "允许的终端命令",
      "Allows the agent to access files outside of your current workspace.": "允许智能体访问您当前工作区以外的文件。",
      "Artifacts are files the agent creates during a conversation to help perform longer running tasks and allow the user to provide high-level feedback. Click to open in editor.": "产物是智能体在会话期间创建的文件，用于协助执行长任务并允许用户提供高层级审查反馈。点击可在编辑器中打开。",
      "Ask Before Proceeding": "继续前始终询问",
      "Ask every time": "每次都询问",
      "Ask for permission for sensitive operations.": "对敏感操作请求授权许可。",
      "Autonomous mode active: the agent works independently, and does not ask questions or request new permissions.": "自主模式已激活：智能体将独立工作，不询问问题也不请求新权限。",
      "Background Task Output": "后台任务输出",
      "Choose a predefined security preset for the agent. This controls terminal auto-execution policy, and file access policy.": "为智能体选择预定义的安全预设，用于控制终端自动执行与文件访问策略。",
      "Commands the agent can run outside the sandbox in this workspace.": "智能体可在此工作区的沙箱之外运行的命令。",
      "Configure allowed and denied URLs for browser actuation.": "配置允许与禁止进行浏览器操作的 URL 地址。",
      "Configure workspace-specific permissions, resources, and customizations.": "配置工作区专属的权限、资源和自定义设置。",
      "Dark preview": "深色预览",
      "Delete MCP Server": "删除 MCP 服务",
      "Deny Path": "禁止访问路径",
      "Document Access": "文档访问权限",
      "Enable All MCP Tools": "启用所有 MCP 工具",
      "File access": "文件访问",
      "Full access": "完全访问",
      "Grant administrator access for": "授予管理员权限于",
      "Grant permission": "授予权限",
      "In autonomous mode, the agent works with autonomy-enhancing features, and does not ask questions or request new permissions.": "在自主模式下，智能体启用增强自主性功能，不询问问题也不请求新权限。",
      "Keep computer awake while tasks are running": "在任务执行期间保持电脑处于唤醒状态",
      "MCP Config": "MCP 配置",
      "MCP Error": "MCP 错误",
      "MCP Server Status": "MCP 服务状态",
      "MCP Tool Call Review": "MCP 工具调用审查",
      "Manage project folders, agent settings and permissions": "管理项目文件夹、智能体设置与权限",
      "Manage project folders, agent settings and permissions.": "管理项目文件夹、智能体设置与权限。",
      "Manage project folders, agent settings, and permissions": "管理项目文件夹、智能体设置与权限",
      "Manage project folders, agent settings, and permissions.": "管理项目文件夹、智能体设置与权限。",
      "Model Context Protocol Servers": "模型上下文协议 (MCP) 服务",
      "Modify permissions for file, terminal, and MCP tools": "修改文件、终端及 MCP 工具的访问权限",
      "No tasks running": "暂无运行中的任务",
      "Organization Allowed Domains (Read-Only)": "组织允许的域名 (只读)",
      "Pick a suggestion below to get started, or ask me anything.": "选择下方的建议开始，或直接向我提问。",
      "Policy": "策略",
      "Privacy Policy": "隐私政策",
      "Share Conversation (Preview)": "共享会话 (预览版)",
      "Specifies Agent's behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.": "指定智能体在创建产物文档时请求用户审查与反馈的行为策略。",
      "Strict Security": "严格安全",
      "Subagent Tasks": "子智能体任务列表",
      "Tab Gitignore Access": "Tab 访问 Gitignore 文件",
      "Task Breakdown": "任务分解",
      "Terminal commands always require review and the agent cannot access files outside of its given workspaces.": "终端命令始终需要审查，且智能体无法访问其指定工作区以外的文件。",
      "The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.": "下方的明细展示了来自技能、规则及 MCP 等自定义扩展的 Token 占用情况。如果超出预算，大型自定义扩展将被自动截断。",
      "The browser subagent has been disabled by your administrator.": "浏览器子智能体已被您的管理员禁用。",
      "There may be agents or background tasks running.": "当前可能仍有正在运行中的智能体或后台任务。",
      "This command ran in the sandbox.": "此命令在沙箱中运行。",
      "Use Add MCP to browse the store, or add a custom server via the MCP config.": "使用“添加 MCP”浏览应用商店，或通过 MCP 配置文件添加自定义服务。",
      "Whether the agent asks you to review its documents": "智能体在创建产物文档时是否请求您审查",
      "Workspace Command Access": "工作区命令访问权限",
      "Workspace File Access": "工作区文件访问权限",
      "Workspace Web Access": "工作区网络访问权限",
      "You currently don't have any MCP Servers installed.": "您当前尚未安装任何 MCP 服务。",
      "You currently don't have any MCP Servers installed. Add an MCP server above or add a custom one via the MCP Config.": "您当前尚未安装任何 MCP 服务。可在上方添加 MCP 服务，或通过 MCP 配置文件添加自定义服务。",
      "to browse the store, or add a custom server via the MCP config": "浏览应用商店，或通过 MCP 配置文件添加自定义服务",
      "to browse the store, or add a custom server via the MCP config.": "浏览应用商店，或通过 MCP 配置文件添加自定义服务。",
      "Configure MCP Server": "配置 MCP 服务",
      "Enter the required configuration values to install this MCP server.": "输入安装此 MCP 服务所需的配置参数。",
      "Could not determine MCP config file path. Please check your home directory settings.": "无法确定 MCP 配置文件路径，请检查您的用户主目录设置。",
      "Could not determine MCP config file path": "无法确定 MCP 配置文件路径",
      "Failed to fetch available MCP servers:": "获取可用 MCP 服务失败：",
      "MCP Install Error:": "MCP 安装错误：",
      "? This will remove it from your MCP configuration.": "？这将从您的 MCP 配置中将其移除。",
      "No method available to open MCP config file": "没有可用于打开 MCP 配置文件的关联程序",
      "Your administrator has disabled MCP servers for this workspace.": "您的管理员已禁用此工作区的 MCP 服务。",
      "Unnamed MCP server": "未命名 MCP 服务",
      "Unnamed MCP Server": "未命名 MCP 服务",
      "Install this plugin to see the commands it adds, along with its skills, agents and MCP servers.": "安装此插件以查看其添加的命令，以及其包含的技能、智能体和 MCP 服务。",
      "MCP tool": "MCP 工具",
      "Execute an MCP tool call": "执行 MCP 工具调用",
      "Plugins are packaged collections of skills and MCPs to help the Agent in ": "插件是技能与 MCP 的打包集合，用于在此环境中辅助智能体 ",
      "Use Add MCP to browse the store.": "使用“添加 MCP”浏览应用商店。",
      " Organization MCP Allowlist (Read-Only)": " 组织 MCP 允许名单（只读）",
      "These MCP allowlist rules are enforced by your organization": "这些 MCP 允许名单规则由您的组织强制执行",
      "using this MCP tool": "使用此 MCP 工具",
      "Inherit Global Permissions": "继承全局权限",
      "Inherit global permissions": "继承全局权限",
      "Global permissions": "全局权限",
      "Project Permissions": "项目权限",
      "Project permissions": "项目权限",
      "Inherited from Global Permissions": "继承自全局权限",
      "Inherited from global permissions": "继承自全局权限",
      "Override Global Permissions": "覆盖全局权限",
      "Override global permissions": "覆盖全局权限",
      "Project-specific permissions": "项目专属权限",
      "allow": "允许",
      "ask": "询问",
      "deny": "拒绝",
      "proceed in sandbox": "在沙箱中执行",
      "require review": "需要复核",
      "Vetted": "已审查",
      "Always allow": "始终允许",
      "Always Deny": "始终拒绝",
      "Always deny": "始终拒绝",
      "Always ask": "始终询问",
      "⚠️ Warning: \"Always Proceed\" is enabled without sandbox protection. This is very dangerous and we do not recommend doing this.": "⚠️ 警告：“总是直接继续”在无沙箱保护的情况下已启用。这非常危险，我们不建议这样做。",
      "Warning: \"Always Proceed\" is enabled without sandbox protection. This is very dangerous and we do not recommend doing this.": "警告：“总是直接继续”在无沙箱保护的情况下已启用。这非常危险，我们不建议这样做。",
      "Warning: \"Always Proceed\" is enabled without sandbox protection.": "警告：“总是直接继续”在无沙箱保护的情况下已启用。",
      "⚠️ Warning: \"Always Proceed\" is enabled without sandbox protection.": "⚠️ 警告：“总是直接继续”在无沙箱保护的情况下已启用。",
      "is enabled without sandbox protection.": "在无沙箱保护的情况下已启用。",
      "is enabled without sandbox protection": "在无沙箱保护的情况下已启用",
      "without sandbox protection": "无沙箱保护",
      "without sandbox protection.": "无沙箱保护。",
      "Inherits your Global Permissions": "继承您的全局权限",
      "Inherits your Global Permissions.": "继承您的全局权限。",
      "Inherits your global permissions": "继承您的全局权限",
      "Inherits your global permissions.": "继承您的全局权限。",
      "Inherits your Global Permissions when working in this project": "在此项目中工作时，继承您的全局权限",
      "Inherits your global permissions when working in this project": "在此项目中工作时，继承您的全局权限",
      "Inherits your global permissions when working in this project.": "在此项目中工作时，继承您的全局权限。",
      "Inherits your Global Permissions when working in these conversations": "在此类会话中工作时，继承您的全局权限",
      "Inherits your global permissions when working in these conversations": "在此类会话中工作时，继承您的全局权限",
      "Inherits your global permissions when working in these conversations.": "在此类会话中工作时，继承您的全局权限。",
      "Also includes Global Permissions": "也包含全局权限",
      "Also includes Global Permissions.": "也包含全局权限。",
      "Also includes global permissions": "也包含全局权限",
      "Also includes global permissions.": "也包含全局权限。",
      "Also includes Global Permissions when working in this project": "在此项目中工作时也包含全局权限",
      "Also includes Global Permissions when working in this project.": "在此项目中工作时也包含全局权限。",
      "Also includes global permissions when working in this project": "在此项目中工作时也包含全局权限",
      "Also includes global permissions when working in this project.": "在此项目中工作时也包含全局权限。",
      "Also includes Global Permissions when working in this project. Learn more.": "在此项目中工作时也包含全局权限。了解更多。",
      "Also includes Global Permissions when working in these conversations": "在此类会话中工作时也包含全局权限",
      "Also includes Global Permissions when working in these conversations.": "在此类会话中工作时也包含全局权限。",
      "Also includes global permissions when working in these conversations": "在此类会话中工作时也包含全局权限",
      "Also includes global permissions when working in these conversations.": "在此类会话中工作时也包含全局权限。",
      "Also includes Global Permissions when working in these conversations. Learn more.": "在此类会话中工作时也包含全局权限。了解更多。",
      "Search tasks": "搜索任务",
      "No scheduled tasks configured": "尚未配置任何定时任务",
      "No scheduled tasks.": "暂无定时任务。",
      "No scheduled tasks": "暂无定时任务",
      "Edit Scheduled Task": "编辑定时任务",
      "Delete Scheduled Task": "删除定时任务",
      "Scheduled Task": "定时任务",
      "Enter scheduled task name": "输入定时任务名称",
      "All scheduled tasks run as Flash": "所有定时任务均以 Flash 模型运行",
      "scheduled tasks run as Flash.": "定时任务均以 Flash 模型运行。",
      "scheduled tasks run as Flash": "定时任务均以 Flash 模型运行",
      "Save Scheduled Task": "保存定时任务",
      "Run task now": "立即运行任务",
      "Pause Task": "暂停任务",
      "Resume Task": "恢复任务",
      "In review": "审查中",
      "Open in Preview Tab": "在预览标签页中打开",
      "Execute JavaScript Policy": "执行 JavaScript 策略",
      "scheduled task": "定时任务",
      "scheduled tasks": "定时任务",
      "The agent never asks for confirmation before executing terminal commands (except those in the Deny list). This provides the agent with the maximum ability to operate over long periods without intervention, but also has the highest risk of the agent executing an unsafe terminal command.": "智能体在执行终端命令前从不请求确认（“拒绝列表”中的命令除外）。这为智能体提供了在无需人工干预的情况下长时间运行的最大能力，但智能体执行不安全终端命令的风险也最高。",
      "The agent always asks for confirmation before executing terminal commands (except those in the Allow list).": "智能体在执行终端命令前始终请求确认（“允许列表”中的命令除外）。",
      "Terminal command automatically proceeds if the command runs inside the sandbox. Otherwise, it requests review.": "如果终端命令在沙箱内运行，则自动继续执行；否则，请求人工复核。",
      "The agent never asks for review. This maximizes the autonomy of the agent, but also has the highest risk of the agent operating over unsafe or injected artifact content.": "智能体从不请求审查。这最大化了智能体的自主性，但智能体处理不安全或被注入产物内容的风险也最高。",
      "The agent always asks for review.": "智能体始终请求审查。",
      "The agent always asks for review": "智能体始终请求审查",
      "Allow full browser script execution.": "允许执行完整的浏览器脚本。",
      "Allow full browser script execution": "允许执行完整的浏览器脚本",
      "Enforce settings that prevent the agent from autonomously running targeted exploits and require human review for all agent actions. Visit antigravity.google/docs/strict-mode for details.": "强制执行安全设置，防止智能体自主运行针对性攻击，并要求对所有智能体操作进行人工审查。详情请访问 antigravity.google/docs/strict-mode。",
      "Allow the agent to automatically view and edit files outside the current workspace. Use with caution: this gives the agent access to additional potentially-relevant information, but also allows the agent to access credential files, secrets, and other files outside of the workspace that could be targeted in prompt injection attacks or other exploits by malicious actors.": "允许智能体自动查看和编辑当前工作区以外的文件。请谨慎使用：这会让智能体访问更多潜在相关信息，但同时也允许其访问工作区外的凭据、密钥及其他敏感文件。",
      "Allow Tab to view and edit the files in .gitignore. Use with caution if your .gitignore lists files containing credentials, secrets, or other sensitive information.": "允许 Tab 查看和编辑 .gitignore 中列出的文件。如果您的 .gitignore 包含凭据、密钥或其他敏感信息文件，请谨慎开启。",
      "Run terminal commands with sandbox restrictions.": "在沙箱限制下运行终端命令。",
      "These allowed domain rules are set by your organization's administrator and cannot be removed.": "这些允许的域名规则由您所在组织的管理员设置，无法移除。",
      "Allowed Domains": "允许的域名",
      "Add them to allow future interactions": "将它们加入白名单以允许后续交互",
      "Yes, allow": "是，允许",
      "GitHub Personal Access Token": "GitHub 个人访问令牌 (PAT)",
      "Validated with GitHub and stored, together with your username, in": "已通过 GitHub 验证，并与您的用户名一起安全存储在",
      ". It is not visible in the agent's sandbox and is shared across all your projects.": "中。它在智能体沙箱内不可见，并在您的所有项目间共享。",
      "Create a token": "创建令牌",
      "Hide token": "隐藏令牌",
      "Show token": "显示令牌",
      "Agent can": "智能体可以",
      "Remove policy": "移除策略",
      "Agent can run": "智能体可运行",
      "Workflow files": "工作流文件",
      "at ref": "于分支/引用 (ref)",
      "Workflow refs": "工作流引用 (refs)",
      "Repositories": "代码仓库",
      "Delete repository policy": "删除仓库策略",
      "Contents": "仓库内容",
      "Read access to code, refs, commits, and other repository contents.": "对代码、分支引用、提交记录及其他仓库内容的读取权限。",
      "Read access": "读取权限",
      "Toggle this on to enable read access on contents.": "开启后允许读取仓库内容。",
      "Issues": "议题 (Issues)",
      "Allow creating issues and grant access to specific issues.": "允许创建 Issue 并授予对特定 Issue 的访问权限。",
      "Issue creation": "创建 Issue",
      "Toggle this on to allow creating new issues.": "开启后允许创建新的 Issue。",
      "Access rules": "访问规则",
      "Issue numbers": "Issue 编号",
      "Issue actions": "Issue 操作权限",
      "+ Add issue policy": "+ 添加 Issue 策略",
      "Pull requests": "拉取请求 (PR)",
      "Allow opening pull requests and grant access to specific PRs.": "允许发起拉取请求 (PR) 并授予对特定 PR 的访问权限。",
      "Pull request creation": "创建拉取请求",
      "Toggle this on to allow creating new pull requests.": "开启后允许创建新的拉取请求 (PR)。",
      "Pull request numbers": "PR 编号",
      "Pull request actions": "PR 操作权限",
      "+ Add pull request policy": "+ 添加拉取请求策略",
      "Remote branches": "远程分支",
      "Grant create, update, or delete access to specific branches.": "授予对特定分支的创建、更新或删除权限。",
      "Branch names": "分支名称",
      "Branch actions": "分支操作权限",
      "+ Add branch policy": "+ 添加分支策略",
      "Workflow runs": "工作流运行 (Workflow Runs)",
      "Grant read access to workflow runs and allow dispatching workflows on specific files and refs.": "授予对工作流运行记录的读取权限，并允许在特定文件和分支引用上触发工作流。",
      "Run visibility": "运行记录可见性",
      "+ Add workflow run policy": "+ 添加工作流运行策略",
      "Organizations": "组织机构 (Organizations)",
      "Delete organization policy": "删除组织策略",
      "+ Add Repository policy": "+ 添加代码仓库策略",
      "GitHub Policies": "GitHub 访问策略",
      "Enable fine-grained GitHub permissions and define the org, repository, and resource-level access the agent is allowed to use.": "启用细粒度 GitHub 权限，并定义允许智能体使用的组织、仓库及资源级访问权限。",
      "+ Add Organization policy": "+ 添加组织策略",
      "GitHub Permissions": "GitHub 权限",
      "Manage fine-grained permissions for GitHub.": "管理 GitHub 的细粒度访问权限。",
      "Allow Gemini to notify you when the agent needs your attention or completes a task.": "允许 Gemini 在智能体需要您关注或完成任务时发送系统通知。",
      "Allow Gemini to notify you when the agent needs your attention or completes a task": "允许 Gemini 在智能体需要您关注或完成任务时发送系统通知",
      "Choose whether to be notified when the agent needs your attention or completes a task": "选择是否在智能体需要您关注或完成任务时接收通知",
      "This workspace overrides your global permission settings.": "此工作区已覆盖您的全局权限设置。",
      "Failed to save project settings: ": "保存项目设置失败：",
      "Failed to save settings: ": "保存设置失败：",
      "A comma-separated list like repo-a, repo-b, or * for all.": "以逗号分隔的列表（如 repo-a, repo-b），或填 * 代表全部。",
      "Grant the selected actions on the listed issue numbers — a comma-separated list like 1, 2, 3, or * for all.": "对列出的议题 (Issue) 编号授予所选操作权限——以逗号分隔的列表（如 1, 2, 3），或填 * 代表全部。",
      "Grant the selected actions on the listed pull request numbers — a comma-separated list like 1, 2, 3, or * for all.": "对列出的拉取请求 (PR) 编号授予所选操作权限——以逗号分隔的列表（如 1, 2, 3），或填 * 代表全部。",
      "Grant the selected actions on the listed branch names — a comma-separated list like main, dev, prod (glob patterns like fix-* allowed), or * for all.": "对列出的分支名称授予所选操作权限——以逗号分隔的列表（如 main, dev, prod，支持 fix-* 等通配符），或填 * 代表全部。",
      "Allow reading workflow runs (list, view, watch) across the whole repository.": "允许在整个代码仓库范围内读取工作流运行记录（列出、查看、监控）。",
      "Each rule lets the agent run the listed workflow files on the listed refs — each a comma-separated list like ci.yml, deploy.yml and main, dev (glob patterns like fix-* allowed), or * for all. Both fields must be set for a rule to grant anything.": "每条规则允许智能体在指定的分支引用上运行指定的工作流文件——均使用逗号分隔列表，如 ci.yml, deploy.yml 与 main, dev（支持 fix-* 等通配符），或填 * 代表全部。两个字段必须同时填写方能生效。",
      "A comma-separated list like org-a, org-b, or * for all.": "以逗号分隔的列表（如 org-a, org-b），或填 * 代表全部。",
      "Agent permissions preset selector, current: Request Review": "智能体权限预设选择器，当前：请求审查",
      "Agent permissions preset selector, current: Default": "智能体权限预设选择器，当前：默认",
      "Agent permissions preset selector, current: Turbo": "智能体权限预设选择器，当前：极速",
      "Agent permissions preset selector, current: Autonomous": "智能体权限预设选择器，当前：自主模式",
      "See more": "查看更多",
      "Featured": "精选",
      "Marketplace notice": "插件市场须知",
      "Google does not control the availability or functionality of third-party developer tools. Your data from third-party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here:": "Google 不控制第三方开发者工具的可用性或功能。您在连接到 Antigravity 实例的第三方开发者工具中的数据可能会与 Google 共享。Google 将依据其隐私权政策保护此类数据，详见：",
      "See more in Google Workspace": "在Google Workspace中查看更多",
      "See less in Google Workspace": "在Google Workspace中收起",
      "See more in Build with Google": "在使用 Google 构建中查看更多",
      "See less in Build with Google": "在使用 Google 构建中收起",
      "See more in Design, Creative & Media": "在设计、创意与媒体中查看更多",
      "See less in Design, Creative & Media": "在设计、创意与媒体中收起",
      "See more in Productivity & Project Management": "在生产力与项目管理中查看更多",
      "See less in Productivity & Project Management": "在生产力与项目管理中收起",
      "See more in Cloud Hosting & Deployment": "在云托管与部署中查看更多",
      "See less in Cloud Hosting & Deployment": "在云托管与部署中收起",
      "See more in Developer Tools": "在开发者工具中查看更多",
      "See less in Developer Tools": "在开发者工具中收起",
      "See more in Business": "在商务中查看更多",
      "See less in Business": "在商务中收起",
      "See more in More Plugins": "在更多插件中查看更多",
      "See less in More Plugins": "在更多插件中收起",
      "AI-powered code review and review-comment autofix, powered by CodeRabbit.": "使用 CodeRabbit 进行 AI 代码审查，并根据审查意见自动修复代码。",
      "Up-to-date documentation lookup. Pull version-specific documentation and code examples directly from source repositories into your LLM context.": "从源代码仓库检索与版本匹配的文档和代码示例，补充到模型上下文。",
      "Turn an idea into a website, dashboard, report, or small web tool you can share. Build it in your conversation, or bring something you already made, and publish it with Spacefast.": "将想法制作成可分享的网站、仪表板、报告或小型 Web 工具。可在对话中创建或导入已有作品，再通过 Spacefast 发布。",
      ". Learn more about skills at": "。了解更多关于技能的信息，请访问",
      "**STOP AND VERIFY**: Before running any command or tool that results in irreversible data loss, you MUST obtain explicit user consent. When in doubt, ask. It is better to wait for confirmation than to accidentally delete production data or critical project assets. Use this for: - SQL: DROP TABLE/VIEW/SCHEMA/DATABASE, TRUNCATE, or broad DELETE (missing WHERE or using 1=1). - Cloud Storage: gsutil rm or gcloud storage rm targeting production data or critical buckets. - Infrastructure: gcloud projects delete, deleting Spanner/BigQuery/Dataproc resources, deleting secrets, or KMS key destruction.": "【停止并核实】：在运行任何会导致不可逆数据丢失的命令或工具前，必须获得用户的明确同意。如有疑问请先询问，涵盖 SQL（DROP/TRUNCATE/无条件 DELETE）、Cloud Storage 生产数据删除以及 GCP 项目、Spanner、BigQuery、Dataproc 资源或密钥销毁操作。",
      "A collection of skills for architecting and implementing production-ready code using Google Maps Platform APIs and SDKs for any map, place, address, geocoding, routing/ETA (including eco-friendly routing), nearby search, 3D / Street View / static map, marker clustering, custom styling, drawing, geofencing, heatmap, or environmental (air-quality / pollen / solar / weather) feature — across Web, Android, iOS, and Web Services APIs. For prototyping, use the public Maps Demo Key — no billing setup and no Cloud project required, covering a growing set of the most popular Google Maps Platform APIs. For production, the skill prompts you to create and restrict your own key. All non-trivial code is grounded in freshly retrieved docs via the Google Maps Platform Code Assist service (no reliance on training-data memory).": "使用 Google Maps Platform API 与 SDK 构建生产级位置感知代码的技能集合，涵盖地图、地点、地址解析、路线规划/ETA、周边搜索、3D/街景/静态地图、聚合标记、自定义样式、地理围栏、热力图及环境数据（空气质量/花粉/日照/天气），支持使用公开演示密钥快速构建原型。",
      "A Gemini-powered security agent decides if commands should be auto-approved.": "由 Gemini 驱动的安全智能体决定是否自动批准命令。",
      "Access protein metadata, function, taxonomy, and sequences across UniProtKB, UniParc, and UniRef. Use when searching for proteins, mapping identifiers, or retrieving functional annotations and publications. Don't use for sequence alignment, protein folding, or sequence similarity search (use specialized skills for those tasks).": "访问跨 UniProtKB、UniParc 和 UniRef 的蛋白质元数据、功能、分类学信息与序列。适用于搜索蛋白质、映射标识符或检索功能注释与相关文献。",
      "Active Skills": "已启用技能",
      "Add `flutter_localizations` and `intl` dependencies, enable \"generate true\" in `pubspec.yaml`, and create an `l10n.yaml` configuration file. Use when initializing localization support for a new Flutter project.": "添加 `flutter_localizations` 与 `intl` 依赖项，在 `pubspec.yaml` 中启用 `generate: true` 并创建 `l10n.yaml` 配置文件。适用于为新 Flutter 项目初始化多语言本地化支持。",
      "Add flutter_localizations and intl dependencies, enable \"generate true\" in pubspec.yaml, and create an l10n.yaml configuration file. Use when initializing localization support for a new Flutter project.": "添加 flutter_localizations 与 intl 依赖项，在 pubspec.yaml 中启用 generate: true 并创建 l10n.yaml 配置文件。适用于为新 Flutter 项目初始化多语言本地化支持。",
      "Add Handler": "添加处理器",
      "Add New Handler to": "添加新处理器至",
      "Adds interactive widget previews to the project using the previews.dart system. Use when creating new UI components or updating existing screens to ensure consistent design and interactive testing.": "使用 previews.dart 系统向项目添加交互式组件预览 (Widget Previews)。适用于创建新 UI 组件或更新现有页面，以确保设计一致性与交互式测试。",
      "Advanced Command Access": "高级命令访问权限",
      "Advanced Web Access": "高级网页访问权限",
      "Agent Market Search Results": "智能体市场搜索结果",
      "Agent settings and permissions can be further customized below.": "智能体设置与权限可在下方进一步自定义。",
      "AI coding agents are known to have certain security risks, including autonomous code execution, data exfiltration, prompt injection and supply chain risks. Ensure that you monitor and verify all actions taken by the agent.": "AI 编码智能体已知存在一定的安全风险，包括自主代码执行、数据外泄、提示词注入以及供应链风险。请确保监控并核实智能体执行的所有操作。",
      "Allow the agent to run without restrictions.": "允许智能体无限制运行。",
      "Analyzes genetic variant effects on gene expression (RNA-seq), chromatin accessibility (DNASE), histone marks (ChIP), and transcription factors using the AlphaGenome API. Use when the user asks about non-coding variant effects, pathogenicity, clinical significance, disease associations, functional effects, gene expression changes, splicing disruption, or regulatory effects in promoters and enhancers. Also use for resolving biological terms to tissue/cell-type ontologies (UBERON/CL) or analyzing variants in chr:pos:ref>alt format.": "使用 AlphaGenome API 分析遗传变异对基因表达 (RNA-seq)、染色质可及性 (DNASE)、组蛋白修饰 (ChIP) 和转录因子的影响。适用于分析非编码区变异效应、致病性、剪接破坏及启动子/增强子调控效应。",
      "Ancient text restoration, attribution, dating, contextualization, and embedding via Aeneas (Latin) / Ithaca (Ancient Greek). Use when asked to \"restore\", \"attribute\", \"date\", \"contextualize\", \"find parallels\", \"where was it written\", \"when was it written\", \"embed\", or \"analyze\" an ancient text, inscription, or epigraphic document, or when the user mentions \"Aeneas\", or \"Ithaca\".": "通过 Aeneas（拉丁语）/ Ithaca（古希腊语）对古代文献、铭文或碑刻进行文本复原、归属判定、年代测定、语境化分析与向量嵌入。",
      "Antigravity does not collect any of your prompts, content, or model responses but does collect general usage patterns such as feature adoption and active user counts (“product analytics”). Telemetry data will be handled in accordance with the Google Privacy Policy.": "Antigravity 不会收集您的任何提示词、内容或模型回复，但会收集功能采用率和活跃用户数等常规使用模式（“产品分析”）。遥测数据将依据《Google 隐私权政策》进行处理。",
      "Architects a Flutter application using the recommended layered approach (UI, Logic, Data). Use when structuring a new project or refactoring for scalability.": "采用推荐的分层架构（UI 层、逻辑层、数据层）设计 Flutter 应用。适用于搭建新项目结构或针对可扩展性进行架构重构。",
      "Assesses the security posture of Google Cloud Storage (GCS) buckets and projects. Grounds every finding in gathered telemetry, evaluates buckets against Google security best practices (public access, IAM over-granting, CMEK, VPC Service Controls, audit logging), and correlates signals to flag toxic combinations of individually low-risk settings, with actionable remediation. Use whenever a user asks for a security scan, audit, review, vulnerability check, or compliance assessment (including SAIF) — or simply asks whether their buckets, project, or data are secure, exposed, public, or misconfigured, who can access their data, or wants storage hardened or locked down, e.g. before a launch. Don't use for diagnosing a specific access failure or 403, managing or configuring storage, investigating a live outage, or non-GCS resources (Compute Engine, GKE, etc.).": "评估 Google Cloud Storage (GCS) 存储桶与项目的安全态势。基于采集的遥测数据对照 Google 安全最佳实践（公共访问、IAM 过度授权、CMEK、VPC Service Controls、审计日志）进行评估，并提供可执行的修复方案。",
      "Assists in provisioning instances/tables, designing performant schemas, and querying data in Bigtable. Use when designing Bigtable row keys, configuring column families, writing SQL queries or client library code (Java, Go, Python) for Bigtable, or diagnosing performance/hotspotting issues. Also use when provisioning Bigtable clusters using gcloud or cbt CLIs. Don't use for generic Cloud SQL administration.": "协助在 Bigtable 中配置实例与表、设计高性能模式 (Schema) 并查询数据。适用于设计 Bigtable 行键、配置列族、编写 SQL 或客户端代码（Java、Go、Python）以及诊断性能热点问题。",
      "Audits Firebase (Firestore, Cloud Storage) security rules for vulnerabilities, privilege escalation, role bypasses, create vs update inconsistencies, resource exhaustion, type safety, size limits, and hasOnly ownership checks. Use when auditing/reviewing rules, running red-team rule assessments, or scoring against auditor checklists. Don't use for Firebase CLI (login, deploy), Auth, Crashlytics, Remote Config, or database queries.": "审计 Firebase（Firestore、Cloud Storage）安全规则中的漏洞、权限提升、角色绕过、创建与更新不一致、资源耗尽、类型安全、大小限制及所有权检查问题。",
      "Automated data quality and transformation capabilities for Dataform/dbt/BigQuery pipelines. Processes data sourced from BigQuery or Cloud Storage (GCS), applying best practices for data ingestion, movement, schema mapping, and comprehensive data cleaning.": "面向 Dataform/dbt/BigQuery 流水线的自动化数据质量检查与转换能力。支持处理来自 BigQuery 或 Cloud Storage (GCS) 的数据，应用数据摄取、迁移、模式映射与全面数据清洗的最佳实践。",
      "Automates declarative resource creation and provisioning for data pipelines, supporting BigQuery, Dataform, Dataproc, BigQuery Data Transfer Service (DTS), and other resources. It manages environment-specific configurations (dev, staging, prod) through a deployment.yaml file. Use when: - Modifying or creating deployment.yaml for deployment settings. - Resolving environment-specific variables (e.g., Project IDs, Regions) for deployment. - Provisioning supported infrastructure like BigQuery datasets/tables, Dataform resources, or DTS resources via deployment.yaml. Do not use when: - Resources already exist. - Managing resources not supported by `gcloud beta orchestration-pipelines resource-types list`. - Managing general cloud infrastructure (VMs, networks, Kubernetes, IAM policies), which are better suited for Terraform. - Infrastructure spans multiple cloud providers (AWS, Azure, etc.). - Already uses Terraform for the target resources.": "通过 deployment.yaml 文件自动化数据流水线的声明式资源创建与配置（支持 BigQuery、Dataform、Dataproc、BigQuery DTS 等），并管理开发、预发和生产等多环境专属配置。",
      "Automates declarative resource creation and provisioning for data pipelines, supporting BigQuery, Dataform, Dataproc, BigQuery Data Transfer Service (DTS), and other resources. It manages environment-specific configurations (dev, staging, prod) through a deployment.yaml file. Use when: - Modifying or creating deployment.yaml for deployment settings. - Resolving environment-specific variables (e.g., Project IDs, Regions) for deployment. - Provisioning supported infrastructure like BigQuery datasets/tables, Dataform resources, or DTS resources via deployment.yaml. Do not use when: - Resources already exist. - Managing resources not supported by gcloud beta orchestration-pipelines resource-types list. - Managing general cloud infrastructure (VMs, networks, Kubernetes, IAM policies), which are better suited for Terraform. - Infrastructure spans multiple cloud providers (AWS, Azure, etc.). - Already uses Terraform for the target resources.": "通过 deployment.yaml 文件自动化数据流水线的声明式资源创建与配置（支持 BigQuery、Dataform、Dataproc、BigQuery DTS 等），并管理开发、预发和生产等多环境专属配置。",
      "Automatically decide whether the command should run.": "自动决定是否允许运行该命令。",
      "automation. Automations do not inherit Global Permissions.": "自动化任务。自动化任务不会继承全局权限。",
      "Automations do not inherit Global Permissions": "自动化任务不会继承全局权限",
      "Automations do not inherit Global Permissions.": "自动化任务不会继承全局权限。",
      "Blocked by organization policy": "已被组织策略拦截",
      "Browse, filter, and download life sciences, biology, and medical preprints from bioRxiv and medRxiv. Supports fetching paper metadata by DOI, and browsing by date range with category and keyword filters. Keyword filtering is local, so date ranges MUST be narrow (1-4 weeks) with a category to prevent timeouts.": "浏览、筛选和下载来自 bioRxiv 与 medRxiv 的生命科学、生物学和医学预印本论文。支持按 DOI 获取论文元数据，或按窄日期范围（1~4 周）结合学科分类与关键词筛选检索。",
      "Build and prototype location-aware applications with Google Maps Platform": "使用 Google Maps Platform 构建和设计位置感知型应用原型",
      "Build and prototype location-aware applications with Google Maps Platform.": "使用 Google Maps Platform 构建和设计位置感知型应用原型。",
      "Build and prototype location-aware applications with Google Maps Platform. Integrate interactive maps, search and inspect Places details, calculate optimal routes": "使用 Google Maps Platform 构建和设计位置感知型应用原型。集成交互式地图、搜索与查看地点详情，并计算最佳路线",
      "Build and prototype location-aware applications with Google Maps Platform. Integrate interactive maps, search and inspect Places details, calculate optimal routes.": "使用 Google Maps Platform 构建和设计位置感知型应用原型。集成交互式地图、搜索与查看地点详情，并计算最佳路线。",
      "Build and publish Chrome Extensions using Manifest V3 best practices. Use this skill whenever the user asks to create, modify, debug, or understand Chrome browser extensions, add-ons, or anything involving the Chrome Extensions API. Trigger on mentions of: 'Chrome extension', 'browser extension', 'manifest.json', 'content script', 'service worker' (in browser context), 'popup' (in browser extension context), 'side panel', 'chrome.* API', 'declarativeNetRequest', 'omnibox', 'context menu' (in extension context), 'userScripts', 'user script', 'script manager', or any request to build functionality that integrates with the Chrome browser UI. Also trigger for publishing to the Chrome Web Store: 'publish extension', preparing an extension for publishing, responding to a review rejection, writing permission justifications, or drafting a privacy policy.": "基于 Manifest V3 最佳实践构建并发布 Chrome 浏览器扩展程序。当用户需要创建、修改、调试或了解 Chrome 扩展、插件、manifest.json、content script、service worker、side panel、chrome.* API 或发布至 Chrome 应用商店时触发此技能。",
      "Build applications with the Gemini Interactions API and Live API, including text generation, multi-turn chat, streaming, function calling, managed agents, and real-time audio/video": "使用 Gemini Interactions API 和 Live API 构建应用，包括文本生成、多轮对话、流式传输、函数调用、托管智能体以及实时音视频",
      "Build applications with the Gemini Interactions API and Live API, including text generation, multi-turn chat, streaming, function calling, managed agents, and real-time audio/video.": "使用 Gemini Interactions API 和 Live API 构建应用，涵盖文本生成、多轮对话、流式传输、函数调用、托管智能体以及实时音视频。",
      "Build modern data apps, dashboards, and interactive reports using either React + Vite or Streamlit. Includes optional Gemini Data Analytics chat integration for an AI powered \"chat with your data\" experience. Relevant when any of the following conditions are true: 1. User explicitly requests to build a data dashboard, data application, or visualization UI, and the UI pulls data from a GCP database (defaulting to BigQuery unless otherwise specified). 2. You need to generate a frontend web application to interact with, query, and visualize data from GCP data sources. 3. User wants to build a \"chat with your data\" experience or integrate the Gemini Data Analytics chat API into a web interface. Do NOT use when any of the following conditions are true: 1. The request is for building backend-only services. 2. The request is for simple CLI scripts or command-line applications. 3. The web application is not data-centric or does not involve visualizing/querying data from GCP sources.": "使用 React + Vite 或 Streamlit 构建现代数据应用、仪表盘和交互式报表，并支持集成可选的 Gemini 数据分析对话功能，实现“与数据对话”的 AI 体验。",
      "Build with Antigravity Plugins": "Build with Antigravity 插件目录",
      "Build with Google Plugins": "Build with Google 插件目录",
      "Build, package, run, and debug UI extensions for Antigravity: interactive web panels that render in the side pane, served by a Node.js sidecar using the built-in Sidecar SDK": "构建、打包、运行与调试 Antigravity 的 UI 扩展：在侧边栏面板中渲染交互式 Web 面板，由使用内置 Sidecar SDK 的 Node.js sidecar 提供服务",
      "Building UI Extensions": "构建 UI 扩展",
      "Builds and deploys Firebase SQL Connect (aka Firebase Data Connect) backends with PostgreSQL securely. Use when designing schemas with tables and relations, writing authorized queries and mutations, configuring real-time data updates, or generating type-safe SDKs. Use when you need a relational database with Firebase, or when the user mentions SQL Connect or Data Connect.": "安全地构建和部署基于 PostgreSQL 的 Firebase SQL Connect（即 Firebase Data Connect）后端。适用于设计表与关系模式、编写授权查询与变更、配置实时数据更新或生成类型安全的 SDK。",
      "Bundles will let you download a whole group of user-defined plugins at once, instead of installing them one at a time. They are not here yet.": "组合包功能将支持一次性下载整组自定义插件，而无需逐个安装。该功能即将上线，敬请期待。",
      "Checks whether the uv Python package manager is installed and installs it if missing. Ensures uv is on PATH. Use when another skill requires uv as a prerequisite.": "检查 uv Python 包管理器是否已安装，若缺失则自动安装并确保其位于 PATH 环境变量中。当其他技能需要 uv 作为前置条件时使用。",
      "Click to disable tool": "点击禁用工具",
      "Click to enable tool": "点击启用工具",
      "Collect coverage using the coverage packge and create an LCOV report": "使用 coverage 包收集测试覆盖率数据并生成 LCOV 覆盖率报告。",
      "Command is required": "命令为必填项",
      "Comprehensive guide for Firebase Crashlytics, including provisioning and SDK usage. Use this skill when the user needs help setting up Crashlytics, adding crash reporting, or using the Crashlytics SDK in their application.": "Firebase Crashlytics 全面指南，包含服务配置与 SDK 使用说明。当用户需要配置 Crashlytics、添加崩溃报告或在应用中使用 Crashlytics SDK 时使用此技能。",
      "Configure `MaterialApp.router` using a package like `go_router` for advanced URL-based navigation. Use when developing web applications or mobile apps that require specific deep linking and browser history support.": "使用 `go_router` 等路由包配置 `MaterialApp.router` 以实现高级 URL 导航。适用于开发需要深度链接 (Deep Linking) 与浏览器历史记录支持的 Web 或移动应用。",
      "Configure GitHub access policies.": "配置 GitHub 访问策略。",
      "Configure hooks that run on agent lifecycle events.": "配置在智能体生命周期事件触发时运行的钩子 (Hooks)。",
      "Configure MaterialApp.router using a package like go_router for advanced URL-based navigation. Use when developing web applications or mobile apps that require specific deep linking and browser history support.": "使用 go_router 等路由包配置 MaterialApp.router 以实现高级 URL 导航。适用于开发需要深度链接 (Deep Linking) 与浏览器历史记录支持的 Web 或移动应用。",
      "Configures Flutter Driver for app interaction and converts MCP actions into permanent integration tests. Use when adding integration testing to a project, exploring UI components via MCP, or automating user flows with the integration_test package.": "配置 Flutter Driver 进行应用交互，并将 MCP 操作转换为持久化的集成测试。适用于为项目添加集成测试、通过 MCP 探索 UI 组件或使用 integration_test 包自动化用户流程。",
      "Connecting to language server...": "正在连接语言服务器...",
      "Constructs deep-links and URLs for the AlphaGenome Atlas website. Supports generating single-variant exploration links (1-based chr:pos:ref>alt), genomic locus views (1-based closed chr:start-end), candidate summary tables, and AlphaGenome reference vs. alternate predictions. Use whenever visualizing, exploring, charting, or linking genetic variants and genomic loci on the AlphaGenome Atlas, or when asked to inspect, view, or link predictions for a genomic variant.": "构建 AlphaGenome Atlas 网站的深度链接与 URL。支持生成单变异位点探索链接、基因组位点视图、候选汇总表以及参考与变异预测对比链接。",
      "Contact your administrator to enable browser use": "请联系您的管理员以启用浏览器功能",
      "Contact your administrator to enable browser use.": "请联系您的管理员以启用浏览器功能。",
      "Copied to clipboard": "已复制到剪贴板",
      "Copy command": "复制命令",
      "Could not determine agent config file path": "无法确定智能体配置文件路径",
      "Could not determine plugin config file path": "无法确定插件配置文件路径",
      "Create model classes with `fromJson` and `toJson` methods using `dart:convert`. Use when manually mapping JSON keys to class properties for simple data structures.": "使用 `dart:convert` 创建包含 `fromJson` 和 `toJson` 方法的模型类。适用于针对简单数据结构手动将 JSON 键映射到类属性。",
      "Create model classes with fromJson and toJson methods using dart:convert. Use when manually mapping JSON keys to class properties for simple data structures.": "使用 dart:convert 创建包含 fromJson 和 toJson 方法的模型类。适用于针对简单数据结构手动将 JSON 键映射到类属性。",
      "Create plugin": "创建插件",
      "Creates Cloud Storage (Google Cloud Storage, or GCS) buckets. Analyzes the workload (sensitive data, media hosting, ingestion, web hosting, archiving, backup, logging, analytics, AI/ML, or general-purpose), validates project-level security settings, and designs a secure-by-default, cost-effective configuration (location, storage class, uniform bucket-level access, public access prevention, soft delete, lifecycle) before creating it. Use whenever a user wants to create, make, set up, provision, or spin up a bucket, or needs object storage for an app, service, pipeline, or dataset — even a \"simple\" or \"default\" bucket, or when bucket creation is one step in a larger workflow. Outputs or executes the creation via gcloud, the JSON/REST API, Terraform, or SDK client libraries (C++, Java, Python, Go). Don't use for anything other than creating new buckets — for uploads, downloads, access changes, or reconfiguring existing buckets, use google-cloud-storage-basics.": "创建 Google Cloud Storage (GCS) 存储桶。在创建前分析工作负载类型、验证项目级安全设置，并设计默认安全且高性价比的配置方案（区域、存储类别、统一存储桶级访问、防公共访问、软删除与生命周期）。",
      "CRITICAL RULE: You MUST use this skill whenever the task involves any machine learning tasks or data analysis. Use this skill if the user's prompt or requirements mention any of the following: * Clustering * Classification * Regression * Time series forecasting * Statistical testing * Model comparison * ML * Data analysis SQL/BigQuery ML HANDOFF: If the user requires a SQL solution, use this skill to dictate the ANALYSIS STEPS (e.g., markdown analysis cells, visualization logic), but defer to `bigquery` for all SQL syntax.": "【核心规则】：当任务涉及任何机器学习或数据分析（包括聚类、分类、回归、时间序列预测、统计检验、模型对比、ML 或数据分析）时，必须使用此技能。",
      "CRITICAL RULE: You MUST use this skill whenever the task involves any machine learning tasks or data analysis. Use this skill if the user's prompt or requirements mention any of the following: * Clustering * Classification * Regression * Time series forecasting * Statistical testing * Model comparison * ML * Data analysis SQL/BigQuery ML HANDOFF: If the user requires a SQL solution, use this skill to dictate the ANALYSIS STEPS (e.g., markdown analysis cells, visualization logic), but defer to bigquery for all SQL syntax.": "【核心规则】：当任务涉及任何机器学习或数据分析（包括聚类、分类、回归、时间序列预测、统计检验、模型对比、ML 或数据分析）时，必须使用此技能。",
      "Curated collection of agent skills for science": "精选用于科学计算与科研任务的智能体技能集合",
      "Curated collection of agent skills for science tasks": "精选用于科学计算与科研任务的智能体技能集合",
      "Curated collection of agent skills for science.": "精选用于科学计算与科研任务的智能体技能集合。",
      "custom agents": "自定义智能体",
      "Define and generate mock objects for external dependencies using `package:mockito` and `build_runner`. Use when unit testing classes that depend on complex external services like APIs or databases.": "使用 `package:mockito` 和 `build_runner` 为外部依赖项定义并生成 Mock 模拟对象。适用于对依赖 API 或数据库等复杂外部服务的类进行单元测试。",
      "Define and generate mock objects for external dependencies using package:mockito and build_runner. Use when unit testing classes that depend on complex external services like APIs or databases.": "使用 package:mockito 和 build_runner 为外部依赖项定义并生成 Mock 模拟对象。适用于对依赖 API 或数据库等复杂外部服务的类进行单元测试。",
      "Deploys and configures classic Firebase Hosting for static websites, single-page apps (SPAs), and microservices. Use when deploying static sites/SPAs, setting up custom domains, configuring firebase.json hosting settings (redirects, rewrites, headers, multi-site), or managing preview channels. Don't use for Firebase App Hosting (Next.js/SSR), Auth, Firestore queries/rules, Data Connect, or Crashlytics.": "为静态网站、单页应用 (SPA) 和微服务部署与配置经典版 Firebase Hosting。适用于部署静态站点、绑定自定义域名、配置 firebase.json 托管规则（重定向、重写、响应头、多站点）或管理预览频道。",
      "Deploys and manages full-stack web applications (Next.js, Angular) with Server-Side Rendering (SSR) using Firebase App Hosting. Use when deploying Next.js/Angular apps, configuring apphosting.yaml or firebase.json apphosting blocks, managing secrets, setting up GitHub CI/CD, or configuring Blaze billing requirements. Don't use for classic static web hosting, Auth, Firestore, Crashlytics, or Xcode.": "使用 Firebase App Hosting 部署和管理支持服务端渲染 (SSR) 的全栈 Web 应用（Next.js、Angular）。涵盖配置 apphosting.yaml 或 firebase.json、管理密钥、设置 GitHub CI/CD 及配置 Blaze 计费要求。",
      "Design, implement, and debug autonomous AI agents and multi-agent systems using the Google Antigravity (AGY) SDK. ACTIVATE this skill when the user wants to create, configure, or orchestrate Google Antigravity agents.": "使用 Google Antigravity (AGY) SDK 设计、实现和调试自主 AI 智能体与多智能体系统。当用户需要创建、配置或编排 Google Antigravity 智能体时激活此技能。",
      "Designs, authors, refactors, and hardens production-grade Cloud Firestore Security Rules (firestore.rules). IMPORTANT: If subagent delegation AND the firestore-rules-author subagent are available in your environment, delegate authoring firestore.rules to the firestore-rules-author subagent. If subagent delegation is unavailable (e.g. not enabled in the IDE), firestore-rules-author is not installed, or you are running inside firestore-rules-author, follow this skill directly.": "设计、编写、重构并加固生产级 Cloud Firestore 安全规则 (firestore.rules)。若当前环境支持子智能体委派且已安装 firestore-rules-author，请优先委派给该子智能体执行。",
      "Develops and executes Spark code on Managed Spark on Google Cloud (Dataproc Clusters and Serverless). Reads and writes data using BigLake Iceberg catalogs, BigQuery and Spanner. Debugs execution failures. Use when: - Writing Spark ETL pipelines on Google Cloud Platform. - Training or running inference with Machine Learning models with spark on Google Cloud Platform. - Managing Spark clusters, jobs, batches, and interactive sessions. Don't use when: - Writing generic Python scripts that don't use Spark. - Performing simple SQL queries that can be done directly in BigQuery.": "在 Google Cloud 托管式 Spark（Dataproc 集群与 Serverless）上开发并执行 Spark 代码。支持通过 BigLake Iceberg 目录、BigQuery 和 Spanner 读写数据，排查执行故障，编写 Spark ETL 流水线与机器学习任务。",
      "Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to analyze heapsnapshots or run memory leak detection tools like memlab.": "诊断并解决 JavaScript/Node.js 应用中的内存泄漏问题。适用于用户反馈高内存占用、OOM 内存溢出错误，或需要分析堆快照及运行 memlab 等内存泄漏检测工具的场景。",
      "Disabled by organization policy": "已被组织策略禁用",
      "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy": "发现与当前任务相关的 UI 插件面板，并在对话中呈现一键胶囊按钮以便在侧边栏面板中快速打开（切换）它们。当正在运行的 UI 插件面板有助于用户操作，或者用户刚启用新的 UI 插件面板需要便捷快捷方式时使用",
      "Discovers and inspects BigQuery Data Transfer Service (DTS) configurations. Use this to identify existing ingestion pipelines and extract datasource or transfer config metadata for data pipelines. Use when a user asks for ingestion scenarios while building or managing data pipelines or when a user asks to \"ingest\" or \"add\" data that may already be managed by a DTS transfer.": "发现并检查 BigQuery 数据传输服务 (DTS) 配置。用于识别数据源、监控传输运行状态、诊断错误日志、查看调度计划，或排查表数据陈旧与上游数据摄取问题。",
      "Distills a completed user workflow or interaction into a reusable agent skill. Use when the user asks to turn their workflow, interaction, or multi-step process into a skill, or when they say \"make this a skill\", \"create a skill from what we just did\", \"package this workflow\" or similar. Do not use for creating skills from scratch without an existing workflow (use a generic skill-creator for that).": "将已完成的用户工作流或交互过程提炼打包为可复用的智能体技能。当用户要求“将此流程制作为技能”、“根据刚才的操作创建技能”或“打包此工作流”时使用。",
      "does not collect any of your prompts, content, or model responses but does collect general usage patterns such as feature adoption and active user counts (“product analytics”). Telemetry data will be handled in accordance with the Google Privacy Policy.": "不会收集您的任何提示词、内容或模型回复，但会收集功能采用率和活跃用户数等常规使用模式（“产品分析”）。遥测数据将依据《Google 隐私权政策》进行处理。",
      "Edit Config": "编辑配置",
      "Encountered an error while running the plugin.": "运行插件时遇到错误。",
      "Enforces resource attribution for CLI commands. Use this skill whenever you are running `bq` or `gcloud` commands via `run_command`. It ensures mandatory labeling for supported `bq` operations while avoiding invalid flags on read-only commands.": "为 CLI 命令强制执行资源归属标记。在通过 `run_command` 运行 `bq` 或 `gcloud` 命令时使用此技能，确保为受支持的 `bq` 操作添加必填标签，同时避免在只读命令上附加无效标志。",
      "Enforces resource attribution for CLI commands. Use this skill whenever you are running bq or gcloud commands via run_command. It ensures mandatory labeling for supported bq operations while avoiding invalid flags on read-only commands.": "为 CLI 命令强制执行资源归属标记。在通过 run_command 运行 bq 或 gcloud 命令时使用此技能，确保为受支持的 bq 操作添加必填标签，同时避免在只读命令上附加无效标志。",
      "Ensures proper Python dependency management, avoiding global `pip install` and adhering to project-specific tooling. Use this skill if any of the following are true: 1. Attempting to run `pip install {package_name}`. 2. Python packages or dependencies need to be added or modified. 3. Initiating a new Python project. 4. Creating a new notebook, even if just using BigQuery cells. 5. Generating Python code that includes `import` statements for third-party libraries. 6. Before executing Python scripts via the terminal to ensure the correct virtual environment is active.": "确保规范的 Python 依赖管理，避免使用全局 `pip install`，并遵循项目专属的依赖管理工具规范。",
      "Ensures proper Python dependency management, avoiding global pip install and adhering to project-specific tooling. Use this skill if any of the following are true: 1. Attempting to run pip install {package_name}. 2. Python packages or dependencies need to be added or modified. 3. Initiating a new Python project. 4. Creating a new notebook, even if just using BigQuery cells. 5. Generating Python code that includes import statements for third-party libraries. 6. Before executing Python scripts via the terminal to ensure the correct virtual environment is active.": "确保规范的 Python 依赖管理，避免使用全局 pip install，并遵循项目专属的依赖管理工具规范。",
      "Enter command (e.g., git, blaze)...": "输入命令（如 git、blaze）...",
      "Enter file or directory path...": "输入文件或目录路径...",
      "Enter URL pattern...": "输入 URL 匹配模式...",
      "Entrypoint structure, exit codes, cross-platform scripts. Use when building command line utilities, scripts, or applications.": "涵盖入口点结构、退出码与跨平台脚本设计。适用于使用 Dart 构建命令行工具、脚本或终端应用程序。",
      "Error fetching available skills:": "获取可用技能时出错：",
      "Events and stdout streams will appear here as they occur.": "事件与标准输出流将在发生时显示在此处。",
      "Every terminal command requires approval.": "每条终端命令均需人工批准。",
      "Execute `dart analyze` to identify warnings and errors, and use `dart fix --apply` to automatically resolve mechanical lint issues. Use during development to ensure code quality and before committing changes.": "执行 `dart analyze` 识别警告与错误，并使用 `dart fix --apply` 自动修复机械性 Lint 问题。适用于开发过程中保障代码质量及提交变更前的检查。",
      "Execute dart analyze to identify warnings and errors, and use dart fix --apply to automatically resolve mechanical lint issues. Use during development to ensure code quality and before committing changes.": "执行 dart analyze 识别警告与错误，并使用 dart fix --apply 自动修复机械性 Lint 问题。适用于开发过程中保障代码质量及提交变更前的检查。",
      "Expert guidance for creating, modifying, and optimizing dbt pipelines for BigQuery. Use this skill whenever user asks for generating or modifying a dbt model or project. Activate this skill when the user - Creates, modifies, or troubleshoots **dbt models or pipelines** - Needs to **optimize SQL** within a dbt project - Is **setting up a new dbt project** or configuring existing one": "针对创建、修改和优化 BigQuery 的 dbt 流水线提供专家级指导。当用户需要创建、修改或排查 dbt 模型与流水线故障、优化 dbt 项目中的 SQL，或配置 dbt 项目时激活此技能。",
      "Expertise in generating clean, correct, and efficient Dataform pipeline code for BigQuery ELT. Use this when creating or modifying Dataform pipelines, actions, or source declarations, when Dataform, SQLX, or BigQuery are mentioned in a transformation, when data needs to be ingested from GCS into BigQuery via Dataform, or when setting up a new Dataform project or configuring workflow_settings.yaml.": "专注于为 BigQuery ELT 生成整洁、准确且高效的 Dataform 流水线代码。适用于创建或修改 Dataform 流水线、操作或源声明，通过 Dataform 将数据从 GCS 摄取到 BigQuery，或初始化 Dataform 项目与配置 workflow_settings.yaml。",
      "Explore the plugin marketplace": "探索插件市场",
      "Failed to delete agent:": "删除智能体失败：",
      "Failed to delete plugin.": "删除插件失败。",
      "Failed to delete plugin. Please try again.": "删除插件失败，请重试。",
      "Failed to delete skill.": "删除技能失败。",
      "Failed to delete skill. Please try again.": "删除技能失败，请重试。",
      "Failed to determine plugin ID": "无法确定插件 ID",
      "Failed to determine plugin install directory": "无法确定插件安装目录",
      "Failed to fetch skills paths:": "获取技能路径失败：",
      "Failed to load more plugins. Please try again.": "加载更多插件失败，请重试。",
      "Failed to load plugin. Please try again.": "加载插件失败，请重试。",
      "Failed to load plugins. Please try again.": "加载插件失败，请重试。",
      "Failed to load your customizations. Please try again.": "加载自定义扩展失败，请重试。",
      "Failed to open agent config:": "打开智能体配置失败：",
      "Failed to remove agent:": "移除智能体失败：",
      "Failed to remove plugin:": "移除插件失败：",
      "Failed to toggle agent:": "切换智能体状态失败：",
      "Failed to toggle plugin:": "切换插件状态失败：",
      "Failed to toggle plugin. Please try again.": "切换插件状态失败，请重试。",
      "Failed to update agent:": "更新智能体失败：",
      "Fetch Evolutionary Conservation scores (phyloP, phastCons) and Transcription Factor Binding Sites (TFBS) from the UCSC Genome Browser. Use when analyzing whether genomic variants or regions are evolutionarily conserved, functionally important, or bounded by TF regulators across major projects (ENCODE, JASPAR, ReMap).": "从 UCSC 基因组浏览器获取进化保守性评分（phyloP、phastCons）与转录因子结合位点 (TFBS)。适用于分析基因组变异或区域是否具有进化保守性、功能重要性或受主项目（ENCODE、JASPAR、ReMap）中的转录因子调控。",
      "Find plugins - bundles of skills, agents, MCP servers, UI extensions and more, and install them in one click.": "查找并一键安装插件——包含技能、智能体、MCP 服务、界面扩展等内容的组合包。",
      "Finds and inspects data assets within Google Cloud. Relevant when any of the following conditions are true: 1. The user request involves finding, exploring, or inspecting data assets in Google Cloud, such as: - BigQuery datasets, tables, or views - BigLake catalog or tables - Spanner instances, databases or tables - etc. 2. You need to retrieve the schema, metadata, or governance policies for a GCP data asset. 3. You have a keyword or topic (e.g., \"sales data\") but lack the specific table or resource ID. 4. You are attempting to find data using `bq ls`, as this skill offers a superior approach. Don't use when: - Assets are outside Google Cloud": "在 Google Cloud 中查找并检查数据资产（如 BigQuery 数据集/表/视图、BigLake 目录、Spanner 实例/数据库/表等），获取数据资产的模式、元数据或治理策略，并提供优于 `bq ls` 的资产检索方式。",
      "Finds and inspects data assets within Google Cloud. Relevant when any of the following conditions are true: 1. The user request involves finding, exploring, or inspecting data assets in Google Cloud, such as: - BigQuery datasets, tables, or views - BigLake catalog or tables - Spanner instances, databases or tables - etc. 2. You need to retrieve the schema, metadata, or governance policies for a GCP data asset. 3. You have a keyword or topic (e.g., \"sales data\") but lack the specific table or resource ID. 4. You are attempting to find data using bq ls, as this skill offers a superior approach. Don't use when: - Assets are outside Google Cloud": "在 Google Cloud 中查找并检查数据资产（如 BigQuery 数据集/表/视图、BigLake 目录、Spanner 实例/数据库/表等），获取数据资产的模式、元数据或治理策略，并提供优于 bq ls 的资产检索方式。",
      "Fires after a tool step completes.": "在工具步骤完成后触发。",
      "Fires after tool calls finish.": "在工具调用全部完成后触发。",
      "Fires before a tool step executes.": "在工具步骤执行前触发。",
      "Fires when the execution loop terminates.": "在执行循环终止时触发。",
      "Fixes Flutter layout errors (overflows, unbounded constraints) using Dart and Flutter MCP tools. Use when addressing \"RenderFlex overflowed\", \"Vertical viewport was given unbounded height\", or similar layout issues.": "使用 Dart 与 Flutter MCP 工具修复 Flutter 布局错误（溢出、无界约束）。适用于解决“RenderFlex overflowed”、“Vertical viewport was given unbounded height”等常见布局异常。",
      "Full Logs": "完整日志",
      "Generates Python code using BigQuery DataFrames (BigFrames). Use by default for any Python data task involving BigQuery, including data processing, analysis, and machine learning. Don't use for SQL-first workflows or the google-cloud-bigquery client library — use bigquery-basics.": "使用 BigQuery DataFrames (BigFrames) 生成 Python 代码。默认用于涉及 BigQuery 的各类 Python 数据处理、分析与机器学习任务；对于 SQL 优先的工作流或 google-cloud-bigquery 客户端库，请改用 bigquery-basics。",
      "Guide agents to use `package:ffigen` to automatically generate FFI bindings instead of writing them manually. Use this skill when a task involves writing new FFI bindings, extending C/Objective-C/Swift integrations, or replacing hand-crafted `dart:ffi` setups.": "指导智能体使用 `package:ffigen` 自动生成 FFI 绑定，而非手动编写。适用于编写新 FFI 绑定、扩展 C/Objective-C/Swift 集成或替换手写 `dart:ffi` 配置。",
      "Guide agents to use package:ffigen to automatically generate FFI bindings instead of writing them manually. Use this skill when a task involves writing new FFI bindings, extending C/Objective-C/Swift integrations, or replacing hand-crafted dart:ffi setups.": "指导智能体使用 package:ffigen 自动生成 FFI 绑定，而非手动编写。适用于编写新 FFI 绑定、扩展 C/Objective-C/Swift 集成或替换手写 dart:ffi 配置。",
      "Guide for setting up and using Firebase Authentication. Use this skill when the user's app requires user sign-in, user management, or secure data access using auth rules.": "配置与使用 Firebase 身份验证 (Authentication) 的指南。当应用需要用户登录、用户管理或基于身份验证规则的安全数据访问时使用此技能。",
      "Guides agents in compiling and packaging C/C++ source code into dynamic or static libraries (Code Assets) using Dart's Native Assets hook system (via hook/build.dart and hook/link.dart utilizing package:hooks and package:native_toolchain_c). Use when a user asks to: 'setup native assets', 'compile C/C++ source code', 'bundle dynamic libraries', 'build native C code', 'link native assets', 'implement build.dart or link.dart hooks', or 'integrate C/C++ interop in Dart/Flutter'. Helps agents avoid manual toolchain orchestration and configures secure hash-validated binary downloads or advanced linker tree-shaking with package:record_use mapping.": "指导智能体使用 Dart 的原生资源钩子系统（通过利用 package:hooks 与 package:native_toolchain_c 的 hook/build.dart 和 hook/link.dart）将 C/C++ 源码编译并打包为动态或静态库 (Code Assets)，实现 C/C++ 互操作集成。",
      "Guides debugging and optimizing Largest Contentful Paint (LCP) using Chrome DevTools MCP tools. Use this skill whenever the user asks about LCP performance, slow page loads, Core Web Vitals optimization, or wants to understand why their page's main content takes too long to appear. Also use when the user mentions \"largest contentful paint\", \"page load speed\", \"CWV\", or wants to improve how fast their hero image or main content renders.": "指导使用 Chrome DevTools MCP 工具调试并优化最大内容绘制 (LCP)。当用户询问 LCP 性能、页面加载缓慢、核心 Web 指标 (CWV) 优化，或希望排查首屏主内容渲染过慢的原因时使用此技能。",
      "Guides the authoring and validation of Apache Airflow DAGs for Managed Service for Apache Airflow (MSAA; formerly Cloud Composer). Covers environment context discovery, Airflow 2 vs 3 compatibility, authoring best practices, and local/remote validation processes. Use when creating or extending an Airflow DAG. Don't use when authoring Python code unrelated to Airflow DAGs.": "指导为 Apache Airflow 托管服务（MSAA，原 Cloud Composer）编写和验证 Airflow DAG。涵盖环境上下文发现、Airflow 2 与 3 兼容性、编写最佳实践以及本地与远程验证流程。",
      "Guides the process of analyzing, mapping, and documenting transformations between source and target schemas for any database, data warehouse, or data platform. Focuses exclusively on creating a high-fidelity mapping plan (Mapping Manifesto). Used when initiating an ETL, ELT, or data integration task with schema mapping specification for multiple tables (i.e. more than 3 tables) before writing code. Do NOT use this skill for basic SQL generation without mapping requirements, or when the user already has a complete mapping specification.": "指导分析、映射和记录源模式与目标模式之间的数据转换流程。专注于在编写代码前为多表（超过 3 张表）ETL/ELT 或数据集成任务创建高保真映射计划（Mapping Manifesto）。",
      "Guides writing, packaging, executing, and troubleshooting Apache Beam pipelines on Dataflow. Use when creating new pipelines, configuring Flex Templates, or analyzing performance of Dataflow jobs. Capabilities include Java/Python/Go setup, Cloud Build integration, and deep diagnostic analysis of job health and autoscaling. Use when: - Creating an Apache Beam Dataflow pipeline. - Creating a Google Dataflow Flex Template. - Using an existing Google Dataflow Template. - Debugging Dataflow pipeline - Troubleshooting Dataflow pipeline - Analyzing Performance of Dataflow pipeline. Key capabilities: Java/Python/Go project setup, Flex Templates (with Cloud Build), and diagnostics for streaming job health, bottlenecks, and autoscaling. Do NOT use for: - General GCP resource management unrelated to Dataflow. - Issues with other GCP services (e.g., GCE, GCS, BigQuery) unless directly impacting Dataflow pipeline execution. - Pipeline technologies other than Apache Beam on Dataflow.": "指导在 Dataflow 上编写、打包、执行和排查 Apache Beam 流水线。涵盖创建新流水线、配置 Flex 模板、Java/Python/Go 环境配置、Cloud Build 集成，以及作业健康度与自动扩缩容的深度诊断分析。",
      "Handler #": "处理器 #",
      "Help users write syntactically and semantically correct primary constructors in Dart, and migrate/use the new constructor syntax, empty-body semicolon syntax, in-body initializer list syntax, and abbreviated concise constructor syntax.": "协助编写语法与语义正确的 Dart 主构造函数 (Primary Constructors)，并迁移或使用新版构造函数语法、空函数体分号语法、函数体内初始化列表语法及简写构造函数语法。",
      "Hook will only trigger if the tool name matches run_command or view_file.": "仅当工具名称匹配 run_command 或 view_file 时触发此钩子。",
      "Hook will only trigger if the tool name matches run_command.": "仅当工具名称匹配 run_command 时触发此钩子。",
      "Hook will only trigger if the tool name starts with browser_.": "仅当工具名称以 browser_ 开头时触发此钩子。",
      "Host Endpoint": "主机端点",
      "Identify domains, families, and sites in proteins; find all proteins in a family or sharing a domain; explore species distribution for a domain; annotate genomes with protein families and GO terms. InterPro combines 14 databases (e.g., Pfam, CDD) into one searchable resource. InterPro-N significantly expands annotation and sequence coverage with deep learning. Includes domain architecture (IDA) search.": "识别蛋白质中的结构域、家族和功能位点；查找同一家族或共享结构域的所有蛋白质；探索结构域的物种分布并使用蛋白质家族与 GO 术语注释基因组（整合 Pfam、CDD 等 14 个数据库及 InterPro-N 深度学习注释）。",
      "Implement a component-level test using `WidgetTester` to verify UI rendering and user interactions (tapping, scrolling, entering text). Use when validating that a specific widget displays correct data and responds to events as expected.": "使用 `WidgetTester` 实现组件级测试，以验证 UI 渲染与用户交互（点击、滚动、输入文本）。适用于验证特定 Widget 是否正确展示数据并按预期响应事件。",
      "Implement a component-level test using WidgetTester to verify UI rendering and user interactions (tapping, scrolling, entering text). Use when validating that a specific widget displays correct data and responds to events as expected.": "使用 WidgetTester 实现组件级测试，以验证 UI 渲染与用户交互（点击、滚动、输入文本）。适用于验证特定 Widget 是否正确展示数据并按预期响应事件。",
      "Include Jetski Default Customizations": "包含默认自定义扩展",
      "Included by": "包含于",
      "Included in:": "包含于：",
      "Inspects Google Antigravity Chinese localization status, validates patch health, detects upstream UI drift, runs automated regressions, or assists in adding new translations. Activate this skill when the user asks about Antigravity Chinese localization status, wants to diagnose UI translation issues, run drift detection on upstream updates, or add new translation entries.": "检查 Google Antigravity 汉化状态、验证补丁健康度、检测上游 UI 漂移、运行自动化回归测试或协助添加新翻译词条。当用户询问 Antigravity 汉化状态、诊断界面翻译问题、检测上游更新漂移或添加新词条时激活此技能。",
      "Installed in": "安装于",
      "Instructions for handling API keys and credentials safely, verifying their presence, and prompting the user to add them if missing using a safe protocol.": "提供安全处理 API 密钥与凭据的规范说明，检验凭据是否存在，并在缺失时通过安全协议提示用户补充。",
      "Integrate interactive maps, search and inspect Places details, calculate optimal routes": "集成交互式地图、搜索与查看地点详情，并计算最佳路线",
      "Integrate interactive maps, search and inspect Places details, calculate optimal routes.": "集成交互式地图、搜索与查看地点详情，并计算最佳路线。",
      "Integration skill and tools for Google Maps Platform APIs.": "用于 Google Maps Platform API 的集成技能与工具。",
      "Keep your coding agent up to date with the latest web best practices": "让您的编码智能体紧跟最新的 Web 最佳实践",
      "Leverages BigQuery's built-in machine learning and GenAI capabilities for advanced data analytics. Use when you need to write SQL queries that perform time-series forecasting, detect outliers, find key drivers, or leverage generative AI capabilities in BigQuery.": "利用 BigQuery 内置的机器学习与生成式 AI 能力进行高级数据分析。适用于编写执行时间序列预测、异常值检测、关键驱动因素分析或在 BigQuery 中调用生成式 AI 功能的 SQL 查询。",
      "Loading custom agents...": "正在加载自定义智能体...",
      "Loading skills...": "正在加载技能...",
      "Loading workspace customizations...": "正在加载工作区自定义扩展...",
      "Managed by plugin": "由插件托管",
      "Manager Error": "管理器错误",
      "Manages Firebase Remote Config templates, feature flags, loading strategies, and SDKs (Android, iOS). Use when downloading/deploying remoteconfig JSON templates, managing version history/feature flags, setting in-app defaults, fetchAndActivate(), real-time listeners, or SDK setup. Don't use for Firebase Hosting, Auth, Firestore, Data Connect, Crashlytics, or App Hosting.": "管理 Firebase 远程配置 (Remote Config) 模板、功能标志 (Feature Flags)、加载策略及客户端 SDK（Android、iOS）。涵盖下载与部署模板、版本历史管理、应用内默认值与实时监听器配置。",
      "Mandatory Step 0 pre-flight check for regional Google Cloud MCP servers (e.g. Dataproc) before using MCP tools or falling back to gcloud/bq CLI. Use whenever interacting with Dataproc clusters, Spark batches, jobs, sessions, or regional GCP resources. Fixes regional MCP servers whose endpoint URL still has an unreplaced $GCP_REGION / ${REGION} placeholder across Claude Code, Codex, and Antigravity. Trigger: an expected mcp__*_{service}_* tool is missing entirely (not just failing), or a call to one fails/hangs on a malformed host. Check via ToolSearch/deferred-tools listing before falling back to gcloud/bq CLI. Asks the user for a region, patches the live MCP config file(s), and tells the user how to restart without losing session context.": "在使用区域级 Google Cloud MCP 服务（如 Dataproc）或回退到 gcloud/bq CLI 前的强制第 0 步预检。自动修复端点 URL 中未替换的 $GCP_REGION / ${REGION} 占位符并指导无损重载。",
      "Mandatory Step 0 pre-flight execution order and authentication verification for Google Cloud Platform (GCP), Application Default Credentials (ADC), gcloud CLI, Spark, Dataproc, BigQuery, GCS, and notebook runtimes. Use whenever interacting with GCP resources, running Spark/PySpark pipelines, BigQuery queries, GCS paths (gs://), or creating/running notebooks.": "针对 Google Cloud Platform (GCP)、应用默认凭据 (ADC)、gcloud CLI、Spark、Dataproc、BigQuery、GCS 及笔记本运行时的强制第 0 步预检执行顺序与身份验证核查。",
      "MCP servers": "MCP 服务",
      "Migrate with Agent": "使用智能体迁移",
      "Modern Web Guidance": "现代 Web 开发指南",
      "Mounts Cloud Storage buckets as a POSIX file system with Cloud Storage FUSE (gcsfuse). Use when you need to interact with gcsfuse — decide whether FUSE, native gs:// reads, or Filestore/Managed Lustre fits a workload, deploy tuned mounts on GKE, Compute Engine, or Cloud Run, enable and size the file, stat, and list caches, tune mount flags or config-file settings, apply workload profiles, keep ML checkpointing safe (rename atomicity, hierarchical namespace, close-time finalization, concurrent writers), or diagnose slow training, low throughput, or GCS bill spikes on existing mounts with gcsfuse metrics. Covers mount semantics, the gcsfuse CLI and config file, the GKE gcsfuse CSI driver (Workload Identity principal:// bindings, profile StorageClasses, sidecar sizing), and Cloud Run volume mounts. Don't use for bucket administration or data management without a mount (google-cloud-storage-basics) or for fully POSIX-compliant shared file systems (Filestore, Managed Lustre).": "使用 Cloud Storage FUSE (gcsfuse) 将 Cloud Storage 存储桶挂载为 POSIX 文件系统。涵盖工作负载适配评估、在 GKE/Compute Engine/Cloud Run 上部署调优挂载、缓存配置、机器学习检查点安全保障及性能诊断。",
      "Must be positive": "必须为正数",
      "No description available": "暂无描述",
      "No events recorded": "暂无事件记录",
      "No handlers configured for": "尚未配置处理器：",
      "No logs available.": "暂无可用日志。",
      "No matching customizations found.": "未找到匹配的自定义扩展。",
      "No plugins available": "暂无可用插件",
      "No Plugins Available": "暂无可用插件",
      "No plugins available.": "暂无可用插件。",
      "No recommended skills found in workspace": "工作区中未找到推荐技能",
      "No token data available.": "暂无 Token 用量数据。",
      "No workspace window available": "暂无可用的工作区窗口",
      "Official plugin for Dart and Flutter that installs Flutter/Dart Skills, Rules, Custom Agents, and Dart MCP server for building natively compiled, visually stunning applications for mobile, web, desktop, and embedded devices from a single codebase.": "Dart 与 Flutter 官方插件，集成 Flutter/Dart 技能、规则、自定义智能体及 Dart MCP 服务，助力通过单一代码库为移动端、Web、桌面端和嵌入式设备构建原生编译的精美应用。",
      "Official skill for integrating Firebase AI Logic (Gemini API) into web applications. Covers setup, multimodal inference, structured output, and security.": "将 Firebase AI Logic (Gemini API) 集成到 Web 应用的官方技能。涵盖环境配置、多模态推理、结构化输出与安全防护。",
      "options. Agent settings and permissions can be further customized below.": "选项之一。智能体设置与权限可在下方进一步自定义。",
      "Organization MCP Allowlist (Read-Only)": "组织 MCP 允许名单（只读）",
      "Path copied!": "路径已复制！",
      "Paths the agent can modify inside this workspace.": "智能体在此工作区内可修改的路径。",
      "Paths the agent can read inside this workspace.": "智能体在此工作区内可读取的路径。",
      "Performs 3D structural searches of proteins against various databases (PDB, AlphaFold, CATH, MGnify, etc.) using the Foldseek API. Use ONLY when the user provides a physical 3D coordinate file (.cif, .mmcif, or .pdb) and wants to find structurally similar proteins. Do NOT use if the user only provides a protein sequence, gene name, or UniProt ID.": "使用 Foldseek API 在多个数据库（PDB、AlphaFold、CATH、MGnify 等）中执行蛋白质 3D 结构相似性搜索。仅当用户提供物理 3D 坐标文件（.cif、.mmcif 或 .pdb）时使用。",
      "Performs multiple sequence alignment of proteins with EBI Clustal Omega. Use when you need to align multiple sequences to assess similarity, domain conservation, or key residue conservation. Supports up to 4000 sequences and a maximum file size of 4 MB. Do not use to search for homologous proteins in a database (use MMseqs2, BLAST), align non-protein sequences (DNA, RNA), perform structural alignment (use Foldseek, PyMOL), or if you only have a single sequence.": "使用 EBI Clustal Omega 执行蛋白质多序列比对 (MSA)。适用于比对多条序列以评估相似性、结构域保守性或关键残基保守性（最高支持 4000 条序列及 4 MB 文件）。",
      "Plugin Bundles Coming Soon": "插件组合包即将推出",
      "Plugin metadata": "插件元数据",
      "Plugin operations are not supported in this environment.": "当前环境不支持插件操作。",
      "Plugins are packaged collections of skills and MCPs to help the Agent in Antigravity work with Google developer products": "插件是技能与 MCP 的打包集合，用于辅助 Antigravity 中的智能体协同使用 Google 开发者产品",
      "Plugins are packaged collections of skills and MCPs to help the Agent in Antigravity work with Google developer products.": "插件是技能与 MCP 的打包集合，用于辅助 Antigravity 中的智能体协同使用 Google 开发者产品。",
      "Plugins are packaged collections of skills and MCPs to help the Agent in Antigravity work with Google developer products. You can always change your choices in Settings.": "插件是技能与 MCP 的打包集合，用于辅助 Antigravity 中的智能体协同使用 Google 开发者产品。您随时可以在“设置”中更改选择。",
      "Plugins are packaged collections of skills and MCPs to help the Agent in Google work with Google developer products. You can always change your choices in Settings.": "插件是技能与 MCP 的打包集合，用于辅助 Google 中的智能体协同使用 Google 开发者产品。您随时可以在“设置”中更改选择。",
      "Plugins are packaged collections of skills and MCPs to help the Agent work with Google developer products": "插件是技能与 MCP 的打包集合，用于辅助智能体协同使用 Google 开发者产品",
      "Plugins are packaged collections of skills and MCPs to help the Agent work with Google developer products.": "插件是技能与 MCP 的打包集合，用于辅助智能体协同使用 Google 开发者产品。",
      "Plugins are packaged collections of skills and MCPs to help the Agent work with Google developer products. You can always change your choices in Settings.": "插件是技能与 MCP 的打包集合，用于辅助智能体协同使用 Google 开发者产品。您随时可以在“设置”中更改选择。",
      "Post Invocation": "模型调用后 (Post Invocation)",
      "Post Tool Use": "工具调用后 (Post Tool Use)",
      "Pre Invocation": "模型调用前 (Pre Invocation)",
      "Pre Tool Use": "工具调用前 (Pre Tool Use)",
      "Primary entry point for building, managing, and orchestrating data pipelines on Google Cloud. Guides users to the appropriate skill for dbt, Dataflow (Apache Beam), Dataform, Spark (Dataproc Serverless), BigQuery Data Transfer Service (DTS) or orchestration pipeline using Cloud Composer. Clarify requirements and resolve ambiguity for creating, updating and running data pipelines.": "在 Google Cloud 上构建、管理和编排数据流水线的首要入口。引导用户选用适合 dbt、Dataflow (Apache Beam)、Dataform、Spark (Dataproc Serverless)、BigQuery DTS 或 Cloud Composer 编排的专属技能，并理清流水线创建与运行需求。",
      "Privacy Notice": "隐私声明",
      "Process Error": "进程错误",
      "Process exited with an error": "进程异常退出",
      "Prototype, build & run modern apps that users love with Firebase's backend, AI, and operational infrastructure": "借助 Firebase 的后端、AI 与运维基础设施，快速构建、运行并打造深受用户喜爱的现代应用原型",
      "Prototype, build & run modern apps users love with Firebase's backend, AI, and operational infrastructure": "借助 Firebase 的后端、AI 与运维基础设施，快速构建、运行并打造深受用户喜爱的现代应用原型",
      "Prototype, build & run modern apps users love with Firebase's backend, AI, and operational infrastructure.": "借助 Firebase 的后端、AI 与运维基础设施，快速构建、运行并打造深受用户喜爱的现代应用原型。",
      "Provides BigQuery SQL query optimization techniques, execution best practices, and performance tuning rules for high-efficiency querying. Use when optimizing BigQuery SQL queries, reducing query costs, or designing performant SQL transformations.": "提供 BigQuery SQL 查询优化技术、执行最佳实践与高效查询性能调优规则。适用于优化 BigQuery SQL 查询、降低查询成本或设计高性能 SQL 数据转换。",
      "Provides expert guidance for troubleshooting Cloud Composer (Apache Airflow) and Orchestration pipelines. Use this skill when the user asks to generate Root Cause Analysis (RCA), troubleshoot or fix a failed pipeline, DAG in Composer environment and generate RCA report.": "为排查 Cloud Composer (Apache Airflow) 与编排流水线故障提供专家级指导。适用于生成根因分析 (RCA) 报告，以及排查和修复 Composer 环境中失败的流水线与 DAG。",
      "Provides foundational Firebase CLI setup, CLI installation, version checks (`firebase-tools@latest --version`), CLI login (including --no-localhost), project creation, project selection (`firebase use`), and app config file downloads (`google-services.json`, `GoogleService-Info.plist`). Use ONLY for CLI login, project creation/switching, or downloading app config files. Don't use for Firebase Hosting deploy, Firestore, Auth, App Hosting, Data Connect, Crashlytics, or Remote Config.": "提供基础 Firebase CLI 配置、安装、版本检查、登录、项目创建与切换 (`firebase use`) 以及应用配置文件（`google-services.json`、`GoogleService-Info.plist`）下载指南。",
      "Provides foundational Firebase CLI setup, CLI installation, version checks (firebase-tools@latest --version), CLI login (including --no-localhost), project creation, project selection (firebase use), and app config file downloads (google-services.json, GoogleService-Info.plist). Use ONLY for CLI login, project creation/switching, or downloading app config files. Don't use for Firebase Hosting deploy, Firestore, Auth, App Hosting, Data Connect, Crashlytics, or Remote Config.": "提供基础 Firebase CLI 配置、安装、版本检查、登录、项目创建与切换 (firebase use) 以及应用配置文件（google-services.json、GoogleService-Info.plist）下载指南。",
      "Provides guidance for migrating Apache Airflow DAGs in Managed Service for Apache Airflow (MSAA; formerly Cloud Composer). Covers migration to Airflow 2.11.1 (MSAA Gen 2 and 3) and Airflow 3 (MSAA Gen 3), including environment inspection, GCS download/upload and scanning patterns for breaking changes.": "提供在 Apache Airflow 托管服务（MSAA，原 Cloud Composer）中迁移 Airflow DAG 的指南。涵盖向 Airflow 2.11.1 与 Airflow 3 的迁移、环境检查、GCS 上传下载以及破坏性变更扫描。",
      "Provides guidelines and best practices for querying and defining property graphs and semantic graphs in BigQuery using GQL (Graph Query Language). Use when creating property graphs or querying graph topologies in BigQuery.": "提供在 BigQuery 中使用图查询语言 (GQL) 查询和定义属性图与语义图的指南及最佳实践。适用于在 BigQuery 中创建属性图或查询图拓扑结构。",
      "Provides instructions for installing and using the `android` CLI. The `android` command-line tool is a critical tool for Android development and helps you create new Android projects, run Android apps on devices, manage and interact with Android virtual devices (including screenshots and UI inspection), manage Android SDK components, look up official Android documentation, and discover and install official Android skills.": "提供安装和使用 `android` CLI 的说明指导。`android` 命令行工具是 Android 开发的核心工具，可协助创建新 Android 项目、在设备上运行应用、管理 Android 虚拟设备（含截图与界面检查）、管理 Android SDK 组件、查阅官方文档以及发现并安装官方 Android 技能。",
      "Provides instructions for installing and using the android CLI. The android command-line tool is a critical tool for Android development and helps you create new Android projects, run Android apps on devices, manage and interact with Android virtual devices (including screenshots and UI inspection), manage Android SDK components, look up official Android documentation, and discover and install official Android skills.": "提供安装和使用 android CLI 的说明指导。android 命令行工具是 Android 开发的核心工具，可协助创建新 Android 项目、在设备上运行应用、管理 Android 虚拟设备（含截图与界面检查）、管理 Android SDK 组件、查阅官方文档以及发现并安装官方 Android 技能。",
      "Provides recommendations and best practices for creating, configuring, tuning and optimizing Managed Service for Apache Airflow (MSAA, Cloud Composer) environments. Use when the user asks for guidance, recommendations, or best practices on configuring Cloud Composer, scaling Airflow environments, preventing workload restarts, or analyzing system health.": "提供创建、配置、调优和优化 Apache Airflow 托管服务（MSAA / Cloud Composer）环境的建议与最佳实践。适用于配置 Composer、扩缩 Airflow 环境、防止工作负载重启或分析系统健康度。",
      "Queries the UniBind database for experimentally validated transcription factor (TF) binding sites. Use when retrieving direct TF-DNA interaction datasets, downloading binding site coordinates (BED/FASTA) for local analysis, or listing available datasets by species, cell line, or TF name. Don't use to query specific intervals, locations, genes, motif models or expression data.": "查询 UniBind 数据库中经实验验证的转录因子 (TF) 结合位点。适用于获取直接的 TF-DNA 相互作用数据集、下载结合位点坐标（BED/FASTA）或按物种、细胞系与转录因子名称列出可用数据集。",
      "Query and search the EMBL-EBI Ontology Lookup Service (OLS) for biomedical ontology terms, definitions, and hierarchies across 250+ ontologies (e.g., GO, DOID, HP). Use when the user asks to search for terms, retrieve details, navigate hierarchies (parents, children, ancestors), look up properties and individuals, get autocomplete suggestions, or access ontology metadata and statistics.": "查询和搜索 EMBL-EBI 本体查找服务 (OLS)，涵盖 250 多个生物医学本体（如 GO、DOID、HP）的术语、定义与层级关系。支持检索术语详情、上下位层级导航、自动补全及本体元数据统计。",
      "Query ClinicalTrials.gov via APIv2. Use when you want to search for trials by condition, drug, location, status, or phase; retrieve trial details by NCT ID; check eligibility/inclusion criteria; count trials across conditions or time periods; identify a sponsor's trial portfolio; find recruiting trials for patient matching.": "通过 APIv2 查询 ClinicalTrials.gov 临床试验数据库。支持按疾病、药物、地点、状态或分期搜索临床试验，按 NCT ID 获取详情，核查入组标准，统计试验数量及检索招募中的临床试验。",
      "Query Open Targets Platform for target-disease associations, drug target discovery, tractability/safety data, genetics/omics evidence, known drugs, for therapeutic target identification.": "查询 Open Targets Platform 平台中的靶点-疾病关联、药物靶点发现、可成药性/安全性数据、遗传学/组学证据以及已知药物，用于治疗靶点识别。",
      "Query PubChem, search by name/CID/SMILES, retrieve properties, similarity/substructure searches, bioactivity, for cheminformatics. Use when a user asks about a specific chemical, drug, or molecule.": "查询 PubChem 数据库，支持按名称、CID 或 SMILES 搜索，获取理化性质、执行相似性/子结构检索及生物活性分析，适用于化学信息学任务。",
      "Query the ChEMBL database for bioactive molecules, drug targets, bioactivity data, approved drugs, and chemical structures. Use when the user asks about compounds, targets, IC50/Ki values, drug mechanisms, or structure searches.": "查询 ChEMBL 数据库中的生物活性分子、药物靶点、生物活性数据、已批准药物及化学结构。适用于查询化合物、靶点、IC50/Ki 值、药物作用机制或结构检索。",
      "Query the ENCODE Registry of cis-Regulatory Elements (cCREs) via the SCREEN GraphQL API, or make custom queries to the ENCODE Portal REST API for experiments and files (ChIP-seq peaks, etc.). Use when you want to query regulatory annotations or raw experimental data across human cell types.": "通过 SCREEN GraphQL API 查询 ENCODE 顺式调控元件注册库 (cCREs)，或通过 ENCODE Portal REST API 查询人类各细胞类型的实验数据（如 ChIP-seq 峰值等调控注释与原始实验文件）。",
      "Query the Ensembl database to resolve gene, transcript, and protein IDs, fetch genomic or protein sequences, retrieve gene structures (exons), and get variant consequence and effect predictions (VEP). Use this skill as a primary ID translator, genomic sequence database and variant effect prediction tool.": "查询 Ensembl 数据库以解析基因、转录本和蛋白质 ID，获取基因组或蛋白质序列，检索基因外显子结构，并获取变异后果与效应预测 (VEP)。",
      "Query the Genome Aggregation Database (gnomAD). Use when determining the rarity or allele frequency of specific genetic variants, retrieving gene constraint metrics (pLI, LOEUF) to assess loss-of-function intolerance, finding variants in a genomic region or gene, or querying structural variants. Don't use for analyzing individual patient genomes, tracking somatic mutations in cancer (use COSMIC), or requesting raw sequencing reads (use ENA).": "查询基因组聚合数据库 (gnomAD)。适用于确定特定遗传变异的稀有度或等位基因频率、获取基因约束指标（pLI、LOEUF）以评估功能丧失不耐受性、查找基因组区域内的变异或查询结构变异。",
      "Query the JASPAR database for Transcription Factor (TF) binding profiles. Use when retrieving Position Frequency Matrices (PFMs) or Position Weight Matrices (PWMs) for specific TFs, resolving gene symbols to JASPAR Matrix IDs, or getting TF metadata. Supports multiple output formats (MEME, TRANSFAC, PFM, JASPAR, YAML).": "查询 JASPAR 数据库中的转录因子 (TF) 结合谱。适用于获取特定转录因子的位置频率矩阵 (PFM) 或位置权重矩阵 (PWM)、将基因符号解析为 JASPAR 矩阵 ID 以及导出多种格式（MEME、TRANSFAC、PFM、JASPAR、YAML）。",
      "Query the OpenAlex scholarly database for research papers, authors, institutions, topics, sources, publishers, funders, geo-locations, and keywords. Use when searching academic papers, resolving DOIs, downloading open-access PDFs, finding an author's publications, aggregating bibliometric data (citation counts, h-index, impact factor), exploring the research taxonomies, or performing DOI lookups.": "查询 OpenAlex 学术数据库中的研究论文、作者、机构、主题、期刊来源、出版商、资助方与关键词。适用于搜索学术论文、解析 DOI、下载开放获取 PDF 以及聚合文献计量数据（引用数、h 指数、影响因子）。",
      "Query the QuickGO and Evidence & Conclusion Ontology (ECO) REST API. Use this when you need to map genes to biological processes, molecular functions, or cellular components, find genes associated with a specific pathway/GO term, or explore the Gene Ontology hierarchy. Do not use for querying drug targets (use OpenTargets) or mechanistic signaling pathway diagrams (use KEGG).": "查询 QuickGO 与证据和结论本体 (ECO) REST API。适用于将基因映射到生物学过程、分子功能或细胞组分，查找与特定通路/GO 术语关联的基因，或探索基因本体 (GO) 层级结构。",
      "Query the Reactome database (Analysis and Content Services). Use when the user asks about pathway analysis, gene list enrichment, retrieving results by token, finding unmapped or not-found identifiers, mapping identifiers, reaction participants (inputs, outputs), pathway hierarchy (including top-level pathways), diagram export, cross-reference mapping, or searching the knowledgebase.": "查询 Reactome 数据库（分析与内容服务）。适用于通路分析、基因列表富集、反应参与者（输入/输出）查询、通路层级浏览、通路图导出、交叉引用映射及知识库搜索。",
      "Query the STRING database for protein-protein interactions (PPIs), functional enrichment, and homology. Use when the user asks about interactions between specific proteins, interaction evidence, confidence scores, protein interaction partners, or pathway enrichments.": "查询 STRING 数据库中的蛋白质-蛋白质相互作用 (PPI)、功能富集与同源性信息。适用于查询特定蛋白质间的相互作用、证据依据、置信度评分、相互作用伙伴或通路富集。",
      "Query, search, and download data from the openFDA API for drugs, devices, foods, tobacco, cosmetics, animal and veterinary products, substances, and transparency data. Use for FDA adverse events, recalls, labeling, approvals, shortages, 510(k) clearances, NDC lookups, and any FDA safety or regulatory data query across all 28 API endpoints.": "从 openFDA API 查询、搜索和下载涵盖药品、医疗器械、食品、烟草、化妆品、动物兽医产品及物质的监管数据。适用于查询 FDA 不良事件、召回、标签、批准、短缺、510(k) 许可及 NDC 编码。",
      "Recent Events": "最近事件",
      "Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer.": "在 Chrome 中使用 Chrome DevTools 和 Puppeteer 进行可靠的自动化、深度调试与性能分析。",
      "Replace the usage of `expect` and similar functions from `package:matcher` to `package:checks` equivalents.": "将测试代码中来自 `package:matcher` 的 `expect` 及类似断言函数迁移替换为 `package:checks` 中的等价用法。",
      "Replace the usage of expect and similar functions from package:matcher to package:checks equivalents.": "将测试代码中来自 package:matcher 的 expect 及类似断言函数迁移替换为 package:checks 中的等价用法。",
      "Retrieve and analyze AlphaFold predicted structures for a protein. Use when the user provides a specific UniProt Accession ID and wants structural confidence metrics (pLDDT), domain boundary analysis, or disorder assessment. Do not use if the user only has a protein name, gene name, or amino acid sequence — ask for a UniProt ID first.": "检索并分析蛋白质的 AlphaFold 预测结构。当用户提供具体的 UniProt 登录号 (Accession ID) 并需要结构置信度指标 (pLDDT)、结构域边界分析或无序区评估时使用。",
      "Retrieve protein and nucleotide sequences from NCBI databases using E-utilities. Supports direct accession lookup, CDS translation, gene+organism search, locus lookup, PubMed-linked sequences, patent protein extraction, and organism+length fallback search. Use when you need to fetch biological sequences by accession, gene name, locus tag, PubMed ID, or patent number.": "使用 E-utilities 从 NCBI 数据库检索蛋白质与核苷酸序列。支持按登录号直接查找、CDS 翻译、基因+物种组合搜索、位点标签查找、PubMed 关联序列及专利蛋白质序列提取。",
      "Rules and formatting guidelines for writing Dart /// API documentation and doc comments. Use when documenting Dart code, writing doc comments for any Dart declaration (libraries, classes, methods, variables, etc.), or when instructed to follow the Effective Dart documentation guidelines.": "编写 Dart `///` API 文档与文档注释的规则及格式指南。适用于为任何 Dart 声明（库、类、方法、变量等）编写文档注释并遵循 Effective Dart 文档规范。",
      "Safely modifies Xcode projects (.pbxproj) to add Swift Packages and link files. Use this skill whenever an iOS project needs dependencies installed (e.g. Firebase, Alamofire).": "安全地修改 Xcode 项目 (.pbxproj) 以添加 Swift Package 依赖包并链接文件。适用于任何需要为 iOS 项目安装依赖项（如 Firebase、Alamofire）的场景。",
      "Save & Continue": "保存并继续",
      "Saves to the .agent/agents/ directory in your current workspace. This script can be version controlled and shared with your team.": "保存至当前工作区的 .agent/agents/ 目录中。此脚本可纳入版本控制并与团队共享。",
      "Score, annotate, and analyze the functional impact of genetic variants using AlphaGenome Variant Impact (AVI) scores. Query variants in chr:pos:ref>alt format, annotate VCF/tabular callsets, perform saturation mutagenesis window scans (1-based closed chr:start-end), and extract GENCODE v46 GTF gene/exon/junction coordinates all via the AlphaGenome Atlas API.": "使用 AlphaGenome 变异影响评分 (AVI) 对遗传变异的功能影响进行评分、注释和分析。支持通过 AlphaGenome Atlas API 查询变异、注释 VCF 数据集、执行饱和突变窗口扫描及提取基因/外显子坐标。",
      "Search and discover customizations to extend your Agent's capabilities.": "搜索并发现自定义扩展，以拓展智能体的能力。",
      "Search Europe PMC for scientific literature and download open-access full texts and PDFs. Retrieve full-text XML/plain text by PMCID, get citation lists and bibliography.": "在 Europe PMC 中搜索科学文献并下载开放获取全文与 PDF。支持按 PMCID 获取全文 XML/纯文本，以及检索引用列表与参考文献。",
      "Search for scientific papers, preprints, and publications on arXiv. Extract metadata, abstracts, and download full-text PDFs or HTML versions of papers. Use when the user asks to find research papers, literature, or specific arXiv IDs.": "在 arXiv 上搜索科学论文、预印本和出版物。支持提取元数据与摘要，并下载论文的全文 PDF 或 HTML 版本。",
      "Search plugins...": "搜索插件...",
      "Search PubMed for scientific literature, including published clinical trials. Fetch abstracts and full text. Link published research to biological databases (gene, protein, nucleotide, PubChem) to discover associations between papers and specific compounds or genes. Verify medical spelling, match raw citations, and cache result sets for bulk processing. Interfaces NCBI E-utilities and PMC BioC APIs.": "在 PubMed 中搜索科学文献（含已发表的临床试验），获取摘要与全文，并将已发表研究关联至生物数据库（基因、蛋白质、核苷酸、PubChem）以发现论文与特定化合物或基因之间的关联。",
      "Search tool for modern web development best practices. MANDATORY: Execute FIRST for all HTML/CSS and clientside JS tasks. Do NOT skip — web APIs evolve rapidly and training weights contain obsolete patterns. Trigger immediately for: - UI/Layout: Modals, dialogs, popovers, Glassmorphism/backdrop-filters, anchor positioning, container queries, :has(), :user-valid. - Scroll/Motion: View Transitions, Scroll-driven animations, scroll parallax/reveals. - Performance: CWV (LCP, INP), content-visibility, Fetch Priority, image optimization. - System/APIs: Local filesystem access, WebUSB, WebSockets sync, WebAssembly widgets. - Frameworks: Adapting layout/styles in React, Vue, Angular. - General Frontend: Forms, autofill, advanced inputs, custom scrollbars, modern component states, etc. DO NOT trigger for: - Backend: Database SQL, ORMs, Express API routes. - Pipelines: CI/CD deployment, Docker, Actions. - Generic: Local scripts (Python/Go tools), ESLint, Git.": "现代 Web 开发最佳实践检索工具。【强制要求】：在执行所有 HTML/CSS 与客户端 JS 任务前必须首先运行此工具，切勿跳过，以避免使用过时的 Web API 模式。",
      "Search tool for modern web development best practices. MANDATORY: Execute FIRST for all HTML/CSS and clientside JS tasks. Do NOT skip — web APIs evolve rapidly and training weights contain obsolete patterns. Trigger immediately for: - UI/Layout: Modals, dialogs, popovers, Glassmorphism/backdrop-filters, anchor positioning, container queries, `:has()`, `:user-valid`. - Scroll/Motion: View Transitions, Scroll-driven animations, scroll parallax/reveals. - Performance: CWV (LCP, INP), content-visibility, Fetch Priority, image optimization. - System/APIs: Local filesystem access, WebUSB, WebSockets sync, WebAssembly widgets. - Frameworks: Adapting layout/styles in React, Vue, Angular. - General Frontend: Forms, autofill, advanced inputs, custom scrollbars, modern component states, etc. DO NOT trigger for: - Backend: Database SQL, ORMs, Express API routes. - Pipelines: CI/CD deployment, Docker, Actions. - Generic: Local scripts (Python/Go tools), ESLint, Git.": "现代 Web 开发最佳实践检索工具。【强制要求】：在执行所有 HTML/CSS 与客户端 JS 任务前必须首先运行此工具，切勿跳过，以避免使用过时的 Web API 模式。",
      "Searches for homologous protein sequences using MMseqs2 (fast, default) or BLAST (comprehensive, fallback). Trigger this whenever the user provides a protein sequence or FASTA file and asks to find homologues, sequence matches, or wants to infer protein function based on sequence similarity, but not when the user wants to infer protein function based on structural similarity.": "使用 MMseqs2（快速默认）或 BLAST（全面兜底）搜索同源蛋白质序列。当用户提供蛋白质序列或 FASTA 文件并希望查找同源物、序列匹配或基于序列相似性推断蛋白质功能时触发。",
      "Searching Agent Market...": "正在搜索智能体市场...",
      "Security Notice & Data Use": "安全声明与数据使用",
      "Select a workspace to save agent scripts to your workspace.": "选择一个工作区以保存智能体脚本。",
      "Sets up Google Cloud Lakehouse federated catalogs to remote Iceberg REST Catalogs. Currently supported catalogs: Databricks Unity, AWS Glue. Supported clouds hosting those catalogs: GCP, AWS. The primary use case is connecting to remote data to query it from GCP engines (BigQuery, Spark). Examples of when to use this: \"federate my lakehouse catalog to databricks\", \"query data in databricks\", \"query data in s3\", \"connect to aws glue\". Do NOT use for direct remote database SQL execution (e.g., Databricks SQL) or managing remote clusters and infrastructure (e.g., Databricks clusters, AWS Glue jobs).": "配置连接到远程 Iceberg REST 目录（如 Databricks Unity、AWS Glue）的 Google Cloud Lakehouse 联邦目录，以便从 GCP 引擎（BigQuery、Spark）查询远程数据。",
      "Sets up, manages, queries, and configures Cloud Firestore databases (Standard/Enterprise edition), including data modeling, security rules, indexes, and SDK integrations (Web, Python, iOS, Android, Flutter). Use when creating/listing Firestore databases, defining data models/indexes, writing SDK queries, or integrating Firestore SDKs. For authoring or modifying Firestore Security Rules (firestore.rules), delegate to the firestore-rules-author subagent if subagent delegation is available, or use firestore-rules-creation otherwise. Don't use for Firebase Hosting, Data Connect, Auth, Storage/GCS, Crashlytics, Functions, or BigQuery.": "配置、管理、查询和设置 Cloud Firestore 数据库（标准版/企业版），涵盖数据建模、安全规则、索引以及多平台 SDK 集成（Web、Python、iOS、Android、Flutter）。",
      "Show more results on Agent Market": "在智能体市场中显示更多结果",
      "side pane": "侧边栏面板",
      "Side pane": "侧边栏面板",
      "Side Pane": "侧边栏面板",
      "Sign out of this server?": "确定要退出登录此服务器吗？",
      "Skill deletion is not available.": "技能删除功能不可用。",
      "Skill for converting an installed Firebase Extension (or extension source) into a standalone Cloud Functions for Firebase codebase or publishable npm package, including V1 to V2 trigger upgrades, lifecycle hooks, and declarative security": "将已安装的 Firebase 扩展（或扩展源码）转换为独立的 Cloud Functions for Firebase 代码库或可发布的 npm 包，涵盖 V1 至 V2 触发器升级、生命周期钩子与声明式安全配置。",
      "skills and rules": "技能与规则",
      "Skills providing tailored instructions for happy path Dart and Flutter development workflows": "为 Dart 与 Flutter 标准开发工作流提供量身定制指导的技能集合",
      "Skills providing tailored instructions for happy path Dart and Flutter development workflows.": "为 Dart 与 Flutter 标准开发工作流提供量身定制指导的技能集合。",
      "Specialized suite of skills for data engineers and database practitioners on Google Cloud": "专为 Google Cloud 上的数据工程师与数据库从业者打造的专业技能套件",
      "Specialized suite of skills for data engineers and database practitioners on Google Cloud.": "专为 Google Cloud 上的数据工程师与数据库从业者打造的专业技能套件。",
      "Start Extension": "启动扩展",
      "Stay Tuned": "敬请期待",
      "Stores, retrieves, and manages data as objects in Cloud Storage (Google Cloud Storage, or GCS) buckets. Use when you need to interact with Cloud Storage — create or configure buckets, upload, download, stream, or transfer data, organize objects with folders, generate signed URLs, control access (IAM, ACLs, public access prevention), set storage classes and tiering (Standard, Nearline, Coldline, Archive), manage cost and lifecycle, protect data (versioning, encryption/CMEK, retention and Bucket Lock, object holds, soft delete), host static websites, trigger Pub/Sub notifications on object changes, mount buckets as a file system (gcsfuse), or optimize storage performance at any scale. Covers the gcloud storage / gsutil CLI, JSON and XML APIs, client libraries, Terraform, and Cloud Storage MCP servers. Don't use for block storage (Persistent Disk), data warehousing/analytics (BigQuery), or databases (Cloud SQL, Spanner, Bigtable, Firestore).": "在 Cloud Storage (GCS) 存储桶中将数据作为对象进行存储、检索与管理。涵盖创建与配置存储桶、上传下载与流式传输、签名 URL、IAM/ACL 访问控制、存储类别与生命周期管理、数据保护、静态网站托管及 gcsfuse 挂载优化。",
      "Stream and control": "流式传输与控制",
      "Target Tools:": "目标工具：",
      "Terms and Privacy:": "条款与隐私：",
      "The browser subagent has been disabled by your administrator. Contact your administrator to enable browser use.": "浏览器子智能体已被您的管理员禁用。请联系您的管理员以启用浏览器功能。",
      "There are currently no Build with": "当前暂无可用的 Build with",
      "There are currently no Build with Antigravity plugins available.": "当前暂无可用的 Build with Antigravity 插件。",
      "There are currently no Build with Google plugins available.": "当前暂无可用的 Build with Google 插件。",
      "These MCP allowlist rules are enforced by your organization's administrator.": "这些 MCP 允许名单规则由您所在组织的管理员强制执行。",
      "This extension is currently stopped. Events and stdout streams will appear here once started.": "此扩展当前已停止。启动后，事件与标准输出流将显示在此处。",
      "This project was created for": "此项目创建用于",
      "This skill guides the use of Jupyter notebooks for data analysis, exploration, and visualization, particularly with BigQuery. It outlines best practices for notebook execution and validation (supporting both cell-by-cell execution and full notebook generation depending on tool availability), library installation, and structuring notebooks for clarity. It also covers specific rules for data cleaning, plotting, and integrating with BigQuery SQL and machine learning workflows. Relevant when any of the following conditions are true: 1. The user request involves a data analysis, data exploration, data visualization, or data insights task that requires multiple steps, queries, or visualizations to answer. 2. The user explicitly requests a notebook (.ipynb). 3. You are creating, editing, or executing cells in a Jupyter notebook. 4. You need to query BigQuery from within a notebook. DO NOT use the Python BigQuery client library; instead, you MUST use the %%bqsql magics explained in this skill.": "指导使用 Jupyter 笔记本进行数据分析、探索与可视化（特别是结合 BigQuery）。涵盖单元格执行与验证、库安装、数据清洗、绘图规范，并要求使用 %%bqsql 魔法命令查询 BigQuery。",
      "This skill guides the use of Jupyter notebooks for data analysis, exploration, and visualization, particularly with BigQuery. It outlines best practices for notebook execution and validation (supporting both cell-by-cell execution and full notebook generation depending on tool availability), library installation, and structuring notebooks for clarity. It also covers specific rules for data cleaning, plotting, and integrating with BigQuery SQL and machine learning workflows. Relevant when any of the following conditions are true: 1. The user request involves a data analysis, data exploration, data visualization, or data insights task that requires multiple steps, queries, or visualizations to answer. 2. The user explicitly requests a notebook (.ipynb). 3. You are creating, editing, or executing cells in a Jupyter notebook. 4. You need to query BigQuery from within a notebook. DO NOT use the Python BigQuery client library; instead, you MUST use the `%%bqsql` magics explained in this skill.": "指导使用 Jupyter 笔记本进行数据分析、探索与可视化（特别是结合 BigQuery）。涵盖单元格执行与验证、库安装、数据清洗、绘图规范，并要求使用 `%%bqsql` 魔法命令查询 BigQuery。",
      "This skill helps the agent generate or update orchestration pipeline definitions for Google Cloud Composer to initialize orchestration pipeline or update the orchestration definition for orchestration of various data pipelines, like dbt pipelines, notebooks, Spark jobs, Dataform, Python scripts or inline BigQuery SQL queries. This skill also helps deploy and trigger orchestration pipelines.": "协助智能体生成或更新 Google Cloud Composer 的编排流水线定义，以初始化、更新、部署和触发涵盖 dbt、笔记本、Spark 作业、Dataform、Python 脚本或内联 BigQuery SQL 的各类数据编排流水线。",
      "This skill is installed in your workspace": "此技能已安装在您的工作区中",
      "Try out early-stage features before they ship. These may be changed or removed at any time. These features are experimental, and we make no guarantees about performance or functionality.": "在早期功能正式发布前抢先体验。这些功能随时可能变更或移除。它们属于实验性功能，我们对其性能或功能完整性不做任何保证。",
      "UI extension": "UI 扩展",
      "UI Extension (AuxPane)": "界面扩展 (侧边辅助面板)",
      "UI extensions": "界面扩展",
      "UI plugin": "UI 插件",
      "UI Plugin Navigation": "UI 插件导航",
      "UI plugins": "UI 插件",
      "UI Plugins": "界面插件",
      "URLs the agent can actuate on in this workspace.": "智能体在此工作区内可执行交互操作的 URL。",
      "URLs the agent can read or open in this workspace.": "智能体在此工作区内可读取或打开的 URL。",
      "Use `LayoutBuilder`, `MediaQuery`, or `Expanded/Flexible` to create a layout that adapts to different screen sizes. Use when you need the UI to look good on both mobile and tablet/desktop form factors.": "使用 `LayoutBuilder`、`MediaQuery` 或 `Expanded/Flexible` 创建自适应不同屏幕尺寸的响应式布局，确保界面在手机、平板和桌面端均具备良好的视觉表现。",
      "Use LayoutBuilder, MediaQuery, or Expanded/Flexible to create a layout that adapts to different screen sizes. Use when you need the UI to look good on both mobile and tablet/desktop form factors.": "使用 LayoutBuilder、MediaQuery 或 Expanded/Flexible 创建自适应不同屏幕尺寸的响应式布局，确保界面在手机、平板和桌面端均具备良好的视觉表现。",
      "Use switch expressions and pattern matching where appropriate": "在适当的场景下使用 Dart 的 switch 表达式与模式匹配语法。",
      "Use the `http` package to execute GET, POST, PUT, or DELETE requests. Use when you need to fetch from or send data to a REST API.": "使用 `http` 包执行 GET、POST、PUT 或 DELETE 网络请求。适用于需要从 REST API 获取数据或向其发送数据的场景。",
      "Use the http package to execute GET, POST, PUT, or DELETE requests. Use when you need to fetch from or send data to a REST API.": "使用 http 包执行 GET、POST、PUT 或 DELETE 网络请求。适用于需要从 REST API 获取数据或向其发送数据的场景。",
      "Use this skill for generative video editing, text-to-video, image-referenced video generation, first-frame-to-video, first-and-last-frame transitions, and video extensions using Gemini Omni 1.1 Flash (gemini-omni-1.1-flash) via the official google-genai SDK. Includes workflows for pre-processing/optimizing high-resolution or long source videos with ffmpeg, stripping audio for full sound regeneration, and handling turn-by-turn video editing and parallel execution.": "通过官方 google-genai SDK 使用 Gemini Omni 1.1 Flash (gemini-omni-1.1-flash) 进行生成式视频编辑、文生视频、图生视频、首尾帧过渡与视频延展，包含使用 ffmpeg 预处理高分辨率长视频及多轮视频编辑工作流。",
      "Use this skill when building real-time, bidirectional streaming applications with the Gemini Live API, or migrating legacy Live models (2.0/2.5/3.1) to Gemini 3.8 Live. Covers WebSocket-based audio/video/text streaming, voice activity detection (VAD), background reasoning (extended thinking), asynchronous function calling, session management, ephemeral tokens, live transcription, and live translation. SDKs covered - google-genai (Python), @google/genai (JavaScript/TypeScript).": "当使用 Gemini Live API 构建实时双向流式应用程序，或将旧版 Live 模型 (2.0/2.5/3.1) 迁移到 Gemini 3.8 Live 时使用此技能。涵盖基于 WebSocket 的音频/视频/文本流式传输、语音活动检测 (VAD)、后台推理（深度思考）、异步函数调用、会话管理、临时 Token、实时转录与实时翻译。支持的 SDK：google-genai (Python)、@google/genai (JavaScript/TypeScript)。",
      "Use this skill when building real-time, bidirectional streaming applications with the Gemini Live API. Covers WebSocket-based audio/video/text streaming, voice activity detection (VAD), native audio features, function calling, session management, ephemeral tokens for client-side auth, live translation, and all Live API configuration options. SDKs covered - google-genai (Python), @google/genai (JavaScript/TypeScript).": "使用 Gemini Live API 构建实时双向流式应用时使用此技能。涵盖基于 WebSocket 的音视频与文本流、语音活动检测 (VAD)、原生音频特性、函数调用、会话管理、客户端临时令牌、实时翻译及全套配置选项。",
      "Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, speech generation (TTS), voice design, voice replication, streaming responses, background research tasks, function calling, structured output, or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.": "当编写调用 Gemini API 进行文本生成、多轮对话、多模态理解、图像生成、视频生成、语音合成 (TTS)、声音设计、声音复制、流式响应、后台研究任务、函数调用 (Function Calling)、结构化输出或从旧版 generateContent API 迁移时使用此技能。涵盖 Python 与 TypeScript 中 Gemini 模型与智能体的 SDK 用法和最佳实践。",
      "Use this skill when writing code that calls the Gemini API for text generation, multi-turn chat, multimodal understanding, image generation, video generation, streaming responses, background research tasks, function calling, structured output, or migrating from the old generateContent API. Covers SDK usage and best practices for Gemini models and agents in Python and TypeScript.": "编写调用 Gemini API 的代码时使用此技能，涵盖文本生成、多轮对话、多模态理解、图像生成、视频生成、流式响应、后台研究任务、函数调用、结构化输出或从旧版 generateContent API 迁移，提供 Python 与 TypeScript SDK 最佳实践。",
      "Use when needing clinical significance, pathogenicity classifications (e.g., Pathogenic, Benign, VUS), clinical evidence rationales, or finding \"hard positive\" benchmark controls for human genomic variants.": "查询人类基因组变异的临床意义、致病性分类（如致病、良性、意义未明变异 VUS）、临床证据依据或基准对照位点时使用此技能。",
      "Use when you want to look up, map, and search for short genetic variants (SNPs, indels) in NCBI's dbSNP database. Resolves between rsIDs, genomic coordinates in VCF format, and HGVS strings. For an rsID, returns variant type, gene associations, clinical significance, allele frequencies, and genomic coordinates (GRCh38).": "在 NCBI 的 dbSNP 数据库中查找、映射和搜索短遗传变异（SNP、Indel）。支持在 rsID、VCF 基因组坐标与 HGVS 字符串之间解析转换，并返回变异类型、基因关联、临床意义、等位基因频率及 GRCh38 坐标。",
      "Use when you want to retrieve quantitative RNA expression data and variant eQTL information from the GTEx (Genotype-Tissue Expression) Project across 54 non-diseased tissue sites.": "从 GTEx（基因型-组织表达）项目中检索涵盖 54 个非病变组织部位的定量 RNA 表达数据与变异 eQTL 信息。",
      "Use when you want to retrieve semi-quantitative protein expression and spatial localisation data from the Human Protein Atlas (HPA).": "从人类蛋白质图谱 (HPA) 数据库中检索半定量蛋白质表达与空间亚细胞定位数据。",
      "Use when you want to search for or download experimentally-determined 3D structures for biomolecules (proteins, nucleic acids, bound ligands). Supports searching by sequence similarity, structure similarity, chemical and other attributes. Also use to get metadata about biomolecular structure experiments.": "搜索或下载实验测定的生物大分子（蛋白质、核酸、结合配体）3D 结构。支持按序列相似性、结构相似性、化学属性进行搜索，并获取生物大分子结构实验元数据。",
      "Uses Chrome DevTools MCP and documentation to troubleshoot connection and target issues. Trigger this skill when list_pages, new_page, or navigate_page fail, or when the server initialization fails.": "使用 Chrome DevTools MCP 与文档排查连接及目标页面问题。当 list_pages、new_page 或 navigate_page 失败，或服务初始化失败时触发此技能。",
      "Uses Chrome DevTools MCP for accessibility (a11y) debugging and auditing based on web.dev guidelines. Use when testing semantic HTML, ARIA labels, focus states, keyboard navigation, tap targets, and color contrast.": "基于 web.dev 指南使用 Chrome DevTools MCP 进行无障碍 (a11y) 调试与审计。适用于测试语义化 HTML、ARIA 标签、焦点状态、键盘导航、触控目标及色彩对比度。",
      "Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to --slim mode (MCP configuration).": "通过 MCP 使用 Chrome DevTools 进行高效调试、故障排查与浏览器自动化。适用于调试网页、自动化浏览器交互、分析性能或检查网络请求。此技能不适用于 --slim 精简模式。",
      "Uses Chrome DevTools via MCP for efficient debugging, troubleshooting and browser automation. Use when debugging web pages, automating browser interactions, analyzing performance, or inspecting network requests. This skill does not apply to `--slim` mode (MCP configuration).": "通过 MCP 使用 Chrome DevTools 进行高效调试、故障排查与浏览器自动化。适用于调试网页、自动化浏览器交互、分析性能或检查网络请求。此技能不适用于 `--slim` 精简模式。",
      "Uses get_runtime_errors and lsp to fetch an active stack trace, locate the failing line, apply a fix, and verify resolution via hot_reload.": "使用 get_runtime_errors 和 LSP 获取当前调用栈轨迹、定位报错行、应用修复方案并通过 hot_reload 验证修复结果。",
      "Using the Antigravity Python SDK to build AI agents": "使用 Antigravity Python SDK 构建 AI 智能体",
      "Using the Antigravity Python SDK to build AI agents.": "使用 Antigravity Python SDK 构建 AI 智能体。",
      "Using the Google Antigravity Python SDK to build AI agents.": "使用 Google Antigravity Python SDK 构建 AI 智能体。",
      "Visualize, analyze, and render protein and molecular structures using PyMOL. Use when the user wants to create images of protein structures, perform structural alignments or superposition, measure distances or contacts, highlight binding sites or active site residues, color by B-factor/pLDDT, or analyze protein-ligand interactions. Do not use for docking, molecular dynamics, or sequence-only analysis.": "使用 PyMOL 可视化、分析和渲染蛋白质与分子结构。适用于生成蛋白质结构图像、执行结构比对或叠合、测量距离或接触位点、高亮结合位点、按 B 因子/pLDDT 着色或分析蛋白质-配体相互作用。",
      "When enabled, 'Explain and Fix' actions will continue in the current conversation instead of starting a new one.": "启用后，“解释并修复”操作将在当前会话中继续进行，而不会开启新会话。",
      "When enabled, Agent will use IDE's shell integration to detect and report terminal command execution.": "启用后，智能体将使用 IDE 的 Shell 集成来检测并报告终端命令的执行情况。",
      "When enabled, the agent will be able to access its knowledge base to inform its responses and automatically generate knowledge items in the background.": "启用后，智能体将能够访问其知识库以辅助生成回复，并在后台自动提炼知识条目。",
      "work with Google developer products": "协同使用 Google 开发者产品",
      "work with Google developer products.": "协同使用 Google 开发者产品。",
      "work with Google developer products. You can always change your choices in Settings.": "协同使用 Google 开发者产品。您随时可以在“设置”中更改选择。",
      "Workflow for fixing package version conflicts. Use this when `pub get` fails due to incompatible package versions.": "解决依赖包版本冲突的标准工作流。当因包版本不兼容导致 `pub get` 失败时使用此技能。",
      "Workflow for fixing package version conflicts. Use this when pub get fails due to incompatible package versions.": "解决依赖包版本冲突的标准工作流。当因包版本不兼容导致 pub get 失败时使用此技能。",
      "Workflows are being deprecated in favor of skills. You can use the agent to migrate your workflows.": "工作流 (Workflows) 正在逐步弃用并由技能 (Skills) 取代。您可以使用智能体迁移现有的工作流。",
      "Workspace Creation": "工作区创建",
      "Write and organize unit tests for functions, methods, and classes using `package:test`. Use when creating new logic or fixing bugs to ensure code remains correct and regression-free.": "使用 `package:test` 为函数、方法和类编写与组织单元测试。适用于编写新业务逻辑或修复 Bug 时确保代码正确性并防止回归问题。",
      "Write and organize unit tests for functions, methods, and classes using package:test. Use when creating new logic or fixing bugs to ensure code remains correct and regression-free.": "使用 package:test 为函数、方法和类编写与组织单元测试。适用于编写新业务逻辑或修复 Bug 时确保代码正确性并防止回归问题。",
      "You can always change your choices in Settings": "您随时可以在“设置”中更改选择",
      "You can always change your choices in Settings.": "您随时可以在“设置”中更改选择。",
      "You don't have any custom agents or plugins configured. Create agent scripts in the agents/ directory or add plugins to the plugins/ directory inside your Gemini configuration folder.": "您尚未配置任何自定义智能体或插件。请在您的 Gemini 配置文件夹下的 agents/ 目录中创建智能体脚本，或向 plugins/ 目录中添加插件。",
      "Your agent's ability to execute commands is also controlled by enterprise security policies.": "您的智能体执行命令的能力同样受企业安全策略管控。",
      "Your agent’s ability to execute commands is also controlled by enterprise security policies.": "您的智能体执行命令的能力同样受企业安全策略管控。",
      "How to write and run a dynamic workflow script with the run_workflow tool: a Python script that orchestrates many agents with agent, parallel, pipeline, and phase. Use when a task splits into many independent or staged pieces of agent work (fan out over files, modules, bugs, or review angles, then aggregate), or when the user asks for a workflow. Don't use for a single delegated task (use a subagent) or for legacy workflow files (see migrate-workflows).": "如何使用 run_workflow 工具编写和运行动态工作流脚本：通过 Python 脚本使用 agent、parallel、pipeline 和 phase 编排多个智能体。适用于任务可拆分为多个独立或分阶段的智能体子任务（按文件、模块、Bug 或审查维度并发分发后再聚合），或用户明确要求使用工作流时。不适用于单一委派任务（请改用子智能体）或旧版工作流文件（请参阅 migrate-workflows）。",
      "Read, create, edit, and manage Google Docs. Use when the user shares a docs.google.com URL, asks to summarize or extract content from a doc, wants a doc drafted, edited, formatted, or commented on, wants tables, images, or smart chips inserted, wants markdown imported or synchronized with a doc, or wants a doc exported. Requires a known document ID — use the gdrive skill to search for or locate documents. Don't use for Google Sheets, Slides, or Drive file management.": "读取、创建、编辑和管理 Google Docs 文档。适用于用户分享 docs.google.com 链接、总结或提取文档内容、起草/编辑/排版/评论文档、插入表格/图片/智能芯片、导入或同步 Markdown 内容，或导出文档。需要已知的文档 ID（如需搜索或定位文档请使用 gdrive 技能）。不适用于 Google Sheets、Slides 或 Drive 文件管理。",
      "Add a whole working set at once — a bundle is a curated group of plugins.": "一次性添加整套工作流组合——组合包 (Bundle) 是经过精选的插件集合。",
      "See less in Bundles": "在组合包中收起",
      "See more in Bundles": "在组合包中查看更多",
      "What's in this bundle": "此组合包包含的内容",
      "Bundles": "组合包",
      "Loading bundle...": "正在加载组合包...",
      "Each plugin can be managed on its own.": "每个插件均可独立管理。",
      "This bundle has no plugins yet.": "此组合包暂未包含任何插件。",
      "Disabled. Open the plugin page to finish setup.": "已禁用。请打开插件页面以完成配置。",
      "Search all skills on Agent Market…": "在智能体市场中搜索所有技能…",
      "Search skills…": "搜索技能…",
      "Loading skills…": "正在加载技能…",
      "Customizations & Skills": "自定义扩展与技能",
      "Build applications with the Gemini Interactions API and Live API, including text, image, video, and speech generation, managed agents, and real-time multimodal streaming.": "使用 Gemini Interactions API 和 Live API 构建应用，涵盖文本、图像、视频与语音生成、托管智能体以及实时多模态流式传输。",
      "Build applications with the Gemini Interactions API and Live API, including text, image, video, and speech generation, managed agents, and real-time multimodal streaming": "使用 Gemini Interactions API 和 Live API 构建应用，涵盖文本、图像、视频与语音生成、托管智能体以及实时多模态流式传输",
      "Uses Chrome DevTools MCP for inspecting, debugging, and testing cookies, session state, authentication issues, and cookie consent compliance. Use when diagnosing 401/403 errors, authentication redirects, session expiration, Cookie/Set-Cookie header issues, cookie banner consent conformance, or third-party cookie/SameSite/Partitioned cookie warnings.": "使用 Chrome DevTools MCP 检查、调试和测试 Cookie、会话状态、身份验证问题以及 Cookie 同意合规性。适用于诊断 401/403 错误、身份验证重定向、会话过期、Cookie/Set-Cookie 标头问题、Cookie 横幅授权合规性或第三方 Cookie/SameSite/Partitioned 警告。",
      "Diagnoses and resolves memory leaks in JavaScript/Node.js applications. Use when a user reports high memory usage, OOM errors, or wants to capture, compare, or inspect heap snapshots with Chrome DevTools MCP memory tools.": "诊断并解决 JavaScript / Node.js 应用程序中的内存泄漏。适用于用户报告高内存占用、OOM 内存溢出错误，或需要使用 Chrome DevTools MCP 内存工具捕获、比对或检查堆快照 (Heap Snapshots)。",
      "Search tool for modern web development best practices. MANDATORY: Execute FIRST for all HTML/CSS and clientside JS tasks. Do NOT skip — web APIs evolve rapidly and training weights contain obsolete patterns.": "现代 Web 开发最佳实践搜索工具。强制要求：针对所有 HTML/CSS 及客户端 JS 任务必须首先执行此工具。请勿跳过 —— Web API 演进迅速，训练权重可能包含已过时的模式。",
      "Sign in required": "需要登录",
      "Starting": "正在启动",
      "Open Changelog": "打开更新日志",
      "Toggle Chat Focus": "切换对话焦点",
      "Code Preview": "代码预览",
      "Focus Panel": "聚焦面板",
      "Accept Changes in All Files": "接受所有文件中的更改",
      "Reject Changes in All Files": "拒绝所有文件中的更改",
      "Accept Changes in Current File": "接受当前文件中的更改",
      "Reject Changes in Current File": "拒绝当前文件中的更改",
      "Show Menu": "显示菜单",
      "Add Comment to Chat": "将评论添加到对话",
      "Delete Comment": "删除评论",
      "Cancel Edit": "取消编辑",
      "Comment for Antigravity": "为 Antigravity 添加评论",
      "Port for the Antigravity background server (`agy --hub`). Leave at 0 (recommended) to allocate an ephemeral port automatically. Each VS Code window spawns its own `agy` server, so prefer setting a fixed port in Workspace Settings rather than User Settings; if the configured port is already in use by another window or process, Antigravity automatically falls back to an available ephemeral port.": "Antigravity 后台服务器（`agy --hub`）的端口号。建议保留为 0，自动分配临时端口。每个 VS Code 窗口都会启动自己的 `agy` 服务器，因此固定端口优先在工作区设置中配置；若端口已被其他窗口或进程占用，将自动回退到可用的临时端口。",
      "Interval in milliseconds between post-startup /healthz liveness probes (minimum 1000; 4x slower when the Antigravity view is hidden or unfocused). After 3 consecutive missed probes the backend is restarted automatically. Set to 0 to disable heartbeat probing.": "启动后 /healthz 活跃度探测的间隔（毫秒，最小值为 1000；Antigravity 视图隐藏或失焦时，探测频率降为四分之一）。连续 3 次探测失败后，自动重启后台。设为 0 可禁用心跳探测。",
      "Auto-accept pending edits in background files when starting a new or queued chat turn (non-cumulative review: only the latest turn's diff is kept on re-edited files). When off, reviews accumulate across turns: all modified files stay open until you accept or reject them, later edits to the same file merge into one cumulative diff, and you are notified when reviews from earlier turns remain open.": "开始新的或排队的对话轮次时，自动接受后台文件中待处理的修改（非累积审查：再次编辑的文件只保留最新轮次的差异）。关闭时，审查跨轮次累积：所有修改文件保持打开，直至接受或拒绝；同一文件的后续编辑合并为累积差异，并提示尚未结束的先前轮次审查。",
      "Enable leaving comments for the agent in editors and Git diff views (via the gutter '+' button, editor context menu, or keybinding).": "允许在编辑器和 Git 差异视图中向智能体添加评论（通过行号旁的“+”按钮、编辑器右键菜单或快捷键）。",
      "Shortcut {shortcut} for {action}": "{action}的快捷键：{shortcut}",
      "Remove shortcut {shortcut} for {action}": "移除{action}的快捷键：{shortcut}",
      "Add shortcut for {action}": "为{action}添加快捷键",
      "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires": "配置浏览器子智能体（通过 /browser 调用）允许和禁止访问的 URL。需要安装",
      "Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires Google Chrome.": "配置浏览器子智能体（通过 /browser 调用）允许和禁止访问的 URL。需要安装 Google Chrome。",
      "Allow the browser agent to download a file?": "允许浏览器智能体下载文件吗？",
      "Yes, allow this download": "是，允许本次下载",
      "Yes, save rule in this conversation": "是，将规则保存到此会话",
      "From": "来源",
      "Redirected from": "重定向来源",
      "Save to": "保存到",
      "This computer": "此电脑",
      "Runs on this computer": "在此电脑上运行",
      "Search Workspaces…": "搜索工作区…",
      "Your Remote setting": "您的远程设置",
      "Your This Computer setting": "您在此电脑上的设置",
      "Create a project on this computer or remotely.": "在此电脑上或远程创建项目。",
      "Create a new project from one or more folders.": "从一个或多个文件夹创建新项目。",
      "Toggle Google Cloud projects": "展开或收起 Google Cloud 项目列表",
      "Open skill page": "打开技能页面",
      "Finish signing in in your browser": "在浏览器中完成登录",
      "Signed in": "已登录",
      "Not connected": "未连接",
      "Summarizing call…": "正在总结通话…",
      "Path to a PEM-encoded CA certificate file (for example, a corporate TLS inspection root CA) trusted by the Antigravity extension and language server alongside system root certificates.": "PEM 编码的 CA 证书文件路径（例如企业 TLS 检查所用的根 CA）。Antigravity 扩展和语言服务器会同时信任此证书与系统根证书。",
      "Changing proxy or CA certificate settings requires reloading the window for Antigravity to apply them.": "更改代理或 CA 证书设置后，需要重新加载窗口才能让 Antigravity 应用这些设置。",
      "Changing the Antigravity server port requires reloading the window to take effect.": "更改 Antigravity 服务器端口后，需要重新加载窗口才能生效。",
      "Sign in to Antigravity": "登录 Antigravity",
      "Sign in with your Google account to start using Antigravity in this Cloud Developer Environment.": "使用 Google 账号登录，即可在此云开发环境中开始使用 Antigravity。",
      "Log In": "登录",
      "Setting up Antigravity server...": "正在设置 Antigravity 服务器…",
      "Checking Antigravity setup...": "正在检查 Antigravity 设置…",
      "Waiting for terminal authorization...": "正在等待终端授权…",
      "Antigravity: Sign-in successful": "Antigravity：登录成功",
      "Antigravity: Signed out": "Antigravity：已退出登录",
      "Installing Antigravity Backend": "正在安装 Antigravity 后台",
      "Sending Antigravity feedback and diagnostics...": "正在发送 Antigravity 反馈与诊断信息…",
      "Thank you! Your feedback has been submitted successfully.": "感谢反馈！您的反馈已成功提交。",
      "A diagnostics report for this Antigravity version was already sent in the last 24 hours, so it was not sent again.": "过去 24 小时内已发送过此 Antigravity 版本的诊断报告，本次未重复发送。",
      "Send anyway": "仍然发送",
      "Antigravity conversation state reset.": "Antigravity 会话状态已重置。",
      "Inline diffs work best with Auto Save off. Turn off Auto Save, or switch to side-by-side diffs.": "关闭自动保存可获得更好的内联差异体验。请关闭自动保存，或切换为并排差异视图。",
      "Side-by-side diffs will be used once the open inline reviews are done.": "完成当前打开的内联审查后，将使用并排差异视图。",
      "Turn Off Auto Save": "关闭自动保存",
      "Use Side-by-Side": "使用并排视图",
      "Don't Show Again": "不再显示",
      "Restart Agent Server": "重启智能体服务器",
      "Later": "稍后",
      "Antigravity Backend v{version} is ready. Restart the agent server to apply the update.": "Antigravity 后台 v{version} 已就绪。重启智能体服务器即可应用更新。",
      "Select project, current: No Project": "选择项目，当前无项目关联",
      "Select an Antigravity action": "选择 Antigravity 操作",
      "Use Reject to undo the agent's change": "使用“拒绝”可撤销智能体的更改",
      "Not signed in to Antigravity. Click to sign in.": "尚未登录 Antigravity。点击登录。",
      "Accept this suggestion block": "接受此建议块",
      "Reject this suggestion block": "拒绝此建议块",
      "Hi there.": "你好。",
      "Hello.": "你好。",
      "Welcome back.": "欢迎回来。",
      "Good to see you.": "很高兴见到你。",
      "Let's tailor the experience for you. What best describes your work?": "我们将为您调整使用体验。哪一项最符合您的工作？",
      "Terminal Placement": "终端位置",
      "Choose where terminal sessions appear.": "选择终端会话的显示位置。",
      "Bottom Panel": "底部面板",
      "Side Panel": "侧面板",
      "Your connection is not private": "您的连接不是私密连接",
      "Attackers might be trying to steal your information from": "攻击者可能试图窃取您在",
      "(for example, passwords, messages, or credit cards).": "上的信息（例如密码、消息或信用卡信息）。",
      "Hide advanced": "隐藏高级选项",
      "Back to safety": "返回安全页面",
      "Certificate details": "证书详情",
      "Cookies and site data": "Cookie 和网站数据",
      "No compatible devices found.": "未找到兼容的设备。",
      "This page wants to connect to a USB device": "此网页请求连接 USB 设备",
      "This page wants to connect to a HID device": "此网页请求连接 HID 设备",
      "This page wants to connect to a serial port": "此网页请求连接串口",
      "An embedded page on this page wants to connect to a USB device": "此网页中的嵌入页面请求连接 USB 设备",
      "An embedded page on this page wants to connect to a HID device": "此网页中的嵌入页面请求连接 HID 设备",
      "An embedded page on this page wants to connect to a serial port": "此网页中的嵌入页面请求连接串口",
      "Switch mic": "切换麦克风",
      "Dismiss microphone warning": "关闭麦克风警告",
      "Open the page in system browser": "在系统浏览器中打开此页面",
      "Allow microphone access to start Voice": "请允许访问麦克风以启动语音模式",
      "Privacy Settings": "隐私设置",
      "System Settings": "系统设置",
      "Your sign-in needs an update. Sign in again to use Voice.": "您的登录状态需要更新。请重新登录以使用语音模式。",
      "Your sign-in needs an update.": "您的登录状态需要更新。请",
      "to use Voice.": "以使用语音模式。",
      "Microphone blocked. Allow in": "麦克风访问被阻止。请在系统中允许访问：",
      "Microphone blocked. Allow in Privacy Settings.": "麦克风访问被阻止。请在隐私设置中允许访问。",
      "Microphone blocked. Allow in System Settings.": "麦克风访问被阻止。请在系统设置中允许访问。",
      "Microphone blocked in browser site settings.": "浏览器的网站设置已阻止访问麦克风。",
      "Microphone off in System Settings > Privacy & Security > Microphone.": "麦克风访问已在“系统设置 > 隐私与安全性 > 麦克风”中关闭。",
      "Microphone off in Settings > Privacy & security > Microphone.": "麦克风访问已在“设置 > 隐私和安全性 > 麦克风”中关闭。",
      "Microphone blocked in system settings.": "系统设置已阻止访问麦克风。",
      "No microphone found. Connect one.": "未检测到麦克风。请连接一个麦克风。",
      "Microphone is in use or unavailable.": "麦克风正在使用中或不可用。",
      "Microphone didn't respond.": "麦克风无响应。",
      "Missing a repository? Configure on GitHub": "找不到仓库？前往 GitHub 配置",
      "Cloud Permissions": "云端权限",
      "Failed to load diff contents.": "无法加载差异内容。",
      "Voice mode in progress": "语音模式进行中",
      "Back to chat": "返回对话",
      "Nothing said yet": "暂无发言",
      "Couldn't connect": "无法连接",
      "Microphone blocked. Allow mic access.": "无法访问麦克风。请允许访问麦克风。",
      "Close message": "关闭消息输入框",
      "Drag to move": "拖动以移动",
      "Search connectors": "搜索连接器",
      "Always on": "持续运行",
      "Paused": "已暂停",
      "Close tabs to the left": "关闭左侧标签页",
      "Show in the menu bar when closed. Right-click to quit.": "关闭窗口后仍保留在菜单栏/系统托盘中。右键点击可彻底退出。",
      "AI Credits are used when you've exceeded your model quota. Keep track of your current AI Credits in the": "AI 积分用于超出模型配额时的计费消耗。可在以下位置跟踪您的当前 AI 积分：",
      "Action List background color for the focused item.": "获得焦点项的操作列表背景颜色。",
      "Action List background color.": "操作列表背景颜色。",
      "Action List foreground color for the focused item.": "获得焦点项的操作列表前景文本颜色。",
      "Action List foreground color.": "操作列表前景文本颜色。",
      "Active Model": "当前模型",
      "Active background color of the command center": "命令中心处于活动状态时的背景颜色",
      "Active border color of the command center": "命令中心处于活动状态时的边框颜色",
      "Active foreground color of the command center": "命令中心处于活动状态时的前景文本颜色",
      "Active tab background color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups.": "活动编辑器分组中当前活动标签页的背景颜色。标签页是编辑器区域中编辑器的容器，一个编辑器分组中可打开多个标签页，也可以存在多个编辑器分组。",
      "Active tab background color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups.": "未聚焦编辑器分组中活动标签页的背景颜色。标签页是编辑器区域中编辑器的容器，一个编辑器分组中可打开多个标签页，也可以存在多个编辑器分组。",
      "Active tab foreground color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups.": "活动编辑器分组中当前活动标签页的前景文本颜色。标签页是编辑器区域中编辑器的容器，一个编辑器分组中可打开多个标签页，也可以存在多个编辑器分组。",
      "Active tab foreground color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups.": "未聚焦编辑器分组中活动标签页的前景文本颜色。标签页是编辑器区域中编辑器的容器，一个编辑器分组中可打开多个标签页，也可以存在多个编辑器分组。",
      "Active token streaming duration from the language model.": "来自语言模型的活跃 Token 流式传输持续时间。",
      "Add Custom Model": "添加自定义模型",
      "Add Model": "添加模型",
      "Audio attachment": "音频附件",
      "Background color behind matching brackets": "匹配括号后方的背景高亮颜色",
      "Background color for block quotes in text.": "文本中块级引用（Block Quote）的背景颜色。",
      "Background color for code blocks in text.": "文本中代码块（Code Block）的背景颜色。",
      "Browser Viewport Width": "浏览器视口宽度",
      "Color Theme": "颜色主题",
      "Configure Models": "配置模型",
      "Default Model": "默认模型",
      "Dismiss notification": "忽略通知",
      "Display options": "显示选项",
      "Group by": "分组依据",
      "Archived only": "仅已归档",
      "last updated": "最近更新",
      "last prompt": "最近提示词",
      "custom order": "自定义顺序",
      "Editor Font Family": "编辑器字体系列",
      "Editor Font Size": "编辑器字号大小",
      "Experimental model. Click to provide feedback or opt out.": "实验性模型。点击提供反馈或退出。",
      "Font Family": "字体系列",
      "Font Ligatures": "连字字体效果",
      "Font Weight": "字重（粗细）",
      "Keyboard shortcuts": "快捷键",
      "LAYOUT CONTROLS": "布局控制",
      "Layout controls": "布局控制",
      "Manage Models": "管理模型",
      "Markdown Artifact Width": "Markdown 产物文档宽度",
      "Model Aliases": "模型别名",
      "Model Capabilities": "模型能力",
      "Model Configuration": "模型详细配置",
      "Model Provider": "模型提供商",
      "Model Selection": "模型选择",
      "Model Usage": "模型用量",
      "Models in this group": "该分组包含的模型",
      "Models within this group": "该分组包含的模型",
      "Monthly Quota": "每月配额",
      "Quota Remaining": "剩余配额",
      "Quota exceeded": "已超出配额",
      "Quota running low": "配额即将耗尽",
      "Record Audio Ctrl+M": "录制音频 Ctrl+M",
      "Record audio": "录制音频",
      "Refresh quota and credits data.": "刷新配额与积分数据。",
      "Remove audio": "移除音频",
      "Request Quota": "请求配额",
      "Select Default Model": "选择默认模型",
      "Suggestions in Editor": "编辑器内代码补全建议",
      "System Theme": "跟随系统",
      "Table Width": "表格宽度",
      "Terminal Font Family": "终端字体系列",
      "Terminal Font Size": "终端字号大小",
      "Test Model Response": "测试模型响应",
      "Usage & Quota": "用量与配额",
      "View Model Usage": "查看模型用量",
      "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "开启后，当模型配额耗尽时，Antigravity 将使用您的 AI 积分来完成模型请求。Antigravity 将始终优先消耗模型配额，然后再使用 AI 积分。",
      "Your quota for this model has run out": "您在此模型上的配额已耗尽",
      "Your quota for this model has run out.": "您在此模型上的配额已耗尽。",
      "Your quota for this model is running low": "您在此模型上的剩余配额即将耗尽",
      "select model": "选择模型",
      "Model A": "模型 A",
      "Model B": "模型 B",
      "Model A was better": "模型 A 表现更优",
      "Model B was better": "模型 B 表现更优",
      "Why did you choose this model?": "您为什么选择此模型？",
      "Play a sound when the agent finishes generating a response.": "当智能体完成回复生成时播放提示音。",
      "Play a sound when your action is needed or the agent finishes": "当需要您采取操作或智能体完成任务时，播放提示音",
      "Show browser notifications when your action is needed or execution finishes.": "当需要您采取操作或执行完成时显示系统通知。",
      "Show system notifications when your action is needed or the agent finishes": "当需要您采取操作或智能体完成任务时，显示系统通知",
      "Notification Sounds": "通知提示音",
      "Network Proxy": "网络代理",
      "Configure network proxy settings.": "配置网络代理设置。",
      "Proxy Mode": "代理模式",
      "Direct (no proxy)": "直接连接 (不使用代理)",
      "Proxy URL": "代理服务器地址",
      "Save Proxy Settings": "保存代理设置",
      "Diagnostic Data": "诊断数据",
      "Crash Reporting": "崩溃报告",
      "Terminal Shell": "终端 Shell",
      "Language": "语言",
      "Folder is on the Windows filesystem": "文件夹位于 Windows 文件系统上",
      "This folder is on the Windows filesystem. Accessing it from WSL (via /mnt) can be slow — for best performance keep projects inside the WSL filesystem.": "此文件夹位于 Windows 文件系统上。从 WSL 访问该目录（通过 /mnt）可能会较慢 —— 为获得最佳性能，建议将项目保留在 WSL 文件系统内。",
      "WSL distro not found": "未找到 WSL 发行版",
      "Antigravity opened on Windows instead.": "Antigravity 已改为在 Windows 本地打开。",
      "See plans": "查看套餐方案",
      "See plans.": "查看套餐方案。",
      "View Plans": "查看套餐方案",
      "You need more AI Credits to send messages.": "您需要更多 AI 积分才能发送消息。",
      "To continue using this model now, purchase more AI Credits.": "若要立即继续使用此模型，请购买更多 AI 积分。",
      "Too many requests, please try again in a bit!": "请求过于频繁，请稍后再试！",
      "Please verify your account to continue using": "请验证您的账号以继续使用",
      "Error Loading Models": "加载模型出错",
      "No Models Available": "暂无可用模型",
      "No models available": "暂无可用模型",
      "No models are available for your current project or account. Please check your project settings and IAM permissions.": "您当前的项目或账号暂无可用模型。请检查您的项目设置与 IAM 权限。",
      "No quota information available.": "暂无配额信息。",
      "Labs settings have moved": "实验性功能设置已迁移",
      "Labs settings have moved to the Advanced section of General settings.": "实验性功能设置已迁移至“通用设置”中的“高级”板块。",
      "Custom models are only supported on Linux machines.": "自定义模型仅在 Linux 设备上受支持。",
      "Loading models...": "正在加载模型...",
      "Extension Is Loading": "扩展正在加载中",
      "For Antigravity Business consumption options, see": "有关 Antigravity 商业版用量选项，请参阅",
      "Resets in <1m": "不到 1 分钟后重置",
      "Resets in <1m.": "不到 1 分钟后重置。",
      "Open Trajectory Debug View": "打开轨迹调试视图",
      "Copy Trajectory ID": "复制轨迹 ID",
      "Cascade ID": "级联会话 ID",
      "Open in Trajectory Dashboard": "在轨迹控制台中打开",
      "Trajectory Telemetry: Redacted (User Content Stripped)": "轨迹遥测诊断：已脱敏（已剥离用户内容）",
      "Trajectory Telemetry: Active (Uploading)": "轨迹遥测诊断：已激活（正在上传）",
      "Root Conversation": "根级会话",
      "Security agent decides if commands run.": "由安全智能体决定是否运行命令。",
      "needs a few details from you before it can run.": "运行前需要您补充几项详细信息。",
      "This extension has no declared permissions requiring user input.": "此扩展程序没有需要用户输入的声明权限。",
      "Please fill out all required values to continue.": "请填写所有必填项以继续。",
      "Resolving...": "正在解析...",
      "Next: Review Permissions": "下一步：审查权限",
      "Resolving permissions...": "正在解析权限...",
      "Folders these agents can access.": "这些智能体可以访问的文件夹。",
      "Commands and files these agents can use.": "这些智能体可以使用的命令与文件。",
      "Confirm & Save": "确认并保存",
      "Agents created by": "由",
      "with its own permissions, which you can change anytime in the": "并拥有独立权限，您可以随时在",
      "settings page.": "设置页面中更改。",
      "Demoted": "已降级",
      "Excluded": "已排除",
      "Disconnect your account from this plugin?": "确定要断开您的账号与此插件的连接吗？",
      "Customization token budget exceeded. Large customizations are excluded from context.": "已超出自定义项 Token 预算上限。体积较大的自定义项已从上下文中排除。",
      "Rules and customization token budgets exceeded. Large rules are demoted to path pointers and large customizations are excluded from context.": "已超出规则与自定义项 Token 预算上限。体积较大的规则已降级为路径指针，体积较大的自定义项已从上下文中排除。",
      "Rules token budget exceeded. Large rules are demoted to path pointers.": "已超出规则 Token 预算上限。体积较大的规则已降级为路径指针。",
      "Telemetry is disabled in Settings": "设置中已禁用遥测诊断",
      "Enable telemetry in Settings before changing per-conversation telemetry.": "请先在“设置”中启用遥测诊断，然后再更改单会话遥测设置。",
      "Telemetry is off for all conversations.": "所有会话的遥测诊断均已关闭。",
      "Telemetry is off for this conversation.": "此会话的遥测诊断已关闭。",
      "Telemetry is turned off in settings": "设置中已关闭遥测诊断",
      "Turn off telemetry for this conversation": "关闭此会话的遥测诊断",
      "Turn on telemetry for this conversation": "开启此会话的遥测诊断",
      "You have a conversation in progress. Updating will interrupt it, and it will automatically resume once the update completes.": "您当前有 1 个正在进行的会话。更新将暂时中断该会话，并在更新完成后自动恢复。",
      "You have a conversation in progress. Updating will cancel it and you'll need to manually restart it.": "您当前有 1 个正在进行的会话。更新将取消该会话，更新后您需要手动重新开始。",
      "Updating will restart the server and apply the latest changes.": "更新将重启后台服务并应用最新更改。",
      "Failed to inspect license for this project": "检查此项目的许可证失败",
      "Select billing model": "选择计费模式",
      "Billing model": "计费模式",
      "Draws from your organization's pooled Gemini Enterprise usage.": "使用您所在组织共享的 Gemini Enterprise 配额池。",
      "Pay as you go": "按量计费",
      "Pay only for the tokens you use, billed through Agent Platform (formerly Vertex AI).": "仅为您实际使用的 Token 付费，通过 Agent Platform（原 Vertex AI）计费。",
      "Back to licenses": "返回许可证列表",
      "Choose a license": "选择许可证",
      "Available licenses": "可用许可证",
      "Other License": "其他许可证",
      "Open in external browser": "在外部浏览器中打开",
      "New Browser": "新建浏览器",
      "Embedded web preview": "内嵌网页预览",
      "Toggle file diff": "切换文件差异视图",
      "Visit": "访问",
      "to ask for content changes for legal reasons.": "以出于法律原因申请内容变更。",
      "This conversation is in a different workspace.": "此会话位于其他工作区中。",
      "This project is associated with a different workspace.": "此项目关联了其他工作区。",
      "Customize sections": "自定义分区",
      "Customize section": "自定义分区",
      "Customize Section": "自定义分区",
      "Sidecar feature is not available.": "Sidecar 辅助容器功能不可用。",
      "[/automation](slashCommand;automation) Guide me through creating an automated task": "[/automation](slashCommand;automation) 引导我创建一项自动化任务",
      "Exit Fullscreen": "退出全屏",
      "Enter Fullscreen": "进入全屏",
      "Light Mode": "浅色模式",
      "Dark Mode": "深色模式",
      "Fit Mode": "适应模式",
      "Text Selection": "文本选择",
      "More toolbar actions": "更多工具栏操作",
      "More": "更多",
      "Failed to toggle fullscreen mode": "切换全屏模式失败",
      "Initializing...": "正在初始化...",
      "Developer": "开发者",
      "Choose how technical the interface should be.": "选择界面的专业技术复杂度。",
      "Simplified": "精简模式",
      "The agent auto-executes commands matched by an allow list entry.": "智能体会自动执行与允许列表条目匹配的命令。",
      "The agent asks for permission before executing commands matched by a deny list entry.": "智能体在执行与拒绝列表条目匹配的命令前会请求许可。",
      "Give the agent awareness of lint errors created by its edits so it can fix them without explicit prompting.": "让智能体感知其编辑操作产生的代码检查（Lint）错误，以便无需显式提示即可自动修复。",
      "Allow sandboxed commands to make network requests.": "允许沙箱中的命令发起网络请求。",
      "Use the IDE's shell integration to detect and report terminal command execution. When disabled, the agent uses its own shell. Restart the application for this to take effect.": "使用 IDE 的 Shell 集成来检测并报告终端命令执行情况。禁用后，智能体将使用其自带的 Shell。重启应用后生效。",
      "Specifies the agent's behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.": "指定智能体在请求审查产物文档（用于提供更丰富对话体验的生成文档）时的行为方式。",
      "Let the agent access past conversations to inform its responses.": "允许智能体访问历史会话以辅助生成更准确的回复。",
      "Open files in the background if the agent creates or edits them": "当智能体创建或编辑文件时在后台自动打开这些文件",
      "Open the agent panel on window reload": "重新加载窗口时自动打开智能体面板",
      "Custom Context Menus": "自定义右键菜单",
      "Replace the default browser right-click menu with quick actions.": "使用快捷操作菜单替换默认的浏览器右键菜单。",
      "Configure the default width of markdown artifacts.": "配置 Markdown 产物文档的默认显示宽度。",
      "Show suggestions when typing in the editor": "在编辑器中输入代码时显示补全建议",
      "Predict the location of your next edit and navigate you there with a tab keypress.": "预测您下一次编辑的位置，按 Tab 键即可快速跳转至该处。",
      "Quickly add and update imports with a tab keypress.": "按 Tab 键快速添加并更新导入语句（Imports）。",
      "Set the speed of tab suggestions": "设置 Tab 补全建议的触发速度",
      "Slow": "慢速",
      "Highlight newly inserted text after accepting a Tab completion.": "接受 Tab 补全后高亮显示新插入的文本。",
      "Path to the Chrome/Chromium executable. Leave empty for auto-detection.": "Chrome/Chromium 可执行文件的路径。留空则自动探测。",
      "Absolute path to the Chrome/Chromium executable": "Chrome/Chromium 可执行文件的绝对路径",
      "Custom path for the browser user profile directory. Leave empty for default (~/.gemini/antigravity-browser-profile).": "浏览器用户配置目录的自定义路径。留空则使用默认值（~/.gemini/antigravity-browser-profile）。",
      "Browser CDP Port": "浏览器 CDP 端口",
      "Port number for Chrome DevTools Protocol remote debugging. Leave empty for default (9222).": "用于 Chrome DevTools Protocol 远程调试的端口号。留空则使用默认值（9222）。",
      "Include default customizations, such as default skills.": "包含默认自定义项（例如内置默认技能）。",
      "Show a floating notification card when background conversations need your input. Answer questions, approve commands, and grant permissions without leaving your current conversation. Share feedback at go/inline-actions-feedback.": "当后台会话需要您的输入时显示浮动通知卡片。无需离开当前会话即可回答问题、批准命令并授予权限。",
      "Default Workspace VCS": "默认工作区版本控制系统 (VCS)",
      "VCS used when creating a new workspace, including workspaces generated based off your initial prompt.": "创建新工作区（包括根据您的初始提示词生成的工作区）时使用的版本控制系统。",
      "tokens (": "个 Token (",
      "tokens)": "个 Token)",
      "When Turbo mode is on, the agent will automatically capture screenshots in the Browser without explicit user input. You can toggle this setting in Antigravity's settings.": "开启极速模式 (Turbo) 后，智能体将在浏览器中自动捕获截图而无需用户手动确认。您可以在 Antigravity 设置中切换此选项。",
      "Best of N settings have moved": "多候选对决设置已迁移",
      "Best of N settings have moved to the Advanced section of General settings.": "多候选对决 (Best-of-N) 设置已迁移至“通用”设置下的“高级”区域。",
      "Workspace settings have moved": "工作区设置已迁移",
      "Workspace settings have moved to the Advanced section of General settings.": "工作区设置已迁移至“通用”设置下的“高级”区域。",
      "Open Editor Settings": "打开编辑器设置",
      "To modify editor settings, open Settings within the editor window.": "若要修改编辑器设置，请在编辑器窗口内打开“设置”。",
      "Remote Control link": "远程控制链接",
      "Show Remote Control QR code": "显示远程控制二维码",
      "Remote Control isn't active on this instance. Enable it in": "当前实例尚未启用远程控制。请在",
      ", then reopen this dialog.": "中启用后重新打开此对话框。",
      "Manage your conversations from the companion website.": "从配套网页端管理您的会话。",
      "These settings can only be changed on the computer running the app, not from a remote session.": "这些设置仅可在运行应用的本地计算机上更改，无法在远程会话中修改。",
      "A label for this computer when you connect from another device. Changing it reconnects.": "从其他设备连接时用于标识此计算机的名称。修改后将重新连接。",
      "QR code": "二维码",
      "Edit Custom Model": "编辑自定义模型",
      "My Custom Gemini Model": "我的自定义 Gemini 模型",
      "Model URL": "模型 URL",
      "Model URL info": "模型 URL 说明",
      "Max Tokens Until Compaction": "触发压缩前的最大 Token 数",
      "Max tokens until compaction info": "触发压缩前的最大 Token 数说明",
      "Select Theme": "选择主题",
      "Select the workspace type that will be used for new conversations started with the New Workspace option.": "选择通过“新建工作区”选项发起新会话时默认使用的工作区类型。",
      "Change VCS in General settings, under Advanced": "可在“通用 -> 高级”设置中更改版本控制系统 (VCS)",
      "Connect to Remote Workspace": "连接到远程工作区",
      "Open SSH connection in setup window. When finished, you will be able to select the workspace in the sidebar.": "在设置窗口中打开 SSH 连接。完成后，您将可以在侧边栏中选择该工作区。",
      "Recent Remote Workspaces": "最近的远程工作区",
      "Open Setup Window": "打开设置窗口",
      "Search Recent Workspaces": "搜索最近的工作区",
      "Select a folder to create a new project.": "选择一个文件夹以创建新项目。",
      "Select a folder": "选择一个文件夹",
      "Instantly create a new project and folder to start building": "即刻创建新项目和文件夹以开始构建",
      "Create a new project using normal folders and/or citc workspaces.": "使用常规文件夹和/或 CitC 工作区创建新项目。",
      "Create a new project using normal folders and/or citc workspaces": "使用常规文件夹和/或 CitC 工作区创建新项目",
      "Work in a CitC workspace.": "在 CitC 工作区中工作。",
      "Work in a CitC workspace": "在 CitC 工作区中工作",
      "Work in a Cog workspace.": "在 Cog 工作区中工作。",
      "Work in a Cog workspace": "在 Cog 工作区中工作",
      "Work in an ABFS workspace.": "在 ABFS 工作区中工作。",
      "Work in an ABFS workspace": "在 ABFS 工作区中工作",
      "Concierge (Dev only)": "接待员（仅限开发者）",
      "Available workspaces": "可用工作区",
      "No workspaces found": "未找到工作区",
      "Unmount workspace": "卸载工作区",
      "Delete workspace": "删除工作区",
      "Settings Unavailable": "设置不可用",
      "Pages currently open in Antigravity's Browser instance are shown below.": "下方展示了当前在 Antigravity 浏览器实例中打开的页面。",
      "Open Browser Setup": "打开浏览器设置",
      "Browser Configuration Required": "需要配置浏览器",
      "The agent will wait for you to install the browser extension.": "智能体将等待您完成浏览器扩展程序的安装。",
      "Launching the browser...": "正在启动浏览器...",
      "Within each group, models share a weekly limit and a 5-hour limit. Quota is consumed proportionally to the cost of the tokens. Thus, limits will last longer with shorter tasks or using more cost-effective models. The 5-hour limit smooths out aggregate demand to fairly distribute global capacity across all users, while your weekly limit is tied directly to your individual tier.": "在每个分组中，各模型共享周限额与 5 小时限额。配额消耗与 Token 成本成正比。因此，执行较短任务或使用性价比更高的模型可延长限额的使用周期。5 小时限额用于平滑总体请求峰值，以在所有用户之间公平分配全球算力；而周限额则直接与您所属的订阅套餐等级挂钩。",
      "Weekly limit": "周限额",
      "5-hour limit": "5 小时限额",
      "5-Hour Limit": "5 小时限额",
      "Resets in": "重置于",
      "Resets at": "重置于",
      "Quota limits": "配额上限",
      "Adds an Autonomous Mode switch to the modes dropdown below the input box. Turns sent with it on run non-interactively: the agent does not ask questions or request new permissions.": "在输入框下方的模式下拉菜单中添加“自主模式”开关。开启后发送的对话轮次将以非交互方式运行：智能体不会提问或请求新权限。",
      "Chime volume": "提示音音量",
      "Choose the experience that fits how you work.": "选择最适合您工作方式的使用体验。",
      "Failed to parse settings. Fix and restart.": "解析设置失败，请修复后重启。",
      "Reset NUX": "重置新用户体验 (NUX)",
      "Delete Data Directory": "删除数据目录",
      "To update:": "更新方法：",
      "Go to the machine you are controlling and quit Antigravity. It installs pending updates the next time it starts.": "请前往受控主机并退出 Antigravity。下次启动时将自动安装待处理的更新。",
      "Reload this window.": "重新加载此窗口。",
      "Use Advanced SSO Config": "使用高级 SSO 配置",
      "Choose Region": "选择区域",
      "Select License": "选择许可证",
      "Verify that these licenses were provided by your administrator and that you trust the project ID before proceeding. Account activity and data may be logged by your organization.": "继续操作前，请确认这些许可证由您的管理员提供，并且您信任该项目 ID。账号活动和数据可能会被您所在的组织记录。",
      "Contact your administrator to set up Gemini Enterprise for this project": "请联系您的管理员为此项目配置 Gemini Enterprise",
      "Choose a License": "选择一项许可证",
      "Enter Google Cloud Project Details": "输入 Google Cloud 项目详情",
      "Google Cloud Project ID": "Google Cloud 项目 ID",
      "Loading licenses...": "正在加载许可证...",
      "Managed by Enterprise Gateway": "由企业网关 (Enterprise Gateway) 托管",
      "United States": "美国",
      "Europe": "欧洲",
      "Auto-accept pending edits in background files when sending a new chat message. When off, nothing pending is accepted on your behalf: a review stays open across turns and later edits to the file add to it, and you are notified when reviews from earlier turns are still open.": "在发送新对话消息时，自动接受后台文件中待决的修改。关闭时，将不会代表您自动接受任何待决更改：审查将在多轮对话间保持打开，对该文件的后续修改会追加到其中，且当上一轮审查仍处于打开状态时会向您发送通知。",
      "Built-In Browser": "内置浏览器",
      "Configure link opening and built-in browser preferences": "配置链接打开方式与内置浏览器偏好设置",
      "Choose where links open by default when clicked": "选择点击链接时的默认打开方式",
      "External browser": "外部浏览器",
      "Search shortcuts": "搜索快捷键",
      "Move conversation up": "上移会话",
      "Move conversation down": "下移会话",
      "Copy sign-in link": "复制登录链接",
      "Trouble signing in? Enter authorization code": "登录遇到问题？输入授权码",
      "Sign in in your browser, then paste the authorization code shown on the callback page.": "在浏览器中登录，然后粘贴回调页面显示的授权码。",
      "Authorization code": "授权码",
      "Paste authorization code": "粘贴授权码",
      "Submit code": "提交授权码",
      "Authorization code was rejected. Paste a fresh code and try again.": "授权码被拒绝。请粘贴新的授权码后重试。",
      "Blocked: file type not allowed": "已阻止：不允许此文件类型",
      "Default needs the terminal sandbox, which isn't available on this host.": "默认模式需要终端沙箱，但此主机不支持终端沙箱。",
      "Auto needs the terminal sandbox, which isn't available on this host.": "自动模式需要终端沙箱，但此主机不支持终端沙箱。",
      "Default and Auto need the terminal sandbox, which isn't available on this host.": "默认和自动模式需要终端沙箱，但此主机不支持终端沙箱。",
      "Toggle Word Wrap": "切换自动换行",
      "Open in Cider": "在 Cider 中打开",
      "Connect to SSH Host…": "连接到 SSH 主机…",
      "Stop SSH Server…": "停止 SSH 服务器…",
      "Switch to This Computer": "切换到此电脑",
      "Chat Input": "对话输入",
      "Updater": "更新程序",
      "Enter to Send": "按 Enter 发送",
      "Send messages with the keyboard's Enter key instead of starting a new line.": "按键盘上的 Enter 键发送消息，而不是换行。",
      "Context and Quota Indicator": "上下文与配额指示器",
      "Show how full the context window is next to the send button. Click it for a breakdown and to see your model quota.": "在发送按钮旁显示上下文窗口的占用情况。点击可查看明细与模型配额。",
      "Let the agent use browser tools to open URLs, read web pages, and interact with browser content. This gives the agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.": "允许智能体使用浏览器工具打开 URL、读取网页并与浏览器内容交互。这能提供重要且往往至关重要的知识和验证手段，但任何浏览器集成都可能增加遭受外部恶意攻击的风险。",
      "Default Cog Repository": "默认 Cog 仓库",
      "Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/src or android/platform/superproject).": "根据初始提示词创建 Cog 工作区时使用的 Git-on-Borg 仓库（例如 chromium/src 或 android/platform/superproject）。",
      "Default Cog Branch / Ref": "默认 Cog 分支 / 引用",
      "Optional branch or ref used when creating a new Cog workspace (defaults to main if unset).": "创建 Cog 工作区时使用的可选分支或引用（留空时默认为 main）。",
      "Sync JJ Worktrees to Head": "将 JJ 工作树同步到 head",
      "Sync newly created JJ worktrees to head when starting a conversation.": "开始会话时，将新建的 JJ 工作树同步到 head。",
      "Environments": "环境",
      "Choose a Subscription": "选择订阅",
      "Confirm Selection": "确认选择",
      "Delete All Remote Agents Data?": "删除所有远程智能体数据？",
      "Google One Referral": "Google One 好友推荐",
      "Share your referral link with friends": "与好友分享您的推荐链接",
      "Invite a Friend": "邀请好友",
      "Saving…": "正在保存…",
      "Saved": "已保存",
      "Validating setup script…": "正在验证初始化脚本…",
      "Setup script ran successfully.": "初始化脚本运行成功。",
      "Setup script failed.": "初始化脚本运行失败。",
      "Console Telemetry": "控制台遥测",
      "Print telemetry to the console": "将遥测信息输出到控制台",
      "Logs each telemetry event to the browser's DevTools console as it fires, with the click or key that caused it. Stays on across reloads until you turn it off.": "遥测事件发生时，将事件及触发它的点击或按键记录到浏览器 DevTools 控制台。重新加载后仍保持开启，直到您手动关闭。",
      "Turn on a flag you don't have": "启用尚未获得的功能标记",
      "Custom flag to turn on": "要启用的自定义功能标记",
      "Custom Flags": "自定义功能标记",
      "Reset overrides": "重置覆盖设置",
      "Search flags": "搜索功能标记",
      "Flags come from Mendel experiments and from the host app. Overrides are local to this browser and change how every feature gated on the flag resolves. Some features are only read at startup — reload the window if a change does not take effect.": "功能标记来自 Mendel 实验和宿主应用。覆盖设置仅保存在此浏览器中，会影响所有使用该标记的功能。部分功能仅在启动时读取设置；如果更改未生效，请重新加载窗口。",
      "Electron (Desktop)": "Electron（桌面）",
      "Electron (Gemini App)": "Electron（Gemini 应用）",
      "Electron (Android Desktop)": "Electron（Android 桌面）",
      "Web (desktop)": "Web（桌面）",
      "Web (desktop, PWA)": "Web（桌面、PWA）",
      "Web (desktop, remote control)": "Web（桌面、远程控制）",
      "Web (desktop, remote control, PWA)": "Web（桌面、远程控制、PWA）",
      "Web (mobile)": "Web（移动端）",
      "Web (mobile, PWA)": "Web（移动端、PWA）",
      "Web (mobile, remote control)": "Web（移动端、远程控制）",
      "Web (mobile, remote control, PWA)": "Web（移动端、远程控制、PWA）",
      "Extension": "扩展",
      "Extension (Cider)": "扩展（Cider）",
      "Extension (VS Code)": "扩展（VS Code）",
      "Extension (Antigravity IDE)": "扩展（Antigravity IDE）",
      "Extension (Visual Studio)": "扩展（Visual Studio）",
      "Extension (Eclipse)": "扩展（Eclipse）",
      "Google (internal)": "Google（内部）",
      "External": "外部",
      "Enterprise": "企业",
      "Feature Environment Override": "功能环境覆盖设置",
      "When enabled, the values below replace the auto-detected OS, host, and user type used for feature gating.": "启用后，下方的值将替代功能判断所使用的自动检测操作系统、宿主和用户类型。",
      "Operating System": "操作系统",
      "Simulate running on a different OS.": "模拟在其他操作系统上运行。",
      "Host Environment": "宿主环境",
      "Simulate a different host (Electron, desktop or mobile Web, Extension, remote control, or installed PWA).": "模拟其他宿主（Electron、桌面或移动 Web、扩展、远程控制或已安装的 PWA）。",
      "User Type": "用户类型",
      "Simulate a different user cohort (Google, External, Enterprise).": "模拟其他用户群体（Google、外部或企业用户）。",
      "Default (Mendel)": "默认（Mendel）",
      "Whatever the voice-engine-addr flag serves you.": "使用 voice-engine-addr 功能标记提供的配置。",
      "Type a voice variant name, such as rev27.": "输入语音变体名称，例如 rev27。",
      "Workspace URI Switcher": "工作区 URI 切换器",
      "Sets the `workspaceUri` URL parameter and reloads, repointing the active workspace. Pick a folder from an existing project or enter a custom URI (e.g. file:///path/to/workspace).": "设置 workspaceUri URL 参数并重新加载，以切换活动工作区。可选择现有项目中的文件夹，或输入自定义 URI（例如 file:///path/to/workspace）。",
      "Select or enter a workspace URI": "选择或输入工作区 URI",
      "Workspace URI to switch to": "要切换到的工作区 URI",
      "No matching project folders. Apply to use the custom URI.": "没有匹配的项目文件夹。点击应用以使用自定义 URI。",
      "Developer-only tools. These settings do not affect other users.": "仅供开发者使用的工具。这些设置不会影响其他用户。",
      "Join the Google Chat space": "加入 Google Chat 空间",
      "Ask questions, report issues, and discuss features": "提问、报告问题并讨论功能",
      "Screenshot must be under 10 MB": "截图必须小于 10 MB",
      "Running (Dev only)": "运行中（仅开发者）",
      "Background tasks and terminals agents left running, across all conversations.": "所有会话中智能体仍在运行的后台任务和终端。",
      "Nothing is running right now": "当前没有正在运行的任务",
      "Running processes are killed. This cannot be undone.": "正在运行的进程将被终止。此操作无法撤销。",
      "Stopping…": "正在停止…",
      "Still running": "仍在运行",
      "Open Conversation in New Tab": "在新标签页中打开会话",
      "Reset all shortcuts to defaults": "将所有快捷键恢复为默认设置",
      "No keyboard shortcuts found matching your filter.": "没有与筛选条件匹配的快捷键。",
      "Voices": "语音列表",
      "Save audio recordings": "保存录音",
      "Only stored on your machine.": "仅保存在您的电脑上。",
      "Recordings": "录音",
      "Delete all": "全部删除",
      "Delete all recordings?": "删除所有录音？",
      "New Conversation Button": "新建会话按钮",
      "Which workspace the New Conversation button and keyboard shortcut start you in.": "设置新建会话按钮和快捷键所使用的初始工作区。",
      "Command:": "命令：",
      "Matcher:": "匹配条件：",
      "by Google": "由 Google 提供",
      "Enable this plugin to manage its accounts.": "启用此插件以管理其账号。",
      "Make default": "设为默认",
      "No sign-in needed": "无需登录",
      "Enable the plugin to sign in.": "启用插件以登录。",
      "Paste a code instead": "改为粘贴授权码",
      "Checking…": "正在检查…",
      "Get API key": "获取 API 密钥",
      "Paste the code shown after you sign in.": "粘贴登录后显示的授权码。",
      "Loading resources...": "正在加载资源...",
      "Prohibited Use Policy": "禁止使用政策",
      "Google3 Configuration": "Google3 配置",
      "Upload Debug Bundle": "上传调试包",
      "Log in": "登录",
      "Controls whether terminal commands require your approval before running. Note: A change to this setting will only apply to new messages sent to the agent. In-progress responses will use the previous setting value.": "控制终端命令运行前是否需要您的批准。\n\n注意：此设置的更改仅适用于之后发送给智能体的新消息。正在进行的响应仍使用之前的设置值。",
      "documentation": "文档",
      "Current parameter:": "当前参数：",
      "(not set)": "（未设置）",
      "(none)": "（无）",
      ". Active workspace URI:": "。活动工作区 URI：",
      ". Reload the window if a change does not take effect.": "。如果更改未生效，请重新加载窗口。",
      ". Applying or clearing reloads the window. Suggestions come from your recent workspaces and the folders of your existing projects and their environments": "。应用或清除设置将重新加载窗口。建议来自最近的工作区，以及现有项目和环境中的文件夹",
      "(still loading…)": "（仍在加载…）",
      "Powered by Gemini Live ·": "由 Gemini Live 提供支持 ·",
      "You can change this in": "您之后可以在",
      "later.": "更改。",
      "Use": "使用",
      "Sign-in failed:": "登录失败：",
      "Used for:": "用途：",
      "Connect your account to browse": "连接账号以浏览",
      "Plugins are packaged collections of skills and MCPs to help the Agent in": "插件将技能和 MCP 打包在一起，以便智能体用于",
      "Avoid uploading highly sensitive data and verify actions taken by your agent. Make sure you have the": "避免上传高度敏感的数据，并核实智能体执行的操作。请确保您拥有",
      "to any content or files that you upload, including content of minors. Don't generate content that infringes on others' rights, including content that deceives, harasses, or harms. When using Antigravity, you must comply with Google's": "以使用您上传的任何内容或文件（包括未成年人相关内容）。请勿生成侵犯他人权利的内容，包括欺骗、骚扰或伤害他人的内容。使用 Antigravity 时，您必须遵守 Google 的",
      ". Your use is subject to the": "。您的使用还受以下条款约束：",
      "Available for": "适用于",
      "project": "项目",
      "panel": "面板",
      "Not referenced by any feature (": "未被任何功能引用（",
      "Active environment: os=": "当前环境：os=",
      ", host=": "，host=",
      ", userType=": "，userType=",
      "more": "更多",
      "Select all in": "全选",
      "projects": "项目",
      "resources": "资源",
      "Are you sure you want to delete the": "确定要删除",
      "within it.": "其中的内容。",
      "with this name already exists.": "已存在同名项。",
      "This": "此",
      "is managed by the": "由",
      "automation and can only be deleted by deleting that automation.": "自动化管理，只能通过删除该自动化来一并删除。",
      "including": "包括",
      "Replacing removes the currently installed plugin and installs the new one in its place.": "替换操作将移除当前安装的插件，并安装新插件。",
      "Currently installed": "当前已安装",
      "Replace with": "替换为",
      "Replacing...": "正在替换...",
      "Replace": "替换",
      "Couldn't load the suggested plugin.": "无法加载推荐插件。",
      "The suggested plugin isn't in the marketplace.": "推荐插件不在插件市场中。",
      "Local only": "仅限本地",
      "Remote only": "仅限远程",
      "Sign in to finish setting up this plugin.": "登录以完成此插件的设置。",
      "Sign in needed": "需要登录",
      "Finish signing in to": "请完成以下服务的登录：",
      "in your browser.": "（在浏览器中）",
      "Accounts tab": "账号标签页",
      "Couldn't switch accounts:": "无法切换账号：",
      ". To use another account, add it in the": "。如需使用其他账号，请在以下位置添加：",
      "and make it the default.": "并将其设为默认账号。",
      ". To add another account, go to the": "。如需添加其他账号，请前往",
      "Needs reconnect": "需要重新连接",
      "App update required": "需要更新应用",
      "Website": "网站",
      "Repository": "仓库",
      "Event:": "事件：",
      "Definition:": "定义：",
      "Payload:": "载荷：",
      "directly in the side pane.": "（直接在侧面板中）",
      "Command": "命令",
      "Readme": "说明文档",
      "Context Providers": "上下文提供方",
      "Themes": "主题",
      "Pick one of these themes under Preset in Settings > Appearance.": "在“设置 > 外观”的“预设”中选择这些主题。",
      "Open Appearance": "打开外观设置",
      "To switch accounts, sign out in the": "如需切换账号，请先在以下位置退出登录：",
      "and sign in again.": "然后重新登录。",
      "MCP error": "MCP 错误",
      "View MCP servers": "查看 MCP 服务器",
      "MCP server error": "MCP 服务器错误",
      "Enter the configuration values this MCP server needs. Saving restarts the server with them.": "输入此 MCP 服务器所需的配置值。保存后，服务器将使用这些值重新启动。",
      "Search Google Drive": "搜索 Google Drive",
      "Install or enable the Google Drive plugin in Customizations to search files with @drive: or paste Drive links": "在自定义扩展中安装或启用 Google Drive 插件，即可使用 @drive: 搜索文件或粘贴 Drive 链接",
      "Binary file not shown": "不显示二进制文件",
      "Failed to load some diffs": "部分差异加载失败",
      "line": "行",
      "lines": "行",
      "Empty table": "空表格",
      "Filter rows...": "筛选行...",
      "Filter rows": "筛选行",
      "Clear row filter": "清除行筛选",
      "This chat's environment is paused": "此会话的环境已暂停",
      "Resuming environment…": "正在恢复环境…",
      "Resume environment": "恢复环境",
      "Resume it to load this file.": "恢复环境以加载此文件。",
      "Find References": "查找引用",
      "Filter files...": "筛选文件...",
      "Filter files": "筛选文件",
      "Clear file filter": "清除文件筛选",
      "Couldn't search files": "无法搜索文件",
      "No matching files": "没有匹配的文件",
      "Open Blame in Code Search": "在代码搜索中查看逐行归属",
      "Raw": "原始内容",
      "Failed to fetch diffs": "获取差异失败",
      "Password Prompt Blocked": "已阻止密码提示",
      "Entering your corp password in the web terminal triggers a Chrome Password Alert (Watchword) forced password reset, so this prompt was automatically cancelled.": "在 Web 终端中输入企业密码会触发 Chrome Password Alert（Watchword）并强制重置密码，因此已自动取消此提示。",
      "For corp passwords (such as": "对于企业密码（例如",
      "), use an external SSH session": "），请使用外部 SSH 会话",
      ". For non-corp passwords or SSH passphrases, allow the next prompt and re-run your command.": "。对于非企业密码或 SSH 密钥口令，请允许下一次提示并重新运行命令。",
      "Allow Next Non-Corp Prompt": "允许下一次非企业密码提示",
      "Failed to clone project locally": "将项目克隆到本地失败",
      "Open in full conversation": "在完整会话中打开",
      "Waiting for tool permission approval — click Open in full conversation (↗) to approve": "正在等待工具权限批准，请点击“在完整会话中打开”（↗）进行批准",
      "Reply to /help": "回复 /help",
      "Send reply": "发送回复",
      "(Optional) Tell us more or type your reason...": "（可选）提供更多信息或输入原因...",
      "Connect an account so the agent can use this app.": "连接账号，以便智能体使用此应用。",
      "Loading apps...": "正在加载应用...",
      "Apps connected to your account": "已连接到您账号的应用",
      "Sign in to an app once and your agent can use it on any device. Open an app to see the account it uses or to disconnect it.": "登录应用一次后，智能体即可在任何设备上使用它。打开应用可查看所用账号或断开连接。",
      "Failed to load shared conversation": "加载共享会话失败",
      "Importing shared conversation...": "正在导入共享会话...",
      "Toggle Terminal Panel": "切换终端面板",
      "Failed to delete side question": "删除旁路提问失败",
      "Updating…": "正在更新…",
      "Open in Hub": "在 Hub 中打开",
      "Active Tasks & Conversations:": "活动任务与会话：",
      "Open Antigravity IDE": "打开 Antigravity IDE",
      "Choose icon and color": "选择图标和颜色",
      "Icon": "图标",
      "Color": "颜色",
      "New Coordinator": "新建协调器",
      "Coordinator name": "协调器名称",
      "What should this coordinator accomplish?": "此协调器应完成什么任务？",
      "Coordinator goal": "协调器目标",
      "Create Coordinator": "创建协调器",
      "Coordinator settings": "协调器设置",
      "Starting the conversation…": "正在启动会话…",
      "Fork": "派生会话",
      "Resolving link…": "正在解析链接…",
      "Open on phone": "在手机上打开",
      "Open on another device": "在其他设备上打开",
      "Pick up this remote conversation on your phone or in any browser. Scan the QR code or open the link below.": "在手机或任意浏览器中继续此远程会话。请扫描二维码或打开下方链接。",
      "Switch Roles": "切换角色",
      "Settings -": "设置 -",
      "Error: No artifact URI provided in URL parameters.": "错误：URL 参数中未提供产物 URI。",
      "Error: Artifacts from remote conversations are not available here.": "错误：此处无法访问远程会话中的产物。",
      "Couldn't load message": "无法加载消息",
      "No message text": "没有消息文本",
      "Conversation turns": "会话轮次",
      "here": "此处",
      "Failed to refresh credentials": "刷新凭据失败",
      "Connecting...": "正在连接…",
      "Offline": "离线",
      "Online": "在线",
      "Devices": "设备",
      "Device": "设备",
      "No devices": "暂无设备",
      "No devices connected": "暂无已连接设备",
      "This device is offline": "此设备当前离线",
      "Device is offline": "设备当前离线",
      "Connection lost": "连接已断开",
      "Waiting for input": "等待输入",
      "Ask anything": "有问题尽管问",
      "Ask anything...": "有问题尽管问…",
      "Ask anything…": "有问题尽管问…",
      "Send": "发送",
      "Add to homescreen": "添加到主屏幕",
      "Add to Home Screen": "添加到主屏幕",
      "Install App": "安装应用",
      "Install app": "安装应用",
      "Enable notifications": "开启通知",
      "Push notifications": "推送通知",
      "Notifications enabled": "已开启通知",
      "Remote Devices": "远程设备",
      "Active Devices": "在线设备",
      "Offline Devices": "离线设备",
      "Last seen": "上次在线",
      "Loading…": "加载中…",
      "Approve all": "全部批准",
      "Approve All": "全部批准",
      "Diff": "差异对比",
      "Pinned": "已置顶",
      "Disconnected from host": "已断开与主机的连接",
      "Authorize": "授权",
      "Skip to main content": "跳转到主要内容",
      "Remote Conversations": "远程会话",
      "What's the issue?": "遇到了什么问题？",
      "Something else": "其他问题",
      "Tell us more": "请告诉我们更多详情",
      "What happened? What did you expect to happen?": "发生了什么？您原本预期会出现什么情况？",
      "We may email you for more information or updates": "我们可能会通过电子邮件与您联系，以获取更多信息或提供更新",
      "A diagnostics file will be attached with page logs. To include agent details, open the conversation before sending feedback.": "反馈时将附带包含页面日志的诊断文件。如需包含智能体详情，请在发送反馈前先打开对应会话。",
      "Agent's response or code was wrong": "智能体的回复或代码有误",
      "Agent is stuck, slow, or stopped responding": "智能体卡住、响应缓慢或停止响应",
      "Agent hit an error or the conversation failed": "智能体遇到错误或会话失败",
      "Environment problem (setup, repo, terminal, tools)": "环境问题（配置、代码库、终端或工具）",
      "Page won't load or the UI is broken": "页面无法加载或界面显示异常",
      "Reconnecting...": "正在重新连接…",
      "Reconnecting…": "正在重新连接…",
      "Trying to reconnect...": "正在尝试重新连接…",
      "Trying to reconnect…": "正在尝试重新连接…",
      "Start new conversation": "开启新会话",
      "Recent Conversations": "最近会话",
      "No conversations": "暂无会话",
      "No active conversations": "暂无活跃会话",
      "Include diagnostics": "包含诊断信息",
      "Attach screenshot": "附加屏幕截图",
      "Open in desktop app": "在桌面应用中打开",
      "Open in Antigravity": "在 Antigravity 中打开",
      "Refresh page": "刷新页面",
      "View changes": "查看更改",
      "View Changes": "查看更改",
      "Profile": "个人资料",
      "Google Account": "Google 账号",
      "Google membership": "Google 会员",
      "Install as App": "作为应用安装",
      "Antigravity Remote Control": "Antigravity 远程控制",
      "A diagnostics file will be attached with relevant logs.": "反馈时将附带包含相关日志的诊断文件。",
      "Remote Control Instances": "远程控制实例",
      "Typeahead menu": "联想输入菜单",
      "Where the agent runs, current: This Computer": "智能体运行位置，当前：此电脑",
      "Where the agent runs, current: Remote": "智能体运行位置，当前：远程",
      "Grouped": "按项目分组",
      "Flat": "平铺",
      "Drive": "云端硬盘",
      "Set up": "配置",
      "Auto": "自动",
      "Sort and filter conversations": "排序与筛选会话",
      "Background color picker": "背景颜色选择器",
      "Foreground color picker": "前景颜色选择器",
      "Accent color picker": "强调色选择器",
      "Filter skills and rules: All": "筛选技能与规则：全部",
      "ABFS Workspace (Beta)": "ABFS 工作区（测试版）",
      "API Keys": "API 密钥",
      "About embedding": "关于嵌入",
      "About thinking effort": "关于思考深度",
      "Accent color": "强调色",
      "Accept suggestion (Tab)": "接受建议 (Tab)",
      "Access denied": "拒绝访问",
      "Access suspended": "访问已暂停",
      "Account connection was not completed.": "账号连接未完成。",
      "Account mismatch or access denied": "账号不匹配或无访问权限",
      "Account setup required": "需要完成账号设置",
      "Accurate": "准确",
      "Activity scope": "活动范围",
      "Add Skill": "添加技能",
      "Add a page element to chat": "将页面元素添加到对话",
      "Add automation": "添加自动化",
      "Add custom MCP server": "添加自定义 MCP 服务",
      "Add device": "添加设备",
      "Add reaction": "添加表情回应",
      "Additional voice call feedback": "补充语音通话反馈",
      "Address bar suggestions": "地址栏建议",
      "Agent Error": "智能体出错",
      "Agent Paused": "智能体已暂停",
      "Agent Running": "智能体运行中",
      "Agent Standby": "智能体待命中",
      "Agent configuration": "智能体配置",
      "Agent default": "智能体默认",
      "Agent description": "智能体描述",
      "Agent details": "智能体详情",
      "Agent display name": "智能体显示名称",
      "Agent inspector": "智能体检查器",
      "Agent unavailable": "智能体不可用",
      "Agent's model": "智能体所用模型",
      "Alert": "提醒",
      "Allow cloud conversations to access this device": "允许云端会话访问此设备",
      "Allowed GitHub repositories": "允许的 GitHub 仓库",
      "Antigravity authorized models": "Antigravity 授权模型",
      "Anyone": "所有人",
      "Application Menu": "应用菜单",
      "Approval": "审批",
      "Approval mode": "审批模式",
      "Approved Sites": "已批准站点",
      "Archive Cloud Conversation": "归档云端会话",
      "Author": "作者",
      "Auto (Default)": "自动（默认）",
      "Auto-Resolve": "自动解决",
      "Auto-expand reply details": "自动展开回复详情",
      "Auto-generated from instructions if left blank": "留空则根据指令自动生成",
      "Automation backlog": "自动化待办队列",
      "Automation event backlog": "自动化事件队列",
      "Available Locally": "本地可用",
      "Available dictation languages": "可用语音听写语言",
      "Available in Remote": "远程可用",
      "Available in all conversations": "所有会话可用",
      "Available only in this conversation": "仅当前会话可用",
      "Available plans": "可用方案",
      "Avatar": "头像",
      "Avatar customization": "自定义头像",
      "Avatar style": "头像风格",
      "Back to Agents": "返回智能体列表",
      "Back to Dashboard": "返回仪表盘",
      "Back to Feed": "返回动态流",
      "Back to Threads": "返回话题列表",
      "Bad voice call": "语音通话体验差",
      "Banked Resets": "已存重置次数",
      "Banked resets vault": "重置次数储备库",
      "Base instructions": "基础指令",
      "Best of N is not supported on Remote Control conversations.": "远程控制会话暂不支持 Best of N 多模型优选。",
      "Billing action required": "需要处理账单",
      "Block": "拦截",
      "Blocked by your organization": "已被所属组织拦截",
      "Boot disk": "启动盘",
      "Bot": "机器人",
      "Browser File Downloads": "浏览器文件下载",
      "Browser Use": "浏览器操作",
      "Browser agents": "浏览器智能体",
      "Browser notification opt-in": "浏览器通知开关",
      "Browser steps": "浏览器步骤",
      "Budget reached": "已达预算上限",
      "Bug": "缺陷",
      "Build With Google plugins": "Build With Google 插件",
      "Call dropped": "通话中断",
      "Cancel download": "取消下载",
      "Cancel reply": "取消回复",
      "Cancel routing": "取消路由",
      "Cancel routing check": "取消路由检查",
      "Capture Console Logs": "捕获控制台日志",
      "Capture Screenshot": "截取屏幕",
      "Careful": "谨慎",
      "Carousel progress": "轮播进度",
      "Change conversation": "切换会话",
      "Change model": "切换模型",
      "Change schedule": "修改计划",
      "Chat mode": "对话模式",
      "Checks": "检查项",
      "Choose between non-colliding VS Code defaults or standalone Antigravity chords.": "在无冲突的 VS Code 默认快捷键或独立 Antigravity 组合键之间选择。",
      "Choose bot avatar": "选择机器人头像",
      "Choose matching thread": "选择匹配话题",
      "Choose plugins environment": "选择插件运行环境",
      "Clear Browsing Data?": "清除浏览数据？",
      "Clear answers": "清空回答",
      "Clear auto-updated plugins": "清除自动更新的插件",
      "Cleared today": "今日已清除",
      "Click to view or edit comment": "点击查看或编辑评论",
      "Clone from This Computer": "从此电脑克隆",
      "Close Panel": "关闭面板",
      "Close artifact list": "关闭产物列表",
      "Close details": "关闭详情",
      "Close downloads": "关闭下载列表",
      "Close inspector panel": "关闭检查器面板",
      "Close onboarding overview": "关闭引导概览",
      "Close references": "关闭引用列表",
      "Close search": "关闭搜索",
      "Close thread": "关闭话题",
      "Cloud Conversation": "云端会话",
      "Cloud ephemeral environment": "云端临时环境",
      "Code": "代码",
      "Coding": "编程",
      "Coding & GitHub": "编程与 GitHub",
      "Command prompt": "命令提示符",
      "Commands outside sandbox": "沙箱外命令",
      "Compliance": "合规",
      "Computer Use": "电脑操作",
      "Computer app access": "桌面应用访问",
      "Condensed view": "紧凑视图",
      "Connected tools": "已连接工具",
      "Connects tool": "连接工具",
      "Continue as a new conversation": "作为新会话继续",
      "Conversation Link": "会话链接",
      "Conversation input": "会话输入框",
      "Conversations here don't use a workspace": "此处的会话不使用工作区",
      "Cookies by Site": "按站点查看 Cookie",
      "Copy gh auth login command": "复制 gh auth login 命令",
      "Copy message link": "复制消息链接",
      "Copy selection": "复制选中内容",
      "Copy thread link": "复制话题链接",
      "Could not complete plugin sign-in": "无法完成插件登录",
      "Could not connect plugin": "无法连接插件",
      "Could not create Cog workspace": "无法创建 Cog 工作区",
      "Could not enable cloud device access": "无法开启云端设备访问",
      "Could not undo resolve": "无法撤销解决状态",
      "Couldn't edit queued message": "无法编辑排队消息",
      "Couldn't load link title": "无法加载链接标题",
      "Create Personal Agent": "创建个人智能体",
      "Create Workspace": "创建工作区",
      "Create a custom workspace from one or more folders.": "从一个或多个文件夹创建自定义工作区。",
      "Create a new project.": "创建一个新项目。",
      "Create a project on a machine you reach over SSH. It opens in that host's own window.": "在通过 SSH 连接的远程主机上创建项目，并在该主机窗口中打开。",
      "Create a workspace to set the agent and environment for its conversations.": "创建工作区以为其会话配置智能体与运行环境。",
      "Create persistent environment": "创建持久化环境",
      "Create workspace": "创建工作区",
      "Creating agent identity": "正在创建智能体身份",
      "Curated themes": "精选主题",
      "Custom Language": "自定义语言",
      "Customize Shortcuts": "自定义快捷键",
      "Customize Sidebar": "自定义侧边栏",
      "Customize look": "自定义外观",
      "Customize your setup": "自定义配置",
      "Daily (09:00)": "每天 (09:00)",
      "Dashboard": "仪表盘",
      "Data disk": "数据盘",
      "Days": "天",
      "Debug automation backlog": "调试自动化队列",
      "Default Plugins": "默认插件",
      "Default directory": "默认目录",
      "Default model": "默认模型",
      "Default workspace VCS": "默认工作区版本控制",
      "Delete key": "删除密钥",
      "Delivered to agent": "已送达智能体",
      "Delivery failed": "发送失败",
      "Demos": "示例",
      "Describe what this agent does": "描述该智能体的用途",
      "Design Guide": "设计指南",
      "Device access revoked": "设备访问权限已撤销",
      "Device name": "设备名称",
      "Dictation": "语音输入",
      "Dictation language options": "语音输入语言选项",
      "Direct message DM": "私信",
      "Disabled by your organization": "已被所属组织禁用",
      "Disabled until you review and enable this plugin.": "已禁用，审查并启用后生效。",
      "Disabled. Open Details to finish setup or enable.": "已禁用。打开详情完成配置或启用。",
      "Discard comment draft": "放弃评论草稿",
      "Dismiss AI matches": "关闭 AI 匹配",
      "Dismiss authorization notice": "关闭授权提示",
      "Dismiss background access warning": "关闭后台访问警告",
      "Dismiss connector access warning": "关闭连接器访问警告",
      "Dismiss default Feed view prompt": "关闭默认动态视图提示",
      "Dismiss jump error": "关闭跳转错误",
      "Dismiss matching open threads": "关闭匹配话题提示",
      "Dismiss notice": "关闭通知",
      "Dismiss routing error": "关闭路由错误",
      "Display name": "显示名称",
      "Done editing": "完成编辑",
      "Download Desktop App": "下载桌面应用",
      "Download file": "下载文件",
      "Draft message": "草稿消息",
      "Edit description": "编辑描述",
      "Edit draft": "编辑草稿",
      "Eligible member suggestions": "可选成员建议",
      "Enable AI credit overages": "开启超额 AI 积分计费",
      "Enable browser agent": "开启浏览器智能体",
      "Enable sandbox mode": "开启沙箱模式",
      "Enable telemetry": "开启遥测",
      "Enable terminal sandbox": "开启终端沙箱",
      "Endpoints": "端点",
      "Enter a project ID": "输入项目 ID",
      "Event delivery failed before the agent turn started": "智能体轮次启动前事件投递失败",
      "Event sources": "事件来源",
      "Everywhere": "所有位置",
      "Executor Model": "执行模型",
      "Existing thread match": "已有匹配话题",
      "Expand media (i)": "展开媒体 (i)",
      "Expand table": "展开表格",
      "Expand video": "展开视频",
      "Expanded table": "已展开表格",
      "Failed to cancel task": "取消任务失败",
      "Failed to export artifact": "导出产物失败",
      "Failed to reopen thread.": "重新打开话题失败。",
      "Failed to reorder queued messages": "调整排队消息顺序失败",
      "Failed to revert conversation": "撤销会话失败",
      "Failed to send queued message": "发送排队消息失败",
      "Failed to send side question": "发送旁路提问失败",
      "Failed to start side question": "启动旁路提问失败",
      "Failed to unarchive local project": "取消归档本地项目失败",
      "Fast replies": "快速回复",
      "Feed": "动态",
      "Feed filter": "动态筛选",
      "Feedback is not available here": "此处暂不支持提交反馈",
      "File access rules": "文件访问规则",
      "File path breadcrumbs": "文件路径导航",
      "File writes": "文件写入",
      "Filter by automation": "按自动化筛选",
      "Filter by environment": "按环境筛选",
      "Filter feed": "筛选动态",
      "Filter members": "筛选成员",
      "Filter plugins": "筛选插件",
      "Filter runs by status": "按状态筛选运行记录",
      "Filter threads": "筛选话题",
      "Filter: All": "筛选：全部",
      "Filter: Mentioned": "筛选：提及我的",
      "Filter: Pinned": "筛选：已置顶",
      "Filter: Unread": "筛选：未读",
      "Filter: Unread & Pinned": "筛选：未读与置顶",
      "Filters": "筛选",
      "Font size": "字体大小",
      "For example: Morning bug summary": "例如：每日缺陷汇总",
      "Fork in New Workspace": "在新工作区中分支继续",
      "Forked conversation ready": "分支会话已就绪",
      "Free": "免费",
      "Free trial not supported": "不支持免费试用",
      "Gemini API key": "Gemini API 密钥",
      "Get more access": "获取更多权限",
      "Get started": "开始使用",
      "Get started with Remote Control": "开始使用远程控制",
      "Getting started with Google Antigravity": "Google Antigravity 快速上手",
      "Global (all projects)": "全局（所有项目）",
      "Global availability": "全局可用性",
      "Global devices settings": "全局设备设置",
      "Glow color": "发光色",
      "Good voice call": "语音通话体验良好",
      "Grants access on": "授权范围",
      "Group chat": "群聊",
      "Guided model selection": "引导式模型选择",
      "Hardware": "硬件",
      "Header name": "请求头名称",
      "Helper": "助手",
      "Hidden hosts": "隐藏主机",
      "Hide Seasonal Touches": "隐藏节日装饰",
      "Hide from Sidebar": "从侧边栏隐藏",
      "High-stakes browser action": "高风险浏览器操作",
      "Higher limits on AI Pro": "AI Pro 更高额度",
      "Higher limits on AI Ultra": "AI Ultra 更高额度",
      "Host environment": "宿主环境",
      "Hostname": "主机名",
      "How it works": "工作原理",
      "Hub": "中心",
      "Identity & access": "身份与访问",
      "Idle timeout": "空闲超时",
      "Import": "导入",
      "In flight": "进行中",
      "In progress": "处理中",
      "Inbox": "收件箱",
      "Inbox Mode": "收件箱模式",
      "Initializing environment": "正在初始化环境",
      "Insert into main conversation": "插入主会话",
      "Installed separately": "单独安装",
      "Instructions and tools": "指令与工具",
      "Interrupt Agent": "中断智能体",
      "Invite people": "邀请成员",
      "Join requests": "加入申请",
      "Keybinding Scheme": "快捷键方案",
      "Kind": "类型",
      "Know the security risks": "了解安全风险",
      "Last Activity": "最近活动",
      "Last run failed": "上次运行失败",
      "Last run reached its turn budget": "上次运行已达轮次上限",
      "Last run timed out": "上次运行超时",
      "Last updated": "最近更新",
      "Latest": "最新",
      "Left (Main pane)": "左侧（主面板）",
      "License no longer valid": "许可证已失效",
      "Lifecycle": "生命周期",
      "Link Settings": "链接设置",
      "Link copied": "链接已复制",
      "Listening": "正在聆听",
      "Live browser": "实时浏览器",
      "Loading agent...": "正在加载智能体...",
      "Loading agents...": "正在加载智能体列表...",
      "Local chats": "本地会话",
      "Log views": "日志视图",
      "MCP tools": "MCP 工具",
      "Machine": "设备",
      "Make devices available in all conversations": "允许所有会话使用设备",
      "Manage hooks": "管理钩子",
      "Markdown view mode": "Markdown 视图模式",
      "Marketing": "市场营销",
      "Marketing emails": "营销邮件",
      "Max per user": "单用户上限",
      "Members": "成员",
      "Mention suggestions": "提及建议",
      "Mentioned": "提及我的",
      "Merged thread redirect": "已合并话题跳转",
      "Message not sent": "消息未发送",
      "Metadata and identifiers": "元数据与标识",
      "Metadata logging": "元数据日志",
      "Model availability": "模型可用性",
      "Model list temporarily unavailable": "模型列表暂时不可用",
      "Model quota": "模型配额",
      "Model selection": "模型选择",
      "Model tiers": "模型档位",
      "More send options": "更多发送选项",
      "More thread options": "更多话题选项",
      "More unread messages above": "上方有更多未读消息",
      "My Space": "我的空间",
      "My workspace": "我的工作区",
      "Native audio dictation": "原生语音输入",
      "Natural voice": "自然语音",
      "Needs Input": "等待输入",
      "Needs you": "需要您处理",
      "Needs you queue": "待处理队列",
      "Network access rules": "网络访问规则",
      "New Custom Workspace": "新建自定义工作区",
      "New automation": "新建自动化",
      "New conversation button": "新建会话按钮",
      "New conversation each run": "每次运行新建会话",
      "New message": "新消息",
      "New thread": "新建话题",
      "Newest": "最新",
      "Next card": "下一张卡片",
      "Next week": "下周",
      "No branches": "暂无分支",
      "No links": "暂无链接",
      "No longer available": "已不可用",
      "No updates yet": "暂无更新",
      "No workspace": "无工作区",
      "Not available for this project": "此项目不可用",
      "Not available to the agent": "智能体不可访问",
      "Notification badge": "通知角标",
      "OS": "操作系统",
      "One-off": "一次性",
      "Open Overview": "打开概览",
      "Open Thread": "打开话题",
      "Open a conversation to scope access to it": "打开会话以限定访问范围",
      "Open audio": "打开音频",
      "Open conversation": "打开会话",
      "Open decision card": "打开决策卡片",
      "Open in New Window": "在新窗口打开",
      "Open in Side Panel": "在侧边面板打开",
      "Open in left panel": "在左侧面板打开",
      "Open in side pane": "在侧栏打开",
      "Open in tab": "在新标签页打开",
      "Open inspector panel": "打开检查器面板",
      "Open thread in left panel": "在左侧面板打开话题",
      "Open thread trajectory": "打开话题轨迹",
      "Open video": "打开视频",
      "Operating system": "操作系统",
      "Or create a specialized role agent": "或创建专属角色智能体",
      "Orchestrator": "编排器",
      "Orchestrator Model": "编排器模型",
      "Orchestrator Settings": "编排器设置",
      "Orchestrator model selection": "编排器模型选择",
      "Org recommended": "组织推荐",
      "Org required": "组织必选",
      "Organization prepaid AI credits are empty": "组织预付 AI 积分已耗尽",
      "Other plan options": "其他方案选项",
      "Owner": "所有者",
      "Package": "软件包",
      "Pair a new device": "配对新设备",
      "Paired devices": "已配对设备",
      "Participated": "已参与",
      "Paste .env entries": "粘贴 .env 配置项",
      "Pause agent": "暂停智能体",
      "Pausing": "正在暂停",
      "Pay-as-you-go usage is not enabled": "未开启按量计费",
      "Pending invites": "待接受邀请",
      "Permission": "权限",
      "Permission preset": "权限预设",
      "Permissions required": "需要授权",
      "Personal Agent": "个人智能体",
      "Personal Google Account required": "需要个人 Google 账号",
      "Plan not supported": "当前方案不支持",
      "Plan shared work": "规划协作任务",
      "Plugin permissions": "插件权限",
      "Plugin provider sign-in failed": "插件登录失败",
      "Plugin sign-in canceled": "已取消插件登录",
      "Plugin sign-in limit reached": "插件登录次数已达上限",
      "Plugin sign-in restricted": "插件登录受限",
      "Plugins Options": "插件选项",
      "Plugins views": "插件视图",
      "Previews": "预览",
      "Previous card": "上一张卡片",
      "Private": "私密",
      "Private to you": "仅自己可见",
      "Product Management": "产品管理",
      "Project Management": "项目管理",
      "Project location": "项目位置",
      "Project setup incomplete": "项目配置未完成",
      "Prompt to run when triggered...": "触发时执行的提示词...",
      "Prompts and responses logging": "提示词与回复日志",
      "Provisioning": "正在准备环境",
      "Question": "问题",
      "Queued": "排队中",
      "Queued messages": "排队消息",
      "Quote in reply": "引用回复",
      "Reads": "读取",
      "Recent files": "最近文件",
      "Recently landed": "近期合入",
      "Recents": "最近",
      "References": "引用",
      "Refresh all credentials": "刷新所有凭据",
      "Refresh automation runs": "刷新自动化运行记录",
      "Refresh connected devices": "刷新已连接设备",
      "Refresh devices": "刷新设备",
      "Refresh instances": "刷新实例",
      "Refresh model quota": "刷新模型配额",
      "Refresh plan and quota": "刷新方案与配额",
      "Refresh sessions": "刷新会话",
      "Region mismatch": "区域不匹配",
      "Register this redirect URI on your OAuth client:": "在 OAuth 客户端中注册此回调地址：",
      "Remote Control instances": "远程控制实例",
      "Remote Execution": "远程执行",
      "Remote device connected": "已连接远程设备",
      "Remote devices connected": "已连接多台远程设备",
      "Remove Instance": "移除实例",
      "Remove from history": "从历史记录移除",
      "Remove from history (Shift+Delete)": "从历史记录移除 (Shift+Delete)",
      "Remove from list": "从列表移除",
      "Remove trigger": "移除触发器",
      "Rename agent": "重命名智能体",
      "Rename thread": "重命名话题",
      "Replace Skill": "替换技能",
      "Reply": "回复",
      "Reply in thread": "在话题中回复",
      "Reset capsule": "重置胶囊",
      "Reset draft": "重置草稿",
      "Resize details panel": "调整详情面板宽度",
      "Resolved": "已解决",
      "Response Language": "回复语言",
      "Response actions": "回复操作",
      "Restricted to another organization": "仅限其他组织访问",
      "Resume 1 comment draft": "恢复 1 条评论草稿",
      "Resume agent": "恢复智能体",
      "Resume comment draft": "恢复评论草稿",
      "Resuming": "正在恢复",
      "Review a pull request": "审查拉取请求",
      "Review bundle before adding": "添加前先检查扩展包",
      "Right (Side panel)": "右侧（侧边面板）",
      "Role templates": "角色模板",
      "Run failed": "运行失败",
      "Runs in a cloud ephemeral environment: a new one for each conversation": "在云端临时环境中运行：每次会话都会创建独立新环境",
      "SSH Config": "SSH 配置",
      "SSH Host": "SSH 主机",
      "SSH host": "SSH 主机",
      "Same conversation each run": "每次复用同一会话",
      "Save audio": "保存音频",
      "Save video": "保存视频",
      "Saved memories": "已保存记忆",
      "Scroll position": "滚动位置",
      "Search branches": "搜索分支",
      "Search by name or username": "按名称或用户名搜索",
      "Search emojis": "搜索表情",
      "Search identities": "搜索身份",
      "Search messages": "搜索消息",
      "Search settings": "搜索设置",
      "Search settings...": "搜索设置...",
      "Search sites...": "搜索站点...",
      "Search thread starters": "搜索话题发起人",
      "Search threads": "搜索话题",
      "Search with AI": "AI 搜索",
      "Seasonal touches": "节日装饰",
      "Secondary action": "次要操作",
      "Security preset": "安全预设",
      "Seek audio": "拖动音频进度",
      "Seek video": "拖动视频进度",
      "Select Chrome profile": "选择 Chrome 配置文件",
      "Select element": "选择元素",
      "Selected dictation languages": "已选听写语言",
      "Self": "自己",
      "Send steer reply": "发送引导回复",
      "Sending message": "正在发送消息",
      "Sensitive action confirmation": "敏感操作确认",
      "Sent as a quiet FYI (delivered on next turn without waking agent)": "已作为静默备注发送（将在下一轮送达，不打断当前执行）",
      "Service temporarily unavailable": "服务暂时不可用",
      "Session expired": "会话已过期",
      "Session info": "会话信息",
      "Set a daily check-in": "设置每日定时汇总",
      "Set as default filter for all agents": "设为所有智能体的默认筛选",
      "Setting Up Agent": "正在配置智能体",
      "Settings search results": "设置搜索结果",
      "Share to project": "分享到项目",
      "Shared (Team) Agent": "共享（团队）智能体",
      "Shared workspace": "共享工作区",
      "Show Automations": "显示自动化",
      "Show Plugins": "显示插件",
      "Show all activity for this agent": "显示该智能体的全部活动",
      "Show details (i)": "显示详情 (i)",
      "Show fewer linked artifacts": "收起关联产物",
      "Show full description": "显示完整描述",
      "Show full status": "显示完整状态",
      "Show in folder": "在文件夹中显示",
      "Show tool arguments": "显示工具参数",
      "Side panel": "侧边面板",
      "Sign in to load available models": "登录后加载可用模型",
      "Sign-in link expired or invalid": "登录链接已过期或无效",
      "Signed in with a different account": "当前登录的不是同一个账号",
      "Site Access": "站点访问权限",
      "Sites in Chrome": "Chrome 中的站点",
      "Sites with cookies": "含 Cookie 的站点",
      "Skills & MCP": "技能与 MCP",
      "Snooze": "稍后提醒",
      "Snoozed": "已推迟",
      "Software Developer": "软件开发者",
      "Sort: For you": "排序：为你推荐",
      "Sort: Newest": "排序：最新",
      "Sort: Recent": "排序：最近",
      "Specific models": "指定模型",
      "Spin off a Thread": "拆分为独立话题",
      "Stalled": "已停滞",
      "Standalone": "独立会话",
      "Started By": "发起人",
      "Starting agent": "正在启动智能体",
      "Starting environment": "正在启动环境",
      "Stay up to date.": "保持最新版本。",
      "Steps": "步骤",
      "Stop side question": "停止旁路提问",
      "Stop transcription": "停止转写",
      "Streamed browser viewport": "浏览器实时画面",
      "Subtitle": "副标题",
      "Summary": "摘要",
      "Switch agent": "切换智能体",
      "Switch worker": "切换工作节点",
      "Task": "任务",
      "Team": "团队",
      "Teammates cannot see this thread until you share it. Runs on the shared project agent.": "分享前团队成员无法看到此话题。将由项目共享智能体执行。",
      "Template": "模板",
      "Terminal command auto execution": "终端命令自动执行",
      "Terminal window": "终端窗口",
      "The main conversation's input isn't available right now.": "主会话输入框当前不可用。",
      "This Conversation": "当前会话",
      "This chat's environment is paused. Click to resume and load this image.": "当前会话环境已暂停，点击恢复并加载此图片。",
      "This conversation doesn't use a workspace": "当前会话未使用工作区",
      "This link is incomplete": "链接不完整",
      "This side question isn't available in this conversation.": "此旁路提问在当前会话中不可用。",
      "Thread": "话题",
      "Thread Routing": "话题路由",
      "Thread title": "话题标题",
      "Threads": "话题",
      "Thumbnails": "缩略图",
      "Toggle Virtual Machine": "切换虚拟机",
      "Toggle language list": "切换语言列表",
      "Tomorrow": "明天",
      "Too slow": "响应太慢",
      "Too wordy": "回复太啰嗦",
      "Tool permissions": "工具权限",
      "Triage open issues": "梳理未解决的问题",
      "Trigger source": "触发来源",
      "Turn appears stalled": "当前轮次似乎已停滞",
      "Turn is currently running": "当前轮次正在运行",
      "Type your own answer": "输入自定义回答",
      "Unable to verify organization policy": "无法验证组织策略",
      "Unread message": "未读消息",
      "Unread messages": "条未读消息",
      "Unsent draft": "未发送草稿",
      "Unspecified": "未指定",
      "Unsupported browser": "不支持的浏览器",
      "Untrusted folders": "未受信任的文件夹",
      "Untrusted sidecar": "未受信任的 Sidecar",
      "Updating Agent": "正在更新智能体",
      "Upgrade for highest rate limits": "升级以获得最高速率限制",
      "Use /feedback on its own to open the feedback form": "单独输入 /feedback 可打开反馈表单",
      "Use 1 banked reset?": "使用 1 次已存重置次数？",
      "Use Google Drive for large uploads": "大文件上传使用 Google Drive",
      "User type": "用户类型",
      "Uses the selected agent": "使用所选智能体",
      "Using default model": "使用默认模型",
      "Value": "值",
      "Verify agent actions": "核查智能体操作",
      "Video annotations": "视频标注",
      "View or edit comment": "查看或编辑评论",
      "View run": "查看运行记录",
      "View thread": "查看话题",
      "View unavailable": "视图不可用",
      "Voice dictation error": "语音输入出错",
      "Voice dictation unavailable": "语音输入不可用",
      "Wake now": "立即唤醒",
      "Watching": "关注中",
      "Weekly (Mon 09:00)": "每周一 (09:00)",
      "What should it do?": "它应该做什么？",
      "What should the agent do on each run?": "每次运行时智能体应执行什么操作？",
      "When": "时间",
      "Where": "位置",
      "Work": "工作",
      "Working Section": "工作区段",
      "Workspace mismatch actions": "工作区不匹配操作",
      "Workspace name": "工作区名称",
      "Workspace view": "工作区视图",
      "Writing": "写作",
      "You": "您",
      "Your Gemini Enterprise licenses": "您的 Gemini Enterprise 许可证",
      "Your MCP servers": "您的 MCP 服务",
      "Your devices": "您的设备",
      "Your own": "您自己的",
      "Guide and live docs workflow for Google Antigravity (AGY, `agy` CLI, App, IDE, extensions, Python SDK). Activate for questions on Antigravity features, models, sign-in, plans, Google Workspace, Gemini for business (Team Standard and Team Premium), pay-as-you-go (PAYG), pricing, billing, quotas, AI credits, upgrades, releases, or customizations—including short names (\"Neon\", \"Carbon\", \"Hydrogen\", \"Orchestrator\") when asking about models or plans, not unrelated products like Neon Postgres.": "Google Antigravity（AGY、agy CLI、应用、IDE、扩展、Python SDK）使用指南与实时文档工作流。适用于查询功能、模型、登录、方案、Google Workspace、企业版、按量计费、定价、账单、配额、AI 积分、升级、发布或自定义配置等问题。",
      "Inspects the repository or pinned project files and Drive resources, installs dependencies and tools in the cloud environment, verifies builds or tests, and saves a repeatable setup script or project skill.": "检查仓库或已固定的项目文件与云端硬盘资源，在云端环境中安装依赖与工具，验证构建或测试，并保存可复用的环境配置脚本或项目技能。",
      "Build or restyle web apps, websites, landing pages, and UI. Use for HTML/CSS/JS, Next.js/Vite/React scaffolding, or improving a page's design, styling, or layout.": "构建或重新设计 Web 应用、网站、落地页与界面。适用于 HTML/CSS/JS、Next.js/Vite/React 脚手架搭建，或优化页面设计、样式与布局。",
      "Manage local Antigravity conversations programmatically over HTTP+JSON: create a new conversation (with an optional initial prompt), list conversations, read conversation metadata and run state, rename, archive, pin, star, tag, or group conversations, and delete conversations. Use when the user asks to list, rename, pin, star, archive, delete, or start conversations, including the current one, or when a script, plugin, or automation needs to manage conversations outside of subagent tool calls.": "通过 HTTP+JSON 以编程方式管理本地 Antigravity 会话：创建新会话、列出会话、读取会话元数据与运行状态，以及重命名、归档、置顶、星标、打标签、分组和删除会话。",
      "Interactive guide to design, create, verify, and troubleshoot scheduled background automations. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\") or diagnose why an existing scheduled automation missed or failed to deliver. Also triggered by the /automation slash command.": "设计、创建、验证和排查后台定时自动化任务的交互式指南。适用于创建周期性任务，或排查已有自动化任务漏触发、执行失败的原因（也可通过 /automation 触发）。",
      "Produces and verifies spreadsheets (.xlsx), documents (.docx), slide decks (.pptx), and PDFs (.pdf). Use when creating, editing, or filling .xlsx, .docx, .pptx, or .pdf files. Don't use for plain Markdown, source code, JSON/CSV/YAML data files, or interactive HTML widgets.": "生成并校验电子表格 (.xlsx)、文档 (.docx)、演示文稿 (.pptx) 和 PDF (.pdf)。适用于创建、编辑或填充此类办公文档；不适用于纯 Markdown、源码、JSON/CSV/YAML 或 HTML 小组件。",
      "Review, understand, update, or delete what the agent remembers across chats.": "查看、理解、更新或删除智能体在跨会话中保存的长期记忆。",
      "ONLY for the native-swarm worker whose brief says it is the narrator. It watches the board and keeps the facts behind the user's Overview (view.json) current. Coordinators and other workers: do not load this.": "仅限原生 Swarm 中负责解说（narrator）的工作节点使用，用于持续监控留言板并同步更新概览视图数据（view.json）。",
      "ONLY for the coordinator of an active /swarm session. What the coordinator writes so the Swarm UI's Overview can show the swarm's goal, its groups of work and a screenshot timeline; load it before you brief and add the first workers. Outside /swarm, do not load this.": "仅限 /swarm 会话的协调者使用，用于维护 Swarm 概览面板的目标、任务分组与截图时间线。",
      "Create, customize, and package UI theme plugins (color palettes, syntax highlighting, and optional Home and Chat wallpapers). Use when the user types /theme or asks to create, make, customize, change, tune, or fix a UI theme, restyle how the app looks, pick custom colors, or add a Home or Chat wallpaper. Don't use for general plugin lifecycle (use plugin) or styling standalone web apps.": "创建、自定义和打包界面主题插件（配色方案、代码高亮以及首页/聊天壁纸）。可通过 /theme 触发，用于调整应用外观风格与配色。",
      "+ Add secret": "+ 添加密钥",
      "+ Add variable": "+ 添加环境变量",
      "A workspace sets the agent and environment for its conversations.": "工作区用于为其下的会话配置智能体和运行环境。",
      "AI Credits are used when you've exceeded your model quota.": "超出模型配额后将消耗 AI 积分。",
      "Add a remote MCP server by URL to use its tools in your agents.": "通过 URL 添加远程 MCP 服务，在智能体中使用其工具。",
      "All environments": "所有环境",
      "An agent is using the built-in browser. Clearing its data signs the agent out of sites and may interrupt its task.": "有智能体正在使用内置浏览器。清除数据会使智能体退出已登录站点，可能中断当前任务。",
      "An automation with this name already exists on this computer. Run it remotely, or go back and rename it.": "本机已存在同名自动化任务。请改为远程运行，或返回修改名称。",
      "Auto-detect (browser defaults)": "自动检测（浏览器默认）",
      "Available directly inside your environment. Code running in the environment can read these values.": "在运行环境内直接可见，环境中运行的代码可以读取这些值。",
      "Back to Plugins": "返回插件列表",
      "Browser is working": "浏览器运行中",
      "Chat sessions are not available in this environment.": "当前环境不支持对话会话。",
      "Choose another project": "选择其他项目",
      "Choose model": "选择模型",
      "Choose what to clear from the built-in browser. It can't be undone.": "选择要从内置浏览器清除的内容，此操作无法撤销。",
      "Client secret (optional)": "客户端密钥（可选）",
      "Code in the environment can read this value directly. Use Network Secrets for API keys instead.": "环境中的代码可直接读取此值，API 密钥请改用“网络密钥”。",
      "Configure remote control, network secrets, environment variables, and runtime settings for your local and remote environments.": "配置本地和远程环境的远程控制、网络密钥、环境变量及运行时设置。",
      "Configure remote control, network secrets, environment variables, and runtime settings for your local and cloud environments.": "配置本地和云端环境的远程控制、网络密钥、环境变量及运行时设置。",
      "Connect a device so remote conversations can run commands on it using your local terminal permissions and sandbox settings.": "连接设备后，远程会话可使用本机终端权限与沙箱设置在该设备上执行命令。",
      "Control whether remote conversations can run commands on this device.": "控制是否允许远程会话在此设备上执行命令。",
      "Cookies, site storage and cache. Signs you out of all sites in the built-in browser and reloads its open tabs.": "Cookie、站点存储与缓存。清除后会退出内置浏览器中所有已登录站点并重新加载标签页。",
      "Could not load plugin panels": "无法加载插件面板",
      "Could not load plugin panels.": "无法加载插件面板。",
      "Could not load the plugin panel.": "无法加载该插件面板。",
      "Couldn't load environments": "无法加载环境列表",
      "Couldn't load your SSH hosts": "无法加载 SSH 主机列表",
      "Couldn't load your SSH hosts. You can still type one.": "无法加载 SSH 主机列表，您仍可手动输入。",
      "Couldn't trust this project. Try again.": "无法信任此项目，请重试。",
      "Create a project first.": "请先创建一个项目。",
      "Delete Environment Variable": "删除环境变量",
      "Delete Network Secret": "删除网络密钥",
      "Delete environment": "删除环境",
      "Deleted environment variables cannot be recovered.": "已删除的环境变量无法恢复。",
      "Deleted secrets cannot be recovered.": "已删除的密钥无法恢复。",
      "Deletes the environment and its files. Conversations that ran in it keep their history.": "将删除该环境及其文件，但在此环境中运行过的会话记录会被保留。",
      "Deletes the workspace and the conversations in it.": "将删除该工作区及其包含的所有会话。",
      "Environment Variable": "环境变量",
      "Environment error": "环境错误",
      "Environment paused": "环境已暂停",
      "Environment variables": "环境变量",
      "Failed to delete credential.": "删除凭据失败。",
      "Failed to save credential.": "保存凭据失败。",
      "Falls back to the agent default or another tier when remaining quota is low.": "剩余配额较低时，自动回退到智能体默认模型或其他档位。",
      "Global Devices Settings": "全局设备设置",
      "Included with plugin": "随插件附带",
      "Loading environments...": "正在加载环境...",
      "Network Secret": "网络密钥",
      "Network secrets": "网络密钥",
      "Never exposed inside your environment. Injected by the proxy only on requests to allowed hosts.": "不会暴露在运行环境内部，仅在请求允许的主机时由代理自动注入。",
      "Never exposed inside your environment. The proxy injects this secret only on requests to allowed hosts.": "不会暴露在运行环境内部，仅在请求允许的主机时由代理自动注入。",
      "No MCP servers are currently allowed by your organization.": "所属组织当前未允许任何 MCP 服务。",
      "No active browser session": "暂无活跃的浏览器会话",
      "No agents available in this project. Ask your admin to set up an agent.": "此项目暂无可用智能体，请联系管理员配置。",
      "No connected devices yet. Turn on Remote Execution on a workstation, then refresh.": "暂无已连接设备。请在工作站上开启远程执行后刷新。",
      "No custom flag matches your search.": "没有匹配搜索条件的自定义标记。",
      "No environment variables saved for this project yet.": "此项目尚未保存任何环境变量。",
      "No global environment variables saved yet.": "尚未保存任何全局环境变量。",
      "No global network secrets saved yet.": "尚未保存任何全局网络密钥。",
      "No network secrets saved for this project yet.": "此项目尚未保存任何网络密钥。",
      "No plan found for this account. Antigravity may not be set up or available for your organization yet.": "未找到此账号的方案，所属组织可能尚未开通或配置 Antigravity。",
      "No sites have cookies in the built-in browser.": "内置浏览器中暂无站点 Cookie。",
      "Nothing is always allowed. You'll be asked before this plugin makes changes.": "未设置始终允许项，此插件执行修改前都会先询问您。",
      "Notification settings": "通知设置",
      "Only admins can disable or enable this shared agent. Only the agent owner can delete it.": "仅管理员可启用或禁用此共享智能体，仅所有者可删除。",
      "Only the agent owner can change the default model.": "仅智能体所有者可更改默认模型。",
      "Only the agent owner can delete this shared agent.": "仅所有者可删除此共享智能体。",
      "Open a Desktop Hub window on your host machine to stream and control built-in browser tabs.": "在宿主机打开桌面端窗口以实时查看和控制内置浏览器标签页。",
      "Option 2: Terminal CLI": "方式 2：终端 CLI",
      "Original conversation was deleted": "原会话已被删除",
      "Permissions & domains": "权限与域名",
      "Plugin panel is stopped.": "插件面板已停止。",
      "Remote Control is still starting up. Try again in a moment.": "远程控制正在启动中，请稍后再试。",
      "Remote Control settings": "远程控制设置",
      "Save as default for all agents": "设为所有智能体的默认值",
      "Saved copy: edits apply only to this automation and do not update automatically.": "已保存副本：修改仅作用于此自动化任务，不会自动同步更新。",
      "Saved in unavailable projects": "保存在不可用项目中",
      "Saved securely. Secret values are hidden after saving.": "已安全保存，保存后密钥值将隐藏。",
      "Terminal session": "终端会话",
      "The configured model is no longer available. Choose another model or Default model, then save.": "当前配置的模型已不可用，请选择其他模型或默认模型后保存。",
      "These come with the plugin and can't be revoked.": "这些权限随插件自带，无法撤销。",
      "This client was started with no custom flags.": "当前客户端启动时未设置自定义标记。",
      "This project is in Restricted Mode": "此项目处于受限模式",
      "Try switching to a different account.": "请尝试切换其他账号。",
      "Turn on Memory to manage saved memories.": "开启“记忆”功能以管理已保存的记忆。",
      "VS Code keyboard shortcuts": "VS Code 键盘快捷键",
      "Your sign-in page was opened in a new browser tab. If your browser blocked the popup, open it directly below.": "登录页面已在新标签页打开；如果被浏览器拦截，请点击下方直接打开。",
      "Add shortcut for": "为以下操作添加快捷键：",
      "All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code.": "当前所有 Antigravity 快捷键和自定义按键覆盖均由 VS Code 直接管理。",
      "Appearance settings loaded": "外观设置已加载",
      "Conflict: also assigned to": "快捷键冲突：已分配给",
      "Environments settings loaded": "环境设置已加载",
      "General settings loaded": "通用设置已加载",
      "Give Feedback settings loaded": "反馈设置已加载",
      "Keyboard Shortcuts settings loaded": "键盘快捷键设置已加载",
      "Manage your keybinding scheme and customize shortcuts in VS Code.": "管理快捷键方案并在 VS Code 中自定义快捷键。",
      "Models & Usage settings loaded": "模型与用量设置已加载",
      "Permissions settings loaded": "权限设置已加载",
      "Recording shortcut for": "正在录制快捷键：",
      "Remove shortcut": "移除快捷键",
      "Resolve / Return to Inbox": "解决 / 退回收件箱",
      "Search Settings": "搜索设置",
      "Shortcut": "快捷键",
      "Side Question Selection": "对选中内容发起旁路提问",
      "This shortcut is reserved by browser tabs and may not trigger in Web mode. It works in the Desktop Hub or installed PWA.": "此快捷键已被浏览器标签页占用，网页模式下可能无法触发，在桌面端或已安装的 PWA 中可正常使用。",
      "Voice settings loaded": "语音设置已加载",
      "Send feedback or report a problem.": "发送反馈或报告问题。",
      "Your own OAuth client": "自定义 OAuth 客户端"
    },
    "patterns": [
      {
        "regex": "^Start Best-of-(\\d+)$",
        "replacement": "启动 Best-of-$1"
      },
      {
        "regex": "^No MCP servers found for \"(.*)\"$",
        "replacement": "未找到匹配“$1”的 MCP 服务器"
      },
      {
        "regex": "^Permanently delete (.+) including (\\d+) conversations?\\.$",
        "replacement": "永久删除 $1 及其中的 $2 个会话。"
      },
      {
        "regex": "^(\\d+) selected$",
        "replacement": "已选 $1 项"
      },
      {
        "regex": "^(\\d+) plugins available\\.$",
        "replacement": "有 $1 个可用插件"
      },
      {
        "regex": "^(\\d+) resources$",
        "replacement": "$1 项资源"
      },
      {
        "regex": "^Work locally on (.+)$",
        "replacement": "在 $1 上本地工作"
      },
      {
        "regex": "^Worktree from (.+?), and reuse (.+)$",
        "replacement": "从 $1 创建工作树，并复用 $2"
      },
      {
        "regex": "^(\\d+) on for this conversation$",
        "replacement": "本会话已启用 $1 项"
      },
      {
        "regex": "^(\\d+) on$",
        "replacement": "已启用 $1 项"
      },
      {
        "regex": "^(\\d+) tool$",
        "replacement": "$1 个工具"
      },
      {
        "regex": "^View archived in the sidebar\\s*\\((.*?)\\s*menu\\)\\.?$",
        "replacement": "可在侧边栏查看已归档会话（$1 菜单）。"
      },
      {
        "regex": "^(\\d+)\\s+turns?$",
        "replacement": "$1 个轮次"
      },
      {
        "regex": "^(?:Turn|turn)\\s+(\\d+)$",
        "replacement": "第 $1 轮"
      },
      {
        "regex": "^(\\d+)\\s+of\\s+(\\d+)$",
        "replacement": "第 $1 轮（共 $2 轮）"
      },
      {
        "regex": "^\\((\\d+)\\s+image\\s+attachments?\\)$",
        "replacement": "($1 个图片附件)"
      },
      {
        "regex": "^(\\d+)\\s+image\\s+attachments?$",
        "replacement": "$1 个图片附件"
      },
      {
        "regex": "^\\((\\d+)\\s+attachments?\\)$",
        "replacement": "($1 个附件)"
      },
      {
        "regex": "^(\\d+)\\s+attachments?$",
        "replacement": "$1 个附件"
      },
      {
        "regex": "^\\((\\d+)\\s+file\\s+attachments?\\)$",
        "replacement": "($1 个文件附件)"
      },
      {
        "regex": "^(\\d+)\\s+file\\s+attachments?$",
        "replacement": "$1 个文件附件"
      },
      {
        "regex": "^Search shortcuts\\.{0,3}$",
        "replacement": "搜索快捷键..."
      },
      {
        "regex": "^Background Commands\\s+(\\d+)\\s*>$",
        "replacement": "后台命令 $1 >"
      },
      {
        "regex": "^Background Commands\\s+(\\d+)$",
        "replacement": "后台命令 $1"
      },
      {
        "regex": "^Background Commands\\s*\\((\\d+)\\)$",
        "replacement": "后台命令 ($1)"
      },
      {
        "regex": "^Search tabs,\\s*files,\\s*(?:extensions,\\s*)?(?:plugins,\\s*)?subagents,\\s*artifacts,\\s*(?:commands|tasks)(?:\\.{0,3})?$",
        "replacement": "搜索标签页、文件、扩展、子智能体、产物、命令..."
      },
      {
        "regex": "^Thought\\s+for\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "已思考 $1 小时 $2 分 $3 秒"
      },
      {
        "regex": "^Thought\\s+for\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m$",
        "replacement": "已思考 $1 小时 $2 分钟"
      },
      {
        "regex": "^Thought\\s+for\\s+(\\d+)\\s*h$",
        "replacement": "已思考 $1 小时"
      },
      {
        "regex": "^Thought\\s+for\\s+(\\d+)\\s*m\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "已思考 $1 分 $2 秒"
      },
      {
        "regex": "^Thought\\s+for\\s+(\\d+)\\s*m$",
        "replacement": "已思考 $1 分钟"
      },
      {
        "regex": "^Thought\\s+for\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "已思考 $1 秒"
      },
      {
        "regex": "^See all\\s*\\((\\d+)\\)$",
        "replacement": "查看全部 ($1)"
      },
      {
        "regex": "^See all\\s+(\\d+)$",
        "replacement": "查看全部 $1 项"
      },
      {
        "regex": "^\\((\\d+)\\s+subagents?\\)$",
        "replacement": "($1 个子智能体)"
      },
      {
        "regex": "^(\\d+)\\s+subagents?$",
        "replacement": "$1 个子智能体"
      },
      {
        "regex": "^(\\d+)\\s+seconds?\\s+ago$",
        "replacement": "$1 秒前"
      },
      {
        "regex": "^(\\d+)\\s+minutes?\\s+ago$",
        "replacement": "$1 分钟前"
      },
      {
        "regex": "^(\\d+)\\s+hours?\\s+ago$",
        "replacement": "$1 小时前"
      },
      {
        "regex": "^(\\d+)\\s+days?\\s+ago$",
        "replacement": "$1 天前"
      },
      {
        "regex": "^(\\d+)\\s+weeks?\\s+ago$",
        "replacement": "$1 周前"
      },
      {
        "regex": "^(\\d+)\\s+months?\\s+ago$",
        "replacement": "$1 个月前"
      },
      {
        "regex": "^(\\d+)\\s+years?\\s+ago$",
        "replacement": "$1 年前"
      },
      {
        "regex": "^(\\d+)[sS]\\s+ago$",
        "replacement": "$1 秒前"
      },
      {
        "regex": "^(\\d+)[mM]\\s+ago$",
        "replacement": "$1 分钟前"
      },
      {
        "regex": "^(\\d+)[hH]\\s+ago$",
        "replacement": "$1 小时前"
      },
      {
        "regex": "^(\\d+)[dD]\\s+ago$",
        "replacement": "$1 天前"
      },
      {
        "regex": "^(\\d{1,2}:\\d{2})\\s*\\/\\s*(\\d{1,2}:\\d{2})$",
        "replacement": "$1 / $2"
      },
      {
        "regex": "^(\\d{1,2}:\\d{2}:\\d{2})\\s*\\/\\s*(\\d{1,2}:\\d{2}:\\d{2})$",
        "replacement": "$1 / $2"
      },
      {
        "regex": "^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2})\\s*[-–—]\\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2})$",
        "replacement": "$1 $2日 - $3 $4日"
      },
      {
        "regex": "^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2})\\s*[-–—]\\s*(\\d{1,2})$",
        "replacement": "$1 $2日 - $3日"
      },
      {
        "regex": "^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2}),\\s*(\\d{4}),\\s*(\\d{1,2}:\\d{2}(?::\\d{2})?)\\s*(AM|PM)?$",
        "replacement": "$3年 $1 $2日 $5 $4"
      },
      {
        "regex": "^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2}),\\s*(\\d{1,2}:\\d{2}(?::\\d{2})?)\\s*(AM|PM)?$",
        "replacement": "$1 $2日 $4 $3"
      },
      {
        "regex": "^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2}),\\s*(\\d{4})$",
        "replacement": "$3年 $1 $2日"
      },
      {
        "regex": "^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+(\\d{1,2})$",
        "replacement": "$1 $2日"
      },
      {
        "regex": "\\bJan\\b(?=\\s+\\d+日)",
        "replacement": "1月"
      },
      {
        "regex": "\\bFeb\\b(?=\\s+\\d+日)",
        "replacement": "2月"
      },
      {
        "regex": "\\bMar\\b(?=\\s+\\d+日)",
        "replacement": "3月"
      },
      {
        "regex": "\\bApr\\b(?=\\s+\\d+日)",
        "replacement": "4月"
      },
      {
        "regex": "\\bMay\\b(?=\\s+\\d+日)",
        "replacement": "5月"
      },
      {
        "regex": "\\bJun\\b(?=\\s+\\d+日)",
        "replacement": "6月"
      },
      {
        "regex": "\\bJul\\b(?=\\s+\\d+日)",
        "replacement": "7月"
      },
      {
        "regex": "\\bAug\\b(?=\\s+\\d+日)",
        "replacement": "8月"
      },
      {
        "regex": "\\bSep\\b(?=\\s+\\d+日)",
        "replacement": "9月"
      },
      {
        "regex": "\\bOct\\b(?=\\s+\\d+日)",
        "replacement": "10月"
      },
      {
        "regex": "\\bNov\\b(?=\\s+\\d+日)",
        "replacement": "11月"
      },
      {
        "regex": "\\bDec\\b(?=\\s+\\d+日)",
        "replacement": "12月"
      },
      {
        "regex": "\\bAM\\b(?=\\s+\\d{1,2}:\\d{2})",
        "replacement": "上午"
      },
      {
        "regex": "\\bPM\\b(?=\\s+\\d{1,2}:\\d{2})",
        "replacement": "下午"
      },
      {
        "regex": "(?<=\\d{1,2}:\\d{2}(?::\\d{2})?\\s*)AM\\b",
        "replacement": "上午"
      },
      {
        "regex": "(?<=\\d{1,2}:\\d{2}(?::\\d{2})?\\s*)PM\\b",
        "replacement": "下午"
      },
      {
        "regex": "^([\\d\\.]+)% of the customization budget is available\\.$",
        "replacement": "$1% 的自定义扩展预算可用。"
      },
      {
        "regex": "^Show (\\d+) breakdowns?$",
        "replacement": "显示 $1 项明细"
      },
      {
        "regex": "^Hide (\\d+) breakdowns?$",
        "replacement": "隐藏 $1 项明细"
      },
      {
        "regex": "^You have used some of your weekly limit, it will fully refresh in (.+)\\.$",
        "replacement": "您已消耗了部分每周额度，将在 $1 后完全重置刷新。"
      },
      {
        "regex": "^You have used some of your 5 hour limit, it will fully refresh in (.+)\\.$",
        "replacement": "您已消耗了部分 5 小时额度，将在 $1 后完全重置刷新。"
      },
      {
        "regex": "^You have hit your 5-hour limit, so the weekly limit does not currently apply\\. Your 5-hour limit will refresh in (.+)\\.$",
        "replacement": "您已达到 5 小时上限，因此每周额度当前不适用。您的 5 小时额度将在 $1 后重置刷新。"
      },
      {
        "regex": "^You have hit your 5-hour limit, it will refresh in (.+)\\. If on a supported paid plan, you can use AI credits in the interim\\.$",
        "replacement": "您已达到 5 小时上限，将在 $1 后重置刷新。如果使用的是支持的付费套餐，您可以在此期间使用 AI 积分。"
      },
      {
        "regex": "(\\d+) days?, (\\d+) hours?",
        "replacement": "$1 天 $2 小时"
      },
      {
        "regex": "(\\d+) hours?, (\\d+) minutes?",
        "replacement": "$1 小时 $2 分钟"
      },
      {
        "regex": "(\\d+) days?",
        "replacement": "$1 天"
      },
      {
        "regex": "(\\d+) hours?",
        "replacement": "$1 小时"
      },
      {
        "regex": "(\\d+) minutes?",
        "replacement": "$1 分钟"
      },
      {
        "regex": "^(\\d+) files? changed$",
        "replacement": "$1 个文件已修改"
      },
      {
        "regex": "^(\\d+) insertions?\\(\\+\\)$",
        "replacement": "$1 行新增(+)"
      },
      {
        "regex": "^(\\d+) deletions?\\(-\\)$",
        "replacement": "$1 行删除(-)"
      },
      {
        "regex": "^Step (\\d+) of (\\d+)$",
        "replacement": "第 $1 步（共 $2 步）"
      },
      {
        "regex": "^Task (\\d+) running$",
        "replacement": "正在运行任务 $1"
      },
      {
        "regex": "^Saved at (\\d{1,2}:\\d{2}(?::\\d{2})?)$",
        "replacement": "已于 $1 保存"
      },
      {
        "regex": "^(\\d+) active subagents?$",
        "replacement": "$1 个运行中的子智能体"
      },
      {
        "regex": "^Created (\\d+) files?$",
        "replacement": "已创建 $1 个文件"
      },
      {
        "regex": "^Modified (\\d+) files?$",
        "replacement": "已修改 $1 个文件"
      },
      {
        "regex": "^Thinking for (\\d+)s$",
        "replacement": "已思考 $1 秒"
      },
      {
        "regex": "^Stopped after (\\d+) steps?$",
        "replacement": "已在 $1 步后停止"
      },
      {
        "regex": "Scan the code to open this device in\\s*",
        "replacement": "扫描二维码在此设备中打开 "
      },
      {
        "regex": "to browse the store, or add a custom server via the MCP config\\.?",
        "replacement": "浏览应用商店，或通过 MCP 配置文件添加自定义服务。"
      },
      {
        "regex": "^(\\d+(?:\\.\\d+)?)% of the customization budget is available\\.?$",
        "replacement": "$1% 的自定义扩展预算可用。"
      },
      {
        "regex": "了解更多关于\\s*Inherit General",
        "replacement": "了解更多关于继承通用设置"
      },
      {
        "regex": "Also includes global settings when working in this project\\.?",
        "replacement": "在此项目中工作时也包含全局设置。"
      },
      {
        "regex": "\\bInherit General\\b",
        "replacement": "继承通用设置"
      },
      {
        "regex": "It requires\\s+([a-zA-Z0-9\\s]+?)\\s+to be installed\\.?",
        "replacement": "需要安装 $1 才能运行。"
      },
      {
        "regex": "(\\d+(?:\\.\\d+)?)% of the customization budget is available",
        "replacement": "$1% 的自定义扩展预算可用"
      },
      {
        "regex": "Configure (?:the )?browser subagent\\s*\\.?",
        "replacement": "配置浏览器子智能体。"
      },
      {
        "regex": "(\\d+(?:\\.\\d+)?)% of the customization budget is available\\.?",
        "replacement": "$1% 的自定义扩展预算可用。"
      },
      {
        "regex": "(?:^|\\s*)of the customization budget is available\\.?",
        "replacement": " 的自定义扩展预算可用。"
      },
      {
        "regex": "Manage project folders,\\s*agent settings,?\\s*and permissions\\.?",
        "replacement": "管理项目文件夹、智能体设置与权限。"
      },
      {
        "regex": "No folders added yet\\.?",
        "replacement": "暂未添加任何文件夹。"
      },
      {
        "regex": "^\\+\\s*Add Folder$",
        "replacement": "+ 添加文件夹"
      },
      {
        "regex": "You have used some of your 5-?hour limit,?\\s*it will fully refresh in (.*?)\\.?$",
        "replacement": "您已消耗了部分 5 小时额度，将在 $1 后完全重置刷新。"
      },
      {
        "regex": "You have used some of your weekly limit,?\\s*it will fully refresh in (.*?)\\.?$",
        "replacement": "您已消耗了部分每周额度，将在 $1 后完全重置刷新。"
      },
      {
        "regex": "You have hit your 5-?hour limit,?\\s*it will refresh in (.*?)\\.?$",
        "replacement": "您已达到 5 小时上限，将在 $1 后重置刷新。"
      },
      {
        "regex": "You have hit your weekly limit,?\\s*it will refresh in (.*?)\\.?$",
        "replacement": "您已达到每周上限，将在 $1 后重置刷新。"
      },
      {
        "regex": "^Permanently delete (.*?)\\.?$",
        "replacement": "永久删除 $1。"
      },
      {
        "regex": "配置浏览器子智能体[。.]\\s*It requires",
        "replacement": "配置浏览器子智能体。需要安装"
      },
      {
        "regex": "Configure (?:the )?browser subagent[。.]\\s*It requires",
        "replacement": "配置浏览器子智能体。需要安装"
      },
      {
        "regex": "\\bIt requires\\b",
        "replacement": "需要安装"
      },
      {
        "regex": "^快捷键\\s*for quick navigation and control\\.?$",
        "replacement": "快捷键，用于快速导航和操作控制。"
      },
      {
        "regex": "^(?:Shortcuts\\s+)?for quick navigation and control\\.?$",
        "replacement": "用于快速导航和操作控制。"
      },
      {
        "regex": "^(?:LAYOUT|Layout)\\s+CONTROLS$",
        "replacement": "布局控制"
      },
      {
        "regex": "Attach (?:a )?screenshot(?:s)?\\s*\\(optional\\)",
        "replacement": "附上屏幕截图（可选）"
      },
      {
        "regex": "Please list the steps to reproduce the issue\\.?",
        "replacement": "请列出重现该问题的具体操作步骤…"
      },
      {
        "regex": "Describe the bug you encountered\\.{0,3}",
        "replacement": "请详细描述您遇到的问题或缺陷…"
      },
      {
        "regex": "^(?:Steps\\s+to\\s+[Rr]eproduce|STEPS\\s+TO\\s+REPRODUCE)\\b",
        "replacement": "重现步骤"
      },
      {
        "regex": "^(Enter|Alt\\+Enter|Shift\\+Enter|Ctrl\\+Enter|Cmd\\+Enter)\\s+Queues after the turn$",
        "replacement": "$1 轮次结束后进入排队"
      },
      {
        "regex": "^(Enter|Alt\\+Enter|Shift\\+Enter|Ctrl\\+Enter|Cmd\\+Enter)\\s+Sends immediately$",
        "replacement": "$1 立即发送"
      },
      {
        "regex": "^(Enter|Alt\\+Enter|Shift\\+Enter|Ctrl\\+Enter|Cmd\\+Enter)\\s+On empty prompt,\\s*sends next in queue$",
        "replacement": "$1 在输入框为空时发送队列中的下一条消息"
      },
      {
        "regex": "^On empty prompt,\\s*sends next in queue$",
        "replacement": "在输入框为空时发送队列中的下一条消息"
      },
      {
        "regex": "^Queues after the turn$",
        "replacement": "轮次结束后进入排队"
      },
      {
        "regex": "^Sends immediately$",
        "replacement": "立即发送"
      },
      {
        "regex": "^Models\\s+within\\s+this\\s+group:?\\s*(.*)$",
        "replacement": "该分组包含的模型：$1"
      },
      {
        "regex": "^Inherits\\s+your\\s+General\\s+settings\\s*在此项目中工作时[。.]?$",
        "replacement": "在此项目中工作时，继承您的“通用”设置。"
      },
      {
        "regex": "^Inherits\\s+(?:your\\s+)?(?:General|default)\\s+settings[。.]?$",
        "replacement": "继承您的“通用”设置。"
      },
      {
        "regex": "\\bInherits\\s+your\\s+General\\s+settings\\b",
        "replacement": "继承您的“通用”设置"
      },
      {
        "regex": "^Your\\s+quota\\s+for\\s+this\\s+model\\s+is\\s+running\\s+low\\.?",
        "replacement": "您在此模型上的剩余配额即将耗尽。"
      },
      {
        "regex": "^Your\\s+quota\\s+for\\s+this\\s+model\\s+has\\s+run\\s+out\\.?",
        "replacement": "您在此模型上的配额已耗尽。"
      },
      {
        "regex": "^View\\s+Usage\\b",
        "replacement": "查看用量明细"
      },
      {
        "regex": "\\bSends\\s+after\\s+agent\\s+finishes\\s+working\\b",
        "replacement": "智能体结束工作后发送"
      },
      {
        "regex": "^Sends\\s+after\\s+agent\\s+finishes\\s+working[。.]?$",
        "replacement": "智能体结束工作后发送"
      },
      {
        "regex": "^Send\\s+Now$",
        "replacement": "立即发送"
      },
      {
        "regex": "^Select\\s+Project(\\s+(?:Ctrl|Cmd|Alt|Shift)\\+[\\w;:,\\/\\+\\-]+)?$",
        "replacement": "选择项目$1"
      },
      {
        "regex": "^Select\\s+Model(\\s+(?:Ctrl|Cmd|Alt|Shift)\\+[\\w;:,\\/\\+\\-]+)?$",
        "replacement": "选择模型$1"
      },
      {
        "regex": "^No\\s+Project$",
        "replacement": "无项目关联"
      },
      {
        "regex": "^Quick\\s+Start$",
        "replacement": "快速入门"
      },
      {
        "regex": "^Copy\\s+项目名称$",
        "replacement": "复制项目名称"
      },
      {
        "regex": "^Copy\\s+Project\\s+Name$",
        "replacement": "复制项目名称"
      },
      {
        "regex": "^Cancel\\s*\\(((?:Ctrl|Cmd|Alt|Shift)\\+[\\w\\+\\-]+)\\)$",
        "replacement": "取消 ($1)"
      },
      {
        "regex": "^Pin$",
        "replacement": "置顶"
      },
      {
        "regex": "^Unpin$",
        "replacement": "取消置顶"
      },
      {
        "regex": "^Good\\s+response$",
        "replacement": "优质回答"
      },
      {
        "regex": "^Bad\\s+response$",
        "replacement": "不佳回答"
      },
      {
        "regex": "^Mark\\s+Unread$",
        "replacement": "标记为未读"
      },
      {
        "regex": "^Mark\\s+Read$",
        "replacement": "标记为已读"
      },
      {
        "regex": "^Copy\\s+Command$",
        "replacement": "复制命令"
      },
      {
        "regex": "^(\\d+)\\s+tasks?\\s+running$",
        "replacement": "$1 个运行中的任务"
      },
      {
        "regex": "^Ran\\s+(.*)$",
        "replacement": "运行 $1"
      },
      {
        "regex": "^Explored\\s+(\\d+)\\s+files?$",
        "replacement": "已浏览探索 $1 个文件"
      },
      {
        "regex": "^Explored\\s+(.*)$",
        "replacement": "已浏览探索 $1"
      },
      {
        "regex": "^Edited\\s+(.*)$",
        "replacement": "已编辑 $1"
      },
      {
        "regex": "^Viewed\\s+(.*)$",
        "replacement": "已查看 $1"
      },
      {
        "regex": "^Ran\\s+(\\d+)\\s+commands?$",
        "replacement": "已运行 $1 个命令"
      },
      {
        "regex": "^Explored\\s+(\\d+)\\s+tasks?$",
        "replacement": "已查看 $1 个任务"
      },
      {
        "regex": "^Timed\\s+(\\d+)\\s+seconds?$",
        "replacement": "已计时 $1 秒"
      },
      {
        "regex": "^Timed\\s+(\\d+)\\s+minutes?$",
        "replacement": "已计时 $1 分钟"
      },
      {
        "regex": "(:?\\s*)Timer has expired$",
        "replacement": "$1定时器已到期"
      },
      {
        "regex": "(\\s+)finished$",
        "replacement": "$1已完成"
      },
      {
        "regex": "^Outside\\s+of\\s+Project$",
        "replacement": "项目外"
      },
      {
        "regex": "^Inside\\s+of\\s+Project$",
        "replacement": "项目内"
      },
      {
        "regex": "^Updated\\s+(.*)$",
        "replacement": "更新于 $1"
      },
      {
        "regex": "^Created\\s+(?!worker\\b)(.*)$",
        "replacement": "创建于 $1"
      },
      {
        "regex": "继承您的“通用”设置\\s+when working in this project\\.?",
        "replacement": "在此项目中工作时，继承您的“通用”设置。"
      },
      {
        "regex": "Inherits\\s+your\\s+[“\\\"]?General[”\\\"]?\\s+settings\\s+when working in this project\\.?",
        "replacement": "在此项目中工作时，继承您的“通用”设置。"
      },
      {
        "regex": "\\bwhen working in this project\\.?",
        "replacement": "在此项目中工作时。"
      },
      {
        "regex": "^Tool\\s+Permissions$",
        "replacement": "工具权限"
      },
      {
        "regex": "^Controls\\s+the\\s+actions\\s+the\\s+agent\\s+can\\s+take[。.]?$",
        "replacement": "控制智能体可以执行的操作。"
      },
      {
        "regex": "^Whether\\s+the\\s+agent\\s+asks\\s+you\\s+to\\s+review\\s+its\\s+documents[。.]?$",
        "replacement": "智能体在创建产物文档时是否请求您审查。"
      },
      {
        "regex": "^Browser\\s+settings\\s+have\\s+moved$",
        "replacement": "浏览器设置已迁移"
      },
      {
        "regex": "Browser\\s+settings\\s+have\\s+moved\\s+to\\s+the\\s+Browser\\s+section\\s+of\\s+General\\s+settings\\.?",
        "replacement": "浏览器设置已迁移至“通用设置”中的“浏览器”板块。"
      },
      {
        "regex": "^Go\\s+to\\s+General\\s+settings$",
        "replacement": "前往通用设置"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "已运行 $1 小时 $2 分 $3 秒"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m$",
        "replacement": "已运行 $1 小时 $2 分钟"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+)\\s*h$",
        "replacement": "已运行 $1 小时"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+)\\s*m\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "已运行 $1 分 $2 秒"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+)\\s*m$",
        "replacement": "已运行 $1 分钟"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "已运行 $1 秒"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "在 $1 小时 $2 分 $3 秒后停止"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m$",
        "replacement": "在 $1 小时 $2 分钟后停止"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+)\\s*h$",
        "replacement": "在 $1 小时后停止"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+)\\s*m\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "在 $1 分 $2 秒后停止"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+)\\s*m$",
        "replacement": "在 $1 分钟后停止"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+(?:\\.\\d+)?)\\s*s$",
        "replacement": "在 $1 秒后停止"
      },
      {
        "regex": "^Message\\s+from\\s+(.+)$",
        "replacement": "来自 $1 的消息"
      },
      {
        "regex": "^Executing\\s+task:\\s+(.+)$",
        "replacement": "正在执行任务: $1"
      },
      {
        "regex": "^Record Audio(\\s+Ctrl\\+[A-Za-z])$",
        "replacement": "录制音频$1"
      },
      {
        "regex": "^Create\\s+(?:New\\s+)?Project$",
        "replacement": "新建项目"
      },
      {
        "regex": "^New Terminal(\\s+Ctrl\\+Shift\\+.*?)$",
        "replacement": "新建终端$1"
      },
      {
        "regex": "^Add Terminal(\\s+Ctrl\\+Shift\\+.*?)$",
        "replacement": "添加终端$1"
      },
      {
        "regex": "^Add Context(\\s+.*)$",
        "replacement": "添加上下文$1"
      },
      {
        "regex": "^(\\d+)\\s+agents?\\s+running$",
        "replacement": "$1 个运行中的智能体"
      },
      {
        "regex": "Remote Control,\\s*or\\s*",
        "replacement": "远程控制，或 "
      },
      {
        "regex": "^(?:继承您的全局权限|Inherits\\s+your\\s+(?:Global\\s+Permissions|global\\s+permissions))[\\s,，]*(?:when\\s+working\\s+in\\s+this\\s+project|在此项目中工作时)[。.]?$",
        "replacement": "在此项目中工作时，继承您的全局权限。"
      },
      {
        "regex": "^Inherits\\s+your\\s+(?:Global\\s+Permissions|global\\s+permissions)[。.]?$",
        "replacement": "继承您的全局权限。"
      },
      {
        "regex": "\\b(?:Inherits\\s+your|继承您的)[\\s,，]*(?:Global\\s+Permissions|global\\s+permissions|全局权限)[\\s,，]*(?:when\\s+working\\s+in\\s+this\\s+project|在此项目中工作时)[。.]?",
        "replacement": "在此项目中工作时，继承您的全局权限。"
      },
      {
        "regex": "^(?:Also\\s+includes|也包含)[\\s,，]*(?:Global\\s+Permissions|global\\s+permissions|全局权限)[\\s,，]*(?:when\\s+working\\s+in\\s+this\\s+project|在此项目中工作时)[。.]?\\s*(?:Learn\\s+more|了解更多)[。.]?$",
        "replacement": "在此项目中工作时也包含全局权限。了解更多。"
      },
      {
        "regex": "^(?:Also\\s+includes|也包含)[\\s,，]*(?:Global\\s+Permissions|global\\s+permissions|全局权限)[\\s,，]*(?:when\\s+working\\s+in\\s+this\\s+project|在此项目中工作时)[。.]?$",
        "replacement": "在此项目中工作时也包含全局权限。"
      },
      {
        "regex": "\\b(?:Also\\s+includes|也包含)[\\s,，]*(?:Global\\s+Permissions|global\\s+permissions|全局权限)[\\s,，]*(?:when\\s+working\\s+in\\s+this\\s+project|在此项目中工作时)[。.]?",
        "replacement": "在此项目中工作时也包含全局权限。"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:d|days?)[,\\s]+(\\d+)\\s*(?:h|hours?)[,\\s]+(\\d+)\\s*(?:m|mins?|minutes?)[。.]?$",
        "replacement": "$1 天 $2 小时 $3 分钟后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:d|days?)[,\\s]+(\\d+)\\s*(?:h|hours?)[。.]?$",
        "replacement": "$1 天 $2 小时后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:h|hours?)[,\\s]+(\\d+)\\s*(?:m|mins?|minutes?)[。.]?$",
        "replacement": "$1 小时 $2 分钟后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:m|mins?|minutes?)[,\\s]+(\\d+)\\s*(?:s|secs?|seconds?)[。.]?$",
        "replacement": "$1 分 $2 秒后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:d|days?)[。.]?$",
        "replacement": "$1 天后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:h|hours?)[。.]?$",
        "replacement": "$1 小时后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:m|mins?|minutes?)[。.]?$",
        "replacement": "$1 分钟后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:s|secs?|seconds?)[。.]?$",
        "replacement": "$1 秒后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+less\\s+than\\s+a\\s+minute[。.]?$",
        "replacement": "不到 1 分钟后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+in\\s+a\\s+few\\s+seconds[。.]?$",
        "replacement": "几秒后重置"
      },
      {
        "regex": "^[Rr]esets?\\s+soon[。.]?$",
        "replacement": "即将重置"
      },
      {
        "regex": "\\b[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:d|days?)[,\\s]+(\\d+)\\s*(?:h|hours?)",
        "replacement": "$1 天 $2 小时后重置"
      },
      {
        "regex": "\\b[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:h|hours?)[,\\s]+(\\d+)\\s*(?:m|mins?|minutes?)",
        "replacement": "$1 小时 $2 分钟后重置"
      },
      {
        "regex": "\\b[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:m|mins?|minutes?)[,\\s]+(\\d+)\\s*(?:s|secs?|seconds?)",
        "replacement": "$1 分 $2 秒后重置"
      },
      {
        "regex": "\\b[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:d|days?)",
        "replacement": "$1 天后重置"
      },
      {
        "regex": "\\b[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:h|hours?)",
        "replacement": "$1 小时后重置"
      },
      {
        "regex": "\\b[Rr]esets?\\s+in\\s+(\\d+)\\s*(?:m|mins?|minutes?)",
        "replacement": "$1 分钟后重置"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:d|days?)[,\\s]+(\\d+)\\s*(?:h|hours?)[,\\s]+(\\d+)\\s*(?:m|mins?|minutes?)[。.]?$",
        "replacement": "$1 天 $2 小时 $3 分钟后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:d|days?)[,\\s]+(\\d+)\\s*(?:h|hours?)[。.]?$",
        "replacement": "$1 天 $2 小时后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:h|hours?)[,\\s]+(\\d+)\\s*(?:m|mins?|minutes?)[。.]?$",
        "replacement": "$1 小时 $2 分钟后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:m|mins?|minutes?)[,\\s]+(\\d+)\\s*(?:s|secs?|seconds?)[。.]?$",
        "replacement": "$1 分 $2 秒后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:d|days?)[。.]?$",
        "replacement": "$1 天后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:h|hours?)[。.]?$",
        "replacement": "$1 小时后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:m|mins?|minutes?)[。.]?$",
        "replacement": "$1 分钟后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+in\\s+(\\d+)\\s*(?:s|secs?|seconds?)[。.]?$",
        "replacement": "$1 秒后重置刷新"
      },
      {
        "regex": "^[Rr]efreshes?\\s+soon[。.]?$",
        "replacement": "即将重置刷新"
      },
      {
        "regex": "^(?:All|全部)\\s+scheduled\\s+tasks\\s+run\\s+as\\s+(.+?)[。.]?$",
        "replacement": "所有定时任务均以 $1 模型运行。"
      },
      {
        "regex": "^scheduled\\s+tasks\\s+run\\s+as\\s+(.+?)[。.]?$",
        "replacement": "定时任务均以 $1 模型运行。"
      },
      {
        "regex": "^Search\\s+tasks[\\.…]*$",
        "replacement": "搜索任务..."
      },
      {
        "regex": "^Search\\s+conversations[\\.…]*$",
        "replacement": "搜索会话..."
      },
      {
        "regex": "^Enter\\s+scheduled\\s+task\\s+name[\\.…]*$",
        "replacement": "输入定时任务名称..."
      },
      {
        "regex": "^Enter\\s+a\\s+prompt\\s+for\\s+the\\s+agent\\s+to\\s+run[\\.…]*$",
        "replacement": "输入供智能体执行的提示词..."
      },
      {
        "regex": "\\bProject\\s*\\+\\s*Worktree\\b",
        "replacement": "项目 + 工作树"
      },
      {
        "regex": "^Undo\\s+to\\s+(?:this\\s+point|here)[。.]?$",
        "replacement": "撤销到此处"
      },
      {
        "regex": "^Failed\\s+to\\s+revalidate\\s+slash\\s+commands:[\\s]*(.*)$",
        "replacement": "重新验证斜杠命令失败：$1"
      },
      {
        "regex": "^Failed\\s+to\\s+add\\s+plugin[。.]?\\s*(?:Please\\s+try\\s+again[。.]?)?$",
        "replacement": "添加插件失败。请重试。"
      },
      {
        "regex": "^(?:All|全部)\\s+scheduled\\s+tasks?\\s+run\\s+as\\s+(.+?)[。.]?$",
        "replacement": "所有定时任务均以 $1 模型运行。"
      },
      {
        "regex": "^(?:All|全部)\\s+plugins?\\s+run\\s+as\\s+(.+?)[。.]?$",
        "replacement": "所有插件均以 $1 模型运行。"
      },
      {
        "regex": "^(?:All|全部)\\s+automations?\\s+run\\s+as\\s+(.+?)[。.]?$",
        "replacement": "所有自动化任务均以 $1 模型运行。"
      },
      {
        "regex": "^Mark\\s+all\\s+(\\d+)\\s+conversations\\s+as\\s+read$",
        "replacement": "将全部 $1 个会话标记为已读"
      },
      {
        "regex": "^Mark\\s+(\\d+)\\s+conversations?\\s+as\\s+read$",
        "replacement": "将 $1 个会话标记为已读"
      },
      {
        "regex": "^Are\\s+you\\s+sure\\s+you\\s+want\\s+to\\s+mark\\s+all\\s+(\\d+)\\s+conversations\\s+as\\s+read\\?\\s+This\\s+action\\s+cannot\\s+be\\s+undone\\.?$",
        "replacement": "您确定要将全部 $1 个会话标记为已读吗？此操作无法撤销。"
      },
      {
        "regex": "^Are\\s+you\\s+sure\\s+you\\s+want\\s+to\\s+mark\\s+(\\d+)\\s+conversations?\\s+as\\s+read\\?\\s+This\\s+action\\s+cannot\\s+be\\s+undone\\.?$",
        "replacement": "您确定要将 $1 个会话标记为已读吗？此操作无法撤销。"
      },
      {
        "regex": "\\bWorkspace\\s*\\+\\s*Worktree\\b",
        "replacement": "工作区 + 工作树"
      },
      {
        "regex": "^(\\d+)\\s+active\\s+conversations?$",
        "replacement": "$1 个活跃会话"
      },
      {
        "regex": "^(\\d+)\\s+archived\\s+conversations?$",
        "replacement": "$1 个已归档会话"
      },
      {
        "regex": "^Try\\s+(?:远程控制|Remote Control)$",
        "replacement": "体验远程控制"
      },
      {
        "regex": "^(\\d+)\\s+tools?\\s+enabled$",
        "replacement": "已启用 $1 个工具"
      },
      {
        "regex": "^Plugin:\\s*(.*)$",
        "replacement": "插件: $1"
      },
      {
        "regex": "^This plugin provides a specialized suite of skills for data engineers.*$",
        "replacement": "此插件为在 Google Cloud 上工作的数据工程师和数据库从业者提供专业技能套件。它充当专家助手，让您轻松与数据库交互、分析数据并优化数据库工作负载。"
      },
      {
        "regex": "^Build applications with the Gemini Interactions API.*$",
        "replacement": "使用 Gemini Interactions API 和 Live API 构建应用，包括文本生成、多轮对话、流式传输、函数调用、托管智能体以及实时音视频。"
      },
      {
        "regex": "^Kick off work on your computer and continue working with your agents from your phone or another device\\.\\s*Turn on (?:远程控制|Remote Control) in app settings\\.?$",
        "replacement": "在您的计算机上开启工作，并通过手机或其他设备继续与您的智能体协同。可在应用设置中开启远程控制。"
      },
      {
        "regex": "^Build with (.+) Plugins$",
        "replacement": "Build with $1 插件目录"
      },
      {
        "regex": "^Plugins are packaged collections of skills and MCPs to help the Agent in (.+?) work with Google developer products\\.\\s*You can always change your choices in Settings\\.?$",
        "replacement": "插件是技能与 MCP 的打包集合，用于辅助 $1 中的智能体协同使用 Google 开发者产品。您随时可以在“设置”中更改选择。"
      },
      {
        "regex": "^Plugins are packaged collections of skills and MCPs to help the Agent work with Google developer products\\.\\s*You can always change your choices in Settings\\.?$",
        "replacement": "插件是技能与 MCP 的打包集合，用于辅助智能体协同使用 Google 开发者产品。您随时可以在“设置”中更改选择。"
      },
      {
        "regex": "^There are currently no Build with (.+) plugins available\\.?$",
        "replacement": "当前暂无可用的 Build with $1 插件。"
      },
      {
        "regex": "^Specialized suite of skills for data engineers and database practitioners (?:working )?on Google Cloud\\.?$",
        "replacement": "专为 Google Cloud 上的数据工程师与数据库从业者打造的专业技能套件。"
      },
      {
        "regex": "^(\\d+)\\s+tools?\\s+disabled$",
        "replacement": "已禁用 $1 个工具"
      },
      {
        "regex": "^Disable\\s+(.+)\\s+tool\\s+for\\s+(.+)$",
        "replacement": "为 $2 禁用 $1 工具"
      },
      {
        "regex": "^Enable\\s+(.+)\\s+tool\\s+for\\s+(.+)$",
        "replacement": "为 $2 启用 $1 工具"
      },
      {
        "regex": "^Auth code for (.+)$",
        "replacement": "$1 的授权码"
      },
      {
        "regex": "^The (.+) MCP server requires configuration parameters before it can be started\\.?$",
        "replacement": "$1 MCP 服务需要先配置参数才能启动。"
      },
      {
        "regex": "^See more in (.+)$",
        "replacement": "在 $1 中查看更多"
      },
      {
        "regex": "^See (\\d+) more$",
        "replacement": "再查看 $1 项"
      },
      {
        "regex": "^(?:See less|收起) in (.+)$",
        "replacement": "在 $1 中收起"
      },
      {
        "regex": "^(?:More actions|更多操作) for (.+)$",
        "replacement": "$1 的更多操作"
      },
      {
        "regex": "^Failed to enable plugin (.+)$",
        "replacement": "启用插件 $1 失败"
      },
      {
        "regex": "^Failed to update agent:\\s*(.+)$",
        "replacement": "更新智能体失败：$1"
      },
      {
        "regex": "^Failed to remove agent:\\s*(.+)$",
        "replacement": "移除智能体失败：$1"
      },
      {
        "regex": "^Failed to remove plugin:\\s*(.+)$",
        "replacement": "移除插件失败：$1"
      },
      {
        "regex": "^Failed to toggle plugin:\\s*(.+)$",
        "replacement": "切换插件状态失败：$1"
      },
      {
        "regex": "^Error updating agent:\\s*(.+)$",
        "replacement": "更新智能体出错：$1"
      },
      {
        "regex": "^Failed to write MCP config:\\s*(.+)$",
        "replacement": "写入 MCP 配置失败：$1"
      },
      {
        "regex": "^Unnamed [Aa]gent (\\d+)$",
        "replacement": "未命名智能体 $1"
      },
      {
        "regex": "^Unnamed [Ss]kill (\\d+)$",
        "replacement": "未命名技能 $1"
      },
      {
        "regex": "^UI Extension (\\d+)$",
        "replacement": "界面扩展 $1"
      },
      {
        "regex": "^Automation (\\d+)$",
        "replacement": "自动化任务 $1"
      },
      {
        "regex": "^Rule (\\d+)$",
        "replacement": "规则 $1"
      },
      {
        "regex": "^Show (\\d+) breakdowns?$",
        "replacement": "显示 $1 项明细"
      },
      {
        "regex": "^(.+),\\s*setup required$",
        "replacement": "$1（需要配置）"
      },
      {
        "regex": "^Your\\s+plan's\\s+baseline\\s+quota\\s+will\\s+refresh\\s+on\\s+(.+?)\\.\\s+You\\s+can\\s+upgrade\\s+to\\s+a\\s+Google\\s+AI\\s+Ultra\\s+plan\\s+to\\s+receive\\s+higher\\s+rate\\s+limits[。.]?$",
        "replacement": "您的套餐基础配额将于 $1 重置刷新。您可以升级至 Google AI Ultra 以获取更高的请求配额与速率上限。"
      },
      {
        "regex": "^Your\\s+plan's\\s+baseline\\s+quota\\s+will\\s+refresh\\s+on\\s+(.+?)\\.\\s+To\\s+continue\\s+using\\s+this\\s+model\\s+now,\\s*enable\\s+AI\\s+Credit\\s+overages[。.]?$",
        "replacement": "您的套餐基础配额将于 $1 重置刷新。若要立即继续使用此模型，请启用超额 AI 积分计费。"
      },
      {
        "regex": "^Your\\s+plan's\\s+baseline\\s+quota\\s+will\\s+refresh\\s+on\\s+([^.。]+)[。.]?$",
        "replacement": "您的套餐基础配额将于 $1 重置刷新。"
      },
      {
        "regex": "^(?:Model|Your)\\s+quota\\s+will\\s+refresh\\s+on\\s+([^.。]+)[。.]?$",
        "replacement": "您的模型配额将于 $1 重置刷新。"
      },
      {
        "regex": "^You\\s+need\\s+at\\s+least\\s+(\\d+)\\s+AI\\s+Credits\\s+to\\s+send\\s+messages[。.]?$",
        "replacement": "您至少需要 $1 点 AI 积分才能发送消息。"
      },
      {
        "regex": "^To\\s+continue\\s+using\\s+this\\s+model\\s+now,\\s*purchase\\s+more\\s+AI\\s+Credits[。.]?$",
        "replacement": "若要立即继续使用此模型，请购买更多 AI 积分。"
      },
      {
        "regex": "^To\\s+continue\\s+using\\s+this\\s+model\\s+now,\\s*enable\\s+AI\\s+Credit\\s+overages[。.]?$",
        "replacement": "若要立即继续使用此模型，请启用超额 AI 积分计费。"
      },
      {
        "regex": "^To\\s+continue\\s+using\\s+(.+?)\\s+now,\\s*purchase\\s+more\\s+AI\\s+Credits[。.]?$",
        "replacement": "若要立即继续使用 $1，请购买更多 AI 积分。"
      },
      {
        "regex": "^To\\s+continue\\s+using\\s+(.+?)\\s+now,\\s*enable\\s+AI\\s+Credit\\s+overages[。.]?$",
        "replacement": "若要立即继续使用 $1，请启用超额 AI 积分计费。"
      },
      {
        "regex": "^Available\\s+AI\\s+Credits:\\s*(.+)$",
        "replacement": "可用 AI 积分：$1"
      },
      {
        "regex": "^Shared\\s+with:\\s*(.+)$",
        "replacement": "共享模型：$1"
      },
      {
        "regex": "^Your\\s+Plan:\\s*(.+)$",
        "replacement": "当前方案：$1"
      },
      {
        "regex": "^(\\d+)\\s+models\\s+selected$",
        "replacement": "已选择 $1 个模型"
      },
      {
        "regex": "^Select\\s+model,\\s*current:\\s*(.+)$",
        "replacement": "选择模型，当前：$1"
      },
      {
        "regex": "^You have (\\d+) conversations in progress\\. Updating will interrupt them, and they will automatically resume once the update completes\\.$",
        "replacement": "您当前有 $1 个正在进行的会话。更新将暂时中断这些会话，并在更新完成后自动恢复。"
      },
      {
        "regex": "^You have (\\d+) conversations in progress\\. Updating will cancel them and you'll need to manually restart them\\.$",
        "replacement": "您当前有 $1 个正在进行的会话。更新将取消这些会话，更新后您需要手动重新开始。"
      },
      {
        "regex": "^Set up (.+)$",
        "replacement": "设置 $1"
      },
      {
        "regex": "^Review permissions for (.+)$",
        "replacement": "审查 $1 的权限"
      },
      {
        "regex": "^(.+) needs a few details from you before it can run\\.$",
        "replacement": "$1 运行前需要您补充几项详细信息。"
      },
      {
        "regex": "^Agents created by (.+) run in a dedicated (?:project|workspace) with its own permissions, which you can change anytime in the (?:project|workspace) settings page\\. On top of those defaults, (.+) requests the access below\\.$",
        "replacement": "由 $1 创建的智能体将在专属工作区中运行并拥有独立权限，您可以随时在设置页面中更改。除默认权限外，$2 还请求以下访问权限。"
      },
      {
        "regex": "^Agents created by (.+) run in a dedicated (?:project|workspace) with its own permissions, which you can change anytime in the (?:project|workspace) settings page\\.$",
        "replacement": "由 $1 创建的智能体将在专属工作区中运行并拥有独立权限，您可以随时在设置页面中更改。"
      },
      {
        "regex": "^On top of those defaults, (.+) requests the access below\\.$",
        "replacement": "除默认权限外，$1 还请求以下访问权限。"
      },
      {
        "regex": "^Failed to load skills:\\s*(.+)$",
        "replacement": "加载技能失败：$1"
      },
      {
        "regex": "^Failed to scan skills config file:\\s*(.+)$",
        "replacement": "扫描技能配置文件失败：$1"
      },
      {
        "regex": "^Failed to load page (\\d+):\\s*(.+)$",
        "replacement": "加载第 $1 页失败：$2"
      },
      {
        "regex": "^Failed to load text layer for page (\\d+):\\s*(.+)$",
        "replacement": "加载第 $1 页的文本图层失败：$2"
      },
      {
        "regex": "^Text layer render failed:\\s*(.+)$",
        "replacement": "文本图层渲染失败：$1"
      },
      {
        "regex": "^Failed to initialize text layer:\\s*(.+)$",
        "replacement": "初始化文本图层失败：$1"
      },
      {
        "regex": "^Tool Definition:\\s*(.+)$",
        "replacement": "工具定义：$1"
      },
      {
        "regex": "^Invocation:\\s*(.+)$",
        "replacement": "调用：$1"
      },
      {
        "regex": "^Agent permissions preset selector, current:\\s*(.+)$",
        "replacement": "智能体权限预设选择器，当前：$1"
      },
      {
        "regex": "^([\\d,]+)\\s*\\/\\s*([\\d,]+)\\s*tokens\\s*\\(([\\d.]+%)\\)$",
        "replacement": "$1 / $2 个 Token ($3)"
      },
      {
        "regex": "^\\(([\\d,]+)\\s*tokens\\)\\s*([\\d.]+%)$",
        "replacement": "($1 个 Token) $2"
      },
      {
        "regex": "^\\(([\\d,]+)\\s*tokens\\)$",
        "replacement": "($1 个 Token)"
      },
      {
        "regex": "^Unused capacity:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "未用容量：$1 个 Token"
      },
      {
        "regex": "^Rules:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "规则：$1 个 Token"
      },
      {
        "regex": "^Skills:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "技能：$1 个 Token"
      },
      {
        "regex": "^Subagents:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "子智能体：$1 个 Token"
      },
      {
        "regex": "^MCP Tools:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "MCP 工具：$1 个 Token"
      },
      {
        "regex": "^MCP Servers:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "MCP 服务：$1 个 Token"
      },
      {
        "regex": "^System Prompt:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "系统提示词：$1 个 Token"
      },
      {
        "regex": "^Customizations:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "自定义扩展：$1 个 Token"
      },
      {
        "regex": "^Other Customizations:\\s*([\\d,]+)\\s*tokens$",
        "replacement": "其他自定义扩展：$1 个 Token"
      },
      {
        "regex": "^(.+):\\s*([\\d,]+)\\s*tokens$",
        "replacement": "$1：$2 个 Token"
      },
      {
        "regex": "^(\\d+)\\s+demoted$",
        "replacement": "$1 项已降级"
      },
      {
        "regex": "^(\\d+)\\s+excluded$",
        "replacement": "$1 项已排除"
      },
      {
        "regex": "^(\\d+)\\s+tools?\\s+excluded$",
        "replacement": "已排除 $1 个工具"
      },
      {
        "regex": "^(\\d+)\\s+tools$",
        "replacement": "$1 个工具"
      },
      {
        "regex": "^Show\\s+(\\d+)\\s+breakdowns?$",
        "replacement": "显示 $1 项明细"
      },
      {
        "regex": "^(\\d+)\\s+rules?\\s+exceeded the rules budget and (?:was|were) demoted from full inline content to a file-path pointer\\.$",
        "replacement": "$1 条规则超出规则预算，已从完整内联内容降级为文件路径指针。"
      },
      {
        "regex": "^(\\d+)\\s+items?\\s+in\\s+(.+?)\\s+exceeded the customization budget and (?:was|were) excluded from context\\.$",
        "replacement": "$2 中的 $1 个项目超出自定义扩展预算，已从上下文中排除。"
      },
      {
        "regex": "^Exceeded the rules token budget\\. Full rule content \\(([\\d,]+)\\s*tokens\\) was replaced with a lightweight file-path pointer in context\\.$",
        "replacement": "已超出规则 Token 预算。完整规则内容（$1 个 Token）已在上下文中替换为轻量级文件路径指针。"
      },
      {
        "regex": "^All tools in this MCP server \\(([\\d,]+)\\s*tokens\\) exceeded the customization budget and were excluded from context\\.$",
        "replacement": "此 MCP 服务中的所有工具（$1 个 Token）均超出自定义扩展预算，已从上下文中排除。"
      },
      {
        "regex": "^(\\d+)\\s+tools?\\s+in this MCP server \\(([\\d,]+)\\s*tokens\\) exceeded the customization budget and were excluded from context\\.$",
        "replacement": "此 MCP 服务中的 $1 个工具（$2 个 Token）超出自定义扩展预算，已从上下文中排除。"
      },
      {
        "regex": "^Exceeded the customization token budget \\(([\\d,]+)\\s*tokens\\) and was excluded from context\\.$",
        "replacement": "已超出自定义扩展 Token 预算（$1 个 Token），已从上下文中排除。"
      },
      {
        "regex": "^Worked\\s+for\\s+(\\d+)\\s*d\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m$",
        "replacement": "已工作 $1 天 $2 小时 $3 分钟"
      },
      {
        "regex": "^Stopped\\s+after\\s+(\\d+)\\s*d\\s+(\\d+)\\s*h\\s+(\\d+)\\s*m$",
        "replacement": "在 $1 天 $2 小时 $3 分钟后停止"
      },
      {
        "regex": "^Send\\s+feedback\\s+as\\s+(.+)$",
        "replacement": "以 $1 身份发送反馈"
      },
      {
        "regex": "^Branch\\s+([a-zA-Z0-9_\\-\\.\\/]+)$",
        "replacement": "分支 $1"
      },
      {
        "regex": "^All changes since\\s+(.+)$",
        "replacement": "自 $1 以来的全部更改"
      },
      {
        "regex": "^(\\d+)\\s+commits?\\s+to\\s+push$",
        "replacement": "$1 个待推送的提交"
      },
      {
        "regex": "^(\\d+)\\s+commits?\\s+to\\s+pull$",
        "replacement": "$1 个待拉取的提交"
      },
      {
        "regex": "^Send\\s+[mM]essage\\s+(Enter|Return|Ctrl\\+Enter|Cmd\\+Enter|↵)$",
        "replacement": "发送消息 $1"
      },
      {
        "regex": "^Send\\s+[mM]essage\\s+\\((Enter|Return|Ctrl\\+Enter|Cmd\\+Enter|↵)\\)$",
        "replacement": "发送消息 ($1)"
      },
      {
        "regex": "^Playback speed ([0-9.]+)x$",
        "replacement": "播放倍速 $1x"
      },
      {
        "regex": "^Zoom (\\d+)%, reset to fit$",
        "replacement": "缩放 $1%，点击重置为适应屏幕"
      },
      {
        "regex": "^Enlarged media:\\s*(.+)$",
        "replacement": "放大查看媒体：$1"
      },
      {
        "regex": "^Fix with Agent:\\s*(.+)$",
        "replacement": "使用智能体修复：$1"
      },
      {
        "regex": "^Error restarting (.+?):\\s*(.+)$",
        "replacement": "重启 $1 时出错：$2"
      },
      {
        "regex": "^Zipping\\s+(.+?)(?:…|\\.\\.\\.)?$",
        "replacement": "正在压缩 $1…"
      },
      {
        "regex": "^Could not attach folder \"(.+?)\":\\s*Folder is empty$",
        "replacement": "无法附加文件夹“$1”：文件夹为空"
      },
      {
        "regex": "^Could not attach folder \"(.+?)\":\\s*Folder has more than 1000 files$",
        "replacement": "无法附加文件夹“$1”：文件夹包含超过 1000 个文件"
      },
      {
        "regex": "^Could not attach folder \"(.+?)\":\\s*Folder is larger than 20MB$",
        "replacement": "无法附加文件夹“$1”：文件夹大小超过 20MB"
      },
      {
        "regex": "^Could not attach folder \"(.+?)\":\\s*(.+)$",
        "replacement": "无法附加文件夹“$1”：$2"
      },
      {
        "regex": "^Could not open folder:\\s*(.+)$",
        "replacement": "无法打开文件夹：$1"
      },
      {
        "regex": "^Search for \"(.+?)\" in the Marketplace$",
        "replacement": "在扩展市场中搜索“$1”"
      },
      {
        "regex": "^No plugins found for \"(.+?)\"\\.$",
        "replacement": "未找到与“$1”相关的插件。"
      },
      {
        "regex": "^(\\d+) matching bundles?$",
        "replacement": "$1 个匹配的组合包"
      },
      {
        "regex": "^Get Anything Done with\\s+(.+)$",
        "replacement": "借助 $1 搞定一切"
      },
      {
        "regex": "^Select\\s+(.+?)\\s+Theme$",
        "replacement": "选择 $1 主题"
      },
      {
        "regex": "^(\\d+(?:\\.\\d+)?)%\\s+left$",
        "replacement": "剩余 $1%"
      },
      {
        "regex": "^(\\d+)\\s*h\\s+limit$",
        "replacement": "$1 小时限额"
      },
      {
        "regex": "^(\\d+)\\s*d\\s+limit$",
        "replacement": "$1 天限额"
      },
      {
        "regex": "^(\\d+)\\s*m\\s+limit$",
        "replacement": "$1 分钟限额"
      },
      {
        "regex": "^(\\d+)\\s*s\\s+limit$",
        "replacement": "$1 秒限额"
      },
      {
        "regex": "^(\\d+)\\s*h\\s+rate\\s+limit$",
        "replacement": "$1 小时速率限制"
      },
      {
        "regex": "^(\\d+)\\s*d\\s+rate\\s+limit$",
        "replacement": "$1 天速率限制"
      },
      {
        "regex": "^Hi (.+), what can we get done today\\?$",
        "replacement": "你好，$1，今天想完成什么？"
      },
      {
        "regex": "^Hello, (.+)\\.$",
        "replacement": "你好，$1。"
      },
      {
        "regex": "^Welcome back, (.+)\\. Where should we pick up\\?$",
        "replacement": "欢迎回来，$1。我们从哪里继续？"
      },
      {
        "regex": "^Hey (.+), what should we build today\\?$",
        "replacement": "你好，$1，今天想构建什么？"
      },
      {
        "regex": "^Good to see you, (.+)\\. What's next\\?$",
        "replacement": "很高兴见到你，$1。接下来做什么？"
      },
      {
        "regex": "^Select project, current: (.+)$",
        "replacement": "选择项目，当前：$1"
      },
      {
        "regex": "^Welcome back, (.+)\\.$",
        "replacement": "欢迎回来，$1。"
      },
      {
        "regex": "^Hi (.+)\\.$",
        "replacement": "你好，$1。"
      },
      {
        "regex": "^Good to see you, (.+)\\.$",
        "replacement": "很高兴见到你，$1。"
      },
      {
        "regex": "^Voice speed, (\\d+(?:\\.\\d+)?)x$",
        "replacement": "语速：$1 倍"
      },
      {
        "regex": "^Voice mode, (\\d+:\\d{2})$",
        "replacement": "语音模式，$1"
      },
      {
        "regex": "^Open Voice transcript, (.+)$",
        "replacement": "打开语音转写，$1"
      },
      {
        "regex": "^Yes, allow downloads from (.+) for this run$",
        "replacement": "是，允许本次运行从 $1 下载"
      },
      {
        "regex": "^Yes, allow downloads from (.+) in this conversation$",
        "replacement": "是，允许此会话从 $1 下载"
      },
      {
        "regex": "^Yes, always allow downloads from (.+)$",
        "replacement": "是，始终允许从 $1 下载"
      },
      {
        "regex": "^Proceed to (.+) \\(unsafe\\)$",
        "replacement": "继续前往 $1（不安全）"
      },
      {
        "regex": "^Site data cleared for (.+)\\.$",
        "replacement": "已清除 $1 的网站数据。"
      },
      {
        "regex": "^Could not clear site data for (.+)\\.$",
        "replacement": "无法清除 $1 的网站数据。"
      },
      {
        "regex": "^An embedded page at (https?://\\S+) wants to connect to a (USB|HID) device$",
        "replacement": "来自 $1 的嵌入页面请求连接 $2 设备"
      },
      {
        "regex": "^An embedded page at (https?://\\S+) wants to connect to a serial port$",
        "replacement": "来自 $1 的嵌入页面请求连接串口"
      },
      {
        "regex": "^(https?://\\S+) wants to connect to a (USB|HID) device$",
        "replacement": "$1 请求连接 $2 设备"
      },
      {
        "regex": "^(https?://\\S+) wants to connect to a serial port$",
        "replacement": "$1 请求连接串口"
      },
      {
        "regex": "^Version (\\d+\\.\\d+\\.\\d+(?:[-+][A-Za-z0-9.-]+)?)$",
        "replacement": "版本 $1"
      },
      {
        "regex": "^(\\d+) MCP servers? failed to start$",
        "replacement": "$1 个 MCP 服务器启动失败"
      },
      {
        "regex": "^Where the agent runs, current:\\s*(.+)$",
        "replacement": "智能体运行位置，当前：$1"
      },
      {
        "regex": "^Load older messages, showing (\\d+) of (\\d+)$",
        "replacement": "加载更早消息，当前显示 $1 / $2 条"
      },
      {
        "regex": "^Turn (\\d+) of (\\d+)$",
        "replacement": "第 $1 / $2 轮"
      },
      {
        "regex": "^Plugins\\s+(\\d+)$",
        "replacement": "插件 $1"
      },
      {
        "regex": "^Skills & Rules\\s+(\\d+)$",
        "replacement": "技能与规则 $1"
      },
      {
        "regex": "^Custom Agents\\s+(\\d+)$",
        "replacement": "自定义智能体 $1"
      },
      {
        "regex": "^MCP Servers\\s+(\\d+)$",
        "replacement": "MCP 服务器 $1"
      },
      {
        "regex": "^Details for ([A-Z0-9][A-Za-z0-9 ._+-]{1,40})$",
        "replacement": "$1 详情"
      },
      {
        "regex": "^(.+?)\\s+Weekly Limit$",
        "replacement": "$1 每周配额上限"
      },
      {
        "regex": "^Toggle\\s+([a-zA-Z0-9._:/-]+)$",
        "replacement": "切换 $1"
      },
      {
        "regex": "^Google Account:\\s*(.+?),\\s*Google membership$",
        "replacement": "Google 账号：$1（Google 会员）"
      },
      {
        "regex": "^Google Account:\\s*(.+)$",
        "replacement": "Google 账号：$1"
      }
    ]
  };

  // 词典未命中时调用 Google 公开翻译接口自动补全并本地持久化缓存
  var AUTO_DICT_STORAGE_KEY = 'agy_remote_zh_auto_dict_v2';
  var AUTO_ENABLED_STORAGE_KEY = 'agy_remote_zh_auto_enabled';
  var MAX_AUTO_DICT_ENTRIES = 2000;
  var AUTO_BATCH_SIZE = 10;
  var AUTO_BATCH_MAX_CHARS = 1600;
  var AUTO_DEBOUNCE_MS = 260;
  var AUTO_PACE_MS = 250;
  var AUTO_BOOT_DELAY_MS = 2500;

  function normalizeAutoKey(raw) {
    if (!raw || typeof raw !== 'string') return '';
    return raw.replace(/\s+/g, ' ').trim();
  }

  function isAutoTranslatableText(raw) {
    var text = normalizeAutoKey(raw);
    if (!text || text.length < 2 || text.length > 800) return false;
    if (/[\u4e00-\u9fa5]/.test(text)) return false;
    if (!/[a-zA-Z]{2,}/.test(text)) return false;
    // 跳过 URL、路径、邮箱、UUID、哈希、版本号、时间戳
    if (/^(?:https?:\/\/|file:\/\/|mailto:|\/[\w.-]|~\/|[A-Za-z]:\\)/i.test(text)) return false;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return false;
    if (/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(text)) return false;
    if (/^[a-f0-9]{16,}$/i.test(text)) return false;
    if (/^v?\d+(?:\.\d+){1,3}(?:[-+][\w.-]+)?$/i.test(text)) return false;
    if (/^\d+(?:ms|s|m|h|d|w|mo|y)(?:\s+ago)?$/i.test(text)) return false;
    // 跳过快捷键与 CLI 参数
    if (/^(?:(?:Ctrl|Cmd|Command|Alt|Option|Shift|Meta|Enter|Esc|Escape|Tab|Space|Backspace|Delete|Up|Down|Left|Right)(?:\s*\+\s*[\w\[\]\\/;.,`\-=]+)*)$/i.test(text)) return false;
    if (/^--?[a-zA-Z0-9][\w-]*$/.test(text)) return false;
    // 跳过常见模型名与独立品牌名（避免 "Google Antigravity" 被直译为“谷歌反重力”）
    if (/^(?:Gemini|Claude|GPT|OpenAI|Anthropic|Llama|Qwen|DeepSeek|o[134])\b/i.test(text) && text.length < 48) return false;
    if (/^(?:Google\s+)?Antigravity(?:\s+(?:IDE|CLI|App|Remote(?:\s+Control)?))?$/i.test(text)) return false;
    // 跳过单个代码标识符、纯小写斜杠命令名、文件名、snake_case、camelCase、kebab-case
    if (text.indexOf(' ') === -1) {
      if (/^[a-z][a-z0-9_-]*$/.test(text)) return false;
      if (/[_\/\\:@#$%^&*=<>{}\[\]|~`]/.test(text)) return false;
      if (/^[a-z0-9-]+\.[a-z0-9]{1,8}$/i.test(text)) return false;
      if (/[a-z][A-Z]/.test(text)) return false;
      if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(text)) return false;
      if (text.length <= 2) return false;
    }
    return true;
  }

  function buildGoogleTranslateUrl(text, fromLang, toLang) {
    var sl = fromLang || 'en';
    var tl = toLang || 'zh-CN';
    return 'https://translate.googleapis.com/translate_a/single' +
      '?client=gtx' +
      '&sl=' + encodeURIComponent(sl) +
      '&tl=' + encodeURIComponent(tl) +
      '&dt=t&strip=1&nonced=1' +
      '&q=' + encodeURIComponent(text);
  }

  function parseGoogleTranslateResponse(data) {
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      throw new TypeError('Unexpected response format from Google Translate API');
    }
    var parts = [];
    for (var i = 0; i < data[0].length; i++) {
      var chunk = data[0][i];
      if (Array.isArray(chunk) && typeof chunk[0] === 'string' && chunk[0]) {
        parts.push(chunk[0]);
      }
    }
    return parts.join('');
  }

  function defaultGoogleRequest(url) {
    // 优先走 GM_xmlhttpRequest 绕过页面 CSP connect-src 限制
    if (typeof GM_xmlhttpRequest === 'function') {
      return new Promise(function (resolve, reject) {
        try {
          GM_xmlhttpRequest({
            method: 'GET',
            url: url,
            timeout: 10000,
            onload: function (resp) {
              if (resp.status >= 200 && resp.status < 300) {
                try {
                  resolve(JSON.parse(resp.responseText));
                } catch (e) {
                  reject(e);
                }
              } else {
                reject(new Error('HTTP ' + resp.status));
              }
            },
            onerror: function () { reject(new Error('Network error')); },
            ontimeout: function () { reject(new Error('Request timeout')); }
          });
        } catch (e) {
          reject(e);
        }
      });
    }
    if (typeof fetch === 'function') {
      return fetch(url, { method: 'GET' }).then(function (resp) {
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        return resp.json();
      });
    }
    return Promise.reject(new Error('No HTTP client available'));
  }

  function createAutoTranslator(options) {
    var opts = options || {};
    var exactDict = opts.exactDict || Object.create(null);
    var translationCache = opts.translationCache || null;
    var onTranslated = typeof opts.onTranslated === 'function' ? opts.onTranslated : null;
    var requestJson = typeof opts.requestJson === 'function' ? opts.requestJson : defaultGoogleRequest;
    var loadDict = typeof opts.loadDict === 'function' ? opts.loadDict : defaultLoadAutoDict;
    var saveDict = typeof opts.saveDict === 'function' ? opts.saveDict : defaultSaveAutoDict;
    var bootDelayMs = typeof opts.bootDelayMs === 'number' ? opts.bootDelayMs : AUTO_BOOT_DELAY_MS;
    var enabled = opts.enabled !== false;
    var bootReadyAt = bootDelayMs > 0 ? (Date.now() + bootDelayMs) : 0;

    var autoDict = Object.create(null);
    var pendingKeys = [];
    var pendingSet = new Set();
    var inFlightSet = new Set();
    var failedSet = new Set();
    var waiters = new Map(); // normalizedKey -> Array<{ node, attr }>
    var flushTimer = null;
    var persistTimer = null;
    var running = false;
    var consecutiveFailures = 0;
    var pausedUntil = 0;

    function defaultLoadAutoDict() {
      try {
        if (typeof GM_getValue === 'function') {
          var raw = GM_getValue(AUTO_DICT_STORAGE_KEY, null);
          if (raw && typeof raw.then === 'function') {
            return raw.then(parseStoredDict, function () { return {}; });
          }
          return Promise.resolve(parseStoredDict(raw));
        }
      } catch (_) {}
      try {
        if (typeof localStorage !== 'undefined') {
          return Promise.resolve(parseStoredDict(localStorage.getItem(AUTO_DICT_STORAGE_KEY)));
        }
      } catch (_) {}
      return Promise.resolve({});
    }

    function defaultSaveAutoDict(dictObj) {
      var payload = JSON.stringify(dictObj);
      try {
        if (typeof GM_setValue === 'function') {
          var res = GM_setValue(AUTO_DICT_STORAGE_KEY, payload);
          if (res && typeof res.then === 'function') res.catch(function () {});
          return;
        }
      } catch (_) {}
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(AUTO_DICT_STORAGE_KEY, payload);
        }
      } catch (_) {}
    }

    function parseStoredDict(raw) {
      if (!raw) return {};
      if (typeof raw === 'object') return raw;
      if (typeof raw === 'string') {
        try {
          var parsed = JSON.parse(raw);
          return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
        } catch (_) {}
      }
      return {};
    }

    function applyLoadedDict(loaded) {
      if (!loaded || typeof loaded !== 'object') return 0;
      var keys = Object.keys(loaded);
      var count = 0;
      var pruned = false;
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = loaded[k];
        if (!k || typeof v !== 'string' || !v || v === k) {
          pruned = true;
          continue;
        }
        if (!isAutoTranslatableText(k)) {
          pruned = true;
          continue;
        }
        autoDict[k] = v;
        if (!Object.prototype.hasOwnProperty.call(exactDict, k)) {
          exactDict[k] = v;
          if (translationCache) translationCache.set(k, v);
          count++;
        }
      }
      if (pruned) schedulePersist();
      return count;
    }

    function schedulePersist() {
      if (persistTimer) return;
      persistTimer = setTimeout(function () {
        persistTimer = null;
        var keys = Object.keys(autoDict);
        if (keys.length > MAX_AUTO_DICT_ENTRIES) {
          var dropCount = keys.length - MAX_AUTO_DICT_ENTRIES;
          for (var i = 0; i < dropCount; i++) {
            delete autoDict[keys[i]];
          }
        }
        try { saveDict(autoDict); } catch (_) {}
      }, 800);
    }

    function commitTranslation(source, translated) {
      var clean = normalizeAutoKey(translated);
      if (!clean || clean === source) {
        failedSet.add(source);
        waiters.delete(source);
        return;
      }
      autoDict[source] = clean;
      exactDict[source] = clean;
      if (translationCache) translationCache.set(source, clean);
      schedulePersist();

      var targets = waiters.get(source);
      waiters.delete(source);
      if (targets && targets.length && onTranslated) {
        onTranslated(source, clean, targets);
      }
    }

    function translateOne(text) {
      var url = buildGoogleTranslateUrl(text, 'en', 'zh-CN');
      return requestJson(url).then(function (data) {
        consecutiveFailures = 0;
        return parseGoogleTranslateResponse(data);
      }, function (err) {
        consecutiveFailures++;
        if (consecutiveFailures >= 3) {
          pausedUntil = Date.now() + 60000;
        }
        throw err;
      });
    }

    function translateBatch(batch) {
      if (batch.length === 1) {
        return translateOne(batch[0]).then(function (res) {
          commitTranslation(batch[0], res);
        }, function () {
          failedSet.add(batch[0]);
          waiters.delete(batch[0]);
        });
      }
      var joined = batch.join('\n');
      return translateOne(joined).then(function (res) {
        var lines = res.split(/\r?\n/);
        if (lines.length === batch.length) {
          for (var i = 0; i < batch.length; i++) {
            commitTranslation(batch[i], lines[i]);
          }
          return;
        }
        // 批量行数不匹配时退回逐条翻译，避免错位
        var chain = Promise.resolve();
        for (var j = 0; j < batch.length; j++) {
          (function (item) {
            chain = chain.then(function () {
              return translateOne(item).then(function (single) {
                commitTranslation(item, single);
              }, function () {
                failedSet.add(item);
                waiters.delete(item);
              });
            });
          })(batch[j]);
        }
        return chain;
      }, function () {
        for (var i = 0; i < batch.length; i++) {
          failedSet.add(batch[i]);
          waiters.delete(batch[i]);
        }
      });
    }

    function pumpQueue() {
      if (running || !enabled || pendingKeys.length === 0) return;
      if (pausedUntil && Date.now() < pausedUntil) return;
      running = true;

      var batch = [];
      var charCount = 0;
      while (pendingKeys.length > 0 && batch.length < AUTO_BATCH_SIZE) {
        var next = pendingKeys[0];
        if (batch.length > 0 && (charCount + next.length > AUTO_BATCH_MAX_CHARS || next.indexOf('\n') !== -1)) {
          break;
        }
        pendingKeys.shift();
        pendingSet.delete(next);
        inFlightSet.add(next);
        batch.push(next);
        charCount += next.length + 1;
        if (next.indexOf('\n') !== -1) break;
      }

      translateBatch(batch).then(function () {
        for (var i = 0; i < batch.length; i++) inFlightSet.delete(batch[i]);
        running = false;
        if (pendingKeys.length > 0) {
          setTimeout(pumpQueue, AUTO_PACE_MS);
        }
      });
    }

    function schedulePump() {
      if (flushTimer || running) return;
      var waitMs = AUTO_DEBOUNCE_MS;
      if (bootReadyAt) {
        var remain = bootReadyAt - Date.now();
        if (remain > waitMs) waitMs = remain;
      }
      flushTimer = setTimeout(function () {
        flushTimer = null;
        pumpQueue();
      }, waitMs);
    }

    function enqueue(rawText, node, attr) {
      if (!enabled) return false;
      var key = normalizeAutoKey(rawText);
      if (!key) return false;
      if (Object.prototype.hasOwnProperty.call(exactDict, key)) return false;
      if (failedSet.has(key)) return false;
      if (!isAutoTranslatableText(key)) return false;

      if (node) {
        var list = waiters.get(key);
        if (!list) {
          list = [];
          waiters.set(key, list);
        }
        if (list.length < 24) list.push({ node: node, attr: attr || null });
      }

      if (!pendingSet.has(key) && !inFlightSet.has(key)) {
        pendingSet.add(key);
        pendingKeys.push(key);
        schedulePump();
      }
      return true;
    }

    function clearCache() {
      var keys = Object.keys(autoDict);
      for (var i = 0; i < keys.length; i++) {
        delete autoDict[keys[i]];
      }
      failedSet.clear();
      try { saveDict({}); } catch (_) {}
    }

    function getCachedCount() {
      return Object.keys(autoDict).length;
    }

    var readyPromise = Promise.resolve(loadDict()).then(function (loaded) {
      var applied = applyLoadedDict(loaded);
      return applied;
    }, function () { return 0; });

    return {
      enqueue: enqueue,
      clearCache: clearCache,
      getCachedCount: getCachedCount,
      ready: readyPromise,
      setEnabled: function (val) { enabled = !!val; }
    };
  }

  function createI18nEngine(dictData) {
    var data = dictData || {};
    var exactDict = data.exact || {};
    var allPatterns = (data.patterns || []).concat(data.rules || []);
    var patterns = allPatterns.map(function (p) {
      return {
        regex: new RegExp(p.regex),
        replacement: p.replacement
      };
    });

    var translatedValues = {};
    for (var k in exactDict) {
      if (Object.prototype.hasOwnProperty.call(exactDict, k)) {
        translatedValues[exactDict[k]] = true;
      }
    }

    var translationCache = typeof Map !== 'undefined' ? new Map() : null;
    var MAX_CACHE_SIZE = 10000;

    function cacheAndReturn(key, value) {
      if (translationCache) {
        if (translationCache.size >= MAX_CACHE_SIZE) {
          var iter = translationCache.keys();
          for (var ci = 0; ci < 1000; ci++) {
            var oldK = iter.next().value;
            if (oldK !== undefined) {
              translationCache.delete(oldK);
            } else {
              break;
            }
          }
        }
        translationCache.set(key, value);
      }
      return value;
    }

    function normalizeWhitespace(str) {
      return str.replace(/\s+/g, ' ').trim();
    }

    var hasOwn = Object.prototype.hasOwnProperty;

    function translateSingleUnit(rawStr) {
      if (!rawStr || typeof rawStr !== 'string') return null;
      var normalized = normalizeWhitespace(rawStr);
      if (!normalized) return null;

      if (translationCache && translationCache.has(normalized)) {
        return translationCache.get(normalized);
      }

      if (hasOwn.call(exactDict, normalized)) {
        return cacheAndReturn(normalized, exactDict[normalized]);
      }

      if (!/[a-zA-Z]/.test(normalized)) {
        return cacheAndReturn(normalized, null);
      }

      if (hasOwn.call(translatedValues, normalized)) {
        return cacheAndReturn(normalized, null);
      }

      if (/[\u4e00-\u9fa5]/.test(normalized) && !/[a-zA-Z]{2,}/.test(normalized)) {
        return cacheAndReturn(normalized, null);
      }

      // 长文本、URL、路径、UUID 直接跳过全量正则扫描
      if (normalized.length > 280 ||
          /^(?:https?:\/\/|file:\/\/|\/[\w.-]+\/|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|[a-f0-9]{24,})$/i.test(normalized)) {
        return cacheAndReturn(normalized, null);
      }

      var shortcutLabel = normalized.match(/^(?:(Shortcut|Remove shortcut) (.+?) for|Add shortcut for) (.+)$/);
      if (shortcutLabel && hasOwn.call(exactDict, shortcutLabel[3])) {
        var shortcutTemplateKey = shortcutLabel[1]
          ? shortcutLabel[1] + ' {shortcut} for {action}'
          : 'Add shortcut for {action}';
        if (hasOwn.call(exactDict, shortcutTemplateKey)) {
          var shortcutText = exactDict[shortcutTemplateKey].replace(/\{(action|shortcut)\}/g, function (_, field) {
            return field === 'action' ? exactDict[shortcutLabel[3]] : shortcutLabel[2];
          });
          return cacheAndReturn(normalized, shortcutText);
        }
      }

      for (var i = 0; i < patterns.length; i++) {
        var p = patterns[i];
        if (p.regex.test(normalized)) {
          var result = normalized.replace(p.regex, p.replacement);
          // 替换后仍含英文词才做二次正则补全
          if (/[a-zA-Z]{2,}/.test(result)) {
            for (var pi = 0; pi < patterns.length; pi++) {
              if (patterns[pi].regex.test(result)) {
                result = result.replace(patterns[pi].regex, patterns[pi].replacement);
              }
            }
          }
          p.regex.lastIndex = 0;
          return cacheAndReturn(normalized, result);
        }
      }

      var punctuationMatch = normalized.match(/^([\w\s\-\/]+)([:：…\.？\?!！]+)$/);
      if (punctuationMatch) {
        var base = punctuationMatch[1].trim();
        var punc = punctuationMatch[2];
        if (hasOwn.call(exactDict, base)) {
          return cacheAndReturn(normalized, exactDict[base] + (punc === ':' ? '：' : punc));
        }
      }

      var hotkeyMatch = normalized.match(/^([\w\s\-\/]+?)\s*(\((?:Ctrl|Cmd|Alt|Shift)\+[^\s\)]+\)|\b(?:Ctrl|Cmd|Alt|Shift)\+[\w;:,\\/+\-]+)$/i);
      if (hotkeyMatch) {
        var cmdBase = hotkeyMatch[1].trim();
        var hotkey = hotkeyMatch[2].trim();
        if (hasOwn.call(exactDict, cmdBase)) {
          return cacheAndReturn(normalized, exactDict[cmdBase] + (hotkey.charAt(0) === '(' ? ' ' + hotkey : ' ' + hotkey));
        }
      }

      if (normalized.indexOf('. ') !== -1 || normalized.indexOf('! ') !== -1 || normalized.indexOf('? ') !== -1 || normalized.indexOf('。') !== -1) {
        var sentences = normalized.split(/([.!?]\s+|[。！？]\s*)/);
        var anyTranslated = false;
        var allTranslated = true;
        var translatedParts = [];
        for (var sIdx = 0; sIdx < sentences.length; sIdx++) {
          var part = sentences[sIdx];
          var trimmedPart = part.trim();
          if (!trimmedPart || /^[.!?。！？\s]+$/.test(part)) {
            translatedParts.push(part.replace(/\.\s*/g, '。 '));
            continue;
          }
          var transPart = (hasOwn.call(exactDict, trimmedPart) ? exactDict[trimmedPart] : null) ||
                          (hasOwn.call(exactDict, trimmedPart + '.') ? exactDict[trimmedPart + '.'] : null);
          if (!transPart) {
            for (var pIdx = 0; pIdx < patterns.length; pIdx++) {
              if (patterns[pIdx].regex.test(trimmedPart)) {
                transPart = trimmedPart.replace(patterns[pIdx].regex, patterns[pIdx].replacement);
                for (var pi2 = 0; pi2 < patterns.length; pi2++) {
                  if (patterns[pi2].regex.test(transPart)) {
                    transPart = transPart.replace(patterns[pi2].regex, patterns[pi2].replacement);
                  }
                }
                break;
              }
            }
          }
          if (!transPart) {
            var pMatch = trimmedPart.match(/^([\w\s\-\/]+)([:：…\.？\?!！]+)$/);
            if (pMatch && hasOwn.call(exactDict, pMatch[1].trim())) {
              transPart = exactDict[pMatch[1].trim()] + (pMatch[2] === ':' ? '：' : pMatch[2]);
            }
          }
          if (transPart) {
            anyTranslated = true;
            translatedParts.push(transPart);
          } else {
            allTranslated = false;
            translatedParts.push(part);
          }
        }
        if (anyTranslated && allTranslated) {
          return cacheAndReturn(normalized, translatedParts.join('').replace(/([。！？])[。！？.]*\s*/g, '$1 ').trim());
        }
      }

      return cacheAndReturn(normalized, null);
    }

    return {
      translate: translateSingleUnit,
      exactDict: exactDict,
      patterns: patterns,
      cache: translationCache,
      normalizeWhitespace: normalizeWhitespace
    };
  }

  function startI18nRuntime(root) {
    if (!root) {
      root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
    }
    if (!root) return;

    if (root && root.__AGY_I18N_INITIALIZED__) return;
    if (root) root.__AGY_I18N_INITIALIZED__ = true;

    var doc = root ? (root.document || (typeof document !== 'undefined' ? document : null)) : null;

    var I18N_DATA = (root && root.__AGY_I18N_DATA__) || { exact: {}, patterns: [] };
    var defaultEngine = createI18nEngine(I18N_DATA);
    var exactDict = defaultEngine.exactDict;
    var translationCache = defaultEngine.cache;
    var translateSingleUnit = defaultEngine.translate;
    var autoTranslator = (typeof createAutoTranslator === 'function')
      ? createAutoTranslator({
        exactDict: exactDict,
        translationCache: translationCache,
        enabled: !(root && root.__AGY_AUTO_TRANSLATE_ENABLED__ === false),
        onTranslated: function (_source, _translated, targets) {
          for (var t = 0; t < targets.length; t++) {
            var item = targets[t];
            if (!item || !item.node) continue;
            if (item.node.nodeType === 3) {
              item.node._agyOriginal = undefined;
              enqueueNode(item.node);
            } else if (item.node.nodeType === 1 && item.attr) {
              item.node[MARK_ATTR + '_' + item.attr] = undefined;
              enqueueNode(item.node);
            }
          }
          scheduleFlush();
        }
      })
      : null;
    if (autoTranslator && autoTranslator.ready) {
      autoTranslator.ready.then(function (loadedCount) {
        if (loadedCount > 0 && doc && doc.documentElement) {
          enqueueNode(doc.documentElement);
          scheduleFlush();
        }
      });
    }

    var IGNORED_TAGS = {
      'HEAD': 1, 'TITLE': 1, 'META': 1, 'LINK': 1, 'BASE': 1,
      'SCRIPT': 1, 'STYLE': 1, 'CODE': 1, 'PRE': 1, 'NOSCRIPT': 1,
      'SVG': 1, 'PATH': 1, 'CANVAS': 1, 'MAT-ICON': 1,
      'IFRAME': 1, 'VIDEO': 1, 'AUDIO': 1
    };

    var IGNORED_CLASS_MAP = {
      'monaco-editor': 1,
      'view-lines': 1,
      'view-line': 1,
      'monaco-mouse-cursor-text': 1,
      'xterm': 1,
      'terminal': 1,
      'token': 1,
      'hljs': 1,
      'code-block': 1,
      'editor-instance': 1,
      'material-icons': 1,
      'google-material-icons': 1,
      'google-symbols': 1,
      'codicon': 1,
      'notranslate': 1
    };
    var IGNORED_CLASS_PREFIXES = [
      'material-icons-',
      'material-symbols-',
      'google-material-icons-',
      'codicon-',
      'xterm-',
      'hljs-'
    ];
    var protectedByClassSet = typeof WeakSet !== 'undefined' ? new WeakSet() : null;

    var TRANSLATABLE_ATTRS = ['title', 'placeholder', 'aria-label', 'data-tooltip', 'alt', 'aria-description'];
    var BOUNDARY_ATTRS_MAP = {
      'class': 1,
      'translate': 1,
      'contenteditable': 1,
      'data-testid': 1,
      'data-markdown-root': 1,
      'data-ag-localization-skip': 1
    };
    var OBSERVER_ATTRIBUTE_FILTER = TRANSLATABLE_ATTRS.concat([
      'translate',
      'contenteditable',
      'data-testid',
      'data-markdown-root',
      'data-ag-localization-skip'
    ]);

    // 包含用户输入或自定义组件内容的节点，禁止翻译
    var CONTENT_TEST_IDS = {
      'user-input-step': 1,
      'user-message-content': 1,
      'planner-response-text': 1,
      'breadcrumb-segment': 1,
      'live-user-turn': 1,
      'live-agent-turn': 1,
      'transcript-line-text': 1,
      'voice-transcript-summary-lead': 1,
      'voice-transcript-summary-point': 1,
      'webview-device-chooser-option': 1,
      'plugin-detail-footer-author': 1,
      'plugin-detail-footer-version': 1,
      'plugin-hook-list': 1,
      'plugin-suggested-prompt-row': 1,
      'menu-option-label': 1,
      'csv-file-viewer': 1,
      'notebook-viewer': 1,
      'pdf-text-layer': 1,
      'memory-file-content': 1,
      'markdown-frontmatter': 1,
      'agent-topic-artifact-viewer-content': 1,
      'agent-topic-artifact-code': 1,
      'agent-topic-artifact-markdown': 1,
      'doc-row-title': 1,
      'file-title-name': 1,
      'conversation-title': 1,
      'conversation-header-title': 1,
      'agy-branch-badge': 1,
      'agy-branch-popover': 1,
      'agy-quota-badge': 1,
      'agy-quota-popover': 1
    };
    var CONTENT_CLASSES = {
      'prose': 1,
      'markdown': 1,
      'markdown-body': 1,
      'markdown-content': 1
    };

    function isModelSelectorBoundary(elem) {
      if (!elem || elem.nodeType !== 1) return false;
      var testId = elem.getAttribute ? elem.getAttribute('data-testid') : null;
      if (testId) {
        if (testId === 'model-selector-trigger' ||
            testId === 'model-selector-item' ||
            testId === 'model-selector-effort-option' ||
            testId === 'model-selector-effort-group' ||
            testId === 'model-selector-list') {
          return true;
        }
      }
      if (elem.hasAttribute && elem.hasAttribute('data-effort')) {
        return true;
      }
      return false;
    }

    function isCustomizationContent(el) {
      if (el.matches('span.font-medium.truncate[data-tooltip-id], div.text-sm.text-muted-foreground.line-clamp-2.mt-1, span.text-purple-400, span.text-green-400') &&
          el.closest('[data-testid="workspace-customizations-view"]')) return true;
      if (el.matches('div.font-medium.text-foreground.truncate, div.text-sm.text-muted-foreground.truncate, img') &&
          el.closest('[data-testid="customization-card"][data-card-name]')) return true;
      if (el.matches('h1.text-xl.font-medium.truncate, p.text-muted-foreground.leading-relaxed, span.font-medium.flex-shrink-0, span.text-muted-foreground.truncate[title]')) {
        var detail = el.closest('[data-testid="plugin-detail"], [role="dialog"]');
        if (detail && (detail.getAttribute('data-testid') === 'plugin-detail' ||
            detail.querySelector('h1.text-xl.font-medium.truncate, [data-testid="doc-row-modal"]'))) return true;
      }
      if (el.matches('h1, h2, p.text-muted-foreground.leading-relaxed, div.font-mono.break-all > span')) {
        var dialog = el.closest('[role="dialog"]');
        if (dialog && dialog.querySelector('[data-testid="doc-row-modal"]')) return true;
      }
      return false;
    }

    function isMcpServerContent(el) {
      var content = el.matches('span.font-medium.shrink-0[title], div.text-sm.text-red-500.break-words, button[aria-pressed]') ||
        (el.tagName === 'SPAN' && el.classList.contains('rounded-full') &&
          el.classList.contains('shrink-0') && el.classList.contains('text-[11px]'));
      return content && !!el.closest('[data-testid="mcp-server-row"]');
    }

    function hasProtectedClass(className) {
      if (!className || typeof className !== 'string') return false;
      var classes = className.split(/\s+/);
      for (var i = 0; i < classes.length; i++) {
        var cls = classes[i];
        if (!cls) continue;
        if (IGNORED_CLASS_MAP[cls] === 1 || CONTENT_CLASSES[cls] === 1) return true;
        for (var p = 0; p < IGNORED_CLASS_PREFIXES.length; p++) {
          if (cls.indexOf(IGNORED_CLASS_PREFIXES[p]) === 0) return true;
        }
      }
      return false;
    }

    function isProtectedBoundary(el, ignoreUserStep) {
      if (IGNORED_TAGS[el.tagName]) return true;
      if (el.getAttribute && el.getAttribute('translate') === 'no') return true;
      if (el.isContentEditable || el.getAttribute('contenteditable') === '' ||
          el.getAttribute('contenteditable') === 'true' || el.getAttribute('contenteditable') === 'plaintext-only') return true;
      if (isModelSelectorBoundary(el)) return true;

      var testId = el.getAttribute('data-testid');
      if (((CONTENT_TEST_IDS[testId] === 1 && !(ignoreUserStep && testId === 'user-input-step')) && !isCustomizationBreadcrumb(el)) || el.hasAttribute('data-ag-localization-skip') ||
          el.hasAttribute('data-markdown-root')) return true;
      if (el.hasAttribute('data-uri') && el.hasAttribute('data-quotable-inline')) return true;
      if (testId === 'project-header' && el.hasAttribute('data-project-label')) return true;
      if (el.tagName === 'DD' && el.parentElement &&
          el.parentElement.getAttribute('data-testid') === 'permission-download-details') return true;
      if (testId && testId.indexOf('gcp-project-combobox-option-') === 0 &&
          el.hasAttribute('data-project-id')) return true;
      if (el.tagName === 'NAV' && el.getAttribute('aria-label') === 'File path breadcrumbs') return true;

      var className = typeof el.className === 'string' ? el.className : '';
      if (hasProtectedClass(className) || isCustomizationContent(el) || isMcpServerContent(el)) {
        if (protectedByClassSet) protectedByClassSet.add(el);
        return true;
      }
      return false;
    }

    function isCustomizationBreadcrumb(el) {
      var pathname = doc && doc.location ? doc.location.pathname : '';
      if (el.getAttribute('data-testid') !== 'breadcrumb-segment' ||
          !/^\/customizations(?:\/|$)/.test(pathname) ||
          !/^(Customizations|自定义扩展)$/.test(el.textContent.trim())) return false;
      var group = el.parentElement && el.parentElement.parentElement;
      return !!group && group.querySelector('[data-testid="breadcrumb-segment"]') === el;
    }

    function getMixedContentKind(el) {
      var testId = el.getAttribute('data-testid');
      if (testId === 'agent-message' || testId === 'agent-response') return 'message';
      if (testId === 'conversation-row-sidebar') return 'conversation';
      if (testId === 'side-question-question' || testId === 'side-question-answer') return 'side-question';
      var role = el.getAttribute('role');
      if (role === 'tree' || role === 'treeitem') return 'tree';
      return null;
    }

    function isAllowedAgentResponseUi(el) {
      if (!el || el.nodeType !== 1 || !el.getAttribute) return false;
      var testId = el.getAttribute('data-testid');
      if (testId === 'plan-command-fyi-alert' || testId === 'worked-for-collapsible') return true;
      if (isTimestampUi(el)) return true;
      if (el.classList && el.classList.contains('sr-only') && (el.tagName === 'H5' || el.tagName === 'H6')) {
        var srText = el.textContent ? el.textContent.trim() : '';
        return srText === 'Agent said' || srText === 'You said' || srText === '智能体回复' || srText === '您的消息';
      }
      if (el.tagName === 'DIV' && el.classList && el.classList.contains('text-secondary-foreground') &&
          el.childElementCount === 0) {
        var noticeText = el.textContent ? el.textContent.trim() : '';
        return noticeText === 'User cancelled agent execution.' || noticeText === '用户已取消智能体执行。';
      }
      return false;
    }

    function isMessageUiControl(el) {
      var role = el.getAttribute('role');
      return el.tagName === 'BUTTON' || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' ||
        role === 'button' || role === 'status' ||
        isSideQuestionUi(el) || isAllowedAgentResponseUi(el);
    }

    function isSideQuestionUi(el) {
      return el.matches('[data-testid="side-question-question"] > span.shrink-0, [data-testid="side-question-answer"] > span.opacity-70.animate-pulse');
    }

    function isTimestampUi(el) {
      if (!el || el.nodeType !== 1 || el.tagName !== 'SPAN' || !el.hasAttribute('data-screenshot-volatile')) return false;
      return (el.hasAttribute('data-tooltip-id') && el.classList.contains('whitespace-nowrap')) ||
        (el.classList.contains('tabular-nums') && !!el.closest('[data-testid="conversation-row-sidebar"]'));
    }

    function translateUiText(text, el) {
      if (isTimestampUi(el)) {
        var clock = text.match(/^(?:(about|over|almost|less than) )?(\d+)(mo|m|h|d|w|y)( ago)?$/);
        if (clock) return ({about: '约 ', over: '超过 ', almost: '将近 ', 'less than': '不到 '}[clock[1]] || '') +
          clock[2] + ({mo: '个月', m: '分钟', h: '小时', d: '天', w: '周', y: '年'}[clock[3]]) + (clock[4] ? '前' : '');
        if (text === 'now' || text === 'just now') return '刚刚';
      }
      return translateSingleUnit(text);
    }

    // 仅在单次同步扫描内缓存 DOM 判定结果，避免跨帧脏数据
    var scanContext = null;
    function withScanContext(callback) {
      var previous = scanContext;
      scanContext = { facts: new WeakMap(), modes: new WeakMap() };
      try { return callback(); }
      finally { scanContext = previous; }
    }

    function getElementFacts(el) {
      var facts = scanContext && scanContext.facts.get(el);
      if (!facts) {
        var tid = el.getAttribute ? el.getAttribute('data-testid') : null;
        facts = {
          protected: isProtectedBoundary(el),
          userStep: tid === 'user-input-step',
          userActions: tid === 'user-message-actions',
          kind: getMixedContentKind(el)
        };
        if (scanContext) scanContext.facts.set(el, facts);
      }
      return facts;
    }

    // 0=整棵子树跳过，1=混合内容仅遍历子控件，2=正常翻译
    function getElementTranslationMode(el) {
      if (el && el.nodeType === 11) el = el.host;
      if (!el || el.nodeType !== 1) return 2;
      if (scanContext && scanContext.modes.has(el)) return scanContext.modes.get(el);
      var current = el;
      var control = null;
      var inToolbar = false;
      var inLink = false;
      var inUserActions = false;
      var preserveContent = false;
      while (current) {
        var facts = getElementFacts(current);
        if (facts.userActions) inUserActions = true;
        var bypassUserStep = inUserActions && facts.userStep && !isProtectedBoundary(current, true);
        if (!bypassUserStep && (facts.protected || (scanContext && scanContext.modes.get(current) === 0))) {
          if (scanContext) scanContext.modes.set(el, 0);
          return 0;
        }
        var kind = facts.kind;
        if (kind) {
          if (kind === 'conversation' && inLink) return 0;
          if (!control) {
            preserveContent = true;
          } else if (kind === 'side-question' && !isSideQuestionUi(control)) {
            preserveContent = true;
          } else if (kind === 'message' && !inToolbar && control.parentElement !== current &&
              !isAllowedAgentResponseUi(control)) {
            preserveContent = true;
          } else if (kind === 'tree' && (control.hasAttribute('data-uri') ||
              (control.tagName !== 'BUTTON' && !inToolbar))) {
            preserveContent = true;
          }
        } else if (!preserveContent) {
          if (!control) {
            if (facts.control === undefined) facts.control = isMessageUiControl(current);
            if (facts.control) control = current;
          }
          if (control && current.getAttribute('role') === 'toolbar') inToolbar = true;
          if (current.tagName === 'A') inLink = true;
        }
        current = current.parentElement || (current.parentNode && current.parentNode.nodeType === 11 ? current.parentNode.host : null);
      }
      var mode = preserveContent ? 1 : 2;
      if (scanContext) scanContext.modes.set(el, mode);
      return mode;
    }

    var MARK_ATTR = '_agyDone';
    var textEdits = new WeakMap();
    var attributeEdits = new WeakMap();

    function writeLocalizedText(node, value) {
      if (node.nodeValue !== value) {
        var previous = textEdits.get(node);
        var source = previous && previous.localized === node.nodeValue ? previous.source : node.nodeValue;
        textEdits.set(node, { source: source, localized: value });
        node.nodeValue = value;
      }
      node._agyOriginal = value;
    }

    function restoreLocalizedText(node) {
      var edit = textEdits.get(node);
      if (!edit) return;
      textEdits.delete(node);
      if (node.nodeValue === edit.localized) node.nodeValue = edit.source;
      node._agyOriginal = undefined;
    }

    function restoreLocalizedAttributes(el) {
      var edits = attributeEdits.get(el);
      if (!edits) return;
      attributeEdits.delete(el);
      Object.keys(edits).forEach(function (attr) {
        var edit = edits[attr];
        if (el.getAttribute(attr) === edit.localized) el.setAttribute(attr, edit.source);
        el[MARK_ATTR + '_' + attr] = undefined;
      });
    }

    function restoreProtectedSubtree(rootNode, skipUserActions) {
      if (!rootNode) return;
      var stack = [rootNode];
      while (stack.length) {
        var cur = stack.pop();
        if (!cur) continue;
        if (cur.nodeType === 3) {
          restoreLocalizedText(cur);
        } else if (cur.nodeType === 1 || cur.nodeType === 11) {
          if (cur.nodeType === 1) {
            if (skipUserActions && cur !== rootNode && cur.getAttribute &&
                cur.getAttribute('data-testid') === 'user-message-actions') {
              continue;
            }
            restoreLocalizedAttributes(cur);
            if (cur.shadowRoot) stack.push(cur.shadowRoot);
          }
          var child = cur.lastChild;
          while (child) {
            stack.push(child);
            child = child.previousSibling;
          }
        }
      }
    }

    var currentScanId = 0;

    function translateTextNode(node, parentMode) {
      if (!node || node.nodeType !== 3) return;
      var parent = node.parentElement || node.parentNode;
      if (parent && parent.nodeType === 11) parent = parent.host;
      if (parent && ((parentMode === undefined ? getElementTranslationMode(parent) : parentMode) !== 2 || parent.tagName === 'INPUT' || parent.tagName === 'TEXTAREA')) {
        restoreLocalizedText(node);
        return;
      }

      var original = node.nodeValue;
      if (!original) return;

      if (node._agyOriginal === original) return;

      var trimmed = original.trim();
      if (!trimmed) {
        node._agyOriginal = original;
        return;
      }

      if (trimmed === '.' && node.previousSibling && /[\u4e00-\u9fa5]/.test(node.previousSibling.textContent || '')) {
        writeLocalizedText(node, original.replace('.', '。'));
        return;
      }

      var translated = translateUiText(trimmed, parent);
      if (translated !== null && translated !== trimmed) {
        var leadingSpace = original.match(/^\s*/)[0];
        var trailingSpace = original.match(/\s*$/)[0];
        if (!leadingSpace && node.previousSibling) {
          var prevText = (node.previousSibling.textContent || '').trim();
          if (/[a-zA-Z0-9]$/.test(prevText) && /^[\u4e00-\u9fa5]/.test(translated)) {
            leadingSpace = ' ';
          }
        }
        writeLocalizedText(node, leadingSpace + translated + trailingSpace);
      } else {
        node._agyOriginal = original;
        if (autoTranslator) autoTranslator.enqueue(trimmed, node);
      }
    }

    function translateElement(el, scanId, work) {
      if (!el || el.nodeType !== 1) return;
      if (scanId && el._agyScanId === scanId) return;
      var translationMode = getElementTranslationMode(el);
      if (translationMode === 0) {
        var isUserStep = el.getAttribute && el.getAttribute('data-testid') === 'user-input-step';
        if (work) {
          restoreLocalizedAttributes(el);
          if (el.shadowRoot) work.push(el.shadowRoot);
          appendChildren(el, work);
        } else {
          restoreProtectedSubtree(el, isUserStep);
          if (isUserStep && el.querySelectorAll) {
            var actionBars = el.querySelectorAll('[data-testid="user-message-actions"]');
            for (var ai = 0; ai < actionBars.length; ai++) {
              translateElement(actionBars[ai], scanId);
            }
          }
        }
        return;
      }
      var translateOwnContent = translationMode === 2;
      if (!translateOwnContent) restoreLocalizedAttributes(el);

      if (scanId) el._agyScanId = scanId;

      if (translateOwnContent && el.getAttribute && el.getAttribute('data-testid') === 'plan-command-fyi-alert') {
        var alertSpan = el.querySelector ? el.querySelector('span') : null;
        if (alertSpan && getElementTranslationMode(alertSpan) === 2) {
          var alertChild = alertSpan.firstChild;
          while (alertChild) {
            if (alertChild.nodeType === 3 && alertChild.nodeValue && alertChild.nodeValue.trim() === 'Type') {
              writeLocalizedText(alertChild, alertChild.nodeValue.replace('Type', '输入'));
            }
            alertChild = alertChild.nextSibling;
          }
        }
      }

      for (var i = 0; translateOwnContent && i < TRANSLATABLE_ATTRS.length; i++) {
        var attr = TRANSLATABLE_ATTRS[i];
        if (el.hasAttribute && el.hasAttribute(attr)) {
          var val = el.getAttribute(attr);
          if (val) {
            var markKey = MARK_ATTR + '_' + attr;
            if (el[markKey] === val) continue;

            var trans = translateSingleUnit(val);
            if (trans !== null && trans !== val) {
              var edits = attributeEdits.get(el);
              if (!edits) {
                edits = Object.create(null);
                attributeEdits.set(el, edits);
              }
              edits[attr] = { source: val, localized: trans };
              el.setAttribute(attr, trans);
              el[markKey] = trans;
            } else {
              el[markKey] = val;
              if (autoTranslator) autoTranslator.enqueue(val, el, attr);
            }
          }
        }
      }

      // 合并被 React 拆成多个相邻纯文本节点的整句模板
      var first = el.firstChild;
      if (translateOwnContent && first && first.nextSibling) {
        var allText = true;
        var cur = first;
        while (cur) {
          if (cur.nodeType !== 3) {
            allText = false;
            break;
          }
          cur = cur.nextSibling;
        }
        if (allText) {
          var combinedText = el.textContent;
          if (combinedText) {
            var combinedTrans = translateUiText(combinedText, el);
            if (combinedTrans !== null && combinedTrans !== combinedText) {
              el._agyCombined = true;
              writeLocalizedText(first, combinedTrans);
              var other = first.nextSibling;
              while (other) {
                writeLocalizedText(other, '');
                other = other.nextSibling;
              }
              if (el.shadowRoot) {
                if (work) {
                  observeShadowRoot(el.shadowRoot);
                  work.push(el.shadowRoot);
                } else {
                  translateShadowRoot(el.shadowRoot, scanId);
                }
              }
              return;
            }
          }
        }
      }

      if (work) {
        if (el.shadowRoot) {
          observeShadowRoot(el.shadowRoot);
          work.push(el.shadowRoot);
        }
        appendChildren(el, work);
        return;
      }
      var child = el.firstChild;
      while (child) {
        if (child.nodeType === 3) {
          translateTextNode(child, translationMode);
        } else if (child.nodeType === 1) {
          translateElement(child, scanId);
        }
        child = child.nextSibling;
      }
      if (el.shadowRoot) {
        translateShadowRoot(el.shadowRoot, scanId);
      }
    }

    function translateShadowRoot(sr, scanId, work) {
      if (!sr || sr.nodeType !== 11) return;
      observeShadowRoot(sr);
      if (sr.host && getElementTranslationMode(sr.host) === 0) {
        if (work) appendChildren(sr, work);
        else restoreProtectedSubtree(sr);
        return;
      }
      if (work) {
        appendChildren(sr, work);
        return;
      }
      var child = sr.firstChild;
      while (child) {
        if (child.nodeType === 3) {
          translateTextNode(child);
        } else if (child.nodeType === 1) {
          translateElement(child, scanId);
        }
        child = child.nextSibling;
      }
    }

    function appendChildren(el, work) {
      for (var child = el.lastChild; child; child = child.previousSibling) work.push(child);
    }

    var OBSERVER_OPTIONS = {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: OBSERVER_ATTRIBUTE_FILTER
    };
    var observer = null;
    var observing = false;
    var observedShadowRoots = [];
    var observedShadowRootSet = typeof WeakSet !== 'undefined' ? new WeakSet() : null;

    function observeShadowRoot(sr) {
      if (!sr || sr.nodeType !== 11) return;
      if (observedShadowRootSet) {
        if (observedShadowRootSet.has(sr)) return;
        observedShadowRootSet.add(sr);
      } else if (observedShadowRoots.indexOf(sr) !== -1) {
        return;
      }
      observedShadowRoots.push(sr);
      if (observer && observing) {
        try {
          observer.observe(sr, OBSERVER_OPTIONS);
        } catch (e) {}
      }
    }

    function disconnectObserver() {
      if (observer && observing) {
        // 断开前先取出已入队的变更，避免丢失渲染器写入
        recordMutations(observer.takeRecords());
        observer.disconnect();
        observing = false;
      }
    }

    function reconnectObserver() {
      if (observer && !observing && doc && doc.documentElement) {
        try {
          observer.observe(doc.documentElement, OBSERVER_OPTIONS);
        } catch (e) {}
        var aliveRoots = [];
        for (var i = 0; i < observedShadowRoots.length; i++) {
          var sr = observedShadowRoots[i];
          if (sr && sr.host && sr.host.isConnected) {
            aliveRoots.push(sr);
            try {
              observer.observe(sr, OBSERVER_OPTIONS);
            } catch (e) {}
          } else if (sr && observedShadowRootSet) {
            observedShadowRootSet.delete(sr);
          }
        }
        observedShadowRoots = aliveRoots;
        observing = true;
      }
    }

    function safeTranslateNodes(nodes) {
      disconnectObserver();
      try {
        withScanContext(function () {
          for (var i = 0; i < nodes.length; i++) {
            var node = nodes[i];
            if (!node) continue;
            if (node.nodeType === 1) {
              translateElement(node);
            } else if (node.nodeType === 3) {
              translateTextNode(node);
            } else if (node.nodeType === 11) {
              translateShadowRoot(node);
            }
          }
        });
      } catch (e) {}
      reconnectObserver();
    }

    function safeFullScan() {
      if (!doc || !doc.documentElement) return;
      currentScanId++;
      disconnectObserver();
      try {
        withScanContext(function () { translateElement(doc.documentElement, currentScanId); });
      } catch (e) {}
      reconnectObserver();
    }

    var pendingNodes = [];
    var observedDocumentPath = doc && doc.location ? doc.location.pathname : '';
    var pendingNodeSet = typeof Set !== 'undefined' ? new Set() : null;
    var scanJobs = [];
    var rafScheduled = false;

    function isNodeConnected(node) {
      if (!node) return false;
      if (node.nodeType === 11) return !!(node.host && node.host.isConnected);
      return !!node.isConnected;
    }

    function enqueueNode(node) {
      if (!node || (node.nodeType !== 1 && node.nodeType !== 3 && node.nodeType !== 11)) return;
      if (pendingNodeSet) {
        if (pendingNodeSet.has(node) || pendingNodeSet.has(doc.documentElement)) return;
      }
      if (pendingNodes.length >= 500) {
        pendingNodes = [doc.documentElement];
        if (pendingNodeSet) { pendingNodeSet.clear(); pendingNodeSet.add(doc.documentElement); }
      } else {
        pendingNodes.push(node);
        if (pendingNodeSet) pendingNodeSet.add(node);
      }
    }

    function flushPendingNodes() {
      rafScheduled = false;
      if (!pendingNodes.length && !scanJobs.length) return;
      // 用 takeRecords() 清除自身写入产生的变更，避免频繁 disconnect/reconnect
      try {
        // 每次都把新到达的 pendingNodes 压入栈顶（LIFO），避免弹窗/菜单被积压的旧扫描饿死
        if (pendingNodes.length) {
          for (var i = pendingNodes.length - 1; i >= 0; i--) {
            var node = pendingNodes[i];
            if (!isNodeConnected(node)) continue;
            var ancestor = node.nodeType === 11
              ? node.host
              : (node.parentElement || (node.parentNode && node.parentNode.nodeType === 11 ? node.parentNode : null));
            while (ancestor && !(pendingNodeSet && pendingNodeSet.has(ancestor))) {
              ancestor = ancestor.nodeType === 11
                ? ancestor.host
                : (ancestor.parentElement || (ancestor.parentNode && ancestor.parentNode.nodeType === 11 ? ancestor.parentNode : null));
            }
            if (!ancestor) scanJobs.push(node);
          }
          pendingNodes = [];
          if (pendingNodeSet) pendingNodeSet.clear();
        }
        withScanContext(function () {
          var clock = root.performance && root.performance.now ? function () { return root.performance.now(); } : Date.now;
          var deadline = clock() + 5;
          var processed = 0;
          while (scanJobs.length && processed < 600 && (!processed || clock() < deadline)) {
            var next = scanJobs.pop();
            if (!isNodeConnected(next)) continue;
            try {
              if (next.nodeType === 1) translateElement(next, undefined, scanJobs);
              else if (next.nodeType === 3) translateTextNode(next);
              else if (next.nodeType === 11) translateShadowRoot(next, undefined, scanJobs);
            } catch (e) {}
            processed++;
          }
        });
      } finally {
        if (observer && observing) {
          try { observer.takeRecords(); } catch (e) {}
        }
      }
      if (pendingNodes.length || scanJobs.length) scheduleFlush();
    }

    function scheduleFlush() {
      if (!rafScheduled) {
        rafScheduled = true;
        if (root.requestAnimationFrame) {
          try {
            root.requestAnimationFrame(flushPendingNodes);
            return;
          } catch (e) {}
        }
        setTimeout(flushPendingNodes, 16);
      }
    }

    function recordMutations(mutations) {
      var currentPath = doc && doc.location ? doc.location.pathname : '';
      if (currentPath !== observedDocumentPath) {
        observedDocumentPath = currentPath;
        var breadcrumbs = doc.querySelectorAll('[data-testid="breadcrumb-segment"]');
        for (var bi = 0; bi < breadcrumbs.length; bi++) enqueueNode(breadcrumbs[bi]);
      }

      var batchWrittenTextSet = typeof Set !== 'undefined' ? new Set() : null;
      var batchWrittenTextList = batchWrittenTextSet ? null : [];
      var combinedParents = [];

      for (var p = 0; p < mutations.length; p++) {
        var pm = mutations[p];
        if (pm.type === 'characterData') {
          var textTarget = pm.target;
          if (batchWrittenTextSet) batchWrittenTextSet.add(textTarget);
          else if (batchWrittenTextList.indexOf(textTarget) === -1) batchWrittenTextList.push(textTarget);
          textEdits.delete(textTarget);
          textTarget._agyOriginal = undefined;
          var textParent = textTarget && textTarget.parentNode;
          if (textParent && textParent._agyCombined && combinedParents.indexOf(textParent) === -1) {
            combinedParents.push(textParent);
          }
        } else if (pm.type === 'childList') {
          if (pm.target && pm.target._agyCombined && combinedParents.indexOf(pm.target) === -1) {
            combinedParents.push(pm.target);
          }
        }
      }

      for (var cp = 0; cp < combinedParents.length; cp++) {
        var cParent = combinedParents[cp];
        cParent._agyCombined = false;
        for (var sc = cParent.firstChild; sc; sc = sc.nextSibling) {
          var writtenInBatch = batchWrittenTextSet ? batchWrittenTextSet.has(sc) : (batchWrittenTextList.indexOf(sc) !== -1);
          if (!writtenInBatch && sc.nodeType === 3) {
            restoreLocalizedText(sc);
          }
        }
        enqueueNode(cParent);
      }

      for (var i = 0; i < mutations.length; i++) {
        var mutation = mutations[i];
        if (mutation.type === 'childList') {
          var added = mutation.addedNodes;
          for (var j = 0; j < added.length; j++) {
            var addedNode = added[j];
            // 跳过流式 Markdown 正文内的文本碎片
            if (addedNode && addedNode.nodeType === 3 && addedNode.parentElement && addedNode.parentElement.closest && addedNode.parentElement.closest('[data-markdown-root]')) {
              continue;
            }
            enqueueNode(addedNode);
          }
        } else if (mutation.type === 'characterData') {
          var cdTarget = mutation.target;
          if (cdTarget && cdTarget.parentElement && cdTarget.parentElement.closest && cdTarget.parentElement.closest('[data-markdown-root]')) {
            continue;
          }
          enqueueNode(cdTarget);
        } else if (mutation.type === 'attributes') {
          var attrName = mutation.attributeName;
          if (attrName === 'class') {
            var clsTarget = mutation.target;
            var clsStr = typeof clsTarget.className === 'string' ? clsTarget.className : '';
            var isProtCls = clsTarget && clsTarget.nodeType === 1 &&
              (hasProtectedClass(clsStr) || isCustomizationContent(clsTarget) || isMcpServerContent(clsTarget));
            var wasProtCls = !!(protectedByClassSet && protectedByClassSet.has(clsTarget));
            if (isProtCls) {
              if (protectedByClassSet) protectedByClassSet.add(clsTarget);
              enqueueNode(clsTarget);
            } else if (wasProtCls) {
              protectedByClassSet.delete(clsTarget);
              enqueueNode(clsTarget);
            }
          } else if (BOUNDARY_ATTRS_MAP[attrName] === 1) {
            enqueueNode(mutation.target);
          } else {
            var edits = attributeEdits.get(mutation.target);
            if (edits) delete edits[attrName];
            mutation.target[MARK_ATTR + '_' + attrName] = undefined;
            enqueueNode(mutation.target);
          }
        }
      }
      if (pendingNodes.length > 0) scheduleFlush();
    }

    function startObserver() {
      if (!doc || !doc.documentElement) return;

      var MutationObserverClass = root.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
      if (MutationObserverClass) {
        observer = new MutationObserverClass(recordMutations);
      }

      safeFullScan();

      if (observer) {
        reconnectObserver();
      }
    }

    function isFloatingElement(el) {
      if (!el || el.nodeType !== 1) return false;
      if (doc && (el === doc.body || el === doc.documentElement)) return false;
      if (el.id === 'workbench') return false;
      var cls = typeof el.className === 'string' ? el.className : '';
      if (cls && cls.indexOf('monaco-workbench') !== -1) return false;

      if (el.matches) {
        try {
          if (el.matches('[role="tooltip"], [role="menu"], [role="dialog"], [data-floating-ui-portal], [data-radix-popper-content-wrapper], .popover, .tooltip, .context-view, .monaco-hover')) {
            return true;
          }
        } catch (e) {}
      }
      var role = el.getAttribute ? el.getAttribute('role') : '';
      if (role === 'tooltip' || role === 'menu' || role === 'dialog') return true;
      if (el.hasAttribute && (el.hasAttribute('data-floating-ui-portal') || el.hasAttribute('data-radix-popper-content-wrapper'))) return true;
      if (cls) {
        if (cls.indexOf('popover') !== -1 || cls.indexOf('tooltip') !== -1 || cls.indexOf('context-view') !== -1 || cls.indexOf('monaco-hover') !== -1) {
          return true;
        }
      }
      return false;
    }

    if (doc) {
      var bootObserver = function () {
        setTimeout(function () {
          try { startObserver(); } catch (_) {}
        }, 0);
      };
      if (doc.readyState === 'loading') {
        doc.addEventListener('DOMContentLoaded', bootObserver);
      } else {
        bootObserver();
      }
    }

    if (root) {
      root.__AGY_CREATE_ENGINE__ = createI18nEngine;
      root.__AGY_TRANSLATE_UNIT__ = translateSingleUnit;
      root.__AGY_TRANSLATE_EL__ = function (el) { safeTranslateNodes([el]); };
      root.__AGY_TRANSLATE_SR__ = function (sr) { if (sr && sr.nodeType === 11) safeTranslateNodes([sr]); };
      root.__AGY_RUN_FULL_SCAN__ = safeFullScan;
      root.__AGY_SCHEDULE_FULL_SCAN__ = function () {
        if (doc && doc.documentElement) {
          enqueueNode(doc.documentElement);
          scheduleFlush();
        }
      };
      root.__AGY_CACHE__ = translationCache;
      root.__AGY_IS_FLOATING__ = isFloatingElement;
      root.__AGY_AUTO_TRANSLATOR__ = autoTranslator;
    }
  }

  // 统一管理 document.body 的单一轻量化 MutationObserver，避免多增强模块重复监听整棵 DOM 树
  var DOM_BUS_ATTR_FILTER = [
    'data-cascade-id',
    'data-quotable-pane-cascade-id',
    'aria-current',
    'aria-selected',
    'data-active'
  ];

  var DOM_BUS_OWN_TEST_IDS = {
    'agy-branch-badge': 1,
    'agy-branch-popover': 1,
    'agy-quota-badge': 1,
    'agy-quota-popover': 1
  };

  function isOwnDomBusNode(node) {
    if (!node || node.nodeType !== 1 || typeof node.getAttribute !== 'function') return false;
    var tid = node.getAttribute('data-testid');
    return !!(tid && DOM_BUS_OWN_TEST_IDS[tid] === 1);
  }

  function isIgnoredDomBusTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    if (isOwnDomBusNode(target)) return true;
    if (typeof target.closest === 'function') {
      if (target.closest('[data-testid="autoscroll-viewport"]') ||
          target.closest('[data-testid="agy-branch-popover"]') ||
          target.closest('[data-testid="agy-quota-popover"]') ||
          target.closest('[data-testid="agy-branch-badge"]') ||
          target.closest('[data-testid="agy-quota-badge"]')) {
        return true;
      }
    }
    return false;
  }

  function filterDomBusMutations(mutations) {
    var filtered = [];
    if (!mutations || !mutations.length) return filtered;
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i];
      if (!m) continue;
      if (m.type === 'attributes') {
        if (!isIgnoredDomBusTarget(m.target)) {
          filtered.push(m);
        }
        continue;
      }
      if (m.type === 'childList') {
        if (isIgnoredDomBusTarget(m.target)) continue;
        var hasForeign = false;
        var added = m.addedNodes || [];
        for (var a = 0; a < added.length; a++) {
          if (!isOwnDomBusNode(added[a])) {
            hasForeign = true;
            break;
          }
        }
        if (!hasForeign) {
          var removed = m.removedNodes || [];
          for (var r = 0; r < removed.length; r++) {
            if (!isOwnDomBusNode(removed[r])) {
              hasForeign = true;
              break;
            }
          }
        }
        if (hasForeign) filtered.push(m);
      }
    }
    return filtered;
  }

  function getSharedDomBus(root) {
    var g = root || (typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
    if (!g) return null;
    if (g.__AGY_DOM_BUS__) return g.__AGY_DOM_BUS__;

    var doc = g.document || (typeof document !== 'undefined' ? document : null);
    var listeners = [];
    var observer = null;
    var started = false;

    function dispatchMutations(mutations) {
      var relevant = filterDomBusMutations(mutations);
      if (!relevant.length) return;
      for (var i = 0; i < listeners.length; i++) {
        try {
          listeners[i](relevant);
        } catch (_) {}
      }
    }

    function ensureStarted() {
      if (started || !doc || !doc.body) return;
      var MO = g.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
      if (!MO) return;
      started = true;
      observer = new MO(dispatchMutations);
      try {
        observer.observe(doc.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: DOM_BUS_ATTR_FILTER
        });
      } catch (_) {
        started = false;
        observer = null;
      }
    }

    function subscribe(fn) {
      if (typeof fn !== 'function') return function () {};
      if (listeners.indexOf(fn) === -1) {
        listeners.push(fn);
      }
      if (doc && doc.body) {
        ensureStarted();
      } else if (doc && doc.readyState === 'loading' && typeof doc.addEventListener === 'function') {
        doc.addEventListener('DOMContentLoaded', ensureStarted, { once: true });
      }
      return function unsubscribe() {
        var idx = listeners.indexOf(fn);
        if (idx !== -1) listeners.splice(idx, 1);
        if (listeners.length === 0 && observer) {
          try { observer.disconnect(); } catch (_) {}
          observer = null;
          started = false;
        }
      };
    }

    var bus = {
      subscribe: subscribe,
      getListenerCount: function () { return listeners.length; },
      isObserving: function () { return !!observer; }
    };
    g.__AGY_DOM_BUS__ = bus;
    return bus;
  }

  // 菜单描述自动换行并隐藏下载桌面客户端按钮
  function injectUiEnhancementStyles(doc) {
    var targetDoc = doc || (typeof document !== 'undefined' ? document : null);
    if (!targetDoc) return;
    if (targetDoc.getElementById('agy-remote-ui-style')) return;
    var style = targetDoc.createElement('style');
    style.id = 'agy-remote-ui-style';
    style.textContent = [
      '[data-testid="menu-option-description"] {',
      '  white-space: normal !important;',
      '  overflow: visible !important;',
      '  text-overflow: clip !important;',
      '  overflow-wrap: anywhere !important;',
      '  word-break: break-word !important;',
      '  line-height: 1.35 !important;',
      '}',
      'div:has(> [data-testid="menu-option-description"]) {',
      '  align-items: flex-start !important;',
      '  height: auto !important;',
      '  min-height: 28px !important;',
      '}',
      '[data-testid="download-desktop-app-button"],',
      'a[href*="antigravity.google/download"] {',
      '  display: none !important;',
      '}',
      '[data-testid="agy-branch-popover"] {',
      '  position: fixed;',
      '  z-index: 2147483000;',
      '  display: flex;',
      '  flex-direction: column;',
      '  background-color: var(--card, var(--background, #ffffff));',
      '  color: var(--foreground, #0a0a0c);',
      '  border: 1px solid var(--border, rgba(128, 128, 128, 0.2));',
      '  border-radius: 12px;',
      '  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);',
      '  overflow: hidden;',
      '  user-select: none;',
      '  font-size: 12px;',
      '  line-height: 1.4;',
      '}',
      '[data-testid="agy-branch-popover"] [data-agy-branch-header] {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  padding: 8px 12px;',
      '  border-bottom: 1px solid var(--border, rgba(128, 128, 128, 0.16));',
      '}',
      '[data-testid="agy-branch-popover"] [data-agy-branch-search-wrap] {',
      '  padding: 8px 10px;',
      '  border-bottom: 1px solid var(--border, rgba(128, 128, 128, 0.14));',
      '}',
      '[data-testid="agy-branch-popover"] [data-agy-branch-search] {',
      '  width: 100%;',
      '  height: 28px;',
      '  padding: 0 10px;',
      '  border-radius: 6px;',
      '  font-size: 12px;',
      '  background-color: var(--secondary, rgba(128, 128, 128, 0.1));',
      '  color: var(--foreground, #0a0a0c);',
      '  border: 1px solid var(--border, rgba(128, 128, 128, 0.18));',
      '  outline: none;',
      '  box-sizing: border-box;',
      '}',
      '[data-testid="agy-branch-popover"] [data-agy-branch-search]:focus {',
      '  border-color: var(--muted-foreground, #71717a);',
      '}',
      '[data-testid="agy-branch-popover"] [data-agy-branch-list] {',
      '  flex: 1 1 auto;',
      '  overflow-y: auto;',
      '  padding: 6px;',
      '  max-height: 260px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 2px;',
      '}',
      '[data-testid="agy-branch-popover"] [data-branch-option] {',
      '  width: 100%;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  padding: 6px 10px;',
      '  border-radius: 8px;',
      '  border: none;',
      '  background: transparent;',
      '  color: var(--foreground, #0a0a0c);',
      '  text-align: left;',
      '  font-size: 12px;',
      '  cursor: pointer;',
      '  outline: none;',
      '}',
      '[data-testid="agy-branch-popover"] [data-branch-option]:hover,',
      '[data-testid="agy-branch-popover"] [data-branch-option]:focus {',
      '  background-color: var(--secondary, rgba(128, 128, 128, 0.12));',
      '}',
      '[data-testid="agy-branch-popover"] [data-branch-option][aria-selected="true"] {',
      '  background-color: var(--secondary, rgba(128, 128, 128, 0.12));',
      '  font-weight: 500;',
      '}',
      '[data-testid="agy-branch-popover"] [data-agy-branch-footer] {',
      '  padding: 6px 12px;',
      '  border-top: 1px solid var(--border, rgba(128, 128, 128, 0.14));',
      '  font-size: 11px;',
      '  color: var(--muted-foreground, #71717a);',
      '}',
      '@keyframes agy-quota-pop-in {',
      '  from { opacity: 0; transform: translateY(5px) scale(0.985); }',
      '  to { opacity: 1; transform: translateY(0) scale(1); }',
      '}',
      '@keyframes agy-quota-spin {',
      '  from { transform: rotate(0deg); }',
      '  to { transform: rotate(360deg); }',
      '}',
      '[data-testid="agy-quota-popover"] {',
      '  position: fixed;',
      '  z-index: 2147483000;',
      '  display: flex;',
      '  flex-direction: column;',
      '  background-color: var(--card, var(--background, #ffffff));',
      '  background-color: color-mix(in srgb, var(--card, var(--background, #ffffff)) 94%, transparent);',
      '  backdrop-filter: blur(20px) saturate(160%);',
      '  -webkit-backdrop-filter: blur(20px) saturate(160%);',
      '  color: var(--foreground, #0a0a0c);',
      '  border: 1px solid var(--border, rgba(128, 128, 128, 0.2));',
      '  border-radius: 14px;',
      '  box-shadow: 0 20px 44px -12px rgba(0, 0, 0, 0.2), 0 4px 14px -4px rgba(0, 0, 0, 0.08);',
      '  overflow: hidden;',
      '  user-select: none;',
      '  font-size: 12px;',
      '  line-height: 1.4;',
      '  animation: agy-quota-pop-in 150ms cubic-bezier(0.16, 1, 0.3, 1);',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-header] {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  padding: 11px 14px 10px;',
      '  border-bottom: 1px solid var(--border, rgba(128, 128, 128, 0.14));',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-title-wrap] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-size: 13px;',
      '  font-weight: 600;',
      '  letter-spacing: -0.01em;',
      '  color: var(--foreground, #0a0a0c);',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-model-pill] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  max-width: 172px;',
      '  padding: 2px 8px;',
      '  border-radius: 9999px;',
      '  font-size: 11px;',
      '  font-weight: 500;',
      '  color: var(--muted-foreground, #71717a);',
      '  background-color: var(--secondary, rgba(128, 128, 128, 0.1));',
      '  border: 1px solid var(--border, rgba(128, 128, 128, 0.14));',
      '  overflow: hidden;',
      '  text-overflow: ellipsis;',
      '  white-space: nowrap;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-body] {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '  padding: 10px;',
      '  overflow-y: auto;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-group] {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 10px;',
      '  padding: 10px 12px;',
      '  border-radius: 10px;',
      '  background-color: color-mix(in srgb, var(--secondary, rgba(128, 128, 128, 0.08)) 48%, transparent);',
      '  border: 1px solid var(--border, rgba(128, 128, 128, 0.12));',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-group][data-active="true"] {',
      '  background-color: color-mix(in srgb, var(--secondary, rgba(128, 128, 128, 0.12)) 72%, transparent);',
      '  border-color: color-mix(in srgb, var(--foreground, #0a0a0c) 14%, var(--border, rgba(128, 128, 128, 0.18)));',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-group-head] {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-group-name] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  color: var(--foreground, #0a0a0c);',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-active-pill] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  padding: 2px 7px;',
      '  border-radius: 9999px;',
      '  font-size: 10px;',
      '  font-weight: 600;',
      '  line-height: 1.2;',
      '  background-color: rgba(16, 185, 129, 0.12);',
      '  color: #10b981;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-row] {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 5px;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-row-top] {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  font-size: 12px;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-row-label] {',
      '  color: var(--muted-foreground, #71717a);',
      '  font-weight: 500;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-pct] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  padding: 1px 6px;',
      '  border-radius: 6px;',
      '  font-size: 12px;',
      '  font-weight: 600;',
      '  font-variant-numeric: tabular-nums;',
      '  line-height: 1.35;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-track] {',
      '  width: 100%;',
      '  height: 6px;',
      '  border-radius: 9999px;',
      '  background-color: color-mix(in srgb, var(--foreground, #0a0a0c) 8%, transparent);',
      '  overflow: hidden;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-fill] {',
      '  height: 100%;',
      '  border-radius: 9999px;',
      '  transition: width 220ms cubic-bezier(0.16, 1, 0.3, 1);',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-reset] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  font-size: 11px;',
      '  color: var(--muted-foreground, #71717a);',
      '  opacity: 0.78;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-footer] {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 8px;',
      '  padding: 8px 12px;',
      '  border-top: 1px solid var(--border, rgba(128, 128, 128, 0.14));',
      '  background-color: color-mix(in srgb, var(--secondary, rgba(128, 128, 128, 0.08)) 42%, transparent);',
      '  font-size: 11px;',
      '  color: var(--muted-foreground, #71717a);',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-sync-wrap] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-refresh] {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  padding: 3px 8px;',
      '  border-radius: 6px;',
      '  border: 1px solid transparent;',
      '  background: transparent;',
      '  color: var(--foreground, #0a0a0c);',
      '  font-size: 11px;',
      '  font-weight: 500;',
      '  cursor: pointer;',
      '  transition: background-color 120ms ease, border-color 120ms ease, opacity 120ms ease;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-refresh]:hover:not(:disabled) {',
      '  background-color: var(--secondary, rgba(128, 128, 128, 0.12));',
      '  border-color: var(--border, rgba(128, 128, 128, 0.16));',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-refresh]:disabled {',
      '  opacity: 0.55;',
      '  cursor: default;',
      '}',
      '[data-testid="agy-quota-popover"] [data-agy-quota-refresh][data-loading="true"] svg {',
      '  animation: agy-quota-spin 750ms linear infinite;',
      '}'
    ].join('\n');
    (targetDoc.head || targetDoc.documentElement).appendChild(style);
  }

  // 读取前端 Redux 状态，在模型选择器右侧展示当前 Git 分支与分支列表浮层
  var PRIMARY_BRANCH_PRIORITY = {
    'main': 1,
    'master': 2,
    'develop': 3,
    'dev': 4
  };
  var MAX_INITIAL_BRANCHES = 20;
  var MAX_FILTERED_BRANCHES = 50;
  var CLICK_DEBOUNCE_MS = 260;
  var REPO_BRANCHES_CACHE_TTL_MS = 20000;
  var MAX_VCS_RETRY_PER_KEY = 2;

  // 与前端 vcsWorkspaceState 的复合键格式保持一致
  function vcsKey(workspaceUri, conversationId) {
    return conversationId ? (conversationId + '\0' + workspaceUri) : workspaceUri;
  }

  function normalizeUri(uri) {
    if (!uri || typeof uri !== 'string') return '';
    return uri.replace(/\/+$/, '');
  }

  function normalizePathOrUri(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var stripped = raw.replace(/^file:\/\//i, '').replace(/\/+$/, '');
    try {
      return decodeURIComponent(stripped);
    } catch (_) {
      return stripped;
    }
  }

  function isSameOrSubPath(targetNorm, baseNorm) {
    if (!targetNorm || !baseNorm) return false;
    return targetNorm === baseNorm || targetNorm.indexOf(baseNorm + '/') === 0;
  }

  function isConversationEnvPending(state, cascadeId) {
    if (!state || !cascadeId) return false;
    var ncw = state.newConvoWorkspace;
    if (ncw && ncw.convosWithPendingCreationEnvs && ncw.convosWithPendingCreationEnvs[cascadeId] !== undefined) {
      return true;
    }
    var starting = state.conversation && state.conversation.startingConversations;
    if (Array.isArray(starting)) {
      for (var i = 0; i < starting.length; i++) {
        var item = starting[i];
        if (!item || item.conversationId !== cascadeId) continue;
        var status = item.status === undefined ? 'creating' : item.status;
        if (status === 'creating' || status === 'sendingInitial') return true;
      }
    }
    return false;
  }

  function getWorkspaceUriForConversation(state, cascadeId) {
    if (!state || !cascadeId) return '';
    var ts = state.trajectorySummaries;
    var summary = (ts && ts.summaries && ts.summaries[cascadeId]) ||
                  (ts && ts.externalSummaries && ts.externalSummaries[cascadeId]) || null;
    if (summary) {
      if (summary.trajectoryMetadata && summary.trajectoryMetadata.workspaceUris && summary.trajectoryMetadata.workspaceUris.length > 0) {
        if (summary.trajectoryMetadata.workspaceUris[0]) return summary.trajectoryMetadata.workspaceUris[0];
      }
      if (summary.workspaces && summary.workspaces.length > 0) {
        for (var i = 0; i < summary.workspaces.length; i++) {
          var w = summary.workspaces[i];
          if (w && w.workspaceFolderAbsoluteUri) return w.workspaceFolderAbsoluteUri;
        }
      }
    }
    var ncw = state.newConvoWorkspace;
    if (ncw && ncw.workspaceUrisByCascadeId && ncw.workspaceUrisByCascadeId[cascadeId] && ncw.workspaceUrisByCascadeId[cascadeId][0]) {
      return ncw.workspaceUrisByCascadeId[cascadeId][0];
    }
    var vcs = state.vcsWorkspaceState;
    if (vcs && vcs.subscriptions) {
      var subKeys = Object.keys(vcs.subscriptions);
      for (var j = 0; j < subKeys.length; j++) {
        var sub = vcs.subscriptions[subKeys[j]];
        if (sub && sub.conversationId === cascadeId && sub.workspaceUri) {
          return sub.workspaceUri;
        }
      }
    }
    return '';
  }

  function findVcsEntry(state, cascadeId, workspaceUri) {
    var vcs = state && state.vcsWorkspaceState;
    var byUri = vcs && vcs.byWorkspaceUri ? vcs.byWorkspaceUri : null;
    if (!byUri) return { entry: null, workspaceUri: workspaceUri || '' };

    var entry = null;
    if (workspaceUri) {
      var exactKey = vcsKey(workspaceUri, cascadeId);
      if (Object.prototype.hasOwnProperty.call(byUri, exactKey)) {
        entry = byUri[exactKey];
      } else if (Object.prototype.hasOwnProperty.call(byUri, workspaceUri)) {
        entry = byUri[workspaceUri];
      }
    }
    if (!entry && cascadeId && vcs.subscriptions) {
      var subKeys = Object.keys(vcs.subscriptions);
      for (var i = 0; i < subKeys.length; i++) {
        var sk = subKeys[i];
        var sub = vcs.subscriptions[sk];
        if (sub && sub.conversationId === cascadeId && byUri[sk] && byUri[sk].vcsType !== 0) {
          entry = byUri[sk];
          if (!workspaceUri && sub.workspaceUri) workspaceUri = sub.workspaceUri;
          break;
        }
      }
    }
    return { entry: entry, workspaceUri: workspaceUri || '' };
  }

  // 匹配 repoInfoApi 中的主仓库或 branchWorktrees 对应的工作树路径
  function findMatchingRepoEntries(state, workspaceUri) {
    var matches = [];
    if (!workspaceUri || !state || !state.repoInfoApi || !state.repoInfoApi.queries) return matches;
    var normTarget = normalizePathOrUri(workspaceUri);
    if (!normTarget) return matches;

    var qKeys = Object.keys(state.repoInfoApi.queries);
    for (var q = 0; q < qKeys.length; q++) {
      var qEntry = state.repoInfoApi.queries[qKeys[q]];
      if (!qEntry || !qEntry.data || typeof qEntry.data !== 'object') continue;
      var repoKeys = Object.keys(qEntry.data);
      for (var r = 0; r < repoKeys.length; r++) {
        var repo = qEntry.data[repoKeys[r]];
        if (!repo || typeof repo !== 'object') continue;

        var matchedWorktreeBranch = '';
        if (repo.branchWorktrees && typeof repo.branchWorktrees === 'object') {
          var wtBranches = Object.keys(repo.branchWorktrees);
          for (var w = 0; w < wtBranches.length; w++) {
            var wtPath = repo.branchWorktrees[wtBranches[w]];
            if (isSameOrSubPath(normTarget, normalizePathOrUri(wtPath))) {
              matchedWorktreeBranch = wtBranches[w];
              break;
            }
          }
        }

        var normRepo = normalizePathOrUri(repo.repoUri || repoKeys[r]);
        if (matchedWorktreeBranch || isSameOrSubPath(normTarget, normRepo)) {
          matches.push({ repo: repo, matchedWorktreeBranch: matchedWorktreeBranch });
        }
      }
    }
    return matches;
  }

  function resolveBranchInfo(state, cascadeId, workspaceUri) {
    if (!state) return null;
    var found = findVcsEntry(state, cascadeId, workspaceUri);
    var entry = found.entry;
    var resolvedUri = found.workspaceUri || workspaceUri || '';

    if (entry && entry.vcsType !== 0) {
      var ref = entry.currentRef && typeof entry.currentRef === 'string' ? entry.currentRef.trim() : '';
      if (ref) {
        return {
          branch: ref,
          ahead: typeof entry.commitsAhead === 'number' ? entry.commitsAhead : 0,
          behind: typeof entry.commitsBehind === 'number' ? entry.commitsBehind : 0,
          upstream: entry.upstreamBranch || '',
          workspaceUri: resolvedUri
        };
      }
    }

    // 回退：优先匹配 repoInfoApi 中的 worktree 分支；
    // 仅当环境不在创建中且 workspaceUri 就是主仓根路径时，才允许回退到主仓 currentBranch，避免新建子分支时先闪主分支
    if (resolvedUri) {
      var repoMatches = findMatchingRepoEntries(state, resolvedUri);
      for (var i = 0; i < repoMatches.length; i++) {
        if (repoMatches[i].matchedWorktreeBranch) {
          return {
            branch: String(repoMatches[i].matchedWorktreeBranch).trim(),
            ahead: 0,
            behind: 0,
            upstream: '',
            workspaceUri: resolvedUri
          };
        }
      }
      if (!isConversationEnvPending(state, cascadeId)) {
        var normResolved = normalizePathOrUri(resolvedUri);
        for (var j = 0; j < repoMatches.length; j++) {
          var repo = repoMatches[j].repo;
          var normRepoRoot = normalizePathOrUri(repo && repo.repoUri);
          if (repo && repo.currentBranch && normRepoRoot && normResolved === normRepoRoot) {
            return {
              branch: String(repo.currentBranch).trim(),
              ahead: 0,
              behind: 0,
              upstream: '',
              workspaceUri: resolvedUri
            };
          }
        }
      }
    }

    return null;
  }

  function collectWorkspaceBranches(state, cascadeId, workspaceUri) {
    var seen = Object.create(null);
    var list = [];

    function addBranch(raw) {
      if (!raw || typeof raw !== 'string') return;
      var name = raw.trim();
      if (!name || seen[name]) return;
      seen[name] = true;
      list.push(name);
    }

    if (!state) return list;

    var found = findVcsEntry(state, cascadeId, workspaceUri);
    var resolvedUri = found.workspaceUri || workspaceUri || '';
    var entry = found.entry;
    if (entry && entry.vcsType !== 0) {
      addBranch(entry.currentRef);
      addBranch(entry.targetBranch);
      addBranch(entry.upstreamBranch);
      if (Array.isArray(entry.subRepos)) {
        for (var s = 0; s < entry.subRepos.length; s++) {
          var sub = entry.subRepos[s];
          if (!sub || sub.vcsType === 0) continue;
          addBranch(sub.currentRef);
          addBranch(sub.targetBranch);
          addBranch(sub.upstreamBranch);
        }
      }
    }

    var repoMatches = findMatchingRepoEntries(state, resolvedUri);
    for (var i = 0; i < repoMatches.length; i++) {
      var repo = repoMatches[i].repo;
      addBranch(repoMatches[i].matchedWorktreeBranch);
      addBranch(repo.currentBranch);
      if (Array.isArray(repo.branches)) {
        for (var b = 0; b < repo.branches.length; b++) {
          var br = repo.branches[b];
          addBranch(typeof br === 'string' ? br : (br && br.name));
        }
      }
      if (repo.branchWorktrees && typeof repo.branchWorktrees === 'object') {
        var wtKeys = Object.keys(repo.branchWorktrees);
        for (var w = 0; w < wtKeys.length; w++) {
          addBranch(wtKeys[w]);
        }
      }
    }

    return list;
  }

  function sortBranches(branches, currentBranch) {
    var seen = Object.create(null);
    var unique = [];
    var current = typeof currentBranch === 'string' ? currentBranch.trim() : '';

    if (current) {
      seen[current] = true;
      unique.push(current);
    }
    if (Array.isArray(branches)) {
      for (var i = 0; i < branches.length; i++) {
        var raw = branches[i];
        if (!raw || typeof raw !== 'string') continue;
        var name = raw.trim();
        if (!name || seen[name]) continue;
        seen[name] = true;
        unique.push(name);
      }
    }

    unique.sort(function (a, b) {
      if (a === current) return -1;
      if (b === current) return 1;
      var pa = Object.prototype.hasOwnProperty.call(PRIMARY_BRANCH_PRIORITY, a) ? PRIMARY_BRANCH_PRIORITY[a] : 99;
      var pb = Object.prototype.hasOwnProperty.call(PRIMARY_BRANCH_PRIORITY, b) ? PRIMARY_BRANCH_PRIORITY[b] : 99;
      if (pa !== pb) return pa - pb;
      var la = a.toLowerCase();
      var lb = b.toLowerCase();
      if (la < lb) return -1;
      if (la > lb) return 1;
      if (a < b) return -1;
      if (a > b) return 1;
      return 0;
    });

    return unique;
  }

  function filterAndCapBranches(sortedBranches, query, maxInitial, maxFiltered) {
    var all = Array.isArray(sortedBranches) ? sortedBranches : [];
    var limit = typeof maxInitial === 'number' && maxInitial > 0 ? maxInitial : MAX_INITIAL_BRANCHES;
    var filterLimit = typeof maxFiltered === 'number' && maxFiltered > 0 ? maxFiltered : MAX_FILTERED_BRANCHES;
    var rawQuery = typeof query === 'string' ? query.trim().toLowerCase() : '';

    if (!rawQuery) {
      var capped = all.length > limit;
      return {
        items: capped ? all.slice(0, limit) : all.slice(),
        total: all.length,
        matchedCount: all.length,
        capped: capped,
        isFiltered: false
      };
    }

    var tokens = rawQuery.split(/\s+/).filter(Boolean);
    var matched = [];
    for (var i = 0; i < all.length; i++) {
      var branch = all[i];
      var lower = branch.toLowerCase();
      var ok = true;
      for (var t = 0; t < tokens.length; t++) {
        if (lower.indexOf(tokens[t]) === -1) {
          ok = false;
          break;
        }
      }
      if (ok) matched.push(branch);
    }

    var filterCapped = matched.length > filterLimit;
    return {
      items: filterCapped ? matched.slice(0, filterLimit) : matched,
      total: all.length,
      matchedCount: matched.length,
      capped: filterCapped,
      isFiltered: true
    };
  }

  function createVcsSubscriptionManager(scheduleFn) {
    var ownSubscriptions = new Map();
    var retryCounts = new Map();
    var retryTimers = new Map();

    function clearRetry(key) {
      var timer = retryTimers.get(key);
      if (timer) {
        clearTimeout(timer);
        retryTimers.delete(key);
      }
    }

    function sync(store, desiredMap, state) {
      if (!store || typeof store.dispatch !== 'function') return;
      ownSubscriptions.forEach(function (info, key) {
        if (!desiredMap.has(key)) {
          ownSubscriptions.delete(key);
          retryCounts.delete(key);
          clearRetry(key);
          try {
            store.dispatch({
              type: 'vcsWorkspaceState/vcsUnsubscribe',
              payload: { workspaceUri: info.workspaceUri, conversationId: info.conversationId }
            });
          } catch (_) {}
        }
      });

      desiredMap.forEach(function (info, key) {
        if (!ownSubscriptions.has(key)) {
          ownSubscriptions.set(key, info);
          try {
            store.dispatch({
              type: 'vcsWorkspaceState/vcsSubscribe',
              payload: { workspaceUri: info.workspaceUri, conversationId: info.conversationId }
            });
          } catch (_) {}
          return;
        }

        // 新建工作树刚切换完成时可能短暂返回 vcsType=0，延迟重订一次以恢复实时状态
        var byUri = state && state.vcsWorkspaceState && state.vcsWorkspaceState.byWorkspaceUri;
        var entry = byUri ? byUri[key] : null;
        if (entry && entry.vcsType === 0) {
          var attempts = retryCounts.get(key) || 0;
          if (attempts < MAX_VCS_RETRY_PER_KEY && !retryTimers.has(key)) {
            retryCounts.set(key, attempts + 1);
            var timer = setTimeout(function () {
              retryTimers.delete(key);
              if (!ownSubscriptions.has(key)) return;
              try {
                store.dispatch({
                  type: 'vcsWorkspaceState/vcsUnsubscribe',
                  payload: { workspaceUri: info.workspaceUri, conversationId: info.conversationId }
                });
                store.dispatch({
                  type: 'vcsWorkspaceState/vcsSubscribe',
                  payload: { workspaceUri: info.workspaceUri, conversationId: info.conversationId }
                });
              } catch (_) {}
              if (typeof scheduleFn === 'function') scheduleFn(300);
            }, 1200);
            retryTimers.set(key, timer);
          }
        } else if (entry && entry.vcsType !== 0) {
          retryCounts.delete(key);
          clearRetry(key);
        }
      });
    }

    function cleanup(store) {
      retryTimers.forEach(function (timer) { clearTimeout(timer); });
      retryTimers.clear();
      retryCounts.clear();
      if (!store || typeof store.dispatch !== 'function') {
        ownSubscriptions.clear();
        return;
      }
      ownSubscriptions.forEach(function (info) {
        try {
          store.dispatch({
            type: 'vcsWorkspaceState/vcsUnsubscribe',
            payload: { workspaceUri: info.workspaceUri, conversationId: info.conversationId }
          });
        } catch (_) {}
      });
      ownSubscriptions.clear();
    }

    return {
      sync: sync,
      cleanup: cleanup,
      subscriptions: ownSubscriptions
    };
  }

  function initBranchIndicator(root) {
    var g = root || (typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
    if (typeof document === 'undefined' || !document) return;
    if (!g || g.__AGY_BRANCH_INDICATOR_INIT__) return;
    g.__AGY_BRANCH_INDICATOR_INIT__ = true;

    var BADGE_TEST_ID = 'agy-branch-badge';
    var POPOVER_TEST_ID = 'agy-branch-popover';
    var cachedStore = null;
    var storeUnsub = null;
    var updateTimer = null;
    var domObserver = null;
    var subManager = createVcsSubscriptionManager(scheduleBranchUpdate);

    var activePopover = null;
    var activeBadge = null;
    var popoverCloseTimer = null;
    var popoverQuery = '';
    var popoverContext = null;
    var fetchedBranchesCache = new Map(); // normalizedUri -> { branches: string[], ts: number }

    // 从组件所在 Fiber 树向上查找会话级 getRepoInfos 客户端，以拉取仓库全量分支
    function findGetRepoInfos(anchorEl) {
      var start = anchorEl || document.querySelector('[data-testid="model-selector-trigger"]');
      if (!start) return null;
      var el = start;
      while (el) {
        var keys;
        try { keys = Object.keys(el); } catch (_) { keys = null; }
        if (keys) {
          for (var k = 0; k < keys.length; k++) {
            if (keys[k].indexOf('__reactFiber') === 0) {
              var fiber = el[keys[k]];
              var guard = 0;
              while (fiber && guard++ < 600) {
                var props = fiber.memoizedProps;
                if (props && props.value && typeof props.value.getRepoInfos === 'function') {
                  return props.value.getRepoInfos;
                }
                fiber = fiber.return;
              }
            }
          }
        }
        el = el.parentElement;
      }
      return null;
    }

    function extractBranchesFromRepoResponse(res) {
      var out = [];
      if (!res || !Array.isArray(res.repos)) return out;
      for (var i = 0; i < res.repos.length; i++) {
        var repo = res.repos[i];
        if (!repo) continue;
        if (Array.isArray(repo.branches)) {
          for (var b = 0; b < repo.branches.length; b++) {
            var br = repo.branches[b];
            var name = typeof br === 'string' ? br : (br && br.name);
            if (name && typeof name === 'string') out.push(name);
          }
        }
        if (repo.branchWorktrees && typeof repo.branchWorktrees === 'object') {
          var wtKeys = Object.keys(repo.branchWorktrees);
          for (var w = 0; w < wtKeys.length; w++) out.push(wtKeys[w]);
        }
      }
      return out;
    }

    function findReduxStore() {
      if (!cachedStore && g.__AGY_REDUX_STORE__ && typeof g.__AGY_REDUX_STORE__.getState === 'function') {
        cachedStore = g.__AGY_REDUX_STORE__;
      }
      if (!cachedStore || typeof cachedStore.getState !== 'function') {
        var candidates = [
          document.querySelector('[data-testid="model-selector-trigger"]'),
          document.querySelector('[data-testid="conversation-view"]'),
          document.querySelector('[data-testid="conversation-list-sidebar"]'),
          document.querySelector('[data-agent-composer-root]')
        ];
        for (var i = 0; i < candidates.length; i++) {
          var el = candidates[i];
          if (!el) continue;
          var keys;
          try { keys = Object.keys(el); } catch (_) { continue; }
          var fiberKey = null;
          for (var k = 0; k < keys.length; k++) {
            if (keys[k].indexOf('__reactFiber') === 0) {
              fiberKey = keys[k];
              break;
            }
          }
          if (!fiberKey) continue;
          var fiber = el[fiberKey];
          var guard = 0;
          while (fiber && guard++ < 600) {
            var props = fiber.memoizedProps;
            if (props) {
              if (props.value && props.value.store && typeof props.value.store.getState === 'function') {
                cachedStore = props.value.store;
                break;
              }
              if (props.store && typeof props.store.getState === 'function') {
                cachedStore = props.store;
                break;
              }
            }
            fiber = fiber.return;
          }
          if (cachedStore) {
            g.__AGY_REDUX_STORE__ = cachedStore;
            break;
          }
        }
      }
      if (cachedStore && !storeUnsub && typeof cachedStore.subscribe === 'function') {
        try {
          var lastVcsState = null;
          var lastSummaries = null;
          var lastRepoInfo = null;
          var lastNewConvo = null;
          var lastConversation = null;
          storeUnsub = cachedStore.subscribe(function () {
            var st = cachedStore.getState();
            if (!st) return;
            if (st.vcsWorkspaceState === lastVcsState &&
                st.trajectorySummaries === lastSummaries &&
                st.repoInfoApi === lastRepoInfo &&
                st.newConvoWorkspace === lastNewConvo &&
                st.conversation === lastConversation) {
              return;
            }
            lastVcsState = st.vcsWorkspaceState;
            lastSummaries = st.trajectorySummaries;
            lastRepoInfo = st.repoInfoApi;
            lastNewConvo = st.newConvoWorkspace;
            lastConversation = st.conversation;
            scheduleBranchUpdate(120);
          });
        } catch (_) {}
      }
      return cachedStore;
    }

    function createBranchSvg() {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('width', '13');
      svg.setAttribute('height', '13');
      svg.setAttribute('viewBox', '0 0 16 16');
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('class', 'shrink-0 opacity-75');
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', 'M5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm6.25 7.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-7.5 2a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0ZM4.25 1a2.25 2.25 0 0 0-.75 4.372v5.256a2.251 2.251 0 1 0 1.5 0V8.5h3.75A3.25 3.25 0 0 0 12 5.25v-.378a2.25 2.25 0 1 0-1.5 0v.378c0 .966-.784 1.75-1.75 1.75H5V5.372A2.25 2.25 0 0 0 4.25 1Zm7-1a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z');
      svg.appendChild(path);
      return svg;
    }

    function copyTextToClipboard(text) {
      if (!text) return;
      if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).catch(function () {});
        return;
      }
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
    }

    function formatWorkspaceFolder(uri) {
      if (!uri) return '';
      try {
        var clean = normalizePathOrUri(uri);
        var parts = clean.split('/');
        return parts[parts.length - 1] || clean;
      } catch (_) {
        return uri;
      }
    }

    function closeBranchPopover(returnFocus) {
      if (popoverCloseTimer) {
        clearTimeout(popoverCloseTimer);
        popoverCloseTimer = null;
      }
      if (activePopover && activePopover.parentNode) {
        activePopover.parentNode.removeChild(activePopover);
      }
      if (activeBadge) {
        activeBadge.setAttribute('aria-expanded', 'false');
        if (returnFocus && typeof activeBadge.focus === 'function') {
          try { activeBadge.focus(); } catch (_) {}
        }
      }
      activePopover = null;
      activeBadge = null;
      popoverContext = null;
      popoverQuery = '';
      document.removeEventListener('pointerdown', handleOutsidePointerDown, true);
      document.removeEventListener('keydown', handlePopoverKeyDown, true);
      g.removeEventListener('resize', positionActivePopover);
    }

    function handleOutsidePointerDown(ev) {
      if (!activePopover) return;
      var target = ev.target;
      if (activePopover.contains(target)) return;
      if (activeBadge && activeBadge.contains(target)) return;
      closeBranchPopover(false);
    }

    function handlePopoverKeyDown(ev) {
      if (!activePopover) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        closeBranchPopover(true);
      }
    }

    function positionActivePopover() {
      if (!activePopover || !activeBadge || !activeBadge.isConnected) {
        closeBranchPopover(false);
        return;
      }
      var rect = activeBadge.getBoundingClientRect();
      var vw = g.innerWidth || document.documentElement.clientWidth || 360;
      var vh = g.innerHeight || document.documentElement.clientHeight || 640;
      var popWidth = Math.min(300, Math.max(220, vw - 16));
      var left = Math.max(8, Math.min(rect.left, vw - popWidth - 8));
      var bottom = Math.max(8, vh - rect.top + 8);
      activePopover.style.width = popWidth + 'px';
      activePopover.style.left = left + 'px';
      activePopover.style.bottom = bottom + 'px';
      activePopover.style.maxHeight = Math.max(180, Math.min(380, rect.top - 16)) + 'px';
    }

    function renderPopoverRows() {
      if (!activePopover || !popoverContext) return;
      var listEl = activePopover.querySelector('[data-agy-branch-list]');
      var footerEl = activePopover.querySelector('[data-agy-branch-footer]');
      if (!listEl || !footerEl) return;

      var res = filterAndCapBranches(popoverContext.branches, popoverQuery, MAX_INITIAL_BRANCHES);
      listEl.textContent = '';

      if (res.items.length === 0) {
        var empty = document.createElement('div');
        empty.style.padding = '16px 12px';
        empty.style.textAlign = 'center';
        empty.style.fontSize = '12px';
        empty.style.color = 'var(--muted-foreground, #71717a)';
        empty.textContent = '未找到匹配的分支';
        listEl.appendChild(empty);
      } else {
        for (var i = 0; i < res.items.length; i++) {
          (function (branchName) {
            var isCurrent = branchName === popoverContext.currentBranch;
            var row = document.createElement('button');
            row.type = 'button';
            row.setAttribute('role', 'option');
            row.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
            row.setAttribute('data-branch-option', branchName);

            var leftWrap = document.createElement('span');
            leftWrap.style.display = 'flex';
            leftWrap.style.alignItems = 'center';
            leftWrap.style.gap = '6px';
            leftWrap.style.minWidth = '0';
            leftWrap.style.flex = '1 1 auto';

            var dot = document.createElement('span');
            dot.style.display = 'inline-block';
            dot.style.width = '6px';
            dot.style.height = '6px';
            dot.style.borderRadius = '9999px';
            dot.style.flexShrink = '0';
            dot.style.backgroundColor = isCurrent ? '#10b981' : 'var(--muted-foreground, #71717a)';
            dot.style.opacity = isCurrent ? '1' : '0.4';
            leftWrap.appendChild(dot);

            var nameSpan = document.createElement('span');
            nameSpan.style.overflow = 'hidden';
            nameSpan.style.textOverflow = 'ellipsis';
            nameSpan.style.whiteSpace = 'nowrap';
            nameSpan.style.fontFamily = 'ui-monospace, SFMono-Regular, Menlo, monospace';
            nameSpan.textContent = branchName;
            nameSpan.title = branchName;
            leftWrap.appendChild(nameSpan);
            row.appendChild(leftWrap);

            var rightWrap = document.createElement('span');
            rightWrap.style.display = 'flex';
            rightWrap.style.alignItems = 'center';
            rightWrap.style.gap = '4px';
            rightWrap.style.flexShrink = '0';

            if (isCurrent) {
              var currentTag = document.createElement('span');
              currentTag.style.padding = '2px 6px';
              currentTag.style.borderRadius = '4px';
              currentTag.style.fontSize = '10px';
              currentTag.style.lineHeight = '1';
              currentTag.style.backgroundColor = 'rgba(16, 185, 129, 0.16)';
              currentTag.style.color = '#10b981';
              currentTag.style.fontWeight = '500';
              currentTag.textContent = '当前';
              rightWrap.appendChild(currentTag);
            }

            var copyHint = document.createElement('span');
            copyHint.setAttribute('data-agy-copy-feedback', '1');
            copyHint.style.fontSize = '10px';
            copyHint.style.color = '#10b981';
            copyHint.style.fontWeight = '500';
            copyHint.style.display = 'none';
            copyHint.textContent = '已复制';
            rightWrap.appendChild(copyHint);

            row.appendChild(rightWrap);

            row.addEventListener('click', function (ev) {
              ev.preventDefault();
              ev.stopPropagation();
              copyTextToClipboard(branchName);
              copyHint.style.display = '';
              if (popoverCloseTimer) clearTimeout(popoverCloseTimer);
              popoverCloseTimer = setTimeout(function () {
                popoverCloseTimer = null;
                closeBranchPopover(false);
              }, 800);
            });

            listEl.appendChild(row);
          })(res.items[i]);
        }
      }

      var countBadge = activePopover.querySelector('[data-agy-branch-count]');
      if (countBadge) {
        countBadge.textContent = popoverContext.loading ? (res.total + ' 个 · 同步中') : (res.total + ' 个');
      }

      if (res.isFiltered && res.capped) {
        footerEl.textContent = '匹配 ' + res.matchedCount + ' / ' + res.total + ' 个分支，仅显示前 ' + res.items.length + ' 个，请继续输入缩小范围';
      } else if (res.isFiltered) {
        footerEl.textContent = '匹配 ' + res.matchedCount + ' / ' + res.total + ' 个分支（点击或按回车复制）';
      } else if (res.capped) {
        footerEl.textContent = '共 ' + res.total + ' 个分支，已显示前 ' + res.items.length + ' 个，输入关键词搜索更多';
      } else {
        footerEl.textContent = '共 ' + res.total + ' 个分支（点击复制分支名）';
      }
    }

    function openBranchPopover(badge) {
      if (activePopover && activeBadge === badge) {
        closeBranchPopover(false);
        return;
      }
      closeBranchPopover(false);

      var store = findReduxStore();
      var state = store ? store.getState() : null;
      var cascadeId = badge.getAttribute('data-cascade-id') || '';
      var workspaceUri = badge.getAttribute('data-workspace-uri') || '';
      var currentBranch = badge.getAttribute('data-branch-name') || '';

      var rawBranches = collectWorkspaceBranches(state, cascadeId, workspaceUri);
      var cacheKey = normalizePathOrUri(workspaceUri);
      var cached = cacheKey ? fetchedBranchesCache.get(cacheKey) : null;
      if (cached && Array.isArray(cached.branches)) {
        rawBranches = rawBranches.concat(cached.branches);
      }
      var sortedBranches = sortBranches(rawBranches, currentBranch);
      var needFetch = !!(workspaceUri && (!cached || (Date.now() - cached.ts > REPO_BRANCHES_CACHE_TTL_MS)));

      popoverContext = {
        cascadeId: cascadeId,
        workspaceUri: workspaceUri,
        currentBranch: currentBranch,
        branches: sortedBranches,
        loading: false
      };
      popoverQuery = '';
      activeBadge = badge;
      badge.setAttribute('aria-expanded', 'true');

      var popover = document.createElement('div');
      popover.setAttribute('data-testid', POPOVER_TEST_ID);
      popover.setAttribute('role', 'listbox');
      popover.setAttribute('aria-label', 'Git 分支列表');
      popover.setAttribute('translate', 'no');
      popover.className = 'notranslate';

      var header = document.createElement('div');
      header.setAttribute('data-agy-branch-header', '1');
      var titleEl = document.createElement('span');
      titleEl.style.fontWeight = '500';
      titleEl.style.overflow = 'hidden';
      titleEl.style.textOverflow = 'ellipsis';
      titleEl.style.whiteSpace = 'nowrap';
      var folder = formatWorkspaceFolder(workspaceUri);
      titleEl.textContent = folder ? ('分支 · ' + folder) : '分支列表';
      header.appendChild(titleEl);

      var countBadge = document.createElement('span');
      countBadge.setAttribute('data-agy-branch-count', '1');
      countBadge.style.flexShrink = '0';
      countBadge.style.fontSize = '11px';
      countBadge.style.color = 'var(--muted-foreground, #71717a)';
      countBadge.textContent = sortedBranches.length + ' 个';
      header.appendChild(countBadge);
      popover.appendChild(header);

      var searchWrap = document.createElement('div');
      searchWrap.setAttribute('data-agy-branch-search-wrap', '1');
      var searchInput = document.createElement('input');
      searchInput.type = 'text';
      searchInput.setAttribute('data-agy-branch-search', '1');
      searchInput.setAttribute('placeholder', '搜索分支...');
      searchInput.setAttribute('aria-label', '搜索分支');
      searchInput.setAttribute('autocomplete', 'off');
      searchInput.setAttribute('spellcheck', 'false');
      var searchDebounceTimer = null;
      searchInput.addEventListener('input', function () {
        popoverQuery = searchInput.value || '';
        if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(function () {
          searchDebounceTimer = null;
          renderPopoverRows();
        }, 40);
      });
      searchInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          closeBranchPopover(true);
        } else if (ev.key === 'Enter') {
          var firstOption = popover.querySelector('[data-branch-option]');
          if (firstOption) {
            ev.preventDefault();
            ev.stopPropagation();
            firstOption.click();
          }
        }
      });
      searchWrap.appendChild(searchInput);
      popover.appendChild(searchWrap);

      var listEl = document.createElement('div');
      listEl.setAttribute('data-agy-branch-list', '1');
      popover.appendChild(listEl);

      var footerEl = document.createElement('div');
      footerEl.setAttribute('data-agy-branch-footer', '1');
      popover.appendChild(footerEl);

      document.body.appendChild(popover);
      activePopover = popover;

      if (needFetch) {
        var getRepoInfos = findGetRepoInfos(badge);
        if (typeof getRepoInfos === 'function') {
          popoverContext.loading = true;
          try {
            Promise.resolve(getRepoInfos({ repoUris: [workspaceUri] })).then(function (resp) {
              var fetched = extractBranchesFromRepoResponse(resp);
              if (cacheKey) {
                fetchedBranchesCache.set(cacheKey, { branches: fetched, ts: Date.now() });
              }
              if (activePopover === popover && popoverContext) {
                popoverContext.loading = false;
                popoverContext.branches = sortBranches(popoverContext.branches.concat(fetched), popoverContext.currentBranch);
                renderPopoverRows();
              }
            }, function () {
              if (activePopover === popover && popoverContext) {
                popoverContext.loading = false;
                renderPopoverRows();
              }
            });
          } catch (_) {
            popoverContext.loading = false;
          }
        }
      }

      renderPopoverRows();
      positionActivePopover();

      document.addEventListener('pointerdown', handleOutsidePointerDown, true);
      document.addEventListener('keydown', handlePopoverKeyDown, true);
      g.addEventListener('resize', positionActivePopover);

      // 桌面端自动聚焦搜索框，移动端避免意外弹出虚拟键盘
      var isCoarse = false;
      try {
        isCoarse = !!(g.matchMedia && g.matchMedia('(pointer: coarse)').matches);
      } catch (_) {}
      if (!isCoarse) {
        setTimeout(function () {
          if (activePopover === popover) {
            try { searchInput.focus(); } catch (_) {}
          }
        }, 0);
      }
    }

    function ensureBadgeElement(composer, modelBtn) {
      var existing = composer.querySelector('[data-testid="' + BADGE_TEST_ID + '"]');
      var leftGroup = composer.firstElementChild;
      if (!leftGroup || !leftGroup.contains(modelBtn)) {
        leftGroup = modelBtn.parentElement;
      }
      // 找到 modelBtn 在 leftGroup 下的直接子容器，确保插在模型选择器紧邻右侧
      var anchor = modelBtn;
      while (anchor && anchor.parentElement && anchor.parentElement !== leftGroup) {
        anchor = anchor.parentElement;
      }
      if (!anchor || !anchor.parentElement) return existing;

      if (!existing) {
        existing = document.createElement('button');
        existing.type = 'button';
        existing.setAttribute('data-testid', BADGE_TEST_ID);
        existing.setAttribute('translate', 'no');
        existing.setAttribute('data-no-drag', '');
        existing.setAttribute('aria-haspopup', 'listbox');
        existing.setAttribute('aria-expanded', 'false');
        existing.className = 'notranslate inline-flex items-center h-7 pointer-coarse:h-9 gap-1 rounded-full px-2 text-xs text-muted-foreground hover:text-secondary-foreground hover:bg-secondary transition-colors select-none outline-none cursor-pointer min-w-0 max-w-[180px] shrink ml-0.5';
        existing.appendChild(createBranchSvg());
        var label = document.createElement('span');
        label.setAttribute('data-agy-branch-label', '1');
        label.className = 'truncate leading-none';
        existing.appendChild(label);
        var delta = document.createElement('span');
        delta.setAttribute('data-agy-branch-delta', '1');
        delta.className = 'shrink-0 text-[11px] opacity-70 tabular-nums';
        existing.appendChild(delta);

        // 单击复制当前分支（仅 detail === 1），双击取消单击定时器并展开全量分支搜索浮层
        existing.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.detail >= 2) {
            if (existing._agyClickTimer) {
              clearTimeout(existing._agyClickTimer);
              existing._agyClickTimer = null;
            }
            return;
          }
          if (activePopover && activeBadge === existing) {
            closeBranchPopover(false);
            return;
          }
          if (existing._agyClickTimer) clearTimeout(existing._agyClickTimer);
          existing._agyClickTimer = setTimeout(function () {
            existing._agyClickTimer = null;
            var b = existing.getAttribute('data-branch-name') || '';
            if (!b) return;
            copyTextToClipboard(b);
            var lbl = existing.querySelector('[data-agy-branch-label]');
            if (lbl) {
              if (existing._agyCopyTimer) clearTimeout(existing._agyCopyTimer);
              lbl.textContent = '已复制';
              existing._agyCopyTimer = setTimeout(function () {
                existing._agyCopyTimer = null;
                lbl.textContent = existing.getAttribute('data-branch-name') || b;
              }, 1000);
            }
          }, CLICK_DEBOUNCE_MS);
        });

        existing.addEventListener('dblclick', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          if (existing._agyClickTimer) {
            clearTimeout(existing._agyClickTimer);
            existing._agyClickTimer = null;
          }
          openBranchPopover(existing);
        });
      }

      if (anchor.nextElementSibling !== existing) {
        anchor.insertAdjacentElement('afterend', existing);
      }
      return existing;
    }

    function extractCascadeId(composer, state, totalComposers) {
      var convView = composer.closest('[data-testid="conversation-view"]') || composer.closest('[data-cascade-id]');
      var rawId = convView
        ? (convView.getAttribute('data-quotable-pane-cascade-id') || convView.getAttribute('data-cascade-id') || '')
        : '';
      if (rawId && rawId !== 'conversation') return rawId;
      if (totalComposers === 1 && state && state.conversation && state.conversation.convoState &&
          state.conversation.convoState.type === 'active' && state.conversation.convoState.cascadeId) {
        return state.conversation.convoState.cascadeId;
      }
      return '';
    }

    function renderBranchBadges() {
      var store = findReduxStore();
      var state = store ? store.getState() : null;
      var composers = document.querySelectorAll('[data-agent-composer-root]');
      var desiredSubs = new Map();

      for (var i = 0; i < composers.length; i++) {
        var composer = composers[i];
        var modelBtn = composer.querySelector('[data-testid="model-selector-trigger"]');
        if (!modelBtn) continue;

        var cascadeId = extractCascadeId(composer, state, composers.length);
        var workspaceUri = (state && cascadeId) ? getWorkspaceUriForConversation(state, cascadeId) : '';
        var envPending = isConversationEnvPending(state, cascadeId);

        // 工作树创建中先不发起 VCS 订阅，避免锁定到过早返回的 vcsType=0
        if (cascadeId && workspaceUri && !envPending) {
          desiredSubs.set(vcsKey(workspaceUri, cascadeId), {
            workspaceUri: workspaceUri,
            conversationId: cascadeId
          });
        }

        var info = (state && (cascadeId || workspaceUri))
          ? resolveBranchInfo(state, cascadeId, workspaceUri)
          : null;

        var badge = composer.querySelector('[data-testid="' + BADGE_TEST_ID + '"]');
        if (!info || !info.branch) {
          if (badge) {
            if (activeBadge === badge) closeBranchPopover(false);
            badge.style.display = 'none';
          }
          continue;
        }

        badge = ensureBadgeElement(composer, modelBtn);
        if (!badge) continue;
        badge.style.display = '';
        badge.setAttribute('data-branch-name', info.branch);
        badge.setAttribute('data-cascade-id', cascadeId || '');
        badge.setAttribute('data-workspace-uri', info.workspaceUri || workspaceUri || '');

        var lbl = badge.querySelector('[data-agy-branch-label]');
        if (lbl && !badge._agyCopyTimer && lbl.textContent !== info.branch) {
          lbl.textContent = info.branch;
        }

        var deltaEl = badge.querySelector('[data-agy-branch-delta]');
        var deltaParts = [];
        if (info.ahead > 0) deltaParts.push('↑' + info.ahead);
        if (info.behind > 0) deltaParts.push('↓' + info.behind);
        var deltaText = deltaParts.join('');
        if (deltaEl && deltaEl.textContent !== deltaText) {
          deltaEl.textContent = deltaText;
          deltaEl.style.display = deltaText ? '' : 'none';
        }

        var tipParts = ['当前分支: ' + info.branch];
        var folder = formatWorkspaceFolder(info.workspaceUri);
        if (folder) tipParts.push('工作区: ' + folder);
        if (info.upstream) tipParts.push('上游: ' + info.upstream);
        if (deltaText) tipParts.push('同步状态: ' + deltaText);
        tipParts.push('（单击复制当前分支，双击展开全部并搜索）');
        var tip = tipParts.join('\n');
        if (badge.getAttribute('title') !== tip) {
          badge.setAttribute('title', tip);
          badge.setAttribute('aria-label', '当前分支 ' + info.branch);
        }

        if (activeBadge === badge && activePopover && popoverContext) {
          var latestBranches = sortBranches(
            collectWorkspaceBranches(state, cascadeId, info.workspaceUri || workspaceUri),
            info.branch
          );
          if (popoverContext.currentBranch !== info.branch ||
              popoverContext.branches.length !== latestBranches.length) {
            popoverContext.currentBranch = info.branch;
            popoverContext.branches = latestBranches;
            renderPopoverRows();
          }
        }
      }

      if (store) {
        subManager.sync(store, desiredSubs, state);
      }
    }

    function scheduleBranchUpdate(delayMs) {
      if (updateTimer) clearTimeout(updateTimer);
      updateTimer = setTimeout(function () {
        updateTimer = null;
        try { renderBranchBadges(); } catch (_) {}
      }, typeof delayMs === 'number' ? delayMs : 120);
    }

    function cleanupSubscriptions() {
      closeBranchPopover(false);
      subManager.cleanup(cachedStore);
    }

    function isOwnOverlayNode(n) {
      if (!n || n.nodeType !== 1 || !n.getAttribute) return false;
      var tid = n.getAttribute('data-testid');
      return tid === BADGE_TEST_ID || tid === POPOVER_TEST_ID;
    }

    function handleBranchMutations(mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'attributes' &&
            (m.attributeName === 'data-cascade-id' || m.attributeName === 'data-quotable-pane-cascade-id')) {
          scheduleBranchUpdate(80);
          return;
        }
        if (m.type === 'childList' && (m.addedNodes.length > 0 || m.removedNodes.length > 0)) {
          var tgt = m.target;
          if (tgt && tgt.nodeType === 1 && tgt.closest &&
              (tgt.closest('[data-testid="autoscroll-viewport"]') || tgt.closest('[data-testid="' + POPOVER_TEST_ID + '"]'))) {
            continue;
          }
          for (var j = 0; j < m.addedNodes.length; j++) {
            if (!isOwnOverlayNode(m.addedNodes[j])) {
              scheduleBranchUpdate(160);
              return;
            }
          }
          for (var k = 0; k < m.removedNodes.length; k++) {
            if (!isOwnOverlayNode(m.removedNodes[k])) {
              scheduleBranchUpdate(160);
              return;
            }
          }
        }
      }
    }

    function startBranchObserver() {
      if (!document.body) return;
      if (!domObserver) {
        var bus = typeof getSharedDomBus === 'function' ? getSharedDomBus(g) : g.__AGY_DOM_BUS__;
        if (bus && typeof bus.subscribe === 'function') {
          domObserver = bus.subscribe(handleBranchMutations);
        } else {
          var MO = g.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
          if (MO) {
            var fallbackObs = new MO(handleBranchMutations);
            fallbackObs.observe(document.body, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ['data-cascade-id', 'data-quotable-pane-cascade-id']
            });
            domObserver = fallbackObs;
          }
        }
      }
      scheduleBranchUpdate(200);
      setTimeout(function () { scheduleBranchUpdate(0); }, 1000);
      setTimeout(function () { scheduleBranchUpdate(0); }, 2500);
      g.addEventListener('pagehide', cleanupSubscriptions);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startBranchObserver);
    } else {
      startBranchObserver();
    }

    g.__AGY_REFRESH_BRANCH__ = function () { scheduleBranchUpdate(0); };
  }

  // 在模型选择器旁常驻展示当前模型的 5 小时限额与周限额，点击可查看全部模型分组详情
  var QUOTA_STORAGE_KEY = 'agy_remote_zh_quota_v2';
  var QUOTA_BADGE_TEST_ID = 'agy-quota-badge';
  var QUOTA_POPOVER_TEST_ID = 'agy-quota-popover';
  var MAX_QUOTA_ACCOUNT_CACHE = 16;

  function hashAccountString(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var h = 2166136261;
    for (var i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul ? Math.imul(h, 16777619) : ((h * 16777619) >>> 0);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function extractSlotFromUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    var m = rawUrl.match(/\/u\/(\d+)(?:\/|$)/);
    return m ? m[1] : '';
  }

  function isPersistentAccountKey(accountKey) {
    return typeof accountKey === 'string' && accountKey.indexOf('e:') === 0;
  }

  function resolveQuotaAccountKey(state, doc) {
    var email = state && state.userStatus && typeof state.userStatus.email === 'string'
      ? state.userStatus.email.trim().toLowerCase()
      : '';
    if (email) {
      return 'e:' + hashAccountString(email);
    }
    var pathname = doc && doc.location && typeof doc.location.pathname === 'string'
      ? doc.location.pathname
      : '';
    var slot = extractSlotFromUrl(pathname);
    if (!slot && doc && typeof doc.referrer === 'string') {
      slot = extractSlotFromUrl(doc.referrer);
    }
    return 'u:' + (slot || '0');
  }

  function resolveAuthSessionEpoch(state) {
    if (!state || typeof state !== 'object') return '';
    var auth = state.authState;
    if (!auth || typeof auth !== 'object') return '';
    var epoch = typeof auth.accountSessionEpoch === 'number' ? auth.accountSessionEpoch : 0;
    var succ = auth.current && auth.current.context && typeof auth.current.context.authSuccessCount === 'number'
      ? auth.current.context.authSuccessCount
      : 0;
    return epoch + ':' + succ;
  }

  function normalizeQuotaGroupKey(rawLabel) {
    if (!rawLabel || typeof rawLabel !== 'string') return '';
    var lower = rawLabel.toLowerCase();
    if (/\b(?:claude|sonnet|opus|haiku|gpt|openai|chatgpt|o[134])\b/.test(lower)) {
      return 'claudeGpt';
    }
    if (/\b(?:gemini|neon|carbon|helium|hydrogen|orchestrator|flash|pro|ultra)\b/.test(lower)) {
      return 'gemini';
    }
    return '';
  }

  function getQuotaGroupDisplayName(groupKey) {
    return groupKey === 'claudeGpt' ? 'Claude 与 GPT 模型' : 'Gemini 模型';
  }

  function clampPercent(val) {
    if (typeof val !== 'number' || !isFinite(val)) return null;
    var rounded = Math.round(val);
    if (rounded < 0) return 0;
    if (rounded > 100) return 100;
    return rounded;
  }

  function getQuotaLevelColor(percent, limitKind) {
    if (typeof percent !== 'number' || !isFinite(percent)) return '#71717a';
    if (limitKind === 'fiveHour') {
      if (percent < 40) return '#ef4444';
      if (percent < 50) return '#f59e0b';
      return '#10b981';
    }
    if (percent <= 20) return '#ef4444';
    if (percent < 50) return '#f59e0b';
    return '#10b981';
  }

  function parsePercentFromTextOrSvg(rowEl) {
    if (!rowEl) return null;
    var text = typeof rowEl.textContent === 'string' ? rowEl.textContent : '';
    var m = text.match(/(\d+(?:\.\d+)?)\s*%/);
    if (m) {
      return clampPercent(parseFloat(m[1]));
    }
    if (typeof rowEl.querySelector === 'function') {
      var circle = rowEl.querySelector('[data-testid="quota-progress-circle"]');
      if (circle && typeof circle.getAttribute === 'function') {
        var dashArray = parseFloat(circle.getAttribute('stroke-dasharray') || '');
        var dashOffset = parseFloat(circle.getAttribute('stroke-dashoffset') || '');
        if (isFinite(dashArray) && dashArray > 0 && isFinite(dashOffset)) {
          return clampPercent((1 - dashOffset / dashArray) * 100);
        }
      }
    }
    return null;
  }

  function parseResetTextFromRow(rowEl) {
    if (!rowEl) return '';
    if (typeof rowEl.querySelectorAll === 'function') {
      var spans = rowEl.querySelectorAll('span');
      for (var i = 0; i < spans.length; i++) {
        var s = spans[i];
        if (!s || (s.childElementCount && s.childElementCount > 0)) continue;
        var txt = (s.textContent || '').replace(/\s+/g, ' ').trim();
        if (/后重置|Resets?\s+in|refresh\s+in/i.test(txt)) {
          return txt;
        }
      }
    }
    var full = (rowEl.textContent || '').replace(/\s+/g, ' ').trim();
    var zhMatch = full.match(/([^%]*?后重置)/);
    if (zhMatch) return zhMatch[1].trim();
    var enMatch = full.match(/(Resets?\s+in\s+.+)$/i);
    if (enMatch) return enMatch[1].trim();
    return '';
  }

  // 从原生 [data-testid="model-quota-panel"] DOM 解析双分组的 5 小时限额与周限额
  function parseQuotaPanelDom(panelEl) {
    if (!panelEl || typeof panelEl.querySelectorAll !== 'function') return null;
    var groups = panelEl.querySelectorAll('[role="group"]');
    if (!groups || !groups.length) return null;

    var result = {};
    var foundAny = false;

    for (var i = 0; i < groups.length; i++) {
      var group = groups[i];
      if (!group) continue;
      var headerEl = typeof group.querySelector === 'function' ? group.querySelector('[role="presentation"]') : null;
      if (!headerEl) headerEl = group.firstElementChild;
      var headerText = headerEl && headerEl.textContent ? headerEl.textContent.replace(/\s+/g, ' ').trim() : '';
      var groupKey = normalizeQuotaGroupKey(headerText);
      if (!groupKey) continue;

      var entry = result[groupKey] || {
        label: headerText || getQuotaGroupDisplayName(groupKey),
        fiveHour: null,
        weekly: null
      };

      var children = group.children || [];
      for (var c = 0; c < children.length; c++) {
        var row = children[c];
        if (!row || row === headerEl) continue;
        var rowText = (row.textContent || '').replace(/\s+/g, ' ').trim();
        if (!rowText) continue;

        var kind = '';
        if (/5\s*小时限额|5[\s-]*hour/i.test(rowText)) {
          kind = 'fiveHour';
        } else if (/周限额|Weekly/i.test(rowText)) {
          kind = 'weekly';
        }
        if (!kind) continue;

        var remaining = parsePercentFromTextOrSvg(row);
        if (remaining === null) continue;

        entry[kind] = {
          remaining: remaining,
          resetText: parseResetTextFromRow(row),
          resetAt: parseResetTextToTimestamp(parseResetTextFromRow(row))
        };
        foundAny = true;
      }

      if (entry.fiveHour || entry.weekly) {
        result[groupKey] = entry;
      }
    }

    if (!foundAny) return null;
    return {
      groups: result,
      updatedAt: Date.now(),
      source: 'panel'
    };
  }

  function parseResetTimestampMs(resetTime) {
    if (!resetTime) return 0;
    if (typeof resetTime === 'string') {
      var parsed = Date.parse(resetTime);
      return isFinite(parsed) ? parsed : 0;
    }
    if (typeof resetTime === 'number' && isFinite(resetTime)) {
      return resetTime > 1e12 ? resetTime : resetTime * 1000;
    }
    if (typeof resetTime === 'object' && typeof resetTime.seconds !== 'undefined') {
      var sec = Number(resetTime.seconds);
      return isFinite(sec) ? sec * 1000 : 0;
    }
    return 0;
  }

  function parseResetTextToTimestamp(resetText, nowMs) {
    if (!resetText || typeof resetText !== 'string') return 0;
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var totalMs = 0;
    var matched = false;
    var dMatch = resetText.match(/(\d+)\s*(?:天|d(?:ays?)?\b)/i);
    if (dMatch) { totalMs += parseInt(dMatch[1], 10) * 86400000; matched = true; }
    var hMatch = resetText.match(/(\d+)\s*(?:小时|h(?:ours?|r)?\b)/i);
    if (hMatch) { totalMs += parseInt(hMatch[1], 10) * 3600000; matched = true; }
    var mMatch = resetText.match(/(\d+)\s*(?:分钟|m(?:in(?:ute)?s?)?\b)/i);
    if (mMatch) { totalMs += parseInt(mMatch[1], 10) * 60000; matched = true; }
    if (!matched && /<1\s*m|不到\s*1\s*分钟|即将重置/i.test(resetText)) {
      totalMs = 60000;
      matched = true;
    }
    return matched && totalMs > 0 ? (now + totalMs) : 0;
  }

  function formatResetCountdown(resetTime, nowMs) {
    var ts = parseResetTimestampMs(resetTime);
    if (!ts) return '';
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var diffMs = ts - now;
    if (diffMs <= 60000) return '即将重置';
    var totalMins = Math.floor(diffMs / 60000);
    var days = Math.floor(totalMins / 1440);
    var hours = Math.floor((totalMins % 1440) / 60);
    var mins = totalMins % 60;
    if (days > 0) {
      return hours > 0 ? (days + ' 天 ' + hours + ' 小时后重置') : (days + ' 天后重置');
    }
    if (hours > 0) {
      return mins > 0 ? (hours + ' 小时 ' + mins + ' 分钟后重置') : (hours + ' 小时后重置');
    }
    return mins + ' 分钟后重置';
  }

  function computeNextResetDelayMs(snapshot, nowMs) {
    if (!snapshot || !snapshot.groups) return null;
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var MAX_ALARM_WINDOW_MS = 6 * 3600 * 1000;
    var BUFFER_MS = 2500;
    var earliestAt = 0;

    var groupKeys = ['gemini', 'claudeGpt'];
    for (var i = 0; i < groupKeys.length; i++) {
      var g = snapshot.groups[groupKeys[i]];
      if (!g) continue;
      var limits = [g.fiveHour, g.weekly];
      for (var j = 0; j < limits.length; j++) {
        var lim = limits[j];
        if (!lim || typeof lim.remaining !== 'number' || lim.remaining >= 100) continue;
        var resetAt = (typeof lim.resetAt === 'number' && isFinite(lim.resetAt) && lim.resetAt > 0)
          ? lim.resetAt
          : 0;
        if (!resetAt) continue;
        if (resetAt <= now) continue;
        if (!earliestAt || resetAt < earliestAt) {
          earliestAt = resetAt;
        }
      }
    }

    if (!earliestAt) return null;
    var delay = (earliestAt - now) + BUFFER_MS;
    if (delay < 2000 || delay > MAX_ALARM_WINDOW_MS) return null;
    return delay;
  }

  function formatLimitResetLabel(limitObj) {
    if (!limitObj) return '';
    if (typeof limitObj.resetAt === 'number' && isFinite(limitObj.resetAt) && limitObj.resetAt > 0) {
      return formatResetCountdown(limitObj.resetAt);
    }
    return limitObj.resetText || '';
  }

  function extractFractionPercent(obj) {
    if (!obj || typeof obj !== 'object') return null;
    if (typeof obj.remainingFraction === 'number' && isFinite(obj.remainingFraction)) {
      return clampPercent(obj.remainingFraction <= 1 ? obj.remainingFraction * 100 : obj.remainingFraction);
    }
    if (typeof obj.remainingPercent === 'number' && isFinite(obj.remainingPercent)) {
      return clampPercent(obj.remainingPercent);
    }
    if (typeof obj.remainingPercentage === 'number' && isFinite(obj.remainingPercentage)) {
      return clampPercent(obj.remainingPercentage);
    }
    if (typeof obj.remaining === 'number' && isFinite(obj.remaining)) {
      return clampPercent(obj.remaining <= 1 ? obj.remaining * 100 : obj.remaining);
    }
    return null;
  }

  function detectLimitKindFromObject(obj, parentKey) {
    var hint = [
      parentKey || '',
      obj && obj.label,
      obj && obj.name,
      obj && obj.window,
      obj && obj.windowType,
      obj && obj.limitType,
      obj && obj.type,
      obj && obj.period,
      obj && obj.id
    ].filter(Boolean).join(' ');

    if (/5\s*h|five.?hour|5.?hour|18000|short.?term/i.test(hint)) return 'fiveHour';
    if (/week|7\s*d|604800|long.?term/i.test(hint)) return 'weekly';

    var sec = obj && (obj.windowSeconds || obj.durationSeconds || obj.periodSeconds);
    if (typeof sec === 'number') {
      if (sec >= 14400 && sec <= 21600) return 'fiveHour';
      if (sec >= 500000 && sec <= 700000) return 'weekly';
    }
    return '';
  }

  function parseOfficialQuotaGroups(groups, sourceTag) {
    if (!Array.isArray(groups) || groups.length === 0) return null;
    var result = {};
    var foundAny = false;

    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      if (!g || typeof g !== 'object') continue;
      var headerText = typeof g.displayName === 'string' ? g.displayName.trim() : '';
      var groupKey = normalizeQuotaGroupKey(headerText);
      var buckets = Array.isArray(g.buckets) ? g.buckets : [];

      if (!groupKey && buckets.length > 0) {
        for (var bk = 0; bk < buckets.length; bk++) {
          groupKey = normalizeQuotaGroupKey((buckets[bk] && (buckets[bk].displayName || buckets[bk].bucketId)) || '');
          if (groupKey) break;
        }
      }
      if (!groupKey) continue;

      var entry = result[groupKey] || {
        label: headerText ? (groupKey === 'claudeGpt' ? 'Claude 与 GPT 模型' : 'Gemini 模型') : getQuotaGroupDisplayName(groupKey),
        fiveHour: null,
        weekly: null
      };

      for (var j = 0; j < buckets.length; j++) {
        var bucket = buckets[j];
        if (!bucket || typeof bucket !== 'object' || bucket.disabled) continue;

        var remaining = null;
        if (bucket.remaining && typeof bucket.remaining === 'object' && bucket.remaining.case === 'remainingFraction' &&
            typeof bucket.remaining.value === 'number' && isFinite(bucket.remaining.value)) {
          remaining = clampPercent(bucket.remaining.value * 100);
        } else {
          remaining = extractFractionPercent(bucket);
        }
        if (remaining === null) continue;

        var win = typeof bucket.window === 'string' ? bucket.window.trim().toLowerCase() : '';
        var kind = '';
        if (win === 'weekly' || /week/i.test(win)) {
          kind = 'weekly';
        } else if (win === '5h' || /^5\s*h/i.test(win) || (/^\d+h$/.test(win) && parseInt(win, 10) <= 12)) {
          kind = 'fiveHour';
        } else {
          kind = detectLimitKindFromObject(bucket, win);
        }
        if (!kind) continue;

        var resetText = '';
        var resetAt = 0;
        if (bucket.resetTime && (bucket.description || remaining < 100)) {
          resetAt = parseResetTimestampMs(bucket.resetTime);
          resetText = formatResetCountdown(bucket.resetTime);
        }

        if (!entry[kind] || remaining < entry[kind].remaining) {
          entry[kind] = {
            remaining: remaining,
            resetText: resetText,
            resetAt: resetAt
          };
          foundAny = true;
        }
      }

      if (entry.fiveHour || entry.weekly) {
        result[groupKey] = entry;
      }
    }

    if (!foundAny) return null;
    return {
      groups: result,
      updatedAt: Date.now(),
      source: sourceTag || 'redux'
    };
  }

  // 优先精确读取官方 modelQuotaApi.queries[...].data.groups（过滤 readFailed 并按最新时间戳择优）
  function extractQuotaFromReduxState(state) {
    if (!state || typeof state !== 'object') return null;

    var mq = state.modelQuotaApi;
    if (mq && mq.queries && typeof mq.queries === 'object') {
      var qKeys = Object.keys(mq.queries);
      var bestSnap = null;
      var bestTs = -1;
      for (var qi = 0; qi < qKeys.length; qi++) {
        var qKey = qKeys[qi];
        var qEntry = mq.queries[qKey];
        var qData = qEntry && qEntry.data;
        if (!qData || qData.readFailed || !Array.isArray(qData.groups) || qData.groups.length === 0) continue;
        var ts = (typeof qEntry.fulfilledTimeStamp === 'number' && isFinite(qEntry.fulfilledTimeStamp))
          ? qEntry.fulfilledTimeStamp
          : 0;
        if (bestSnap && ts < bestTs) continue;
        if (bestSnap && ts === bestTs && qKey !== 'all') continue;
        var officialSnap = parseOfficialQuotaGroups(qData.groups, 'modelQuotaApi');
        if (officialSnap) {
          if (ts > 0) officialSnap.updatedAt = ts;
          bestSnap = officialSnap;
          bestTs = ts;
        }
      }
      if (bestSnap) return bestSnap;
    }

    // 仅当未发现官方 modelQuotaApi slice 时才启用启发式递归扫描，避免每次渲染白白遍历 500 个 Redux 节点
    if (mq && typeof mq === 'object') {
      return null;
    }

    var groups = {};
    var foundAny = false;
    var visited = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
    var visitBudget = 500;

    function recordLimit(groupKey, kind, remaining, resetRaw) {
      if (!groupKey || !kind || remaining === null) return;
      if (!groups[groupKey]) {
        groups[groupKey] = {
          label: getQuotaGroupDisplayName(groupKey),
          fiveHour: null,
          weekly: null
        };
      }
      if (!groups[groupKey][kind] || remaining < groups[groupKey][kind].remaining) {
        groups[groupKey][kind] = {
          remaining: remaining,
          resetText: typeof resetRaw === 'string' && /后重置|Resets?/i.test(resetRaw)
            ? resetRaw
            : formatResetCountdown(resetRaw)
        };
        foundAny = true;
      }
    }

    function inspectObject(node, depth, groupHint, keyHint) {
      if (!node || typeof node !== 'object' || depth > 7 || visitBudget <= 0) return;
      if (visited) {
        if (visited.has(node)) return;
        visited.add(node);
      }
      visitBudget--;

      if (Array.isArray(node)) {
        for (var a = 0; a < node.length && visitBudget > 0; a++) {
          inspectObject(node[a], depth + 1, groupHint, keyHint);
        }
        return;
      }

      var ownGroup = groupHint;
      var labelHints = [
        node.groupName,
        node.displayName,
        node.label,
        node.name,
        node.modelGroup,
        node.model,
        node.modelId,
        node.modelOrAlias && node.modelOrAlias.model,
        keyHint
      ];
      for (var h = 0; h < labelHints.length; h++) {
        var detected = normalizeQuotaGroupKey(labelHints[h]);
        if (detected) {
          ownGroup = detected;
          break;
        }
      }

      var pct = extractFractionPercent(node);
      if (pct !== null && ownGroup) {
        var kind = detectLimitKindFromObject(node, keyHint);
        if (kind) {
          recordLimit(ownGroup, kind, pct, node.resetTime || node.resetAt || node.resetsAt || node.refreshTime);
        }
      }

      if (node.weeklyQuota || node.weeklyLimit || node.weekly) {
        var wObj = node.weeklyQuota || node.weeklyLimit || node.weekly;
        var wPct = extractFractionPercent(wObj);
        if (wPct !== null && ownGroup) {
          recordLimit(ownGroup, 'weekly', wPct, wObj.resetTime || wObj.resetAt || wObj.resetsAt);
        }
      }
      if (node.fiveHourQuota || node.fiveHourLimit || node.fiveHour) {
        var fObj = node.fiveHourQuota || node.fiveHourLimit || node.fiveHour;
        var fPct = extractFractionPercent(fObj);
        if (fPct !== null && ownGroup) {
          recordLimit(ownGroup, 'fiveHour', fPct, fObj.resetTime || fObj.resetAt || fObj.resetsAt);
        }
      }

      var keys;
      try { keys = Object.keys(node); } catch (_) { return; }
      for (var i = 0; i < keys.length && visitBudget > 0; i++) {
        var k = keys[i];
        if (k === 'trajectorySummaries' || k === 'vcsWorkspaceState' || k === 'repoInfoApi') continue;
        if (depth === 0 && !/quota|usage|user|plan|status|model|credit|billing|api|account/i.test(k)) {
          continue;
        }
        var val = node[k];
        if (val && typeof val === 'object') {
          inspectObject(val, depth + 1, ownGroup, k);
        }
      }
    }

    inspectObject(state, 0, '', '');

    if (!foundAny) return null;
    return {
      groups: groups,
      updatedAt: Date.now(),
      source: 'redux'
    };
  }

  function mergeQuotaSnapshots(baseSnap, incomingSnap, replaceAll) {
    if (!incomingSnap || !incomingSnap.groups) return baseSnap || null;
    var baseGroups = (!replaceAll && baseSnap && baseSnap.groups) ? baseSnap.groups : {};
    var mergedGroups = {};
    var allKeys = ['gemini', 'claudeGpt'];

    for (var i = 0; i < allKeys.length; i++) {
      var gk = allKeys[i];
      var b = baseGroups[gk];
      var inc = incomingSnap.groups[gk];
      if (!b && !inc) continue;
      mergedGroups[gk] = {
        label: (inc && inc.label) || (b && b.label) || getQuotaGroupDisplayName(gk),
        fiveHour: (inc && inc.fiveHour) || (b && b.fiveHour) || null,
        weekly: (inc && inc.weekly) || (b && b.weekly) || null
      };
    }

    return {
      groups: mergedGroups,
      updatedAt: incomingSnap.updatedAt || Date.now(),
      source: incomingSnap.source || (baseSnap && baseSnap.source) || 'panel'
    };
  }

  function shouldSkipCoordinatedFetch(snapshot, nowMs, freshWindowMs) {
    if (!snapshot || typeof snapshot.updatedAt !== 'number' || !isFinite(snapshot.updatedAt)) return false;
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var windowMs = typeof freshWindowMs === 'number' ? freshWindowMs : 105000;
    return (now - snapshot.updatedAt) < windowMs;
  }

  function areLimitEntriesEqual(a, b) {
    if (a === b) return true;
    if (!a || !b) return false;
    return a.remaining === b.remaining && (a.resetText || '') === (b.resetText || '');
  }

  function areQuotaGroupsEqual(a, b) {
    if (a === b) return true;
    if (!a || !b) return false;
    var keys = ['gemini', 'claudeGpt'];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var ga = a[k];
      var gb = b[k];
      if (!ga && !gb) continue;
      if (!ga || !gb) return false;
      if (!areLimitEntriesEqual(ga.fiveHour, gb.fiveHour) || !areLimitEntriesEqual(ga.weekly, gb.weekly)) {
        return false;
      }
    }
    return true;
  }

  function detectCurrentModelInfo(composerEl) {
    var trigger = composerEl && typeof composerEl.querySelector === 'function'
      ? composerEl.querySelector('[data-testid="model-selector-trigger"]')
      : null;
    var modelName = trigger && trigger.textContent ? trigger.textContent.replace(/\s+/g, ' ').trim() : '';
    var groupKey = normalizeQuotaGroupKey(modelName) || 'gemini';
    return {
      modelName: modelName,
      groupKey: groupKey
    };
  }

  function formatAgeText(updatedAt) {
    if (!updatedAt || typeof updatedAt !== 'number') return '';
    var diffSec = Math.max(0, Math.floor((Date.now() - updatedAt) / 1000));
    if (diffSec < 60) return '刚刚同步';
    var mins = Math.floor(diffSec / 60);
    if (mins < 60) return mins + ' 分钟前同步';
    var hours = Math.floor(mins / 60);
    if (hours < 24) return hours + ' 小时前同步';
    return Math.floor(hours / 24) + ' 天前同步';
  }

  function initQuotaIndicator(root) {
    var g = root || (typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
    if (!g || g.__AGY_QUOTA_INDICATOR_INIT__) return;
    var doc = g.document || (typeof document !== 'undefined' ? document : null);
    if (!doc) return;
    g.__AGY_QUOTA_INDICATOR_INIT__ = true;

    var quotaSnapshot = null;
    var currentAccountKey = resolveQuotaAccountKey(null, doc);
    var lastAuthEpoch = '';
    var hasLiveQuotaInSession = false;
    var cachedStore = null;
    var cachedRetrieveFn = null;
    var lastParsedQuotaDataRef = null;
    var storeUnsub = null;
    var updateTimer = null;
    var persistTimer = null;
    var resetAlarmTimer = null;
    var periodicTimer = null;
    var pendingResetRefresh = false;
    var domBusUnsub = null;
    var gmValueListenerId = null;
    var broadcastChannel = null;
    var activePopover = null;
    var activeBadge = null;
    var lastAutoFetchAt = 0;
    var quotaFetchInFlight = false;
    var AUTO_FETCH_COOLDOWN_MS = 60000;
    var ACTIVITY_FETCH_COOLDOWN_MS = 45000;
    var PERIODIC_REFRESH_MS = 120000;
    var CROSS_TAB_FRESH_MS = 105000;

    function clearPeriodicRefresh() {
      if (periodicTimer) {
        clearTimeout(periodicTimer);
        periodicTimer = null;
      }
    }

    function applyCrossTabSnapshot(accountKey, incoming) {
      if (!accountKey || accountKey !== currentAccountKey) return false;
      if (!incoming || !incoming.groups) return false;
      var currentTs = (quotaSnapshot && typeof quotaSnapshot.updatedAt === 'number') ? quotaSnapshot.updatedAt : 0;
      var incomingTs = (typeof incoming.updatedAt === 'number' && isFinite(incoming.updatedAt)) ? incoming.updatedAt : 0;
      if (incomingTs && currentTs && incomingTs < currentTs) return false;

      var changed = !quotaSnapshot || !areQuotaGroupsEqual(quotaSnapshot.groups, incoming.groups);
      quotaSnapshot = mergeQuotaSnapshots(quotaSnapshot, incoming, true);
      if (incomingTs > lastAutoFetchAt) {
        lastAutoFetchAt = incomingTs;
      }
      hasLiveQuotaInSession = true;
      scheduleNextResetAlarm();
      if (changed) {
        debugLog('收到跨标签页额度同步', { accountKey: accountKey, updatedAt: incomingTs });
      }
      scheduleQuotaUpdate(30);
      return true;
    }

    function broadcastQuotaToPeers(accountKey, snap) {
      if (!broadcastChannel || !isPersistentAccountKey(accountKey) || !snap || !snap.groups) return;
      try {
        broadcastChannel.postMessage({
          type: 'QUOTA_SYNC',
          accountKey: accountKey,
          snapshot: snap
        });
      } catch (_) {}
    }

    function schedulePeriodicRefresh() {
      clearPeriodicRefresh();
      // 2 分钟周期 + 0~3 秒随机抖动，避免多标签页同一毫秒撞车请求
      var jitter = Math.floor(Math.random() * 3000);
      periodicTimer = setTimeout(function () {
        periodicTimer = null;
        schedulePeriodicRefresh();
        if (doc && doc.hidden) return;
        var st = cachedStore ? cachedStore.getState() : null;
        if (st) ensureAccountIdentity(st);

        var targetKey = currentAccountKey;
        var runCheck = function () {
          if (currentAccountKey !== targetKey) return;
          if (shouldSkipCoordinatedFetch(quotaSnapshot, Date.now(), CROSS_TAB_FRESH_MS)) {
            debugLog('2 分钟定时检查跳过：近期已有标签页同步过最新额度', { accountKey: targetKey });
            return;
          }
          triggerRemoteQuotaFetch(true, false);
        };

        if (isPersistentAccountKey(targetKey)) {
          loadStoredQuotaForAccount(targetKey).then(function (stored) {
            if (stored) applyCrossTabSnapshot(targetKey, stored);
            runCheck();
          }, runCheck);
        } else {
          runCheck();
        }
      }, PERIODIC_REFRESH_MS + jitter);
    }

    function debugLog(msg, detail) {
      if (g.__AGY_DEBUG_ENABLED__ && typeof g.__AGY_DEBUG_LOG__ === 'function') {
        g.__AGY_DEBUG_LOG__('quota', msg, detail);
      }
    }

    function clearResetAlarm() {
      if (resetAlarmTimer) {
        clearTimeout(resetAlarmTimer);
        resetAlarmTimer = null;
      }
    }

    function scheduleNextResetAlarm() {
      clearResetAlarm();
      var delay = computeNextResetDelayMs(quotaSnapshot);
      if (delay === null) return;
      debugLog('已设置重置到点单次闹钟', { delaySeconds: Math.round(delay / 1000), accountKey: currentAccountKey });
      var expectedKey = currentAccountKey;
      resetAlarmTimer = setTimeout(function () {
        resetAlarmTimer = null;
        if (currentAccountKey !== expectedKey) return;
        if (doc && doc.hidden) {
          pendingResetRefresh = true;
          return;
        }
        pendingResetRefresh = false;
        triggerRemoteQuotaFetch(true);
      }, delay);
    }

    function parseStoredQuotaMap(raw) {
      if (!raw) return { version: 2, accounts: {} };
      var parsed = raw;
      if (typeof raw === 'string') {
        try {
          parsed = JSON.parse(raw);
        } catch (_) {
          return { version: 2, accounts: {} };
        }
      }
      if (parsed && typeof parsed === 'object' && parsed.version === 2 &&
          parsed.accounts && typeof parsed.accounts === 'object' && !Array.isArray(parsed.accounts)) {
        return parsed;
      }
      return { version: 2, accounts: {} };
    }

    function loadStoredQuotaMap() {
      try {
        if (typeof GM_getValue === 'function') {
          var raw = GM_getValue(QUOTA_STORAGE_KEY, null);
          if (raw && typeof raw.then === 'function') {
            return raw.then(parseStoredQuotaMap, function () { return { version: 2, accounts: {} }; });
          }
          return Promise.resolve(parseStoredQuotaMap(raw));
        }
      } catch (_) {}
      try {
        if (typeof localStorage !== 'undefined') {
          return Promise.resolve(parseStoredQuotaMap(localStorage.getItem(QUOTA_STORAGE_KEY)));
        }
      } catch (_) {}
      return Promise.resolve({ version: 2, accounts: {} });
    }

    function loadStoredQuotaForAccount(accountKey) {
      if (!accountKey) return Promise.resolve(null);
      return loadStoredQuotaMap().then(function (mapObj) {
        var snap = mapObj && mapObj.accounts ? mapObj.accounts[accountKey] : null;
        return (snap && typeof snap === 'object' && snap.groups) ? snap : null;
      });
    }

    function saveStoredQuotaForAccount(accountKey, snap) {
      // 仅在拿到真实邮箱指纹后持久化，避免 /u/N 槽位错位串号
      if (!isPersistentAccountKey(accountKey) || !snap || !snap.groups) return;
      if (persistTimer) clearTimeout(persistTimer);
      persistTimer = setTimeout(function () {
        persistTimer = null;
        loadStoredQuotaMap().then(function (mapObj) {
          var accounts = (mapObj && mapObj.accounts) ? mapObj.accounts : {};
          var existing = accounts[accountKey];
          if (existing && (existing.updatedAt || 0) > (snap.updatedAt || 0)) {
            return;
          }
          accounts[accountKey] = snap;

          var keys = Object.keys(accounts);
          if (keys.length > MAX_QUOTA_ACCOUNT_CACHE) {
            keys.sort(function (a, b) {
              var ta = (accounts[a] && accounts[a].updatedAt) || 0;
              var tb = (accounts[b] && accounts[b].updatedAt) || 0;
              return tb - ta;
            });
            for (var i = MAX_QUOTA_ACCOUNT_CACHE; i < keys.length; i++) {
              delete accounts[keys[i]];
            }
          }

          var payload = JSON.stringify({ version: 2, accounts: accounts });
          broadcastQuotaToPeers(accountKey, snap);
          try {
            if (typeof GM_setValue === 'function') {
              var res = GM_setValue(QUOTA_STORAGE_KEY, payload);
              if (res && typeof res.then === 'function') res.catch(function () {});
              return;
            }
          } catch (_) {}
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem(QUOTA_STORAGE_KEY, payload);
            }
          } catch (_) {}
        });
      }, 200);
    }

    function ensureAccountIdentity(state) {
      var nextKey = resolveQuotaAccountKey(state, doc);
      var nextEpoch = resolveAuthSessionEpoch(state);
      var keyChanged = nextKey !== currentAccountKey;
      var epochChanged = !!(nextEpoch && lastAuthEpoch && nextEpoch !== lastAuthEpoch);

      if (!lastAuthEpoch && nextEpoch) {
        lastAuthEpoch = nextEpoch;
      }
      if (!keyChanged && !epochChanged) return false;

      currentAccountKey = nextKey;
      if (nextEpoch) lastAuthEpoch = nextEpoch;
      debugLog('检测到账号切换，已清空旧账号配额并触发强刷', { accountKey: currentAccountKey, authEpoch: lastAuthEpoch });

      // 账号变化时立即丢弃旧账号内存配额，避免新账号短暂展示或滞留旧账号额度
      clearResetAlarm();
      pendingResetRefresh = false;
      quotaSnapshot = null;
      hasLiveQuotaInSession = false;
      lastParsedQuotaDataRef = null;
      cachedRetrieveFn = null;
      lastAutoFetchAt = 0;

      var targetKey = currentAccountKey;
      var targetEpoch = lastAuthEpoch;
      if (isPersistentAccountKey(targetKey)) {
        loadStoredQuotaForAccount(targetKey).then(function (stored) {
          if (currentAccountKey !== targetKey || lastAuthEpoch !== targetEpoch) return;
          if (stored && !hasLiveQuotaInSession) {
            quotaSnapshot = stored;
            scheduleNextResetAlarm();
            scheduleQuotaUpdate(30);
          }
        });
      }

      // 账号变更后强制拉取一次最新额度
      setTimeout(function () {
        if (currentAccountKey === targetKey) {
          triggerRemoteQuotaFetch(true, true);
        }
      }, 150);

      return true;
    }

    function findReduxStore() {
      if (!cachedStore && g.__AGY_REDUX_STORE__ && typeof g.__AGY_REDUX_STORE__.getState === 'function') {
        cachedStore = g.__AGY_REDUX_STORE__;
      }
      if (!cachedStore || typeof cachedStore.getState !== 'function') {
        var candidates = [
          doc.querySelector('[data-testid="model-selector-trigger"]'),
          doc.querySelector('[data-testid="conversation-view"]'),
          doc.querySelector('[data-testid="conversation-list-sidebar"]'),
          doc.querySelector('[data-agent-composer-root]')
        ];
        for (var i = 0; i < candidates.length; i++) {
          var el = candidates[i];
          if (!el) continue;
          var keys;
          try { keys = Object.keys(el); } catch (_) { continue; }
          var fiberKey = null;
          for (var k = 0; k < keys.length; k++) {
            if (keys[k].indexOf('__reactFiber') === 0) {
              fiberKey = keys[k];
              break;
            }
          }
          if (!fiberKey) continue;
          var fiber = el[fiberKey];
          var guard = 0;
          while (fiber && guard++ < 600) {
            var props = fiber.memoizedProps;
            if (props) {
              if (!cachedStore && props.value && props.value.store && typeof props.value.store.getState === 'function') {
                cachedStore = props.value.store;
              } else if (!cachedStore && props.store && typeof props.store.getState === 'function') {
                cachedStore = props.store;
              }
              if (!cachedRetrieveFn && props.value && typeof props.value === 'object') {
                var ccs = props.value.core && props.value.core.cloudCodeService;
                if (ccs && typeof ccs.retrieveUserQuotaSummary === 'function') {
                  cachedRetrieveFn = ccs.retrieveUserQuotaSummary.bind(ccs);
                } else if (typeof props.value.retrieveUserQuotaSummary === 'function') {
                  cachedRetrieveFn = props.value.retrieveUserQuotaSummary.bind(props.value);
                }
              }
            }
            if (cachedStore && cachedRetrieveFn) break;
            fiber = fiber.return;
          }
          if (cachedStore) {
            g.__AGY_REDUX_STORE__ = cachedStore;
            break;
          }
        }
      }

      if (cachedStore && !storeUnsub && typeof cachedStore.subscribe === 'function') {
        try {
          var lastQuotaRef = null;
          var lastUserStatusRef = null;
          var lastAuthStateRef = null;
          var lastModelSelRef = null;
          var lastSummariesRef = null;
          storeUnsub = cachedStore.subscribe(function () {
            var st = cachedStore.getState();
            if (!st) return;
            var quotaChanged = st.modelQuotaApi !== lastQuotaRef;
            var userChanged = st.userStatus !== lastUserStatusRef;
            var authChanged = st.authState !== lastAuthStateRef;
            var modelChanged = st.modelSelection !== lastModelSelRef;
            var summariesChanged = st.trajectorySummaries !== lastSummariesRef;

            if (!quotaChanged && !userChanged && !authChanged && !modelChanged && !summariesChanged) {
              return;
            }
            lastQuotaRef = st.modelQuotaApi;
            lastUserStatusRef = st.userStatus;
            lastAuthStateRef = st.authState;
            lastModelSelRef = st.modelSelection;
            lastSummariesRef = st.trajectorySummaries;

            if (userChanged || authChanged) {
              if (ensureAccountIdentity(st)) {
                scheduleQuotaUpdate(50);
                return;
              }
            }
            if (quotaChanged || modelChanged) {
              scheduleQuotaUpdate(modelChanged ? 60 : 200);
            }
            // 对话活动更新后按 45 秒节流强制刷新一次额度（不聊天时不发任何请求）
            if (summariesChanged && !doc.hidden && Date.now() - lastAutoFetchAt >= ACTIVITY_FETCH_COOLDOWN_MS) {
              triggerRemoteQuotaFetch(true, false);
            }
          });
        } catch (_) {}
      }
      return cachedStore;
    }

    function findRetrieveQuotaFn() {
      if (typeof cachedRetrieveFn === 'function') return cachedRetrieveFn;

      var store = findReduxStore();
      if (typeof cachedRetrieveFn === 'function') return cachedRetrieveFn;

      var st = store ? store.getState() : null;
      var queries = st && st.modelQuotaApi && st.modelQuotaApi.queries;
      if (queries && typeof queries === 'object') {
        var qKeys = Object.keys(queries);
        for (var q = 0; q < qKeys.length; q++) {
          var origFn = queries[qKeys[q]] && queries[qKeys[q]].originalArgs && queries[qKeys[q]].originalArgs.retrieveUserQuotaSummary;
          if (typeof origFn === 'function') {
            cachedRetrieveFn = origFn;
            return cachedRetrieveFn;
          }
        }
      }

      var candidates = [
        doc.querySelector('[data-testid="model-selector-trigger"]'),
        doc.querySelector('[data-testid="conversation-view"]'),
        doc.querySelector('[data-testid="conversation-list-sidebar"]'),
        doc.querySelector('[data-agent-composer-root]')
      ];
      for (var i = 0; i < candidates.length; i++) {
        var el = candidates[i];
        if (!el) continue;
        var keys;
        try { keys = Object.keys(el); } catch (_) { continue; }
        var fiberKey = null;
        for (var k = 0; k < keys.length; k++) {
          if (keys[k].indexOf('__reactFiber') === 0) {
            fiberKey = keys[k];
            break;
          }
        }
        if (!fiberKey) continue;
        var fiber = el[fiberKey];
        var guard = 0;
        while (fiber && guard++ < 800) {
          var props = fiber.memoizedProps;
          if (props && props.value && typeof props.value === 'object') {
            var ccs = props.value.core && props.value.core.cloudCodeService;
            if (ccs && typeof ccs.retrieveUserQuotaSummary === 'function') {
              cachedRetrieveFn = ccs.retrieveUserQuotaSummary.bind(ccs);
              return cachedRetrieveFn;
            }
            if (typeof props.value.retrieveUserQuotaSummary === 'function') {
              cachedRetrieveFn = props.value.retrieveUserQuotaSummary.bind(props.value);
              return cachedRetrieveFn;
            }
          }
          fiber = fiber.return;
        }
      }

      return null;
    }

    function triggerRemoteQuotaFetch(forceRefresh, bypassCooldown) {
      if (quotaFetchInFlight) return Promise.resolve(false);
      var now = Date.now();
      var ignoreCooldown = typeof bypassCooldown === 'boolean' ? bypassCooldown : !!forceRefresh;
      if (!ignoreCooldown && lastAutoFetchAt && (now - lastAutoFetchAt < AUTO_FETCH_COOLDOWN_MS)) {
        return Promise.resolve(false);
      }
      var fn = findRetrieveQuotaFn();
      if (typeof fn !== 'function') return Promise.resolve(false);

      var store = findReduxStore();
      if (store) {
        try { ensureAccountIdentity(store.getState()); } catch (_) {}
      }

      var reqAccountKey = currentAccountKey;
      var reqAuthEpoch = lastAuthEpoch;
      var startedAt = Date.now();
      quotaFetchInFlight = true;
      lastAutoFetchAt = now;
      // 统一向服务端传 forceRefresh=true，避免命中服务端旧缓存导致偶发跳回 100%
      var rpcForce = forceRefresh !== false;
      debugLog('发起远端额度拉取', { forceRefresh: rpcForce, bypassCooldown: ignoreCooldown, accountKey: reqAccountKey });
      return Promise.resolve().then(function () {
        return fn(rpcForce);
      }).then(function (res) {
        quotaFetchInFlight = false;
        // 防止切换账号后，上一个账号的慢响应覆盖新账号配额
        if (reqAccountKey !== currentAccountKey || (reqAuthEpoch && lastAuthEpoch && reqAuthEpoch !== lastAuthEpoch)) {
          debugLog('丢弃过期的旧账号响应', { reqAccountKey: reqAccountKey, currentAccountKey: currentAccountKey });
          return false;
        }
        var respGroups = (res && res.response && Array.isArray(res.response.groups))
          ? res.response.groups
          : (res && Array.isArray(res.groups) ? res.groups : null);
        if (respGroups) {
          var snap = parseOfficialQuotaGroups(respGroups, 'cloudCodeService');
          if (snap) {
            hasLiveQuotaInSession = true;
            quotaSnapshot = mergeQuotaSnapshots(quotaSnapshot, snap, true);
            scheduleNextResetAlarm();
            saveStoredQuotaForAccount(currentAccountKey, quotaSnapshot);
            renderQuotaBadges();
            debugLog('远端额度同步成功', { elapsedMs: Date.now() - startedAt, groups: quotaSnapshot.groups });
            return true;
          }
        }
        debugLog('远端额度响应为空或无有效分组', { elapsedMs: Date.now() - startedAt });
        return false;
      }, function (err) {
        quotaFetchInFlight = false;
        debugLog('远端额度拉取失败', { elapsedMs: Date.now() - startedAt, error: err && err.message ? err.message : String(err || '') });
        return false;
      });
    }

    function syncQuotaData() {
      var changed = false;
      var store = findReduxStore();
      var state = null;
      if (store) {
        try { state = store.getState(); } catch (_) { state = null; }
      }
      if (ensureAccountIdentity(state)) {
        changed = true;
      }

      // 1. 优先从已打开的原生 [data-testid="model-quota-panel"] DOM 精确读取
      var panels = doc.querySelectorAll('[data-testid="model-quota-panel"]');
      for (var i = 0; i < panels.length; i++) {
        var fromDom = parseQuotaPanelDom(panels[i]);
        if (fromDom) {
          hasLiveQuotaInSession = true;
          var merged = mergeQuotaSnapshots(quotaSnapshot, fromDom, true);
          if (!quotaSnapshot || !areQuotaGroupsEqual(quotaSnapshot.groups, merged.groups)) {
            changed = true;
            quotaSnapshot = merged;
            scheduleNextResetAlarm();
            saveStoredQuotaForAccount(currentAccountKey, quotaSnapshot);
          } else {
            quotaSnapshot.updatedAt = merged.updatedAt;
            if (!resetAlarmTimer) scheduleNextResetAlarm();
          }
        }
      }

      // 2. 从 Redux Store 同步（严格校验时间戳，防止旧的 modelQuotaApi 缓存倒灌覆盖较新的拉取结果）
      if (state) {
        var quotaApiRef = state.modelQuotaApi || null;
        if (!quotaApiRef || quotaApiRef !== lastParsedQuotaDataRef) {
          lastParsedQuotaDataRef = quotaApiRef;
          try {
            var fromRedux = extractQuotaFromReduxState(state);
            if (fromRedux) {
              var isOfficial = fromRedux.source === 'modelQuotaApi';
              var currentUpdatedAt = (quotaSnapshot && typeof quotaSnapshot.updatedAt === 'number') ? quotaSnapshot.updatedAt : 0;
              var incomingUpdatedAt = (typeof fromRedux.updatedAt === 'number') ? fromRedux.updatedAt : 0;
              if (!hasLiveQuotaInSession || !currentUpdatedAt || incomingUpdatedAt >= currentUpdatedAt) {
                if (isOfficial) hasLiveQuotaInSession = true;
                var mergedRedux = mergeQuotaSnapshots(quotaSnapshot, fromRedux, isOfficial);
                if (!quotaSnapshot || !areQuotaGroupsEqual(quotaSnapshot.groups, mergedRedux.groups)) {
                  changed = true;
                  quotaSnapshot = mergedRedux;
                  scheduleNextResetAlarm();
                  saveStoredQuotaForAccount(currentAccountKey, quotaSnapshot);
                } else if (!resetAlarmTimer) {
                  scheduleNextResetAlarm();
                }
              }
            }
          } catch (_) {}
        }
      }

      return changed;
    }

    function closeQuotaPopover(returnFocus) {
      if (activePopover && activePopover.parentNode) {
        activePopover.parentNode.removeChild(activePopover);
      }
      if (activeBadge) {
        activeBadge.setAttribute('aria-expanded', 'false');
        if (returnFocus && typeof activeBadge.focus === 'function') {
          try { activeBadge.focus(); } catch (_) {}
        }
      }
      activePopover = null;
      activeBadge = null;
      doc.removeEventListener('pointerdown', handleOutsidePointerDown, true);
      doc.removeEventListener('keydown', handlePopoverKeyDown, true);
      if (typeof g.removeEventListener === 'function') {
        g.removeEventListener('resize', positionActivePopover);
      }
    }

    function handleOutsidePointerDown(ev) {
      if (!activePopover) return;
      var target = ev.target;
      if (activePopover.contains(target)) return;
      if (activeBadge && activeBadge.contains(target)) return;
      closeQuotaPopover(false);
    }

    function handlePopoverKeyDown(ev) {
      if (!activePopover) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        closeQuotaPopover(true);
      }
    }

    function positionActivePopover() {
      if (!activePopover || !activeBadge || !activeBadge.isConnected) {
        closeQuotaPopover(false);
        return;
      }
      var rect = activeBadge.getBoundingClientRect();
      var vw = g.innerWidth || (doc.documentElement && doc.documentElement.clientWidth) || 360;
      var vh = g.innerHeight || (doc.documentElement && doc.documentElement.clientHeight) || 640;
      var popWidth = Math.min(324, Math.max(264, vw - 16));
      var left = Math.max(8, Math.min(rect.left, vw - popWidth - 8));
      var bottom = Math.max(8, vh - rect.top + 10);
      activePopover.style.width = popWidth + 'px';
      activePopover.style.left = left + 'px';
      activePopover.style.bottom = bottom + 'px';
      activePopover.style.maxHeight = Math.max(200, Math.min(460, rect.top - 16)) + 'px';
    }

    function createQuotaSvg(size, pathD) {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = doc.createElementNS(ns, 'svg');
      svg.setAttribute('width', String(size));
      svg.setAttribute('height', String(size));
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.flexShrink = '0';
      var paths = Array.isArray(pathD) ? pathD : [pathD];
      for (var i = 0; i < paths.length; i++) {
        var p = doc.createElementNS(ns, 'path');
        p.setAttribute('d', paths[i]);
        svg.appendChild(p);
      }
      return svg;
    }

    function getQuotaBarGradient(color) {
      if (color === '#ef4444') return 'linear-gradient(90deg, #f87171 0%, #ef4444 100%)';
      if (color === '#f59e0b') return 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)';
      if (color === '#10b981') return 'linear-gradient(90deg, #34d399 0%, #10b981 100%)';
      return 'linear-gradient(90deg, #a1a1aa 0%, #71717a 100%)';
    }

    function getQuotaTintBg(color) {
      if (color === '#ef4444') return 'rgba(239, 68, 68, 0.12)';
      if (color === '#f59e0b') return 'rgba(245, 158, 11, 0.13)';
      if (color === '#10b981') return 'rgba(16, 185, 129, 0.12)';
      return 'rgba(128, 128, 128, 0.12)';
    }

    function buildLimitBarRow(title, limitObj, limitKind) {
      var row = doc.createElement('div');
      row.setAttribute('data-agy-quota-row', '1');

      var topLine = doc.createElement('div');
      topLine.setAttribute('data-agy-quota-row-top', '1');

      var nameEl = doc.createElement('span');
      nameEl.setAttribute('data-agy-quota-row-label', '1');
      nameEl.textContent = title;
      topLine.appendChild(nameEl);

      var valEl = doc.createElement('span');
      valEl.setAttribute('data-agy-quota-pct', '1');
      var color = getQuotaLevelColor(limitObj ? limitObj.remaining : null, limitKind);
      if (limitObj && typeof limitObj.remaining === 'number') {
        valEl.style.color = color;
        valEl.style.backgroundColor = getQuotaTintBg(color);
        valEl.textContent = limitObj.remaining + '%';
      } else {
        valEl.style.color = 'var(--muted-foreground, #71717a)';
        valEl.style.opacity = '0.6';
        valEl.textContent = '--';
      }
      topLine.appendChild(valEl);
      row.appendChild(topLine);

      var track = doc.createElement('div');
      track.setAttribute('data-agy-quota-track', '1');
      var fill = doc.createElement('div');
      fill.setAttribute('data-agy-quota-fill', '1');
      var pct = (limitObj && typeof limitObj.remaining === 'number') ? limitObj.remaining : 0;
      fill.style.width = (pct > 0 && pct < 3 ? 3 : pct) + '%';
      fill.style.background = getQuotaBarGradient(color);
      track.appendChild(fill);
      row.appendChild(track);

      var resetLabel = formatLimitResetLabel(limitObj);
      if (resetLabel) {
        var resetEl = doc.createElement('div');
        resetEl.setAttribute('data-agy-quota-reset', '1');
        resetEl.appendChild(createQuotaSvg(11, ['M12 6v6l4 2', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z']));
        var resetTxt = doc.createElement('span');
        resetTxt.textContent = resetLabel;
        resetEl.appendChild(resetTxt);
        row.appendChild(resetEl);
      }

      return row;
    }

    function renderPopoverContent(popover, currentGroupKey, currentModelName) {
      popover.textContent = '';

      var header = doc.createElement('div');
      header.setAttribute('data-agy-quota-header', '1');
      var titleWrap = doc.createElement('span');
      titleWrap.setAttribute('data-agy-quota-title-wrap', '1');
      titleWrap.appendChild(createQuotaSvg(14, ['M12 14l4-4', 'M3.34 19a10 10 0 1 1 17.32 0']));
      var titleEl = doc.createElement('span');
      titleEl.textContent = '模型用量';
      titleWrap.appendChild(titleEl);
      header.appendChild(titleWrap);

      if (currentModelName) {
        var modelTag = doc.createElement('span');
        modelTag.setAttribute('data-agy-quota-model-pill', '1');
        modelTag.title = currentModelName;
        modelTag.textContent = currentModelName;
        header.appendChild(modelTag);
      }
      popover.appendChild(header);

      var body = doc.createElement('div');
      body.setAttribute('data-agy-quota-body', '1');

      var hasAnyData = !!(quotaSnapshot && quotaSnapshot.groups && (quotaSnapshot.groups.gemini || quotaSnapshot.groups.claudeGpt));
      if (!hasAnyData) {
        var empty = doc.createElement('div');
        empty.style.padding = '16px 12px';
        empty.style.textAlign = 'center';
        empty.style.fontSize = '12px';
        empty.style.color = 'var(--muted-foreground, #71717a)';
        empty.style.lineHeight = '1.55';
        empty.textContent = '暂未同步到用量数据，点击下方「刷新」或打开一次原生「用量」菜单即可同步。';
        body.appendChild(empty);
      } else {
        var order = currentGroupKey === 'claudeGpt' ? ['claudeGpt', 'gemini'] : ['gemini', 'claudeGpt'];
        for (var i = 0; i < order.length; i++) {
          var gk = order[i];
          var gData = quotaSnapshot.groups[gk];
          if (!gData) continue;
          var isCurrentGroup = gk === currentGroupKey;
          var section = doc.createElement('div');
          section.setAttribute('data-agy-quota-group', gk);
          if (isCurrentGroup) section.setAttribute('data-active', 'true');

          var secHead = doc.createElement('div');
          secHead.setAttribute('data-agy-quota-group-head', '1');

          var secNameWrap = doc.createElement('span');
          secNameWrap.setAttribute('data-agy-quota-group-name', '1');
          var groupAccent = gk === 'gemini' ? '#3b82f6' : '#a855f7';
          secNameWrap.appendChild(makeMiniDot(groupAccent, false));
          var secTitle = doc.createElement('span');
          secTitle.textContent = gData.label || getQuotaGroupDisplayName(gk);
          secNameWrap.appendChild(secTitle);
          secHead.appendChild(secNameWrap);

          if (isCurrentGroup) {
            var activeTag = doc.createElement('span');
            activeTag.setAttribute('data-agy-quota-active-pill', '1');
            activeTag.appendChild(makeMiniDot('#10b981', false));
            var activeTxt = doc.createElement('span');
            activeTxt.textContent = '当前使用';
            activeTag.appendChild(activeTxt);
            secHead.appendChild(activeTag);
          }
          section.appendChild(secHead);

          section.appendChild(buildLimitBarRow('5 小时限额', gData.fiveHour, 'fiveHour'));
          section.appendChild(buildLimitBarRow('周限额', gData.weekly, 'weekly'));
          body.appendChild(section);
        }
      }
      popover.appendChild(body);

      var footer = doc.createElement('div');
      footer.setAttribute('data-agy-quota-footer', '1');

      var syncWrap = doc.createElement('span');
      syncWrap.setAttribute('data-agy-quota-sync-wrap', '1');
      syncWrap.appendChild(makeMiniDot(hasAnyData ? '#10b981' : '#71717a', false));
      var ageTextEl = doc.createElement('span');
      var age = quotaSnapshot ? formatAgeText(quotaSnapshot.updatedAt) : '';
      ageTextEl.textContent = age || '等待同步用量';
      syncWrap.appendChild(ageTextEl);
      footer.appendChild(syncWrap);

      var refreshBtn = doc.createElement('button');
      refreshBtn.type = 'button';
      refreshBtn.setAttribute('data-agy-quota-refresh', '1');
      refreshBtn.setAttribute('data-loading', quotaFetchInFlight ? 'true' : 'false');
      refreshBtn.disabled = quotaFetchInFlight;
      refreshBtn.appendChild(createQuotaSvg(12, ['M21 12a9 9 0 1 1-2.64-6.36', 'M21 3v6h-6']));
      var refreshTxt = doc.createElement('span');
      refreshTxt.textContent = quotaFetchInFlight ? '刷新中' : '刷新';
      refreshBtn.appendChild(refreshTxt);
      refreshBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        refreshBtn.setAttribute('data-loading', 'true');
        refreshTxt.textContent = '刷新中';
        refreshBtn.disabled = true;
        triggerRemoteQuotaFetch(true).then(function () {
          if (activePopover === popover) {
            renderPopoverContent(popover, currentGroupKey, currentModelName);
          }
        });
      });
      footer.appendChild(refreshBtn);
      popover.appendChild(footer);
    }

    function openQuotaPopover(badge) {
      if (activePopover && activeBadge === badge) {
        closeQuotaPopover(false);
        return;
      }
      closeQuotaPopover(false);
      syncQuotaData();

      var currentGroupKey = badge.getAttribute('data-quota-group') || 'gemini';
      var currentModelName = badge.getAttribute('data-model-name') || '';

      activeBadge = badge;
      badge.setAttribute('aria-expanded', 'true');

      var popover = doc.createElement('div');
      popover.setAttribute('data-testid', QUOTA_POPOVER_TEST_ID);
      popover.setAttribute('role', 'dialog');
      popover.setAttribute('aria-label', '模型用量详情');
      popover.setAttribute('translate', 'no');
      popover.className = 'notranslate';

      renderPopoverContent(popover, currentGroupKey, currentModelName);
      doc.body.appendChild(popover);
      activePopover = popover;
      positionActivePopover();

      doc.addEventListener('pointerdown', handleOutsidePointerDown, true);
      doc.addEventListener('keydown', handlePopoverKeyDown, true);
      if (typeof g.addEventListener === 'function') {
        g.addEventListener('resize', positionActivePopover);
      }
    }

    function makeMiniDot(color, withHalo) {
      var dot = doc.createElement('span');
      dot.style.display = 'inline-block';
      dot.style.width = '6px';
      dot.style.height = '6px';
      dot.style.borderRadius = '9999px';
      dot.style.flexShrink = '0';
      dot.style.backgroundColor = color;
      if (withHalo !== false && color === '#ef4444') {
        dot.style.boxShadow = '0 0 0 2.5px rgba(239, 68, 68, 0.22)';
      }
      return dot;
    }

    function ensureQuotaBadge(composer, modelBtn) {
      var existing = composer.querySelector('[data-testid="' + QUOTA_BADGE_TEST_ID + '"]');
      var leftGroup = composer.firstElementChild;
      if (!leftGroup || !leftGroup.contains(modelBtn)) {
        leftGroup = modelBtn.parentElement;
      }

      var branchBadge = composer.querySelector('[data-testid="agy-branch-badge"]');
      var anchor = (branchBadge && branchBadge.parentElement === leftGroup) ? branchBadge : modelBtn;
      while (anchor && anchor.parentElement && anchor.parentElement !== leftGroup) {
        anchor = anchor.parentElement;
      }
      if (!anchor || !anchor.parentElement) return existing;

      if (!existing) {
        existing = doc.createElement('button');
        existing.type = 'button';
        existing.setAttribute('data-testid', QUOTA_BADGE_TEST_ID);
        existing.setAttribute('translate', 'no');
        existing.setAttribute('data-no-drag', '');
        existing.setAttribute('aria-haspopup', 'dialog');
        existing.setAttribute('aria-expanded', 'false');
        existing.className = 'notranslate inline-flex items-center h-7 pointer-coarse:h-9 gap-1.5 rounded-full px-2 text-xs text-muted-foreground hover:text-secondary-foreground hover:bg-secondary transition-colors select-none outline-none cursor-pointer shrink-0 tabular-nums ml-0.5';

        existing.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openQuotaPopover(existing);
        });
      }

      if (anchor.nextElementSibling !== existing) {
        anchor.insertAdjacentElement('afterend', existing);
      }
      return existing;
    }

    function renderQuotaBadges() {
      syncQuotaData();

      var composers = doc.querySelectorAll('[data-agent-composer-root]');
      for (var i = 0; i < composers.length; i++) {
        var composer = composers[i];
        var modelBtn = composer.querySelector('[data-testid="model-selector-trigger"]');
        if (!modelBtn) continue;

        var badge = ensureQuotaBadge(composer, modelBtn);
        if (!badge) continue;

        var modelInfo = detectCurrentModelInfo(composer);
        var groupKey = modelInfo.groupKey;
        // 严禁跨分组顶替显示（避免 Gemini 数据缺失时错用 Claude & GPT 的 100% 冒充）
        var groupData = quotaSnapshot && quotaSnapshot.groups ? quotaSnapshot.groups[groupKey] : null;

        badge.setAttribute('data-quota-group', groupKey);
        badge.setAttribute('data-model-name', modelInfo.modelName || '');

        var fivePct = groupData && groupData.fiveHour ? groupData.fiveHour.remaining : null;
        var weekPct = groupData && groupData.weekly ? groupData.weekly.remaining : null;
        var renderKey = groupKey + '|' + String(fivePct) + '|' + String(weekPct);

        if (badge._agyRenderKey !== renderKey) {
          badge._agyRenderKey = renderKey;
          badge.textContent = '';

          if (fivePct === null && weekPct === null) {
            var placeholder = doc.createElement('span');
            placeholder.textContent = '用量 --';
            badge.appendChild(placeholder);
          } else {
            if (fivePct !== null) {
              var fiveColor = getQuotaLevelColor(fivePct, 'fiveHour');
              var fiveWrap = doc.createElement('span');
              fiveWrap.style.display = 'inline-flex';
              fiveWrap.style.alignItems = 'center';
              fiveWrap.style.gap = '4px';
              fiveWrap.appendChild(makeMiniDot(fiveColor));
              var fiveTxt = doc.createElement('span');
              fiveTxt.textContent = '5h ' + fivePct + '%';
              if (fiveColor !== '#10b981') {
                fiveTxt.style.color = fiveColor;
                if (fiveColor === '#ef4444') fiveTxt.style.fontWeight = '600';
              }
              fiveWrap.appendChild(fiveTxt);
              badge.appendChild(fiveWrap);
            }

            if (fivePct !== null && weekPct !== null) {
              var sep = doc.createElement('span');
              sep.style.opacity = '0.45';
              sep.textContent = '·';
              badge.appendChild(sep);
            }

            if (weekPct !== null) {
              var weekColor = getQuotaLevelColor(weekPct, 'weekly');
              var weekWrap = doc.createElement('span');
              weekWrap.style.display = 'inline-flex';
              weekWrap.style.alignItems = 'center';
              weekWrap.style.gap = '4px';
              weekWrap.appendChild(makeMiniDot(weekColor));
              var weekTxt = doc.createElement('span');
              weekTxt.textContent = '周 ' + weekPct + '%';
              if (weekColor !== '#10b981') {
                weekTxt.style.color = weekColor;
                if (weekColor === '#ef4444') weekTxt.style.fontWeight = '600';
              }
              weekWrap.appendChild(weekTxt);
              badge.appendChild(weekWrap);
            }
          }
        }

        var tipLines = [(groupData && groupData.label) || getQuotaGroupDisplayName(groupKey)];
        if (fivePct !== null) {
          var fiveReset = formatLimitResetLabel(groupData.fiveHour);
          tipLines.push('5 小时限额：剩余 ' + fivePct + '%' + (fiveReset ? ('（' + fiveReset + '）') : ''));
        }
        if (weekPct !== null) {
          var weekReset = formatLimitResetLabel(groupData.weekly);
          tipLines.push('周限额：剩余 ' + weekPct + '%' + (weekReset ? ('（' + weekReset + '）') : ''));
        }
        if (fivePct === null && weekPct === null) {
          tipLines.push('请先在菜单中打开一次「用量」面板同步数据');
        } else {
          var age = quotaSnapshot ? formatAgeText(quotaSnapshot.updatedAt) : '';
          if (age) tipLines.push(age + '（点击查看全部模型用量）');
        }
        var tip = tipLines.join('\n');
        if (badge.getAttribute('title') !== tip) {
          badge.setAttribute('title', tip);
          badge.setAttribute('aria-label', tipLines.slice(0, 3).join('，'));
        }

        if (activeBadge === badge && activePopover) {
          renderPopoverContent(activePopover, groupKey, modelInfo.modelName || '');
        }
      }
    }

    function scheduleQuotaUpdate(delayMs) {
      if (updateTimer) clearTimeout(updateTimer);
      updateTimer = setTimeout(function () {
        updateTimer = null;
        try { renderQuotaBadges(); } catch (_) {}
      }, typeof delayMs === 'number' ? delayMs : 150);
    }

    function isOwnQuotaNode(n) {
      if (!n || n.nodeType !== 1 || !n.getAttribute) return false;
      var tid = n.getAttribute('data-testid');
      return tid === QUOTA_BADGE_TEST_ID || tid === QUOTA_POPOVER_TEST_ID;
    }

    function handleDomMutations(mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type !== 'childList' || !m.addedNodes || m.addedNodes.length === 0) continue;
        var tgt = m.target;
        if (tgt && tgt.nodeType === 1 && tgt.closest &&
            (tgt.closest('[data-testid="model-quota-panel"]') ||
             tgt.closest('[data-testid="model-selector-trigger"]'))) {
          scheduleQuotaUpdate(80);
          return;
        }
        for (var j = 0; j < m.addedNodes.length; j++) {
          var added = m.addedNodes[j];
          if (!added || added.nodeType !== 1 || isOwnQuotaNode(added)) continue;
          if ((added.getAttribute && added.getAttribute('data-testid') === 'model-quota-panel') ||
              (added.querySelector && (added.querySelector('[data-testid="model-quota-panel"]') ||
                added.querySelector('[data-testid="model-selector-trigger"]')))) {
            scheduleQuotaUpdate(80);
            return;
          }
        }
      }
    }

    function startQuotaObserver() {
      if (!doc.body) return;
      if (!domBusUnsub) {
        var bus = typeof getSharedDomBus === 'function' ? getSharedDomBus(g) : g.__AGY_DOM_BUS__;
        if (bus && typeof bus.subscribe === 'function') {
          domBusUnsub = bus.subscribe(handleDomMutations);
        } else {
          var MO = g.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
          if (MO) {
            var fallbackObs = new MO(handleDomMutations);
            try {
              fallbackObs.observe(doc.body, { childList: true, subtree: true });
              domBusUnsub = function () { fallbackObs.disconnect(); };
            } catch (_) {}
          }
        }
      }

      if (typeof GM_addValueChangeListener === 'function' && gmValueListenerId === null) {
        try {
          gmValueListenerId = GM_addValueChangeListener(QUOTA_STORAGE_KEY, function (_name, _oldVal, newVal, remote) {
            if (remote === false || !newVal) return;
            var mapObj = parseStoredQuotaMap(newVal);
            var incoming = mapObj && mapObj.accounts ? mapObj.accounts[currentAccountKey] : null;
            if (incoming) applyCrossTabSnapshot(currentAccountKey, incoming);
          });
        } catch (_) {}
      }

      if (typeof BroadcastChannel === 'function' && !broadcastChannel) {
        try {
          broadcastChannel = new BroadcastChannel('agy_remote_zh_quota_bus');
          broadcastChannel.onmessage = function (ev) {
            var data = ev && ev.data;
            if (data && data.type === 'QUOTA_SYNC' && data.accountKey && data.snapshot) {
              applyCrossTabSnapshot(data.accountKey, data.snapshot);
            }
          };
        } catch (_) {
          broadcastChannel = null;
        }
      }

      if (typeof g.addEventListener === 'function') {
        g.addEventListener('storage', function (ev) {
          if (ev && ev.key === QUOTA_STORAGE_KEY && ev.newValue) {
            var mapObj = parseStoredQuotaMap(ev.newValue);
            var incoming = mapObj && mapObj.accounts ? mapObj.accounts[currentAccountKey] : null;
            if (incoming) applyCrossTabSnapshot(currentAccountKey, incoming);
          }
        });
        g.addEventListener('popstate', function () {
          scheduleQuotaUpdate(80);
        });
        g.addEventListener('pagehide', function () {
          clearResetAlarm();
          clearPeriodicRefresh();
          if (broadcastChannel) {
            try { broadcastChannel.close(); } catch (_) {}
            broadcastChannel = null;
          }
        });
      }
      if (typeof doc.addEventListener === 'function') {
        doc.addEventListener('visibilitychange', function () {
          if (!doc.hidden) {
            var st = cachedStore ? cachedStore.getState() : null;
            ensureAccountIdentity(st);
            var forceForReset = pendingResetRefresh;
            pendingResetRefresh = false;
            var targetKey = currentAccountKey;
            var afterLoad = function () {
              if (currentAccountKey !== targetKey) return;
              scheduleQuotaUpdate(120);
              if (forceForReset || !shouldSkipCoordinatedFetch(quotaSnapshot, Date.now(), AUTO_FETCH_COOLDOWN_MS)) {
                triggerRemoteQuotaFetch(true, forceForReset);
              }
            };
            if (isPersistentAccountKey(targetKey)) {
              loadStoredQuotaForAccount(targetKey).then(function (stored) {
                if (stored) applyCrossTabSnapshot(targetKey, stored);
                afterLoad();
              }, afterLoad);
            } else {
              afterLoad();
            }
          }
        });
      }

      var bootKey = currentAccountKey;
      if (isPersistentAccountKey(bootKey)) {
        loadStoredQuotaForAccount(bootKey).then(function (stored) {
          if (currentAccountKey !== bootKey) return;
          if (stored && !hasLiveQuotaInSession) {
            quotaSnapshot = stored;
            scheduleNextResetAlarm();
          }
          scheduleQuotaUpdate(120);
        });
      }
      schedulePeriodicRefresh();
      setTimeout(function () {
        scheduleQuotaUpdate(0);
        if (!hasLiveQuotaInSession) triggerRemoteQuotaFetch(true, true);
      }, 1000);
      setTimeout(function () {
        scheduleQuotaUpdate(0);
        if (!hasLiveQuotaInSession) triggerRemoteQuotaFetch(true, true);
      }, 2800);
      setTimeout(function () {
        scheduleQuotaUpdate(0);
        if (!hasLiveQuotaInSession) triggerRemoteQuotaFetch(true, true);
      }, 5500);
    }

    if (doc.readyState === 'loading' && typeof doc.addEventListener === 'function') {
      doc.addEventListener('DOMContentLoaded', startQuotaObserver);
    } else {
      startQuotaObserver();
    }

    g.__AGY_RENDER_QUOTA__ = renderQuotaBadges;
    g.__AGY_QUOTA_DIAG__ = function () {
      return {
        accountKey: currentAccountKey,
        authEpoch: lastAuthEpoch || '',
        hasLiveQuotaInSession: hasLiveQuotaInSession,
        hasRetrieveFn: typeof cachedRetrieveFn === 'function',
        source: quotaSnapshot ? quotaSnapshot.source : null,
        updatedAt: quotaSnapshot ? quotaSnapshot.updatedAt : null,
        hasResetAlarm: !!resetAlarmTimer,
        groups: quotaSnapshot ? quotaSnapshot.groups : null
      };
    };
  }

  // 自动读取当前活跃会话的标题并同步到浏览器标签页 document.title
  var DEFAULT_PAGE_TITLE = 'Google Antigravity';
  var UUID_PATH_REGEX = /\b([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\b/i;
  var VOLATILE_TIME_REGEX = /^(?:(?:about|over|almost|less than)\s+)?\d+\s*(?:ms|s|m|h|d|w|mo|y)(?:\s+ago)?$|^(?:just\s+)?now$|^(?:约|超过|将近|不到)?\s*\d+\s*(?:秒|分钟|小时|天|周|个月|年)前?$|^刚刚$/i;

  function cleanSessionTitle(raw) {
    if (!raw || typeof raw !== 'string') return '';
    var text = raw.replace(/\s+/g, ' ').trim();
    if (!text) return '';
    if (/^(?:Google\s+)?Antigravity(?:\s+Remote(?:\s+Control)?)?$/i.test(text)) return '';
    if (/^谷歌反重力$/.test(text)) return '';
    if (VOLATILE_TIME_REGEX.test(text)) return '';
    return text;
  }

  function extractConversationIdFromPath(pathname) {
    if (!pathname || typeof pathname !== 'string') return '';
    var match = pathname.match(UUID_PATH_REGEX);
    return match ? match[1] : '';
  }

  function extractActiveCascadeId(state, doc) {
    if (state && state.conversation && state.conversation.convoState) {
      var cs = state.conversation.convoState;
      if (cs.type === 'active' && cs.cascadeId) {
        return String(cs.cascadeId);
      }
      if (cs.type && cs.type !== 'active') {
        return '';
      }
    }

    if (doc && typeof doc.querySelector === 'function') {
      var convView = doc.querySelector('[data-testid="conversation-view"]');
      if (convView && typeof convView.getAttribute === 'function') {
        var viewId = convView.getAttribute('data-quotable-pane-cascade-id') || convView.getAttribute('data-cascade-id') || '';
        if (viewId && viewId !== 'conversation') return viewId;
      }
    }

    var pathname = doc && doc.location ? doc.location.pathname : '';
    return extractConversationIdFromPath(pathname);
  }

  function pickSummaryTitle(summary) {
    if (!summary || typeof summary !== 'object') return '';
    var candidates = [
      summary.summary,
      summary.title,
      summary.name,
      summary.displayName,
      summary.trajectoryMetadata && summary.trajectoryMetadata.summary,
      summary.trajectoryMetadata && summary.trajectoryMetadata.title,
      summary.metadata && summary.metadata.summary,
      summary.metadata && summary.metadata.title
    ];
    for (var i = 0; i < candidates.length; i++) {
      var cleaned = cleanSessionTitle(candidates[i]);
      if (cleaned) return cleaned;
    }
    return '';
  }

  function extractConversationTitleFromState(state, cascadeId) {
    if (!state || typeof state !== 'object') return '';
    var id = cascadeId || '';

    if (state.conversation && state.conversation.convoState) {
      var cs = state.conversation.convoState;
      if (!id && cs.type === 'active' && cs.cascadeId) {
        id = String(cs.cascadeId);
      }
      if (cs.type === 'active' && (!id || cs.cascadeId === id)) {
        var direct = pickSummaryTitle(cs);
        if (direct) return direct;
      }
    }

    if (id && state.trajectorySummaries) {
      var ts = state.trajectorySummaries;
      var summary = (ts.summaries && ts.summaries[id]) ||
                    (ts.externalSummaries && ts.externalSummaries[id]) ||
                    null;
      var fromSummary = pickSummaryTitle(summary);
      if (fromSummary) return fromSummary;
    }

    if (id && state.conversation && state.conversation.conversations && state.conversation.conversations[id]) {
      var fromConvo = pickSummaryTitle(state.conversation.conversations[id]);
      if (fromConvo) return fromConvo;
    }

    return '';
  }

  function extractTextFromSidebarRow(row) {
    if (!row) return '';
    var link = typeof row.querySelector === 'function' ? row.querySelector('a') : null;
    var scope = link || row;
    if (typeof scope.querySelectorAll === 'function') {
      var spans = scope.querySelectorAll('span');
      for (var i = 0; i < spans.length; i++) {
        var sp = spans[i];
        if (!sp) continue;
        if (typeof sp.hasAttribute === 'function' && sp.hasAttribute('data-screenshot-volatile')) continue;
        if (sp.classList && typeof sp.classList.contains === 'function' && sp.classList.contains('tabular-nums')) continue;
        if (typeof sp.closest === 'function' && sp.closest('button')) continue;
        if (sp.childElementCount && sp.childElementCount > 0) continue;
        var attrTitle = typeof sp.getAttribute === 'function' ? cleanSessionTitle(sp.getAttribute('title')) : '';
        if (attrTitle) return attrTitle;
        var txt = cleanSessionTitle(sp.textContent);
        if (txt) return txt;
      }
    }
    if (link) {
      var linkTitle = typeof link.getAttribute === 'function' ? cleanSessionTitle(link.getAttribute('title')) : '';
      if (linkTitle) return linkTitle;
      var linkText = cleanSessionTitle(link.textContent);
      if (linkText) return linkText;
    }
    return '';
  }

  function extractConversationTitleFromDom(doc, cascadeId) {
    if (!doc || typeof doc.querySelector !== 'function') return '';

    // 1. 显式会话标题元素
    var explicitSelectors = [
      '[data-testid="conversation-title"]',
      '[data-testid="conversation-header-title"]'
    ];
    for (var e = 0; e < explicitSelectors.length; e++) {
      var el = doc.querySelector(explicitSelectors[e]);
      if (el) {
        var t = cleanSessionTitle(el.textContent);
        if (t) return t;
      }
    }

    // 2. 侧边栏会话行（优先按 cascadeId 精准匹配，其次按激活属性匹配）
    if (typeof doc.querySelectorAll === 'function') {
      var rows = doc.querySelectorAll('[data-testid="conversation-row-sidebar"]');
      if (cascadeId) {
        for (var i = 0; i < rows.length; i++) {
          var row = rows[i];
          var link = typeof row.querySelector === 'function' ? row.querySelector('a[href]') : null;
          var href = link && typeof link.getAttribute === 'function' ? (link.getAttribute('href') || '') : '';
          var rowId = typeof row.getAttribute === 'function' ? (row.getAttribute('data-cascade-id') || '') : '';
          if ((href && href.indexOf(cascadeId) !== -1) || rowId === cascadeId) {
            var matched = extractTextFromSidebarRow(row);
            if (matched) return matched;
          }
        }
      }
      for (var j = 0; j < rows.length; j++) {
        var r = rows[j];
        var isActive = (typeof r.getAttribute === 'function' && (
          r.getAttribute('aria-current') === 'page' ||
          r.getAttribute('aria-selected') === 'true' ||
          r.getAttribute('data-active') === 'true' ||
          r.getAttribute('data-selected') === 'true'
        )) || !!(typeof r.querySelector === 'function' && r.querySelector('a[aria-current="page"], [data-active="true"]'));
        if (isActive) {
          var activeTitle = extractTextFromSidebarRow(r);
          if (activeTitle) return activeTitle;
        }
      }

      // 3. 处于会话视图时，用顶部面包屑最后一段兜底
      var hasConvView = !!doc.querySelector('[data-testid="conversation-view"]');
      if (hasConvView || cascadeId) {
        var crumbs = doc.querySelectorAll('[data-testid="breadcrumb-segment"]');
        if (crumbs && crumbs.length > 0) {
          var lastCrumb = crumbs[crumbs.length - 1];
          var crumbTitle = cleanSessionTitle(lastCrumb && lastCrumb.textContent);
          if (crumbTitle && !/^(?:Customizations|自定义扩展|Settings|设置|Plugins|插件|Home|首页)$/i.test(crumbTitle)) {
            return crumbTitle;
          }
        }
      }
    }

    return '';
  }

  function resolveSessionPageTitle(state, doc) {
    var cascadeId = extractActiveCascadeId(state, doc);
    var hasConvView = !!(doc && typeof doc.querySelector === 'function' && doc.querySelector('[data-testid="conversation-view"]'));
    if (!cascadeId && !hasConvView) return '';

    var fromState = extractConversationTitleFromState(state, cascadeId);
    if (fromState) return fromState;

    return extractConversationTitleFromDom(doc, cascadeId);
  }

  var TRUSTED_AGY_ORIGIN_REGEX = /^https:\/\/([a-z0-9-]+\.)*(?:usercontent\.goog|antigravity\.google(?:\.com)?)$/i;

  function isTrustedAgyMessageOrigin(origin) {
    if (!origin || typeof origin !== 'string') return false;
    return TRUSTED_AGY_ORIGIN_REGEX.test(origin);
  }

  function initPageTitleSync(root) {
    var g = root || (typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
    if (!g || g.__AGY_PAGE_TITLE_SYNC_INIT__) return;
    var doc = g.document || (typeof document !== 'undefined' ? document : null);
    if (!doc) return;
    g.__AGY_PAGE_TITLE_SYNC_INIT__ = true;

    var isTopFrame = true;
    try {
      isTopFrame = !g.top || g.top === g.self;
    } catch (_) {
      isTopFrame = false;
    }

    var defaultTitle = DEFAULT_PAGE_TITLE;
    var cachedStore = null;
    var storeUnsub = null;
    var syncTimer = null;
    var lastAppliedTitle = null;
    var lastPostedTitle = null;
    var remoteIframeTitle = '';
    var titleObserver = null;
    var bodyObserver = null;
    var lastPathname = doc.location ? doc.location.pathname : '';

    function findReduxStore() {
      if (!cachedStore && g.__AGY_REDUX_STORE__ && typeof g.__AGY_REDUX_STORE__.getState === 'function') {
        cachedStore = g.__AGY_REDUX_STORE__;
      }
      if (!cachedStore || typeof cachedStore.getState !== 'function') {
        var candidates = [
          doc.querySelector('[data-testid="conversation-view"]'),
          doc.querySelector('[data-cascade-id]'),
          doc.querySelector('[data-testid="conversation-list-sidebar"]'),
          doc.querySelector('[data-testid="model-selector-trigger"]'),
          doc.querySelector('[data-agent-composer-root]')
        ];
        for (var i = 0; i < candidates.length; i++) {
          var el = candidates[i];
          if (!el) continue;
          var keys;
          try { keys = Object.keys(el); } catch (_) { continue; }
          var fiberKey = null;
          for (var k = 0; k < keys.length; k++) {
            if (keys[k].indexOf('__reactFiber') === 0) {
              fiberKey = keys[k];
              break;
            }
          }
          if (!fiberKey) continue;
          var fiber = el[fiberKey];
          var guard = 0;
          while (fiber && guard++ < 600) {
            var props = fiber.memoizedProps;
            if (props) {
              if (props.value && props.value.store && typeof props.value.store.getState === 'function') {
                cachedStore = props.value.store;
                break;
              }
              if (props.store && typeof props.store.getState === 'function') {
                cachedStore = props.store;
                break;
              }
            }
            fiber = fiber.return;
          }
          if (cachedStore) {
            g.__AGY_REDUX_STORE__ = cachedStore;
            break;
          }
        }
      }

      if (cachedStore && !storeUnsub && typeof cachedStore.subscribe === 'function') {
        try {
          var lastConversation = null;
          var lastSummaries = null;
          storeUnsub = cachedStore.subscribe(function () {
            var st = cachedStore.getState();
            if (!st) return;
            if (st.conversation === lastConversation && st.trajectorySummaries === lastSummaries) {
              return;
            }
            lastConversation = st.conversation;
            lastSummaries = st.trajectorySummaries;
            scheduleSync(80);
          });
        } catch (_) {}
      }
      return cachedStore;
    }

    function postTitleToTop(sessionTitle) {
      if (isTopFrame) return;
      var next = sessionTitle || '';
      if (lastPostedTitle === next) return;
      lastPostedTitle = next;
      try {
        if (g.top && typeof g.top.postMessage === 'function') {
          g.top.postMessage({ __agyZhMsg: 'SESSION_TITLE', title: next }, '*');
          if (g.__AGY_DEBUG_ENABLED__ && typeof g.__AGY_DEBUG_LOG__ === 'function') {
            g.__AGY_DEBUG_LOG__('title', 'iframe 上报会话标题至顶层', next || '(空)');
          }
        }
      } catch (_) {}
    }

    function applyTitleNow() {
      var store = findReduxStore();
      var state = store ? store.getState() : null;
      var localSessionTitle = resolveSessionPageTitle(state, doc);

      if (!isTopFrame) {
        postTitleToTop(localSessionTitle);
        return;
      }

      var sessionTitle = localSessionTitle || remoteIframeTitle;
      var targetTitle = sessionTitle || defaultTitle;

      if (sessionTitle) {
        if (doc.title !== targetTitle) {
          doc.title = targetTitle;
          if (g.__AGY_DEBUG_ENABLED__ && typeof g.__AGY_DEBUG_LOG__ === 'function') {
            g.__AGY_DEBUG_LOG__('title', '同步会话标题', targetTitle);
          }
        }
        lastAppliedTitle = targetTitle;
      } else if (lastAppliedTitle !== null) {
        if (doc.title === lastAppliedTitle || doc.title === '谷歌反重力') {
          doc.title = defaultTitle;
          if (g.__AGY_DEBUG_ENABLED__ && typeof g.__AGY_DEBUG_LOG__ === 'function') {
            g.__AGY_DEBUG_LOG__('title', '恢复默认标题', defaultTitle);
          }
        }
        lastAppliedTitle = null;
      } else if (doc.title === '谷歌反重力') {
        doc.title = defaultTitle;
      }
    }

    function scheduleSync(delayMs) {
      if (syncTimer) clearTimeout(syncTimer);
      syncTimer = setTimeout(function () {
        syncTimer = null;
        try { applyTitleNow(); } catch (_) {}
      }, typeof delayMs === 'number' ? delayMs : 100);
    }

    function handleTitleBodyMutations(mutations) {
      var currentPath = doc.location ? doc.location.pathname : '';
      if (currentPath !== lastPathname) {
        lastPathname = currentPath;
        scheduleSync(80);
        return;
      }
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'attributes') {
          scheduleSync(80);
          return;
        }
        if (m.type === 'childList' && m.target && m.target.nodeType === 1) {
          var tgt = m.target;
          if (tgt.closest && tgt.closest('[data-testid="autoscroll-viewport"]')) continue;
          var tid = tgt.getAttribute ? tgt.getAttribute('data-testid') : '';
          if (tid === 'conversation-list-sidebar' || tid === 'conversation-row-sidebar' ||
              tid === 'conversation-view' || tid === 'breadcrumb-segment' ||
              (tgt.closest && tgt.closest('[data-testid="conversation-list-sidebar"]'))) {
            scheduleSync(120);
            return;
          }
        }
      }
    }

    function startObservers() {
      var MO = g.MutationObserver || (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
      if (isTopFrame && MO && doc.head && !titleObserver) {
        var titleNode = doc.querySelector('title');
        if (titleNode) {
          titleObserver = new MO(function () {
            if (lastAppliedTitle && doc.title !== lastAppliedTitle) {
              scheduleSync(30);
            }
          });
          try {
            titleObserver.observe(titleNode, { childList: true, characterData: true, subtree: true });
          } catch (_) {}
        }
      }

      if (typeof g.addEventListener === 'function') {
        g.addEventListener('message', function (ev) {
          if (!ev || !ev.data || typeof ev.data !== 'object') return;
          if (ev.origin && !isTrustedAgyMessageOrigin(ev.origin)) return;
          if (isTopFrame && ev.data.__agyZhMsg === 'SESSION_TITLE') {
            var nextRemote = typeof ev.data.title === 'string' ? cleanSessionTitle(ev.data.title) : '';
            if (remoteIframeTitle !== nextRemote) {
              remoteIframeTitle = nextRemote;
              applyTitleNow();
            }
          } else if (!isTopFrame && ev.data.__agyZhMsg === 'SESSION_TITLE_PING') {
            lastPostedTitle = null;
            applyTitleNow();
          }
        });
      }

      if (doc.body && !bodyObserver) {
        var bus = typeof getSharedDomBus === 'function' ? getSharedDomBus(g) : g.__AGY_DOM_BUS__;
        if (bus && typeof bus.subscribe === 'function') {
          bodyObserver = bus.subscribe(handleTitleBodyMutations);
        } else if (MO) {
          var fallbackObs = new MO(handleTitleBodyMutations);
          try {
            fallbackObs.observe(doc.body, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ['data-cascade-id', 'data-quotable-pane-cascade-id', 'aria-current', 'aria-selected', 'data-active']
            });
            bodyObserver = fallbackObs;
          } catch (_) {}
        }
      }

      if (typeof g.addEventListener === 'function') {
        g.addEventListener('popstate', function () { scheduleSync(60); });
        g.addEventListener('hashchange', function () { scheduleSync(60); });
      }
      if (typeof doc.addEventListener === 'function') {
        doc.addEventListener('visibilitychange', function () {
          if (!doc.hidden) scheduleSync(100);
        });
      }

      scheduleSync(150);
      setTimeout(function () {
        scheduleSync(0);
        if (isTopFrame && typeof doc.querySelectorAll === 'function') {
          var frames = doc.querySelectorAll('iframe');
          for (var fi = 0; fi < frames.length; fi++) {
            try {
              if (frames[fi].contentWindow) {
                frames[fi].contentWindow.postMessage({ __agyZhMsg: 'SESSION_TITLE_PING' }, '*');
              }
            } catch (_) {}
          }
        }
      }, 800);
      setTimeout(function () { scheduleSync(0); }, 2200);
    }

    if (doc.readyState === 'loading' && typeof doc.addEventListener === 'function') {
      doc.addEventListener('DOMContentLoaded', startObservers);
    } else {
      startObservers();
    }

    g.__AGY_SYNC_PAGE_TITLE__ = applyTitleNow;
  }

  function isAllowedOriginContext(root) {
    var g = root || (typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
    try {
      var loc = typeof location !== 'undefined' ? location : (g && g.location);
      var host = loc && loc.hostname ? String(loc.hostname).toLowerCase() : '';
      if (!host || host === '127.0.0.1' || host === 'localhost') return true;
      if (host === 'antigravity.google' || host.endsWith('.antigravity.google') ||
          host === 'antigravity.google.com' || host.endsWith('.antigravity.google.com') ||
          host === 'antigravity.static.usercontent.goog' || host.endsWith('.antigravity.static.usercontent.goog')) {
        return true;
      }
      if (host.endsWith('.usercontent.goog')) {
        if (typeof window !== 'undefined' && window.top === window.self) return false;
        var origins = loc && loc.ancestorOrigins;
        if (origins && origins.length) {
          for (var i = 0; i < origins.length; i++) {
            if (/^https:\/\/([a-z0-9-]+\.)*antigravity\.google(\.com)?$/i.test(origins[i])) return true;
          }
          return false;
        }
        var ref = typeof document !== 'undefined' && document.referrer ? String(document.referrer) : '';
        return /^https:\/\/([a-z0-9-]+\.)*antigravity\.google(\.com)?(?:\/|$)/i.test(ref);
      }
    } catch (_) {}
    return true;
  }

  function parseEnabledValue(raw) {
    return raw !== false && raw !== 'false' && raw !== 0 && raw !== '0';
  }

  function parseDebugValue(raw) {
    return raw === true || raw === 'true' || raw === 1 || raw === '1';
  }

  function resolveScriptVersion(embeddedVersion) {
    if (typeof embeddedVersion === 'string' && embeddedVersion.trim()) {
      return embeddedVersion.trim();
    }
    try {
      if (typeof GM_info !== 'undefined' && GM_info && GM_info.script && GM_info.script.version) {
        return String(GM_info.script.version).trim();
      }
    } catch (_) {}
    return 'dev';
  }

  function bootstrapAntigravityZh(i18nData) {
    var g = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
    if (!g || g.__AGY_REMOTE_ZH_USERSCRIPT__) return;
    if (!isAllowedOriginContext(g)) return;
    g.__AGY_REMOTE_ZH_USERSCRIPT__ = true;

    var STORAGE_KEY = 'agy_remote_zh_enabled';
    var AUTO_KEY = 'agy_remote_zh_auto_enabled';
    var DEBUG_KEY = 'agy_remote_zh_debug_enabled';
    var SCRIPT_VERSION = resolveScriptVersion(typeof AGY_SCRIPT_VERSION !== 'undefined' ? AGY_SCRIPT_VERSION : '');
    var canPersistToggle = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
    var isTopFrame = true;
    try {
      isTopFrame = !g.top || g.top === g.self;
    } catch (_) {
      isTopFrame = false;
    }

    g.__AGY_SCRIPT_VERSION__ = SCRIPT_VERSION;
    g.__AGY_DEBUG_ENABLED__ = false;
    var debugLogBuffer = [];
    var MAX_DEBUG_LOGS = 60;
    g.__AGY_DEBUG_LOG__ = function (scope, msg, detail) {
      if (!g.__AGY_DEBUG_ENABLED__) return;
      try {
        var entry = {
          t: new Date().toISOString(),
          scope: scope || 'core',
          msg: String(msg || '')
        };
        if (typeof detail !== 'undefined') entry.detail = detail;
        debugLogBuffer.push(entry);
        if (debugLogBuffer.length > MAX_DEBUG_LOGS) {
          debugLogBuffer.splice(0, debugLogBuffer.length - MAX_DEBUG_LOGS);
        }
      } catch (_) {}
    };

    function copyDiagnosticText(text) {
      if (!text) return Promise.resolve(false);
      try {
        if (typeof GM_setClipboard === 'function') {
          GM_setClipboard(text, 'text');
          return Promise.resolve(true);
        }
      } catch (_) {}
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
            return fallbackCopyText(text);
          });
        }
      } catch (_) {}
      return Promise.resolve(fallbackCopyText(text));
    }

    function fallbackCopyText(text) {
      try {
        if (typeof document === 'undefined' || !document.body) return false;
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return !!ok;
      } catch (_) {
        return false;
      }
    }

    function showCornerToast(text) {
      try {
        if (typeof document === 'undefined' || !document.body) return;
        var old = document.getElementById('agy-zh-toast');
        if (old && old.parentNode) old.parentNode.removeChild(old);
        var toast = document.createElement('div');
        toast.id = 'agy-zh-toast';
        toast.setAttribute('translate', 'no');
        toast.className = 'notranslate';
        toast.style.position = 'fixed';
        toast.style.right = '16px';
        toast.style.bottom = '16px';
        toast.style.zIndex = '2147483600';
        toast.style.maxWidth = '340px';
        toast.style.padding = '10px 14px';
        toast.style.borderRadius = '10px';
        toast.style.fontSize = '12px';
        toast.style.lineHeight = '1.45';
        toast.style.whiteSpace = 'pre-line';
        toast.style.backgroundColor = 'var(--card, #18181b)';
        toast.style.color = 'var(--foreground, #f4f4f5)';
        toast.style.border = '1px solid var(--border, rgba(128,128,128,0.28))';
        toast.style.boxShadow = '0 10px 28px rgba(0, 0, 0, 0.28)';
        toast.textContent = text;
        document.body.appendChild(toast);
        setTimeout(function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 3600);
      } catch (_) {}
    }

    function collectDiagnostics() {
      var quotaDiag = typeof g.__AGY_QUOTA_DIAG__ === 'function' ? g.__AGY_QUOTA_DIAG__() : null;
      var bus = g.__AGY_DOM_BUS__;
      return {
        version: SCRIPT_VERSION,
        frame: isTopFrame ? 'top' : 'iframe',
        url: (typeof location !== 'undefined' && location.href) ? location.href : '',
        debugEnabled: !!g.__AGY_DEBUG_ENABLED__,
        i18nInitialized: !!g.__AGY_I18N_INITIALIZED__,
        autoTranslateEnabled: g.__AGY_AUTO_TRANSLATE_ENABLED__ !== false,
        autoTranslateCachedCount: (g.__AGY_AUTO_TRANSLATOR__ && typeof g.__AGY_AUTO_TRANSLATOR__.getCachedCount === 'function')
          ? g.__AGY_AUTO_TRANSLATOR__.getCachedCount()
          : 0,
        hasSharedReduxStore: !!(g.__AGY_REDUX_STORE__ && typeof g.__AGY_REDUX_STORE__.getState === 'function'),
        domBusListeners: bus && typeof bus.getListenerCount === 'function' ? bus.getListenerCount() : 0,
        domBusObserving: bus && typeof bus.isObserving === 'function' ? bus.isObserving() : false,
        quota: quotaDiag,
        recentLogs: debugLogBuffer.slice()
      };
    }
    g.__AGY_COLLECT_DIAGNOSTICS__ = collectDiagnostics;

    // 跨 iframe 诊断桥：顶层点“查看诊断”时可一并汇总沙箱 iframe 内的真实状态
    var pendingDiagListeners = [];
    if (typeof g.addEventListener === 'function') {
      g.addEventListener('message', function (ev) {
        if (!ev || !ev.data || typeof ev.data !== 'object') return;
        if (ev.origin && !/^https:\/\/([a-z0-9-]+\.)*(?:usercontent\.goog|antigravity\.google(?:\.com)?)$/i.test(ev.origin)) return;
        if (!isTopFrame && ev.data.__agyZhMsg === 'DIAG_REQ') {
          try {
            if (g.top && typeof g.top.postMessage === 'function') {
              g.top.postMessage({
                __agyZhMsg: 'DIAG_RES',
                reqId: ev.data.reqId,
                diag: collectDiagnostics()
              }, '*');
            }
          } catch (_) {}
        } else if (isTopFrame && ev.data.__agyZhMsg === 'DIAG_RES' && ev.data.diag) {
          for (var i = 0; i < pendingDiagListeners.length; i++) {
            try { pendingDiagListeners[i](ev.data.reqId, ev.data.diag); } catch (_) {}
          }
        }
      });
    }

    function collectAllFramesDiagnostics(callback) {
      var topDiag = collectDiagnostics();
      var iframeDiags = [];
      var frames = (isTopFrame && typeof document !== 'undefined' && document.querySelectorAll)
        ? document.querySelectorAll('iframe')
        : [];
      if (!frames || !frames.length) {
        callback(topDiag, iframeDiags);
        return;
      }
      var reqId = 'd_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      var handler = function (id, diag) {
        if (id === reqId) iframeDiags.push(diag);
      };
      pendingDiagListeners.push(handler);
      for (var i = 0; i < frames.length; i++) {
        try {
          if (frames[i].contentWindow) {
            frames[i].contentWindow.postMessage({ __agyZhMsg: 'DIAG_REQ', reqId: reqId }, '*');
          }
        } catch (_) {}
      }
      setTimeout(function () {
        var idx = pendingDiagListeners.indexOf(handler);
        if (idx !== -1) pendingDiagListeners.splice(idx, 1);
        callback(topDiag, iframeDiags);
      }, 180);
    }

    function setStoredAndReload(key, nextValue) {
      try {
        if (typeof GM_setValue === 'function') {
          var res = GM_setValue(key, nextValue);
          if (res && typeof res.then === 'function') {
            res.then(function () {
              if (typeof location !== 'undefined' && location.reload) location.reload();
            }, function () {
              if (typeof location !== 'undefined' && location.reload) location.reload();
            });
            return;
          }
        }
      } catch (_) {}
      if (typeof location !== 'undefined' && location.reload) location.reload();
    }

    function copyAllFramesDiagnostics() {
      collectAllFramesDiagnostics(function (diag, iframeDiags) {
        var activeDiag = diag;
        for (var i = 0; i < iframeDiags.length; i++) {
          if (iframeDiags[i] && iframeDiags[i].hasSharedReduxStore) {
            activeDiag = iframeDiags[i];
            break;
          }
        }
        var report = iframeDiags.length ? { top: diag, iframes: iframeDiags } : diag;
        var payload = '';
        try {
          payload = JSON.stringify(report, null, 2);
        } catch (_) {
          payload = String(report);
        }
        copyDiagnosticText(payload).then(function (copied) {
          var lines = [
            (copied ? '✅ 已复制诊断信息到剪贴板' : '⚠️ 自动复制失败，请检查剪贴板权限'),
            '版本：v' + SCRIPT_VERSION + (activeDiag.frame === 'iframe' ? ' (沙箱 iframe)' : '') + ' | Redux：' + (activeDiag.hasSharedReduxStore ? '已连接' : '未连接')
          ];
          if (activeDiag.quota) {
            lines.push('用量账号：' + activeDiag.quota.accountKey + ' | 来源：' + (activeDiag.quota.source || '无'));
          }
          showCornerToast(lines.join('\n'));
        });
      });
    }

    function registerMenu(enabled, autoEnabled, debugEnabled) {
      if (!isTopFrame) return;
      try {
        if (typeof GM_registerMenuCommand !== 'function') return;

        GM_registerMenuCommand('📌 当前版本：v' + SCRIPT_VERSION + '（点此复制诊断）', function () {
          copyAllFramesDiagnostics();
        });

        if (enabled) {
          if (canPersistToggle) {
            GM_registerMenuCommand('⏸ 暂停汉化（切换英文原文）', function () {
              setStoredAndReload(STORAGE_KEY, false);
            });
            GM_registerMenuCommand(autoEnabled ? '🌐 自动翻译补全：已开启（点击关闭）' : '🌐 自动翻译补全：已关闭（点击开启）', function () {
              setStoredAndReload(AUTO_KEY, !autoEnabled);
            });
          }
          GM_registerMenuCommand('🗑 清空自动翻译缓存', function () {
            if (g.__AGY_AUTO_TRANSLATOR__ && typeof g.__AGY_AUTO_TRANSLATOR__.clearCache === 'function') {
              g.__AGY_AUTO_TRANSLATOR__.clearCache();
            }
            if (typeof location !== 'undefined' && location.reload) location.reload();
          });
          GM_registerMenuCommand('🔄 重新全量扫描翻译', function () {
            if (typeof g.__AGY_RUN_FULL_SCAN__ === 'function') g.__AGY_RUN_FULL_SCAN__();
          });
        } else if (canPersistToggle) {
          GM_registerMenuCommand('▶️ 启用中文汉化', function () {
            setStoredAndReload(STORAGE_KEY, true);
          });
        }

        if (canPersistToggle) {
          GM_registerMenuCommand(debugEnabled ? '🐞 Debug 模式：已开启（点击关闭）' : '🐞 Debug 模式：已关闭（点击开启）', function () {
            setStoredAndReload(DEBUG_KEY, !debugEnabled);
          });
          if (debugEnabled) {
            GM_registerMenuCommand('📋 复制 Debug 诊断信息', function () {
              copyAllFramesDiagnostics();
            });
          }
        } else {
          GM_registerMenuCommand('📋 复制 Debug 诊断信息', function () {
            copyAllFramesDiagnostics();
          });
        }
      } catch (_) {}
    }

    function wrapAttachShadow() {
      try {
        if (typeof Element !== 'undefined' && Element.prototype && Element.prototype.attachShadow && !Element.prototype.attachShadow.__agyWrapped) {
          var origAttachShadow = Element.prototype.attachShadow;
          var wrappedAttachShadow = function () {
            var sr = origAttachShadow.apply(this, arguments);
            try {
              if (sr && sr.mode === 'open') {
                var fn = typeof g.__AGY_TRANSLATE_SR__ === 'function' ? g.__AGY_TRANSLATE_SR__ : g.__AGY_TRANSLATE_EL__;
                if (typeof fn === 'function') {
                  setTimeout(function () { fn(sr); }, 0);
                }
              }
            } catch (_) {}
            return sr;
          };
          wrappedAttachShadow.__agyWrapped = true;
          Element.prototype.attachShadow = wrappedAttachShadow;
        }
      } catch (_) {}
    }

    function registerVisibilityRescan() {
      // 移动端后台切回前台时补扫一次
      try {
        var focusScanTimer = null;
        if (typeof document !== 'undefined' && document.addEventListener) {
          document.addEventListener('visibilitychange', function () {
            if (document.hidden) return;
            if (focusScanTimer) clearTimeout(focusScanTimer);
            focusScanTimer = setTimeout(function () {
              focusScanTimer = null;
              if (typeof g.__AGY_SCHEDULE_FULL_SCAN__ === 'function') {
                g.__AGY_SCHEDULE_FULL_SCAN__();
              } else if (typeof g.__AGY_RUN_FULL_SCAN__ === 'function') {
                g.__AGY_RUN_FULL_SCAN__();
              }
            }, 120);
          });
        }
      } catch (_) {}
    }

    function startWithState(enabled, autoEnabled, debugEnabled) {
      g.__AGY_DEBUG_ENABLED__ = !!debugEnabled;
      registerMenu(enabled, autoEnabled, debugEnabled);

      g.__AGY_DEBUG_LOG__('main', '脚本启动', {
        version: SCRIPT_VERSION,
        frame: isTopFrame ? 'top' : 'iframe',
        enabled: enabled,
        autoEnabled: autoEnabled,
        debugEnabled: debugEnabled
      });

      try { injectUiEnhancementStyles(); } catch (_) {}
      try { initBranchIndicator(g); } catch (_) {}
      try { initQuotaIndicator(g); } catch (_) {}
      try { initPageTitleSync(g); } catch (_) {}

      if (!enabled) return;

      g.__AGY_AUTO_TRANSLATE_ENABLED__ = autoEnabled;
      g.__AGY_I18N_DATA__ = i18nData;
      wrapAttachShadow();
      startI18nRuntime(g);
      registerVisibilityRescan();
    }

    try {
      if (typeof GM_getValue === 'function') {
        var rawEnabled = GM_getValue(STORAGE_KEY, true);
        var rawAuto = GM_getValue(AUTO_KEY, true);
        var rawDebug = GM_getValue(DEBUG_KEY, false);
        if ((rawEnabled && typeof rawEnabled.then === 'function') ||
            (rawAuto && typeof rawAuto.then === 'function') ||
            (rawDebug && typeof rawDebug.then === 'function')) {
          Promise.all([
            Promise.resolve(rawEnabled).catch(function () { return true; }),
            Promise.resolve(rawAuto).catch(function () { return true; }),
            Promise.resolve(rawDebug).catch(function () { return false; })
          ]).then(function (vals) {
            startWithState(parseEnabledValue(vals[0]), parseEnabledValue(vals[1]), parseDebugValue(vals[2]));
          });
          return;
        }
        startWithState(parseEnabledValue(rawEnabled), parseEnabledValue(rawAuto), parseDebugValue(rawDebug));
        return;
      }
    } catch (_) {}
    startWithState(true, true, false);
  }

  bootstrapAntigravityZh(I18N_DATA);
})();
