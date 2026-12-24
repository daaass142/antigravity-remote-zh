import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

const exactPath = path.join(ROOT_DIR, 'src/i18n/exact.json');
const patternsPath = path.join(ROOT_DIR, 'src/i18n/patterns.json');
const distPath = path.join(ROOT_DIR, 'dist/antigravity-remote-zh.user.js');

test('1. i18n JSON dictionaries parse cleanly and all regex patterns compile', () => {
  const exact = JSON.parse(fs.readFileSync(exactPath, 'utf8'));
  const extra = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'src/i18n/extra.json'), 'utf8'));
  const patterns = JSON.parse(fs.readFileSync(patternsPath, 'utf8'));

  assert.equal(typeof exact, 'object');
  assert.ok(!Array.isArray(exact));
  const exactKeys = Object.keys(exact);
  assert.ok(exactKeys.length >= 5000, `Expected >= 5000 exact entries, got ${exactKeys.length}`);
  for (const key of exactKeys) {
    assert.equal(typeof exact[key], 'string', `Exact value for "${key}" must be a string`);
  }

  assert.equal(typeof extra, 'object');
  assert.ok(!Array.isArray(extra));
  const extraKeys = Object.keys(extra);
  assert.ok(extraKeys.length >= 400, `Expected >= 400 extra entries, got ${extraKeys.length}`);
  for (const key of extraKeys) {
    assert.equal(typeof extra[key], 'string', `Extra value for "${key}" must be a string`);
  }

  assert.ok(Array.isArray(patterns));
  assert.ok(patterns.length >= 400, `Expected >= 400 patterns, got ${patterns.length}`);
  for (let i = 0; i < patterns.length; i++) {
    const entry = patterns[i];
    assert.equal(typeof entry.regex, 'string', `patterns[${i}].regex must be a string`);
    assert.equal(typeof entry.replacement, 'string', `patterns[${i}].replacement must be a string`);
    assert.doesNotThrow(() => new RegExp(entry.regex), `patterns[${i}].regex failed to compile: ${entry.regex}`);
  }
});

test('2. build script succeeds and dist/antigravity-remote-zh.user.js passes node --check', () => {
  const output = execFileSync(process.execPath, [path.join(ROOT_DIR, 'scripts/build.mjs')], {
    cwd: ROOT_DIR,
    encoding: 'utf8'
  });
  assert.match(output, /Built dist\/antigravity-remote-zh\.user\.js/);
  assert.ok(fs.existsSync(distPath), 'dist/antigravity-remote-zh.user.js should exist');

  assert.doesNotThrow(() => {
    execFileSync(process.execPath, ['--check', distPath], { cwd: ROOT_DIR, stdio: 'pipe' });
  }, 'dist/antigravity-remote-zh.user.js must pass node --check');
});

test('3. compiled UserScript has valid metadata, features, and v2.3.0 performance invariants', () => {
  const script = fs.readFileSync(distPath, 'utf8');

  assert.ok(script.startsWith('// ==UserScript==\n'), 'Must start with // ==UserScript==');
  assert.ok(script.includes('// ==/UserScript=='), 'Must contain // ==/UserScript==');
  assert.match(script, /\/\/ @version\s+2\.10\.0/);
  assert.match(script, /\/\/ @grant\s+GM_addValueChangeListener/);
  assert.match(script, /\/\/ @grant\s+GM_setClipboard/);
  assert.ok(script.includes('var AGY_SCRIPT_VERSION = "2.10.0";'), 'Must inject AGY_SCRIPT_VERSION matching package.json');
  assert.ok(script.includes('当前版本：v'), 'Must display version in userscript menu');
  assert.ok(script.includes('Debug 模式'), 'Must include Debug toggle in userscript menu');
  assert.ok(script.includes('复制 Debug 诊断信息'), 'Must support one-click clipboard copy of Debug diagnostics');
  assert.match(script, /\/\/ @grant\s+GM_xmlhttpRequest/);
  assert.match(script, /\/\/ @connect\s+translate\.googleapis\.com/);
  assert.match(script, /\/\/ @license\s+MIT/);
  assert.doesNotMatch(script, /greasyfork\.org\/scripts\/606079/, 'Must not include legacy Greasy Fork script 606079 URLs');
  assert.doesNotMatch(script, /@downloadURL|@updateURL/, 'Must not include third-party @downloadURL/@updateURL');

  assert.ok(script.includes('var I18N_DATA ='), 'Must bundle I18N_DATA');
  assert.ok(script.includes('"Working": "正在运行"'), 'Must include exact dictionary entries');
  assert.ok(script.includes('[data-testid="menu-option-description"]'), 'Must include menu-option-description CSS');
  assert.ok(script.includes('[data-testid="download-desktop-app-button"]'), 'Must include download-desktop-app-button CSS');
  assert.ok(script.includes('agy-branch-badge'), 'Must include agy-branch-badge');
  assert.ok(script.includes('agy-branch-popover'), 'Must include agy-branch-popover');
  assert.ok(script.includes('vcsWorkspaceState'), 'Must include Redux vcsWorkspaceState integration');
  assert.ok(script.includes('trajectorySummaries'), 'Must include Redux trajectorySummaries integration');
  assert.ok(script.includes('repoInfoApi'), 'Must include Redux repoInfoApi fallback');
  assert.ok(script.includes('initPageTitleSync'), 'Must include page title sync feature');
  assert.ok(script.includes('agy-quota-badge'), 'Must include agy-quota-badge');
  assert.ok(script.includes('agy-quota-popover'), 'Must include agy-quota-popover');
  assert.ok(script.includes('getSharedDomBus'), 'Must bundle shared DOM bus');

  assert.ok(script.includes('observer.takeRecords()'), 'Must use observer.takeRecords()');
  assert.ok(script.includes('[data-markdown-root]'), 'Must skip [data-markdown-root] streaming text');
  assert.doesNotMatch(script, /addEventListener\s*\(\s*['"]pointerenter['"]/, 'Must not register pointerenter storm listener');
  assert.doesNotMatch(script, /setInterval\s*\(/, 'Must not contain periodic 15s full rescan timer');
  const attrFilterMatch = script.match(/OBSERVER_ATTRIBUTE_FILTER\s*=\s*TRANSLATABLE_ATTRS\.concat\(\[([\s\S]*?)\]\)/);
  assert.ok(attrFilterMatch, 'Must define OBSERVER_ATTRIBUTE_FILTER');
  assert.doesNotMatch(attrFilterMatch[1], /['"]class['"]/, 'OBSERVER_ATTRIBUTE_FILTER must not watch class attribute');
});

test('4. i18n engine unit tests', () => {
  const { createI18nEngine } = require(path.join(ROOT_DIR, 'src/core/i18n-engine.js'));
  const { parseEnabledValue, parseDebugValue, resolveScriptVersion } = require(path.join(ROOT_DIR, 'src/main.js'));
  const exact = JSON.parse(fs.readFileSync(exactPath, 'utf8'));
  const patterns = JSON.parse(fs.readFileSync(patternsPath, 'utf8'));

  const engine = createI18nEngine({ exact, patterns });

  assert.equal(engine.translate('Working'), '正在运行');
  assert.equal(engine.translate('  Save  '), '保存');
  assert.equal(engine.translate('Cancel\n  Sending   Message'), '取消发送消息');

  assert.equal(engine.translate('Start Best-of-3'), '启动 Best-of-3');
  assert.equal(engine.translate('No MCP servers found for "demo"'), '未找到匹配“demo”的 MCP 服务器');

  assert.equal(engine.translate('Save:'), '保存：');
  assert.equal(engine.translate('Save (Ctrl+S)'), '保存 (Ctrl+S)');

  assert.equal(engine.translate('12345'), null);
  assert.equal(engine.translate('https://antigravity.google/docs'), null);
  assert.equal(engine.translate('file:///workspace/app.js'), null);
  assert.equal(engine.translate('550e8400-e29b-41d4-a716-446655440000'), null);
  assert.equal(engine.translate('a'.repeat(300)), null);
  assert.equal(engine.translate('正在运行'), null);

  assert.equal(engine.cache.has('Working'), true);
  assert.equal(engine.translate('Working'), '正在运行');

  assert.equal(parseEnabledValue(true), true);
  assert.equal(parseEnabledValue(undefined), true);
  assert.equal(parseEnabledValue(false), false);
  assert.equal(parseEnabledValue('false'), false);
  assert.equal(parseEnabledValue(0), false);
  assert.equal(parseEnabledValue('0'), false);

  assert.equal(parseDebugValue(undefined), false);
  assert.equal(parseDebugValue(false), false);
  assert.equal(parseDebugValue('false'), false);
  assert.equal(parseDebugValue(0), false);
  assert.equal(parseDebugValue(true), true);
  assert.equal(parseDebugValue('true'), true);
  assert.equal(parseDebugValue(1), true);
  assert.equal(parseDebugValue('1'), true);
  assert.equal(resolveScriptVersion('2.8.1'), '2.8.1');
  assert.equal(resolveScriptVersion(''), 'dev');
});

test('5. branch discovery, smart sorting, capping, and search filtering unit tests', () => {
  const {
    collectWorkspaceBranches,
    sortBranches,
    filterAndCapBranches
  } = require(path.join(ROOT_DIR, 'src/features/branch-indicator.js'));

  const mockState = {
    vcsWorkspaceState: {
      byWorkspaceUri: {
        'conv-1\0file:///workspace/demo': {
          vcsType: 1,
          currentRef: 'feat/popover',
          targetBranch: 'main',
          upstreamBranch: 'origin/feat/popover'
        }
      }
    },
    repoInfoApi: {
      queries: {
        q1: {
          data: {
            'file:///workspace/demo': {
              repoUri: 'file:///workspace/demo',
              currentBranch: 'feat/popover',
              branches: ['zeta', 'dev', 'main', 'alpha', 'master', 'develop', 'feat/popover'],
              branchWorktrees: {
                'hotfix/login': '/tmp/wt-login',
                'main': '/tmp/wt-main'
              }
            },
            'file:///workspace/other': {
              repoUri: 'file:///workspace/other',
              currentBranch: 'unrelated',
              branches: ['unrelated']
            }
          }
        }
      }
    }
  };

  const collected = collectWorkspaceBranches(mockState, 'conv-1', 'file:///workspace/demo');
  assert.ok(collected.includes('feat/popover'));
  assert.ok(collected.includes('origin/feat/popover'));
  assert.ok(collected.includes('hotfix/login'));
  assert.ok(!collected.includes('unrelated'), 'Must not include branches from other repos');
  assert.equal(new Set(collected).size, collected.length, 'Collected branches must be deduplicated');

  const sorted = sortBranches(collected, 'feat/popover');
  assert.deepEqual(sorted.slice(0, 5), ['feat/popover', 'main', 'master', 'develop', 'dev']);
  assert.deepEqual(sorted.slice(5), ['alpha', 'hotfix/login', 'origin/feat/popover', 'zeta']);

  const manyBranches = ['feat/active', 'main', 'develop'];
  for (let i = 1; i <= 30; i++) {
    manyBranches.push(`feature/task-${String(i).padStart(2, '0')}`);
  }
  const sortedMany = sortBranches(manyBranches, 'feat/active');
  assert.equal(sortedMany.length, 33);

  const initialView = filterAndCapBranches(sortedMany, '', 20);
  assert.equal(initialView.items.length, 20);
  assert.equal(initialView.total, 33);
  assert.equal(initialView.capped, true);
  assert.equal(initialView.isFiltered, false);
  assert.equal(initialView.items[0], 'feat/active');

  const searched = filterAndCapBranches(sortedMany, 'task-30', 20);
  assert.deepEqual(searched.items, ['feature/task-30']);
  assert.equal(searched.total, 33);
  assert.equal(searched.matchedCount, 1);
  assert.equal(searched.capped, false);
  assert.equal(searched.isFiltered, true);

  const multiToken = filterAndCapBranches(sortedMany, 'FEATURE 29', 20);
  assert.deepEqual(multiToken.items, ['feature/task-29']);

  const noMatch = filterAndCapBranches(sortedMany, 'nonexistent-xyz', 20);
  assert.deepEqual(noMatch.items, []);
  assert.equal(noMatch.matchedCount, 0);

  // 数百个分支时搜索结果也受渲染上限保护，避免单字母触发大量 DOM 节点
  const hundreds = ['main', 'master'];
  for (let i = 1; i <= 350; i++) {
    hundreds.push(`feat/branch-${String(i).padStart(3, '0')}`);
  }
  const broadSearch = filterAndCapBranches(sortBranches(hundreds, 'main'), 'feat', 20, 50);
  assert.equal(broadSearch.total, 352);
  assert.equal(broadSearch.matchedCount, 350);
  assert.equal(broadSearch.items.length, 50);
  assert.equal(broadSearch.capped, true);
  assert.equal(broadSearch.isFiltered, true);

  const exactSearch = filterAndCapBranches(sortBranches(hundreds, 'main'), 'branch-349', 20, 50);
  assert.deepEqual(exactSearch.items, ['feat/branch-349']);
  assert.equal(exactSearch.capped, false);
});

test('6. worktree branch resolution, newConvoWorkspace, and VCS subscription transition', () => {
  const {
    vcsKey,
    isConversationEnvPending,
    getWorkspaceUriForConversation,
    resolveBranchInfo,
    collectWorkspaceBranches,
    createVcsSubscriptionManager
  } = require(path.join(ROOT_DIR, 'src/features/branch-indicator.js'));

  const worktreeUri = 'file:///workspace/demo-worktrees/feat-wt';
  const mainRepoUri = 'file:///workspace/demo';
  const cascadeId = 'conv-wt-1';

  const wtState = {
    newConvoWorkspace: {
      workspaceUrisByCascadeId: {
        [cascadeId]: [worktreeUri]
      },
      convosWithPendingCreationEnvs: {
        [cascadeId]: 'worktree'
      }
    },
    conversation: {
      startingConversations: [{ conversationId: 'conv-wt-2', status: 'sendingInitial' }]
    },
    vcsWorkspaceState: {
      byWorkspaceUri: {
        [vcsKey(worktreeUri, cascadeId)]: { vcsType: 0 }
      }
    },
    repoInfoApi: {
      queries: {
        q1: {
          data: {
            [mainRepoUri]: {
              repoUri: mainRepoUri,
              currentBranch: 'main',
              branches: ['main', 'develop', 'feat/wt'],
              branchWorktrees: {
                'feat/wt': '/workspace/demo-worktrees/feat-wt'
              }
            }
          }
        }
      }
    }
  };

  assert.equal(getWorkspaceUriForConversation(wtState, cascadeId), worktreeUri);
  assert.equal(isConversationEnvPending(wtState, cascadeId), true);
  assert.equal(isConversationEnvPending(wtState, 'conv-wt-2'), true);
  assert.equal(isConversationEnvPending(wtState, 'conv-ready'), false);

  // vcsType=0 时回退匹配 branchWorktrees，返回精确的 worktree 分支而非主仓 main
  const wtInfo = resolveBranchInfo(wtState, cascadeId, worktreeUri);
  assert.ok(wtInfo);
  assert.equal(wtInfo.branch, 'feat/wt');
  assert.equal(wtInfo.workspaceUri, worktreeUri);

  // 新建子分支/worktree 仍在创建中且尚未拿到子分支信息时，不回退闪现主仓 main
  const pendingSubBranchState = {
    newConvoWorkspace: {
      workspaceUrisByCascadeId: { 'conv-new-sub': [mainRepoUri] },
      convosWithPendingCreationEnvs: { 'conv-new-sub': 'copy' }
    },
    vcsWorkspaceState: { byWorkspaceUri: {} },
    repoInfoApi: wtState.repoInfoApi
  };
  assert.equal(resolveBranchInfo(pendingSubBranchState, 'conv-new-sub', mainRepoUri), null);

  // 刚切到新 worktree 路径但 branchWorktrees 和 vcsWorkspaceState 尚未更新时，也不闪现主仓 main
  const freshWtState = {
    newConvoWorkspace: { workspaceUrisByCascadeId: {} },
    vcsWorkspaceState: { byWorkspaceUri: {} },
    repoInfoApi: wtState.repoInfoApi
  };
  assert.equal(resolveBranchInfo(freshWtState, 'conv-new-sub', 'file:///workspace/demo/worktrees/sub-new'), null);

  // 非 pending 且就是主仓根路径时，正常回退到主仓 currentBranch
  const mainCheckoutInfo = resolveBranchInfo(freshWtState, 'conv-main', mainRepoUri);
  assert.ok(mainCheckoutInfo);
  assert.equal(mainCheckoutInfo.branch, 'main');

  // worktree 弹窗也能收集到主仓全部历史分支
  const wtBranches = collectWorkspaceBranches(wtState, cascadeId, worktreeUri);
  assert.ok(wtBranches.includes('feat/wt'));
  assert.ok(wtBranches.includes('main'));
  assert.ok(wtBranches.includes('develop'));

  // 订阅切换：从主仓 URI 切到新 worktree URI 时自动退订旧键并订阅新键
  const dispatched = [];
  const fakeStore = { dispatch: (action) => dispatched.push(action) };
  const subMgr = createVcsSubscriptionManager();

  const desired1 = new Map([[vcsKey(mainRepoUri, cascadeId), { workspaceUri: mainRepoUri, conversationId: cascadeId }]]);
  subMgr.sync(fakeStore, desired1, wtState);
  assert.equal(dispatched.length, 1);
  assert.equal(dispatched[0].type, 'vcsWorkspaceState/vcsSubscribe');
  assert.equal(dispatched[0].payload.workspaceUri, mainRepoUri);

  const desired2 = new Map([[vcsKey(worktreeUri, cascadeId), { workspaceUri: worktreeUri, conversationId: cascadeId }]]);
  subMgr.sync(fakeStore, desired2, wtState);
  assert.equal(dispatched.length, 3);
  assert.equal(dispatched[1].type, 'vcsWorkspaceState/vcsUnsubscribe');
  assert.equal(dispatched[1].payload.workspaceUri, mainRepoUri);
  assert.equal(dispatched[2].type, 'vcsWorkspaceState/vcsSubscribe');
  assert.equal(dispatched[2].payload.workspaceUri, worktreeUri);

  subMgr.cleanup(fakeStore);
  assert.equal(subMgr.subscriptions.size, 0);
});

test('7. auto-translate filter, Google response parser, batching and persistence', async () => {
  const {
    isAutoTranslatableText,
    buildGoogleTranslateUrl,
    parseGoogleTranslateResponse,
    createAutoTranslator
  } = require(path.join(ROOT_DIR, 'src/features/auto-translate.js'));

  assert.equal(isAutoTranslatableText('New Workspace'), true);
  assert.equal(isAutoTranslatableText('Enable auto-save for drafts'), true);
  assert.equal(isAutoTranslatableText('已经翻译好的中文'), false);
  assert.equal(isAutoTranslatableText('https://antigravity.google.com/remote'), false);
  assert.equal(isAutoTranslatableText('package.json'), false);
  assert.equal(isAutoTranslatableText('getRepoInfos'), false);
  assert.equal(isAutoTranslatableText('snake_case_id'), false);
  assert.equal(isAutoTranslatableText('Gemini Neon Medium'), false);
  assert.equal(isAutoTranslatableText('Ctrl+Shift+P'), false);
  assert.equal(isAutoTranslatableText('v2.5.0'), false);
  // 斜杠命令名（纯小写单词）绝对不能进入自动翻译
  assert.equal(isAutoTranslatableText('schedule'), false);
  assert.equal(isAutoTranslatableText('plan'), false);
  assert.equal(isAutoTranslatableText('goal'), false);
  assert.equal(isAutoTranslatableText('swarm'), false);
  assert.equal(isAutoTranslatableText('compact'), false);
  assert.equal(isAutoTranslatableText('btw'), false);
  // 独立品牌名绝对不能进入自动翻译（防止直译成“谷歌反重力”）
  assert.equal(isAutoTranslatableText('Google Antigravity'), false);
  assert.equal(isAutoTranslatableText('Antigravity'), false);
  assert.equal(isAutoTranslatableText('Antigravity IDE'), false);
  assert.equal(isAutoTranslatableText('Google Antigravity Remote Control'), false);
  // 包含品牌名的正常 UI 句子仍允许自动翻译
  assert.equal(isAutoTranslatableText('Antigravity is syncing your settings'), true);

  const url = buildGoogleTranslateUrl('Hello World', 'en', 'zh-CN');
  assert.ok(url.startsWith('https://translate.googleapis.com/translate_a/single?client=gtx'));
  assert.equal(parseGoogleTranslateResponse([[['你好世界', 'Hello World']]]), '你好世界');

  const exactDict = Object.create(null);
  const cache = new Map();
  let savedDict = null;
  const translatedEvents = [];

  const translator = createAutoTranslator({
    exactDict,
    translationCache: cache,
    bootDelayMs: 0,
    loadDict: () => Promise.resolve({
      'Cached Label': '已缓存标签',
      'Google Antigravity': '谷歌反重力'
    }),
    saveDict: (d) => { savedDict = { ...d }; },
    requestJson: async (reqUrl) => {
      const q = new URL(reqUrl).searchParams.get('q') || '';
      const lines = q.split('\n');
      const map = {
        'Quick Action': '快捷操作',
        'Switch Branch': '切换分支'
      };
      return [lines.map((line, idx) => [(map[line] || line) + (idx < lines.length - 1 ? '\n' : ''), line])];
    },
    onTranslated: (src, zh, targets) => {
      translatedEvents.push({ src, zh, count: targets.length });
    }
  });

  await translator.ready;
  assert.equal(exactDict['Cached Label'], '已缓存标签');
  assert.equal(exactDict['Google Antigravity'], undefined);

  const fakeNode1 = { nodeType: 3 };
  const fakeNode2 = { nodeType: 3 };
  assert.equal(translator.enqueue('Quick Action', fakeNode1), true);
  assert.equal(translator.enqueue('Switch Branch', fakeNode2), true);
  assert.equal(translator.enqueue('Cached Label', fakeNode1), false);
  assert.equal(translator.enqueue('Google Antigravity', fakeNode1), false);
  assert.equal(translator.enqueue('package.json', fakeNode1), false);

  await new Promise((r) => setTimeout(r, 400));
  assert.equal(exactDict['Quick Action'], '快捷操作');
  assert.equal(exactDict['Switch Branch'], '切换分支');
  assert.equal(cache.get('Quick Action'), '快捷操作');
  assert.equal(translatedEvents.length, 2);

  await new Promise((r) => setTimeout(r, 900));
  assert.ok(savedDict);
  assert.equal(savedDict['Quick Action'], '快捷操作');
  assert.equal(savedDict['Switch Branch'], '切换分支');
  assert.equal(savedDict['Google Antigravity'], undefined);
});

test('8. i18n runtime ignores <head> and <title> so page/session title is never translated', () => {
  const { startI18nRuntime } = require(path.join(ROOT_DIR, 'src/core/i18n-engine.js'));

  function makeEl(tagName, attrs = {}) {
    return {
      nodeType: 1,
      tagName,
      isConnected: true,
      className: '',
      childElementCount: 0,
      firstChild: null,
      lastChild: null,
      nextSibling: null,
      previousSibling: null,
      parentElement: null,
      parentNode: null,
      getAttribute(name) { return Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null; },
      hasAttribute(name) { return Object.prototype.hasOwnProperty.call(attrs, name); },
      setAttribute(name, val) { attrs[name] = String(val); },
      matches() { return false; },
      closest() { return null; },
      querySelector() { return null; },
      querySelectorAll() { return []; }
    };
  }

  function makeText(val) {
    return {
      nodeType: 3,
      nodeValue: val,
      isConnected: true,
      parentElement: null,
      parentNode: null,
      nextSibling: null,
      previousSibling: null
    };
  }

  function appendChild(parent, child) {
    child.parentNode = parent;
    child.parentElement = parent;
    if (!parent.firstChild) {
      parent.firstChild = child;
      parent.lastChild = child;
    } else {
      parent.lastChild.nextSibling = child;
      child.previousSibling = parent.lastChild;
      parent.lastChild = child;
    }
    if (child.nodeType === 1) parent.childElementCount++;
    return child;
  }

  const html = makeEl('HTML');
  const head = appendChild(html, makeEl('HEAD'));
  const titleEl = appendChild(head, makeEl('TITLE'));
  const titleText = appendChild(titleEl, makeText('Working'));
  const body = appendChild(html, makeEl('BODY'));
  const labelEl = appendChild(body, makeEl('DIV'));
  const labelText = appendChild(labelEl, makeText('Working'));

  const mockRoot = {
    __AGY_I18N_DATA__: { exact: { Working: '正在运行' }, patterns: [] },
    __AGY_AUTO_TRANSLATE_ENABLED__: false,
    document: {
      documentElement: html,
      body,
      readyState: 'complete',
      location: { pathname: '/' },
      querySelectorAll() { return []; }
    }
  };

  startI18nRuntime(mockRoot);
  mockRoot.__AGY_RUN_FULL_SCAN__();

  assert.equal(titleText.nodeValue, 'Working', '<title> text must never be translated');
  assert.equal(labelText.nodeValue, '正在运行', '<body> UI text should still be translated');
});

test('9. page title sync resolves session title from Redux/DOM and updates document.title', () => {
  const {
    DEFAULT_PAGE_TITLE,
    cleanSessionTitle,
    extractConversationIdFromPath,
    resolveSessionPageTitle,
    initPageTitleSync
  } = require(path.join(ROOT_DIR, 'src/features/page-title.js'));

  assert.equal(cleanSessionTitle('  修复标题显示问题  '), '修复标题显示问题');
  assert.equal(cleanSessionTitle('Google Antigravity'), '');
  assert.equal(cleanSessionTitle('谷歌反重力'), '');
  assert.equal(cleanSessionTitle('5m'), '');
  assert.equal(cleanSessionTitle('2分钟前'), '');
  assert.equal(
    extractConversationIdFromPath('/remote/conversations/a70abc5c-35e2-47a9-9c96-18df4f3a2d57'),
    'a70abc5c-35e2-47a9-9c96-18df4f3a2d57'
  );

  // 1) 从 Redux trajectorySummaries 提取当前会话标题
  const activeId = 'a70abc5c-35e2-47a9-9c96-18df4f3a2d57';
  const stateActive = {
    conversation: { convoState: { type: 'active', cascadeId: activeId } },
    trajectorySummaries: {
      summaries: {
        [activeId]: { summary: '排查浏览器标题变谷歌反重力问题' }
      }
    }
  };
  assert.equal(resolveSessionPageTitle(stateActive, null), '排查浏览器标题变谷歌反重力问题');

  // 2) 非活跃会话（如首页/设置页）应返回空，恢复默认标题
  const stateIdle = {
    conversation: { convoState: { type: 'home' } },
    trajectorySummaries: stateActive.trajectorySummaries
  };
  assert.equal(resolveSessionPageTitle(stateIdle, null), '');

  // 3) Redux 暂无标题时从侧边栏匹配当前会话行并跳过时间戳
  const fakeSidebarRow = {
    getAttribute(attr) { return attr === 'data-cascade-id' ? activeId : null; },
    querySelector(sel) {
      if (sel === 'a[href]' || sel === 'a') {
        return {
          getAttribute(attr) { return attr === 'href' ? `/conversations/${activeId}` : null; },
          textContent: '2m 侧边栏会话名',
          querySelectorAll() {
            return [
              {
                hasAttribute(a) { return a === 'data-screenshot-volatile'; },
                classList: { contains: () => false },
                textContent: '2m'
              },
              {
                hasAttribute() { return false; },
                classList: { contains: () => false },
                getAttribute() { return null; },
                textContent: '侧边栏会话名'
              }
            ];
          }
        };
      }
      return null;
    }
  };
  const mockDom = {
    location: { pathname: `/conversations/${activeId}` },
    querySelector(sel) {
      if (sel === '[data-testid="conversation-view"]') {
        return { getAttribute: (a) => (a === 'data-cascade-id' ? activeId : null) };
      }
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '[data-testid="conversation-row-sidebar"]') return [fakeSidebarRow];
      return [];
    }
  };
  assert.equal(resolveSessionPageTitle(null, mockDom), '侧边栏会话名');

  // 4) initPageTitleSync 自动根据 Redux 切换和退出会话更新 document.title
  let currentState = stateActive;
  let subscriber = null;
  const fakeStore = {
    getState: () => currentState,
    subscribe: (fn) => { subscriber = fn; return () => {}; }
  };
  const convViewNode = {
    __reactFiberTest: { memoizedProps: { value: { store: fakeStore } }, return: null },
    getAttribute: (a) => (a === 'data-cascade-id' ? activeId : null)
  };
  const mockDoc = {
    title: 'Google Antigravity',
    readyState: 'complete',
    location: { pathname: `/conversations/${activeId}` },
    querySelector(sel) {
      if (sel === '[data-testid="conversation-view"]') return convViewNode;
      return null;
    },
    querySelectorAll() { return []; }
  };
  const mockWindow = { document: mockDoc };
  mockWindow.top = mockWindow;
  mockWindow.self = mockWindow;

  initPageTitleSync(mockWindow);
  mockWindow.__AGY_SYNC_PAGE_TITLE__();
  assert.equal(mockDoc.title, '排查浏览器标题变谷歌反重力问题');

  // 退出会话后恢复默认标题
  currentState = stateIdle;
  mockDoc.location.pathname = '/';
  mockDoc.querySelector = (sel) => (sel === '[data-testid="conversation-list-sidebar"]' ? convViewNode : null);
  mockWindow.__AGY_SYNC_PAGE_TITLE__();
  // 5) 沙箱 iframe 场景：iframe 通过 postMessage 上报会话标题，顶层校验来源后更新 document.title
  const { isTrustedAgyMessageOrigin } = require(path.join(ROOT_DIR, 'src/features/page-title.js'));
  assert.equal(isTrustedAgyMessageOrigin('https://antigravity.static.usercontent.goog'), true);
  assert.equal(isTrustedAgyMessageOrigin('https://abc.usercontent.goog'), true);
  assert.equal(isTrustedAgyMessageOrigin('https://antigravity.google.com'), true);
  assert.equal(isTrustedAgyMessageOrigin('https://evil.example.com'), false);

  const postedMessages = [];
  const iframeDoc = {
    title: '',
    readyState: 'complete',
    location: { pathname: '/' },
    querySelector(sel) {
      if (sel === '[data-testid="conversation-view"]') return convViewNode;
      return null;
    },
    querySelectorAll() { return []; }
  };
  const iframeWin = {
    document: iframeDoc,
    top: { postMessage(msg, target) { postedMessages.push({ msg, target }); } },
    addEventListener() {}
  };
  iframeWin.self = iframeWin;
  currentState = stateActive;
  initPageTitleSync(iframeWin);
  iframeWin.__AGY_SYNC_PAGE_TITLE__();
  assert.equal(postedMessages.length, 1);
  assert.equal(postedMessages[0].msg.__agyZhMsg, 'SESSION_TITLE');
  assert.equal(postedMessages[0].msg.title, '排查浏览器标题变谷歌反重力问题');

  // 顶层空壳窗口收到可信 iframe 的 SESSION_TITLE 消息后更新标签页标题
  let topMsgHandler = null;
  const shellTopDoc = {
    title: 'Google Antigravity',
    readyState: 'complete',
    location: { pathname: '/u/3/r/demo-v2' },
    querySelector() { return null; },
    querySelectorAll() { return []; }
  };
  const shellTopWin = {
    document: shellTopDoc,
    addEventListener(type, fn) { if (type === 'message') topMsgHandler = fn; }
  };
  shellTopWin.top = shellTopWin;
  shellTopWin.self = shellTopWin;
  initPageTitleSync(shellTopWin);
  assert.equal(typeof topMsgHandler, 'function');

  // 不可信来源必须被忽略
  topMsgHandler({ origin: 'https://evil.example.com', data: { __agyZhMsg: 'SESSION_TITLE', title: '恶意标题' } });
  assert.equal(shellTopDoc.title, 'Google Antigravity');

  // 可信沙箱 iframe 来源应立即同步到顶层标题
  topMsgHandler({ origin: 'https://antigravity.static.usercontent.goog', data: { __agyZhMsg: 'SESSION_TITLE', title: '沙箱会话标题' } });
  assert.equal(shellTopDoc.title, '沙箱会话标题');
});

test('10. model quota indicator parses model-quota-panel DOM, Redux state, and switches groups by active model', () => {
  const {
    hashAccountString,
    isPersistentAccountKey,
    resolveQuotaAccountKey,
    resolveAuthSessionEpoch,
    shouldSkipCoordinatedFetch,
    normalizeQuotaGroupKey,
    getQuotaLevelColor,
    parseQuotaPanelDom,
    parseOfficialQuotaGroups,
    parseResetTextToTimestamp,
    computeNextResetDelayMs,
    extractQuotaFromReduxState,
    mergeQuotaSnapshots,
    areQuotaGroupsEqual,
    detectCurrentModelInfo
  } = require(path.join(ROOT_DIR, 'src/features/quota-indicator.js'));

  assert.equal(normalizeQuotaGroupKey('Gemini 模型'), 'gemini');
  assert.equal(normalizeQuotaGroupKey('Gemini 3.1 Pro (High)'), 'gemini');
  assert.equal(normalizeQuotaGroupKey('Gemini Neon (High)'), 'gemini');
  assert.equal(normalizeQuotaGroupKey('Claude 与 GPT 模型'), 'claudeGpt');
  assert.equal(normalizeQuotaGroupKey('Claude Sonnet 4.5'), 'claudeGpt');
  assert.equal(normalizeQuotaGroupKey('GPT-5.2'), 'claudeGpt');

  // 周限额 <= 20% 标红、21%~49% 标黄、>= 50% 标绿
  assert.equal(getQuotaLevelColor(86, 'weekly'), '#10b981');
  assert.equal(getQuotaLevelColor(50, 'weekly'), '#10b981');
  assert.equal(getQuotaLevelColor(49, 'weekly'), '#f59e0b');
  assert.equal(getQuotaLevelColor(21, 'weekly'), '#f59e0b');
  assert.equal(getQuotaLevelColor(20, 'weekly'), '#ef4444');
  assert.equal(getQuotaLevelColor(12, 'weekly'), '#ef4444');
  assert.equal(getQuotaLevelColor(20), '#ef4444');
  // 5 小时限额 < 40% 标红、40%~49% 标黄、>= 50% 标绿
  assert.equal(getQuotaLevelColor(50, 'fiveHour'), '#10b981');
  assert.equal(getQuotaLevelColor(49, 'fiveHour'), '#f59e0b');
  assert.equal(getQuotaLevelColor(40, 'fiveHour'), '#f59e0b');
  assert.equal(getQuotaLevelColor(39, 'fiveHour'), '#ef4444');
  assert.equal(getQuotaLevelColor(15, 'fiveHour'), '#ef4444');

  // 1) 精确模拟用户提供的 [data-testid="model-quota-panel"] DOM 结构（含中文文案与 SVG 进度环）
  function makeLimitRow(labelText, pctText, resetText, dashArray, dashOffset) {
    const spans = [
      { textContent: labelText, childElementCount: 0 },
      { textContent: pctText, childElementCount: 0 }
    ];
    if (resetText) spans.push({ textContent: resetText, childElementCount: 0 });
    return {
      textContent: `${labelText} ${pctText} ${resetText || ''}`,
      querySelectorAll(sel) { return sel === 'span' ? spans : []; },
      querySelector(sel) {
        if (sel === '[data-testid="quota-progress-circle"]' && dashArray !== undefined) {
          return {
            getAttribute(a) {
              if (a === 'stroke-dasharray') return String(dashArray);
              if (a === 'stroke-dashoffset') return String(dashOffset);
              return null;
            }
          };
        }
        return null;
      }
    };
  }

  function makeGroup(headerText, rows) {
    const header = { textContent: headerText };
    return {
      firstElementChild: header,
      children: [header, ...rows],
      querySelector(sel) { return sel === '[role="presentation"]' ? header : null; }
    };
  }

  const mockPanel = {
    querySelectorAll(sel) {
      if (sel !== '[role="group"]') return [];
      return [
        makeGroup('Gemini 模型', [
          makeLimitRow('周限额', '剩余 86%', '6 天 22 小时后重置', 81.68140899333463, 11.454578340594054),
          makeLimitRow('5 小时限额', '剩余 49%', '3 小时 49 分钟后重置', 81.68140899333463, 41.56256080158845)
        ]),
        makeGroup('Claude 与 GPT 模型', [
          makeLimitRow('周限额', '剩余 50%', '3 天 5 小时后重置', 81.68140899333463, 40.840704496667314),
          makeLimitRow('5 小时限额', '剩余 100%', '', 81.68140899333463, 0)
        ])
      ];
    }
  };

  const parsed = parseQuotaPanelDom(mockPanel);
  assert.ok(parsed);
  assert.equal(parsed.groups.gemini.weekly.remaining, 86);
  assert.equal(parsed.groups.gemini.weekly.resetText, '6 天 22 小时后重置');
  assert.equal(parsed.groups.gemini.fiveHour.remaining, 49);
  assert.equal(parsed.groups.gemini.fiveHour.resetText, '3 小时 49 分钟后重置');
  assert.equal(parsed.groups.claudeGpt.weekly.remaining, 50);
  assert.equal(parsed.groups.claudeGpt.weekly.resetText, '3 天 5 小时后重置');
  assert.equal(parsed.groups.claudeGpt.fiveHour.remaining, 100);
  assert.equal(parsed.groups.claudeGpt.fiveHour.resetText, '');

  // 2) 当文案不含百分比时，能从 SVG stroke-dasharray / stroke-dashoffset 准确反推百分比
  const svgOnlyPanel = {
    querySelectorAll(sel) {
      if (sel !== '[role="group"]') return [];
      return [
        makeGroup('Gemini models', [
          makeLimitRow('5-hour limit', '', '', 81.68140899333463, 41.56256080158845)
        ])
      ];
    }
  };
  const parsedSvg = parseQuotaPanelDom(svgOnlyPanel);
  assert.equal(parsedSvg.groups.gemini.fiveHour.remaining, 49);

  // 3) 精确解析官方 modelQuotaApi.queries.all.data.groups（含 Protobuf oneof remaining 与 BigInt resetTime）
  const futureFiveHoursSec = BigInt(Math.floor((Date.now() + 3 * 3600 * 1000 + 49 * 60 * 1000) / 1000));
  const futureWeeklySec = BigInt(Math.floor((Date.now() + 6 * 86400 * 1000 + 22 * 3600 * 1000) / 1000));
  const officialReduxState = {
    modelQuotaApi: {
      queries: {
        all: {
          status: 'fulfilled',
          fulfilledTimeStamp: Date.now() - 2000,
          data: {
            isInitialized: true,
            groups: [
              {
                displayName: 'Gemini models',
                buckets: [
                  {
                    bucketId: 'gemini-weekly',
                    window: 'weekly',
                    remaining: { case: 'remainingFraction', value: 0.86 },
                    resetTime: { seconds: futureWeeklySec, nanos: 0 },
                    description: 'You have used some of your weekly limit.'
                  },
                  {
                    bucketId: 'gemini-5h',
                    window: '5h',
                    remaining: { case: 'remainingFraction', value: 0.49 },
                    resetTime: { seconds: futureFiveHoursSec, nanos: 0 },
                    description: 'You have used some of your 5-hour limit.'
                  }
                ]
              },
              {
                displayName: 'Claude & GPT models',
                buckets: [
                  {
                    bucketId: 'claude-5h',
                    window: '5h',
                    remaining: { case: 'remainingFraction', value: 1 },
                    description: ''
                  }
                ]
              }
            ]
          }
        }
      }
    }
  };
  const fromOfficial = extractQuotaFromReduxState(officialReduxState);
  assert.ok(fromOfficial);
  assert.equal(fromOfficial.source, 'modelQuotaApi');
  assert.equal(fromOfficial.groups.gemini.weekly.remaining, 86);
  assert.match(fromOfficial.groups.gemini.weekly.resetText, /6 天 \d+ 小时后重置/);
  assert.equal(fromOfficial.groups.gemini.fiveHour.remaining, 49);
  assert.match(fromOfficial.groups.gemini.fiveHour.resetText, /3 小时 \d+ 分钟后重置/);
  assert.equal(fromOfficial.groups.claudeGpt.fiveHour.remaining, 100);
  assert.equal(fromOfficial.groups.claudeGpt.fiveHour.resetText, '');
  assert.ok(parseOfficialQuotaGroups(officialReduxState.modelQuotaApi.queries.all.data.groups));

  const merged = mergeQuotaSnapshots(parsed, fromOfficial);
  assert.equal(merged.groups.gemini.fiveHour.remaining, 49);
  assert.equal(merged.groups.claudeGpt.weekly.remaining, 50, 'Partial incoming update must preserve existing weekly limit');

  // 4) 根据模型选择器文本自动切换对应配额分组
  const geminiModel = detectCurrentModelInfo({
    querySelector: () => ({ textContent: 'Gemini 3.1 Pro (High)' })
  });
  assert.equal(geminiModel.groupKey, 'gemini');

  const claudeModel = detectCurrentModelInfo({
    querySelector: () => ({ textContent: 'Claude Opus 4.6' })
  });
  assert.equal(claudeModel.groupKey, 'claudeGpt');

  // 5) 多账号隔离：不同 email / 不同 /u/N 路径生成独立哈希账号键，避免切号后串用旧额度
  const acctA = resolveQuotaAccountKey({ userStatus: { email: 'Alice@Example.com' } }, { location: { pathname: '/u/0/remote/abc' } });
  const acctASame = resolveQuotaAccountKey({ userStatus: { email: '  alice@example.com ' } }, { location: { pathname: '/u/1/remote/def' } });
  const acctB = resolveQuotaAccountKey({ userStatus: { email: 'bob@example.com' } }, { location: { pathname: '/u/0/remote/abc' } });
  assert.equal(acctA, acctASame);
  assert.notEqual(acctA, acctB);
  assert.ok(acctA.startsWith('e:') && !acctA.includes('alice'));
  assert.equal(hashAccountString('alice@example.com').length, 8);

  // Redux 尚未就绪时回退按 Google 多账号路径 /u/N 隔离（含沙箱 iframe 通过 referrer 兜底）
  assert.equal(resolveQuotaAccountKey(null, { location: { pathname: '/u/1/remote/abc' } }), 'u:1');
  assert.equal(resolveQuotaAccountKey(null, { location: { pathname: '/u/2/remote/abc' } }), 'u:2');
  assert.equal(resolveQuotaAccountKey(null, { location: { pathname: '/' }, referrer: 'https://antigravity.google.com/u/3/r/demo-v2' }), 'u:3');
  assert.equal(resolveQuotaAccountKey(null, { location: { pathname: '/remote/abc' } }), 'u:0');

  // 沙箱 iframe 中必须正常初始化用量模块（不能因 window.top !== window.self 而退出）
  const { initQuotaIndicator } = require(path.join(ROOT_DIR, 'src/features/quota-indicator.js'));
  const fakeIframeQuotaWin = {
    top: {},
    document: {
      readyState: 'complete',
      location: { pathname: '/' },
      referrer: 'https://antigravity.google.com/u/3/r/demo-v2',
      querySelector() { return null; },
      querySelectorAll() { return []; }
    }
  };
  fakeIframeQuotaWin.self = fakeIframeQuotaWin;
  initQuotaIndicator(fakeIframeQuotaWin);
  assert.equal(fakeIframeQuotaWin.__AGY_QUOTA_INDICATOR_INIT__, true);
  assert.equal(fakeIframeQuotaWin.__AGY_QUOTA_DIAG__().accountKey, 'u:3');

  assert.equal(
    resolveAuthSessionEpoch({ authState: { accountSessionEpoch: 2, current: { context: { authSuccessCount: 3 } } } }),
    '2:3'
  );

  // 完整官方数据覆盖模式（replaceAll=true）不会残留旧快照分组
  const replaced = mergeQuotaSnapshots(parsed, {
    groups: { gemini: { label: 'Gemini 模型', fiveHour: { remaining: 90, resetText: '' }, weekly: null } },
    updatedAt: Date.now(),
    source: 'cloudCodeService'
  }, true);
  assert.equal(replaced.groups.gemini.fiveHour.remaining, 90);
  assert.equal(replaced.groups.claudeGpt, undefined);

  // 6) 性能不变量：存在 modelQuotaApi 时直接短路不再启发式遍历其他 Redux slice；结构比对无误；不使用 characterData 监听
  const emptyOfficialWithDecoy = {
    modelQuotaApi: { queries: { all: { data: { groups: [], isInitialized: true, readFailed: true } } } },
    userStatus: { decoyQuota: { displayName: 'Gemini', fiveHourLimit: { remainingFraction: 0.1 } } }
  };
  assert.equal(extractQuotaFromReduxState(emptyOfficialWithDecoy), null);
  assert.equal(areQuotaGroupsEqual(parsed.groups, parsed.groups), true);
  assert.equal(areQuotaGroupsEqual(parsed.groups, replaced.groups), false);
  const quotaSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/features/quota-indicator.js'), 'utf8');
  assert.doesNotMatch(quotaSrc, /characterData\s*:\s*true/, 'quota-indicator must not observe characterData on document.body');

  // 7) resetTime 精准单次闹钟计算：取 6 小时内最早的未满限额 + 2.5s 缓冲，忽略 100% 和超窗口项
  const baseNow = 1800000000000;
  assert.equal(parseResetTextToTimestamp('3 小时 49 分钟后重置', baseNow), baseNow + (3 * 3600 + 49 * 60) * 1000);
  assert.equal(parseResetTextToTimestamp('Resets in 2h 15m', baseNow), baseNow + (2 * 3600 + 15 * 60) * 1000);

  const alarmDelay = computeNextResetDelayMs({
    groups: {
      gemini: {
        fiveHour: { remaining: 49, resetAt: baseNow + 90 * 60 * 1000 },
        weekly: { remaining: 86, resetAt: baseNow + 6 * 86400 * 1000 }
      },
      claudeGpt: {
        fiveHour: { remaining: 100, resetAt: baseNow + 10 * 60 * 1000 },
        weekly: { remaining: 50, resetAt: baseNow + 40 * 60 * 1000 }
      }
    }
  }, baseNow);
  assert.equal(alarmDelay, 40 * 60 * 1000 + 2500);

  // 所有未满限额都在 6 小时之外时不创建无意义长定时器
  const tooFarDelay = computeNextResetDelayMs({
    groups: {
      gemini: {
        weekly: { remaining: 80, resetAt: baseNow + 12 * 3600 * 1000 }
      }
    }
  }, baseNow);
  assert.equal(tooFarDelay, null);

  // 8) 仅真实邮箱指纹允许落盘缓存；多标签协同刷新冷却判定；Redux readFailed 过滤与最新时间戳择优
  assert.equal(isPersistentAccountKey('e:12345678'), true);
  assert.equal(isPersistentAccountKey('u:3'), false);
  assert.equal(shouldSkipCoordinatedFetch({ updatedAt: baseNow - 30000 }, baseNow, 105000), true);
  assert.equal(shouldSkipCoordinatedFetch({ updatedAt: baseNow - 115000 }, baseNow, 105000), false);
  assert.equal(shouldSkipCoordinatedFetch(null, baseNow, 105000), false);

  const multiQueryState = {
    modelQuotaApi: {
      queries: {
        all: {
          fulfilledTimeStamp: baseNow - 50000,
          data: {
            readFailed: true,
            groups: [{ displayName: 'Gemini models', buckets: [{ window: '5h', remaining: { case: 'remainingFraction', value: 1 } }] }]
          }
        },
        'scope:fresh': {
          fulfilledTimeStamp: baseNow - 5000,
          data: {
            readFailed: false,
            groups: [{ displayName: 'Gemini models', buckets: [{ window: '5h', remaining: { case: 'remainingFraction', value: 0.35 } }] }]
          }
        }
      }
    }
  };
  const pickedFresh = extractQuotaFromReduxState(multiQueryState);
  assert.ok(pickedFresh);
  assert.equal(pickedFresh.groups.gemini.fiveHour.remaining, 35);
  assert.equal(pickedFresh.updatedAt, baseNow - 5000);
});

test('11. shared DOM bus multiplexes multiple subscribers onto a single MutationObserver', () => {
  const {
    filterDomBusMutations,
    getSharedDomBus
  } = require(path.join(ROOT_DIR, 'src/core/dom-bus.js'));

  const viewportEl = {
    nodeType: 1,
    getAttribute: () => null,
    closest: (sel) => (sel === '[data-testid="autoscroll-viewport"]' ? viewportEl : null)
  };
  const ownBadgeEl = {
    nodeType: 1,
    getAttribute: (a) => (a === 'data-testid' ? 'agy-quota-badge' : null),
    closest: () => null
  };
  const foreignEl = {
    nodeType: 1,
    getAttribute: (a) => (a === 'data-testid' ? 'model-quota-panel' : null),
    closest: () => null
  };
  const containerEl = {
    nodeType: 1,
    getAttribute: () => null,
    closest: () => null
  };

  const filtered = filterDomBusMutations([
    { type: 'childList', target: viewportEl, addedNodes: [foreignEl], removedNodes: [] },
    { type: 'childList', target: containerEl, addedNodes: [ownBadgeEl], removedNodes: [] },
    { type: 'childList', target: containerEl, addedNodes: [foreignEl], removedNodes: [] }
  ]);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].addedNodes[0], foreignEl);

  let createdObservers = 0;
  let disconnectCount = 0;
  let capturedCallback = null;
  let capturedOptions = null;
  class FakeMutationObserver {
    constructor(cb) {
      createdObservers++;
      capturedCallback = cb;
    }
    observe(_target, opts) {
      capturedOptions = opts;
    }
    disconnect() {
      disconnectCount++;
    }
  }

  const fakeRoot = {
    MutationObserver: FakeMutationObserver,
    document: { body: containerEl, readyState: 'complete' }
  };

  const bus1 = getSharedDomBus(fakeRoot);
  const bus2 = getSharedDomBus(fakeRoot);
  assert.equal(bus1, bus2);

  let countA = 0;
  let countB = 0;
  const unsubA = bus1.subscribe((muts) => { countA += muts.length; });
  const unsubB = bus1.subscribe((muts) => { countB += muts.length; });

  assert.equal(createdObservers, 1, 'Multiple subscribers must share exactly one MutationObserver');
  assert.equal(bus1.getListenerCount(), 2);
  assert.equal(capturedOptions.characterData, undefined, 'Shared DOM bus must not enable characterData');

  capturedCallback([{ type: 'childList', target: containerEl, addedNodes: [foreignEl], removedNodes: [] }]);
  assert.equal(countA, 1);
  assert.equal(countB, 1);

  unsubA();
  assert.equal(disconnectCount, 0);
  unsubB();
  assert.equal(disconnectCount, 1);
  assert.equal(bus1.isObserving(), false);
});
