/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { definePlugin } from '@clovernt/sdk';
import {
    DEFAULT_CONFIG,
    UPSTREAM_META,
    normalizeConfig,
    sanitizeConfigPatch,
} from './shared/defaults.js';

const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * 白名单资源映射，避免渲染进程传入任意路径读取磁盘文件。
 */
const ASSET_MANIFEST = Object.freeze({
    'font:ten': { rel: 'assets/fonts/Minecraft-Ten.otf', mime: 'font/otf' },
    'font:seven': { rel: 'assets/fonts/Minecraft-Seven.otf', mime: 'font/otf' },
    'font:seven-v4': { rel: 'assets/fonts/Minecraft-Seven-v4.ttf', mime: 'font/ttf' },
    'font:five': { rel: 'assets/fonts/Minecraft-Five.otf', mime: 'font/otf' },
    'font:five-bold': { rel: 'assets/fonts/Minecraft-Five-Bold.otf', mime: 'font/otf' },
    'font:five-v3x': { rel: 'assets/fonts/Minecraft-Five-V3X.ttf', mime: 'font/ttf' },
    'font:noto-bold': { rel: 'assets/fonts/NotoSans-Bold.ttf', mime: 'font/ttf' },

    'sound:button': { rel: 'assets/sounds/button.ogg', mime: 'audio/ogg' },
    'sound:click': { rel: 'assets/sounds/click.ogg', mime: 'audio/ogg' },
    'sound:open': { rel: 'assets/sounds/drawer_open.ogg', mime: 'audio/ogg' },
    'sound:close': { rel: 'assets/sounds/drawer_close.ogg', mime: 'audio/ogg' },
    'sound:pop': { rel: 'assets/sounds/pop.ogg', mime: 'audio/ogg' },
    'sound:toast': { rel: 'assets/sounds/toast.ogg', mime: 'audio/ogg' },
    'sound:hide': { rel: 'assets/sounds/hide.ogg', mime: 'audio/ogg' },

    'image:logo': { rel: 'assets/images/logo.png', mime: 'image/png' },
    'image:check': { rel: 'assets/images/check.png', mime: 'image/png' },
    'image:check_white': { rel: 'assets/images/check_white.png', mime: 'image/png' },
    'image:cross': { rel: 'assets/images/cross.png', mime: 'image/png' },
    'image:cross_white': { rel: 'assets/images/cross_white.png', mime: 'image/png' },
    'image:switch_on': { rel: 'assets/images/switch_on.png', mime: 'image/png' },
    'image:switch_off': { rel: 'assets/images/switch_off.png', mime: 'image/png' },
    'image:arrowDown': { rel: 'assets/images/arrowDown.png', mime: 'image/png' },
    'image:arrowDown_white': { rel: 'assets/images/arrowDown_white.png', mime: 'image/png' },
    'image:search': { rel: 'assets/images/search.png', mime: 'image/png' },
    'image:search_white': { rel: 'assets/images/search_white.png', mime: 'image/png' },
    'image:info': { rel: 'assets/images/info.png', mime: 'image/png' },
    'image:info_white': { rel: 'assets/images/info_white.png', mime: 'image/png' },
});

export default definePlugin({
    onLoad(ctx) {
        const cfg = ctx.config({ ...DEFAULT_CONFIG });
        const assetCache = new Map();

        const readConfigSnapshot = () => normalizeConfig(cfg.all());

        ctx.bridge.handle(
            'getConfig',
            () => readConfigSnapshot(),
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'patchConfig',
            (rawPatch) => {
                const patch = sanitizeConfigPatch(rawPatch);
                if (Object.keys(patch).length > 0) {
                    cfg.patch(patch);
                }
                return readConfigSnapshot();
            },
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'resetConfig',
            () => {
                cfg.patch({ ...DEFAULT_CONFIG });
                return readConfigSnapshot();
            },
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'getMeta',
            () => ({
                ...UPSTREAM_META,
                version: UPSTREAM_META.version,
                cloverVersion: ctx.version,
                qqVersion: ctx.qqVersion,
                platform: ctx.env.platform,
                mode: ctx.env.mode,
                hasUI: ctx.env.hasUI,
                configPath: cfg.path,
            }),
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'getAsset',
            async (assetKey) => {
                if (typeof assetKey !== 'string' || !Object.hasOwn(ASSET_MANIFEST, assetKey)) {
                    throw new Error(`Unknown asset key: ${String(assetKey)}`);
                }
                if (assetCache.has(assetKey)) {
                    return assetCache.get(assetKey);
                }
                const entry = ASSET_MANIFEST[assetKey];
                const fullPath = path.resolve(PLUGIN_ROOT, entry.rel);
                const buffer = await fs.readFile(fullPath);
                const payload = {
                    key: assetKey,
                    mime: entry.mime,
                    base64: buffer.toString('base64'),
                };
                assetCache.set(assetKey, payload);
                return payload;
            },
            { exposure: 'renderer' },
        );

        ctx.onUnload(() => {
            assetCache.clear();
            ctx.logger.info('QQ_OreUI main process unloaded cleanly');
        });

        if (!ctx.env.hasUI) {
            ctx.logger.info('QQ_OreUI loaded in headless mode; renderer UI styling skipped');
            return;
        }

        ctx.logger.info(`QQ_OreUI v${ctx.version || UPSTREAM_META.version} loaded (based on Spectrollay OreUI, MIT)`);
    },
});
