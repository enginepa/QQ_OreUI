/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 设置窗口（含 CloverNT 设置面板与 QQ_OreUI 专属控件）样式，仅注入 kinds: ['setting']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildSettingsCss(config) {
    const customPageStyles = `
/* ==================== QQ_OreUI 专属设置页组件（源自 CoreUI-main） ==================== */
.qq-oreui-page {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-bottom: 12px;
}

.qq-oreui-hero {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    background-color: #313233;
    color: #FFFFFF;
    border: 2px solid #1E1E1F;
    box-shadow:
        inset 0 -4px #242425,
        inset 2px 2px rgba(255, 255, 255, 0.22),
        inset -2px -6px rgba(255, 255, 255, 0.08);
}

.qq-oreui-hero__logo {
    width: 44px;
    height: 44px;
    image-rendering: pixelated;
    border: 2px solid #1E1E1F;
    background: #1E1E1F;
    flex-shrink: 0;
}

.qq-oreui-hero__title {
    font-family: var(--oreui-font-display, 'Minecraft Ten', sans-serif);
    font-size: 20px;
    font-weight: 600;
    letter-spacing: 0.4px;
    color: #FFFFFF;
    margin: 0 0 4px 0;
}

.qq-oreui-hero__sub {
    font-family: var(--oreui-font-sub, 'Minecraft Seven', sans-serif);
    font-size: 12px;
    color: #D0D1D4;
    margin: 0;
}

.qq-oreui-banner {
    padding: 10px 14px;
    border: 2px solid #1E1E1F;
    font-size: 13px;
    line-height: 1.5;
    box-shadow: inset 2px 2px rgba(255, 255, 255, 0.14);
}

.qq-oreui-banner--info {
    background-color: #2E6BE5;
    color: #FFFFFF;
}

.qq-oreui-banner--notice {
    background-color: #FFE866;
    color: #1E1E1F;
    font-weight: 600;
}

.qq-oreui-btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
}

.qq-oreui-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 36px;
    padding: 4px 14px 8px 14px;
    border: 2px solid #1E1E1F;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    user-select: none;
    transition: background-color 0.08s ease, transform 0.06s ease;
}

.qq-oreui-btn--normal {
    background-color: #D0D1D4;
    color: #1E1E1F;
    box-shadow:
        inset 0 -4px #58585A,
        inset 2px 2px rgba(255, 255, 255, 0.7),
        inset -2px -6px rgba(255, 255, 255, 0.45);
}

.qq-oreui-btn--normal:hover {
    background-color: #B1B2B5;
}

.qq-oreui-btn--green {
    background-color: #3C8527;
    color: #FFFFFF;
    box-shadow:
        inset 0 -4px #1D4D13,
        inset 2px 2px rgba(255, 255, 255, 0.25),
        inset -2px -6px rgba(255, 255, 255, 0.14);
}

.qq-oreui-btn--green:hover {
    background-color: #2A641C;
}

.qq-oreui-btn--red {
    background-color: #CA3636;
    color: #FFFFFF;
    box-shadow:
        inset 0 -4px #AD1D1D,
        inset 2px 2px rgba(255, 255, 255, 0.25),
        inset -2px -6px rgba(255, 255, 255, 0.14);
}

.qq-oreui-btn--red:hover {
    background-color: #C02D2D;
}

.qq-oreui-btn:active {
    transform: translateY(2px);
    padding-bottom: 4px;
    box-shadow: inset 2px 2px rgba(255, 255, 255, 0.28);
}

.qq-oreui-slider-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 190px;
}

.qq-oreui-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 130px;
    height: 10px;
    background: #8C8D90;
    border: 2px solid #1E1E1F;
    outline: none;
    cursor: pointer;
}

.qq-oreui-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 22px;
    background: #D0D1D4;
    border: 2px solid #1E1E1F;
    box-shadow:
        inset 0 -3px #58585A,
        inset 2px 2px rgba(255, 255, 255, 0.65);
    cursor: pointer;
}

.qq-oreui-slider-val {
    font-family: var(--oreui-font-sub, 'Minecraft Seven', monospace);
    font-size: 13px;
    min-width: 40px;
    text-align: right;
}

.qq-oreui-credits {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 14px;
    background: var(--oreui-bg-recess, rgba(30, 30, 31, 0.08));
    border: 2px solid var(--oreui-border-outer, #1E1E1F);
}

.qq-oreui-credits__item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    line-height: 1.5;
    border-bottom: 1px solid rgba(140, 141, 144, 0.35);
    padding-bottom: 6px;
}

.qq-oreui-credits__item:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.qq-oreui-credits__label {
    opacity: 0.78;
    flex-shrink: 0;
}

.qq-oreui-credits__value {
    font-weight: 600;
    text-align: right;
    word-break: break-all;
}

.qq-oreui-credits__link {
    color: var(--oreui-link-text, #3C8527);
    text-decoration: underline;
    cursor: pointer;
}
`;

    if (!config.enabled || !config.settingsStyle) {
        return customPageStyles;
    }

    return `${customPageStyles}
/* ==================== QQ 原生设置页与 CloverNT 面板 OreUI 化 ==================== */
body .setting-layout {
    background-color: var(--oreui-bg-base) !important;
}

body .setting-layout .setting-tab,
body.acrylic .setting-layout .setting-tab,
body .setting-layout .nav-bar-wrapper {
    background: var(--oreui-bg-sidebar) !important;
    background-color: var(--oreui-bg-sidebar) !important;
    border-right: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset -2px 0 var(--oreui-bevel-bottom);
}

html body .setting-layout .default-background[class],
html body[q-theme="dark"] .setting-layout .default-background[class],
html body.acrylic[q-platform="win32"][q-theme="dark"][is-base-theme="true"] .default-background[class] {
    background: var(--oreui-bg-nav) !important;
    background-image: none !important;
}

body .setting-layout .setting-main {
    background-color: var(--oreui-bg-panel) !important;
}

body .setting-title {
    font-family: var(--oreui-font-display);
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body .setting-title.can-hover {
    width: 100% !important;
    box-sizing: border-box !important;
}

body .setting-title.can-hover:hover:after {
    display: none !important;
}

body .setting-title__clickable {
    border-radius: 0 !important;
    padding: 2px 8px 2px 2px;
}

body .nav-bar .nav-item {
    border-radius: 0 !important;
    border: 2px solid transparent;
}

body .nav-bar .nav-item:hover {
    background-color: var(--oreui-bg-hover) !important;
    border-color: var(--oreui-border-outer);
}

body .nav-bar .nav-item-active,
body .nav-bar .nav-item-active:hover {
    background-color: var(--oreui-bg-active) !important;
    border-color: var(--oreui-border-outer) !important;
    box-shadow:
        inset 4px 0 0 var(--oreui-accent-bright),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
}

/* CloverNT 面板激活时，QQ 原生导航项（如“通用”）仍残留 .nav-item-active，压掉靠前的残留激活态，确保严格单选高亮 */
body .nav-bar .nav-item.nav-item-active:has(~ .nav-item-active),
body .nav-bar .nav-item.nav-item-active:has(~ * .nav-item-active),
body .nav-bar *:has(> .nav-item-active):has(~ * .nav-item-active) > .nav-item-active,
body .nav-bar *:has(> .nav-item-active):has(~ .nav-item-active) > .nav-item-active {
    background-color: transparent !important;
    border-color: transparent !important;
    box-shadow: none !important;
}

body .nav-bar .nav-item.nav-item-active:has(~ .nav-item-active) .icon,
body .nav-bar .nav-item.nav-item-active:has(~ * .nav-item-active) .icon,
body .nav-bar *:has(> .nav-item-active):has(~ * .nav-item-active) > .nav-item-active .icon,
body .nav-bar *:has(> .nav-item-active):has(~ .nav-item-active) > .nav-item-active .icon {
    color: var(--oreui-icon-primary) !important;
}

body .setting-item-title {
    font-family: var(--oreui-font-sub);
}

body .setting-item-group,
body .setting-main .chat-page,
body .setting-main .panel-main,
body .setting-main .personalized-page,
body .setting-main .topbar-tools-page,
body .setting-main .screen-shot,
body .setting-main .appearance-theme,
body .setting-main .file,
body .setting-main .screenshot-record,
body .setting-main .panel,
body .setting-main .popup .new-msg,
body .setting-main .popup .popup-remind,
body .setting-main .message-remind .new-msg,
body .setting-main .message-remind .popup-remind,
body .setting-main .cue-tone,
body .setting-main .cue-tone-subs,
body .setting-main .tray-msg-box,
body .setting-main .location-setting,
body .setting-main .storage-item,
body .storage-space .storage-item,
body .setting-main .account-bind__container,
body .setting-main .third-party-auth__list,
body .setting-main .game-auth-detail__card,
body .setting-main .system-themes-categories-item,
body .setting-main .free-themes,
body .setting-main .shotcut .common-shotcut,
body .setting-main .shotcut .more-shortcut-btn,
body .setting-main .shotcut .more-shortcut-content .more-shortcuts-section,
body .setting-main .shotcut .other-shortcut,
body .group-msg-container,
body .sidebar-notify .notify-list,
body .service-notify-list {
    border-radius: 0 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    background-color: var(--oreui-bg-card) !important;
    box-shadow:
        inset 0 2px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom);
}

body .setting-item,
body .appearance-item,
body .appearance-item-img,
body .setting-main .file .blink-ft,
body .setting-main .panel .panel-item,
body .setting-main .panel .panel-item-image {
    border-radius: 0 !important;
}

body .setting-item-group > .setting-item:not(:last-child),
body .setting-main .chat-page__item:not(:last-of-type),
body .setting-main .file__item:not(:last-of-type),
body .setting-main .screenshot-record__item:not(:last-of-type),
body .setting-main .screen-shot__item:not(:last-of-type),
body .setting-main .popup .new-msg__item:not(:last-child),
body .setting-main .message-remind .new-msg__item:not(:last-child),
body .setting-main .cue-tone-subs__item:not(:last-child),
body .setting-main .shotcut .common-shotcut .send-msg,
body .setting-main .shotcut .common-shotcut .common-shotcut-item:not(:last-child),
body .setting-main .shotcut .more-shortcut-content .more-shortcuts-section .more-shotcut-item:not(:last-child),
body .setting-main .shotcut .other-shortcut .title.line,
body .setting-main .shotcut .other-shortcut .more-shotcut-item:not(:last-child),
body .sidebar-notify .notify-list__item:not(:last-child),
body .clovernt-panel .clovernt-card > .clovernt-row:not(:last-child) {
    border-bottom: 1px solid var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-divider-highlight);
}

body .setting-item-group > .setting-item:last-child,
body .setting-main .chat-page__item:last-of-type,
body .setting-main .file__item:last-of-type,
body .setting-main .screenshot-record__item:last-of-type,
body .setting-main .screen-shot__item:last-of-type,
body .setting-main .popup .new-msg__item:last-child,
body .setting-main .message-remind .new-msg__item:last-child,
body .setting-main .cue-tone-subs__item:last-child,
body .setting-main .shotcut .common-shotcut .common-shotcut-item:last-child,
body .setting-main .shotcut .more-shortcut-content .more-shortcuts-section .more-shotcut-item:last-child,
body .setting-main .shotcut .other-shortcut .more-shotcut-item:last-child,
body .sidebar-notify .notify-list__item:last-child,
body .clovernt-panel .clovernt-card > .clovernt-row:last-child {
    border-bottom: none !important;
    box-shadow: none !important;
}

/* 快捷键设置页 (.shotcut) 交互按钮、键位录入框与只读键帽 */
body .setting-main .shotcut .more-shortcut-btn:hover {
    background-color: var(--oreui-bg-hover) !important;
}

body .setting-main .shotcut .item-container:hover {
    background-color: transparent !important;
}

body .setting-main .shotcut .item-body,
body .shortcuts-conflict-dialog .shortcut-input .item-container .item-body {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-input) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 2px rgba(0, 0, 0, 0.16) !important;
    height: 28px !important;
    box-sizing: border-box !important;
}

body .setting-main .shotcut .item-body.item-body-active,
body .setting-main .shotcut .item-body-active,
body .shortcuts-conflict-dialog .shortcut-input .item-container .item-body.item-body-active {
    border-color: var(--oreui-accent-bright) !important;
    box-shadow: inset 0 0 0 1px var(--oreui-accent-bright) !important;
}

body .setting-main .shotcut .item-body-text {
    color: var(--oreui-text-primary) !important;
    font-family: var(--oreui-font-ui) !important;
    font-weight: 600;
}

body .setting-main .shotcut .item-body-text-active {
    color: var(--oreui-link-text) !important;
}

body .setting-main .shotcut .item-body-text-placeholder {
    color: var(--oreui-text-muted) !important;
}

body .setting-main .shotcut .item-body-suffix {
    color: var(--oreui-icon-secondary) !important;
}

body .setting-main .shotcut .more-shortcut-content .more-shortcuts-section .more-shotcut-item .shortcut-display {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-recess) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    color: var(--oreui-text-primary) !important;
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom);
    font-weight: 600;
}

body .setting-main .shotcut .send-msg .q-pulldown-menu-button {
    height: 32px !important;
    min-height: 32px !important;
    line-height: 1.2 !important;
    padding: 4px 10px 7px 10px !important;
}

body .shortcuts-conflict-dialog .recommend,
body .shortcuts-conflict-dialog .recommend-shortcuts .shortcut-acc {
    border-radius: 0 !important;
}

body .shortcuts-conflict-dialog .recommend-shortcuts .shortcut-acc {
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    color: var(--oreui-text-primary) !important;
}

body .setting-main .location-setting .data-dir {
    border-top: 1px solid var(--oreui-divider) !important;
    box-shadow: inset 0 1px 0 var(--oreui-divider-highlight);
}

body .setting-item.setting-item + .setting-item:before {
    background-color: var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-divider-highlight);
}

/* 存储管理：20 MB 数字输入框放宽并居中 */
body .file-auto-backup__size-input {
    width: 64px !important;
    min-width: 64px !important;
}

body .file-auto-backup__size-input .q-input__inner,
body .file-auto-backup__size-input input {
    padding: 0 6px !important;
    text-align: center !important;
    height: 28px !important;
    line-height: 28px !important;
}

/* 存储空间子页面：返回按钮方正化与扫描圆环替换为 OreUI 强调色 */
body .setting-title .back-icon,
body .setting-title .q-icon,
body .setting-title button {
    border-radius: 0 !important;
}

body .storage-chart .loading0 {
    stroke: var(--oreui-bg-card) !important;
}

body .storage-chart .loading1,
body .storage-chart .loading2,
body .storage-chart .loading3 {
    stroke: var(--oreui-accent-bright) !important;
    filter: none !important;
}

/* 账号绑定与授权：隐私说明行分割线与提示图标配色（保留微信品牌图标原貌） */
body .setting-main .privacy-notice__content {
    border-radius: 0 !important;
    background-color: transparent !important;
}

body .setting-main .privacy-notice__divider {
    background-color: var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-divider-highlight);
    margin: 8px 0 !important;
}

body .setting-main .privacy-notice__icon,
body .setting-main .privacy-notice__icon svg {
    color: var(--oreui-accent-bright) !important;
}

/* 超级调色盘：预览窗、侧边工具按钮、主题小卡与选中态全部 OreUI 方正化 */
body .setting-main .abstract-appearance-preview,
body .setting-main .q-abstract-appearance-preview,
body .setting-main .q-abstract-appearance-preview .miracle-bg,
body .setting-main .q-appearance-preview {
    border-radius: 0 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35) !important;
}

body .setting-main .q-abstract-appearance-preview .texture-container,
body .setting-main .custom-texture-background,
body .setting-main .custom-theme__preview .preview-area,
body .setting-main .system-themes,
body .setting-main .transparency-bar .bar,
body .setting-main .transparency-bar-container .pointer,
body .setting-main .appearance-theme .color-select-area,
body .setting-main .appearance-theme .aio-bg-texture .texture-list .texture-item-selected:after,
body .setting-main .font-size-setting .el-slider__runway,
body .setting-main .font-size-setting .el-slider__bar,
body .setting-main .font-size-setting .el-slider__stop,
body .setting-main .font-size-setting .el-slider__button,
body .setting-main .super-palette .miracle-background,
body .setting-main .super-palette .preview-content__bg,
body .setting-main .super-palette .preview-content .count-down,
body .setting-main .super-palette .themes-item,
body .setting-main .super-palette .themes-item *,
body .setting-main .system-themes-categories .system-themes-list .themes-item,
body .setting-main .system-themes-categories .system-themes-list .themes-item.is-active:after,
body .setting-main .system-themes-categories-item .introduce .color-picker,
body .setting-main .system-themes-categories-item .introduce .color-picker__inner,
body .setting-main .color-picker .picker-header,
body .setting-main .color-picker .texture-list .texture-item,
body .setting-main .appearance-theme .aio-bg-texture .texture-list .texture-item,
body .setting-main .appearance-theme .aio-bg-texture .texture-list .texture-item .q-miracle-background,
body .setting-main .introduce-card,
body .setting-main .introduce-card .content .media {
    border-radius: 0 !important;
}

body .setting-main .color-adapter .button {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        inset 1px 1px var(--oreui-specular-tl) !important;
}

body .setting-main .color-adapter .button:hover {
    background-color: var(--oreui-bg-hover) !important;
}

body .setting-main .system-themes-categories .system-themes-list .themes-item,
body .setting-main .super-palette .themes-item {
    border: 1px solid var(--oreui-border-outer) !important;
}

body .setting-main .system-themes-categories .system-themes-list .themes-item.is-active,
body .setting-main .super-palette .themes-item.is-active {
    box-shadow: 0 0 0 2px var(--oreui-accent-bright) !important;
    border-color: var(--oreui-accent-bright) !important;
}

/* CloverNT 设置面板适配 */
body .clovernt-panel,
body .clovernt-panel * {
    border-radius: 0 !important;
}

body .clovernt-panel .clovernt-group__title {
    font-family: var(--oreui-font-sub);
}

body .clovernt-panel .clovernt-card {
    border-radius: 0 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    background-color: var(--oreui-bg-card) !important;
    box-shadow:
        inset 0 2px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
}

body .clovernt-panel .clovernt-input,
body .clovernt-panel .clovernt-select,
body .clovernt-panel .clovernt-dropdown {
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
}
`;
}

/**
 * 登录窗口 OreUI 化样式（仅注入 kinds: ['login']）。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildLoginCss(config) {
    if (!config.enabled || !config.loginWindowStyle) return '';

    return `
/* ==================== 登录窗口 OreUI 化 ==================== */
body#login,
body#login #loginPreview {
    background: var(--oreui-bg-panel) !important;
    color: var(--oreui-text-primary) !important;
}

body#login #polar {
    opacity: 0.14;
}

body#login .avatar,
body#login #loginPreview .avatar {
    border-radius: 0 !important;
    border: 3px solid var(--oreui-border-outer) !important;
    box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35) !important;
}

body#login .login-btn,
body#login .q-button--primary {
    border-radius: 0 !important;
    background-color: var(--oreui-accent) !important;
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -4px var(--oreui-accent-pressed),
        inset 2px 2px rgba(255, 255, 255, 0.25) !important;
}

body#login .q-input {
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
    background-color: var(--oreui-bg-input) !important;
}
`;
}
