/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 聊天窗口（AIO）顶栏、消息气泡、系统提示、底部输入区与发送按钮 OreUI 样式。
 * 作用范围：kinds: ['main', 'chat', 'record']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildChatCss(config) {
    if (!config.enabled || !config.chatBubbleStyle) return '';

    const PLAIN_BUBBLE_EXCLUSIONS =
        ':not(.container--personalization)' +
        ':not(.mix-message__container--lottie-face)' +
        ':not(.mix-message__container--market-face)' +
        ':not(.mix-message__container--pic)' +
        ':not(.mix-message__container--struct-markdown)' +
        ':not(:has(.mix-message__container--lottie-face))' +
        ':not(:has(.mix-message__container--market-face))' +
        ':not(:has(.mix-message__container--pic))' +
        ':not(:has(.mix-message__container--struct-markdown))' +
        ':not(:has(.normal-file))' +
        ':not(:has(.file-element))';

    return `
/* ==================== 聊天窗口底色与顶栏 ==================== */
body .aio,
body .aio-independent,
body .chat-content-frame,
body .chat-container,
body .chat-container .container-content {
    background-color: var(--oreui-bg-chat) !important;
    border-radius: 0 !important;
}

body .dark-mode-overlay {
    display: none !important;
    background: transparent !important;
}

body .panel-header.chat-header-native,
body .chat-header {
    background-color: var(--oreui-bg-panel) !important;
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    border-radius: 0 !important;
    box-shadow: inset 0 2px var(--oreui-bevel-top);
}

body .chat-header .chat-header__contact-name {
    border-radius: 0 !important;
}

body .panel-header.chat-header-native .chat-header__contact-name,
body .panel-header.chat-header-native .chat-header__title {
    font-family: var(--oreui-font-sub);
    color: var(--oreui-text-primary);
    letter-spacing: 0.2px;
}

/* ==================== 消息头像、昵称、时间戳与群头衔 ==================== */
body .message-container .avatar-span .avatar,
body .message-container .message-container__avatar,
body .message-container .avatar-span .avatar img,
body .message-container .message-container__avatar img {
    border-radius: 2px !important;
}

body .message-container .avatar-span .avatar,
body .message-container .message-container__avatar {
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow: 0 2px 0 rgba(0, 0, 0, 0.28);
    overflow: hidden;
}

body .message__timestamp {
    font-family: var(--oreui-font-ui);
}

body .chat-msg-area__vlist .babble,
body .message__timestamp .babble,
body .gray-tip-message .babble,
body .gray-tip-message__inner.babble {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    color: var(--oreui-text-secondary) !important;
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom) !important;
    padding: 3px 10px !important;
}

body .message__timestamp .babble {
    font-family: var(--oreui-font-ui) !important;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    letter-spacing: 0.4px;
    padding: 2px 8px !important;
}

body .gray-tip-message__inner:hover,
body .gray-tip-message__inner:has(.gray-tip-action-sidebar-wrapper):hover,
body .gray-tip-message__inner:has(.gray-tip-action-sidebar-wrapper):hover .gray-tip-action-sidebar-wrapper,
body .gray-tip-action-sidebar-wrapper {
    border-radius: 0 !important;
}

body .message-container .user-name .send-time,
body .message-container .only-time .send-time {
    font-family: var(--oreui-font-ui);
    font-variant-numeric: tabular-nums;
    color: var(--oreui-text-muted);
}

body .message-container .user-name .user-label,
body .message-container .user-name .group-member-label {
    border-radius: 0 !important;
    border: 1px solid var(--oreui-border-outer);
    font-family: var(--oreui-font-sub);
}

/* ==================== 消息气泡：OreUI 像素边框与立体倒角 ==================== */
body .chat-msg-area__vlist .msg-content-container${PLAIN_BUBBLE_EXCLUSIONS},
body .message-container .message-content__wrapper .msg-content-container${PLAIN_BUBBLE_EXCLUSIONS} {
    border-radius: 0 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body[is-base-theme="true"] .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS},
body[is-simple-theme="true"] .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS},
body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} {
    background: var(--oreui-bubble-self-bg) !important;
    color: var(--oreui-bubble-self-text) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth) + 1px) var(--oreui-bubble-self-shadow),
        inset 2px 2px rgba(255, 255, 255, 0.24),
        inset -2px calc(-1 * var(--oreui-shadow-depth)) rgba(255, 255, 255, 0.12) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .message-content,
body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .text-element,
body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .text-normal {
    color: var(--oreui-bubble-self-text) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--others${PLAIN_BUBBLE_EXCLUSIONS} {
    background: var(--oreui-bubble-other-bg) !important;
    color: var(--oreui-bubble-other-text) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth) + 1px) var(--oreui-bubble-other-shadow),
        inset 2px 2px var(--oreui-specular-tl),
        inset -2px calc(-1 * var(--oreui-shadow-depth)) var(--oreui-specular-br) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--others${PLAIN_BUBBLE_EXCLUSIONS} .message-content {
    color: var(--oreui-bubble-other-text);
}

/* 个性装扮气泡与纯图片 / 表情包保持透明背景与原始前景文字 */
body .chat-msg-area__vlist .msg-content-container.container--personalization,
body .chat-msg-area__vlist .msg-content-container.mix-message__container--lottie-face,
body .chat-msg-area__vlist .msg-content-container.mix-message__container--market-face,
body .chat-msg-area__vlist .msg-content-container.mix-message__container--pic,
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--lottie-face),
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--market-face),
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--pic) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

body .chat-msg-area__vlist .msg-content-container.mix-message__container--lottie-face,
body .chat-msg-area__vlist .msg-content-container.mix-message__container--market-face,
body .chat-msg-area__vlist .msg-content-container.mix-message__container--pic,
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--lottie-face),
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--market-face),
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--pic),
body .pic-element,
body .pic-element img,
body .image-content,
body .lottie-face-element,
body .market-face-element {
    border-radius: 0 !important;
}

/* 消息内引用块 / 卡片 / 代码块 / 表情回应 / 链接 / 语音 / 富文本消息统一去圆角与毛玻璃 */
body .msg-content-container .reply-element,
body .msg-content-container .forward-msg,
body .msg-content-container .ark-view-message {
    border-radius: 0 !important;
    border-left: 4px solid var(--oreui-accent-bright);
}

body .cu-recalled-badge,
body .cu-md-host .cu-md-toggle,
body .cu-md-body code.cu-md-inline-code,
body .cu-md-code-block,
body .cu-md-copy-btn,
body .cu-md-table-wrap,
body .reaction-item,
body .reaction-item-bg,
body .more-reaction-item,
body .link-info .link-info__area .link-info__content,
body .link-info .link-info__area .link-info__icon,
body .message-btn-items,
body .btn-adelie-border,
body .adelie-action-bar-element .action-item,
body .adelie-recommend-msg-element .recommend-item,
body .ptt-element,
body .ptt-element .ptt-element__button,
body .ptt-element__bottom-area-text,
body .send-mask .section.bg-color-blue {
    background-color: var(--oreui-accent) !important;
    color: var(--oreui-accent-text) !important;
}

body .send-mask .section.bg-color-blue .primary,
body .send-mask .section.bg-color-blue .secondary,
body .send-mask .section.bg-color-blue .send-file-mask-icon {
    color: var(--oreui-accent-text) !important;
}

body .send-mask .section.bg-color-gray {
    background-color: var(--oreui-bg-panel) !important;
    color: var(--oreui-text-primary) !important;
}

body .send-mask .section.bg-color-gray .primary,
body .send-mask .section.bg-color-gray .secondary,
body .send-mask .section.bg-color-gray .send-file-mask-icon {
    color: var(--oreui-text-primary) !important;
}

body .ptt-translate-btn,
body .long-struct-message__inner,
body .av-message__container.can-click--self:hover:after,
body .av-message__container.can-click--self:active:after,
body .av-message__container.can-click--other:hover:after,
body .av-message__container.can-click--other:active:after,
body .msg-preview,
body .mask-message__tips,
body .single-line-banner__logo,
body .single-line-banner__close,
body .double-line-banner__logo,
body .double-line-banner__close,
body .dataline-top-bars .guide,
body .svip-tips,
body .file-status-mask,
body .file-status .file-status__btn,
body .fileset_upload-tip .right-icon,
body .online-file,
body .online-file .ops-btn--mini-fishing .icon-button,
body .send-mask,
body .merge-area-mask,
body .bot-panel-wrapper,
body .bot-panel-wrapper .bot-panel-wrapper-empty,
body .command-info,
body .service-info,
body .history-info,
body .command-item,
body .import-progress .import-progress__bar,
body .import-progress .import-progress__bar div,
body .import-progress .import-progress__reimport,
body .import-progress .import-progress__close,
body .ai-file-card,
body .external-link-wrapper,
body .richui-media-scroll__item,
body .richui-labels__item,
body .ai-qhorizcards .horiz-card__tag,
body .locationElement,
body .pub-single-pic .img-container,
body .pub-single-pic__small-btn .left .appIcon,
body .pub-multi-pic .img-container,
body .pub-multi-pic .action-item__img,
body .pub-single-video .img-container,
body .pub-single-pic .not-support,
body .public-account-local-wrapper,
body .pub-count-down__head__icon,
body .transfer-element,
body .transfer-element.clicked:before,
body .transfer-element:active:before,
body .transfer-element__content,
body .lucky-money__bg,
body .lucky-money__detail,
body .wallet-message__container,
body .password-luckymoney-tip,
body .editor-at-panel,
body .editor-qqface-short-panel,
body .menu-stickers-panel,
body .menu-stickers-panel .stickers-list .stickers-list-item,
body .menu-stickers-wrapper .menu-stickers,
body .menu-stickers-wrapper .menu-stickers-item,
body .aio-right-click-menu:before,
body .more-panel-btn,
body .icon-wrapper {
    border-radius: 0 !important;
}

body .send-mask .section.bg-color-blue {
    background-color: var(--oreui-accent) !important;
    color: var(--oreui-accent-text) !important;
}

body .send-mask .section.bg-color-blue .primary,
body .send-mask .section.bg-color-blue .secondary,
body .send-mask .section.bg-color-blue .send-file-mask-icon {
    color: var(--oreui-accent-text) !important;
}

body .send-mask .section.bg-color-gray {
    background-color: var(--oreui-bg-panel) !important;
    color: var(--oreui-text-primary) !important;
}

body .send-mask .section.bg-color-gray .primary,
body .send-mask .section.bg-color-gray .secondary,
body .send-mask .section.bg-color-gray .send-file-mask-icon {
    color: var(--oreui-text-primary) !important;
}

body .ptt-translate-btn,
body .online-file,
body .send-mask.is-visible,
body .merge-area-mask,
body .ai-qhorizcards .horiz-card__tag,
body .file-message__multi-pic .multi-pic__more-mask,
body .file-message__multi-pic .multi-pic__progress-bar {
    backdrop-filter: none !important;
}

/* ==================== 聊天文件消息卡片 (.normal-file) 与侧边快捷按钮 ==================== */
body .chat-msg-area__vlist .msg-content-container:has(.normal-file),
body .chat-msg-area__vlist .msg-content-container:has(.file-element) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
}

body .normal-file,
body .file-message__multi-pic {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    border-left: 4px solid var(--oreui-accent-bright) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth) + 1px) var(--oreui-bevel-bottom),
        inset 2px 2px var(--oreui-specular-tl) !important;
}

body .normal-file .file-header .file-name {
    color: var(--oreui-text-primary) !important;
}

body .normal-file .file-info {
    color: var(--oreui-text-muted) !important;
}

body .normal-file .file-header .file-icon,
body .normal-file .file-info .online,
body .normal-file .file-progress-new,
body .normal-file .file-progress-new:after {
    border-radius: 0 !important;
}

body .file-container-action,
body .message-file-action > *,
body .message-container:has(.normal-file) .message-content__wrapper > div:not(.msg-content-container) [class*="action"],
body .message-container:has(.file-element) .message-content__wrapper > div:not(.msg-content-container) [class*="action"] {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        inset 1px 1px var(--oreui-specular-tl) !important;
    color: var(--oreui-icon-primary) !important;
}

body .file-container-action:hover,
body .message-file-action > *:hover {
    background-color: var(--oreui-bg-hover) !important;
}

body .file-container-action:active,
body .message-file-action > *:active {
    background-color: var(--oreui-bg-pressed) !important;
}

/* ==================== 聊天系统提示条与悬浮提醒 ==================== */
body .message-tips,
body .q-gray-tip,
body .chat-msg-area__tip {
    border-radius: 0 !important;
}

body .message-tips .msg-text-tail,
body .msg-text-tail {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    color: var(--oreui-text-secondary) !important;
    box-shadow: inset 0 -1px var(--oreui-bevel-bottom);
}

body .chat-msg-area__tip--top-btn,
body .chat-msg-area__tip--bottom,
body .chat-msg-area__tip--roaming {
    border-radius: 0 !important;
    border: 2px solid var(--oreui-border-outer) !important;
    background-color: var(--oreui-bg-elevated) !important;
    color: var(--oreui-tip-text) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        0 3px 0 rgba(0, 0, 0, 0.3) !important;
}

body .chat-msg-area__tip--top-btn *,
body .chat-msg-area__tip--bottom *,
body .chat-msg-area__tip--roaming * {
    color: var(--oreui-tip-text) !important;
}

/* ==================== 表情联想浮条 (.sticker-bar) ==================== */
body .sticker-bar {
    border-radius: 0 !important;
    background: var(--oreui-bg-panel) !important;
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 2px 2px var(--oreui-specular-tl),
        0 4px 0 rgba(0, 0, 0, 0.35) !important;
    backdrop-filter: none !important;
    padding: 0 6px;
}

body .sticker-bar-arrow {
    border-radius: 0 !important;
}

body .sticker-bar-arrow:empty {
    display: none !important;
}

/* ==================== 表情选择面板 (.sticker-panel) ==================== */
body .sticker-panel {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    border: 2px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 2px 2px var(--oreui-specular-tl),
        0 6px 0 rgba(0, 0, 0, 0.4) !important;
}

body .sticker-panel .sticker-panel__divide {
    background-color: var(--oreui-border-outer) !important;
    height: 2px !important;
}

body .sticker-panel .tabs-container-item,
body .sticker-panel .tabs-arrow,
body .sticker-panel .qqface-item,
body .sticker-panel .stickers-item,
body .sticker-panel .sticker,
body .sticker-panel .expression-sticker-list-item,
body .sticker-panel .sticker-list__import,
body .sticker-panel .search-words-tag {
    border-radius: 0 !important;
}

body .sticker-panel .tabs-container-item:hover,
body .sticker-panel .tabs-arrow:hover,
body .sticker-panel .qqface-item:hover,
body .sticker-panel .stickers-item:hover,
body .sticker-panel .sticker:hover,
body .sticker-panel .expression-sticker-list-item:hover {
    background-color: var(--oreui-bg-hover) !important;
    box-shadow: inset 0 0 0 1px var(--oreui-border-outer);
}

body .sticker-panel .tabs-container-item-active {
    background-color: var(--oreui-bg-elevated) !important;
    box-shadow:
        inset 0 0 0 1px var(--oreui-border-outer),
        inset 0 -2px var(--oreui-accent-bright) !important;
}

/* ==================== 底部输入框、工具栏与发送按钮 ==================== */
body .chat-input-area {
    background-color: var(--oreui-bg-panel) !important;
    border-top: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 2px var(--oreui-bevel-top);
}

body .func-bar-native .bar-icon,
body .func-bar-native .bar-icon .icon-item,
body .func-bar-native .bar-icon:not(.separate-hover):before,
body .func-bar-native .bar-icon.separate-hover .icon-item:before,
body .func-bar-native .bar-icon.separate-hover .arrow,
body .func-bar-native .bar-icon.separate-hover .arrow:before,
body .header-funcbar__item {
    border-radius: 0 !important;
}

body .func-bar-native .bar-icon:not(.separate-hover):hover:before,
body .func-bar-native .bar-icon.separate-hover .icon-item:hover:before,
body .func-bar-native .bar-icon.separate-hover .arrow:hover:before,
body .header-funcbar__item:hover {
    background: var(--oreui-bg-hover) !important;
    box-shadow: inset 0 0 0 1px var(--oreui-border-outer) !important;
}

body .func-bar-native .bar-icon:not(.separate-hover):active:not(:has(.q-context-menu-item:active)):before,
body .func-bar-native .bar-icon.separate-hover .icon-item:active:before,
body .func-bar-native .bar-icon.separate-hover .arrow:active:before,
body .func-bar-native .bar-icon.separate-hover .arrow.pressed:before {
    background: var(--oreui-bg-pressed) !important;
    box-shadow: inset 0 0 0 1px var(--oreui-border-outer) !important;
}

body .func-bar-native .bar-icon:not(.separate-hover).open:before,
body .func-bar-native .bar-icon.separate-hover.open .arrow:before {
    background: var(--oreui-bg-active) !important;
    box-shadow: inset 0 0 0 1px var(--oreui-border-outer) !important;
}

${config.embeddedSendButtons ? `
body .chat-input-area .msg-input {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 1 0% !important;
    min-height: 0 !important;
    width: calc(100% - 24px) !important;
    max-width: calc(100% - 24px) !important;
    box-sizing: border-box !important;
    background-color: var(--oreui-bg-input);
    border: var(--oreui-border-width) solid var(--oreui-border-outer);
    border-bottom: none !important;
    box-shadow: inset 0 3px rgba(0, 0, 0, 0.16);
    margin: 6px 12px 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
}

body .chat-input-area .operation {
    width: calc(100% - 24px) !important;
    max-width: calc(100% - 24px) !important;
    margin: 0 12px 10px !important;
    height: 42px !important;
    padding: 0 10px 8px !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    background-color: var(--oreui-bg-input) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer);
    border-top: none !important;
}

body .chat-input-area:has(.msg-input:focus-within) .msg-input,
body .chat-input-area:has(.msg-input:focus-within) .operation {
    border-color: var(--oreui-accent-bright) !important;
}
` : `
body .chat-input-area .msg-input {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 1 0% !important;
    min-height: 0 !important;
    width: calc(100% - 24px) !important;
    max-width: calc(100% - 24px) !important;
    box-sizing: border-box !important;
    background-color: var(--oreui-bg-input);
    border: var(--oreui-border-width) solid var(--oreui-border-outer);
    box-shadow: inset 0 3px rgba(0, 0, 0, 0.16);
    margin: 6px 12px 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
}

body .chat-input-area .msg-input:focus-within {
    border-color: var(--oreui-accent-bright);
}
`}

body .chat-input-area .ExEditor-qq-msg-editor,
body .chat-input-area [contenteditable="true"] {
    caret-color: var(--oreui-accent-bright);
    color: var(--oreui-text-primary);
}

body .chat-input-area .msg-input *:has(.ExEditor-qq-msg-editor),
body .chat-input-area .msg-input .qq-msg-editor__root,
body .chat-input-area .msg-input .qq-msg-editor,
body .chat-input-area .msg-input .qq-editor,
body .chat-input-area .msg-input .ck-editor,
body .chat-input-area .msg-input .ck-editor__main {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 1 0% !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 0 !important;
    max-height: 100% !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
}

body .chat-input-area .ExEditor-qq-msg-editor {
    flex: 1 1 0% !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 0 !important;
    max-height: 100% !important;
    box-sizing: border-box !important;
    padding: 8px 10px 8px !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    cursor: text !important;
}

body .chat-input-area .ExEditor-qq-msg-editor.is-empty {
    overflow-y: hidden !important;
}

/* 输入框内联引用预览块 (.editor-el__reply .reply-inline) */
body .chat-input-area .editor-el__reply .reply-inline {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    border-left: 4px solid var(--oreui-accent-bright) !important;
    color: var(--oreui-text-secondary) !important;
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom);
    padding: 6px 10px !important;
}

body .chat-input-area .editor-el__reply--pic,
body .chat-input-area .editor-el__reply--video-thumb,
body .chat-input-area .editor-el__reply--file .file-info .file-icon {
    border-radius: 0 !important;
}

body .chat-input-area .msg-input::-webkit-scrollbar,
body .chat-input-area .ExEditor-qq-msg-editor.is-empty::-webkit-scrollbar,
body .chat-input-area .msg-input:has(.ExEditor-qq-msg-editor.is-empty) .q-scroll-view::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
}

body .chat-input-area .ExEditor-qq-msg-editor::-webkit-scrollbar {
    width: 8px !important;
    background: transparent !important;
}

body .chat-input-area .ExEditor-qq-msg-editor::-webkit-scrollbar-track {
    background: transparent !important;
}

body .chat-input-area .ExEditor-qq-msg-editor::-webkit-scrollbar-thumb {
    border-radius: 0 !important;
    background-color: var(--oreui-scroll-thumb) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 -2px var(--oreui-scroll-thumb-shadow) !important;
}

body .chat-input-area .operation .send-btn-wrap {
    height: 32px !important;
    box-sizing: border-box !important;
    display: inline-flex;
    align-items: center;
    padding-bottom: 2px;
    border-radius: 0 !important;
    background-color: var(--oreui-accent) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) var(--oreui-accent-pressed),
        inset 2px 2px rgba(255, 255, 255, 0.24),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.12) !important;
    transition: background-color 0.08s ease, transform 0.06s ease;
}

body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) {
    background-color: var(--oreui-disabled-bg) !important;
    box-shadow:
        inset 0 -3px var(--oreui-disabled-shadow),
        inset 2px 2px rgba(255, 255, 255, 0.16) !important;
}

body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper,
body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper * {
    cursor: pointer !important;
}

body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper,
body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper .q-icon,
body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper svg {
    color: var(--oreui-accent-text) !important;
    fill: currentColor !important;
}

body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .send-setting__wrapper {
    color: var(--oreui-disabled-text) !important;
    opacity: 0.92 !important;
}

body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .send-setting__wrapper .q-icon,
body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .send-setting__wrapper svg {
    color: var(--oreui-disabled-text) !important;
    fill: currentColor !important;
    opacity: 1 !important;
}

body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .divider {
    border-right-color: var(--oreui-disabled-text) !important;
    opacity: 0.45 !important;
}

body .chat-input-area .operation .send-btn-wrap:hover:not(:has(.send--disabled)) {
    background-color: var(--oreui-accent-hover) !important;
}

body .chat-input-area .operation .send-btn-wrap:active:not(:has(.send--disabled)) {
    transform: translateY(2px);
    background-color: var(--oreui-accent-pressed) !important;
    box-shadow: inset 2px 2px rgba(255, 255, 255, 0.25) !important;
}

body .chat-input-area .operation .send {
    border-radius: 0 !important;
    font-family: var(--oreui-font-ui);
    font-weight: 700;
}

body .chat-input-area .operation .send--disabled {
    border-radius: 0 !important;
    opacity: 0.92 !important;
    color: var(--oreui-disabled-text) !important;
    cursor: not-allowed !important;
}

body .chat-input-area .operation .send .send-msg {
    padding: 0 !important;
    line-height: 1;
}

/* ==================== 聊天右侧设置抽屉 (.side-panel) ==================== */
body .side-panel {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 2px 2px var(--oreui-specular-tl),
        0 6px 0 rgba(0, 0, 0, 0.38) !important;
}

body .side-panel .scroll-y::-webkit-scrollbar {
    width: 8px !important;
    background: transparent !important;
}

body .side-panel .scroll-y::-webkit-scrollbar-thumb {
    border-radius: 0 !important;
    background-color: var(--oreui-scroll-thumb) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 -2px var(--oreui-scroll-thumb-shadow) !important;
}

body .side-panel .panel-content .set-top,
body .side-panel .panel-content .set-disturb,
body .side-panel .panel-content .set-block,
body .side-panel .panel-content .radius,
body .side-panel .panel-content .switch-set,
body .side-panel .panel-content .file-section .transmission-list,
body .side-panel .panel-content .file-section .auto-download,
body .side-panel .panel-content .q-list-item,
body .side-panel .group-profile-card,
body .side-panel .group-member-card,
body .side-panel .input-field .input-container,
body .side-panel .group-qrcode-card {
    border-radius: 0 !important;
}

body .side-panel .panel-content .set-top,
body .side-panel .panel-content .set-disturb,
body .side-panel .panel-content .set-block,
body .side-panel .panel-content .file-section .transmission-list,
body .side-panel .panel-content .file-section .auto-download,
body .side-panel .group-profile-card,
body .side-panel .group-member-card {
    background-color: var(--oreui-bg-card) !important;
}

body .side-panel .panel-content .set-disturb:before,
body .side-panel .panel-content .file-section .auto-download:before {
    background-color: var(--oreui-divider) !important;
    box-shadow: 0 1px 0 var(--oreui-divider-highlight);
}

/* 常规抽屉操作按钮（删除聊天记录）：深岩灰暗色 OreUI 按钮 */
body .side-panel .panel-content .delete-chat-history,
body .panel-content .q-button.delete-chat-history {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    color: var(--oreui-text-primary) !important;
    box-shadow:
        inset 0 -3px var(--oreui-bevel-bottom),
        inset 2px 2px var(--oreui-specular-tl) !important;
    padding-bottom: 4px !important;
}

body .side-panel .panel-content .delete-chat-history:hover,
body .panel-content .q-button.delete-chat-history:hover {
    background-color: var(--oreui-bg-hover) !important;
}

body .side-panel .panel-content .delete-chat-history:active,
body .panel-content .q-button.delete-chat-history:active {
    background-color: var(--oreui-bg-pressed) !important;
    transform: translateY(2px);
    box-shadow: inset 2px 2px rgba(255, 255, 255, 0.16) !important;
}

/* 高危操作按钮（删除好友 / 退出群聊）：OreUI 经典红砖危险按钮 */
body .side-panel .warn-button,
body .q-button.warn-button,
body .q-button--secondary.warn-button {
    border-radius: 0 !important;
    background-color: #CA3636 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    color: #FFFFFF !important;
    font-weight: 700;
    padding-bottom: calc(5px + var(--oreui-shadow-depth) / 2);
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) #AD1D1D,
        inset 2px 2px rgba(255, 255, 255, 0.25),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.14) !important;
}

body .side-panel .warn-button:hover,
body .q-button.warn-button:hover,
body .q-button--secondary.warn-button:hover {
    background-color: #C02D2D !important;
    color: #FFFFFF !important;
}

body .side-panel .warn-button:active,
body .q-button.warn-button:active,
body .q-button--secondary.warn-button:active {
    background-color: #AD1D1D !important;
    transform: translateY(2px);
    box-shadow: inset 2px 2px rgba(255, 255, 255, 0.28) !important;
}
`;
}
