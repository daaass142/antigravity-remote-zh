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

function bootstrapAntigravityZh(i18nData) {
  var g = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
  if (!g || g.__AGY_REMOTE_ZH_USERSCRIPT__) return;
  if (!isAllowedOriginContext(g)) return;
  g.__AGY_REMOTE_ZH_USERSCRIPT__ = true;

  var STORAGE_KEY = 'agy_remote_zh_enabled';
  var AUTO_KEY = 'agy_remote_zh_auto_enabled';
  var canPersistToggle = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';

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

  function registerMenu(enabled, autoEnabled) {
    try {
      if (typeof GM_registerMenuCommand !== 'function') return;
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

  function startWithState(enabled, autoEnabled) {
    registerMenu(enabled, autoEnabled);
    if (!enabled) return;

    g.__AGY_AUTO_TRANSLATE_ENABLED__ = autoEnabled;
    g.__AGY_I18N_DATA__ = i18nData;
    wrapAttachShadow();
    startI18nRuntime(g);
    registerVisibilityRescan();
  }

  try { injectUiEnhancementStyles(); } catch (_) {}
  try { initBranchIndicator(g); } catch (_) {}
  try { initQuotaIndicator(g); } catch (_) {}
  try { initPageTitleSync(g); } catch (_) {}

  try {
    if (typeof GM_getValue === 'function') {
      var rawEnabled = GM_getValue(STORAGE_KEY, true);
      var rawAuto = GM_getValue(AUTO_KEY, true);
      if ((rawEnabled && typeof rawEnabled.then === 'function') || (rawAuto && typeof rawAuto.then === 'function')) {
        Promise.all([
          Promise.resolve(rawEnabled).catch(function () { return true; }),
          Promise.resolve(rawAuto).catch(function () { return true; })
        ]).then(function (vals) {
          startWithState(parseEnabledValue(vals[0]), parseEnabledValue(vals[1]));
        });
        return;
      }
      startWithState(parseEnabledValue(rawEnabled), parseEnabledValue(rawAuto));
      return;
    }
  } catch (_) {}
  startWithState(true, true);
}

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isAllowedOriginContext: isAllowedOriginContext,
    parseEnabledValue: parseEnabledValue,
    bootstrapAntigravityZh: bootstrapAntigravityZh
  };
}
// @node-exports-end
