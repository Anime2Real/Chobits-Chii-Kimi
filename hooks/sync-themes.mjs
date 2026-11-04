#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const pluginRoot = process.env.KIMI_PLUGIN_ROOT || process.cwd()
const sourceDir = join(pluginRoot, 'themes')
const themeDir = join(process.env.KIMI_CODE_HOME || join(homedir(), '.kimi-code'), 'themes')
const force = process.argv.includes('--force')

function sync() {
  if (!existsSync(sourceDir)) {
    console.error(`[chobits-chii] theme source not found: ${sourceDir}`)
    return
  }

  mkdirSync(themeDir, { recursive: true })

  const installed = []
  const conflicts = []
  let unchanged = 0

  for (const name of readdirSync(sourceDir)) {
    if (!name.endsWith('.json')) continue

    const source = readFileSync(join(sourceDir, name))
    const target = join(themeDir, name)

    if (!existsSync(target) || force) {
      writeFileSync(target, source)
      installed.push(name)
      continue
    }

    const existing = readFileSync(target)
    if (existing.equals(source)) {
      unchanged += 1
      continue
    }

    const next = `${target}.new`
    if (!existsSync(next) || !readFileSync(next).equals(source)) {
      writeFileSync(next, source)
    }
    conflicts.push(name)
  }

  if (installed.length) console.log(`[chobits-chii] installed: ${installed.join(', ')}`)
  if (conflicts.length) console.log(`[chobits-chii] kept existing, wrote .new: ${conflicts.join(', ')}`)
  if (!installed.length && !conflicts.length) {
    console.log(`[chobits-chii] themes already up to date (${unchanged} file(s))`)
  }
}

try {
  sync()
} catch (error) {
  console.error(`[chobits-chii] sync failed: ${error instanceof Error ? error.message : String(error)}`)
}
