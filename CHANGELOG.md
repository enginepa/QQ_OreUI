# 更新日志 (Changelog)

本项目遵循 [语义化版本 (Semantic Versioning)](https://semver.org/lang/zh-CN/)。

## [0.1.0] - 2026-12-09

首次发行版本：将 Minecraft **OreUI** 视觉语言、像素质感边框、字体与交互音效移植至桌面端 QQNT 的 **CloverNT** ESM JavaScript 插件。

### 新增特性

- **OreUI 色彩与边框 Token**：
  - 完整移植 OreUI 基础色板与语义化 Token，覆写 QQNT `q-theme-tokens-light/dark`、`--nt_*` 派生令牌及 CloverNT 设置面板 `--clovernt-*` 变量。
  - 支持「跟随 QQ 主题（Auto）」「经典深岩灰（Dark）」「浅石砖（Light）」三种明暗策略、「经典绿 / Realms 紫 / 信息蓝」三种强调色，以及「标准像素边框（2px）/ 轻量边框（1px）」质感切换。
- **通用交互控件与像素滚动条**：
  - 重塑 `.q-button`（3D 按压下沉动效）、`.q-switch`（双色轨道与立体滑块）、`.q-checkbox` / `.q-radio`、`.q-input` / `.q-search`（暗槽内凹与绿光光标）、`.q-pulldown-menu`、`.q-context-menu`、`.q-dialog-main`、`.q-toast-item` 与 OreUI 像素滚动条。
- **主窗口与会话列表**：
  - 适配主窗口 `.global-container`、标题栏控制按钮、左侧 `.sidebar` / `.nav-item` 导航图标框及 `.recent-contact` / `.list-item` 会话列表像素选中指示条。
- **聊天消息区（AIO）与输入区**：
  - 适配聊天顶栏、自己/他人消息气泡（像素倒角边框与底部硬阴影，保留动态表情与特型卡片透明区域）、引用块、系统提示条、凹槽输入区及立体发送按钮。
- **设置面板与登录界面**：
  - 适配 QQ 原生设置页（`.setting-item-group`）、CloverNT 插件面板与桌面端登录窗口。
- **Minecraft 像素字体与原版音效**：
  - 通过主进程 Bridge 按需加载 `Minecraft Ten`、`Minecraft Seven`、`Minecraft Five` 与 `NotoSans Bold` 字体（卸载时自动从 `document.fonts` 释放，不污染全局 CloverNT 字体配置）。
  - 集成 OreUI 原版 `.ogg` 交互音效（`button`、`click`、`drawer_open`、`drawer_close`、`pop`、`toast`、`hide`），支持独立开关与音量调节。
- **热重载与多窗口实时同步**：
  - 纯 ESM 免打包架构（无 `preloadEntry`），支持 CloverNT 无刷新热重载与干净卸载；通过 `BroadcastChannel` 与 Bridge 实现设置变更跨窗口即时同步。
- **CloverNT 设置页与致谢**：
  - 在 CloverNT 设置面板注册「OreUI 主题设置」页，包含实时开关、控件/音效预览与「关于 / 致谢」区块。

### 原作者署名与开源协议

- **OreUI WebUI 原作者**：**Spectrollay**
- **上游参考仓库**：<https://github.com/Spectrollay-OreUI/OreUI>
- **开源协议**：**MIT License**（`Copyright (c) 2023 Spectrollay`）
- **设计理念来源**：Mojang Studios（[Mojang/ore-ui](https://github.com/Mojang/ore-ui)）
