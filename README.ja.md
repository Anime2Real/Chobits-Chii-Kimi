<div align="center">
  <h1>Chobits-Chii-Kimi</h1>
  <p><b>ちぃ～</b> Kimi Code CLI をちぃの暖色テーマに</p>
  <p>Kimi Code CLI 向けのちぃ柄テーマプラグインです。</p>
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
  <img src="docs/palette.svg" alt="Chobits Chii ライト / ダークテーマの配色プレビュー" width="100%" />
</p>

> **本リポジトリは配色値とプラグインスクリプトのみを含み、キャラクターのイラスト、Live2D モデル、その他のビジュアルアセットは含みません。** 配色は [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) の MIT コードから移植しました。Chobits およびちぃ（Chii）の著作権は CLAMP ならびに権利者に帰属します。

> **カスタムテーマは Kimi Code CLI のターミナル UI（TUI）でのみ有効です。** `kimi web` / デスクトップアプリの「設定 → 外観」には、組み込みの月の明るい面・月の暗い面・システムに従う しかなく、`~/.kimi-code/themes/` は読み込みません。そのため `chii-light` / `chii-dark` は表示されません。ターミナルで `kimi` を起動し、`/theme` から切り替えてください。

## ✨ 機能

- **ニュートラルな暖色パレット**：暖かいクリーム色の下地、暖かいインク色の文字、低彩度のローズ系アクセント。長時間のターミナル作業でも読みやすいコントラストに調整
- **ライト / ダークの 2 テーマ**：`chii-light` と `chii-dark`。それぞれ `base` を `light` / `dark` に設定し、未指定のトークンは対応する組み込みパレットを継承
- **19 個のセマンティックトークン**：文字、枠線、リンク、ユーザーメッセージ、Shell モード、diff など、ターミナル UI の要素をカバー
- **プラグインとして配布**：1 つの `kimi.plugin.json` にテーマ、`SessionStart` Hook、スラッシュコマンド、Skill をまとめて収録
- **自動同期**：セッション開始時にテーマファイルを Kimi のテーマディレクトリへコピー。パスを手動で探す必要はありません
- **ユーザーの編集を上書きしない**：同名ファイルが異なる内容で存在する場合は `<name>.json.new` を書き、元のファイルを残します。リセットには `--force` を使用
- **依存ゼロ**：検証と同期のスクリプトは Node 標準モジュールのみ。ビルド手順も実行時依存もありません
- **検証可能**：`scripts/validate.mjs` がマニフェスト、Hook 設定、トークン名、hex 値をチェック

## 🚀 インストール

Kimi Code CLI が必要です（本リポジトリは **2.5.0** で動作確認済み）。任意のセッションで実行します：

```bash
/plugins install https://github.com/Anime2Real/Chobits-Chii-Kimi
```

インストール後に `/reload` を実行するか、新しいセッションを開始してください。その後：

```text
/theme
```

を開き、次のいずれかを選択します：

- `Custom: chii-light`
- `Custom: chii-dark`

### テーマファイルを手動で導入する

プラグインを使わず配色だけ欲しい場合：

```bash
mkdir -p ~/.kimi-code/themes
cp themes/*.json ~/.kimi-code/themes/
```

`KIMI_CODE_HOME` を設定している場合、コピー先は `$KIMI_CODE_HOME/themes/` になります。

### アンインストール

```bash
/plugins remove chobits-chii
```

アンインストールしてもインストール記録が削除されるだけで、managed コピーとテーマディレクトリ内のファイルは残ります。

## 🎨 使い方

| 方法 | 説明 |
| --- | --- |
| `/theme` | テーマ選択画面を開き、`Custom: chii-light` または `Custom: chii-dark` を選択 |
| `/chobits-chii:theme` | プラグインコマンド：プラグインを特定し、テーマを同期して検証を実行 |
| `/skill:chobits-chii:chobits-chii` | プラグイン Skill を読み込み、適用方法とカスタマイズ方法を確認 |
| `/reload` | プラグインのインストール / 有効化 / 無効化 / 削除後に反映 |
| `/reload-tui` | 現在のテーマファイルを編集した後に `tui.toml` とテーマを再読み込み |
| `tui.toml` | `theme` に `chii-light` または `chii-dark` を設定。次回起動時に反映 |

プラグインの変更には `/reload` または新しいセッションが必要です。`/theme` は開くたびにテーマディレクトリを再スキャンします。Kimi は OS の外観に合わせてライト / ダークを自動切り替えしないため、テーマは手動で選択してください。

## 🔧 仕組み

Kimi Code のプラグインマニフェストには `themes` フィールドがなく、`/theme` はテーマディレクトリだけをスキャンします。プラグインのインストールディレクトリはスキャンしません。そのため本プラグインは、テーマを通常のファイルとして配布し、`SessionStart` Hook で同期します：

```text
kimi.plugin.json
├─ themes/                  ── SessionStart Hook ──▶  $KIMI_CODE_HOME/themes/
│  ├─ chii-light.json                                 （既定：~/.kimi-code/themes/）
│  └─ chii-dark.json
├─ commands/theme.md        ──▶  /chobits-chii:theme
└─ skills/chobits-chii/     ──▶  /skill:chobits-chii:chobits-chii
```

同期のルール：

1. コピー先がない → そのまま書き込む
2. 内容が同じ → スキップし、無駄な書き込みをしない
3. 内容が異なる → `<name>.json.new` を書き、元ファイルは残す
4. `--force` → コピー先を上書き
5. Hook の失敗やタイムアウトはセッションを止めない（fail-open）。タイムアウトは 5 秒

Hook はプラグインが有効な間だけ動作します。プラグインのインストール自体では Hook は実行されません。

## 🧩 配色

2 つのテーマは次の 12 個のトークンを上書きします。残りの 7 個（`success`、`warning`、`error`、`diffAdded`、`diffRemoved`、`diffAddedStrong`、`diffRemovedStrong`）は Kimi の組み込みパレットを継承します：

| トークン | ライト | ダーク | 主な用途 |
| --- | --- | --- | --- |
| `text` | `#3a332c` | `#efe6d8` | 本文、ダイアログ、Markdown 見出し |
| `textStrong` | `#4a4139` | `#fffaf0` | 太字・強調テキスト |
| `textDim` | `#665a4f` | `#c6b6a6` | 補助テキスト、思考、引用 |
| `textMuted` | `#83766a` | `#a4937f` | カウンター、ヒント、リンク URL |
| `primary` | `#a85f75` | `#e0a3b6` | リンク、選択項目、フォーカス、バッジ、スピナー |
| `accent` | `#b0687f` | `#d99aae` | 二次ハイライト、承認プレフィックス、ペイン |
| `border` | `#8a7a68` | `#6b5c4f` | ペイン / エディタの枠線、Markdown 区切り線 |
| `borderFocus` | `#b0687f` | `#d99aae` | フォーカスと承認パネルの枠線 |
| `roleUser` | `#a85f75` | `#e0a3b6` | ユーザーメッセージと Skill 起動名 |
| `shellMode` | `#b0687f` | `#d99aae` | Shell モードのプロンプトとエディタ枠線 |
| `diffGutter` | `#83766a` | `#8a7a68` | diff の行番号欄 |
| `diffMeta` | `#665a4f` | `#a4937f` | diff の hunk ヘッダーとメタ情報 |

Kimi のテーマはターミナル UI のセマンティックな色だけを制御します。**背景色はターミナル側の設定です。** DSH スキンにあった暖かいクリーム色のページ背景、写真ウォール、ノイズテクスチャ、丸ゴシックフォント、選択状態、Live2D マスコットは、Kimi Code のプラグインが Web UI に注入できないため、本リポジトリには含まれていません。

## 🎨 カスタマイズ

テーマディレクトリ内の JSON を直接編集してください。managed プラグインのコピーは編集しないでください：

```bash
$EDITOR ~/.kimi-code/themes/chii-light.json
```

- **6 桁の hex** のみ受け付けます（例：`#a85f75`）。不正な値は黙って無視され、未知のトークンも効果がありません
- 対応するのは上記 19 個のトークンだけです。編集後は `/reload-tui` で現在のテーマを再読み込みしてください
- `base` は `light` または `dark` のままにしてください。そうしないと未指定のトークンが誤ったパレットを継承します
- プラグイン既定の配色に戻すには、`node "$root/hooks/sync-themes.mjs" --force` を実行します。`$root` は通常 `~/.kimi-code/plugins/managed/chobits-chii` です
- リポジトリ側の既定値を変更する場合は `themes/*.json` を編集し、`node scripts/validate.mjs` を実行してから PR を送ってください

## 🛠 開発

```bash
node scripts/validate.mjs                         # マニフェスト、Hook、トークン名、hex 値を検証
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs # リポジトリから手動でテーマを同期
KIMI_PLUGIN_ROOT="$PWD" node hooks/sync-themes.mjs --force # 強制上書き
```

ディレクトリ構成：

```text
kimi.plugin.json          # Kimi Code プラグインマニフェスト
themes/chii-light.json    # ライトテーマ
themes/chii-dark.json     # ダークテーマ
hooks/sync-themes.mjs     # SessionStart 時のテーマ同期、--force 対応
commands/theme.md         # /chobits-chii:theme コマンド
skills/chobits-chii/      # プラグイン Skill
scripts/validate.mjs      # マニフェストとテーマの検証、Node 標準モジュールのみ
docs/palette.svg          # README 用配色プレビュー
LICENSE                   # MIT
NOTICE                    # 配色の出所とキャラクターの権利
```

インストーラーはリポジトリを `$KIMI_CODE_HOME/plugins/managed/chobits-chii/` にコピーします。ソースディレクトリの編集を Kimi に反映するには再インストールが必要です。

## 🧱 互換性と制限

- **TUI のみ**：テーマは Kimi Code CLI のターミナル UI に適用され、`kimi web` に Web スタイルを注入することはありません
- **背景はテーマ対象外**：背景色はターミナルの設定に従います
- **ライト / ダークの自動切り替えなし**：`/theme` または `tui.toml` で手動選択
- **ユーザー単位のインストール**：プラグインはすべてのプロジェクトに適用され、プロジェクト単位のインストールには未対応
- **プラグイン変更にはリロードが必要**：インストール、有効化、無効化、削除後に `/reload` または新しいセッション
- **テーマ変更にはリロードが必要**：現在のテーマを編集した後に `/reload-tui`
- **ソースのホットリロードなし**：実際に動作するのは managed コピーです。ソース編集後は再インストールしてください

## 🗺 ロードマップ

- **v1.0.0（現在）**：2 テーマ、プラグインマニフェスト、SessionStart 同期、コマンド、Skill、検証
- **v1.1**：コントラストとアクセシビリティの点検、高コントラスト / 低彩度バリエーション
- **v1.2**：オプションのデスクトップマスコット連携（Kimi Hooks → [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot)）。TUI 内には入りません
- **今後**：Kimi プラグインマーケットへの掲載、ターミナルテーマへの適応拡大

## 🏠 Anime2Real について

[Anime2Real](https://github.com/Anime2Real) は、「アニメのキャラクター」を実際に動くものにする開発者たちの集まりです。デスクトップマスコット、音声、Live2D、3D、対話モデルまで、素材制作からインストールできる製品まで一貫して手がけ、すべてオープンソースで公開しています。ちぃは私たちの最初のキャラクターで、このテーマは彼女が Kimi Code CLI の中に住む場所のひとつです。

- 組織ページ：[github.com/Anime2Real](https://github.com/Anime2Real)
- ちぃをデスクトップで動かしたい：[Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot) / [配布ページ](https://anime2real.github.io/Chobits-Chii-Mascot-Release/)
- 声をあげたい：[Chobits-Chii-TTS](https://github.com/Anime2Real/Chobits-Chii-TTS) · [Chobits-Chii-ASR](https://github.com/Anime2Real/Chobits-Chii-ASR)
- モデルの作り方を見たい：[Chobits-Chii-Live2D](https://github.com/Anime2Real/Chobits-Chii-Live2D)
- 参加したい：各リポジトリの issue は常に開いています。アイデア、不具合報告、PR を歓迎します。Star を付けていただけると、より多くの人に見つけてもらえます

## 🔗 ちぃファミリー

| プロジェクト | 説明 |
| --- | --- |
| [Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) | DeepSeek Harness Web UI 向けちぃ柄スキンプラグイン（本リポジトリの配色元） |
| [Chobits-Chii-Mascot](https://github.com/Anime2Real/Chobits-Chii-Mascot) | デスクトップマスコットクライアント（Electron + Live2D） |
| [Chobits-Chii-Mascot-Release](https://github.com/Anime2Real/Chobits-Chii-Mascot-Release) | デスクトップマスコットの公開配布チャンネルと[製品ページ](https://anime2real.github.io/Chobits-Chii-Mascot-Release/) |
| [Chobits-Chii-TTS](https://github.com/Anime2Real/Chobits-Chii-TTS) | ちぃ音声合成モデル |
| [Chobits-Chii-ASR](https://github.com/Anime2Real/Chobits-Chii-ASR) | ちぃ音声認識サービス |
| [Chobits-Chii-LLM](https://github.com/Anime2Real/Chobits-Chii-LLM) | ちぃ日本語対話 LLM |
| [Chobits-Chii-Live2D](https://github.com/Anime2Real/Chobits-Chii-Live2D) | ちぃの Live2D モデルとモーションアセット |

## 📄 ライセンス

**コードとテーマ JSON は [MIT](./LICENSE) で公開しています。本リポジトリにキャラクターのアセットは含まれません。**

- **コードとテーマ**：`kimi.plugin.json`、`themes/`、`hooks/`、`commands/`、`skills/`、`scripts/` は MIT
- **配色の出所**：[Chobits-Chii-DSH](https://github.com/Anime2Real/Chobits-Chii-DSH) の MIT コードから色を移植しています。同プロジェクトのイラスト、Live2D モデル、その他のアセットは本リポジトリにコピーしていません
- **キャラクター形象**：ちぃ（Chii）と「ちょびっツ」の著作権は CLAMP ならびに権利者に帰属します。Anime2Real はこれらの権利を主張せず、許諾することもできません
- **サードパーティランタイムなし**：本リポジトリには Live2D Cubism Core、pixi などの実行時ライブラリは含まれていません

詳細は [LICENSE](./LICENSE) と [NOTICE](./NOTICE) をご覧ください。
