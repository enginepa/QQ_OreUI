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
body .message-container .avatar-span .avatar {
    border-radius: 2px !important;
    border: 2px solid var(--oreui-border-outer);
    box-shadow: 0 2px 0 rgba(0, 0, 0, 0.25);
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
body .chat-msg-area__vlist .msg-content-container:not(:has(.mix-message__container--lottie-face)),
body .message-container .message-content__wrapper .msg-content-container:not(:has(.mix-message__container--lottie-face)) {
    border-radius: 0 !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body[is-base-theme="true"] .chat-msg-area__vlist .msg-content-container.container--self:not(:has(.mix-message__container--lottie-face)),
body[is-simple-theme="true"] .chat-msg-area__vlist .msg-content-container.container--self:not(:has(.mix-message__container--lottie-face)),
body .chat-msg-area__vlist .msg-content-container.container--self:not(:has(.mix-message__container--lottie-face)) {
    background: var(--oreui-bubble-self-bg) !important;
    color: var(--oreui-bubble-self-text) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth) + 1px) var(--oreui-bubble-self-shadow),
        inset 2px 2px rgba(255, 255, 255, 0.24),
        inset -2px calc(-1 * var(--oreui-shadow-depth)) rgba(255, 255, 255, 0.12) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--self .message-content,
body .chat-msg-area__vlist .msg-content-container.container--self .text-element,
body .chat-msg-area__vlist .msg-content-container.container--self .text-normal {
    color: var(--oreui-bubble-self-text) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--others:not(:has(.mix-message__container--lottie-face)) {
    background: var(--oreui-bubble-other-bg) !important;
    color: var(--oreui-bubble-other-text) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth) + 1px) var(--oreui-bubble-other-shadow),
        inset 2px 2px var(--oreui-specular-tl),
        inset -2px calc(-1 * var(--oreui-shadow-depth)) var(--oreui-specular-br) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--others .message-content {
    color: var(--oreui-bubble-other-text);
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
    color: var(--oreui-text-primary) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        0 3px 0 rgba(0, 0, 0, 0.3) !important;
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

body .chat-input-area .msg-input {
    background-color: var(--oreui-bg-input);
    border: var(--oreui-border-width) solid var(--oreui-border-outer);
    box-shadow: inset 0 3px rgba(0, 0, 0, 0.16);
    margin: 6px 16px 0;
    padding: 4px 6px;
}

body .chat-input-area .msg-input:focus-within {
    border-color: var(--oreui-accent-bright);
}

body .chat-input-area .ExEditor-qq-msg-editor,
body .chat-input-area [contenteditable="true"] {
    caret-color: var(--oreui-accent-bright);
    color: var(--oreui-text-primary);
}

body .chat-input-area .operation .send-btn-wrap {
    border-radius: 0 !important;
    background-color: var(--oreui-accent) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 calc(-1 * var(--oreui-shadow-depth)) var(--oreui-accent-pressed),
        inset 2px 2px rgba(255, 255, 255, 0.24),
        inset -2px calc(-1 * var(--oreui-shadow-depth) - 2px) rgba(255, 255, 255, 0.12) !important;
    transition: background-color 0.08s ease, transform 0.06s ease;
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
`;
}
