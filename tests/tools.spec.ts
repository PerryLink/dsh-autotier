/**
 * Tool three-interface suite: for both registered tools, the parameter schema
 * accepts what it should and rejects what it should not, the canonical value
 * matches the declared output schema, and the rendered content blocks are the
 * model-facing text. Runs over the REAL ToolRuntime so the registry's own
 * validation and materialization are exercised.
 * @module dsh-autotier/tests/tools.spec
 */

import { Context } from '@deepseek-ai/cordis'
import type { Agent } from '@deepseek-ai/dsh-agent'
import { MemorySessionDataService } from '@deepseek-ai/dsh-agent-loop-testkit'
import CommandRuntime from '@deepseek-ai/dsh-commands'
import SessionStore from '@deepseek-ai/dsh-session-store'
import { createSession } from './create-session.ts'
import SessionProjectionRegistry from '@deepseek-ai/dsh-session-projection'
import SystemPrompt from '@deepseek-ai/dsh-system-prompt'
import * as NativeToolRegistry from '@deepseek-ai/dsh-tool-registry-native'
import ToolRuntime, { type ToolExecutionResult } from '@deepseek-ai/dsh-tools'
import { describe, expect, it } from 'vitest'
import * as plugin from '../src/index.ts'
import { MemorySettings } from './harness.ts'

/** Mount the plugin over the real tool runtime and create one agent. */
async function mount() {
  const ctx = new Context()
  await ctx.plugin(SessionStore)
  await ctx.plugin(MemorySessionDataService)
  await ctx.plugin(SessionProjectionRegistry)
  await ctx.plugin(SystemPrompt)
  await ctx.plugin(ToolRuntime)
  // 0.2.2: batch execution lives behind a pluggable executor.
  await ctx.plugin(NativeToolRegistry)
  await ctx.plugin(CommandRuntime)
  await ctx.plugin(MemorySettings)
  ctx.provide('llm', {} as never)
  const fiber = await ctx.plugin(plugin as unknown as import('@deepseek-ai/cordis').Plugin, {})
  const session = createSession(ctx, `tools-${String(Math.random()).slice(2, 8)}`)
  const agent = { session, ctx } as unknown as Agent
  return {
    ctx,
    agent,
    fiber,
    // 0.2.2: one call per batch, projected back to the flat result shape.
    run: async (name: string, args: unknown): Promise<ToolExecutionResult> => {
      const batch = await ctx.tools.execute({
        calls: [{
          type: 'tool-call',
          id: `call-${String(Math.random()).slice(2, 8)}` as never,
          name,
          arguments: JSON.stringify(args),
        }],
        agent,
        signal: new AbortController().signal,
      })
      return batch.results[0]!.result
    },
    async dispose() {
      await ctx.fiber.dispose()
    },
  }
}

describe('tier_status tool', () => {
  it('registers both tools on the plugin fiber', async () => {
    const harness = await mount()
    try {
      const names = harness.ctx.tools.getAll(harness.agent).map(schema => schema.name)
      expect(names).toContain('tier_status')
      expect(names).toContain('tier_route')
    } finally {
      await harness.dispose()
    }
  })

  it('returns the canonical status value and renders it as text', async () => {
    const harness = await mount()
    try {
      const result = await harness.run('tier_status', {})
      expect(result.isError).toBe(false)
      const value = result.value as Record<string, unknown>
      expect(value.mode).toBe('auto')
      expect(value.strong).toBe('deepseek-official/deepseek-v4-pro@high')
      expect(value.cheap).toBe('deepseek-official/deepseek-flash')
      expect(value.vision).toBe('deepseek-official/deepseek-flash')
      expect(value.guardEnabled).toBe(true)
      expect(value.appliedTier).toBe('')
      expect(value.escalated).toBe(false)
      expect(value.planActive).toBe(false)
      expect(value.guardDenials).toBe(0)
      const text = result.content[0]
      expect(text?.type).toBe('text')
      expect(text?.type === 'text' ? text.text : '').toContain('"mode": "auto"')
    } finally {
      await harness.dispose()
    }
  })

  it('rejects a wrong-typed argument through the registry schema', async () => {
    const harness = await mount()
    try {
      const result = await harness.run('tier_route', { text: 42 })
      expect(result.isError).toBe(true)
    } finally {
      await harness.dispose()
    }
  })
})

describe('tier_route tool', () => {
  it('dry-runs the classifier and returns the declared shape', async () => {
    const harness = await mount()
    try {
      const result = await harness.run('tier_route', { text: 'Plan the migration of the storage layer end to end' })
      expect(result.isError).toBe(false)
      const value = result.value as Record<string, unknown>
      expect(value.tier).toBe('strong')
      expect(value.scenario).toBe('planning')
      expect(typeof value.confidence).toBe('number')
      expect(value.fingerprint).toMatch(/^planning\|[0-3]\|[0-2]$/u)
      const text = result.content[0]
      expect(text?.type).toBe('text')
      expect(text?.type === 'text' ? text.text : '').toContain('"tier": "strong"')
    } finally {
      await harness.dispose()
    }
  })

  it('rejects a missing required argument', async () => {
    const harness = await mount()
    try {
      const result = await harness.run('tier_route', {})
      expect(result.isError).toBe(true)
      expect(JSON.stringify(result.content)).toContain('text')
    } finally {
      await harness.dispose()
    }
  })

  it('removes both tools with the plugin fiber', async () => {
    const harness = await mount()
    try {
      await harness.fiber.dispose()
      const names = harness.ctx.tools.getAll(harness.agent).map(schema => schema.name)
      expect(names).not.toContain('tier_status')
      expect(names).not.toContain('tier_route')
      expect(harness.ctx.commands.list(harness.agent).find(entry => entry.name === 'tier')).toBeUndefined()
    } finally {
      await harness.dispose()
    }
  })
})
