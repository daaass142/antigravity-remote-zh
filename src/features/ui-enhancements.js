// 菜单描述自动换行并隐藏下载桌面客户端按钮
function injectUiEnhancementStyles(doc) {
  var targetDoc = doc || (typeof document !== 'undefined' ? document : null);
  if (!targetDoc) return;
  if (targetDoc.getElementById('agy-remote-ui-style')) return;
  var style = targetDoc.createElement('style');
  style.id = 'agy-remote-ui-style';
  style.textContent = [
    '[data-testid="menu-option-description"] {',
    '  white-space: normal !important;',
    '  overflow: visible !important;',
    '  text-overflow: clip !important;',
    '  overflow-wrap: anywhere !important;',
    '  word-break: break-word !important;',
    '  line-height: 1.35 !important;',
    '}',
    'div:has(> [data-testid="menu-option-description"]) {',
    '  align-items: flex-start !important;',
    '  height: auto !important;',
    '  min-height: 28px !important;',
    '}',
    '[data-testid="download-desktop-app-button"],',
    'a[href*="antigravity.google/download"] {',
    '  display: none !important;',
    '}'
  ].join('\n');
  (targetDoc.head || targetDoc.documentElement).appendChild(style);
}

// @node-exports-start
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    injectUiEnhancementStyles: injectUiEnhancementStyles
  };
}
// @node-exports-end
