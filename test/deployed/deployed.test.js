// The runtime package deployed, in an install of the test's own: floating,
// away from any platform there is. A work folder in the temporary folder,
// the boot run from the sources (SOURCES: the boot component's bundle and
// the packages'), then this package deployed as a child by a request, as
// the haicc command would. What the package brings to an mrepo checked
// where a deploy put it: its layers, the avro layer with the three
// essential types, a request through its runtime checked by them, its
// validation tests run in it. Its runtimes stopped, the folder removed.
// Skipped without the sources.
import test from '../../modules/node_modules/brittle/index.js'
import process from '../../modules/node_modules/bare-process/index.js'
import { spawnSync } from '../../modules/node_modules/bare-subprocess/index.js'
import fs, { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync, existsSync } from '../../modules/node_modules/bare-fs/index.js'
import { join, dirname, resolve } from '../../modules/node_modules/bare-path/index.js'
import os, { tmpdir } from '../../modules/node_modules/bare-os/index.js'
import { fileURLToPath } from '../../modules/node_modules/bare-url/index.js'
import { openRepo, p2pgitBackend, writer } from '../../modules/pear-full-square/mycelium-git/index.js'
import Bundle from '../../modules/node_modules/bare-bundle/index.js'
import { asked, drop, nameOf, layer, OUTBOX_LAYER } from '../../modules/pear-full-square/mrepo-base-request/index.js'
import { ask, viewOf, start, typesOf, requestTypes } from '../../modules/pear-full-square/mrepo-base-runtime/index.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const alive = pid => spawnSync('kill', ['-0', String(pid)], { stdio: 'ignore' }).status === 0
const SOURCES = resolve(process.env.SOURCES || join(pkg, '..', '..', 'sources'))
const BOOT = join(SOURCES, 'haiccing', 'base-component-boot.bundle')
const ME = 'haiccing/base-package-runtime'
const have = existsSync(BOOT) && existsSync(join(SOURCES, `${ME}.bundle`))
const ESSENTIAL = ['attachment', 'record', 'request']

test('the package deployed by a boot of the test\'s own: its avro layer laid in with the three essential types, in every mrepo; a request through its runtime checked by them; its validation tests run in it', { timeout: 240000, skip: !have }, async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'runtime-deployed-'))
  const boot = viewOf(work, 'boot')
  const child = viewOf(work, 'local/rt')
  const registry = viewOf(work, 'local/avro-registry')
  try {
    const r = spawnSync(os.execPath(), [BOOT, `--work=${work}`, `--sources=folder:${SOURCES}`], { stdio: ['ignore', 'pipe', 'pipe'] })
    t.is(r.status, 0, `the boot, from the sources: done ${r.stderr.toString()}`)
    const repoOf = dir => openRepo(p2pgitBackend(join(dir, '.git'), { fs }))
    // A request as the haicc command drops one, into an mrepo's inbox; its
    // answer read from that mrepo's outbox under its offset.
    const typed = async (dir, uri, line, more = {}, tries = 900) => {
      const offset = drop(dir, { ...asked(line, { from: 'terminal', to: uri, reply: '/haicc/terminal' }), ...more })
      let v = null
      for (let i = 0; i < tries && !v; i++) { v = await layer({ repo: repoOf(dir) }, OUTBOX_LAYER).read(nameOf(offset)).then(x => x.value, () => null); if (!v) await wait(100) }
      return v?.returned ?? null
    }
    const deployed = await typed(boot, 'local/boot', `boot/deploy rt ${ME}`)
    t.alike([deployed?.status, deployed?.message.split('\n')[0]], ['done', `Deployed rt as local/rt, from ${ME}.`], 'deployed as a child, by a request')

    // its avro layer, as the deploy laid it in from the package's structure
    const mine = repoOf(child)
    const held = async repo => Object.fromEntries(await Promise.all((await repo.select('/avro/types/*/*/*')).map(async ([p]) => [p, await repo.read(p)])))
    const types = await held(mine)
    t.alike(Object.keys(types).sort(), ESSENTIAL.map(n => `/avro/types/${ME}/${n}.avsc`), 'its avro layer: the three essential types at their URIs, and no other')
    t.ok(ESSENTIAL.every(n => types[`/avro/types/${ME}/${n}.avsc`].equals(readFileSync(join(pkg, 'types', `${n}.avsc`)))), 'each the bytes of the package\'s types/: one declaration')
    t.alike(JSON.parse((await mine.read('/avro/.layer.json')).toString()).mode, 'non-atomic', 'its config laid in with it: a cache, this machine\'s')
    t.absent(existsSync(join(child, 'avro')), 'no folder of it on disk: read from its repository')
    for (const [name, dir] of [['the boot mrepo', boot], ['the schema registry', registry]]) t.alike(Object.keys(await held(repoOf(dir))).sort(), ESSENTIAL.map(n => `/avro/types/${ME}/${n}.avsc`), `${name}: the same three, as every mrepo this package is in`)
    // the link to the schema registry: its package's setup, from the package that defines the mrepo; the registry's package carries none
    const linkOf = async dir => repoOf(dir).read('/avro/registry/link.json').then(b => JSON.parse(b.toString()), () => null)
    t.alike([await linkOf(child), await linkOf(boot), await linkOf(registry)], [{ uri: 'local/avro-registry' }, { uri: 'local/avro-registry' }, null], 'the link to the registry in its avro layer: the child\'s (this package defining it), the boot mrepo\'s; the registry none')

    // a request through its runtime, checked by its own layer
    const s = await ask({ repo: child, op: 'status' })
    t.alike([s?.repository.uri, s?.boot.state], ['local/rt', 'done'], 'its runtime running, its boot hook done')
    const info = await typed(child, 'local/rt', 'info/get')
    t.is(info?.status, 'done', 'a request into its inbox: taken in, done')
    const odd = await typed(child, 'local/rt', 'info/get', { more: 1 })
    t.alike([odd?.status, odd?.message.split('\n')[0], odd?.message.split('\n')[1].split(',')[0]], ['failed', 'Refused, nothing run.', `not a request (${ME}/request): .`], 'one with a field its type does not name: refused at its inbox, strict, by the type it holds')
    // its validation tests, where it is deployed
    const ran = await typed(boot, 'local/boot', `haicc rt runtime/run . packages/${ME}/test/validate-in-situ`)
    t.alike([ran?.status, ran?.message.split('\n')[0]], ['done', `Passed: /test/validate-in-situ of ${ME}, 3 units.`], `its validation tests, run in it: ${ran?.message.split('\n').slice(1, 4).join(' / ')}`)
    const down = await typed(boot, 'local/boot', 'boot/teardown rt')
    t.alike([down?.status, existsSync(child), alive(s.pid)], ['done', false, false], 'torn down: its runtime ended, its folder gone')
  } finally {
    // whatever happened: its runtimes stopped, then its folder removed
    for (const d of [child, registry, boot]) {
      const s = await ask({ repo: d, op: 'status' }).catch(() => null)
      if (!s?.pid) continue
      await ask({ repo: d, op: 'stop' }).catch(() => null)
      for (let i = 0; i < 100 && alive(s.pid); i++) await wait(100)
      if (alive(s.pid)) { try { os.kill(s.pid, 'SIGTERM') } catch {} }
      t.absent(alive(s.pid), `nothing left running: ${d.slice(work.length + 1)}`)
    }
    rmSync(work, { recursive: true, force: true })
  }
})

test('a type requested of the real schema registry: a fixture package\'s type in the sources, held by the registry; requested through the child\'s link, kept in its avro layer, in the registry\'s request log; held across a restart; held, not requested again', { timeout: 240000, skip: !have }, async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'runtime-request-type-'))
  const extra = mkdtempSync(join(tmpdir(), 'runtime-fixture-'))
  const boot = viewOf(work, 'boot')
  const child = viewOf(work, 'local/rt')
  const registry = viewOf(work, 'local/avro-registry')
  const NOTE = { type: 'record', name: 'haiccing.testFixture.note', doc: 'A note, the test\'s own.', fields: [{ name: 'text', type: 'string', doc: 'what it says' }] }
  try {
    // a fixture package in a second sources folder: its type only, never placed
    const b = new Bundle()
    b.write('/types/note.avsc', Buffer.from(JSON.stringify(NOTE)))
    mkdirSync(join(extra, 'haiccing'), { recursive: true })
    writeFileSync(join(extra, 'haiccing', 'test-fixture.bundle'), b.toBuffer())
    writeFileSync(join(extra, 'haiccing', 'manifest.json'), JSON.stringify({ packages: { 'haiccing/test-fixture': { file: 'haiccing/test-fixture.bundle' } } }))
    const r = spawnSync(os.execPath(), [BOOT, `--work=${work}`, `--sources=folder:${SOURCES}`, `--sources=folder:${extra}`], { stdio: ['ignore', 'pipe', 'pipe'] })
    t.is(r.status, 0, `the boot, from both sources folders: done ${r.stderr.toString()}`)
    const repoOf = dir => openRepo(p2pgitBackend(join(dir, '.git'), { fs }))
    const typed = async (dir, uri, line, tries = 900) => {
      const offset = drop(dir, asked(line, { from: 'terminal', to: uri, reply: '/haicc/terminal' }))
      let v = null
      for (let i = 0; i < tries && !v; i++) { v = await layer({ repo: repoOf(dir) }, OUTBOX_LAYER).read(nameOf(offset)).then(x => x.value, () => null); if (!v) await wait(100) }
      return v?.returned ?? null
    }
    const listed = await typed(boot, 'local/boot', 'haicc avro-registry avro-registry/types')
    t.ok(listed?.message.split('\n').includes('haiccing/test-fixture/note'), 'the registry holds the fixture\'s type, from the sources')
    t.is((await typed(boot, 'local/boot', `boot/deploy rt ${ME}`))?.status, 'done', 'the child deployed')
    // the child's runtime stopped, its repository opened here, the request made as its runtime makes it
    const s = await ask({ repo: child, op: 'status' })
    await ask({ repo: child, op: 'stop' })
    for (let i = 0; i < 100 && alive(s.pid); i++) await wait(100)
    const backend = p2pgitBackend(join(child, '.git'), { fs })
    const ctx = { work, dir: child, name: 'rt', uri: 'local/rt', backend, repo: openRepo(backend), writer: writer(backend) }
    ctx.types = await typesOf(ctx.repo)
    t.alike(await requestTypes(ctx, ['haiccing/test-fixture/note']), ['haiccing/test-fixture/note'], 'requested through its link, of the registry running')
    t.alike(JSON.parse((await ctx.repo.read('/avro/types/haiccing/test-fixture/note.avsc')).toString()), NOTE, 'kept in its avro layer, its schema as the registry holds it')
    const asks = async () => { const d = layer({ repo: repoOf(registry) }, 'request/done'); const out = []; for (const n of await d.list()) { const v = (await d.read(n)).value; if (v.from === 'local/rt' && v.form?.action === 'get') out.push(v.returned.status) } return out }
    t.alike(await asks(), ['done'], 'in the registry\'s request log: one get from the child, done')
    // started again: held across the restart; held, not requested again
    const back = await start({ repo: child })
    t.ok(back?.pid, 'its runtime started again')
    const again = { ...ctx, repo: repoOf(child) }
    again.types = await typesOf(again.repo)
    t.alike([again.types.held.includes('haiccing/test-fixture/note'), await requestTypes(again, ['haiccing/test-fixture/note']), await asks()], [true, [], ['done']], 'held after the restart; asked again: nothing requested')
  } finally {
    for (const d of [child, registry, boot]) {
      const st = await ask({ repo: d, op: 'status' }).catch(() => null)
      if (!st?.pid) continue
      await ask({ repo: d, op: 'stop' }).catch(() => null)
      for (let i = 0; i < 100 && alive(st.pid); i++) await wait(100)
      if (alive(st.pid)) { try { os.kill(st.pid, 'SIGTERM') } catch {} }
      t.absent(alive(st.pid), `nothing left running: ${d.slice(work.length + 1)}`)
    }
    for (const f of [work, extra]) rmSync(f, { recursive: true, force: true })
  }
})
