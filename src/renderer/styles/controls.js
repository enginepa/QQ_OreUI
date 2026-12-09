/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 移植 OreUI 通用交互控件（按钮、开关、复选框、输入框、下拉菜单、右键菜单、弹窗、Toast、滚动条）。
 * 选择器直接贴合 QQNT pcqqkit 与渲染层 DOM 结构。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildControlsCss(config) {
    if (!config.enabled || !config.controlsStyle) return '';

    return `
/* ==================== OreUI 按钮 (.q-button) ==================== */
body .q-button {
    border-radius: 0 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    font-family: var(--oreui-font-ui);
    font-weight: 600;
    padding-top: 4px;
    padding-bottom: calc(4px + var(--oreui-shadow-depth) / 2);
    line-height: 1.2;
    transition: background-color 0.08s ease, transform 0.06s ease, box-shadow 0.06s ease;
}

body .q-button .q-button__slot-warp {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1.2;
}

body .q-button--primary {
    background-color: var(--oreui-accent) !important;
    border-color: var(--oreui-border-outer) !important;
    color: var(--oreui-accent-text) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) var(--oreui-accent-pressed),
        inset 2px 2px rgba(255, 255, 255, 0.24),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.12) !important;
}

body .q-button--primary:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--oreui-accent-hover) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) var(--oreui-accent-pressed),
        inset 2px 2px rgba(255, 255, 255, 0.36),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.22) !important;
}

body .q-button--primary:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--oreui-accent-pressed) !important;
    transform: translateY(2px);
    box-shadow:
        inset 2px 2px rgba(255, 255, 255, 0.28),
        inset -2px -2px rgba(255, 255, 255, 0.16) !important;
}

body .q-button--secondary {
    background-color: var(--oreui-secondary-bg) !important;
    border-color: var(--oreui-border-outer) !important;
    color: var(--oreui-secondary-text) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) var(--oreui-secondary-shadow),
        inset 2px 2px rgba(255, 255, 255, 0.65),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.4) !important;
}

body .q-button--secondary:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--oreui-secondary-hover) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) var(--oreui-secondary-shadow),
        inset 2px 2px rgba(255, 255, 255, 0.8),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.6) !important;
}

body .q-button--secondary:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--oreui-secondary-pressed) !important;
    transform: translateY(2px);
    box-shadow:
        inset 2px 2px rgba(255, 255, 255, 0.7),
        inset -2px -2px rgba(255, 255, 255, 0.45) !important;
}

body .q-button--error {
    background-color: #CA3636 !important;
    border-color: var(--oreui-border-outer) !important;
    color: #FFFFFF !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) #AD1D1D,
        inset 2px 2px rgba(255, 255, 255, 0.25),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.14) !important;
}

body .q-button--error:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: #C02D2D !important;
}

body .q-button--error:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: #AD1D1D !important;
    transform: translateY(2px);
    box-shadow: inset 2px 2px rgba(255, 255, 255, 0.3) !important;
}

body .q-button[aria-disabled="true"],
body .q-button:disabled {
    background-color: var(--oreui-disabled-bg) !important;
    border-color: var(--oreui-border-inner) !important;
    color: var(--oreui-disabled-text) !important;
    box-shadow: inset 0 -3px var(--oreui-disabled-shadow) !important;
    opacity: 0.9 !important;
}

/* ==================== OreUI 开关 (.q-switch) ==================== */
body .q-switch {
    width: 44px !important;
    height: 20px !important;
    padding: 0 !important;
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
    background-color: #8C8D90 !important;
    box-shadow:
        inset 2px 2px rgba(255, 255, 255, 0.22),
        inset -2px -2px rgba(255, 255, 255, 0.12) !important;
    overflow: visible !important;
    cursor: pointer;
    transition: background-color 0.12s ease !important;
}

body .q-switch.is-active {
    background-color: var(--oreui-accent) !important;
}

body .q-switch.is-active:hover:not(.is-disabled) {
    background-color: var(--oreui-accent-hover) !important;
}

body .q-switch:not(.is-active):hover:not(.is-disabled) {
    background-color: #A2A3A6 !important;
}

body .q-switch__handle {
    position: absolute !important;
    left: -2px !important;
    top: -3px !important;
    width: 22px !important;
    height: 22px !important;
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
    background: #D0D1D4 !important;
    box-shadow:
        inset 0 -3px #58585A,
        inset 2px 2px rgba(255, 255, 255, 0.65),
        inset -2px -5px rgba(255, 255, 255, 0.4) !important;
    transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.1s ease !important;
}

body .q-switch__handle:before {
    display: none !important;
}

body .q-switch.is-active .q-switch__handle {
    transform: translateX(22px) !important;
}

body .q-switch:not(.is-disabled):hover .q-switch__handle {
    background: #E6E8EB !important;
}

body .q-switch.qq-oreui-bounce .q-switch__handle {
    animation: qq-oreui-switch-bounce 180ms ease-in-out 1;
}

@keyframes qq-oreui-switch-bounce {
    0%, 100% { filter: brightness(1); }
    50% { filter: brightness(1.08); }
}

/* ==================== OreUI 复选框 & 单选框 (.q-checkbox / .q-radio) ==================== */
body .q-checkbox__input {
    width: 18px !important;
    height: 18px !important;
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
    background-color: #8C8D90 !important;
    box-shadow:
        inset 2px 2px rgba(255, 255, 255, 0.2),
        inset -2px -2px rgba(255, 255, 255, 0.1) !important;
}

body .q-checkbox:not(.is-disabled):not(.is-checked):hover .q-checkbox__input {
    background-color: #B1B2B5 !important;
}

body .q-checkbox.is-checked .q-checkbox__input {
    background-color: var(--oreui-accent) !important;
    border-color: var(--oreui-border-outer) !important;
}

body .q-checkbox.is-checked .q-checkbox__input:hover {
    background-color: var(--oreui-accent-hover) !important;
}

body .q-radio__input {
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
}

/* ==================== OreUI 输入框 & 搜索框 (.q-input / .q-search / .q-textarea) ==================== */
body .q-search {
    border-radius: 0 !important;
}

body .q-input,
body .q-textarea,
body .q-search__input {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-input) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 3px rgba(0, 0, 0, 0.18) !important;
    color: var(--oreui-text-primary) !important;
    caret-color: var(--oreui-accent-bright);
}

body .q-input .q-input__inner,
body .q-textarea .q-textarea__inner,
body .q-search__input .suffix {
    border-radius: 0 !important;
}

body .q-input:focus-within,
body .q-textarea:focus-within,
body .q-search__input:focus-within,
body .q-search__input.is-focus {
    border-color: var(--oreui-accent-bright) !important;
}

/* ==================== OreUI 下拉菜单 & 右键菜单 ==================== */
body .q-pulldown-menu-button {
    border-radius: 0 !important;
    min-height: 32px;
    padding: 5px 10px 9px 10px !important;
    box-sizing: border-box;
    align-items: center;
    background-color: var(--oreui-secondary-bg) !important;
    border: 2px solid var(--oreui-border-outer) !important;
    color: var(--oreui-secondary-text) !important;
    box-shadow:
        inset 0 -3px var(--oreui-secondary-shadow),
        inset 2px 2px rgba(255, 255, 255, 0.6) !important;
}

body .q-pulldown-menu-button .content {
    color: #1E1E1F !important;
}

body .q-pulldown-menu-button .icon,
body .q-pulldown-menu-button .icon svg,
body .q-pulldown-menu-button .q-svg-icon,
body .q-pulldown-menu-button .q-icon {
    color: #1E1E1F !important;
    fill: #1E1E1F !important;
    top: 0 !important;
}

body .q-pulldown-menu .q-pulldown-menu-wrapper,
body .q-pulldown-menu-panel,
body .q-context-menu,
body .q-context-sub-menu__container,
body .q-menu {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-elevated) !important;
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 2px 2px var(--oreui-specular-tl),
        inset -2px -2px var(--oreui-specular-br),
        0 4px 0 rgba(0, 0, 0, 0.32) !important;
    backdrop-filter: none !important;
}

body[support-gauss-blur="true"] .q-context-menu:before,
body[support-gauss-blur="true"] .q-context-sub-menu__container:before {
    display: none !important;
}

body .q-pulldown-menu-list-item,
body .q-context-menu-item {
    border-radius: 0 !important;
}

body .q-pulldown-menu-list-item:hover,
body .q-context-menu-item:hover {
    background-color: var(--oreui-bg-hover) !important;
}

body .q-pulldown-menu-list-item.selected {
    background-color: var(--oreui-accent) !important;
    color: var(--oreui-accent-text) !important;
}

/* ==================== OreUI 弹窗 / 浮层 / Toast / Tooltip / Tag ==================== */
body .q-dialog-main,
body .q-dialog .q-dialog-main-new,
body .override-custom-dialog,
body .q-popover,
body .q-popup,
body .q-popup__main,
body .q-notification,
body .q-float-card,
body .driver-popover,
body .guide-tips,
body .guide-tips:before,
body .guide-screenshot-auto-save,
body .guide-screenshot-auto-save:before {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 2px 2px var(--oreui-specular-tl),
        0 6px 0 rgba(0, 0, 0, 0.36) !important;
}

body .driver-popover-footer button,
body .guide-tips .guide-tips-button,
body .q-like-button,
body .q-list,
body .is-pill-style,
body .is-pill-style:after {
    border-radius: 0 !important;
}

body .q-dialog-main .q-dialog-header {
    background-color: transparent !important;
    border-bottom: none;
    box-shadow: none;
    font-family: var(--oreui-font-sub);
}

body .q-dialog-main .q-dialog-header:has(.q-dialog-window-title),
body .q-dialog-main .q-dialog-header:has(.title, h1, h2, h3, h4),
body .q-popup__header {
    background-color: var(--oreui-bg-elevated) !important;
    border-bottom: 2px solid var(--oreui-border-outer);
    box-shadow: inset 2px 2px var(--oreui-specular-tl);
    font-family: var(--oreui-font-sub);
}

body .q-dialog-main .q-dialog-close {
    border-radius: 0 !important;
    border: 1px solid transparent;
    transition: background-color 0.08s ease, border-color 0.08s ease;
}

body .q-dialog-main .q-dialog-close:hover {
    background-color: #CA3636 !important;
    border-color: var(--oreui-border-outer) !important;
    color: #FFFFFF !important;
}

body .q-toast-item,
body .q-toast-item--no-icon {
    border-radius: 0 !important;
    background-color: var(--oreui-toast-bg) !important;
    color: var(--oreui-toast-text) !important;
    border: 2px solid var(--oreui-toast-border) !important;
    box-shadow:
        inset 2px 2px rgba(255, 255, 255, 0.16),
        0 4px 0 rgba(0, 0, 0, 0.4) !important;
    backdrop-filter: none !important;
}

body [class*="clovernt-toast"],
body [class*="clovernt-toast"] *,
body [class*="clover-toast"],
body [class*="clover-toast"] * {
    border-radius: 0 !important;
}

body .clovernt-toast:not(:has([class*="clovernt-toast"])),
body [class*="clovernt-toast__item"],
body [class*="clovernt-toast-item"],
body [class*="clovernt-toast"] > [class*="clovernt-toast"],
body .clover-toast:not(:has([class*="clover-toast"])) {
    border-radius: 0 !important;
    background-color: var(--oreui-toast-bg) !important;
    color: var(--oreui-toast-text) !important;
    border: 2px solid var(--oreui-toast-border) !important;
    box-shadow:
        inset 2px 2px rgba(255, 255, 255, 0.16),
        0 4px 0 rgba(0, 0, 0, 0.45) !important;
    backdrop-filter: none !important;
}

body .q-tooltips__content,
body .q-tooltips-v2,
body .sidebar-tooltips__content {
    border-radius: 0 !important;
    background-color: var(--oreui-toast-bg) !important;
    color: var(--oreui-toast-text) !important;
    border: 2px solid var(--oreui-toast-border) !important;
    box-shadow: 0 3px 0 rgba(0, 0, 0, 0.35) !important;
}

body .q-tag,
body .q-badge-num,
body .q-badge-text,
body .q-tabs-item,
body .is-normal-style .q-tabs-item span,
body .q-select-button {
    border-radius: 0 !important;
}

body .q-badge-num,
body .q-badge-text {
    font-family: var(--oreui-font-ui) !important;
    font-weight: 700 !important;
    font-variant-numeric: tabular-nums;
    line-height: 1 !important;
    padding: 0 4px !important;
    border: 1px solid var(--oreui-border-outer);
}

body .q-badge-sub.q-badge__grey,
body .q-badge__grey .q-badge-sub {
    background-color: var(--oreui-badge-grey-bg) !important;
    color: #FFFFFF !important;
}

body .q-color-picker,
body .q-color-picker-container,
body .q-color-picker-container .mask,
body .q-color-picker .input-area .color-preview,
body .q-color-picker .input-area .color-input input,
body .q-color-picker-hue .hue,
body .q-color-picker-hue .pointer-circle,
body .q-color-picker-saturation-container .pointer-handler,
body .q-color-picker-saturation .blackness,
body .q-color-picker-saturation .hue,
body .q-color-picker-saturation .whiteness,
body .saturation-container .pointer,
body .shortcuts-conflict-dialog .head-img,
body .shortcuts-conflict-dialog .recommend-shortcuts .shortcut-acc,
body .shortcuts-conflict-dialog .shortcut-input .item-container .item-body,
body .item-body,
body .item-body-active {
    border-radius: 0 !important;
}

body .q-badge-dot {
    border-radius: 0 !important;
    border: none !important;
}

body .icon-item,
body .icon-item:before {
    border-radius: 0 !important;
}

body .avatar,
body .avatar > img,
body .avatar-span > .avatar,
body .online-avatar,
body .online-avatar > img {
    border-radius: 2px !important;
}

/* ==================== 通用窗口标题栏控制按钮 (.window-control-area) ==================== */
body .window-control-area > div {
    border-radius: 0 !important;
    border: 1px solid transparent;
    transition: background-color 0.08s ease, border-color 0.08s ease;
}

body .window-control-area > div:hover {
    background-color: var(--oreui-bg-hover) !important;
    border-color: var(--oreui-border-outer);
}

body .window-control-area > div:active {
    background-color: var(--oreui-bg-pressed) !important;
}

body .window-control-area > div.close:hover,
body .window-control-area > div.close:active {
    background-color: #CA3636 !important;
    border-color: var(--oreui-border-outer) !important;
    color: #FFFFFF !important;
}

/* ==================== OreUI 像素风滚动条 ==================== */
/* 保留 QQNT 虚拟列表对原生滚动条的隐藏，避免与 .v-scrollbar-thumb 叠加形成双滚动条 */
body .q-scroll-view.scroll-view--hide-scrollbar::-webkit-scrollbar,
body .v-list-area::-webkit-scrollbar,
body .v-list-area .q-scroll-view::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

/* 接管 QQNT 虚拟列表自定义滚动条 (.v-scrollbar-track / .v-scrollbar-thumb) */
body .v-scrollbar-track {
    width: 8px !important;
    background: transparent !important;
}

body .v-scrollbar-thumb {
    width: 8px !important;
    border-radius: 0 !important;
    border: 1px solid var(--oreui-border-outer) !important;
    background-color: var(--oreui-scroll-thumb) !important;
    box-shadow: inset 0 -2px var(--oreui-scroll-thumb-shadow) !important;
    color: transparent !important;
}

body .v-scrollbar-thumb:hover {
    background-color: var(--oreui-scroll-thumb-hover) !important;
}

/* 真正的原生滚动条容器：8px 窄轨 + 透明轨道，不强行 display: block 避免空内容或无溢出时常驻占位 */
body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar,
body .setting-main .wrapper::-webkit-scrollbar,
body .clovernt-panel::-webkit-scrollbar,
body .qqstickers::-webkit-scrollbar {
    width: 8px !important;
    height: 8px !important;
    background: transparent !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar-track,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar-track,
body .setting-main .wrapper::-webkit-scrollbar-track,
body .clovernt-panel::-webkit-scrollbar-track,
body .qqstickers::-webkit-scrollbar-track {
    background-color: transparent !important;
    border: none !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar-thumb,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar-thumb,
body .setting-main .wrapper::-webkit-scrollbar-thumb,
body .clovernt-panel::-webkit-scrollbar-thumb,
body .qqstickers::-webkit-scrollbar-thumb,
body .group-message-forbidden-menu::-webkit-scrollbar-thumb {
    border-radius: 0 !important;
    background-color: var(--oreui-scroll-thumb) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 -2px var(--oreui-scroll-thumb-shadow) !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar-thumb:hover,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar-thumb:hover,
body .setting-main .wrapper::-webkit-scrollbar-thumb:hover,
body .clovernt-panel::-webkit-scrollbar-thumb:hover,
body .qqstickers::-webkit-scrollbar-thumb:hover {
    background-color: var(--oreui-scroll-thumb-hover) !important;
}
`;
}
