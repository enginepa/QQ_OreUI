/*
 * Copyright (c) 2026 Engine
 * Based on Spectrollay-OreUI/CoreUI (https://github.com/Spectrollay-OreUI/CoreUI)
 * Copyright (c) 2023 Spectrollay - MIT License
 */

const ACCENT_PRESETS = {
    green: {
        base: '#3C8527',
        hover: '#2A641C',
        pressed: '#1D4D13',
        bright: '#6CC349',
        tint: '#A0E081',
        onAccent: '#FFFFFF',
    },
    realms: {
        base: '#7345E5',
        hover: '#5D2CC6',
        pressed: '#4A1CAC',
        bright: '#AC90F3',
        tint: '#C9B6F9',
        onAccent: '#FFFFFF',
    },
    blue: {
        base: '#2E6BE5',
        hover: '#1452CC',
        pressed: '#0F3D9E',
        bright: '#8CB3FF',
        tint: '#B7CEFF',
        onAccent: '#FFFFFF',
    },
};

function buildThemeVarBlock(mode, accent, borderCfg) {
    const isDark = mode === 'dark';

    if (isDark) {
        return `
    /* OreUI 经典深岩灰调色盘 (Dark) */
    --oreui-bg-base: #1E1E1F;
    --oreui-bg-recess: #242425;
    --oreui-bg-nav: #1E1E1F;
    --oreui-bg-sidebar: #2B2C2D;
    --oreui-bg-list: #313233;
    --oreui-bg-chat: #262728;
    --oreui-bg-panel: #313233;
    --oreui-bg-card: #3B3C3E;
    --oreui-bg-elevated: #48494A;
    --oreui-bg-hover: #58585A;
    --oreui-bg-active: #48494A;
    --oreui-bg-pressed: #242425;
    --oreui-bg-input: #242425;

    --oreui-text-primary: #FFFFFF;
    --oreui-text-secondary: #E6E8EB;
    --oreui-text-muted: #C8CACF;
    --oreui-icon-primary: #FFFFFF;
    --oreui-icon-secondary: #D0D1D4;

    --oreui-border-outer: #1E1E1F;
    --oreui-border-inner: #58585A;
    --oreui-divider: #242425;
    --oreui-divider-highlight: rgba(255, 255, 255, 0.08);
    --oreui-bevel-top: #5A5B5C;
    --oreui-bevel-bottom: #242425;
    --oreui-specular-tl: rgba(255, 255, 255, 0.22);
    --oreui-specular-br: rgba(255, 255, 255, 0.10);

    --oreui-secondary-bg: #D0D1D4;
    --oreui-secondary-hover: #B1B2B5;
    --oreui-secondary-pressed: #8C8D90;
    --oreui-secondary-shadow: #58585A;
    --oreui-secondary-text: #1E1E1F;

    --oreui-bubble-self-bg: ${accent.base};
    --oreui-bubble-self-shadow: ${accent.pressed};
    --oreui-bubble-self-text: ${accent.onAccent};
    --oreui-bubble-other-bg: #48494A;
    --oreui-bubble-other-shadow: #313233;
    --oreui-bubble-other-text: #FFFFFF;
    --oreui-tip-text: ${accent.tint};

    /* 覆写 QQNT 核心语义令牌 */
    --brand_standard: ${accent.base};
    --brand_light: rgba(108, 195, 73, 0.22);
    --brand_text: ${accent.bright};
    --on_brand_primary: ${accent.onAccent};
    --on_brand_secondary: ${accent.onAccent};

    --bg_nav: #1E1E1F;
    --bg_nav_primary: #242425;
    --bg_nav_secondary: #2B2C2D;
    --bg_bottom_standard: #242425;
    --bg_bottom_light: #313233;
    --bg_middle_standard: #2B2C2D;
    --bg_middle_light: #313233;
    --bg_middle_primary: #313233;
    --bg_top_standard: #313233;
    --bg_top_light: #48494A;
    --bg_white: #313233;
    --bg_grey_standard: #242425;
    --bg_gray_standard: #242425;
    --bg_list: #313233;
    --bg_hover: #58585A;
    --bg_press: #242425;

    --fill_light_primary: #3B3C3E;
    --fill_light_secondary: #3B3C3E;
    --fill_standard_primary: #8C8D90;
    --fill_standard_secondary: rgba(255, 255, 255, 0.08);

    --text_primary: #FFFFFF;
    --text_primary_light: #E6E8EB;
    --text_secondary: #DCDDE0;
    --text_secondary_01: #C8CACF;
    --text_secondary_02: #B0B2B8;
    --text_tertiary: #B0B2B8;
    --on_bg_text: #C8CACF;
    --text_white: #FFFFFF;
    --text_link: ${accent.bright};

    --icon_primary: #FFFFFF;
    --icon_secondary: #D0D1D4;
    --icon_secondary_01: #C8CACF;
    --icon_tertiary: #A8AAAF;
    --icon_white: #FFFFFF;

    --border_standard: #242425;
    --border_dark: #1E1E1F;
    --border_primary: ${borderCfg.width} solid #1E1E1F;
    --border_secondary: ${borderCfg.width} solid #58585A;
    --border_light: #2B2C2D;

    --overlay_hover: rgba(255, 255, 255, 0.10);
    --overlay_pressed: rgba(0, 0, 0, 0.28);
    --overlay_active: #48494A;
    --overlay_hover_brand: ${accent.hover};
    --overlay_pressed_brand: ${accent.pressed};
    --overlay_active_brand: ${accent.base};

    --bubble_host: ${accent.base};
    --bubble_host_1: ${accent.base};
    --bubble_host_2: ${accent.base};
    --host_bubble_bg_css_value: ${accent.base};
    --on_bubble_host_text: ${accent.onAccent};
    --bubble_guest: #48494A;
    --bubble_guest_text: #FFFFFF;

    --feedback_success: #6CC349;
    --feedback_warning: #FFE866;
    --feedback_error: #CA3636;

    --shadow_card_rest: 0 ${borderCfg.shadow} 0 #1E1E1F;
    --shadow_tooltip: 0 ${borderCfg.shadow} 0 #1E1E1F;
    --shadow_flyout: 0 ${borderCfg.shadow} 0 #1E1E1F;
    --shadow_bg_top: 0 ${borderCfg.shadow} 0 #1E1E1F;
    --shadow_bg_middle_primary: 0 6px 0 rgba(0, 0, 0, 0.45);
    --shadow_bg_middle_secondary: 0 ${borderCfg.shadow} 0 rgba(0, 0, 0, 0.38);

    --nt_brand_standard_2_overlay_hover_brand_2_mix: ${accent.hover};
    --nt_brand_standard_2_overlay_pressed_brand_2_mix: ${accent.pressed};
    --nt_feedback_error_2_overlay_hover_brand_2_mix: #C02D2D;
    --nt_feedback_error_2_overlay_pressed_brand_2_mix: #AD1D1D;
    --nt_bg_white_2_95_2_alpha: rgba(49, 50, 51, 0.96);
    --nt_bg_bottom_light_2_overlay_hover_2_mix: #48494A;
    --nt_bg_bottom_light_2_overlay_pressed_2_mix: #242425;
    --nt_bg_top_light_2_overlay_hover_2_mix: #58585A;
    --nt_bg_top_light_2_overlay_pressed_2_mix: #313233;
    --nt_bg_nav_2_60_2_alpha: rgba(30, 30, 31, 0.92);
    --nt_bg_nav_secondary_2_60_2_alpha: rgba(43, 44, 45, 0.94);
    --nt_bg_bottom_standard_2_50_2_alpha: #242425;
    --nt_text_primary_2_60_2_alpha: rgba(255, 255, 255, 0.72);

    --tag_gray_bg: rgba(255, 255, 255, 0.12);
    --tag_gray_text: #E6E8EB;
    --tag_blue_bg: rgba(46, 107, 229, 0.28);
    --tag_blue_text: #B7CEFF;
    --tag_orange_bg: rgba(255, 232, 102, 0.20);
    --tag_orange_text: #FFE866;

    --text-primary: #FFFFFF;
    --text-primary-light: #E6E8EB;
    --text-secondary-01: #C8CACF;
    --text-secondary-02: #B0B2B8;
    --text-link: ${accent.bright};

    /* CloverNT 设置面板覆写变量 */
    --clovernt-radius-card: 0px;
    --clovernt-radius-control: 0px;
    --clovernt-radius-pill: 0px;
    --clovernt-radius-toast: 0px;
    --clovernt-radius-badge: 0px;
    --clovernt-ok-bg: rgba(60, 133, 39, 0.28);
    --clovernt-warn-bg: rgba(255, 232, 102, 0.20);
    --clovernt-error-bg: rgba(202, 54, 54, 0.28);

    /* 滚轮、禁用态与 Toast 语义变量 (Dark) */
    --oreui-scroll-thumb: #D0D1D4;
    --oreui-scroll-thumb-hover: #FFFFFF;
    --oreui-scroll-thumb-shadow: #58585A;
    --oreui-disabled-bg: #48494A;
    --oreui-disabled-shadow: #313233;
    --oreui-disabled-text: #E6E8EB;
    --oreui-toast-bg: #1F1F1F;
    --oreui-toast-text: #FFFFFF;
    --oreui-toast-border: #000000;
    --oreui-badge-grey-bg: #58585A;
    --oreui-link-text: ${accent.bright};`;
    }

    return `
    /* OreUI 浅石砖调色盘 (Light) */
    --oreui-bg-base: #C4C6C9;
    --oreui-bg-recess: #D0D1D4;
    --oreui-bg-nav: #D0D1D4;
    --oreui-bg-sidebar: #DCDEE0;
    --oreui-bg-list: #E6E8EB;
    --oreui-bg-chat: #ECEEF0;
    --oreui-bg-panel: #E6E8EB;
    --oreui-bg-card: #F4F6F9;
    --oreui-bg-elevated: #FFFFFF;
    --oreui-bg-hover: #D0D1D4;
    --oreui-bg-active: #FFFFFF;
    --oreui-bg-pressed: #B1B2B5;
    --oreui-bg-input: #FFFFFF;

    --oreui-text-primary: #1E1E1F;
    --oreui-text-secondary: #2B2C2D;
    --oreui-text-muted: #48494A;
    --oreui-icon-primary: #1E1E1F;
    --oreui-icon-secondary: #48494A;

    --oreui-border-outer: #1E1E1F;
    --oreui-border-inner: #8C8D90;
    --oreui-divider: #B1B2B5;
    --oreui-divider-highlight: rgba(255, 255, 255, 0.90);
    --oreui-bevel-top: rgba(255, 255, 255, 0.85);
    --oreui-bevel-bottom: #8C8D90;
    --oreui-specular-tl: rgba(255, 255, 255, 0.78);
    --oreui-specular-br: rgba(0, 0, 0, 0.08);

    --oreui-secondary-bg: #D0D1D4;
    --oreui-secondary-hover: #B1B2B5;
    --oreui-secondary-pressed: #8C8D90;
    --oreui-secondary-shadow: #58585A;
    --oreui-secondary-text: #1E1E1F;

    --oreui-bubble-self-bg: ${accent.base};
    --oreui-bubble-self-shadow: ${accent.pressed};
    --oreui-bubble-self-text: ${accent.onAccent};
    --oreui-bubble-other-bg: #FFFFFF;
    --oreui-bubble-other-shadow: #B1B2B5;
    --oreui-bubble-other-text: #1E1E1F;
    --oreui-tip-text: ${accent.pressed};

    /* 覆写 QQNT 核心语义令牌 */
    --brand_standard: ${accent.base};
    --brand_light: rgba(60, 133, 39, 0.16);
    --brand_text: ${accent.hover};
    --on_brand_primary: ${accent.onAccent};
    --on_brand_secondary: ${accent.onAccent};

    --bg_nav: #D0D1D4;
    --bg_nav_primary: #DCDEE0;
    --bg_nav_secondary: #E6E8EB;
    --bg_bottom_standard: #DCDEE0;
    --bg_bottom_light: #E6E8EB;
    --bg_middle_standard: #E6E8EB;
    --bg_middle_light: #F4F6F9;
    --bg_middle_primary: #F4F6F9;
    --bg_top_standard: #E6E8EB;
    --bg_top_light: #F4F6F9;
    --bg_white: #F4F6F9;
    --bg_grey_standard: #DCDEE0;
    --bg_gray_standard: #DCDEE0;
    --bg_list: #E6E8EB;
    --bg_hover: #D0D1D4;
    --bg_press: #B1B2B5;

    --fill_light_primary: #F4F6F9;
    --fill_light_secondary: #F4F6F9;
    --fill_standard_primary: #8C8D90;
    --fill_standard_secondary: rgba(30, 30, 31, 0.06);

    --text_primary: #1E1E1F;
    --text_primary_light: #313233;
    --text_secondary: #313233;
    --text_secondary_01: #48494A;
    --text_secondary_02: #58585A;
    --text_tertiary: #58585A;
    --on_bg_text: #48494A;
    --text_white: #FFFFFF;
    --text_link: #1452CC;

    --icon_primary: #1E1E1F;
    --icon_secondary: #48494A;
    --icon_secondary_01: #58585A;
    --icon_tertiary: #58585A;
    --icon_white: #FFFFFF;

    --border_standard: #B1B2B5;
    --border_dark: #58585A;
    --border_primary: ${borderCfg.width} solid #1E1E1F;
    --border_secondary: ${borderCfg.width} solid #8C8D90;
    --border_light: #D0D1D4;

    --overlay_hover: rgba(30, 30, 31, 0.08);
    --overlay_pressed: rgba(30, 30, 31, 0.16);
    --overlay_active: #FFFFFF;
    --overlay_hover_brand: ${accent.hover};
    --overlay_pressed_brand: ${accent.pressed};
    --overlay_active_brand: ${accent.base};

    --bubble_host: ${accent.base};
    --bubble_host_1: ${accent.base};
    --bubble_host_2: ${accent.base};
    --host_bubble_bg_css_value: ${accent.base};
    --on_bubble_host_text: ${accent.onAccent};
    --bubble_guest: #FFFFFF;
    --bubble_guest_text: #1E1E1F;

    --feedback_success: #215E14;
    --feedback_warning: #D3791F;
    --feedback_error: #CA3636;

    --shadow_card_rest: 0 ${borderCfg.shadow} 0 #8C8D90;
    --shadow_tooltip: 0 ${borderCfg.shadow} 0 #58585A;
    --shadow_flyout: 0 ${borderCfg.shadow} 0 #58585A;
    --shadow_bg_top: 0 ${borderCfg.shadow} 0 #58585A;
    --shadow_bg_middle_primary: 0 6px 0 rgba(30, 30, 31, 0.22);
    --shadow_bg_middle_secondary: 0 ${borderCfg.shadow} 0 rgba(30, 30, 31, 0.16);

    --nt_brand_standard_2_overlay_hover_brand_2_mix: ${accent.hover};
    --nt_brand_standard_2_overlay_pressed_brand_2_mix: ${accent.pressed};
    --nt_feedback_error_2_overlay_hover_brand_2_mix: #C02D2D;
    --nt_feedback_error_2_overlay_pressed_brand_2_mix: #AD1D1D;
    --nt_bg_white_2_95_2_alpha: rgba(244, 246, 249, 0.96);
    --nt_bg_bottom_light_2_overlay_hover_2_mix: #D0D1D4;
    --nt_bg_bottom_light_2_overlay_pressed_2_mix: #B1B2B5;
    --nt_bg_top_light_2_overlay_hover_2_mix: #E6E8EB;
    --nt_bg_top_light_2_overlay_pressed_2_mix: #D0D1D4;
    --nt_bg_nav_2_60_2_alpha: rgba(208, 209, 212, 0.94);
    --nt_bg_nav_secondary_2_60_2_alpha: rgba(220, 222, 224, 0.96);
    --nt_bg_bottom_standard_2_50_2_alpha: #DCDEE0;
    --nt_text_primary_2_60_2_alpha: #48494A;

    --tag_gray_bg: #DCDEE0;
    --tag_gray_text: #313233;
    --tag_blue_bg: #DCE7FC;
    --tag_blue_text: #1452CC;
    --tag_orange_bg: #FFF3C4;
    --tag_orange_text: #9A4D00;

    --text-primary: #1E1E1F;
    --text-primary-light: #313233;
    --text-secondary-01: #48494A;
    --text-secondary-02: #58585A;
    --text-link: #1452CC;

    /* CloverNT 设置面板覆写变量 */
    --clovernt-radius-card: 0px;
    --clovernt-radius-control: 0px;
    --clovernt-radius-pill: 0px;
    --clovernt-radius-toast: 0px;
    --clovernt-radius-badge: 0px;
    --clovernt-ok-bg: rgba(60, 133, 39, 0.18);
    --clovernt-warn-bg: #FFF3C4;
    --clovernt-error-bg: rgba(202, 54, 54, 0.16);

    /* 滚轮、禁用态与 Toast 语义变量 (Light) */
    --oreui-scroll-thumb: #8C8D90;
    --oreui-scroll-thumb-hover: #58585A;
    --oreui-scroll-thumb-shadow: #48494A;
    --oreui-disabled-bg: #D0D1D4;
    --oreui-disabled-shadow: #B1B2B5;
    --oreui-disabled-text: #3A3B3D;
    --oreui-toast-bg: #313233;
    --oreui-toast-text: #FFFFFF;
    --oreui-toast-border: #1E1E1F;
    --oreui-badge-grey-bg: #58585A;
    --oreui-link-text: ${accent.hover};`;
}

/**
 * 生成 OreUI 全局 Token 与字体映射 CSS。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildTokensCss(config) {
    if (!config.enabled) return '';

    const accent = ACCENT_PRESETS[config.accentColor] || ACCENT_PRESETS.green;
    const borderCfg = config.pixelBorderIntensity === 'subtle'
        ? { width: '1px', shadow: '2px', bevel: '2px' }
        : { width: '2px', shadow: '4px', bevel: '3px' };

    const fontDisplay = config.pixelFonts
        ? "'OreUI Ten', 'OreUI Seven', 'Segoe UI', 'Microsoft YaHei', sans-serif"
        : "'Segoe UI', 'Microsoft YaHei', system-ui, sans-serif";
    const fontSub = config.pixelFonts
        ? "'OreUI Seven', 'OreUI Five', 'Segoe UI', 'Microsoft YaHei', sans-serif"
        : "'Segoe UI', 'Microsoft YaHei', system-ui, sans-serif";
    const fontUi = (config.pixelFonts && config.pixelFontForBody)
        ? "'OreUI Five', 'OreUI Seven', 'Microsoft YaHei', sans-serif"
        : "'Segoe UI', 'Microsoft YaHei', system-ui, sans-serif";

    const commonVars = `
html body,
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
    --oreui-accent: ${accent.base};
    --oreui-accent-hover: ${accent.hover};
    --oreui-accent-pressed: ${accent.pressed};
    --oreui-accent-bright: ${accent.bright};
    --oreui-accent-tint: ${accent.tint};
    --oreui-accent-text: ${accent.onAccent};

    --oreui-border-width: ${borderCfg.width};
    --oreui-shadow-depth: ${borderCfg.shadow};
    --oreui-bevel-depth: ${borderCfg.bevel};
    --oreui-radius: 0px;

    --oreui-font-display: ${fontDisplay};
    --oreui-font-sub: ${fontSub};
    --oreui-font-ui: ${fontUi};

    --itbr: 0px;
    --border_radius: 0px;
    --border-radius: 0px;
}`;

    let themeRules = '';
    if (config.themeMode === 'dark') {
        const darkVars = buildThemeVarBlock('dark', accent, borderCfg);
        themeRules = `
html body,
html body[q-theme],
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
${darkVars}
}`;
    } else if (config.themeMode === 'light') {
        const lightVars = buildThemeVarBlock('light', accent, borderCfg);
        themeRules = `
html body,
html body[q-theme],
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
${lightVars}
}`;
    } else {
        const lightVars = buildThemeVarBlock('light', accent, borderCfg);
        const darkVars = buildThemeVarBlock('dark', accent, borderCfg);
        themeRules = `
html body:not([q-theme="dark"]):not(.q-theme-tokens-dark),
html body[q-theme="light"],
html body.q-theme-tokens-light {
${lightVars}
}
html body[q-theme="dark"],
html body.q-theme-tokens-dark {
${darkVars}
}`;
    }

    const baseTypography = `
html body {
    font-family: var(--oreui-font-ui);
}
::selection {
    background-color: rgba(108, 195, 73, 0.42);
}
`;

    return `${commonVars}\n${themeRules}\n${baseTypography}`;
}
