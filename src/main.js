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
  g.__AGY_DEBUG_LOG__ = function (scope, msg, detail) {
    if (!g.__AGY_DEBUG_ENABLED__) return;
    try {
      var prefix = '[AGY-ZH v' + SCRIPT_VERSION + '][' + (scope || 'core') + '] ' + msg;
      if (typeof detail !== 'undefined') {
        console.log(prefix, detail);
      } else {
        console.log(prefix);
      }
    } catch (_) {}
  };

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
      quota: quotaDiag
    };
  }
  g.__AGY_COLLECT_DIAGNOSTICS__ = collectDiagnostics;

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

  function registerMenu(enabled, autoEnabled, debugEnabled) {
    if (!isTopFrame) return;
    try {
      if (typeof GM_registerMenuCommand !== 'function') return;

      GM_registerMenuCommand('📌 当前版本：v' + SCRIPT_VERSION + '（查看诊断）', function () {
        var diag = collectDiagnostics();
        try { console.info('[AGY-ZH v' + SCRIPT_VERSION + ' 诊断信息]', diag); } catch (_) {}
        var lines = [
          'Antigravity 远程控制汉化 v' + SCRIPT_VERSION,
          'Debug 模式：' + (diag.debugEnabled ? '已开启' : '已关闭') + ' | Redux：' + (diag.hasSharedReduxStore ? '已连接' : '未连接'),
          'DOM 总线订阅：' + diag.domBusListeners + ' 个 | 翻译缓存：' + diag.autoTranslateCachedCount + ' 条'
        ];
        if (diag.quota) {
          lines.push('用量账号：' + diag.quota.accountKey + ' | 来源：' + (diag.quota.source || '无'));
        }
        lines.push('详细 JSON 已打印至浏览器控制台（F12）');
        showCornerToast(lines.join('\n'));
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
        GM_registerMenuCommand(debugEnabled ? '🐞 Debug 调试模式：已开启（点击关闭）' : '🐞 Debug 调试模式：已关闭（点击开启）', function () {
          setStoredAndReload(DEBUG_KEY, !debugEnabled);
        });
      } else {
        GM_registerMenuCommand('🐞 切换 Debug 调试模式（当前会话）', function () {
          g.__AGY_DEBUG_ENABLED__ = !g.__AGY_DEBUG_ENABLED__;
          var stateText = g.__AGY_DEBUG_ENABLED__ ? '已开启' : '已关闭';
          try { console.info('[AGY-ZH v' + SCRIPT_VERSION + '] Debug 调试模式：' + stateText, collectDiagnostics()); } catch (_) {}
          showCornerToast('Debug 调试模式：' + stateText);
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
