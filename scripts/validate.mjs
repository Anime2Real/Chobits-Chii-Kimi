#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const ALLOWED_TOKENS = new Set([
  'primary',
  'accent',
  'text',
  'textStrong',
  'textDim',
  'textMuted',
  'border',
  'borderFocus',
  'success',
  'warning',
  'error',
  'diffAdded',
  'diffRemoved',
  'diffAddedStrong',
  'diffRemovedStrong',
  'diffGutter',
  'diffMeta',
  'roleUser',
  'shellMode'
])

const ALLOWED_EVENTS = new Set([
  'UserPromptSubmit',
  'UserPromptQueued',
  'PreToolUse',
  'Stop',
  'TurnStarted',
  'PostToolUse',
  'PostToolUseFailure',
  'PermissionRequest',
  'PermissionResult',
  'SessionStart',
  'SessionEnd',
  'SessionHeartbeat',
  'SubagentStart',
  'SubagentStop',
  'TaskStarted',
  'StopFailure',
  'Interrupt',
  'PreCompact',
  'PostCompact',
  'Notification'
])

const NAME_RE = /^[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)*(@[A-Za-z0-9_-]+)?$/
const HEX_RE = /^#[0-9a-fA-F]{6}$/
const HOOK_KEYS = new Set(['event', 'matcher', 'command', 'timeout'])
const INTERFACE_KEYS = new Set([
  'displayName',
  'shortDescription',
  'longDescription',
  'developerName',
  'websiteURL'
])

const errors = []
const warnings = []

function fail(message) {
  errors.push(message)
}

function warn(message) {
  warnings.push(message)
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch (error) {
    fail(`${path}: ${error instanceof Error ? error.message : String(error)}`)
    return undefined
  }
}

function checkPath(value, label) {
  if (value === undefined) return
  const paths = Array.isArray(value) ? value : [value]
  for (const path of paths) {
    if (typeof path !== 'string') {
      fail(`${label}: path must be a string or an array of strings`)
      continue
    }
    if (!path.startsWith('./')) fail(`${label}: path must start with "./" (${path})`)
    if (!existsSync(join(root, path))) fail(`${label}: path does not exist (${path})`)
  }
}

function validateManifest() {
  const manifest = readJson(join(root, 'kimi.plugin.json'))
  if (!manifest) return

  if (typeof manifest.name !== 'string' || !NAME_RE.test(manifest.name)) {
    fail('kimi.plugin.json: "name" is missing or does not match the plugin id pattern')
  }
  if (typeof manifest.version !== 'string' || !manifest.version) {
    fail('kimi.plugin.json: "version" must be a non-empty string')
  }
  if (typeof manifest.description !== 'string' || !manifest.description) {
    fail('kimi.plugin.json: "description" must be a non-empty string')
  }

  if (manifest.interface !== undefined) {
    if (typeof manifest.interface !== 'object' || manifest.interface === null) {
      fail('kimi.plugin.json: "interface" must be an object')
    } else {
      for (const key of Object.keys(manifest.interface)) {
        if (!INTERFACE_KEYS.has(key)) warn(`kimi.plugin.json: unknown interface field "${key}"`)
      }
    }
  }

  checkPath(manifest.skills, 'kimi.plugin.json: skills')
  checkPath(manifest.agents, 'kimi.plugin.json: agents')
  checkPath(manifest.commands, 'kimi.plugin.json: commands')

  if (manifest.hooks !== undefined) {
    if (!Array.isArray(manifest.hooks)) {
      fail('kimi.plugin.json: "hooks" must be an array')
    } else {
      manifest.hooks.forEach((hook, index) => {
        const label = `kimi.plugin.json: hooks[${index}]`
        if (typeof hook !== 'object' || hook === null) {
          fail(`${label} must be an object`)
          return
        }
        for (const key of Object.keys(hook)) {
          if (!HOOK_KEYS.has(key)) fail(`${label}: unsupported field "${key}"`)
        }
        if (!ALLOWED_EVENTS.has(hook.event)) fail(`${label}: unknown event "${hook.event}"`)
        if (typeof hook.command !== 'string' || !hook.command) fail(`${label}: "command" must be a non-empty string`)
        if (hook.matcher !== undefined && typeof hook.matcher !== 'string') fail(`${label}: "matcher" must be a string`)
        if (hook.timeout !== undefined && (!Number.isInteger(hook.timeout) || hook.timeout < 1 || hook.timeout > 600)) {
          fail(`${label}: "timeout" must be an integer between 1 and 600`)
        }
      })
    }
  }
}

function validateThemes() {
  const themesDir = join(root, 'themes')
  if (!existsSync(themesDir)) {
    fail('themes/: directory is missing')
    return
  }

  const files = readdirSync(themesDir).filter((file) => file.endsWith('.json')).sort()
  if (files.length === 0) fail('themes/: no .json theme files found')

  const tokenSets = new Map()

  for (const file of files) {
    const path = join(themesDir, file)
    const theme = readJson(path)
    if (!theme) continue

    const label = `themes/${file}`
    if (theme.name !== basename(file, '.json')) {
      fail(`${label}: "name" must match the filename (expected "${basename(file, '.json')}")`)
    }
    if (theme.base !== 'light' && theme.base !== 'dark') {
      fail(`${label}: "base" must be "light" or "dark"`)
    }
    if (typeof theme.colors !== 'object' || theme.colors === null || Array.isArray(theme.colors)) {
      fail(`${label}: "colors" must be an object`)
      continue
    }

    const keys = new Set()
    for (const [token, value] of Object.entries(theme.colors)) {
      keys.add(token)
      if (!ALLOWED_TOKENS.has(token)) fail(`${label}: unknown color token "${token}"`)
      if (typeof value !== 'string' || !HEX_RE.test(value)) {
        fail(`${label}: "${token}" must be a 6-digit hex color (got ${JSON.stringify(value)})`)
      }
    }

    if (file === 'chii-light.json' && theme.base !== 'light') fail(`${label}: expected base "light"`)
    if (file === 'chii-dark.json' && theme.base !== 'dark') fail(`${label}: expected base "dark"`)

    tokenSets.set(file, keys)
  }

  const entries = [...tokenSets.entries()]
  if (entries.length > 1) {
    const [, reference] = entries[0]
    for (const [file, keys] of entries.slice(1)) {
      const missing = [...reference].filter((key) => !keys.has(key))
      const extra = [...keys].filter((key) => !reference.has(key))
      if (missing.length || extra.length) {
        warn(`themes/${file}: token set differs from themes/${entries[0][0]} (missing: ${missing.join(', ') || '-'}; extra: ${extra.join(', ') || '-'})`)
      }
    }
  }
}

validateManifest()
validateThemes()

if (warnings.length) {
  for (const message of warnings) console.warn(`warning: ${message}`)
}

if (errors.length) {
  for (const message of errors) console.error(`error: ${message}`)
  console.error(`\nValidation failed with ${errors.length} error(s).`)
  process.exitCode = 1
} else {
  console.log('Validation passed.')
}
