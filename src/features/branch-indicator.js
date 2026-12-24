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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    vcsKey: vcsKey,
    normalizeUri: normalizeUri,
    normalizePathOrUri: normalizePathOrUri,
    isConversationEnvPending: isConversationEnvPending,
    getWorkspaceUriForConversation: getWorkspaceUriForConversation,
    resolveBranchInfo: resolveBranchInfo,
    collectWorkspaceBranches: collectWorkspaceBranches,
    sortBranches: sortBranches,
    filterAndCapBranches: filterAndCapBranches,
    createVcsSubscriptionManager: createVcsSubscriptionManager,
    initBranchIndicator: initBranchIndicator
  };
}
// @node-exports-end
