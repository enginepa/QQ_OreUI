/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/OreUI (https://github.com/Spectrollay-OreUI/OreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

import { ui } from 'clover:renderer';
import { PLUGIN_ID, UPSTREAM_META } from '../shared/defaults.js';

function createOreButton(text, variant, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `qq-oreui-btn qq-oreui-btn--${variant}`;
    btn.textContent = text;
    btn.addEventListener('click', onClick);
    return btn;
}

function createCreditRow(label, valueNodeOrText) {
    const item = document.createElement('div');
    item.className = 'qq-oreui-credits__item';

    const labelEl = document.createElement('span');
    labelEl.className = 'qq-oreui-credits__label';
    labelEl.textContent = label;

    const valueEl = document.createElement('span');
    valueEl.className = 'qq-oreui-credits__value';
    if (typeof valueNodeOrText === 'string') {
        valueEl.textContent = valueNodeOrText;
    } else {
        valueEl.append(valueNodeOrText);
    }

    item.append(labelEl, valueEl);
    return item;
}

/**
 * 向 CloverNT 设置面板注册 QQ_OreUI 设置页（含实时开关与原作者致谢）。
 * @returns {() => void} 注销清理函数
 */
export function registerOreUISettingsPage(configStore, assetManager) {
    const { group, row, select, tag, toggle } = ui.components;

    return ui.registerSettingsPage({
        id: `${PLUGIN_ID}:settings`,
        plugin: PLUGIN_ID,
        title: 'OreUI 主题设置',
        description: 'Minecraft OreUI 视觉风格、像素字体、交互音效与开源致谢。',
        placement: 'panel',
        async render(container) {
            let disposed = false;
            let isLocalPatch = false;
            let updateBannerFn = null;
            const [initialCfg, meta, logoUrl] = await Promise.all([
                configStore.load(),
                configStore.getMeta().catch(() => ({ ...UPSTREAM_META })),
                assetManager.getImageDataUrl('image:logo').catch(() => ''),
            ]);

            if (disposed) return;

            const buildUI = (cfg) => {
                container.replaceChildren();

                const pageRoot = document.createElement('div');
                pageRoot.className = 'qq-oreui-page';

                // 顶部 Hero 卡片
                const hero = document.createElement('div');
                hero.className = 'qq-oreui-hero';

                if (logoUrl) {
                    const logoImg = document.createElement('img');
                    logoImg.className = 'qq-oreui-hero__logo';
                    logoImg.src = logoUrl;
                    logoImg.alt = 'QQ_OreUI';
                    hero.append(logoImg);
                }

                const heroText = document.createElement('div');
                const titleEl = document.createElement('h3');
                titleEl.className = 'qq-oreui-hero__title';
                titleEl.textContent = `QQ_OreUI v${meta.version || UPSTREAM_META.version}`;

                const subEl = document.createElement('p');
                subEl.className = 'qq-oreui-hero__sub';
                subEl.textContent = `Minecraft OreUI Style for QQNT · Based on ${UPSTREAM_META.upstreamAuthor}/OreUI (MIT)`;

                heroText.append(titleEl, subEl);
                hero.append(heroText);
                pageRoot.append(hero);

                const banner = document.createElement('div');
                const syncBanner = (stateCfg) => {
                    banner.className = `qq-oreui-banner ${stateCfg.enabled ? 'qq-oreui-banner--info' : 'qq-oreui-banner--notice'}`;
                    banner.textContent = stateCfg.enabled
                        ? 'OreUI 主题已激活：所有改动会实时同步到主窗口与独立聊天窗口，并支持无刷新热重载。'
                        : 'OreUI 主题当前处于关闭状态：QQNT 已临时恢复原生外观，随时可重新开启。';
                };
                updateBannerFn = syncBanner;
                syncBanner(cfg);
                pageRoot.append(banner);

                const patchAndToast = async (patch, tipText) => {
                    isLocalPatch = true;
                    try {
                        const next = await configStore.patch(patch);
                        syncBanner(next);
                        if (tipText) ui.toast(tipText, 'success');
                    } catch (err) {
                        ui.toast(`保存设置失败: ${err?.message ?? String(err)}`, 'error');
                    } finally {
                        isLocalPatch = false;
                    }
                };

                // 1. 核心外观与配色
                pageRoot.append(
                    group('核心主题与配色', [
                        row({
                            title: ['启用 OreUI 主题 ', tag('实时生效', 'ok')],
                            tip: '关闭后立即撤销全部注入样式与字体资源，恢复 QQ 原生视觉',
                            tail: toggle({
                                checked: cfg.enabled,
                                onChange: (checked) => void patchAndToast({ enabled: checked }, checked ? '已启用 OreUI 主题' : '已关闭 OreUI 主题'),
                            }),
                        }),
                        row({
                            title: '亮暗主题模式',
                            tip: '可跟随 QQ 系统/主题切换，或固定为经典 OreUI 深岩灰 / 浅石砖',
                            tail: select({
                                value: cfg.themeMode,
                                options: [
                                    { value: 'auto', label: '跟随 QQ 主题 (Auto)' },
                                    { value: 'dark', label: '经典深岩灰 (Dark)' },
                                    { value: 'light', label: '浅石砖 (Light)' },
                                ],
                                onChange: (themeMode) => void patchAndToast({ themeMode }, '已切换亮暗策略'),
                            }),
                        }),
                        row({
                            title: '强调色主题',
                            tip: '调整主按钮、发送键、选中条与自己发送气泡的 OreUI 语义主色',
                            tail: select({
                                value: cfg.accentColor,
                                options: [
                                    { value: 'green', label: '经典绿 (#3C8527)' },
                                    { value: 'realms', label: 'Realms 紫 (#7345E5)' },
                                    { value: 'blue', label: '信息蓝 (#2E6BE5)' },
                                ],
                                onChange: (accentColor) => void patchAndToast({ accentColor }, '已更新强调色'),
                            }),
                        }),
                        row({
                            title: '像素边框质感',
                            tip: '控制 3D 倒角边框宽度与底部像素硬阴影深度',
                            tail: select({
                                value: cfg.pixelBorderIntensity,
                                options: [
                                    { value: 'standard', label: '标准像素边框 (2px)' },
                                    { value: 'subtle', label: '轻量边框 (1px)' },
                                ],
                                onChange: (pixelBorderIntensity) => void patchAndToast({ pixelBorderIntensity }, '已更新边框质感'),
                            }),
                        }),
                    ]),
                );

                // 2. 分模块渲染开关
                pageRoot.append(
                    group('界面模块适配', [
                        row({
                            title: '通用控件与滚动条',
                            tip: '重塑按钮 3D 按压、双色开关、复选框、输入框、右键菜单、弹窗与像素滚动条',
                            tail: toggle({
                                checked: cfg.controlsStyle,
                                onChange: (controlsStyle) => void patchAndToast({ controlsStyle }),
                            }),
                        }),
                        row({
                            title: '主窗口与左侧导航栏',
                            tip: '统一标题栏按钮、主导航栏图标框与方正头像框',
                            tail: toggle({
                                checked: cfg.sidebarStyle,
                                onChange: (sidebarStyle) => void patchAndToast({ sidebarStyle }),
                            }),
                        }),
                        row({
                            title: '会话列表与搜索栏',
                            tip: '应用 OreUI 列表分隔线、悬停高亮与选中侧边指示条',
                            tail: toggle({
                                checked: cfg.recentListStyle,
                                onChange: (recentListStyle) => void patchAndToast({ recentListStyle }),
                            }),
                        }),
                        row({
                            title: '聊天消息区与气泡',
                            tip: '应用聊天顶栏、像素边框消息气泡、凹槽输入区与立体发送按钮',
                            tail: toggle({
                                checked: cfg.chatBubbleStyle,
                                onChange: (chatBubbleStyle) => void patchAndToast({ chatBubbleStyle }),
                            }),
                        }),
                        row({
                            title: '输入框内嵌发送按钮',
                            tip: '将底部的关闭与发送按钮融合进 OreUI 输入凹槽右下角，消除下方空白条',
                            tail: toggle({
                                checked: cfg.embeddedSendButtons,
                                onChange: (embeddedSendButtons) => void patchAndToast({ embeddedSendButtons }),
                            }),
                        }),
                        row({
                            title: '资料卡、群管理与联系人页',
                            tip: '适配个人/群资料卡、群公告、群文件以及好友列表与新朋友通知页',
                            tail: toggle({
                                checked: cfg.profileAndContactsStyle,
                                onChange: (profileAndContactsStyle) => void patchAndToast({ profileAndContactsStyle }),
                            }),
                        }),
                        row({
                            title: '聊天记录、媒体查看器与弹窗',
                            tip: '统一合并转发记录窗口、图片/视频查看器及业务 q-dialog 弹窗视觉',
                            tail: toggle({
                                checked: cfg.mediaAndDialogsStyle,
                                onChange: (mediaAndDialogsStyle) => void patchAndToast({ mediaAndDialogsStyle }),
                            }),
                        }),
                        row({
                            title: 'QQ 设置与 CloverNT 面板',
                            tip: '使 QQ 设置页和 CloverNT 插件设置面板保持统一 OreUI 卡片风格',
                            tail: toggle({
                                checked: cfg.settingsStyle,
                                onChange: (settingsStyle) => void patchAndToast({ settingsStyle }),
                            }),
                        }),
                        row({
                            title: '登录窗口适配',
                            tip: '为桌面端登录界面的按钮、头像框与背景应用 OreUI 风格',
                            tail: toggle({
                                checked: cfg.loginWindowStyle,
                                onChange: (loginWindowStyle) => void patchAndToast({ loginWindowStyle }),
                            }),
                        }),
                    ]),
                );

                // 3. 像素字体与交互音效
                const volumeWrap = document.createElement('div');
                volumeWrap.className = 'qq-oreui-slider-wrap';

                const sliderEl = document.createElement('input');
                sliderEl.type = 'range';
                sliderEl.className = 'qq-oreui-slider';
                sliderEl.min = '0';
                sliderEl.max = '100';
                sliderEl.step = '5';
                sliderEl.value = String(cfg.soundVolume);

                const volLabel = document.createElement('span');
                volLabel.className = 'qq-oreui-slider-val';
                volLabel.textContent = `${cfg.soundVolume}%`;

                sliderEl.addEventListener('input', () => {
                    const nextVal = Number(sliderEl.value);
                    volLabel.textContent = `${nextVal}%`;
                    assetManager.setSoundConfig(configStore.get().soundEffects, nextVal);
                });
                sliderEl.addEventListener('change', () => {
                    const nextVal = Number(sliderEl.value);
                    void patchAndToast({ soundVolume: nextVal }).then(() => {
                        void assetManager.playSound('click');
                    });
                });

                volumeWrap.append(sliderEl, volLabel);

                const soundTestRow = document.createElement('div');
                soundTestRow.className = 'qq-oreui-btn-row';
                soundTestRow.append(
                    createOreButton('主按钮音效', 'green', () => void assetManager.playSound('button')),
                    createOreButton('轻触音效', 'normal', () => void assetManager.playSound('click')),
                    createOreButton('重置默认', 'red', () => {
                        void assetManager.playSound('pop');
                        void configStore.reset().then((nextCfg) => {
                            buildUI(nextCfg);
                            ui.toast('已恢复默认配置', 'success');
                        });
                    }),
                );

                pageRoot.append(
                    group('像素字体与交互音效', [
                        row({
                            title: '启用 Minecraft 像素字体',
                            tip: '加载 Minecraft Ten / Seven / Five 字体用于标题、时间戳、角标与数字（卸载时自动清理）',
                            tail: toggle({
                                checked: cfg.pixelFonts,
                                onChange: (pixelFonts) => void patchAndToast({ pixelFonts }),
                            }),
                        }),
                        row({
                            title: '正文全量像素字体',
                            tip: '开启后聊天正文与列表也使用像素字体；关闭则保留清晰的 Noto / 系统无衬线字体以提升中文阅读体验',
                            tail: toggle({
                                checked: cfg.pixelFontForBody,
                                onChange: (pixelFontForBody) => void patchAndToast({ pixelFontForBody }),
                            }),
                        }),
                        row({
                            title: 'OreUI 交互音效',
                            tip: '点击按钮、开关与导航项时播放源自 CoreUI 的原版 OGG 音效',
                            tail: toggle({
                                checked: cfg.soundEffects,
                                onChange: (soundEffects) => void patchAndToast({ soundEffects }),
                            }),
                        }),
                        row({
                            title: '音效音量',
                            tip: '实时调节 OreUI 按钮与开关的音量大小',
                            tail: volumeWrap,
                        }),
                        row({
                            title: '控件预览与快捷操作',
                            tip: '点击左侧 OreUI 按钮可立即试听音效，或一键恢复出厂默认配置',
                            tail: soundTestRow,
                        }),
                    ]),
                );

                // 4. 关于 / 致谢（必须清晰标注原作者 Spectrollay、上游仓库链接与 MIT 许可声明）
                const creditsBox = document.createElement('div');
                creditsBox.className = 'qq-oreui-credits';

                const repoLinkBtn = document.createElement('span');
                repoLinkBtn.className = 'qq-oreui-credits__link';
                repoLinkBtn.title = '点击复制上游仓库链接';
                repoLinkBtn.textContent = UPSTREAM_META.upstreamRepo;
                repoLinkBtn.addEventListener('click', () => {
                    void assetManager.playSound('click');
                    void navigator.clipboard
                        .writeText(UPSTREAM_META.upstreamRepo)
                        .then(() => {
                            ui.toast('已复制上游仓库地址', 'success');
                        })
                        .catch(() => {
                            ui.toast('复制失败，请手动复制仓库链接', 'error');
                        });
                });

                creditsBox.append(
                    createCreditRow('插件作者', UPSTREAM_META.pluginAuthor),
                    createCreditRow('OreUI WebUI 原作者', UPSTREAM_META.upstreamAuthor),
                    createCreditRow('上游参考仓库', repoLinkBtn),
                    createCreditRow('开源许可协议', `${UPSTREAM_META.licenseName} (${UPSTREAM_META.copyright})`),
                    createCreditRow('设计理念起源', `${UPSTREAM_META.designOrigin} (${UPSTREAM_META.designOriginUrl})`),
                    createCreditRow('运行环境', `QQ ${meta.qqVersion || '-'} · ${meta.platform || '-'} (${meta.mode || 'desktop'})`),
                );

                const aboutGroup = group(
                    '关于 / 致谢',
                    [creditsBox],
                    {
                        note: '本插件仅将 Minecraft OreUI 设计语言移植至 QQNT 桌面端，与 Mojang Studios 及腾讯公司无任何从属关系。',
                    },
                );
                pageRoot.append(aboutGroup);

                container.append(pageRoot);
            };

            buildUI(initialCfg);

            const unsub = configStore.subscribe((nextCfg) => {
                if (disposed) return;
                if (isLocalPatch) {
                    updateBannerFn?.(nextCfg);
                    return;
                }
                buildUI(nextCfg);
            });

            return () => {
                disposed = true;
                unsub();
            };
        },
    });
}
