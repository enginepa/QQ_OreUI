/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/OreUI (https://github.com/Spectrollay-OreUI/OreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 主窗口与会话窗口壳层、标题栏、左侧导航栏与会话列表 OreUI 化样式（注入 kinds: ['main', 'chat']）。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildMainShellCss(config) {
    if (!config.enabled) return '';

    const parts = [];

    if (config.sidebarStyle) {
        parts.push(`
/* ==================== 主容器与顶部窗口控制栏 ==================== */
body .global-container,
body[is-base-theme="true"] .global-container,
body[is-simple-theme="true"] .global-container,
body[q-theme="dark"][is-base-theme="true"] .global-container,
body[q-platform="win32"][is-base-theme="true"]:not([q-theme="dark"]):not(.acrylic) .global-container {
    background: var(--oreui-bg-nav) !important;
    background-image: none !important;
}

body .titlebar .window-controls-container .window-icon-bg,
body .window-control-area .window-icon-bg {
    border-radius: 0 !important;
    border: 1px solid transparent;
    transition: background-color 0.08s ease;
}

body .titlebar .window-controls-container .window-icon-bg:not(.inactive):hover,
body .window-control-area .window-icon-bg:hover {
    background-color: var(--oreui-bg-hover) !important;
    border-color: var(--oreui-border-outer);
}

body .titlebar .window-controls-container div.window-icon-bg.window-close-bg:hover,
body .titlebar .window-controls-container div.window-icon-bg.window-close-bg:active {
    background-color: #CA3636 !important;
    border-color: var(--oreui-border-outer) !important;
}

/* ==================== 左侧主功能导航栏 (.sidebar / .nav) ==================== */
body .container-content .container-sidebar,
body .sidebar {
    background-color: var(--oreui-bg-sidebar) !important;
    border-right: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset -2px 0 var(--oreui-bevel-bottom);
}

body .sidebar .sidebar__avatar .avatar,
body .sidebar .sidebar__avatar .avatar img,
body .sidebar .sidebar__avatar img,
body .online-avatar,
body .online-avatar img {
    border-radius: 2px !important;
}

body .sidebar .sidebar__avatar .avatar,
body .online-avatar {
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow: 0 2px 0 rgba(0, 0, 0, 0.35);
    overflow: hidden;
}

body .sidebar .func-menu .func-menu__item_wrap {
    display: flex !important;
    justify-content: center !important;
    width: 100% !important;
}

body .sidebar .nav .nav-item:not(.nav-item-weather),
body .sidebar .func-menu .func-menu__item {
    width: 36px !important;
    height: 36px !important;
    min-width: 36px !important;
    max-width: 36px !important;
    padding: 0 !important;
    margin: 2px auto !important;
    box-sizing: border-box !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
}

body .sidebar .func-menu .func-menu__item .icon-item,
body .sidebar .nav .nav-item .icon-item {
    width: 100% !important;
    height: 100% !important;
    padding: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
}

body .sidebar .item-mail__activator-wrapper {
    padding: 0 !important;
}

body .sidebar .func-menu-more-component,
body .sidebar .func-menu-more-component .sidebar-more-wrapper {
    width: 100% !important;
    height: 100% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    position: relative !important;
}

body .sidebar .func-menu-more-component .sidebar-conflict-reminder-icon {
    top: 2px !important;
    right: 2px !important;
    width: 12px !important;
    height: 12px !important;
    font-size: 12px !important;
    line-height: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    pointer-events: none;
}

body .sidebar .func-menu-more-component .sidebar-conflict-reminder-icon svg {
    width: 12px !important;
    height: 12px !important;
}

body .sidebar .func-menu-more-component .update-badge .q-badge-sub {
    top: 3px !important;
    right: 3px !important;
}

body .sidebar .sidebar__lower .func-menu__item.pin-tips:before {
    border-radius: 0 !important;
}

body .sidebar .item-mail__badge .q-badge-sub {
    right: -4px !important;
    top: -4px !important;
    left: auto !important;
    margin: 0 !important;
    transform: none !important;
}

body .sidebar .item-mail__badge .q-badge-dot,
body .sidebar .item-mail__badge .q-badge-dot__large {
    width: 6px !important;
    height: 6px !important;
    margin: 0 !important;
}

body .sidebar .q-tooltips__content,
body .sidebar .sidebar-tooltips__content {
    margin-left: 8px !important;
}

body .nav .nav-item,
body .func-menu .func-menu__item,
body .sidebar-promo {
    border-radius: 0 !important;
    border: 2px solid transparent;
    transition: background-color 0.08s ease, border-color 0.08s ease;
}

body .func-menu .func-menu__item .icon-item:before,
body .nav .nav-item .icon-item:before {
    border-radius: 0 !important;
    background: transparent !important;
}

body .nav .nav-item:hover,
body .func-menu .func-menu__item:hover,
body .sidebar-promo:hover {
    background-color: var(--oreui-bg-hover) !important;
    border-color: var(--oreui-border-outer) !important;
    box-shadow:
        inset 1px 1px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom);
}

body .nav .nav-item.nav-item-active,
body .nav .nav-item[aria-selected="true"],
body .nav .nav-item[data-active="true"],
body .func-menu .func-menu__item.active {
    background-color: var(--oreui-bg-elevated) !important;
    border-color: var(--oreui-border-outer) !important;
    box-shadow:
        inset 3px 0 0 var(--oreui-accent-bright),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
}

body .nav .nav-divider {
    height: 2px !important;
    width: 28px !important;
    background: var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-bevel-top);
}

body .sidebar .beta-text {
    font-family: var(--oreui-font-display);
}
`);
    }

    if (config.recentListStyle) {
        parts.push(`
/* ==================== 会话列表与搜索栏 (.two-col-layout / .recent-contact) ==================== */
body .two-col-layout .two-col-layout__aside {
    background-color: var(--oreui-bg-list) !important;
    border-right: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    border-radius: 0 !important;
}

body .two-col-layout .two-col-layout__main {
    border-radius: 0 !important;
}

body .contact-top,
body .recent-contact .contact-top {
    background-color: var(--oreui-bg-panel);
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer);
    box-shadow: inset 0 1px var(--oreui-bevel-top);
}

body .contact-adder-btn,
body .contact-adder-btn:hover:after,
body .contact-adder-btn:active:after {
    border-radius: 0 !important;
}

body .contact-adder-btn {
    background-color: var(--oreui-bg-elevated) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        inset 1px 1px var(--oreui-specular-tl);
}

body .recent-contact .list-item,
body .recent-contact .across-mode.list-item {
    border-bottom: 1px solid var(--oreui-divider);
}

body .list-item--rounded-style .list-item__container:before,
body .list-item .list-item__container,
body .list-item .list-item__container:before,
body .list-item .list-item__container .list-item__content,
body .list-item .list-item__container .list-item__content:before,
body .across-mode.list-item:before,
body .recent-contact-item .item__content,
body .recent-contact-item .item__content:before,
body .recent-contact-item .item__content:after {
    border-radius: 0 !important;
    transition: background-color 0.08s ease;
}

body .list-item .list-item__container .list-item__content:hover,
body .list-item--rounded-style .list-item__container:hover:before,
body .across-mode.list-item:hover:before,
body .recent-contact-item:hover .item__content:before {
    background: var(--oreui-bg-hover) !important;
}

body .list-item .list-item__container .list-item__content:active,
body .list-item--rounded-style .list-item__container:active:before,
body .across-mode.list-item:active:before,
body .recent-contact-item:active .item__content:before {
    background: var(--oreui-bg-pressed) !important;
}

body .across-mode.list-item--selected:before,
body .list-item--selected .list-item__content,
body .list-item .list-item__container .list-item__content.active,
body .recent-contact-item.recent-contact-item--selected .item__content:before {
    background: var(--oreui-bg-active) !important;
    box-shadow:
        inset 4px 0 0 var(--oreui-accent-bright),
        inset 0 2px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
}

body .list-item .list-item__avatar .avatar,
body .list-item .list-item__avatar .avatar img,
body .list-item .list-item__avatar img,
body .recent-contact-item .item__avatar .avatar,
body .recent-contact-item .item__avatar .avatar img,
body .recent-contact-item .item__avatar img {
    border-radius: 2px !important;
}

body .list-item .list-item__avatar .avatar,
body .recent-contact-item .item__avatar .avatar {
    border: 2px solid var(--oreui-border-outer) !important;
    overflow: hidden;
}

body .list-item .list-item__title .main-info,
body .recent-contact-item .item__title .main-info {
    font-weight: 600;
}

body .list-item .list-item__title .secondary-info,
body .recent-contact-item .item__title .secondary-info {
    font-family: var(--oreui-font-ui);
    font-variant-numeric: tabular-nums;
    color: var(--oreui-text-muted);
}

body .list-item .summary-bubble .q-badge-num,
body .list-item .summary-bubble .q-badge-text,
body .recent-contact-item .summary-bubble .q-badge-num,
body .recent-contact-item .summary-bubble .q-badge-text {
    border-radius: 0 !important;
    border: 1px solid var(--oreui-border-outer);
    font-family: var(--oreui-font-ui) !important;
    font-weight: 700 !important;
    font-variant-numeric: tabular-nums;
    line-height: 1 !important;
}
`);
    }

    return parts.join('\n');
}
