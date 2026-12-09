/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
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
html body .global-container[class],
html body[is-base-theme="true"] .global-container[class],
html body[is-simple-theme="true"] .global-container[class],
html body[is-simple-theme="true"][q-theme="dark"] .global-container[class],
html body[q-theme="dark"][is-base-theme="true"] .global-container[class],
html body.acrylic[q-platform="win32"][q-theme="dark"][is-base-theme="true"] .global-container[class],
html body[q-platform="win32"][is-base-theme="true"]:not([q-theme="dark"]):not(.acrylic) .global-container[class] {
    background: var(--oreui-bg-nav) !important;
    background-image: none !important;
}

html body .dark-mode-overlay {
    display: none !important;
    background: transparent !important;
}

html body .global-container .container-content,
html body .container-content {
    border-radius: 0 !important;
}

html body .global-container .container-content .container-content-view[class],
html body[q-theme="dark"] .global-container .container-content .container-content-view[class],
html body[is-base-theme="true"][q-theme="dark"] .global-container .container-content .container-content-view[class],
html body[is-simple-theme="true"][q-theme="dark"] .global-container .container-content .container-content-view[class] {
    background: var(--oreui-bg-chat) !important;
}

/* ==================== 顶部用户信息栏与天气小组件 (.topbar) ==================== */
body .topbar .topbar-logo,
body .topbar .topbar-profile .user-profile-card__menu .q-icon,
body .topbar .topbar-profile .user-profile-card__menu .q-svg-icon.q-icon {
    color: var(--oreui-icon-secondary) !important;
}

body .topbar .topbar-profile .profile-nickname,
body .topbar .topbar-profile .profile-nickname__text {
    color: var(--oreui-text-primary) !important;
}

body .topbar .topbar-profile .profile_longnick .profile_signature,
body .topbar .topbar-profile .weather-widget,
body .topbar .topbar-profile .weather-widget__title,
body .topbar .topbar-profile .ai-assistant-entry__title {
    color: var(--oreui-text-muted) !important;
}

body .topbar .topbar-profile .profile_longnick .profile_signature,
body .topbar .topbar-profile .profile_longnick .profile_signature:focus-visible,
body .topbar .topbar-profile .profile_longnick .profile_signature_input,
body .topbar .topbar-profile .weather-widget,
body .topbar .topbar-profile .user-profile-card__menu .icon-item,
body .topbar .topbar-profile .user-profile-card__menu .icon-item:before,
body .mini-fishing-entry-bubble {
    border-radius: 0 !important;
}

body .topbar .topbar-profile .profile_longnick .profile_signature:hover,
body .topbar .topbar-profile .weather-widget:hover {
    background-color: var(--oreui-bg-hover) !important;
    color: var(--oreui-text-primary) !important;
}

body .topbar .topbar-profile .profile_longnick .profile_signature_input {
    background-color: var(--oreui-bg-input) !important;
    border: 1px solid var(--oreui-accent-bright) !important;
    color: var(--oreui-text-primary) !important;
    caret-color: var(--oreui-accent-bright) !important;
}

body .topbar .topbar-divider {
    background-color: var(--oreui-divider) !important;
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
html body .container-content .container-sidebar,
html body .sidebar,
html body .sidebar-nav[class],
html body[q-theme="dark"] .sidebar-nav[class],
html body[is-base-theme="true"][q-theme="dark"] .sidebar-nav[class],
html body[is-simple-theme="true"][q-theme="dark"] .sidebar-nav[class] {
    background: var(--oreui-bg-sidebar) !important;
    background-color: var(--oreui-bg-sidebar) !important;
}

body .container-content .container-sidebar,
body .sidebar {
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
body .nav .nav-item .icon-item:before,
body .sidebar .nav-item .tab-item-mask,
body .sidebar .nav-item .tab-item-img-mask,
body .sidebar .more-item .mask,
body .sidebar .nav-item-tianshu-tootips-v2,
body .sidebar-promo__tag,
body .sidebar-discovery-bubble,
body .sidebar-discovery-bubble .sidebar-discovery-bubble-inner,
body .sidebar-discovery-bubble .sidebar-discovery-bubble-icon,
body .more-h-menu .more-h-menu-item,
body .more-h-menu .more-h-menu-item .more-h-menu-pin,
body .handoff-menu .empty-tip {
    border-radius: 0 !important;
}

body .func-menu .func-menu__item .icon-item:before,
body .nav .nav-item .icon-item:before {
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
body .nav .nav-item:has(.tab-item-mask.is-active),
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
body .contact-top-bar,
body .recent-contact .contact-top {
    background-color: var(--oreui-bg-panel);
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer);
    box-shadow: inset 0 1px var(--oreui-bevel-top);
}

body .main-search__search-input,
body .main-search .search-content,
body .main-search .search-result,
body .main-search--narrowList .main-search__icon-wrapper,
body .main-search--narrowList .main-search__icon-wrapper:hover:after,
body .main-search--narrowList .main-search__icon-wrapper:active:after,
body .contact-top-bar .narrow-btn,
body .contact-top-bar .narrow-btn:hover:after,
body .contact-top-bar .narrow-btn:active:after,
body .contact-adder-btn--narrowList,
body .contact-adder-btn--narrowList:hover:after,
body .contact-adder-btn--narrowList:active:after {
    border-radius: 0 !important;
}

body .main-search .search-content {
    background-color: var(--oreui-bg-elevated) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: 0 6px 0 rgba(0, 0, 0, 0.36) !important;
}

body .contact-adder-btn,
body .contact-adder-btn:hover:after,
body .contact-adder-btn:active:after {
    border-radius: 0 !important;
}

body .contact-adder-btn {
    width: 28px !important;
    height: 28px !important;
    box-sizing: border-box !important;
    background-color: var(--oreui-bg-elevated) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        inset 1px 1px var(--oreui-specular-tl);
}

body .pin-collapse-bar {
    background: var(--oreui-bg-recess) !important;
    border-top: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 1px 0 var(--oreui-divider-highlight) !important;
}

body .pin-collapse-bar:hover:before {
    background: var(--oreui-bg-hover) !important;
}

body .pin-collapse-bar__text {
    color: var(--oreui-text-secondary) !important;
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

body .recent-contact-item.narrow-list-mode .q-badge__grey {
    background: var(--oreui-badge-grey-bg) !important;
    color: #FFFFFF !important;
}
`);
    }

    return parts.join('\n');
}
