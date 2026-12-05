/**
 * Real Loader composition + built-artifact suite (community five-layer model,
 * layer 4). An independent process mounts the vendored Loader over a cordis.yml
 * with the real host service rows (session, system prompt, tools, commands,
 * llm, settings) plus the plugin row, proving module unwrapping, inject
 * resolution, and config schema application against the BUILT artifact.
 *
 * The settings row is provided by the runner rather than composed from a
 * package: the host's settings service is `SettingsForms`, which projects
 * Config schemas into Plugins-page forms and itself injects `configEditor` and
 * `profileContext` from the launcher.
 *
 * @module dsh-autotier/tests/composition.spec
 */

import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const runner = join(repositoryRoot, 'scripts', 'loader-runner.mjs')
const builtEntry = join(repositoryRoot, 'lib', 'index.js')
const temporaryRoot = mkdtempSync(join(tmpdir(), 'dsh-autotier-loader-'))

/**
 * One cordis.yml: the real host service rows, then the plugin row with config.
 *
 * The plugin keeps `settings` as a hard inject, and the real `SettingsForms`
 * service itself injects `configEditor` and `profileContext`, which the Loader
 * runner does not compose. The row is therefore named for what the composition
 * must prove — the plugin resolving its injects and applying its row config —
 * and the runner provides the settings service directly.
 *
 * @param configLines - plugin config lines, already indented by the caller.
 */
function configFor(configLines: string[] = []): string {
  return [
    "- id: session",
    "  name: '@deepseek-ai/dsh-session-store'",
    "- id: session-data-persisted",
    "  name: '@deepseek-ai/dsh-session-data-persisted'",
    "- name: '@deepseek-ai/dsh-session-projection'",
    "- name: '@deepseek-ai/dsh-system-prompt'",
    "- name: '@deepseek-ai/dsh-tools'",
    // 0.2.2: batch execution lives behind a pluggable executor, so the composed
    // profile must carry the executor row or every dispatch would find no provider.
    "- name: '@deepseek-ai/dsh-tool-registry-native'",
    "- name: '@deepseek-ai/dsh-commands'",
    "- name: '@deepseek-ai/dsh-llm'",
    `- name: ${JSON.stringify(pathToFileURL(builtEntry).href)}`,
    ...(configLines.length > 0 ? ['  config:', ...configLines.map(line => `    ${line}`)] : []),
    '',
  ].join('\n')
}

function run(command: string, args: string[], cwd: string, shell = false, timeout = 120_000) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env },
    timeout,
    shell,
  })
  if (result.error !== undefined) throw result.error
  return { status: result.status, stdout: result.stdout, stderr: result.stderr }
}

beforeAll(() => {
  const build = run('pnpm', ['run', 'build'], repositoryRoot, process.platform === 'win32')
  if (build.status !== 0) {
    throw new Error(`pnpm run build failed (${String(build.status)})\nstdout:\n${build.stdout}\nstderr:\n${build.stderr}`)
  }
}, 240_000)

afterAll(() => {
  rmSync(temporaryRoot, { recursive: true, force: true })
})

describe('real Loader composition', () => {
  it('mounts the autotier service and applies the routing mode through the Loader', () => {
    const configPath = join(temporaryRoot, 'valid.yml')
    writeFileSync(configPath, configFor(['routingMode: cheap']))
    const evidence = run(process.execPath, [runner, configPath], repositoryRoot)
    expect(evidence.status, `stdout:\n${evidence.stdout}\nstderr:\n${evidence.stderr}`).toBe(0)
    expect(evidence.stdout).toMatch(/DSH_LOADER_RESULT/u)
    const marker = evidence.stdout.match(/DSH_LOADER_RESULT (.+)$/mu)
    const result = JSON.parse(marker![1]!) as { mode: string; strong: string; cheap: string }
    expect(result.mode).toBe('cheap')
    expect(result.strong).toBe('deepseek-v4-pro')
    expect(result.cheap).toBe('deepseek-flash')
  })

  it('rejects an effort outside the adapter vocabulary through the Loader schema', () => {
    const configPath = join(temporaryRoot, 'invalid-effort.yml')
    writeFileSync(configPath, configFor([
      'tiers:',
      '  strong:',
      '    effort: medium',
    ]))
    const evidence = run(process.execPath, [runner, configPath], repositoryRoot)
    expect(evidence.status, `invalid config unexpectedly mounted:\n${evidence.stderr}`).not.toBe(0)
  })

  it('rejects a strong/cheap collision through the cross-field judge', () => {
    const configPath = join(temporaryRoot, 'invalid-collision.yml')
    writeFileSync(configPath, configFor([
      'tiers:',
      '  cheap:',
      '    provider: deepseek-official',
      '    model: deepseek-v4-pro',
      '    effort: high',
      '    followSession: false',
    ]))
    const evidence = run(process.execPath, [runner, configPath], repositoryRoot)
    expect(evidence.status, `invalid config unexpectedly mounted:\n${evidence.stderr}`).not.toBe(0)
  })
})
