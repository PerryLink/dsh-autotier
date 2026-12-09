/**
 * The low-confidence judge: a cheap model classifies intent only. It is called
 * when the deterministic layer's confidence falls below `intent.ruleThreshold`,
 * never on cooldown, and never while the previous calls are failing — the
 * classifier's own verdict is always the fallback.
 *
 * @module dsh-autotier/judge
 */

import type { Context } from '@deepseek-ai/cordis'
import {
  BlockAssembler,
  boundContextSummary,
  createUserMessage,
  ReasoningEffortId,
  type ContextFormed,
  type GenerateOptions,
} from '@deepseek-ai/dsh-llm'
import type { ResolvedConfig } from './config.ts'
import type { Scenario, TierId } from './types.ts'
import { RoutePreflight } from './preflight.ts'

/**
 * This plugin's own message-source kind.
 *
 * The harness has no shared catch-all `plugin` kind: `MessageSourceMap` is a
 * merge-extensible sum type, each producer declares its own `kind` in its own
 * module, and the session format's physical-row admission rejects the retired
 * `kind === 'plugin'` wrapper outright (`session-format-v3-to-v4`
 * `assertV4SourceRowAdmission`, which nothing at runtime can bypass).
 */
declare module '@deepseek-ai/dsh-llm' {
  interface MessageSourceMap {
    'dsh-autotier': { kind: 'dsh-autotier' } & ContextFormed
  }
}

/** The label vocabulary the judge is asked to choose from. */
export const JUDGE_LABELS: readonly { readonly label: string; readonly scenario: Scenario }[] = [
  { label: 'coding', scenario: 'coding' },
  { label: 'review', scenario: 'review' },
  { label: 'planning', scenario: 'planning' },
  { label: 'retrieval', scenario: 'retrieval' },
  { label: 'batch', scenario: 'batch' },
  { label: 'daily', scenario: 'daily' },
  { label: 'longText', scenario: 'longText' },
  { label: 'multimodal', scenario: 'multimodal' },
]

/** Which tier a judged scenario lands on. */
const LABEL_TIER: Record<Scenario, TierId> = {
  coding: 'cheap',
  review: 'strong',
  planning: 'strong',
  retrieval: 'cheap',
  batch: 'cheap',
  daily: 'cheap',
  longText: 'strong',
  multimodal: 'strong',
}

/** The judge's answer. */
export interface JudgeOutcome {
  /** Whether the call produced a usable label. */
  readonly ok: boolean
  readonly scenario: Scenario | undefined
  readonly tier: TierId | undefined
  /** Short diagnostic; safe for logs (no prompt text). */
  readonly detail: string
}

/** The route the judge call uses. */
export interface JudgeRoute {
  readonly provider: string
  readonly model: string
}

/**
 * Resolve the judge route: the configured model, else the first catalog model
 * whose id contains `flash` on the cheap tier's provider.
 * @param ctx - the plugin context (reads `ctx.llm`).
 * @param config - the resolved configuration.
 * @returns the route, or undefined when no candidate exists.
 */
export async function resolveJudgeRoute(ctx: Context, config: ResolvedConfig): Promise<JudgeRoute | undefined> {
  const provider = config.tiers.cheap.provider
  if (config.intent.judge.model !== '') {
    return { provider, model: config.intent.judge.model }
  }
  try {
    const models = await ctx.llm.listModels(provider)
    const flash = models.find(model => model.id.toLowerCase().includes('flash'))
    if (flash !== undefined) return { provider, model: flash.id }
    const first = models[0]
    return first === undefined ? undefined : { provider, model: first.id }
  } catch {
    return undefined
  }
}

/** Extract the first label that appears in the judge's answer. */
export function parseJudgeLabel(answer: string): Scenario | undefined {
  const text = answer.trim().toLowerCase()
  if (text === '') return undefined
  for (const entry of JUDGE_LABELS) {
    const label = entry.label.toLowerCase()
    if (new RegExp(`(^|[^a-z])${label}([^a-z]|$)`, 'u').test(text)) return entry.scenario
  }
  return undefined
}

/**
 * Run one judge call.
 *
 * The judge is an auxiliary classifier, not a reasoning task: it pins its own
 * `intent.judge.effort` (default `off`) so the label budget and timeout are
 * spent on the answer instead of a chain of thought. This call is deliberately
 * outside the effort-first escalation ladder in `tiers.ts` — that ladder
 * rewrites agent requests only, so a cheap tier escalated to `high`/`max` never
 * turns the judge's thinking back on. `temperature` is not sent either: thinking
 * mode silently ignores it, and the judge request must not depend on a knob
 * whose effect changes with the model family. `intent.judge.temperature` stays
 * accepted for config compatibility only.
 *
 * @param ctx - the plugin context (reads `ctx.llm`).
 * @param config - the resolved configuration.
 * @param text - the newest user message text.
 * @param signal - the turn's abort signal; the judge adds its own timeout.
 * @param preflight - the router's shared route pre-flight; when omitted, a
 *   local one is created so the judge still consults the live adapter before
 *   sending `reasoningEffort`.
 * @returns the outcome; a failure is reported, never thrown.
 */
export async function runJudge(
  ctx: Context,
  config: ResolvedConfig,
  text: string,
  signal: AbortSignal,
  preflight?: RoutePreflight,
): Promise<JudgeOutcome> {
  const route = await resolveJudgeRoute(ctx, config)
  if (route === undefined) return { ok: false, scenario: undefined, tier: undefined, detail: 'no judge model available' }
  // The same pre-flight the tier landings use: a reasoning-only gateway that
  // never declared an effort vocabulary must not receive `reasoningEffort`
  // (issue #11: `off` came back as HTTP 400 and the judge returned no label).
  const checker = preflight ?? new RoutePreflight({ ctx, onDegrade: () => {} })
  const effort = await checker.effortFor(route.provider, route.model, config.intent.judge.effort)
  const labels = JUDGE_LABELS.map(entry => entry.label).join(', ')
  const prompt = [
    'Classify the user request into exactly one label.',
    `Labels: ${labels}`,
    'Reply with the label only, no punctuation or explanation.',
    '',
    `Request: ${text.slice(0, 2_000)}`,
  ].join('\n')
  const timeout = AbortSignal.timeout(config.intent.judge.timeoutMs)
  const fused = AbortSignal.any([signal, timeout])
  const options: GenerateOptions = {
    provider: route.provider,
    model: route.model,
    messages: [createUserMessage({
      content: [{ type: 'text', text: prompt }],
      // A producer-owned kind with a `notice` form: the one-line account is
      // committed to the durable log, so a reader can tell why an extra model
      // call happened without expanding the row.
      source: {
        kind: 'dsh-autotier',
        form: 'notice',
        summary: boundContextSummary(`autotier judge: classify intent (${route.provider}/${route.model})`),
      },
    })],
    maxTokens: config.intent.judge.maxTokens,
    // Thinking off: on the DeepSeek line thinking mode defaults to enabled at
    // `high` effort, so a 16-token budget would be consumed by the reasoning
    // tokens before the label arrives (usually surfacing as a 2s timeout).
    // The field is omitted entirely when the model did not declare the effort.
    ...(effort === undefined ? {} : { reasoningEffort: ReasoningEffortId(effort) }),
    signal: fused,
  }
  const assembler = new BlockAssembler()
  try {
    for await (const chunk of ctx.llm.stream(options)) assembler.push(chunk)
  } catch (error) {
    return {
      ok: false,
      scenario: undefined,
      tier: undefined,
      detail: timeout.aborted ? 'judge timed out' : `judge failed: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
  const finish = assembler.finish
  if (finish.kind === 'error' || finish.kind === 'aborted') {
    return { ok: false, scenario: undefined, tier: undefined, detail: `judge stream ended with ${finish.kind}` }
  }
  const answer = assembler.blocks()
    .filter((block): block is Extract<ReturnType<BlockAssembler['blocks']>[number], { type: 'text' }> => block.type === 'text')
    .map(block => block.text)
    .join(' ')
  const scenario = parseJudgeLabel(answer)
  if (scenario === undefined) {
    return { ok: false, scenario: undefined, tier: undefined, detail: 'judge answer carried no known label' }
  }
  return { ok: true, scenario, tier: LABEL_TIER[scenario], detail: `judge chose ${scenario}` }
}
