// The runtime as an mrepo's process: bare run.js --work=<folder>, over an
// mrepo on the filesystem storage written here (its layers, no service);
// started, its protocols registered, answering through its inbox, stopped.
// The proof of the request structure in the runtime alone: a request in
// (a record around it, taken in with no type check: internal is trusted),
// the same request out, returned. And what stops a runtime: a boot hook
// that fails; and what does not: no avro layer, no type held (its own
// streams kept by storage hardcoded, no variant read).
import test from '../../modules/node_modules/brittle/index.js'
import process from '../../modules/node_modules/bare-process/index.js'
import { spawn, spawnSync } from '../../modules/node_modules/bare-subprocess/index.js'
import fs, { mkdtempSync, rmSync, writeFileSync, mkdirSync, readFileSync } from '../../modules/node_modules/bare-fs/index.js'
import { join, dirname } from '../../modules/node_modules/bare-path/index.js'
import os, { tmpdir } from '../../modules/node_modules/bare-os/index.js'
import { fileURLToPath } from '../../modules/node_modules/bare-url/index.js'
import { openRepo, writer, p2pgitBackend } from '../../modules/pear-full-square/mycelium-git/index.js'
import { asked, drop, layer, gitdirOf, viewOf, hooksRecord, NONE, INBOX_LAYER, OUTBOX_LAYER, OUTBOX } from '../../modules/pear-full-square/mrepo-base-request/index.js'
import { nameOf, pathOf } from '../../modules/pear-full-square/mycelium-topic-folder/index.js'
import { ask, booted, whyFailed } from '../../modules/pear-full-square/mrepo-base-runtime/index.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const alive = pid => spawnSync('kill', ['-0', String(pid)], { stdio: 'ignore' }).status === 0
const author = { name: 'test', email: 'test@localhost' }

// An mrepo from the runtime package's part of the structure alone: its
// layers, no package linked, nothing preloaded. No boot hook: the package's
// own (mrepo/runtime/hooks/boot.haicc) activates protocols of packages that
// are not linked here. hook: a boot hook's text, for the test of one (its
// hooks record, as it is laid);
// avro: false, without its avro layer.
async function mrepo (work, { hook = null, avro = true } = {}) {
  const gitdir = gitdirOf(work, 'test')
  mkdirSync(gitdir, { recursive: true })
  const backend = p2pgitBackend(gitdir, { fs })
  await backend.init()
  const w = writer(backend)
  for (const l of ['main', 'runtime', 'protocols', INBOX_LAYER, OUTBOX_LAYER, 'request/pending/default', 'request/execute', 'request/done']) await w.createLayer(l, `Create ${l}`, { author })
  // each layer's own config, the package's (mrepo/<layer>/.layer.json): its
  // mode, what it is for (its storage the runtime's own, hardcoded)
  for (const l of [INBOX_LAYER, OUTBOX_LAYER, 'request/done']) {
    const c = await w.change(l)
    await c.put('/.layer.json', readFileSync(join(pkg, 'mrepo', l, '.layer.json')))
    await c.commit('Its config', { author })
  }
  if (hook !== null) {
    const r = await w.change('runtime')
    await r.put(pathOf('/hooks', 1762732800000), Buffer.from(JSON.stringify(hooksRecord({ boot: hook }, 1762732800000))))
    await r.commit('Its hooks, a boot hook', { author })
  }
  mkdirSync(join(viewOf(work, 'test'), INBOX_LAYER), { recursive: true })
  writeFileSync(join(work, 'mrepo.json'), JSON.stringify({ storage: 'filesystem', name: 'test' }))
  // its avro layer, as the package's structure gives it (mrepo/avro): its
  // config and its variants; no types (nothing preloaded)
  if (!avro) return backend
  await w.createLayer('avro', 'Create avro', { author })
  const a = await w.change('avro')
  await a.put('/.layer.json', readFileSync(join(pkg, 'mrepo', 'avro', '.layer.json')))
  for (const p of ['haicc/inbox', 'haicc/outbox', 'request/done', 'runtime/identity', 'runtime/service-state', 'runtime/hooks', 'protocols', 'packages/manifest', 'links', 'avro/types', 'avro/registry/link', 'xpath/log']) await a.put(`/variants/${p}.json`, readFileSync(join(pkg, 'mrepo', 'avro', 'variants', `${p}.json`)))
  await a.commit('Its variants', { author })
  return backend
}

// A request dropped in its inbox as anyone drops one, the line as typed;
// its record back from the outbox, under the offset it arrived with.
async function send (work, backend, line, more = {}) {
  const offset = drop(viewOf(work, 'test'), { ...asked(line, { from: 'terminal', to: 'test', reply: '/terminal' }), ...more })
  const repo = openRepo(backend)
  for (let i = 0; i < 100; i++) {
    const back = await layer({ repo: repo }, OUTBOX_LAYER).read(nameOf(offset)).then(r => r, () => null)
    if (back) return { offset, back }
    await wait(100)
  }
  return { offset, back: null }
}

test('the runtime: started, answering, stopped', { timeout: 60000 }, async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'runtime-'))
  try {
    const backend = await mrepo(work)
    // RUNTIME: the bundle to test instead of this folder's run.js (the release check)
    const entry = process.env.RUNTIME || join(pkg, 'run.js')
    const child = spawn(os.execPath(), [entry, `--work=${work}`], { stdio: 'ignore' })
    let s = null
    for (let i = 0; i < 100 && !s; i++) { s = await ask({ work, op: 'status' }); if (!s) await wait(100) }
    t.alike(s?.repository, { name: 'test', uri: 'test', storage: 'filesystem', id: null, key: null }, 'running: the mrepo, on the filesystem; no unique URI of its own: its name')
    t.alike(await booted({ work }), { state: 'none' }, 'no boot hook here: none to wait for')
    // As it started: the protocol protocol opened by the runtime itself, its
    // own request. This mrepo is the runtime package's part alone: it links
    // no package, so the protocol protocol is not there, and it says so.
    const repo = openRepo(backend)
    let done = []
    for (let i = 0; i < 100 && done.length < 1; i++) {
      done = []
      for (const n of await layer({ repo }, 'request/done').list()) done.push((await layer({ repo }, 'request/done').read(n)).value)
      if (done.length < 1) await wait(100)
    }
    t.alike(done.map(r => r.command), ['protocol/activate . protocol'], 'the runtime\'s own: a request of its own, done')
    t.ok(done.every(r => r.returned.status === 'failed' && /^Refused, nothing run\.\nno protocol: protocol \(/.test(r.returned.message)), 'not possible here: no package linked, said')
    t.alike(done.map(r => [r.from, r.to, r.reply, r.number]), [['test', 'test', null, 1]], 'the mrepo\'s own: from and to itself, nobody waiting; queued, its number the first')
    t.alike(await repo.select('/protocols/*'), [], 'so nothing is recorded active')
    // The proof. Through its inbox: a request in, the same request out,
    // returned failed: nothing gates on activation (no gate for now), so it
    // runs, and fails as it runs: no such package here, said in words.
    const line = 'runtime/run . packages/haiccing/x/test/validate --flags log=debug'
    const { offset, back } = await send(work, backend, line)
    t.alike([back.topic, back.key, back.offset, back.headers], [OUTBOX, null, offset, { valueType: 'haiccing/base-package-runtime/request' }], 'back in its outbox: a record around it, its topic the plane\'s outbox (/haicc/outbox), under the offset it arrived with, its headers naming its value\'s type')
    t.alike(back.value, {
      command: line,
      from: 'terminal',
      to: 'test',
      reply: '/terminal',
      number: 2,
      parent: null,
      sent: null,
      form: { protocol: 'runtime', action: 'run', uri: ['main', '.'], args: ['packages/haiccing/x/test/validate'], flags: { ...NONE, log: 'debug' } },
      processing: { log: back.value.processing.log, metrics: back.value.processing.metrics, changed: [], waiting: null, continuation: null },
      returned: { status: 'failed', message: back.value.returned.message, attachments: [] }
    }, 'the same request: its line as typed, who asked; its number, given as it was queued (the runtime\'s own the first); its form as understood, its flags each its type; returned failed')
    t.is(back.value.returned.message.split('\n').slice(0, 2).join('\n'), 'Failed, nothing of it kept.\nnot a package of this mrepo: haiccing/x', 'run, nothing of activation asked: it failed as it ran, why said')
    // (its manifest read through exec.xpath: at log=debug its query in the log too)
    t.alike(back.value.processing.log.filter(e => e.level === 'error').map(e => [e.level, e.event]), [['error', 'request.failed']], 'what stopped it in its log')
    t.alike(Object.keys(back.value.processing.metrics), ['ms', 'reads', 'selects', 'puts', 'removes', 'commits'], 'and its metrics')
    const kept = await layer({ repo }, 'request/done').read(nameOf(offset))
    t.alike([kept.topic, kept.offset, kept.value], ['/request/done', offset, back.value], 'the same in request/done')
    t.is((await send(work, backend, 'crud/read .')).back.value.returned.message, 'Refused, nothing run.\nno protocol: crud (runtime)', 'a protocol it does not have: refused at the door, said with those loaded')
    t.is((await send(work, backend, 'runtime/run . x --flags nope')).back.value.returned.message, 'Not run: its flags.\nno flag: nope (batch, feedback, help, layer, log, physical)', 'a flag there is none of: not run, said')
    // no type checked at the inbox: internal is trusted
    t.is((await send(work, backend, 'runtime/run . x', { more: 1 })).back.value.returned.message.split('\n')[1], 'not a package\'s entry: x (packages/<org>/<package>/<target>)', 'a field its type does not have: taken in all the same, checked against its API alone, run')
    t.ok((await ask({ work, op: 'stop' }))?.stopping, 'asked to stop')
    for (let i = 0; i < 100 && alive(child.pid); i++) await wait(100)
    t.absent(alive(child.pid), 'its process ended')
  } finally { rmSync(work, { recursive: true, force: true }) }
})

test('its boot hook failing: the runtime bails out: nothing taken in, why said beside its repository, its process ended, exit 1', { timeout: 60000 }, async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'runtime-bail-'))
  try {
    const backend = await mrepo(work, { hook: '# boot\nprotocol/activate . info\nprotocol/activate . service\n' })
    const entry = process.env.RUNTIME || join(pkg, 'run.js')
    const child = spawn(os.execPath(), [entry, `--work=${work}`], { stdio: 'ignore' })
    const code = await new Promise(resolve => child.on('exit', resolve))
    t.is(code, 1, 'its process ended by itself, exit 1')
    t.is(await ask({ work, op: 'status' }), null, 'no runtime answering')
    const why = whyFailed({ repo: viewOf(work, 'test') })
    t.ok(/^line 2: protocol\/activate \. info: Refused, nothing run\.\nno protocol: protocol \(/.test(why), `why, in its folder (runtime.failed): the line that failed and what it said: ${why?.split('\n')[0]}`)
    const done = []
    const repo = openRepo(backend)
    for (const n of await layer({ repo }, 'request/done').list()) done.push((await layer({ repo }, 'request/done').read(n)).value.command)
    t.alike(done.sort(), ['protocol/activate . info', 'protocol/activate . protocol'], 'its hook stopped at the line that failed: the next not run')
    t.alike(await booted({ work }), { state: 'failed', error: why }, 'booted(), what waits on a boot hook: failed, with why')
  } finally { rmSync(work, { recursive: true, force: true }) }
})

test('no types needed: a runtime on an mrepo with no avro layer takes a request in all the same, nothing preloaded', { timeout: 60000 }, async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'runtime-untyped-'))
  try {
    const backend = await mrepo(work, { avro: false })
    const entry = process.env.RUNTIME || join(pkg, 'run.js')
    const child = spawn(os.execPath(), [entry, `--work=${work}`], { stdio: 'ignore' })
    let s = null
    for (let i = 0; i < 100 && !s; i++) { s = await ask({ work, op: 'status' }); if (!s) await wait(100) }
    t.ok(s?.pid, 'running')
    const { back } = await send(work, backend, 'runtime/run . x')
    t.alike([back?.value.returned.status, back?.value.returned.message.split('\n')[1]], ['failed', 'not a package\'s entry: x (packages/<org>/<package>/<target>)'], 'a request in: taken in, read and written by code made for it, checked against its API alone, run')
    t.ok((await ask({ work, op: 'stop' }))?.stopping, 'asked to stop')
    for (let i = 0; i < 100 && alive(child.pid); i++) await wait(100)
    t.absent(alive(child.pid), 'its process ended')
  } finally { rmSync(work, { recursive: true, force: true }) }
})
