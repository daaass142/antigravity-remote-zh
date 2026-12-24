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
