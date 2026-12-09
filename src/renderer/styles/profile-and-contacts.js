/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 资料卡、群资料/群公告/群管理/群文件，以及联系人管理页/分组折叠/新朋友通知/加好友界面 OreUI 样式。
 * 作用范围：kinds: ['main', 'chat', 'profile', 'other']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildProfileAndContactsCss(config) {
    if (!config.enabled || !config.profileAndContactsStyle) return '';

    return `
/* ==================== 1. 资料卡与群资料 / 二维码卡片 ==================== */
body .mini-buddy,
body .mini-group,
body .buddy-profile,
body .robot-profile,
body .qrcode-card,
body .group-qrcode-card,
body .qrcode-viewer-dialog,
body .finger-memo-dialog,
body .group-menu-panel,
body .attribute-panel,
body .download-box {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    background-image: none !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 2px 2px var(--oreui-specular-tl),
        0 6px 0 rgba(0, 0, 0, 0.32) !important;
}

body .buddy-profile__header-name,
body .buddy-profile__header-name > span,
body .buddy-profile__header-online,
body .buddy-profile__info-online,
body .buddy-profile__details-item-click_value,
body .buddy-profile__file-preview,
body .buddy-profile__file-preview-cover,
body .remark__content,
body .photo-wall img,
body .group-profile__tag,
body .group-profile-card__groupcode-wrap,
body .robot-profile__header-using-label,
body .robot-profile__details__preview-img .preview-img-item,
body .robot-profile__details__preview-img .preview-img-item:after,
body .group-qrcode-card__guild,
body .group-qrcode-card__avatar,
body .like-item .avatar,
body .avatar-upload-preview,
body .avatar-upload-preview .preview-radius {
    border-radius: 0 !important;
}

body .group-qrcode-viewer__buttons .btn-item,
body .circle-button {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        inset 1px 1px var(--oreui-specular-tl) !important;
}

body .group-qrcode-viewer__buttons .btn-item:hover,
body .circle-button:hover,
body .buddy-profile__info-online:hover {
    background-color: var(--oreui-bg-hover) !important;
}

/* ==================== 2. 群信息编辑、标签与禁言管理 ==================== */
body .group-info-wrapper .group-info_item,
body .group-info-wrapper .group-name_block,
body .group-info-wrapper .group-avatars_block,
body .group-info-wrapper .group-avatars_block .group-info__avatars li.avatar-item img,
body .group-info-wrapper .group-avatars_block .group-info__avatars li.avatar-item .icon-add,
body .group-info-wrapper .group-avatars_block .group-info__avatars li.avatar-item.selected:after,
body .create-group-tag,
body .category-block-wrapper .category-row .item,
body .category-block-wrapper .category-row .subcategories .subCate-item,
body .cascader .cascader__trigger,
body .cascader-item,
body .edit-item,
body .group-field .field-body,
body .group-user .group-user__content,
body .group-user .group-user__content .qzone-feed:hover,
body .group-edit-dialog .el-textarea__inner:focus,
body .avatar-upload-dialog,
body .avatar-upload-edit .edit-select,
body .avatar-upload-edit .edit-select .edit-selcet-border,
body .avatar-upload-edit .edit-select .edit-selcet-img-box {
    border-radius: 0 !important;
}

body .tag-page-card,
body .category-block-wrapper,
body .muzzle-setting,
body .table,
body .cascader {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 2px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom);
}

/* ==================== 3. 群公告与群设置内容卡 ==================== */
body .notice,
body .notice-view,
body .notice-edit {
    background-color: var(--oreui-bg-panel) !important;
    border-radius: 0 !important;
}

body .notice-item,
body .setting-container .setting-content,
body .announcement-setting .setting-content {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 2px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
}

body .notice-item .notice-item__content .notice-item__media,
body .notice-item .notice-item__top .top-flag,
body .announcement-detail .footer .toolbar .toolbar-item,
body .announcement-detail .footer .btns .btn,
body .announcement-abstract:before,
body .ft-button,
body .ft-poster .img,
body .ft-poster .img:before {
    border-radius: 0 !important;
}

/* ==================== 4. 群文件列表与文件管理器 ==================== */
body .file-area-container .header,
body .file-area-container .header .group-name .back-btn,
body .file-list-header-container .file-list-header-container-tab .back,
body .file-list-header-container .file-list-header-container-pull-down,
body .file-list-header-container .file-list-header-container-pull-down .small-size .q-pulldown-menu-button,
body .file-list-normal-container-wrapper .file-list-scroll-outer,
body .file-list-normal-container-wrapper .file-list-empty,
body .file-list-normal-scroll,
body .file-container-left,
body .file-item-hover,
body .file-item-clicked-bg,
body .file-list-normal-scroll-item:active,
body .move-content .item.selected,
body .group-file-footer-container .operate .refresh,
body .clustering-list .list .clustering-item,
body .clustering-list .list .clustering-item .thumb-img-wrapper,
body .clustering-list .list .clustering-item .thumb-img-wrapper .thumb-img,
body .file-item-grid .image-wrapper,
body .file-item-grid .image-wrapper .image,
body .file-item-list .file-content .image-wrapper,
body .file-item-list .file-content .image-wrapper .image,
body .attribute-panel .file-icon,
body .file-manage-drag-icon .drag-icon-move,
body .file-manage-drag-icon .drag-icon-move .move-text {
    border-radius: 0 !important;
}

body .forward-ops .op-icon,
body .forward-ops .close-btn,
body .back-to-top-button {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 -2px var(--oreui-bevel-bottom),
        inset 1px 1px var(--oreui-specular-tl) !important;
}

/* ==================== 5. 联系人管理页、分段切换与分组折叠 ==================== */
body .contact {
    background: var(--oreui-bg-list) !important;
}

body .radio-tab {
    border-radius: 0 !important;
    background: var(--oreui-bg-recess) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    padding: 3px !important;
}

body .radio-tab .radio-tab__item {
    border-radius: 0 !important;
    font-weight: 600;
}

body .radio-tab .radio-tab__item.radio-tab__item--background {
    border-radius: 0 !important;
    background: var(--oreui-bg-elevated) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom) !important;
}

body .contact-list .contact-list__collapse-item .q-collapse-item__header:before,
body .contact-list .contact-item--keyboard-selected :deep(.list-item),
body .contact-list .collapse-item--dragging,
body .notify-option {
    border-radius: 0 !important;
}

body .contact-list .contact-list__collapse-item .q-collapse-item__header:hover:before,
body .notify-option:hover {
    background: var(--oreui-bg-hover) !important;
}

body .form-modal,
body .form-modal.category-adder {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

/* ==================== 5.1 好友管理器 (.contact-management) ==================== */
body .contact-management .sidebar {
    background-color: var(--oreui-bg-sidebar) !important;
    border-right: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow: inset -2px 0 var(--oreui-bevel-bottom);
}

body .contact-management .sidebar .category-item {
    border-radius: 0 !important;
    border: 1px solid transparent;
    transition: background-color 0.08s ease, border-color 0.08s ease;
}

body .contact-management .sidebar .category-item:hover {
    background: var(--oreui-bg-hover) !important;
    border-color: var(--oreui-border-outer);
}

body .contact-management .sidebar .category-item--selected {
    background: var(--oreui-bg-active) !important;
    border-color: var(--oreui-border-outer) !important;
    box-shadow:
        inset 4px 0 0 var(--oreui-accent-bright),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
}

body .contact-management .contact-table {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-panel) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}

body .contact-management .action__icon,
body .contact-management .form-item-category .option-list {
    border-radius: 0 !important;
}

body .category-col--close .q-pulldown-menu-button {
    min-height: 28px !important;
    padding: 3px 8px !important;
    background-color: transparent !important;
    border: 1px solid transparent !important;
    box-shadow: none !important;
    color: var(--oreui-text-primary) !important;
}

body .category-col:hover .q-pulldown-menu-button,
body .category-col:not(.category-col--close) .q-pulldown-menu-button {
    min-height: 28px !important;
    padding: 3px 8px !important;
    background-color: var(--oreui-bg-card) !important;
    border: 1px solid var(--oreui-border-outer) !important;
    box-shadow: inset 0 -2px var(--oreui-bevel-bottom) !important;
    color: var(--oreui-text-primary) !important;
}

body .category-col .q-pulldown-menu-button .content {
    color: var(--oreui-text-primary) !important;
}

body .category-col .q-pulldown-menu-button .icon,
body .category-col .q-pulldown-menu-button .icon svg,
body .category-col .q-pulldown-menu-button .q-svg-icon,
body .category-col .q-pulldown-menu-button .q-icon {
    color: var(--oreui-icon-secondary) !important;
    fill: var(--oreui-icon-secondary) !important;
}

body .category-col:hover .q-pulldown-menu-button .q-icon,
body .category-col:hover .q-pulldown-menu-button .icon svg {
    color: var(--oreui-icon-primary) !important;
    fill: var(--oreui-icon-primary) !important;
}

body .remark-col__input--close.q-input {
    background-color: transparent !important;
    border-color: transparent !important;
    box-shadow: none !important;
}

/* ==================== 6. 新朋友 / 群通知与加好友检索面板 ==================== */
body .sys-notify-card {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
    box-shadow:
        inset 0 2px var(--oreui-specular-tl),
        inset 0 -2px var(--oreui-bevel-bottom) !important;
    transition: background-color 0.08s ease;
}

body .sys-notify-card:hover {
    background-color: var(--oreui-bg-hover) !important;
}

body .sys-notify-card .list-item,
body .sys-notify-card .list-item .list-item__container,
body .sys-notify-card .list-item .list-item__container:before,
body .sys-notify-card .list-item .list-item__container:hover:before,
body .sys-notify-card .list-item .list-item__container .list-item__content,
body .sys-notify-card .list-item .list-item__container .list-item__content:hover,
body .sys-notify-card .list-item .list-item__container .list-item__content:active,
body .sys-notify-card .list-item--selected .list-item__content {
    background: transparent !important;
    box-shadow: none !important;
}

body .sys-notify__scroll-host .wrap,
body .notify-filter-container,
body .notify-filter-item,
body .contact-notify__back:before,
body .status-wrapper-item,
body .buddy-status-item .like-mask,
body .search-list-item,
body .search-list-item-close,
body .search-tag-wrap,
body .recommend-tags__item,
body .public-file-item__body,
body .public-file-item__tag,
body .multi-operations,
body .multi-operations .op-icon,
body .favorites-image .favorites-image__content,
body .favorites-image .favorites-image__video_preview {
    border-radius: 0 !important;
}

body .search-list-panel,
body .network-panel-content,
body .search-recommend-fallback__section {
    border-radius: 0 !important;
    background-color: var(--oreui-bg-card) !important;
    border: var(--oreui-border-width) solid var(--oreui-border-outer) !important;
}
`;
}
