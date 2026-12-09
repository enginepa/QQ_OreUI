/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

/**
 * 渲染进程轻量交互增强：委托监听按钮/开关/导航点击，触发 OreUI 原版音效与微反馈。
 */
export function createInteractionController(assetManager) {
    let attached = false;
    let enabled = false;
    let soundActive = false;
    let bounceTimer = null;

    const onDocumentClick = (event) => {
        if (!enabled) return;

        const rawTarget = event.target;
        const target = rawTarget instanceof Element ? rawTarget : rawTarget?.parentElement;
        if (!target) return;

        // 开关点击微反馈与音效
        const switchEl = target.closest('.q-switch:not(.is-disabled)');
        if (switchEl) {
            switchEl.classList.remove('qq-oreui-bounce');
            // 强制重排以重新触发短动画
            void switchEl.offsetWidth;
            switchEl.classList.add('qq-oreui-bounce');
            if (bounceTimer) clearTimeout(bounceTimer);
            bounceTimer = setTimeout(() => {
                switchEl.classList.remove('qq-oreui-bounce');
                bounceTimer = null;
            }, 220);

            if (soundActive) {
                void assetManager.playSound('click');
            }
            return;
        }

        if (!soundActive) return;

        // 发送下拉设置箭头 -> click.ogg
        if (target.closest('.send-setting__wrapper')) {
            void assetManager.playSound('click');
            return;
        }

        // 主按钮 / 发送按钮 / OreUI 绿色按钮 -> button.ogg
        const primaryBtn = target.closest(
            '.q-button--primary:not([aria-disabled="true"]):not(:disabled), .qq-oreui-btn--green, .send-btn-wrap:not(.send-btn--disabled):not(:has(.send--disabled))',
        );
        if (primaryBtn) {
            void assetManager.playSound('button');
            return;
        }

        // 次要按钮 / 菜单 / 导航项 / 会话条目 -> click.ogg
        const interactive = target.closest(
            '.q-button:not([aria-disabled="true"]):not(:disabled), .qq-oreui-btn, .q-checkbox:not(.is-disabled), .q-pulldown-menu-button, .q-context-menu-item, .nav .nav-item, .nav-bar .nav-item, .func-menu__item, .pin-collapse-bar',
        );
        if (interactive) {
            void assetManager.playSound('click');
        }
    };

    const ensureListener = () => {
        if (attached) return;
        document.addEventListener('click', onDocumentClick, { capture: true, passive: true });
        attached = true;
    };

    const removeListener = () => {
        if (!attached) return;
        document.removeEventListener('click', onDocumentClick, { capture: true });
        attached = false;
    };

    return {
        applyConfig(config) {
            enabled = Boolean(config.enabled);
            soundActive = Boolean(config.enabled && config.soundEffects && config.soundVolume > 0);
            if (enabled) {
                ensureListener();
            } else {
                removeListener();
            }
        },
        dispose() {
            enabled = false;
            soundActive = false;
            removeListener();
            if (bounceTimer) {
                clearTimeout(bounceTimer);
                bounceTimer = null;
            }
        },
    };
}
