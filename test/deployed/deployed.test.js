// The runtime package deployed, in an install of the test's own: floating,
// away from any platform there is. A work folder in the temporary folder,
// the boot run from the sources (SOURCES: the boot component's bundle and
// the packages'), then this package deployed as a child by a request, as
// the haicc command would. What the package brings to an mrepo checked
// where a deploy put it: its layers, the avro layer with its variants and
// no types (nothing preloaded), its service state's records against the
// service package's type, a request through its runtime taken in with
// no type check, its validation tests run in it; a type requested of the
// real registry, its answer read by the fixed reader. Its runtimes
// stopped, the folder removed.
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
import { asked, drop, layer, streamOf, OUTBOX_LAYER, SERVICE_STATE, HOOKS, MANIFEST } from '../../modules/pear-full-square/mrepo-base-request/index.js'
import { nameOf, pathOf, latest } from '../../modules/pear-full-square/mycelium-topic-folder/index.js'
import { typeOf, compatible, partsOf } from '../../modules/pear-full-square/mycelium-avro/index.js'
import { ask, viewOf, start, typesOf, requestTypes } from '../../modules/pear-full-square/mrepo-base-runtime/index.js'
import { query } from '../../modules/pear-full-square/mrepo-base-xpath/index.js'

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const alive = pid => spawnSync('kill', ['-0', String(pid)], { stdio: 'ignore' }).status === 0
const SOURCES = resolve(process.env.SOURCES || join(pkg, '..', '..', 'sources'))
const BOOT = join(SOURCES, 'haiccing', 'base-component-boot.bundle')
const ME = 'haiccing/base-package-runtime'
const have = existsSync(BOOT) && existsSync(join(SOURCES, `${ME}.bundle`))
// the variants the package's structure lays, at their positions, each the
// type of what is there
const LAID = {
  'haicc/inbox': `${ME}/request/stream/record`,
  'haicc/outbox': `${ME}/request/stream/record`,
  'request/done': `${ME}/request/stream/record`,
  'runtime/identity': `${ME}/identity/record`,
  'runtime/service-state': 'haiccing/base-package-service/service-state/record',
  'runtime/hooks': `${ME}/hooks/record`,
  protocols: 'haiccing/base-package-protocol/active-protocols/record',
  'packages/manifest': 'haiccing/base-package-boot/package-manifest/record',
  links: `${ME}/link-index/record`,
  'avro/types': 'haiccing/base-component-avro-registry/held-types/record',
  'avro/registry/link': `${ME}/link/record`,
  'xpath/log': `${ME}/xpath-request/stream/record`
}
const VARIANTS = Object.keys(LAID).map(p => `/avro/variants/${p}.json`)
// a type file's schema: this package's own, or a package's bundle's
const schemaIn = name => JSON.parse(readFileSync(join(pkg, 'types', `${name}.avsc`), 'utf8'))

test('the package deployed by a boot of the test\'s own: its avro layer laid in with its variants and no types, in every mrepo; its actions\' reads in its XPath log; a request through its runtime taken in with no type check; a protocol deactivated and activated; help on a command; feedback on a command, read back; its validation tests run in it', { timeout: 240000, skip: !have }, async (t) => {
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
    const typesIn = async repo => Object.keys((await latest(repo, '/avro/types'))?.value?.types ?? {})
    const variantsIn = async repo => Object.fromEntries(await Promise.all(VARIANTS.map(async p => [p, await repo.read(p).then(b => JSON.parse(b.toString()), () => null)])))
    t.alike(await typesIn(mine), [], 'its avro layer: no types laid in, nothing preloaded')
    t.alike(await variantsIn(mine), Object.fromEntries(Object.entries(LAID).map(([p, type]) => [`/avro/variants/${p}.json`, { type }])), 'its variants at their positions, each what is there by its type\'s URI, as the package\'s structure gives them')
    t.alike(await Promise.all(['request/pending/default', 'request/execute'].map(p => mine.find(`/avro/variants/${p}.json`))), [null, null], 'none for pending nor execute: folders')
    // its laid first record, checked against service-state as the service
    // package installed with it declares it (its list carries it): the
    // record carrying it composed from this package's record
    const service = JSON.parse(Bundle.from(readFileSync(join(child, 'packages', 'haiccing', 'base-package-service.bundle'))).read('/types/service-state.avsc').toString())
    const named = {}
    typeOf(schemaIn('json'), named)
    const RECORD = schemaIn('record')
    typeOf(service, named)
    const stateRecord = typeOf({ ...RECORD, name: `${service.name}.${partsOf(RECORD.name).type}`, fields: [...RECORD.fields, { name: 'value', type: ['null', service.name], default: null, doc: 'its value' }] }, named)
    const states = []
    for (const [p] of (await mine.select(`${SERVICE_STATE}/*`)).sort(([a], [b]) => (a < b ? -1 : 1))) states.push(JSON.parse((await mine.read(p)).toString()))
    t.alike(states.map(r => r.value.state), ['booted', 'initialised', 'started'], 'its service state a topic: the laid first record, booted, then each move its commission made')
    t.ok(states.every(r => compatible(stateRecord, r).valid && r.headers.valueType === 'haiccing/base-package-service/service-state'), 'each compatible with service-state/record, the service package\'s type read from its bundle installed with this one, its value\'s type named')
    t.alike([states[0].timestamp, (await mine.find(`${SERVICE_STATE}/first.json`)), (await mine.find(pathOf(SERVICE_STATE, states[0].offset))) !== null], [JSON.parse(readFileSync(join(pkg, 'mrepo', 'runtime', 'service-state', 'first.json'))).timestamp, null, true], 'the laid record stamped as it was laid: under its offset, its timestamp as the package wrote it')
    t.ok(await Promise.all(VARIANTS.map(async p => (await mine.read(p)).equals(readFileSync(join(pkg, 'mrepo', ...p.slice(1).split('/')))))).then(all => all.every(Boolean)), 'each the bytes of the package\'s mrepo/avro/variants/: laid in as any structure is')
    t.alike(JSON.parse((await mine.read('/avro/.layer.json')).toString()).mode, 'non-atomic', 'its config laid in with it: a cache, this machine\'s')
    t.absent(existsSync(join(child, 'avro')), 'no folder of it on disk: read from its repository')
    for (const [name, dir] of [['the boot mrepo', boot], ['the schema registry', registry]]) t.alike([await typesIn(repoOf(dir)), await variantsIn(repoOf(dir))], [[], await variantsIn(mine)], `${name}: no types, the same variants, as every mrepo this package is in`)
    // the link to the schema registry: its package's setup, from the package that defines the mrepo; the registry's package carries none
    const linkOf = async dir => (await latest(repoOf(dir), '/avro/registry/link'))?.value ?? null
    t.alike([await linkOf(child), await linkOf(boot), await linkOf(registry)], [{ uri: 'local/avro-registry' }, { uri: 'local/avro-registry' }, null], 'the link to the registry in its avro layer, its topic\'s latest record: the child\'s (this package defining it), the boot mrepo\'s; the registry none')
    // the new topics, read by their latest records: the hooks, the manifest, the active protocols, the links' index
    t.alike(Object.keys((await latest(mine, HOOKS)).value.hooks).sort(), ['boot', 'commission', 'initialise'], 'its hooks: one record, the document by transition, its package\'s .haicc files laid')
    t.alike((await latest(mine, MANIFEST)).value.packages.map(p => p.name), JSON.parse(readFileSync(join(pkg, 'mrepo', 'packages', '.layer.json'))).packages, 'its packages manifest\'s latest: its packages in deploy order, an array')
    t.alike(Object.keys((await latest(mine, '/protocols')).value.protocols).sort(), ['haici', 'help', 'info', 'protocol', 'runtime', 'service'], 'its active protocols\' latest: those its boot hook activated, and the protocol protocol')
    const indexOf = async dir => (await latest(repoOf(dir), '/links'))?.value?.links ?? []
    t.alike(await indexOf(child), [{ mount: 'avro/registry/link', uri: 'local/avro-registry' }], 'its links\' index: its setup\'s, the registry link')
    t.alike((await indexOf(boot)).map(l => [l.mount, l.uri]).sort(), [['avro/registry/link', 'local/avro-registry'], ['main/avro-registry', 'local/avro-registry'], ['main/rt', 'local/rt']], 'the boot mrepo\'s index: its registry link, and each link it deployed, at its mount point')
    t.alike(JSON.parse((await repoOf(boot).read('/avro/variants/main/rt.json')).toString()), { type: `${ME}/link` }, 'the variant at the deploy\'s mount point, naming link')
    t.alike([JSON.parse((await repoOf(boot).read('/avro/shortcuts/main/rt.json')).toString()), await repoOf(boot).find('/main/rt/.shortcuts.json'), (await repoOf(boot).find('/main/rt/.keep'))?.length, await repoOf(boot).find('/main/rt/.node.json')], [{ mrepo: 'local/rt' }, null, 0, null], 'its shortcut beside it, in the avro layer, the mrepo linked there; in main its folder alone, kept by an empty .keep')
    t.alike(await indexOf(registry), [], 'the registry\'s index: none, laid empty by its package')
    // a flat topic read logically, by the variant its package laid
    // (base-docs-xpath, "Structure at a medium transition"): the service
    // state's records, the latest first, as its latest record says
    const reader = { node: u => mine.node(u), children: n => mine.children(n), bytes: n => mine.bytes(n), step: (e, l, fn) => fn() }
    const flat = await query(reader, ['runtime', 'service-state/*'], { mode: 'logical' })
    const [first] = await flat.take(1)
    t.alike([flat.metadata().physical.type, flat.metadata().physical.variant, (await first.content()).offset], ['topic-folder', 'haiccing/base-package-service/service-state/record', (await latest(mine, SERVICE_STATE)).offset], 'the service state, a flat topic by its laid variant: take(1) its latest record')

    // the readers switched over (base-docs-xpath, "XPath everywhere,
    // logically", "Where it holds"): each read an action made of a topic's
    // latest an XPathRequest in the child's XPath log, by its layer and its
    // query: the boot hook's activations (the active protocols), the
    // commission's transitions (the hooks, the service state), the info
    // extract (the manifest)
    const readsIn = dir => { const l = streamOf(join(dir, 'xpath', 'log')); return new Set(l.list({ ascending: true }).map(o => `${l.read(o).value.layer} ${l.read(o).value.query}`)) }
    const read = readsIn(child)
    t.ok(['protocols *', 'runtime hooks/*', 'runtime service-state/*', 'packages manifest/*'].every(q => read.has(q)), `its actions' reads through exec.xpath, in its XPath log: ${[...read].sort().join('; ')}`)
    const deploys = readsIn(boot)
    t.ok(['main rt', 'links *'].every(q => deploys.has(q)), `the deploy's reads in the boot mrepo, through exec.xpath, in its XPath log (what is at the position, the links' index): ${[...deploys].sort().join('; ')}`)

    // a request through its runtime, taken in with no type check
    const s = await ask({ repo: child, op: 'status' })
    t.alike([s?.repository.uri, s?.boot.state], ['local/rt', 'done'], 'its runtime running, its boot hook done')
    const info = await typed(child, 'local/rt', 'info/get')
    t.is(info?.status, 'done', 'a request into its inbox: taken in, done')
    const odd = await typed(child, 'local/rt', 'info/get', { more: 1 })
    t.is(odd?.status, 'done', 'one with a field its type does not name: taken in all the same, no type checked (internal is trusted)')
    // protocol/deactivate and activate in a real execution: the active
    // protocols read and changed through exec.xpath
    const off = await typed(child, 'local/rt', 'protocol/deactivate . info')
    const without = Object.keys((await latest(mine, '/protocols')).value.protocols).sort()
    const on = await typed(child, 'local/rt', 'protocol/activate . info')
    t.alike([off?.status, without, on?.status, Object.keys((await latest(mine, '/protocols')).value.protocols).sort()], ['done', ['haici', 'help', 'protocol', 'runtime', 'service'], 'done', ['haici', 'help', 'info', 'protocol', 'runtime', 'service']], 'deactivated, then activated again: each done, the active protocols changed')
    // --flags help in a real execution: the command explained where it
    // would run, not run (info still active); the service state read
    // through exec.xpath, the help request's own entry in the XPath log
    const HELPED = 'protocol/deactivate . info --flags help'
    const helped = await typed(child, 'local/rt', HELPED)
    const h = helped?.message.split('\n') ?? []
    t.alike([helped?.status, h[0], h[1], h[2], h[3], h[5], h[6]], ['done', 'protocol/deactivate . info: An active protocol made inactive again: taken out of the active protocols.', 'Taken here, now.', 'Arguments: protocol.', 'Where: ., in main of local/rt, its service started; the root of main.', 'To run it: protocol/deactivate . info', 'To read more: info/get haiccing/base-package-protocol/deactivate'], 'help: the command explained in words, a line each: what it does, the door here and now, its arguments, where it stands (its unique URI, its service started, what the position is), to run it, to read more')
    t.ok(h[4]?.startsWith('Offered here: ') && h[4].includes('protocol (activate, deactivate') && h[4].includes('help (annotate)'), `what is offered there, by name, grouped by protocol: ${h[4]}`)
    // help/annotate with no command: the position described, each action
    // offered there a line
    const described = (await typed(child, 'local/rt', 'help/annotate .'))?.message.split('\n') ?? []
    t.alike([described[0], described[1], described.at(-1)], ['Where: ., in main of local/rt, its service started; the root of main.', 'Offered here:', 'To read more: info/get'], 'with no command: where it stands, what is offered, where to read more')
    t.ok(described.includes('- protocol/deactivate protocol: An active protocol made inactive again: taken out of the active protocols.'), 'an action offered a line, its arguments as its config names them')
    t.ok(Object.hasOwn((await latest(mine, '/protocols')).value.protocols, 'info'), 'the command not run: info still active')
    const log = streamOf(join(child, 'xpath', 'log'))
    t.ok(log.list({ ascending: true }).map(o => log.read(o).value).some(v => v.command === HELPED && v.layer === 'runtime' && v.query === 'service-state/*'), 'the service state read through exec.xpath: the help request\'s own entry in the XPath log')
    // --flags feedback in a real execution: recorded where the command
    // would run, not run (info still active); read back with haici/read,
    // the request's own entry found in its record in request/done
    const fed = await typed(child, 'local/rt', 'protocol/deactivate . info --flags feedback it should say what stops working')
    const id = /recorded: request (\d+)\./.exec(fed?.message ?? '')?.[1]
    t.alike([fed?.status, fed?.message], ['done', `Feedback on protocol/deactivate . info recorded: request ${id}. To read it back: haici/read .`], 'feedback: recorded, said in words, its request\'s id')
    t.ok(Object.hasOwn((await latest(mine, '/protocols')).value.protocols, 'info'), 'the command not run: info still active')
    const back = await typed(child, 'local/rt', 'haici/read .')
    t.alike([back?.status, back?.message.split('\n')], ['done', ['1 feedback recorded here, newest first:', `request ${id}: protocol/deactivate . info: it should say what stops working`]], 'read back with haici/read: the request it is in, the command and the text')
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
    t.alike(JSON.parse((await latest(ctx.repo, '/avro/types')).value.types['haiccing/test-fixture/note'].text), NOTE, 'kept in its avro layer, the types held\'s latest record, its schema as the registry holds it: its answer, of the registry\'s schema type, read by the fixed reader, nothing preloaded')
    const asks = async () => { const d = layer({ repo: repoOf(registry) }, 'request/done'); const out = []; for (const n of await d.list()) { const v = (await d.read(n)).value; if (v.from === 'local/rt' && v.form?.action === 'get') out.push(v.returned.status) } return out }
    t.alike(await asks(), ['done'], 'in the registry\'s request log: one get from the child, done')
    // started again: held across the restart; held, not requested again
    const back = await start({ repo: child })
    t.ok(back?.pid, 'its runtime started again')
    const again = { ...ctx, repo: repoOf(child) }
    again.types = await typesOf(again.repo)
    t.alike([again.types.type('haiccing/test-fixture/note').name, await requestTypes(again, ['haiccing/test-fixture/note']), await asks()], ['haiccing.testFixture.note', [], ['done']], 'held after the restart; asked again: nothing requested')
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
