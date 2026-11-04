<div align="center">
  <h1>Chobits-Chii-Kimi</h1>
  <p><b>Chii~</b> A Chii-themed warm palette for Kimi Code CLI</p>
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
  <img src="docs/palette.svg" alt="Chobits Chii light and dark palette preview" width="100%" />
</p>

> **This repository ships color values and plugin scripts only. It does not include character artwork, Live2D models, or other visual assets.** The palette is derived from the MIT-licensed code of [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH). Chobits and Chii are © CLAMP and the relevant rights holders.

> **Custom themes only apply to the Kimi Code CLI terminal UI (TUI).** The `kimi web` / desktop app's Settings → Appearance only offers the built-in Moonlight Light, Moonlight Dark, and Follow System options; it does not read `~/.kimi-code/themes/`, so `chii-light` and `chii-dark` do not appear there. Run `kimi` in a terminal and use `/theme` to switch.

## ✨ Features

- **Neutral warm palette**: warm cream base, warm ink text, and low-saturation rose accents, tuned for comfortable long terminal sessions
- **Light and dark themes**: `chii-light` and `chii-dark`, each with the matching `base` value so unspecified tokens inherit the correct built-in palette
- **19 semantic tokens**: text, borders, links, user messages, shell mode, diffs, and other terminal UI elements
- **Packaged as a plugin**: one `kimi.plugin.json` bundles the themes, a `SessionStart` hook, a slash command, and a skill
- **Automatic sync**: theme files are copied into the Kimi theme directory when a session starts, with no manual path hunting
- **Never overwrites your edits**: if a target file exists with different content, the hook writes `<name>.json.new` instead; use `--force` to reset
- **Zero dependencies**: the validation and sync scripts use Node built-ins only; there is no build step and no runtime dependency
- **Validated**: `scripts/validate.mjs` checks manifest fields, hook config, token names, and hex values

## 🚀 Install

Requires Kimi Code CLI (tested with **2.5.0**). In any session, run:

```bash
/plugins install https://github.com/Anime2Real/Chobits-Chii-Kimi
```

After installation, run `/reload` or start a new session. Then open:

```text
/theme
```

and select one of:

- `Custom: chii-light`
- `Custom: chii-dark`

### Manual theme install

If you only want the colors without the plugin:

```bash
mkdir -p ~/.kimi-code/themes
cp themes/*.json ~/.kimi-code/themes/
```

When `KIMI_CODE_HOME` is set, the target is `$KIMI_CODE_HOME/themes/` instead.

### Uninstall

```bash
/plugins remove chobits-chii
```

Removing the plugin only deletes the installation record; the managed copy and the files in the theme directory remain on disk.

## 🎨 Usage

| Method | Description |
| --- | --- |
| `/theme` | Open the theme picker and choose `Custom: chii-light` or `Custom: chii-dark` |
| `/chobits-chii:theme` | Plugin command: locate the plugin, sync the themes, and run a validation pass |
| `/skill:chobits-chii:chobits-chii` | Load the plugin skill for usage and customization notes |
| `/reload` | Apply plugin changes after install, enable, disable, or removal |
| `/reload-tui` | Re-read `tui.toml` and the active theme file after editing it |
| `tui.toml` | Set `theme` to `chii-light` or `chii-dark`; applies on the next start |

Plugin changes require `/reload` or a new session. `/theme` re-scans the theme directory every time it opens. Kimi does not switch light/dark themes automatically with the OS; choose the theme yourself.

## 🔧 How it works

Kimi Code's plugin manifest has no `themes` field, and `/theme` only scans the theme directory, not the plugin installation directory. This plugin therefore ships the themes as plain files and syncs them with a `SessionStart` hook:

```text
kimi.plugin.json
├─ themes/                  ── SessionStart hook ──▶  $KIMI_CODE_HOME/themes/
│  ├─ chii-light.json                                 (default: ~/.kimi-code/themes/)
│  └─ chii-dark.json
├─ commands/theme.md        ──▶  /chobits-chii:theme
└─ skills/chobits-chii/     ──▶  /skill:chobits-chii:chobits-chii
```

Sync rules:

1. Target missing → write it
2. Target exists with identical content → skip; no unnecessary writes
3. Target exists with different content → write `<name>.json.new`; keep the original
4. `--force` → overwrite the target
5. Hook failures or timeouts never block the session (fail-open); the timeout is 5 seconds

Hooks run only while the plugin is enabled. Installing the plugin does not run them by itself.

## 🧩 Palette

The two themes override the following 12 tokens. The other 7 (`success`, `warning`, `error`, `diffAdded`, `diffRemoved`, `diffAddedStrong`, `diffRemovedStrong`) inherit Kimi's built-in palette:

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `text` | `#3a332c` | `#efe6d8` | Body text, dialogs, Markdown headings |
| `textStrong` | `#4a4139` | `#fffaf0` | Bold and emphasized text |
| `textDim` | `#665a4f` | `#c6b6a6` | Secondary text, thinking, quotes |
| `textMuted` | `#83766a` | `#a4937f` | Counters, hints, link URLs |
| `primary` | `#a85f75` | `#e0a3b6` | Links, selected items, focus, badges, spinners |
| `accent` | `#b0687f` | `#d99aae` | Secondary highlight, approval prefix, panes |
| `border` | `#8a7a68` | `#6b5c4f` | Pane/editor borders, Markdown rules |
| `borderFocus` | `#b0687f` | `#d99aae` | Focus and approval panel borders |
| `roleUser` | `#a85f75` | `#e0a3b6` | User messages and skill-activation names |
| `shellMode` | `#b0687f` | `#d99aae` | Shell-mode prompt and editor border |
| `diffGutter` | `#83766a` | `#8a7a68` | Diff line-number gutter |
| `diffMeta` | `#665a4f` | `#a4937f` | Diff hunk headers and metadata |

Kimi themes only control terminal semantic colors. **The background is controlled by your terminal.** The warm cream page background, photo wall, noise texture, rounded fonts, selection styles, and Live2D mascot from the DSH skin are not included here, because Kimi Code plugins cannot inject into a web UI.

## 🎨 Customize

Edit the JSON files in the theme directory, not the managed plugin copy:

```bash
$EDITOR ~/.kimi-code/themes/chii-light.json
```

- Only **6-digit hex** colors are accepted (for example `#a85f75`); invalid values are silently ignored, and unknown tokens have no effect
- Only the 19 tokens listed above are supported; run `/reload-tui` after editing the active theme
- Keep `base` set to `light` or `dark`; otherwise unspecified tokens inherit the wrong palette
- To restore the plugin defaults, run `node "$root/hooks/sync-themes.mjs" --force`, where `$root` is usually `~/.kimi-code/plugins/managed/chobits-chii`
- To change the defaults in the repository, edit `themes/*.json`, run `node scripts/validate.mjs`, and open a PR

## 🛠 Development

```bash
node scripts/validate.mjs                         # validate manifest, hook, token names, and hex values
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs # sync themes manually from the repository
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs --force # force overwrite
```

Directory layout:

```text
kimi.plugin.json          # Kimi Code plugin manifest
themes/chii-light.json    # Light theme
themes/chii-dark.json     # Dark theme
hooks/sync-themes.mjs     # SessionStart theme sync, supports --force
commands/theme.md         # /chobits-chii:theme command
skills/chobits-chii/      # Plugin skill
scripts/validate.mjs      # Manifest and theme validation, Node built-ins only
docs/palette.svg          # README palette preview
LICENSE                   # MIT
NOTICE                    # Palette source and character rights
```

The installer copies the repository to `$KIMI_CODE_HOME/plugins/managed/chobits-chii/`. Edits to the source directory require a reinstall to take effect in Kimi.

## 🧱 Compatibility and limits

- **TUI only**: the themes style the Kimi Code CLI terminal UI; they do not inject styles into `kimi web`
- **Backgrounds are not themed**: your terminal controls the background
- **No automatic light/dark switch**: choose a theme in `/theme` or `tui.toml`
- **Per-user install**: plugins apply to all projects; project-level installation is not supported
- **Plugin changes need a reload**: run `/reload` or start a new session after install, enable, disable, or removal
- **Theme edits need a reload**: run `/reload-tui` after editing the active theme
- **No hot reload from source**: the managed copy is what runs; reinstall after editing the source

## 🗺 Roadmap

- **v1.0.0 (current)**: dual themes, plugin manifest, SessionStart sync, command, skill, validation
- **v1.1**: contrast and accessibility pass; high-contrast and low-saturation variants
- **v1.2**: optional desktop mascot bridge (Kimi hooks → [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot)), outside the TUI
- **Later**: Kimi plugin marketplace listing and more terminal theme adaptations

## 🏠 About Anime2Real

[Anime2Real](https://github.com/Anime2Real) is a group of developers who turn "anime characters" into things that actually run: desktop mascots, speech, Live2D, 3D, dialogue models — from asset production to installable products, all open source. Chii is our first character, and this theme is one of the places she lives inside Kimi Code CLI.

- Organization: [github.com/Anime2Real](https://github.com/Anime2Real)
- Want to see Chii come alive on your desktop: [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot) / [release page](https://anime2real.github.io/Chobits-Chii-Mascot-Release/)
- Want to give her a voice: [Chobits-Chii-TTS](https://github.com/Anime2Real/Chobits-Chii-TTS) · [Chobits-Chii-ASR](https://github.com/Anime2Real/Chobits-Chii-ASR)
- Want to see how the model is made: [Chobits-Chii-Live2D](https://github.com/Anime2Real/Chobits-Chii-Live2D)
- Want to join in: issues are open on every repository — ideas, bug reports, and PRs are welcome; a star also helps more people find us

## 🔗 The Chii family

| Project | Description |
| --- | --- |
| [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) | Chii-themed skin plugin for the DeepSeek Harness web UI (the palette source for this repository) |
| [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot) | Desktop mascot client (Electron + Live2D) |
| [Chobits-Chii-Mascot-Release](https://github.com/Anime2Real/Chobits-Chii-Mascot-Release) | Public release channel and [product page](https://anime2real.github.io/Chobits-Chii-Mascot-Release/) |
| [Chobits-Chii-TTS](https://github.com/Anime2Real/Chobits-Chii-TTS) | Chii speech synthesis model |
| [Chobits-Chii-ASR](https://github.com/Anime2Real/Chobits-Chii-ASR) | Chii speech recognition service |
| [Chobits-Chii-LLM](https://github.com/Anime2Real/Chobits-Chii-LLM) | Chii Japanese dialogue LLM |
| [Chobits-Chii-Live2D](https://github.com/Anime2Real/Chobits-Chii-Live2D) | Chii Live2D models and motion assets |

## 📄 License

**Code and theme JSON are released under the [MIT License](./LICENSE); this repository contains no character assets.**

- **Code and themes**: `kimi.plugin.json`, `themes/`, `hooks/`, `commands/`, `skills/`, and `scripts/` are MIT
- **Palette source**: the colors are derived from the MIT-licensed code of [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH); its illustrations, Live2D models, and other assets are not copied here
- **Character likeness**: Chii from *Chobits* is copyright CLAMP and the relevant rights holders; Anime2Real neither claims nor can grant those rights
- **No third-party runtime**: this repository does not bundle Live2D Cubism Core, pixi, or any other runtime

See [LICENSE](./LICENSE) and [NOTICE](./NOTICE) for details.
