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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DOM_BUS_ATTR_FILTER: DOM_BUS_ATTR_FILTER,
    isOwnDomBusNode: isOwnDomBusNode,
    isIgnoredDomBusTarget: isIgnoredDomBusTarget,
    filterDomBusMutations: filterDomBusMutations,
    getSharedDomBus: getSharedDomBus
  };
}
// @node-exports-end
