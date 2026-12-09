/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

export const PLUGIN_ID = 'QQ_OreUI';
export const CONFIG_CHANNEL = 'qq-oreui:config-sync';

export const UPSTREAM_META = Object.freeze({
    pluginName: PLUGIN_ID,
    pluginAuthor: 'Engine',
    version: '0.2.3',
    upstreamAuthor: 'Spectrollay',
    upstreamRepo: 'https://github.com/Spectrollay-OreUI/CoreUI',
    licenseName: 'MIT License',
    copyright: 'Copyright (c) 2023 Spectrollay',
    designOrigin: 'Mojang Studios (Mojang/ore-ui)',
    designOriginUrl: 'https://github.com/Mojang/ore-ui',
});

export const THEME_MODES = ['auto', 'dark', 'light'];
export const ACCENT_COLORS = ['green', 'realms', 'blue'];
export const BORDER_INTENSITIES = ['standard', 'subtle'];

export const DEFAULT_CONFIG = Object.freeze({
    enabled: true,
    themeMode: 'auto',
    accentColor: 'green',
    pixelBorderIntensity: 'standard',
    pixelFonts: true,
    pixelFontForBody: false,
    soundEffects: true,
    soundVolume: 65,
    controlsStyle: true,
    sidebarStyle: true,
    recentListStyle: true,
    chatBubbleStyle: true,
    embeddedSendButtons: true,
    profileAndContactsStyle: true,
    mediaAndDialogsStyle: true,
    settingsStyle: true,
    loginWindowStyle: true,
});

const BOOLEAN_KEYS = [
    'enabled',
    'pixelFonts',
    'pixelFontForBody',
    'soundEffects',
    'controlsStyle',
    'sidebarStyle',
    'recentListStyle',
    'chatBubbleStyle',
    'embeddedSendButtons',
    'profileAndContactsStyle',
    'mediaAndDialogsStyle',
    'settingsStyle',
    'loginWindowStyle',
];

/**
 * 规范化并校验局部配置补丁，过滤非法字段与越界值。
 * @param {unknown} rawPatch
 * @returns {Partial<typeof DEFAULT_CONFIG>}
 */
export function sanitizeConfigPatch(rawPatch) {
    if (!rawPatch || typeof rawPatch !== 'object') {
        return {};
    }

    const patch = {};

    for (const key of BOOLEAN_KEYS) {
        if (typeof rawPatch[key] === 'boolean') {
            patch[key] = rawPatch[key];
        }
    }

    if (THEME_MODES.includes(rawPatch.themeMode)) {
        patch.themeMode = rawPatch.themeMode;
    }

    if (ACCENT_COLORS.includes(rawPatch.accentColor)) {
        patch.accentColor = rawPatch.accentColor;
    }

    if (BORDER_INTENSITIES.includes(rawPatch.pixelBorderIntensity)) {
        patch.pixelBorderIntensity = rawPatch.pixelBorderIntensity;
    }

    if (typeof rawPatch.soundVolume === 'number' && Number.isFinite(rawPatch.soundVolume)) {
        patch.soundVolume = Math.max(0, Math.min(100, Math.round(rawPatch.soundVolume)));
    }

    return patch;
}

/**
 * 合并原始配置对象与默认值，保证所有键类型合法。
 * @param {unknown} rawConfig
 * @returns {typeof DEFAULT_CONFIG}
 */
export function normalizeConfig(rawConfig) {
    return {
        ...DEFAULT_CONFIG,
        ...sanitizeConfigPatch(rawConfig),
    };
}
