import { buildSessionHeader, checkSessionLog, SessionId } from '@deepseek-ai/dsh-session'
import { ArraySessionData } from '@deepseek-ai/dsh-session-data'

let counter = 0

/** R6 test helper: create and publish a live Session on the alpha.4 API. */
export function createSession(ctx: any, id?: string): any {
  const sid = SessionId(id ?? `autotier-test-${++counter}`)
  // 0.3.0: array data binds the `sessionData` service that creates it; the
  // harness mounts MemorySessionDataService before any data is constructed.
  const data = new ArraySessionData(checkSessionLog(sid, buildSessionHeader(sid), undefined, undefined, 'snapshot'), ctx.sessionData)
  const session = ctx.sessions.prepare(data, { mode: 'create' })
  ctx.effect(function* () {
    yield ctx.sessions.enter(session)
    ctx.sessions.announce(session)
  }, 'test: createSession')
  return session
}
