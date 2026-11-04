# Chobits-Chii-Kimi

Kimi Code CLI 的 Chobits 小叽主题插件。把 [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) 的暖奶油、暖墨与低饱和玫瑰配色移植为 Kimi Code 主题，并以 Kimi 插件形式分发。

## 包含内容

- `themes/chii-light.json`：浅色主题，暖奶油底、暖墨文字、低饱和玫瑰点缀
- `themes/chii-dark.json`：深色主题，对应暗色 token
- `hooks/sync-themes.mjs`：`SessionStart` 时把主题文件同步到 Kimi 主题目录
- `commands/theme.md`：`/chobits-chii:theme` 命令，检查并同步主题
- `skills/chobits-chii/SKILL.md`：主题使用与自定义说明
- `scripts/validate.mjs`：插件清单与主题文件校验脚本

## 安装

```bash
/plugins install https://github.com/Anime2Real/Chobits-Chii-Kimi
```

安装后执行 `/reload` 或新开一个会话，让插件生效。然后输入：

```text
/theme
```

在主题选择器里选择 `Custom: chii-light` 或 `Custom: chii-dark`。

也可以手动安装主题文件：

```bash
mkdir -p ~/.kimi-code/themes
cp themes/*.json ~/.kimi-code/themes/
```

## 工作原理

Kimi Code 的插件清单没有 `themes` 字段，`/theme` 只扫描主题目录，不会扫描插件安装目录。因此插件通过 `SessionStart` Hook 把 `themes/*.json` 复制到：

- `$KIMI_CODE_HOME/themes/`（设置了 `KIMI_CODE_HOME` 时）
- 否则 `~/.kimi-code/themes/`

如果目标位置已有同名文件且内容不同，Hook 不会覆盖，而是写入 `<name>.json.new`，避免覆盖用户自己调过的配色。需要强制覆盖时，可以手动运行：

```bash
node "$root/hooks/sync-themes.mjs" --force
```

其中 `$root` 是插件安装目录，通常是 `~/.kimi-code/plugins/managed/chobits-chii`。

Kimi 不会自动跟随系统明暗切换主题，需要用户在 `/theme` 或 `tui.toml` 里选择。编辑当前活动主题后，用 `/reload-tui` 重新读取。

## 自定义

直接编辑 `~/.kimi-code/themes/chii-light.json` 或 `chii-dark.json`。Kimi 主题只接受 6 位 hex 颜色（如 `#a85f75`），非法值会被静默忽略；只支持以下 19 个 token：

`primary`、`accent`、`text`、`textStrong`、`textDim`、`textMuted`、`border`、`borderFocus`、`success`、`warning`、`error`、`diffAdded`、`diffRemoved`、`diffAddedStrong`、`diffRemovedStrong`、`diffGutter`、`diffMeta`、`roleUser`、`shellMode`。

主题只控制终端界面的语义色；终端背景色由用户自己的终端主题决定。原 DSH 皮肤里的照片墙、噪点纹理、圆体字、选中态和 Live2D 桌宠没有包含在本仓库中，因为 Kimi Code 插件没有 Web UI 注入能力。

## 开发

```bash
node scripts/validate.mjs
```

校验会检查插件清单字段、Hook 配置、主题 token 名、hex 格式，以及两套主题的 token 集合是否一致。

手动同步主题：

```bash
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs
```

## 兼容性与限制

- Kimi 主题文件放在 `~/.kimi-code/themes/` 或 `$KIMI_CODE_HOME/themes/`
- 插件按用户安装，对所有项目生效
- 插件安装/启停后需要 `/reload` 或新会话
- 主题文件不会自动加载，必须通过 Hook 同步或手动复制
- 明暗切换需要手动选择，不会跟随系统外观

## English

A Chii-themed warm palette (light and dark) packaged as a Kimi Code CLI plugin. Install with `/plugins install https://github.com/Anime2Real/Chobits-Chii-Kimi`, then select `Custom: chii-light` or `Custom: chii-dark` from `/theme`. No artwork or Live2D assets are included; this repository only ships color tokens.

## 许可

代码与主题 JSON 以 MIT 发布。配色取自 Chobits-Chii-DSH 的 MIT 代码；本仓库不包含任何角色插画、Live2D 模型或其他视觉资产。Chobits 与小叽（Chii）的著作权归 CLAMP 及相关权利方所有。详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
