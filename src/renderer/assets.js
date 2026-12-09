/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

import { bridge, log } from 'clover:renderer';
import { PLUGIN_ID } from '../shared/defaults.js';

const logger = log(PLUGIN_ID);

const FONT_DEFINITIONS = [
    { key: 'font:ten', family: 'OreUI Ten', descriptors: { weight: '400', style: 'normal' } },
    { key: 'font:seven-v4', family: 'OreUI Seven', descriptors: { weight: '400', style: 'normal' } },
    { key: 'font:seven', family: 'OreUI Seven Legacy', descriptors: { weight: '400', style: 'normal' } },
    { key: 'font:five-v3x', family: 'OreUI Five', descriptors: { weight: '400', style: 'normal' } },
    { key: 'font:five-bold', family: 'OreUI Five Bold', descriptors: { weight: '700', style: 'normal' } },
    { key: 'font:noto-bold', family: 'OreUI Noto Bold', descriptors: { weight: '700', style: 'normal' } },
];

const SOUND_KEYS = ['click', 'button', 'open', 'close', 'pop', 'toast', 'hide'];

function base64ToUint8Array(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}

/**
 * 管理 OreUI 字体、图片与 Web Audio 音效资源，并在热卸载时完整回收。
 */
export function createAssetManager() {
    const api = bridge.plugin(PLUGIN_ID);
    const loadedFaces = [];
    const blobUrls = new Map();
    const soundBuffers = new Map();
    const pendingAssets = new Map();

    let audioCtx = null;
    let gainNode = null;
    let fontsLoaded = false;
    let fontsLoadingPromise = null;
    let soundsPreloaded = false;
    let soundsLoadingPromise = null;
    let soundEnabled = true;
    let volume = 0.65;
    let disposed = false;

    const fetchAssetPayload = (assetKey) => {
        if (pendingAssets.has(assetKey)) {
            return pendingAssets.get(assetKey);
        }
        const task = api.call('getAsset', assetKey).catch((err) => {
            pendingAssets.delete(assetKey);
            throw err;
        });
        pendingAssets.set(assetKey, task);
        return task;
    };

    const ensureAudioContext = () => {
        if (disposed || typeof AudioContext === 'undefined') return null;
        if (!audioCtx) {
            audioCtx = new AudioContext();
            gainNode = audioCtx.createGain();
            gainNode.gain.value = soundEnabled ? volume : 0;
            gainNode.connect(audioCtx.destination);
        }
        return audioCtx;
    };

    return {
        async ensureFonts() {
            if (disposed || fontsLoaded) return;
            if (fontsLoadingPromise) return fontsLoadingPromise;

            fontsLoadingPromise = (async () => {
                await Promise.all(
                    FONT_DEFINITIONS.map(async ({ key, family, descriptors }) => {
                        try {
                            const payload = await fetchAssetPayload(key);
                            if (disposed) return;
                            const bytes = base64ToUint8Array(payload.base64);
                            const face = new FontFace(family, bytes, {
                                display: 'swap',
                                ...descriptors,
                            });
                            const loaded = await face.load();
                            if (disposed) return;
                            document.fonts.add(loaded);
                            loadedFaces.push(loaded);
                        } catch (err) {
                            logger.warn(`Failed to load font ${key}: ${err?.message ?? String(err)}`);
                        }
                    }),
                );
                fontsLoaded = true;
            })().finally(() => {
                fontsLoadingPromise = null;
            });

            return fontsLoadingPromise;
        },

        unloadFonts() {
            for (const face of loadedFaces.splice(0, loadedFaces.length)) {
                try {
                    document.fonts.delete(face);
                } catch {
                    // 忽略已销毁文档中的 FontFace 异常
                }
            }
            fontsLoaded = false;
        },

        async getImageDataUrl(assetKey) {
            if (disposed) return '';
            if (blobUrls.has(assetKey)) {
                return blobUrls.get(assetKey);
            }
            const payload = await fetchAssetPayload(assetKey);
            if (disposed) return '';
            const bytes = base64ToUint8Array(payload.base64);
            const url = URL.createObjectURL(new Blob([bytes], { type: payload.mime }));
            blobUrls.set(assetKey, url);
            return url;
        },

        setSoundConfig(enabled, nextVolume) {
            soundEnabled = Boolean(enabled);
            const numeric = Number(nextVolume);
            volume = Number.isFinite(numeric) ? Math.max(0, Math.min(1, numeric / 100)) : 0.65;
            if (gainNode) {
                gainNode.gain.value = soundEnabled ? volume : 0;
            }
        },

        async preloadSounds() {
            if (disposed || soundsPreloaded || !soundEnabled) return;
            if (soundsLoadingPromise) return soundsLoadingPromise;

            soundsLoadingPromise = (async () => {
                const ctx = ensureAudioContext();
                if (!ctx) return;

                await Promise.all(
                    SOUND_KEYS.map(async (name) => {
                        try {
                            const payload = await fetchAssetPayload(`sound:${name}`);
                            if (disposed) return;
                            const bytes = base64ToUint8Array(payload.base64);
                            const buffer = await ctx.decodeAudioData(bytes.buffer.slice(0));
                            if (!disposed) {
                                soundBuffers.set(name, buffer);
                            }
                        } catch (err) {
                            logger.warn(`Failed to decode sound ${name}: ${err?.message ?? String(err)}`);
                        }
                    }),
                );
                soundsPreloaded = true;
            })().finally(() => {
                soundsLoadingPromise = null;
            });

            return soundsLoadingPromise;
        },

        async playSound(type = 'click') {
            if (disposed || !soundEnabled || volume <= 0) return;
            const ctx = ensureAudioContext();
            if (!ctx) return;

            if (ctx.state === 'suspended') {
                await ctx.resume().catch(() => {});
            }

            if (!soundBuffers.has(type)) {
                try {
                    const payload = await fetchAssetPayload(`sound:${type}`);
                    if (disposed) return;
                    const bytes = base64ToUint8Array(payload.base64);
                    const buffer = await ctx.decodeAudioData(bytes.buffer.slice(0));
                    soundBuffers.set(type, buffer);
                } catch {
                    return;
                }
            }

            const buffer = soundBuffers.get(type);
            if (!buffer || disposed) return;

            try {
                const src = ctx.createBufferSource();
                src.buffer = buffer;
                src.connect(gainNode);
                src.start(0);
            } catch {
                // 静默忽略浏览器自动播放策略限制
            }
        },

        dispose() {
            disposed = true;
            this.unloadFonts();
            for (const url of blobUrls.values()) {
                URL.revokeObjectURL(url);
            }
            blobUrls.clear();
            soundBuffers.clear();
            pendingAssets.clear();
            if (audioCtx) {
                void audioCtx.close().catch(() => {});
                audioCtx = null;
                gainNode = null;
            }
        },
    };
}
