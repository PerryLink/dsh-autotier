<div align="center">

  <img src="https://raw.githubusercontent.com/PerryLink/dsh-autotier/main/docs/assets/dsh-autotier-hero-real.png" width="100%" alt="Real DSH Web UI screenshot: the AutoTier page dsh-autotier registers on the Plugins page (routing mode, tier landings, session state, model catalog)">

# dsh-autotier

Current version `0.3.1`.

**Automatic model-tier routing for DeepSeek Harness: one user instruction enters, one tier decision comes out — no manual model switching.**

Pick the right model tier per task automatically instead of switching models by hand.

Last verified on DeepSeek Harness `dsh-v0.4.0-alpha.1` (2026-12-24).

[简体中文](README.md) · [English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [हिन्दी](README.hi.md)

> 🧊 **FROZEN — 2026-10-31. Maintenance mode.** No new features; security and dependency fixes only.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.0%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibility)
[![npm](https://img.shields.io/npm/v/dsh-autotier?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-autotier)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-autotier/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-autotier/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E=24-339933?style=flat-square&labelColor=2B3245)](#compatibility)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-autotier?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-autotier/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-autotier?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-autotier)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-autotier?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-autotier?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-autotier/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-autotier)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-autotier)

```sh
dsh plugin --profile <name> add dsh-autotier
```

</div>

*Real DSH Web UI screenshot: the AutoTier page dsh-autotier registers on the Plugins page (routing mode, tier landings, live session state and the model catalog; 1440×900, dsh-v0.3.0-rc.1, captured 2026-12-13).*

<sub>Community plugin, not affiliated with DeepSeek. Canonical repository: <https://github.com/PerryLink/dsh-autotier> (Gitee is a mirror).</sub>

<!-- automd:npm-downloads -->
> npm total downloads: **13,101** (2026-09-09 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-09-09:2026-12-21/dsh-autotier); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Maintenance status: 🧊 FROZEN

Frozen on 2026-10-31 in maintenance mode. The package stays installable; only security and dependency fixes are planned.

```sh
dsh plugin --profile <name> add dsh-autotier
```

Automatic model-tier routing for DeepSeek Harness: one user instruction enters,
one tier decision comes out — no manual model switching.

[![Gitee](https://img.shields.io/badge/Gitee-mirror-c71d23?logo=gitee)](https://gitee.com/perrylink/dsh-autotier)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-autotier/badge)](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-autotier)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)
[![dsh-doctor](https://raw.githubusercontent.com/PerryLink/dsh-plugin-doctor/main/badges/PerryLink__dsh-autotier.svg)](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章)
[![DSH Market](https://raw.githubusercontent.com/2BingLing/dsh-market/master/assets/readme/badge-listed-en.svg)](https://dsh.market/)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.0.0-brightgreen.svg)](#)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-autotier/ci.yml?branch=main&label=CI)](https://github.com/PerryLink/dsh-autotier/actions)
[![Version](https://img.shields.io/github/v/tag/PerryLink/dsh-autotier?label=version)](https://github.com/PerryLink/dsh-autotier/releases)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-autotier?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-autotier?ref=badge)

Complex intent (architecture, planning, debugging, multi-step engineering) is
planned on the **strong** tier and then implemented on the **cheap** tier.
Simple intent (questions, retrieval, batch chores, daily work) is designed and
implemented on the **cheap** tier directly. While the cheap tier executes,
high-risk tool calls are denied by a deterministic guard, and repeated failures
escalate to the strong tier with a TTL fallback.

- **Official repository**: <https://github.com/PerryLink/dsh-autotier>
- **npm**: `dsh-autotier` (bare, unscoped)

**📖 Ecosystem knowledge base** — measured data, not marketing: [plugin development guide · plugin-selection data · maintenance criteria](https://perrylink.github.io/dsh-plugin-guide/).

<!-- star-cta -->
## Install & uninstall

**npm channel**

```bash
dsh plugin --profile web add dsh-autotier
```

**git channel**

```bash
dsh plugin --profile web add github:PerryLink/dsh-autotier
git clone https://github.com/PerryLink/dsh-autotier.git
cd dsh-autotier && pnpm install && pnpm run build
dsh plugin --profile web add .
```

**Optional preset prompt section.** The router works without it. To let the
model know which tier it is running on, add one row to *your* agent preset
(`docs/preset-row.md` has the exact block):

```yaml
- insert:
    - id: autotier-prompt
      name: '@deepseek-ai/dsh-system-prompt'
      # sections: [...]  — see docs/preset-row.md
```

**Uninstall**

```bash
dsh plugin --profile web remove dsh-autotier
```

The row, its command, its tools and its listeners are all removed with the
plugin. Configuration a user saved through the Plugins page lives in the active
profile patch and belongs to that profile, not to this plugin; removing the row
leaves it there untouched.

## ⭐ If it helped you

This plugin is part of the [DSH plugin family](https://github.com/PerryLink) — 99 plugins, all Apache-2.0. If it is useful, **give it a star**: it unlocks nothing for you, but it helps the next person find this plugin.

## What it is

One user instruction enters and the plugin classifies it from deterministic
signals (message text, tool names, image blocks, conversation depth). A
confident rule layer decides alone; only a low-confidence turn calls the cheap
judge model. Complex intent lands on the **strong** tier to plan first and is
then implemented on the **cheap** tier; simple intent is designed and built on
the cheap tier directly; an image-carrying turn lands on `tiers.vision`. The
decision reaches the next step's provider/model/effort through the official
seam (`agent.model.select()` on 0.2.2, the `agent/request` waterfall on 0.2.1).
While the cheap tier executes, high-risk tool calls are denied by a
deterministic guard, and repeated failures escalate to the strong tier for a TTL.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-autotier/main/docs/assets/dsh-autotier-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-autotier/main/docs/assets/dsh-autotier-flow-v5-light.svg" width="100%" alt="dsh-autotier structure: deterministic signals and confidence → rule layer or judge → strong and cheap lanes (the guard sits on cheap) → landing seam, with plan handoff and failure escalation crossing the lanes">
</picture>

## Compatibility

| Harness | Status |
|---|---|
| `@deepseek-ai/dsh` `0.1.2-rc.1` | no longer supported; that line predates the `SettingsForms` contract this plugin now targets |
| `@deepseek-ai/dsh` `0.1.5-rc.2` | no longer supported; the `settings.register` / `settings/updated` contract it exposes was removed upstream |
| `@deepseek-ai/dsh` `0.1.6-alpha.2` | no longer supported; same removal, first line to ship `SettingsForms` |
| `@deepseek-ai/dsh` `0.1.7-rc.2` | compatible (old line); verified on its checkout |
| `@deepseek-ai/dsh` `0.2.2-rc.1` | compatible; verified against the published packages |
| `@deepseek-ai/dsh` `0.4.0-alpha.1` | **required**; verified against the published packages (`typecheck:ci`, the full test suite) and a real Loader composition |
| `@deepseek-ai/dsh` `0.2.1-rc.2` | compatible; the routing seam (`agent.model.select`) is available on that line |
| `@deepseek-ai/cordis` `^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/cosmokit` `^1.8.4`, `@deepseek-ai/schemastery` `^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` | peer baseline |

Peer ranges name all published lines explicitly (`>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0 || >=0.1.6-0 <0.2.0 || >=0.1.7-0 <0.2.0 || >=0.2.0-0 <0.4.0-0 || >=0.2.1-0 <0.4.0-0 || >=0.2.2-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0 || >=0.3.0-0 <0.4.0-0 || >=0.4.0-0 <0.5.0-0`), because a semver range whose only prerelease
comparator sits on an earlier version tuple does not admit a later alpha.
They are refreshed per published wave. The declared range is deliberately wider
than the verified one: it documents what the manifest accepts, not what has been
tested.

**This release is a breaking adaptation.** The `0.1.6`-generation harness
removed the settings *provider* seam this plugin was built on: the
`@deepseek-ai/dsh-settings-file` package is gone, `ctx.settings` is now
`SettingsForms` (a schema→form projector, with no `register`), and
`settings/updated` no longer exists. There is no shared surface that lets one
plugin observe another plugin's settings document, so no version of this plugin
can support both contracts at once. Configuration now flows through the host's
volatile-config mechanism, and the per-session routing mode — the setting that
actually changes behaviour at runtime — is unchanged.

The plugin is host-plane only. It needs no agent preset of its own: the host
row applies to every session. A one-line prompt section in *your* preset is
optional and only makes the router's decisions visible to the model (see
[Install & uninstall](#install--uninstall)).

## What you get

- **Intent gate** — every turn is classified from deterministic signals
  (message text, tool names, image presence, conversation length). The
  zero-token rule layer decides when it is confident; only a low-confidence turn
  calls the cheap judge model, and never on a cooldown.
- **Tier landing on the official seam** — on the 0.2.2 line the decision is
  recorded before each step is prepared through `agent.model.select()`, the
  provider/model/effort triple the host now fixes per step; a failure
  escalation or fallback record therefore lands on the next admitted input.
  On the 0.2.1 line the decision is applied on the `agent/request` waterfall by
  returning a replacement triple, and the sampling scalars the session already
  chose (`temperature`, `maxTokens`, `stop`) are preserved.
- **Plan-mode handoff** — a complex instruction enters plan mode on the strong
  tier; leaving plan mode drops back to the cheap tier for implementation.
- **High-risk guard** — while the cheap tier executes, destructive commands
  (`rm -rf`, `sudo`, `mkfs`, `git push --force`, credential-file writes, …) are
  denied with a corrective message telling the model to escalate instead.
- **Failure escalation** — repeated failures (optionally same-signature) raise
  the tier for a TTL; a model/route failure walks the configured fallback chain.
- **Manual escape hatches** — `/tier auto|strong|cheap|off` and the
  `tier_status` / `tier_route` tools. Setting `routingMode: delegated` (or
  `/tier off`) stops routing for a session that must keep its own model.
- **`ctx.autotier` service** — a small read surface (`status`) plus the
  `autotier/route` veto waterfall and `autotier/tier-changed` event, so other
  plugins can observe or override a decision. On 0.2.2 a veto recorded during a
  request applies to the next step, because the current step's route is fixed
  before the veto is offered.

## Quick start

![dsh-autotier: real terminal run](https://raw.githubusercontent.com/PerryLink/dsh-autotier/main/docs/assets/dsh-autotier-demo.gif)

*Illustrative mockup: frames assembled programmatically from real command output in this repository — not a screenshot. The hero PNG above is a real DSH Web UI screenshot.*

```sh
dsh plugin --profile web add github:PerryLink/dsh-autotier
```

```bash
dsh plugin --profile web add dsh-autotier
```

Then start (or restart) the harness. The row is appended to your profile's
`cordis.patch.yml`; routing starts on the next turn with no further setup.

### Examples

These are the plugin's real entry points; install once, then call one.

#### Detailed example

**Command**

~~~sh
tier_route
~~~

**Input**

~~~json
{ "text": "Plan the migration of the storage layer end to end" }
~~~

**Output**

~~~text
{
  "tier": "strong",
  "scenario": "planning",
  "confidence": 0.97,
  "fingerprint": "planning|0|0",
  "reason": "explicit planning intent"
}
~~~

*Observed from `README.md:248 (Tools & surfaces); tests/tools.spec.ts:96-109; src/tools.ts:80`*

#### Failure branch

**Input**

~~~text
resolveConfig({ tiers: { cheap: { provider: 'deepseek-official', model: 'deepseek-v4-pro', effort: 'high', followSession: false } } })
~~~

**Output**

~~~text
Error: dsh-autotier: config.tiers strong and cheap resolve to the same landing (deepseek-official/deepseek-v4-pro@high); tiering would be a no-op
~~~

*Observed from `plugins/dsh-autotier/src/config.ts:377-386; plugins/dsh-autotier/tests/config.spec.ts:87-92; plugins/dsh-autotier/README.md:208-209`*

#### Brief examples

- `tier_status`
- `tier_route`

## Configuration

Every key is validated at load time; an invalid value fails loudly instead of
silently disabling routing. `cordis.patch.yml` in this repository documents the
same keys inline.

| Key | Default | Meaning |
|---|---|---|
| `tiers.strong.provider` | `deepseek-official` | Provider for the planning/review tier. |
| `tiers.strong.model` | `deepseek-v4-pro` | Catalog id of the strong model. |
| `tiers.strong.effort` | `high` | Adapter vocabulary `off` \| `low` \| `high` \| `max`. |
| `tiers.strong.followSession` | `false` | `false` = this tier's effort overrides the session's. |
| `tiers.strong.fallback` | `[]` | Ordered provider/model landings when the tier is unavailable. |
| `tiers.cheap.provider` | `deepseek-official` | Provider for the implementation tier. |
| `tiers.cheap.model` | `deepseek-flash` | Catalog id of the cheap model. |
| `tiers.cheap.effort` | `low` | Adapter vocabulary `off` \| `low` \| `high` \| `max`. |
| `tiers.cheap.followSession` | `true` | `true` = inherit the session's effort so an explicit choice wins. |
| `tiers.cheap.fallback` | `[]` | Ordered provider/model landings when the tier is unavailable. |
| `tiers.vision.provider` | `deepseek-official` | Provider for image-carrying turns. |
| `tiers.vision.model` | `deepseek-flash` | The catalog's image-capable model. |
| `intent.ruleThreshold` | `0.7` | Confidence at or above which the rule layer decides alone. |
| `intent.attemptBand.enabled` | `false` | Start the middle band on the cheap tier and escalate on a signal. |
| `intent.attemptBand.tauLow` | `0.45` | Lower bound of the attempt-first band. |
| `intent.hysteresis.toStrong` | `0.8` | Score that switches a cheap turn to strong. |
| `intent.hysteresis.toCheap` | `0.6` | Score below which a strong turn returns to cheap. |
| `intent.rules` | `[]` | Declarative rule table (`when.patterns` / `when.tools` / `when.cwd`, `tier`, `priority`). |
| `intent.judge.enabled` | `true` | Allow the low-confidence judge. |
| `intent.judge.model` | `''` | Judge model id; empty = first catalog model containing `flash`. |
| `intent.judge.temperature` | `0` | Accepted for compatibility but no longer sent (thinking mode ignores sampling). |
| `intent.judge.effort` | `off` | Judge reasoning effort; `off` disables thinking so the answer budget is not spent on a chain of thought. |
| `intent.judge.maxTokens` | `16` | Judge output cap (it answers with one word). |
| `intent.judge.cooldownMs` | `30000` | Minimum gap between two judge calls. |
| `intent.judge.timeoutMs` | `2000` | Judge call timeout. |
| `intent.judge.unavailableSkip` | `2` | Consecutive judge failures after which the turn skips it. |
| `intent.scenarios` | all `true` | Per-scenario switches: `coding`, `review`, `planning`, `retrieval`, `batch`, `daily`, `longText`, `multimodal`. |
| `intent.costMode` | `balanced` | Ambiguity arbitration: `cost-first` \| `quality-first` \| `balanced`. |
| `guard.enabled` | `true` | Enable the deterministic high-risk guard. |
| `guard.tiers` | `[cheap]` | Tiers the guard protects. |
| `guard.whitelist` | `[]` | Commands, tools or path prefixes that never trip the guard. |
| `guard.protectedPaths` | `['.dsh','AGENTS.md','package.json','.github/workflows']` | Self-modification surfaces that force strong-tier review. |
| `guard.interopDefend` | `auto` | Relationship with `dsh-defend`: `auto` audits coexistence, `none` stays silent. |
| `escalation.threshold` | `2` | Failures within the window that raise the tier. |
| `escalation.windowMs` | `60000` | Failure-counting window. |
| `escalation.ttlMs` | `180000` | How long an escalation stays in effect. |
| `escalation.fallbackTtlMs` | `300000` | TTL used after a fallback landing was taken. |
| `escalation.signature` | `true` | Count same-signature recurrences instead of every failure. |
| `routingMode` | `auto` | `auto` \| `strong` \| `cheap` \| `delegated` \| `off`. |

All keys can also be edited live from the plugin's card on the Plugins page; the
Host validates the new value against the schema and commits it with
`loader/volatile-update`, and this plugin then re-judges the whole configuration
through the same cross-field judge the mount path uses. A value that violates a
cross-field requirement (two tiers landing on the same route, a hysteresis pair
that cannot stop flapping, a rule with neither a pattern nor a tool) leaves the
last good policy routing instead of swapping in something unroutable.

`routingMode` is the one key that is **not** live: it is the composition
default, and the runtime switch is the session-scoped override written by
`/tier`, the composer pill and the card's selector. Making it live as well would
give the same behaviour two owners.

## Tools & surfaces

| Surface | Kind | Purpose |
|---|---|---|
| `/tier` | command | `auto` \| `strong` \| `cheap` \| `off` \| `status`; session-scoped override. |
| `tier_status` | tool | Current tier, mode, escalation TTL and guard state. |
| `tier_route` | tool | Route one intent string without sending a request (dry run). |
| `ctx.autotier` | service | `status()` read surface for other plugins. |
| `autotier/route` | serial event | Third parties may veto a proposed tier. |
| `autotier/tier-changed` | emit event | Observability when the effective tier changes. |

## Permissions & data

- **Files** — the plugin reads no file and writes none. Configuration is the
  host's: a value saved on the Plugins page is persisted by the Host into the
  active profile patch, and this plugin only reads the live snapshot it is
  handed.
- **Network & privacy** — the only outbound traffic is the judge call on
  low-confidence turns: it puts the **first 2,000 characters** of the newest
  user message (`text.slice(0, 2_000)`, no redaction) into the classification
  prompt and sends it to the provider in `tiers.cheap.provider`, using
  `intent.judge.model` when set, else the first catalog model id containing
  `flash`, else the first model. To disable this outbound call entirely, set
  `intent.judge.enabled: false`; routing then falls back to the deterministic
  rule layer. Do not paste secrets into chat — this text leaves the machine.
- **Session log** — the judge call appends one `source.kind: 'dsh-autotier'`,
  `form: 'notice'` entry to the durable session log (its content is the
  classification prompt, including the 2,000-character excerpt). The plugin
  appends no other custom session events: the routing trail is the plugin
  logger plus the live `autotier/tier-changed` bus event, and the only other
  append is the `plan/mode` fallback when the plan-mode service is absent.
- **Secrets** — no credential is read, logged or stored by this plugin.

## Security boundaries

- The guard is a **defence in depth**, not a sandbox. It denies the patterns it
  knows on the cheap tier and never weakens `dsh-defend`, the approval service,
  or the sandbox policy. Keep those enabled.
- The guard protects only the tiers listed in `guard.tiers` (cheap by default).
  A strong-tier turn is not blocked by design: the strong model is the reviewer.
- If the guard itself throws, the call is escalated to the strong tier rather
  than allowed — a broken guard must not become an open door.
- `/tier off` disables routing entirely; the harness then behaves exactly as it
  did before the plugin was installed.

## Known limitations

- The rule layer is deterministic and therefore finite: a novel phrasing of a
  complex request may start on the cheap tier and escalate only after a failure
  or a guard denial. The judge call covers the low-confidence middle.
- Escalation is per-agent and in-memory; a harness restart starts from `auto`.
- Tier switching resets the provider prompt cache for the changed request, so
  very chatty sessions may see a small cache-miss cost on the switch turn. The
  hysteresis thresholds exist to keep that rare.
- The plugin routes conversation requests. Compaction and title generation are
  separate host seams; align their own model settings with the cheap tier if you
  want the same cost profile (`docs/supporting-lanes.md`).
- `followSession: true` on the cheap tier means an explicit session model choice
  wins; in that case the cheap tier cannot force its own model.
- **The Settings card and composer tier pill shipped in 0.2.0.** The card
  (routing mode, live tier landings, model catalog) lives in the Plugins settings
  section and the pill cycles the session mode from the composer.
- **A model picked in the GUI is not detected automatically.** The router does
  not watch the `agent-default-model` document, so switching models there does
  not by itself stop routing — use `routingMode: delegated` or `/tier off`.
- **Fingerprint posteriors are in-memory.** They reset on restart and re-learn
  from the judge's cold-start fallback; persisting them through the settings
  document is planned for v0.2.
- **The attempt-first middle band ships disabled.** `intent.attemptBand.enabled`
  stays `false` until the calibration corpus and its metric gate land (v0.2).

## Development

```bash
pnpm install
pnpm run typecheck      # against the local harness checkout type faces
pnpm run typecheck:ci   # against the published 0.4.0-alpha.1 faces (what CI runs)
pnpm test
pnpm run build
pnpm run verify:self-contained
pnpm run verify:artifacts
pnpm pack
```

`pnpm run build` emits `lib/types` (tsc declarations) and `lib/index.js`
(tsdown bundle). Tests use the published host packages directly — real
`Context`, real session/tools/commands services — plus one real Loader
composition over a temporary `cordis.yml`. The `settings` service is the one
stand-in: the host's real `SettingsForms` binds to `configEditor`,
`profileContext` and the Loader's fiber graph, none of which this plugin
consumes, while the plugin's whole contract with it is `configure({ auto })`
plus the Loader's `loader/volatile-update` event.

## Interoperability with other DSH plugins

Verified against **DSH `0.4.0-alpha.1`** and the high-star plugin set surveyed on 2026-10-05.

This plugin **does not interfere** with other plugins, including the widely installed high-star ones:

- **No tool-name collision.** Every tool is namespaced; no bare name owned by a shipped tool or another plugin is registered.
- **No service-key collision.** It provides `autotier`; that key is not a built-in seam and is not provided by any surveyed high-star plugin.
- **No slot collision.** It registers no client slot key, so it cannot contend for a `shadows-shipped-ui` seat.
- **No HTTP route collision.** It registers no `webServer` prefix.
- **No patch-layer collision.** The bundle patch only `insert`s its own row; it never overrides a built-in row's `config`.
- **No global mutation.** It does not patch prototypes, rewrite `process.env`, or replace the global fetch dispatcher.

**Shared event listeners are non-interfering by construction.** It observes the ordering-sensitive events `agent/created`, `agent/request`, `agent/request-error`, `tools/pre-execute` with `ctx.on()` — Cordis's broadcast registration, where every listener runs and none can starve another. **Every listener here delegates through `next()`**, so the chain is never short-circuited:
  - `agent/request` — read-only on 0.2.2 (the host fixes the step's route before the waterfall): it reports a router that rewrote the configuration and offers the landing on `autotier/route`; on 0.2.1 it applies the replacement. `dsh-agent-teams` (1923★) also listens and short-circuits by throwing without calling `next()`.
  - `tools/pre-execute` — also used by `cc-safety-net` (1576★).

Static evidence: `dsh-plugin-doctor` K10–K13 report `pass` for every check on this repository.

## Topics

`dsh`, `dsh-plugin`, `deepseek-harness`, `deepseek`, `cordis`, `router`,
`model-tier`, `cost`, `auto`.

## Contributors

PerryLink. Issues and pull requests are welcome at
<https://github.com/PerryLink/dsh-autotier/issues>.

**Applicable DSH version:** verified against `dsh-v0.4.0-alpha.1`; `engines.dsh` is `>=0.2.0-0 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0`; see the compatibility table and `docs/compatibility.md` for full peer ranges.

## PerryLink DSH Plugin Family

This project is part of the DeepSeek Harness plugin family from [PerryLink](https://github.com/PerryLink). The roster stays collapsed below so every README keeps a short first screen; expand it to see every row and its status.

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** |  |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** |  |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** |  |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

Apache-2.0. See [LICENSE](./LICENSE) and
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
