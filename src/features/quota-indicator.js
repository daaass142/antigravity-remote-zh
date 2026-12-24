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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    QUOTA_STORAGE_KEY: QUOTA_STORAGE_KEY,
    hashAccountString: hashAccountString,
    isPersistentAccountKey: isPersistentAccountKey,
    resolveQuotaAccountKey: resolveQuotaAccountKey,
    resolveAuthSessionEpoch: resolveAuthSessionEpoch,
    shouldSkipCoordinatedFetch: shouldSkipCoordinatedFetch,
    normalizeQuotaGroupKey: normalizeQuotaGroupKey,
    getQuotaGroupDisplayName: getQuotaGroupDisplayName,
    getQuotaLevelColor: getQuotaLevelColor,
    parseQuotaPanelDom: parseQuotaPanelDom,
    parseOfficialQuotaGroups: parseOfficialQuotaGroups,
    parseResetTimestampMs: parseResetTimestampMs,
    parseResetTextToTimestamp: parseResetTextToTimestamp,
    computeNextResetDelayMs: computeNextResetDelayMs,
    extractQuotaFromReduxState: extractQuotaFromReduxState,
    mergeQuotaSnapshots: mergeQuotaSnapshots,
    areQuotaGroupsEqual: areQuotaGroupsEqual,
    detectCurrentModelInfo: detectCurrentModelInfo,
    initQuotaIndicator: initQuotaIndicator
  };
}
// @node-exports-end
