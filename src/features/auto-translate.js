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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AUTO_DICT_STORAGE_KEY: AUTO_DICT_STORAGE_KEY,
    AUTO_ENABLED_STORAGE_KEY: AUTO_ENABLED_STORAGE_KEY,
    isAutoTranslatableText: isAutoTranslatableText,
    buildGoogleTranslateUrl: buildGoogleTranslateUrl,
    parseGoogleTranslateResponse: parseGoogleTranslateResponse,
    createAutoTranslator: createAutoTranslator
  };
}
// @node-exports-end
