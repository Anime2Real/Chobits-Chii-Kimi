---
description: 检查并同步 Chobits Chii 主题文件
---

用户请求：$ARGUMENTS

Chobits Chii 主题文件由本插件提供。请按以下步骤处理：

1. 定位插件根目录。默认是 `${KIMI_CODE_HOME:-$HOME/.kimi-code}/plugins/managed/chobits-chii`；如果不存在，用 `find "${KIMI_CODE_HOME:-$HOME/.kimi-code}/plugins/managed" -maxdepth 1 -type d -name chobits-chii` 查找。
2. 运行 `node "$root/hooks/sync-themes.mjs"`，把 `chii-light.json` 和 `chii-dark.json` 同步到 `${KIMI_CODE_HOME:-$HOME/.kimi-code}/themes/`。
3. 运行 `node "$root/scripts/validate.mjs"` 做一次校验。
4. 告诉用户输入 `/theme`，选择 `Custom: chii-light` 或 `Custom: chii-dark`。如果用户已经切换过同名主题，提醒用 `/reload-tui` 重新读取。
5. 如果同步输出里有 `.new` 文件，说明用户已有自定义版本，不要覆盖，提示用户手动合并。
6. 不要声称已经替用户切换了主题；主题选择必须在 `/theme` 面板里完成。
