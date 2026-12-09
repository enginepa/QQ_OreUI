# QQ_OreUI

将 Minecraft **OreUI** 的视觉风格、主题 Token、像素质感边框、字体与交互反馈移植到桌面端 QQNT 的 **CloverNT** JavaScript 插件。

## 原作者署名与开源协议

- **插件作者**：**Engine**
- **移植参考上游项目**：[Spectrollay-OreUI/CoreUI](https://github.com/Spectrollay-OreUI/CoreUI)
- **原作者**：**Spectrollay**
- **开源协议**：**MIT License**（`Copyright (c) 2023 Spectrollay`）
- **设计理念来源**：Mojang Studios（[Mojang/ore-ui](https://github.com/Mojang/ore-ui)）

详见 [LICENSE](./LICENSE) 与 [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md)。本项目与 Mojang Studios 及腾讯无任何从属关系。

## 功能特性

- **原生 ESM 免打包架构**：仅声明 `entry` 与 `rendererEntry`，不注入 `preloadEntry`，支持 CloverNT **无刷新渲染层热重载与干净热卸载**。
- **OreUI 视觉 Token 与亮暗双主题**：
  - 完整移植 OreUI 基础色板（`--green-50`、`--gray-70/80/90/100`、`--deep-blue-50` 等）与语义变量。
  - 支持「跟随 QQ 亮暗主题（Auto）」「经典深岩灰（Dark）」「浅石砖（Light）」三种明暗策略，以及「经典绿」「Realms 紫」「信息蓝」三种强调色。
- **渐进式模块覆盖与作用域样式**：
  - 通用控件：3D 按压按钮（`.q-button`）、双色滑块开关（`.q-switch`）、像素复选框（`.q-checkbox`）、内嵌凹槽输入框（`.q-input` / `.q-search`）、下拉菜单、右键菜单、弹窗、Toast 提示与 OreUI 像素滚动条。
  - 主界面与会话列表：标题栏窗口控制按钮、左侧导航栏（`.sidebar` / `.nav-item`）、最近会话列表（`.recent-contact` / `.list-item`）像素选中态。
  - 聊天界面（AIO）：消息顶栏、自己/他人消息气泡（像素边框与底部硬阴影）、输入区凹槽与发送按钮、消息引用/提示条。
  - 设置与登录页：QQ 原生设置页、CloverNT 设置面板（`--clovernt-*`）与登录界面适配。
- **像素字体与原版交互音效**：
  - 通过主进程 Bridge 按需加载 `Minecraft Ten`、`Minecraft Seven`、`Minecraft Five` 等像素字体（卸载时自动从 `document.fonts` 清理，不污染全局 CloverNT 字体配置）。
  - 集成 OreUI 点击/按钮/开关切换音效（可随时关闭或调节音量）。
- **CloverNT 设置页**：可在 CloverNT 设置面板实时开关各个模块、预览 OreUI 按钮/滑块控件，并查看「关于 / 致谢」信息。

## 目录结构

```text
QQ_OreUI/
├── clover.json                      # CloverNT 插件清单
├── LICENSE                          # MIT 许可声明（含 Spectrollay 版权声明）
├── THIRD_PARTY_LICENSES.md          # 第三方许可与致谢详情
├── README.md                        # 项目说明
├── assets/
│   ├── fonts/                       # OreUI 像素字体（Minecraft Ten/Seven/Five 等）
│   ├── images/                      # 像素图标与插件 logo
│   └── sounds/                      # OreUI 原版交互音效（.ogg）
└── src/
    ├── main.js                      # 主进程入口（配置持久化 + Bridge 资产/配置服务）
    ├── renderer.js                  # 渲染进程协调入口与统一热卸载清理
    ├── shared/
    │   └── defaults.js              # 默认配置、校验与上游元信息常量
    └── renderer/
        ├── assets.js                # 字体与音效加载管理（支持热卸载回收）
        ├── interactions.js          # OreUI 点击音效与开关微反馈委派
        ├── settings-page.js         # CloverNT 设置页与「关于 / 致谢」区块
        ├── state.js                 # 多窗口配置同步（BroadcastChannel + Bridge）
        └── styles/
            ├── tokens.js            # OreUI 色彩 Token、字体族与 QQNT/CloverNT 变量映射
            ├── controls.js          # 通用 UI 控件、弹窗与像素滚动条样式
            ├── main-shell.js        # 主窗口、标题栏、侧边栏与会话列表样式
            ├── chat.js              # 聊天顶栏、消息气泡与输入区样式
            └── settings-and-login.js # 设置页、CloverNT 面板、登录页与本插件卡片样式
```

## 部署与使用

1. 将 `QQ_OreUI` 目录放入 CloverNT 的 `plugins/` 目录（确保目录名与 `clover.json` 中的 `"name": "QQ_OreUI"` 一致）。
2. 启动桌面端 QQNT（CloverNT），在「设置 -> CloverNT -> 插件」中确认 `QQ_OreUI` 已启用。
3. 打开「设置 -> CloverNT -> QQ_OreUI 主题设置」即可实时调整主题风格、模块开关、字体与音效。
4. 修改源码后在 CloverNT 插件管理页点击「热重载」，即可无刷新实时生效。
