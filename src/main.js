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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isAllowedOriginContext: isAllowedOriginContext,
    parseEnabledValue: parseEnabledValue,
    parseDebugValue: parseDebugValue,
    resolveScriptVersion: resolveScriptVersion,
    bootstrapAntigravityZh: bootstrapAntigravityZh
  };
}
// @node-exports-end
