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

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createI18nEngine: createI18nEngine,
    startI18nRuntime: startI18nRuntime
  };
}
// @node-exports-end
