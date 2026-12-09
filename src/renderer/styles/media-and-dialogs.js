/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 合并转发/聊天记录窗口 (record)、图片与视频查看器、通用 q-dialog 业务弹窗 OreUI 样式。
 * 作用范围：kinds: ['main', 'chat', 'record', 'profile', 'setting', 'other']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildMediaAndDialogsCss(config) {
    if (!config.enabled || !config.mediaAndDialogsStyle) return '';

    return `
/* ==================== 1. 合并转发与聊天记录窗口 (record) ==================== */
body .msg-record,
body .msg-record .msg-record-container,
body .chat-record-context {
    background-color: var(--oreui-bg-chat) !important;
    border-radius: 0 !important;
}

body .record-msg-panel .message-filter-container,
body .search-block__container .search-block__header,
body .relation-list__catalog {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel);
    border-bottom: var(--oreui-border-width) solid var(--oreui-border-outer);
}

body .record-msg-date,
body .msg-abstract,
body .ft-container,
body .multi-msgs-banner__btn,
body .chat-record-list-item-detail .summary-title .start-chat,
body .abstract-pic .image-content,
body .abstract-pic .file-manager-pic-container,
body .abstract-video .image-content,
body .abstract-video .file-manager-video-container,
body .pic-item .pic-fallback,
body .record-all-msg .message .ptt-message.msg-content-container,
body .record-file-logo,
body .media-container {
    border-radius: 0 !important;
}

body .vc-container,
body .vc-popover-content-wrapper .vc-popover-content,
body .vc-container .vc-nav-popover-container {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body .vc-container .vc-weeks .vc-day .vc-day-content,
body .vc-container .vc-nav-item,
body .vc-container .vc-arrow {
    border-radius: 0 !important;
}

/* ==================== 2. 图片与视频查看器 (Media Viewer) ==================== */
body .media-viewer,
body .main-area__header,
body .main-area__footer,
body .main-container-warp .ocr-text-container,
body .main-container-warp .ocr-text-container__footer {
    border-radius: 0 !important;
}

body .main-area__footer {
    border-top: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body .image-viewer__icon,
body .image-viewer__tip,
body .main-area__loading-tip,
body .main-area__view-origin,
body .main-area__arrow-icon,
body .main-area__qrCode .qrCode-item,
body .image-viewer__language-menu,
body .main-container-warp .ocr-text-container__copy-btn,
body .scrollbar-thumb,
body .edit-toolbar .toolbar-item,
body .edit-toolbar .custom-item,
body .edit-toolbar .icon-wrap,
body .progress-bar,
body .progress-bar .progress-line,
body .result-bg,
body .image-ocr-shadow div.image-overlay-block {
    border-radius: 0 !important;
}

body .image-viewer__icon:hover,
body .main-area__view-origin,
body .main-area__arrow-icon,
body .image-viewer__tip,
body .main-area__loading-tip,
body .edit-toolbar .toolbar-item:hover,
body .edit-toolbar .custom-item:hover {
    border: 1px solid var(--oreui-border-outer);
    box-shadow: inset 1px 1px rgba(255, 255, 255, 0.14);
}

/* ==================== 3. 通用 q-dialog 弹窗与高频业务弹层 ==================== */
body .q-dialog-main .q-dialog-close,
body .q-dialog-footer,
body .q-dialog-footer > button,
body .send-file-msg .q-dialog-footer,
body .send-file-msg .q-dialog-footer > button,
body .send-file-instruction-dialog .q-dialog-footer > button,
body .send-file-with-ft .q-dialog-footer .footer-ops > button {
    border-radius: 0 !important;
}

body .nav-manage-dialog.q-dialog-main .nav-manage-item,
body .nav-manage-dialog.q-dialog-main .nav-manage-item-icon,
body .nav-manage-dialog.q-dialog-main .nav-manage__manage-switch,
body .nav-manage-dialog.q-dialog-main .q-dialog-footer {
    border-radius: 0 !important;
}

body .nav-manage-dialog.q-dialog-main .nav-manage-item {
    background: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom);
}

body .nav-manage-dialog.q-dialog-main .nav-manage-item:hover {
    background: var(--oreui-bg-hover) !important;
}

body .nav-manage-dialog.q-dialog-main .q-dialog-footer {
    background-color: var(--oreui-bg-panel) !important;
    border-top: 2px solid var(--oreui-border-outer);
}

body .nav-manage-dialog.q-dialog-main .q-dialog-footer:before {
    display: none !important;
}

body .selector-dialog .selector,
body .selector-dialog .selector .list-item,
body .invite-group-with-msgs-aio,
body .invite-group-with-msgs-aio .invite-group-with-msgs-aio__header,
body .invite-group-with-msgs-aio .invite-group-with-msgs-aio__list,
body .send-file-msg,
body .send-file-instruction-dialog,
body .send-file-with-ft,
body .flash-transfer-file-set-share-dialog,
body .fbh-access-auth-dialog,
body .fbh-guide-dialog,
body .fbh-device-abnormal-dialog,
body .group-homework-dialog,
body .group-homework-dialog-list-item,
body .homework-list__container,
body .group-home-work-subject .subjects .tag,
body .group-home-work-publish .main-content .editor-content .select-content .select-wrap .select-button,
body .group-home-work-publish .main-content .editor-content .select-content .select-wrap .select-groups,
body .validity-time-select .trigger,
body .guest-dialog,
body .guest-dialog-input,
body .guest-status-bar-wrapper,
body .guest-status-bar-image {
    border-radius: 0 !important;
}

body .fbh-guide__card,
body .filter-tabs,
body .filter-tabs .tab-item,
body .filter-tabs .tab-item:before,
body .bubble-tip {
    border-radius: 0 !important;
    border-color: var(--oreui-border-outer);
}
`;
}
