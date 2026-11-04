---
name: chobits-chii
description: Apply, verify, or customize the Chobits Chii theme (chii-light / chii-dark) in Kimi Code CLI.
---

# Chobits Chii theme

The plugin ships two Kimi Code CLI themes in `themes/`:

- `chii-light.json` — warm cream, warm ink, muted rose accents
- `chii-dark.json` — warm dark version

## Apply

1. Ensure the theme files exist in `${KIMI_CODE_HOME:-$HOME/.kimi-code}/themes/`.
2. If missing, locate the managed plugin directory under `${KIMI_CODE_HOME:-$HOME/.kimi-code}/plugins/managed/chobits-chii` and run `node hooks/sync-themes.mjs`.
3. The user selects the active theme with `/theme` → `Custom: chii-light` or `Custom: chii-dark`.
4. To reload an already-active theme after editing, use `/reload-tui`.

## Customize

- Edit the JSON files in the theme directory, not the managed plugin copy.
- Kimi themes accept only 6-digit hex colors; invalid values are silently ignored.
- Only the 19 built-in tokens can be overridden; background colors are controlled by the terminal.
- Keep `base` set to `light` or `dark` so unspecified tokens fall back to the right palette.

## Verify

From the plugin root, run `node scripts/validate.mjs`.
