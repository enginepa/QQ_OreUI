# 更新日志 (Changelog)

本项目遵循 [语义化版本 (Semantic Versioning)](https://semver.org/lang/zh-CN/)。

## [0.2.3] - 2026-12-09

基于真实运行中 QQNT Chromium CDP 调试体检与浅色模式/设置页实机反馈，完成一轮全面视觉与交互精修。

### 修复与优化

- **修复主窗口与独立聊天窗顶栏穿透与外框圆角**（`main-shell.js`、`chat.js`）：
  - 提升 `.global-container` 与 `.container-content-view` 优先级，覆盖 QQNT 原生 `[is-simple-theme="true"][q-theme="dark"]` 的 `background: unset !important` 及暗色底写死规则，并隐藏 `.dark-mode-overlay` 半透明遮罩；
  - 去除 Windows 11 下 `.container-content` 残留的 `8px 8px 5px 5px` 外框圆角，统一 `.topbar` 昵称、签名、天气小组件与分隔线在亮暗双模式下的对比度并去圆角。
- **修复聊天纯图片气泡 `12px` 圆角裁剪与发送区细节**（`chat.js`、`interactions.js`）：
  - 为 `PLAIN_BUBBLE_EXCLUSIONS` 补充 `.msg-content-container` 自身类排除（`.mix-message__container--pic` / `--lottie-face` / `--market-face` / `--struct-markdown`），移除纯图/表情容器自带 `12px` 圆角裁剪；
  - 去除 `.send` / `.send--disabled` 残留 `2px` 圆角，修正禁用态下拉箭头图标与分割线在浅色模式下的对比度及点击音效区分；风格化 `.msg-text-tail` 尾标并重塑拖拽发送文件遮罩 `.send-mask` 对比度；
  - 补齐表情回应、Markdown 块、链接卡片、语音气泡、提示条与毛玻璃遮罩层的去圆角与去 `backdrop-filter`。
- **消除搜索框双层边框与提升灰未读角标对比度**（`tokens.js`、`controls.js`、`main-shell.js`）：
  - 取消外层 `.q-search` 容器重复边框与内阴影，仅保留在 `.q-search__input`，并将右侧 `.contact-adder-btn` 统一为 `28×28px` 对齐；
  - 新增 `--oreui-badge-grey-bg: #58585A` 语义令牌，将免打扰灰色未读角标（`.q-badge__grey`）与白字的对比度由 `3.32` 提升至 `7.02`；同步清理侧栏 `.tab-item-mask` / `.tab-item-img-mask`、`.more-h-menu`、`.main-search .search-content` 与 `.pin-collapse-bar`。
- **彻底修复强制浅色模式暗色泄漏与补齐跨主题 Token**（`tokens.js`、`main-shell.js`、`settings-and-login.js`、`profile-and-contacts.js`）：
  - 在 `tokens.js` 补全 `--nt_bg_nav_secondary_2_60_2_alpha`、`--nt_bg_bottom_standard_2_50_2_alpha`、`--nt_text_primary_2_60_2_alpha`、`--tag_*`、`--text-*`、`--clovernt-warn-bg` / `--clovernt-error-bg`，并加深浅色 `--feedback_success`（`#215E14`）与 `--oreui-disabled-text`（`#3A3B3D`）；
  - 压制 QQNT 原生 `[q-theme="dark"]` 对 `.sidebar-nav`、`.setting-tab`、`.default-background` 及 `.buddy-profile` / `.robot-profile` 暗色背景图的穿透。
- **全面适配「快捷键」设置页与修正设置页 Hero 版本号**（`settings-and-login.js`、`main.js`、`settings-page.js`）：
  - 将快捷键页（`.shotcut`）中的 `.common-shotcut`、`.more-shortcut-btn`、`.more-shortcuts-section`、`.other-shortcut` 纳入统一 OreUI 卡片与深槽分隔线体系，并重塑键位录入框（`.item-body` / `.item-body-active`）、只读键帽（`.shortcut-display`）、发送键下拉与冲突弹窗；
  - 修复 `.setting-title.can-hover` 下划线截断与设置页漏网滑块/预览圆角；修正设置页顶部 Hero 卡片版本展示为插件自身版本（不再复用宿主 `ctx.version`）。

## [0.2.2] - 2026-12-09

### 修复与优化

- **修复左侧栏左下角「更多」图标黄色感叹号角标位置与尺寸**：
  - 将 `.func-menu-more-component` 与 `.sidebar-more-wrapper` 恢复为占满 `36×36px` 按钮宽高的定位基准容器，避免因 `.icon-item { padding: 0 }` 塌缩为 `20×20px`；
  - 将 `.sidebar-conflict-reminder-icon`（及内部 `svg`）规范为 `12×12px` 并固定在按钮右上角（`top: 2px; right: 2px;`），同时收紧 `.update-badge .q-badge-sub` 偏移并将 `.pin-tips:before` 去圆角，不再压住「三条杠」图标主体。

## [0.2.1] - 2026-12-09

针对 v0.2.0 实际运行截图反馈的 4 处细节观感与布局违和进行专项打磨与修复。

### 修复与优化

- **消除群通知卡片「框套框」视觉叠加**（`profile-and-contacts.js`）：
  - 为 `.sys-notify-card` 内嵌套的 `.list-item` / `.list-item__container` / `.list-item__content` 重置透明背景与无阴影，屏蔽通用列表悬停块穿透干扰，并将统一悬停反馈收敛到 `.sys-notify-card:hover`。
- **修正左侧主栏邮件红点与 Tooltip 遮挡**（`main-shell.js`）：
  - 将 `.sidebar .item-mail__badge .q-badge-sub` 定位微调为 `top: -4px; right: -4px;` 并清除内部 `.q-badge-dot` 原生 `margin-top: 4px`，使未读红点贴在信封右上外缘而非压在图标正中；
  - 为 `.sidebar .q-tooltips__content` 与 `.sidebar-tooltips__content` 增加 `margin-left: 8px`，避免未读提示框遮住图标右侧边缘。
- **全面打磨「好友管理器」侧边栏与表格行内控件**（`profile-and-contacts.js`）：
  - 统一 `.contact-management .sidebar` 像素分割线、去除 `.category-item` 选中胶囊圆角并应用 OreUI 绿色左标识条，同时方正化 `.contact-table` 与底部 `.action__icon`；
  - 将「分组」列 `.category-col--close .q-pulldown-menu-button` 在默认闭合态收敛为融入表格的通透样式，仅在悬停或展开时显现深色 OreUI 像素下拉框，并修正闭合态备注输入框 `.remark-col__input--close.q-input` 的无边框融合效果。
- **修复无标题弹窗（如「更多功能」）顶部空灰条问题**（`controls.js`、`media-and-dialogs.js`）：
  - 将 `body .q-dialog-main .q-dialog-header` 默认改为透明无边框，仅在通过 `:has(.q-dialog-window-title, .title, h1, h2, h3, h4)` 确认存在标题元素时才渲染高台顶栏；
  - 方正化 `.q-dialog-close` 关闭按钮并配红色悬停态，同时为 `.nav-manage-dialog` 底部栏补充像素分隔线并移除顶部半透明渐变遮罩。

## [0.2.0] - 2026-12-09

按功能域对 QQNT 客户端样式进行全量类名与规则测绘后的一次性集中扩展，覆盖剩余 4 大界面区域与浅色模式完整适配。

### 新增与优化

- **资料卡、群资料、群公告、群管理与群文件适配**（新增 `profile-and-contacts.js`）：
  - 统一 `.mini-buddy`、`.mini-group`、`.buddy-profile`、`.qrcode-card`、`.group-qrcode-card`、`.attribute-panel` 等资料与二维码浮窗为方正 OreUI 卡片；
  - 适配群资料编辑（`.group-info-wrapper`）、群标签与禁言管理（`.tag-page-card` / `.muzzle-setting` / `.table` / `.cascader`）、群公告（`.notice-item` / `.announcement-setting`）与群文件面板（`.file-area-container` / `.clustering-item` / `.forward-ops`）。
- **好友 / 联系人管理、分组折叠、新朋友与加好友适配**（`profile-and-contacts.js`）：
  - 改造联系人左栏（`.contact`）、`好友/群聊` 分段切换（`.radio-tab`）、折叠分组头（`.contact-list__collapse-item`）、新朋友/群通知卡片（`.sys-notify-card`）及加好友检索面板（`.search-list-panel` / `.network-panel-content`）。
- **合并转发/聊天记录窗口 (`record`)、媒体查看器与通用弹窗适配**（新增 `media-and-dialogs.js`）：
  - 覆盖聊天记录窗口（`.msg-record` / `.record-msg-panel` / `.vc-container` 日历选器）、图片与视频查看器（`.media-viewer` / `.main-area__footer` / `.image-viewer__icon` / `.main-area__view-origin` / OCR 栏 / `.edit-toolbar`），以及导航管理（`.nav-manage-dialog`）、转发选择器（`.selector-dialog`）、发送文件与作业/授权等高频 `q-dialog` 弹窗内部元素。
- **浅色模式 (Light Mode) 全量自检与语义 Token 重构**：
  - 将此前残留在 `controls.js`、`chat.js`、`settings-and-login.js` 中的滚动条滑块、禁用态按钮、Toast、致谢边框与链接色抽离为语义 CSS 变量（`--oreui-scroll-thumb*`、`--oreui-disabled-*`、`--oreui-toast-*`、`--oreui-link-text`），并提亮浅色模式次要/提示文字与悬浮层对比度，保证强制亮色或跟随系统浅色均无对比度问题。
- **新增设置开关**：在 OreUI 设置页「界面模块适配」中新增「资料卡、群管理与联系人页」与「聊天记录、媒体查看器与弹窗」两个独立开关，支持实时开启/关闭与无刷新热重载。

## [0.1.8] - 2026-12-09

### 修复与优化

- **修复发送下拉箭头禁用鼠标指针**：将 `cursor: not-allowed` 从整块 `.send-btn-wrap:has(.send--disabled)` 收窄到 `.send--disabled` 本体，并为 `.send-setting__wrapper` 显式设置 `cursor: pointer`，悬停右侧下拉箭头不再误显禁用光标。
- **提升消息时间胶囊可读性**：将聊天中轴时间胶囊（`.message__timestamp .babble`）从 `OreUI Seven` 切换为清晰正文字体 `--oreui-font-ui` + `tabular-nums` + 微调字距，解决 `16:21` 等小号数字易混淆问题。
- **戳一戳 / 灰色系统提示条 OreUI 化**：统一接管 `.gray-tip-message .babble`、`.chat-msg-area__vlist .babble` 与 `.gray-tip-action-sidebar-wrapper` 为方正深岩灰 OreUI 提示条。
- **文件消息卡片与侧边快捷按钮 OreUI 化**：排除纯文件包裹对普通气泡的干扰，将 `.normal-file` 与 `.file-message__multi-pic` 改造为方正石砖卡片（`2px` 像素黑边 + 左侧 `4px` 强调色标识条 + 3D 倒角阴影），并将旁边 `.file-container-action`（`≡` / 文件夹）圆形按钮转为方正 OreUI 小按钮。

## [0.1.7] - 2026-12-09

### 修复

- **输入框内联引用块 OreUI 化**：为 `.chat-input-area .editor-el__reply .reply-inline` 去除圆角，补充 OreUI 深岩灰卡片底、黑边、`4px` 绿色强调色左边框及内部图片/文件缩略图去圆角。
- **侧边栏邮件图标红点位置与尺寸修正**：重置 `.sidebar .item-mail__activator-wrapper` 内边距与 `.item-mail__badge .q-badge-sub` 右上角偏移，并将红点尺寸统一为 `6×6px`，解决红点落在信封图标正中央偏大的问题。

## [0.1.6] - 2026-12-09

基于 8 张设置子页面、未读角标与多行输入框实机截图反馈的全面补全与体验修复。

### 修复与优化

- **全面补全 QQ 设置子页面卡片规范**：将「文件（`.file`）」「截图和录屏（`.screenshot-record`）」「面板模式（`.panel`）」「消息通知（`.popup .new-msg` / `.popup-remind` / `.cue-tone`）」「存储管理（`.location-setting`）」「存储空间（`.storage-item`）」「账号绑定与授权（`.account-bind__container` / `.third-party-auth__list`）」及「超级调色盘（`.system-themes-categories-item` / `.free-themes`）」全部纳入统一 OreUI 方正卡片与深槽双线分隔体系。
- **存储管理与空间子页面细节修复**：放宽并居中「自动下载小于 `20 MB`」输入框消除数字右侧裁切；微调 `.q-button` 上下内边距实现按钮文字垂直居中；统一「存储空间」子页返回键方正态并用 OreUI 强调色替换扫描环亮青圆点。
- **超级调色盘全面 OreUI 化**：将预览窗、右侧 4 个工具按钮（`.color-adapter .button`）、主题预览小卡与「默认主题」标签全面方正化并加入 OreUI 选中态边框。
- **会话未读数字角标清晰化**：将 `.q-badge-num` / `.q-badge-text` 从宽像素标题字切换为清晰加粗正文字体 + `tabular-nums`，彻底解决 `16px` 小格内数字糊连问题。
- **修复聊天输入框第 4 行底部截断**：将 `.msg-input` 及全部内层包装容器（`*:has(.ExEditor-qq-msg-editor)`、`.qq-msg-editor__root` 等）收紧为 `flex: 1 1 0%` + `max-height: 100%` + `overflow: hidden`，让超出可视行数时立刻在 `.ExEditor-qq-msg-editor` 内正常滚动并完整展示光标所在行，同时保持空输入时无滚动条。

## [0.1.5] - 2026-12-09

### 修复

- **修复聊天输入框中间区域无法点击激活的问题**：此前仅为最内层 `.ExEditor-qq-msg-editor` 设置了 `height: 100%`，而外层包裹的 `.qq-msg-editor__root`、`.qq-msg-editor` 等中间容器高度仍随内容收缩（仅约一行高度），导致输入框中部出现点击盲区。现为 `.msg-input` 及所有中间编辑器包装容器补全 `display: flex; flex-direction: column; flex: 1 1 auto; height: 100%` 伸缩链与 `cursor: text`，使整个输入框区域（上、中、下）均可点击聚焦输入，同时保持未输入时不出现滚动条。

## [0.1.4] - 2026-12-09

基于用户深度交互反馈（`/grill-me`）与 8 张实机细节截图的全面一致性打磨，同时将插件署名统一为 **Engine**。

### 优化与修复

- **插件作者署名更新**：将插件元数据、协议声明、源码版权头及 CloverNT 设置页「关于 / 致谢」中的插件作者更新为 **Engine**（并重写历史提交记录），同时完整保留原作者 **Spectrollay**、上游仓库与 **MIT License** 声明。
- **聊天右侧设置抽屉 OreUI 化**：去除 `.side-panel` 及内部卡片（`.set-top`、`.set-disturb`、`.group-profile-card`、`.group-member-card` 等）的残余圆角并应用三层卡片底色；为「删除好友 / 退出群聊」（`.warn-button`）应用 OreUI 经典红砖危险按钮（`#CA3636`），为「删除聊天记录」（`.delete-chat-history`）应用深岩灰暗色按钮。
- **设置卡片三层阶梯与深槽双线分隔线**：区分设置面板（`#313233`）、设置卡片（`#3B3C3E`）与深槽分隔线（`#242425` 配微弱高光，浅色模式同步适配），恢复 `.chat-page__item`、`.setting-item` 与 `.clovernt-row` 行间清晰分隔线。
- **设置侧栏单选高亮修复**：压制 CloverNT 面板激活时 QQ 原生导航项残留的靠前 `.nav-item-active` 绿条与高亮，确保左侧设置导航严格单项选中。
- **左侧主导航栏对齐与红点精修**：将上下导航图标（含底部邮件/手机/≡）统一为 `36×36px` 居中方格消除尺寸不一致与贴边越界，去除 `.q-badge-dot` 黑框。
- **CloverNT 自身组件彻底像素方正化**：统一 `.clovernt-panel` 全部后代元素（含状态圆点、插件图标、卡片与控件）及 CloverNT Toast 弹窗为 OreUI 方正像素质感。

## [0.1.3] - 2026-12-09

基于实机近景截图反馈的可读性增强、滚动条精简与越界/圆角残余修复。

### 修复与优化

- **正文与次要文字可读性全面提升**：默认正文字体不再混用 `OreUI Noto Bold`（改为系统无衬线 `Segoe UI / Microsoft YaHei`），小号时间戳 `.secondary-info` 与 `.send-time` 启用清晰正文字体与等宽数字对齐（`tabular-nums`）；同时显著提亮深色模式次要文字（`#E6E8EB` / `#C8CACF`）与禁用态发送按钮可读性。
- **消除双滚动条与右侧遮挡**：尊重 QQNT 虚拟列表 `.scroll-view--hide-scrollbar` 与 `.v-list-area` 对原生滚动条的隐藏，直接接管 `.v-scrollbar-thumb` 为 `8px` OreUI 像素滑块并将 `.v-scrollbar-track` 及原生滚动条轨道设为透明 `8px` 窄轨，彻底消除并排双滚动条及对时间戳 `17:04` 的裁切。
- **消除未输入状态输入框滑动条**：移除 `.msg-input` 额外内边距并将滚动与内边距移至 `.ExEditor-qq-msg-editor`，对 `.ExEditor-qq-msg-editor.is-empty` 显式隐藏滚动条，未输入文字时不再出现多余滑块。
- **修复多处悬停越界、表情面板与圆角残余**：
  - 接管 `.sticker-panel`、`.tabs-container-item`、`.qqface-item` 等表情面板元素为方正 OreUI 像素风；
  - 统一修复工具栏与聊天顶栏 `.func-bar-native .bar-icon`（含 `.separate-hover .arrow:before` 与 `...` 更多按钮 `:not(.separate-hover):before`）的内嵌悬停框，去除圆角与越界阴影；
  - 补全现代会话列表 `.recent-contact-item .item__content:before` 与 `.list-item--rounded-style .list-item__container:before` 的方正悬停态。

## [0.1.2] - 2026-12-09

基于 10 张桌面端 QQNT 实机截图反馈的全面排版与细节打磨，并新增输入框内嵌发送按钮布局。

### 新增与优化

- **输入框内嵌「关闭 / 发送」按钮**：新增配置项 `embeddedSendButtons`（默认开启，可在设置页「界面模块适配」中实时开关），将底部的操作栏融入同一 OreUI 凹槽右下角，消除下方空白条并统一聚焦边框。
- **修复输入框右侧溢出**：为 `.msg-input` 与 `.operation` 增加 `calc(100% - 24px)` 与 `box-sizing: border-box` 约束，解决绿框右侧溢出与光标贴边问题。
- **表情联想浮条 OreUI 化**：为 `.sticker-bar` 补充方正像素边框、内高光与隐藏空白箭头占位块，去掉左侧空余竖条与高斯模糊圆角。
- **修复「8条新消息」高对比度**：新增 `--oreui-tip-text` 语义变量，在深色模式与浅色模式下均保证提示条文字与箭头清晰易读。
- **下拉按钮排版与箭头对比度**：调整 `.q-pulldown-menu-button` 内边距，避免文字压到底部阴影线，并将下拉箭头强制设为深炭色（`#1E1E1F`）避免浅灰底白箭头发虚。
- **经典/合并聊天窗口与 `≡` 按钮修复**：将主壳层样式作用域扩展到 `['main', 'chat']`，统一 `.contact-adder-btn`（`+` 号按钮）、会话列表项圆角、`≡` 内部 `.icon-item:before` 重叠圆形悬停及 `.q-badge-dot` 方块角标。
- **全界面方形头像与设置卡片**：统一 `.avatar`、`.online-avatar`、群成员列表头像的 `2px` 像素方框，并补全 QQ 通用设置中的 `.chat-page`、`.panel-main`、`.appearance-theme` 与 `.appearance-item-img` 卡片方正化。

## [0.1.1] - 2026-12-09

基于桌面端 QQNT 实机截图反馈的视觉细节修复与打磨版本。

### 修复与优化

- **个性装扮气泡修复**：排除 `.container--personalization` 气泡的 OreUI 底色与强制白字覆盖，保留装扮气泡原有背景与前景色，避免浅色装扮气泡文字隐身与背景重叠。
- **纯图片与表情包透明保护**：排除 `.mix-message__container--pic`、`.mix-message__container--market-face`、`.mix-message__container--lottie-face` 与 `.mix-message__container--struct-markdown` 的外框底色与边框，去除 `.pic-element` / `.market-face-element` 圆角。
- **消息时间胶囊 OreUI 化**：将聊天消息区中间时间戳（`.message__timestamp .babble`）改造为方正像素边框卡片与底部内阴影风格，并应用 `OreUI Seven` 字体。
- **方形像素头像补全**：补全 `.message-container__avatar` 及头像内部 `<img>` 的 `2px` 像素圆角与 `2px` 边框，统一聊天区、侧边栏与会话列表的方框头像质感。
- **底部按钮对齐与禁用态对比度**：统一 `.send-btn-wrap` 高度（`32px`）与「关闭」按钮对齐，并为禁用态（`.send--disabled`）补充石砖灰凹陷按钮样式与清晰文字对比度。
- **独立窗口标题栏控制按钮**：将 `.window-control-area > div` 的 OreUI 方正悬停与关闭按钮红底规则提升至通用控件层，覆盖独立聊天窗口与设置窗口。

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
- **上游参考仓库**：<https://github.com/Spectrollay-OreUI/CoreUI>
- **开源协议**：**MIT License**（`Copyright (c) 2023 Spectrollay`）
- **设计理念来源**：Mojang Studios（[Mojang/ore-ui](https://github.com/Mojang/ore-ui)）
