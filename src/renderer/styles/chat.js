/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/OreUI (https://github.com/Spectrollay-OreUI/OreUI)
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
        ':not(:has(.mix-message__container--lottie-face))' +
        ':not(:has(.mix-message__container--market-face))' +
        ':not(:has(.mix-message__container--pic))' +
        ':not(:has(.mix-message__container--struct-markdown))';

    return `
/* ==================== 聊天窗口底色与顶栏 ==================== */
body .aio,
body .aio-independent,
body .chat-content-frame,
body .chat-container {
    background-color: var(--oreui-bg-chat) !important;
}

body .panel-header.chat-header-native,
body .chat-header {
    background-color: var(--oreui-bg-panel) !important;
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 2px var(--oreui-bevel-top);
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
    font-family: var(--oreui-font-sub);
}

body .message__timestamp .babble {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-elevated) !important;
    border: 1px solid var(--oreui-border-outer);
    color: var(--oreui-text-secondary) !important;
    font-family: var(--oreui-font-sub);
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom);
    padding: 2px 8px;
}

body .message-container .user-name .send-time,
body .message-container .only-time .send-time {
    font-family: var(--oreui-font-sub);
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
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--lottie-face),
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--market-face),
body .chat-msg-area__vlist .msg-content-container:has(.mix-message__container--pic) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

body .pic-element,
body .market-face-element {
    border-radius: 0 !important;
}

/* 消息内引用块 / 卡片 / 代码块统一去圆角 */
body .msg-content-container .reply-element,
body .msg-content-container .forward-msg,
body .msg-content-container .file-element,
body .msg-content-container .ark-view-message {
    border-radius: 0 !important;
    border-left: 4px solid var(--oreui-accent-bright);
}

/* ==================== 聊天系统提示条与悬浮提醒 ==================== */
body .message-tips,
body .q-gray-tip,
body .chat-msg-area__tip {
    border-radius: 0 !important;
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

/* ==================== 底部输入框、工具栏与发送按钮 ==================== */
body .chat-input-area {
    background-color: var(--oreui-bg-panel) !important;
    border-top: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 2px var(--oreui-bevel-top);
}

body .chat-func-bar .bar-icon,
body .chat-func-bar .func-bar-native .bar-icon {
    border-radius: 0 !important;
    border: 1px solid transparent;
}

body .chat-func-bar .bar-icon:hover {
    background-color: var(--oreui-bg-hover) !important;
    border-color: var(--oreui-border-outer);
}

${config.embeddedSendButtons ? `
body .chat-input-area .msg-input {
    width: calc(100% - 24px) !important;
    max-width: calc(100% - 24px) !important;
    box-sizing: border-box !important;
    background-color: var(--oreui-bg-input);
    border: var(--oreui-border-width) solid var(--oreui-border-outer);
    border-bottom: none !important;
    box-shadow: inset 0 3px rgba(0, 0, 0, 0.16);
    margin: 6px 12px 0 !important;
    padding: 6px 8px 4px !important;
}

body .chat-input-area .operation {
    width: calc(100% - 24px) !important;
    max-width: calc(100% - 24px) !important;
    margin: 0 12px 10px !important;
    height: 44px !important;
    padding: 0 8px 6px !important;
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
    width: calc(100% - 24px) !important;
    max-width: calc(100% - 24px) !important;
    box-sizing: border-box !important;
    background-color: var(--oreui-bg-input);
    border: var(--oreui-border-width) solid var(--oreui-border-outer);
    box-shadow: inset 0 3px rgba(0, 0, 0, 0.16);
    margin: 6px 12px 0 !important;
    padding: 6px 8px !important;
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
    background-color: #58585A !important;
    box-shadow:
        inset 0 -3px #313233,
        inset 2px 2px rgba(255, 255, 255, 0.14) !important;
    cursor: not-allowed;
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
    font-family: var(--oreui-font-ui);
    font-weight: 700;
}

body .chat-input-area .operation .send--disabled {
    opacity: 0.72 !important;
    color: #D0D1D4 !important;
}

body .chat-input-area .operation .send .send-msg {
    padding: 0 !important;
    line-height: 1;
}
`;
}
