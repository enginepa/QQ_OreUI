/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

import { dom, log, page } from 'clover:renderer';
import { PLUGIN_ID } from './shared/defaults.js';
import { createAssetManager } from './renderer/assets.js';
import { createInteractionController } from './renderer/interactions.js';
import { registerOreUISettingsPage } from './renderer/settings-page.js';
import { createConfigStore } from './renderer/state.js';
import { buildChatCss } from './renderer/styles/chat.js';
import { buildControlsCss } from './renderer/styles/controls.js';
import { buildMainShellCss } from './renderer/styles/main-shell.js';
import { buildMediaAndDialogsCss } from './renderer/styles/media-and-dialogs.js';
import { buildProfileAndContactsCss } from './renderer/styles/profile-and-contacts.js';
import { buildLoginCss, buildSettingsCss } from './renderer/styles/settings-and-login.js';
import { buildTokensCss } from './renderer/styles/tokens.js';

const logger = log(PLUGIN_ID);

export default function onLoad() {
    let unloaded = false;
    let stopSubscribe = null;
    let stopRouteWatch = null;

    const configStore = createConfigStore();
    const assetManager = createAssetManager();
    const interactions = createInteractionController(assetManager);

    // 设置页注册在顶层安全执行，非设置窗口仅记录到注册表
    const unregisterSettings = registerOreUISettingsPage(configStore, assetManager);

    const styleTokens = dom.injectStyle('', { id: 'qq-oreui-tokens' });
    const styleControls = dom.injectStyle('', { id: 'qq-oreui-controls' });
    const styleMainShell = dom.injectStyle('', {
        id: 'qq-oreui-main-shell',
        kinds: ['main', 'chat'],
    });
    const styleChat = dom.injectStyle('', {
        id: 'qq-oreui-chat',
        kinds: ['main', 'chat', 'record'],
    });
    const styleProfileAndContacts = dom.injectStyle('', {
        id: 'qq-oreui-profile-contacts',
        kinds: ['main', 'chat', 'profile', 'other'],
    });
    const styleMediaAndDialogs = dom.injectStyle('', {
        id: 'qq-oreui-media-dialogs',
        kinds: ['main', 'chat', 'record', 'profile', 'setting', 'other'],
    });
    const styleSettings = dom.injectStyle('', {
        id: 'qq-oreui-settings',
        kinds: ['setting'],
    });
    const styleLogin = dom.injectStyle('', {
        id: 'qq-oreui-login',
        kinds: ['login'],
    });

    const applyAll = (cfg) => {
        if (unloaded) return;

        styleTokens.update(buildTokensCss(cfg));
        styleControls.update(buildControlsCss(cfg));
        styleMainShell.update(buildMainShellCss(cfg));
        styleChat.update(buildChatCss(cfg));
        styleProfileAndContacts.update(buildProfileAndContactsCss(cfg));
        styleMediaAndDialogs.update(buildMediaAndDialogsCss(cfg));
        styleSettings.update(buildSettingsCss(cfg));
        styleLogin.update(buildLoginCss(cfg));

        assetManager.setSoundConfig(cfg.enabled && cfg.soundEffects, cfg.soundVolume);
        interactions.applyConfig(cfg);

        if (cfg.enabled && cfg.pixelFonts) {
            void assetManager.ensureFonts();
        } else {
            assetManager.unloadFonts();
        }

        if (cfg.enabled && cfg.soundEffects && cfg.soundVolume > 0) {
            void assetManager.preloadSounds();
        }
    };

    const cleanupAll = () => {
        if (unloaded) return;
        unloaded = true;
        stopRouteWatch?.();
        stopRouteWatch = null;
        stopSubscribe?.();
        stopSubscribe = null;
        unregisterSettings();
        interactions.dispose();
        styleLogin();
        styleSettings();
        styleMediaAndDialogs();
        styleProfileAndContacts();
        styleChat();
        styleMainShell();
        styleControls();
        styleTokens();
        assetManager.dispose();
        configStore.dispose();
        logger.info('QQ_OreUI renderer unloaded cleanly');
    };

    // 非阻塞等待页面脱离 /blank 预热池，确保在任意阶段卸载都能立即回收全部资源
    void (async () => {
        try {
            const info = await page.whenReady();
            if (unloaded) return;

            const initialCfg = await configStore.load();
            if (unloaded) return;

            applyAll(initialCfg);
            stopSubscribe = configStore.subscribe(applyAll);
            stopRouteWatch = page.onRouteChange(
                () => {
                    applyAll(configStore.get());
                },
                { immediate: false },
            );

            logger.info(`QQ_OreUI renderer ready on kind=${info.kind}, route=${info.route}`);
        } catch (err) {
            logger.error(`QQ_OreUI renderer init failed: ${err?.message ?? String(err)}`);
        }
    })();

    return cleanupAll;
}
