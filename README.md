<div align="center">
  <h1>Chobits-Chii-Kimi</h1>
  <p><b>叽～</b> 把 Kimi Code CLI 换成小叽的暖色主题</p>
  <p>A Chii-themed theme plugin for Kimi Code CLI.</p>
  <p>
    <a href="https://github.com/Anime2Real/Chobits-Chii-Kimi"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-Chobits--Chii--Kimi-181717?logo=github"></a>
    <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-green.svg"></a>
    <a href="https://github.com/topics/kimi-code"><img alt="Kimi Code plugin" src="https://img.shields.io/badge/Kimi%20Code-plugin-b0687f"></a>
    <a href="https://github.com/topics/kimi-plugin"><img alt="kimi-plugin" src="https://img.shields.io/badge/topic-kimi--plugin-b0687f"></a>
    <a href="kimi.plugin.json"><img alt="Version" src="https://img.shields.io/badge/version-1.0.0-b0687f"></a>
  </p>
  <p>
    <a href="./README.md">简体中文</a> ｜ <a href="./README.ja.md">日本語</a> ｜ <a href="./README.en.md">English</a>
  </p>
</div>

<p align="center">
  <img src="docs/palette.svg" alt="Chobits Chii 明暗双主题配色预览" width="100%" />
</p>

> **说明：本仓库只包含配色与插件脚本，不包含角色插画、Live2D 模型或其他视觉资产。** 配色取自 [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) 的 MIT 代码；Chobits 与小叽（Chii）的著作权归 CLAMP 及相关权利方所有。

> **自定义主题只在 Kimi Code CLI 的终端界面（TUI）生效。** `kimi web` / 桌面应用的「设置 → 外观」只提供内置的月之亮面、月之暗面和跟随系统，不会读取 `~/.kimi-code/themes/`，因此看不到 `chii-light` / `chii-dark`。请在终端运行 `kimi`，再用 `/theme` 切换。

## ✨ 功能特性

- **暖色中性配色**：暖奶油底、暖墨文字、低饱和玫瑰点缀，色板收敛到适合长时间阅读的终端对比度
- **明暗双主题**：`chii-light` 与 `chii-dark` 两套 Kimi 主题，分别以 `light` / `dark` 为 base，未覆盖的 token 自动继承对应内置色板
- **19 个语义 token**：覆盖文字、边框、链接、用户消息、Shell 模式、diff 等终端界面元素
- **插件化分发**：一个 `kimi.plugin.json` 同时打包主题、`SessionStart` Hook、Slash 命令和 Skill
- **自动同步**：会话启动时把主题文件复制到 Kimi 主题目录，不需要手动找路径
- **不覆盖用户修改**：目标位置已有同名文件且内容不同时写入 `.new`，保留你调过的配色；需要重置时用 `--force`
- **零依赖**：校验与同步脚本只用 Node 内置模块，没有构建步骤、没有运行时依赖
- **可校验**：`scripts/validate.mjs` 检查清单字段、Hook 配置、token 名和 hex 格式

## 🚀 安装

要求已安装 Kimi Code CLI（本仓库在 **2.5.0** 上实测）。在任意会话中执行：

```bash
/plugins install https://github.com/Anime2Real/Chobits-Chii-Kimi
```

安装完成后执行 `/reload` 或新开一个会话，让插件生效。然后输入：

```text
/theme
```

在主题选择器里选择：

- `Custom: chii-light`
- `Custom: chii-dark`

### 手动安装主题文件

如果只想用主题、不安装插件，也可以直接复制 JSON：

```bash
mkdir -p ~/.kimi-code/themes
cp themes/*.json ~/.kimi-code/themes/
```

设置了 `KIMI_CODE_HOME` 时，目标目录是 `$KIMI_CODE_HOME/themes/`。

### 卸载

```bash
/plugins remove chobits-chii
```

卸载只删除安装记录，managed 副本和主题目录里的文件不会自动删除。

## 🎨 使用

| 方式 | 说明 |
| --- | --- |
| `/theme` | 打开主题选择器，选择 `Custom: chii-light` 或 `Custom: chii-dark` |
| `/chobits-chii:theme` | 插件命令：定位插件目录、同步主题并做一次校验 |
| `/skill:chobits-chii:chobits-chii` | 加载插件 Skill，查看应用与自定义说明 |
| `/reload` | 安装/启停插件后，或需要重新加载插件清单时使用 |
| `/reload-tui` | 编辑当前活动主题后，重新读取 `tui.toml` 和主题文件 |
| `tui.toml` | 把 `theme` 设为 `chii-light` 或 `chii-dark`，下次启动生效 |

插件安装/启停后需要 `/reload` 或新会话；主题选择由 `/theme` 即时完成，`/theme` 每次打开都会重新扫描主题目录。Kimi 不会跟随系统明暗自动切换主题，需要手动选择。

## 🔧 工作原理

Kimi Code 的插件清单没有 `themes` 字段，`/theme` 只扫描主题目录，不会扫描插件安装目录。因此本插件把主题作为普通文件分发，并通过 `SessionStart` Hook 同步：

```text
kimi.plugin.json
├─ themes/                  ── SessionStart Hook ──▶  $KIMI_CODE_HOME/themes/
│  ├─ chii-light.json                                 （默认 ~/.kimi-code/themes/）
│  └─ chii-dark.json
├─ commands/theme.md        ──▶  /chobits-chii:theme
└─ skills/chobits-chii/     ──▶  /skill:chobits-chii:chobits-chii
```

同步规则：

1. 目标文件不存在 → 直接写入
2. 目标文件存在且内容相同 → 跳过，不做多余写入
3. 目标文件存在但内容不同 → 写入 `<name>.json.new`，不覆盖原文件
4. 传入 `--force` → 强制覆盖目标文件
5. Hook 失败或超时不会阻塞会话（fail-open），超时时间为 5 秒

Hook 只在插件启用时运行；插件安装本身不会执行 Hook。

## 🧩 配色

两套主题覆盖以下 12 个 token，其余 7 个（`success`、`warning`、`error`、`diffAdded`、`diffRemoved`、`diffAddedStrong`、`diffRemovedStrong`）继承 Kimi 内置色板：

| Token | Light | Dark | 主要用途 |
| --- | --- | --- | --- |
| `text` | `#3a332c` | `#efe6d8` | 正文、对话框、Markdown 标题 |
| `textStrong` | `#4a4139` | `#fffaf0` | 加粗与强调文字 |
| `textDim` | `#665a4f` | `#c6b6a6` | 次要文字、思考、引用 |
| `textMuted` | `#83766a` | `#a4937f` | 计数、提示、链接地址 |
| `primary` | `#a85f75` | `#e0a3b6` | 链接、选中项、焦点、badge、spinner |
| `accent` | `#b0687f` | `#d99aae` | 次级高亮、审批前缀、pane |
| `border` | `#8a7a68` | `#6b5c4f` | pane / 编辑器边框、Markdown 分隔线 |
| `borderFocus` | `#b0687f` | `#d99aae` | 焦点与审批面板边框 |
| `roleUser` | `#a85f75` | `#e0a3b6` | 用户消息与 Skill 激活名 |
| `shellMode` | `#b0687f` | `#d99aae` | Shell 模式提示符与编辑器边框 |
| `diffGutter` | `#83766a` | `#8a7a68` | diff 行号栏 |
| `diffMeta` | `#665a4f` | `#a4937f` | diff hunk 头与元信息 |

Kimi 主题只控制终端界面的语义色，**背景色由终端自身决定**。原 DSH 皮肤里的暖奶油页面背景、照片墙、噪点纹理、圆体字、选中态和 Live2D 桌宠没有包含在本仓库中，因为 Kimi Code 插件没有 Web UI 注入能力。

## 🎨 自定义

直接编辑主题目录里的 JSON，不要改 managed 插件副本：

```bash
$EDITOR ~/.kimi-code/themes/chii-light.json
```

- 只接受 **6 位 hex** 颜色（如 `#a85f75`）；非法值会被静默忽略，未知 token 也不生效
- 只支持上表中的 19 个 token；改完用 `/reload-tui` 重新读取当前活动主题
- 保留 `base` 为 `light` 或 `dark`，否则未覆盖的 token 会继承错误的色板
- 想恢复插件默认配色时，运行 `node "$root/hooks/sync-themes.mjs" --force`，其中 `$root` 通常是 `~/.kimi-code/plugins/managed/chobits-chii`
- 想改默认值并提交回仓库时，编辑 `themes/*.json` 后执行 `node scripts/validate.mjs`，再提交 PR

## 🛠 开发

```bash
node scripts/validate.mjs                         # 校验插件清单、Hook、token 名与 hex 格式
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs # 从仓库手动同步主题
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs --force # 强制覆盖
```

目录结构：

```text
kimi.plugin.json          # Kimi Code 插件清单
themes/chii-light.json    # 浅色主题
themes/chii-dark.json     # 深色主题
hooks/sync-themes.mjs     # SessionStart 时同步主题，支持 --force
commands/theme.md         # /chobits-chii:theme 命令
skills/chobits-chii/      # 插件 Skill
scripts/validate.mjs      # 清单与主题校验，仅 Node 内置模块
docs/palette.svg          # README 配色预览
LICENSE                   # MIT
NOTICE                    # 配色来源与角色权利说明
```

插件安装会把仓库复制到 `$KIMI_CODE_HOME/plugins/managed/chobits-chii/`。修改本地源码后，需要重新安装才会在 Kimi 中生效。

## 🧱 兼容性与限制

- **仅 TUI**：主题作用于 Kimi Code CLI 的终端界面，不会给 `kimi web` 注入网页样式
- **背景不随主题变化**：终端背景由你的终端主题决定
- **无自动明暗切换**：需要手动在 `/theme` 或 `tui.toml` 中选择
- **按用户安装**：插件对所有项目生效，暂不支持项目级安装
- **插件改动需要重载**：安装、启停、卸载后执行 `/reload` 或新会话
- **主题改动需要重载**：编辑当前活动主题后执行 `/reload-tui`
- **本地源码不会热更新**：managed 副本才是实际运行版本，改源码后要重新安装

## 🗺 路线图

- **v1.0.0（当前）**：双主题、插件清单、SessionStart 同步、命令、Skill、校验脚本
- **v1.1**：对比度与无障碍巡检，补充高对比度 / 低饱和变体
- **v1.2**：可选的桌面小叽联动（Kimi Hooks → [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot)），不进入 TUI 界面
- **后续**：Kimi 插件市场收录与更多终端主题适配

## 🏠 关于 Anime2Real

[Anime2Real](https://github.com/Anime2Real) 是一群把「二次元角色」做成能真正跑起来的东西的开发者：桌宠、语音、Live2D、3D、对话模型，一路从素材生产做到能安装的成品，全部开源。小叽（Chii）是我们的第一个角色，这个主题是她在 Kimi Code CLI 里的一个落脚点。

- 组织主页：[github.com/Anime2Real](https://github.com/Anime2Real)
- 想看小叽在桌面上活起来：[Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot) / [发布页](https://anime2real.github.io/Chobits-Chii-Mascot-Release/)
- 想给她一副嗓子：[Chobits-Chii-TTS](https://github.com/Anime2Real/Chobits-Chii-TTS) · [Chobits-Chii-ASR](https://github.com/Anime2Real/Chobits-Chii-ASR)
- 想看模型怎么做出来的：[Chobits-Chii-Live2D](https://github.com/Anime2Real/Chobits-Chii-Live2D)
- 想参与：每个仓库的 issue 都开着，欢迎提想法、报问题、交 PR；点个 Star 也能让更多人找到我们

## 🔗 小叽家族

| 项目 | 说明 |
| --- | --- |
| [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) | DeepSeek Harness Web UI 小叽皮肤插件（本仓库配色来源） |
| [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot) | 桌面精灵客户端（Electron + Live2D） |
| [Chobits-Chii-Mascot-Release](https://github.com/Anime2Real/Chobits-Chii-Mascot-Release) | 桌面精灵公开发布渠道与[产品主页](https://anime2real.github.io/Chobits-Chii-Mascot-Release/) |
| [Chobits-Chii-TTS](https://github.com/Anime2Real/Chobits-Chii-TTS) | 小叽语音合成模型 |
| [Chobits-Chii-ASR](https://github.com/Anime2Real/Chobits-Chii-ASR) | 小叽语音识别服务 |
| [Chobits-Chii-LLM](https://github.com/Anime2Real/Chobits-Chii-LLM) | 小叽日语对话 LLM |
| [Chobits-Chii-Live2D](https://github.com/Anime2Real/Chobits-Chii-Live2D) | 小叽 Live2D 模型与动作资产 |

## 📄 许可证

**代码与主题 JSON 以 [MIT](./LICENSE) 发布；本仓库不包含角色资产。**

- **代码与主题**：`kimi.plugin.json`、`themes/`、`hooks/`、`commands/`、`skills/`、`scripts/` 均为 MIT
- **配色来源**：色板取自 [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) 的 MIT 代码；该项目的插画、Live2D 模型和其他资产没有复制到本仓库
- **角色形象**：小叽（Chii）与《人形电脑天使心》的著作权归 CLAMP 及相关权利方所有；Anime2Real 不主张、也无法授予这些权利
- **无第三方运行时**：本仓库不包含 Live2D Cubism Core、pixi 或其他第三方运行时

详见 [LICENSE](./LICENSE) 与 [NOTICE](./NOTICE)。
