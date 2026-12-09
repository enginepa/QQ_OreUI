/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/OreUI (https://github.com/Spectrollay-OreUI/OreUI)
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
    background: rgba(30, 30, 31, 0.08);
    border: 2px solid #1E1E1F;
}

body[q-theme="dark"] .qq-oreui-credits {
    background: #242425;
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
    color: #6CC349;
    text-decoration: underline;
    cursor: pointer;
}

body:not([q-theme="dark"]) .qq-oreui-credits__link {
    color: #2A641C;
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

body .setting-layout .nav-bar-wrapper {
    background-color: var(--oreui-bg-sidebar) !important;
    border-right: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body .setting-layout .setting-main {
    background-color: var(--oreui-bg-panel) !important;
}

body .setting-title {
    font-family: var(--oreui-font-display);
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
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

body .appearance-item,
body .appearance-item-img {
    border-radius: 0 !important;
}

body .setting-item-group > .setting-item:not(:last-child),
body .setting-main .chat-page__item:not(:last-of-type),
body .sidebar-notify .notify-list__item:not(:last-child),
body .clovernt-panel .clovernt-card > .clovernt-row:not(:last-child) {
    border-bottom: 1px solid var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-divider-highlight);
}

body .setting-item-group > .setting-item:last-child,
body .setting-main .chat-page__item:last-of-type,
body .sidebar-notify .notify-list__item:last-child,
body .clovernt-panel .clovernt-card > .clovernt-row:last-child {
    border-bottom: none !important;
    box-shadow: none !important;
}

body .setting-item.setting-item + .setting-item:before {
    background-color: var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-divider-highlight);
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
