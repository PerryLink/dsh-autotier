import { describe, expect, it } from 'vitest'
import { createHarness } from './harness.ts'
import { createSession } from './create-session.ts'

describe('DSH 0.4.0 agent/request-finish compatibility', () => {
  it('switches to the fallback chain when agent/request-finish reports a failure', async () => {
    const harness = await createHarness({
      tiers: {
        cheap: {
          provider: 'deepseek-official',
          model: 'deepseek-chat',
          effort: 'low',
          fallback: [{ provider: 'backup-provider', model: 'backup-chat' }],
        },
        strong: {
          provider: 'deepseek-official',
          model: 'deepseek-reasoner',
          effort: 'high',
          fallback: [],
        },
      },
    })
    try {
      const session = createSession(harness.ctx, 'session-req-finish-040')
      let selection: { provider?: string; model?: string; reasoningEffort?: string } | undefined
      const agent = {
        id: session.id,
        session,
        model: {
          current: () => ({ provider: 'deepseek-official', model: 'deepseek-chat', reasoningEffort: 'low' }),
          select: (value: { provider?: string; model?: string; reasoningEffort?: string }) => { selection = value },
        },
      }
      const waterfall = harness.ctx.waterfall as unknown as (
        name: string,
        payload: Record<string, unknown>,
        next: () => Promise<undefined>,
      ) => Promise<unknown>
      await waterfall.call(harness.ctx, 'agent/request-finish', {
        agent,
        provider: 'deepseek-official',
        failure: { code: 'INVALID_CREDENTIAL', status: 401 },
      }, async () => undefined)
      expect(selection).toMatchObject({
        provider: 'backup-provider',
        model: 'backup-chat',
        reasoningEffort: 'low',
      })
    } finally {
      await harness.dispose()
    }
  })
})
