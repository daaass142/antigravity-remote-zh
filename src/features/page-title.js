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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DEFAULT_PAGE_TITLE: DEFAULT_PAGE_TITLE,
    isTrustedAgyMessageOrigin: isTrustedAgyMessageOrigin,
    cleanSessionTitle: cleanSessionTitle,
    extractConversationIdFromPath: extractConversationIdFromPath,
    extractActiveCascadeId: extractActiveCascadeId,
    extractConversationTitleFromState: extractConversationTitleFromState,
    extractConversationTitleFromDom: extractConversationTitleFromDom,
    resolveSessionPageTitle: resolveSessionPageTitle,
    initPageTitleSync: initPageTitleSync
  };
}
// @node-exports-end
