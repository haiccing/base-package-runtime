// The package's core types, as it declares them (types/<name>.avsc), checked
// with the engine: each a valid schema, named by its package, documented
// throughout; examples of a request on its way, as plain JSON, valid as
// them, the same after AVRO and back; a record, a data container, its
// headers a map of json naming its value's type, and with its value a
// composition, its value ["null", T] (a tombstone: none); the hooks
// document and the links' index; the variants its structure lays; the laid
// records. No runtime is started: what
// the modules write, by code made for it, checked against the types at
// build time, by compatibility (base-docs-avro, "Build time and runtime
// apart").
import test from '../../modules/node_modules/brittle/index.js'
import { readFileSync, readdirSync, statSync, existsSync } from '../../modules/node_modules/bare-fs/index.js'
import { join, dirname } from '../../modules/node_modules/bare-path/index.js'
import { fileURLToPath } from '../../modules/node_modules/bare-url/index.js'
import { typeOf, valid, compatible, readAs, is, uriOf, partsOf, primitiveOf, wholeOf, fingerprint } from '../../modules/pear-full-square/mycelium-avro/index.js'
import { avro } from '../../modules/pear-full-square/mycelium-value/index.js'
import { asked, filled, understood, noted, measured, returned, requestRecord, identityRecord, hooksRecord, REQUEST as REQUEST_URI, IDENTITY_TYPE, wrapped, unread, FLAGS, NONE } from '../../modules/pear-full-square/mrepo-base-request/index.js'
import { record as recordOf, next } from '../../modules/pear-full-square/mycelium-topic-folder/index.js'
import { relinked } from '../../modules/pear-full-square/mrepo-base-xpath/index.js'
import { xpathRecordOf, XPATH_REQUEST as XPATH_REQUEST_URI } from '../../modules/pear-full-square/mrepo-base-execute/index.js'

const here = dirname(fileURLToPath(import.meta.url))
const schemaOf = name => JSON.parse(readFileSync(join(here, '..', '..', 'types', `${name}.avsc`), 'utf8'))
const plain = v => JSON.parse(JSON.stringify(v))
// a doc on a type and on every field, all the way down
const documented = s => {
  if (Array.isArray(s)) return s.every(documented)
  if (!s || typeof s !== 'object') return true
  if (s.type === 'array') return documented(s.items)
  if (s.type === 'map') return documented(s.values)
  if (s.type !== 'record') return true
  return Boolean(s.doc) && s.fields.every(f => Boolean(f.doc) && documented(f.type))
}
// The types, loaded as the package declares them: json before the record
// (its headers a map of it), the attachment before the request (it names
// it).
const named = {}
const JSON_ = schemaOf('json')
const VALUE_TYPE = schemaOf('value-type/json')
const RECORD = schemaOf('record')
const ATTACHMENT = schemaOf('attachment')
const REQUEST = schemaOf('request')
const VARIANT = schemaOf('variant')
const IDENTITY = schemaOf('identity')
const SCRIPT = schemaOf('script')
const HOOK = schemaOf('hook/script')
const LINK = schemaOf('link')
const LINK_INDEX = schemaOf('link-index')
const SHORTCUT = schemaOf('shortcut')
const HOOKS = schemaOf('hooks')
const XPATH_REQUEST = schemaOf('xpath-request')
const STREAM = schemaOf('stream/record')
const json = typeOf(JSON_, named)
const valueType = typeOf(VALUE_TYPE, named)
const record = typeOf(RECORD, named)
const attachment = typeOf(ATTACHMENT, named)
const request = typeOf(REQUEST, named)
const variant = typeOf(VARIANT, named)
const identity = typeOf(IDENTITY, named)
const script = typeOf(SCRIPT, named)
const hook = typeOf(HOOK, named)
const linkType = typeOf(LINK, named)
const linkIndex = typeOf(LINK_INDEX, named)
const shortcut = typeOf(SHORTCUT, named)
const xpathRequest = typeOf(XPATH_REQUEST, named)
const stream = typeOf(STREAM, named)
const hooks = typeOf(HOOKS, named)
// every type file the package declares, at any depth below types/, by its path
const declared = (function all (rel) { const d = join(here, '..', '..', 'types', rel); return readdirSync(d).sort().flatMap(n => statSync(join(d, n)).isDirectory() ? all(rel ? `${rel}/${n}` : n) : n.endsWith('.avsc') ? [(rel ? `${rel}/${n}` : n).slice(0, -5)] : []) })('')
const ALL = [JSON_, VALUE_TYPE, RECORD, ATTACHMENT, REQUEST, VARIANT, IDENTITY, SCRIPT, HOOK, LINK, LINK_INDEX, SHORTCUT, HOOKS, XPATH_REQUEST, STREAM]
// A carrier with its value: a variant of its base, the base's fields and
// its value, of the value's own type or none (["null", T]: a record with no
// value a tombstone, its topic's datum gone: base-docs-avro, "A delete, a
// tombstone"); named from the type it carries, its full name followed by
// the base's core name, the core name last (base-docs-avro, "Names":
// haiccing/base-package-runtime/request/record).
const carrying = (base, value) => typeOf({ ...base, name: `${value}.${partsOf(base.name).type}`, fields: [...base.fields, { name: 'value', type: ['null', value], default: null, doc: 'its value; none: a tombstone' }] }, { ...named })

// A request as it arrives, as plain JSON: the line as typed and who asked.
const ARRIVED = { command: 'crud/read swarms', from: 'terminal', to: 'local/host', reply: '/haicc/terminal', number: null, parent: null, sent: null, form: null, processing: { log: [], metrics: null, changed: [], waiting: null, continuation: null }, returned: null }
const FORM = { protocol: 'crud', action: 'read', uri: ['main', 'swarms'], args: [], flags: { ...NONE, log: 'info' } }
const PROCESSED = {
  log: [{ time: '2026-11-26T10:00:00.120Z', level: 'info', event: 'request.metrics', line: 'Done in 12 ms: 2 reads, 1 select.' }],
  metrics: { ms: 12, reads: 2, selects: 1, puts: 0, removes: 0, commits: 0 },
  changed: [],
  waiting: null,
  continuation: null
}
const DONE = { ...ARRIVED, form: FORM, processing: PROCESSED, returned: { status: 'done', message: 'Deployed host as local/host, from haiccing/base-component-haicc.\nIts service is started.', attachments: [] } }
const FAILED = { ...ARRIVED, command: 'crud/update swarms', form: { ...FORM, action: 'update' }, processing: { ...PROCESSED, log: [{ time: '2026-11-26T10:00:00.120Z', level: 'error', event: 'request.failed', line: 'Refused at the door: no action crud update.' }] }, returned: { status: 'failed', message: 'Refused here: crud has no action update (create, read, delete).\nTo see what it offers: help/annotate swarms crud', attachments: [] } }

test('the types the package declares: valid schemas, named by the package, documented throughout', (t) => {
  t.alike(declared, ['attachment', 'hook/script', 'hooks', 'identity', 'json', 'link-index', 'link', 'record', 'request', 'script', 'shortcut', 'stream/record', 'value-type/json', 'variant', 'xpath-request'], 'its types, at any depth below types/: a declared variant below its base\'s folder')
  t.alike(ALL.map(s => uriOf(s.name)).sort(), declared.map(d => `haiccing/base-package-runtime/${d}`).sort(), 'each name its URI')
  t.alike([record, request, attachment, variant, identity, script, hook].map(x => x.name), ['haiccing.basePackageRuntime.record', 'haiccing.basePackageRuntime.request', 'haiccing.basePackageRuntime.attachment', 'haiccing.basePackageRuntime.variant', 'haiccing.basePackageRuntime.identity', 'haiccing.basePackageRuntime.script', 'haiccing.basePackageRuntime.hook.script'], 'named by its organisation, its package, its name')
  t.alike([wholeOf(json).name, wholeOf(valueType).name], ['haiccing.basePackageRuntime.json', 'haiccing.basePackageRuntime.valueType.json'], 'json and its subtype: named (a logical type\'s name read by wholeOf)')
  t.ok(ALL.every(documented), 'a doc on each and on every field, all the way down')
  t.alike(VARIANT.fields.map(f => f.name), ['type'], 'the variant: the URI of the type of what is at a position')
  t.alike(RECORD.fields.map(f => f.name), ['topic', 'key', 'offset', 'timestamp', 'headers'], 'the record: a container, no value in its base')
  t.alike(REQUEST.fields.map(f => f.name), ['command', 'from', 'to', 'reply', 'number', 'parent', 'sent', 'form', 'processing', 'returned'], 'the request: what was asked and by whom, its number, its parent, its subrequest sent, the form, the processing, what is returned')
  t.alike(ATTACHMENT.fields.map(f => f.name), ['name', 'type', 'content', 'at'], 'the attachment, a wrapper: what it is, its content\'s type, its content as bytes, or where its value is')
  t.alike([IDENTITY, SCRIPT, HOOK].map(s => s.fields.map(f => f.name)), [['uri'], ['text'], ['text']], 'the identity, { uri }; a script and a hook, { text }')
  t.ok(is(hook, script).is, 'a hook is a script: one core type, its declared variant')
  t.ok(is(stream, record).is, 'a stream\'s record is a record: one core type, its declared variant by storage')
  t.not(fingerprint(hook), fingerprint(script), 'a declared variant: its own name, its own fingerprint')
  t.absent(/"json"|\.json"/.test(JSON.stringify([REQUEST, ATTACHMENT, VARIANT, IDENTITY, SCRIPT, HOOK, LINK, LINK_INDEX, HOOKS])), 'no json elsewhere, no any: every field of a concrete type (the record\'s headers alone a map of it)')
  t.alike([LINK.fields.map(f => f.name), LINK_INDEX.fields.map(f => f.name), HOOKS.fields.map(f => f.name)], [['uri', 'mount', 'at', 'folder', 'how', 'package', 'packages', 'layers', 'scripts', 'runtime', 'commission', 'service'], ['links'], ['hooks']], 'the link, its URI and what a mount point needs beside it; the documents, a named record of one field each, the array or the map')
  t.ok(LINK.fields.every(f => /Read by /.test(f.doc)), 'each of the link\'s fields: its reader named (or none yet)')
})

test('json, the base of JSON encapsulated types, and its subtype value-type/json: in JSON and memory the value itself, in AVRO\'s binary its text; told apart by name; the header valueType read as its of says', (t) => {
  t.alike([JSON_.logicalType, VALUE_TYPE.logicalType, JSON_.type, VALUE_TYPE.type], ['json', 'json', 'record', 'record'], 'a logical type on a named record of one string')
  t.not(fingerprint(json), fingerprint(valueType), 'two subtypes, distinct fingerprints: their names')
  t.is(VALUE_TYPE.of, 'avro/string', 'value-type/json: of avro/string')
  const of = primitiveOf(VALUE_TYPE.of)
  t.alike(valid(of, REQUEST_URI), { valid: true }, 'a valueType value read as its of: a string')
  t.alike([...valueType.toBuffer(REQUEST_URI)], [...of.toBuffer(JSON.stringify(REQUEST_URI))], 'in AVRO\'s binary: its JSON text, byte for byte a string\'s')
  t.alike(plain(json.fromBuffer(json.toBuffer({ any: [1, 'two', null] }))), { any: [1, 'two', null] }, 'json: any JSON value, through AVRO and back')
})

test('a request on its way, as plain JSON: as it arrives, done, failed; the same after AVRO and back', (t) => {
  for (const [what, r] of [['as it arrives', ARRIVED], ['done', DONE], ['failed', FAILED]]) {
    t.alike(valid(request, r), { valid: true }, `${what}: valid as the request`)
    t.alike(plain(readAs(request, request, r)), r, `${what}: through AVRO and back, the same structure`)
  }
  t.alike(valid(request, { command: 'crud/read swarms' }), { valid: true }, 'the line alone: a request')
  // admitted: its number; a subrequest sent on: where it went and its confirmation, the parent waiting, the answer passed back; the subrequest: its parent; a job's: resumed
  const sentOn = { ...ARRIVED, number: 4, sent: { at: 'host', mrepo: 'local/host', folder: 'mrepos/local/host', offset: 1795482773436 }, form: FORM, processing: { ...PROCESSED, waiting: { resume: false } } }
  const child = { ...ARRIVED, from: 'local/boot', reply: '/local/host/haicc/outbox', number: 2, parent: { mrepo: 'local/boot', number: 4 }, form: FORM, processing: PROCESSED, returned: DONE.returned }
  const job = { ...ARRIVED, number: 5, form: FORM, processing: { ...PROCESSED, waiting: { resume: true } } }
  t.alike(valid(request, sentOn), { valid: true }, 'waiting for a subrequest sent on: its number, where it went, the confirmation, how it continues')
  t.alike(plain(readAs(request, request, sentOn)), sentOn, 'through AVRO and back, the same')
  t.alike(valid(request, child), { valid: true }, 'the subrequest completed: its number there, its parent')
  t.alike(plain(readAs(request, request, child)), child, 'through AVRO and back, the same')
  t.alike(valid(request, job), { valid: true }, 'waiting for a job: resumed, nothing sent')
  t.alike(plain(readAs(request, request, { ...job, processing: { ...PROCESSED, waiting: {} } })).processing.waiting, { resume: false }, 'through AVRO and back: resume false, from its default')
  t.alike(valid(request, { ...sentOn, sent: { ...sentOn.sent, folder: null } }).problems.map(p => p.at), ['sent/folder'], 'sent with no folder: not one, the place said')
  t.alike(plain(readAs(request, request, { command: 'crud/read swarms' })), { ...ARRIVED, from: null, to: null, reply: null }, 'what is left out, from its default')
  t.alike(valid(request, { ...DONE, returned: { message: 'no status' } }).problems.map(p => p.at), ['returned/status'], 'a returned with no status: not one, the place said')
  t.alike(valid(request, { ...DONE, form: { ...FORM, args: [1] } }).problems.map(p => p.at), ['form/args/0'], 'an argument that is no text: not one, the place said')
  t.absent(valid(request, { ...DONE, processing: { ...PROCESSED, log: [{ level: 'info', event: 'x', found: 1 }] } }).valid, 'a log entry of today\'s shape, its data beside it and no line: not one')
  t.alike(valid(request, { ...DONE, output: { deployed: 'host' } }).problems, [{ at: '', expected: 'haiccing.basePackageRuntime.request' }], 'strict: a field the request does not name (today\'s output): not one')
  t.alike(valid(request, { ...DONE, returned: { ...DONE.returned, again: true } }).problems.map(p => p.at), ['returned'], 'strict inside too: a field what is returned does not name')
  t.absent(valid(request, { protocol: 'crud', action: 'read', uri: ['main', 'swarms'], args: [], command: 'crud/read swarms', output: [] }).valid, 'a request of today\'s shape, its form and its output beside each other: not one')
})

test('the record, a data container: its headers a map of json naming its value\'s type; a record carrying a request a composition, read by the base, its value skipped', (t) => {
  const stream = carrying(RECORD, REQUEST.name)
  t.is(stream.name, 'haiccing.basePackageRuntime.request.record', 'named from the type it carries, the core name last: haiccing/base-package-runtime/request/record')
  const stored = { topic: '/local/host/request/done', key: null, offset: 1795482773435, timestamp: '2026-11-26T10:00:00.000Z', headers: { valueType: REQUEST_URI }, value: DONE }
  t.alike(valid(stream, stored), { valid: true }, 'a request in its record, as plain JSON: valid as the composed record')
  t.alike(plain(readAs(stream, stream, stored)), stored, 'through AVRO and back, the same, its headers with it')
  t.ok(is(stream, record).is, 'is: one core type, record')
  t.alike(plain(readAs(stream, record, stored, { like: false })), { topic: '/local/host/request/done', key: null, offset: 1795482773435, timestamp: '2026-11-26T10:00:00.000Z', headers: { valueType: REQUEST_URI } }, 'read as the base: the container, its headers naming the value\'s type; nothing of its value')
  const { value, ...container } = stored
  t.alike(valid(record, { ...container, headers: { valueType: REQUEST_URI, other: { any: [1] } } }), { valid: true }, 'the headers: any JSON value a header')
  t.absent(valid(stream, { ...stored, value: { returned: 5 } }).valid, 'a value that is not the composed record\'s type: not valid')
  t.absent(valid(record, stored).valid, 'strict: the base alone does not take a value it does not name; it reads one, as a composition\'s')
  t.alike(valid(stream, { ...stored, value: null }), { valid: true }, 'a tombstone: a record with no value, valid as the composed record (its value ["null", T])')
  t.alike(plain(readAs(request, request, stored.value)), DONE, 'the request out of its record: whole, on its own')
})

test('an attachment: a wrapper carrying its content as bytes by the type it names; or pointed to; one fixed type, whatever its content', (t) => {
  // a value into the wrapper: AVRO's binary by its type (mycelium-value), base64 text in JSON and in memory
  const wrap = (name, type, handler, value) => ({ name, type, content: handler.encode(value).toString('base64'), at: null })
  const page = '# deploy\n\nBuilds a child mrepo.\n'
  const text = wrap('The page boot/deploy', 'avro/string', avro(primitiveOf('avro/string')), page)
  t.alike(valid(attachment, text), { valid: true }, 'a text, a type of AVRO\'s own by its URI: valid as the attachment')
  t.is(avro(primitiveOf('avro/string')).decode(Buffer.from(text.content, 'base64')), page, 'its content read by the type its URI names: the value')
  t.alike(plain(readAs(attachment, attachment, text)), text, 'through AVRO and back, the same: bytes there, base64 text here')
  // content of a package's own type: the wrapper the same type, nothing of the content's type needed to check it
  const done = { ...DONE, returned: { status: 'done', message: 'Done.', attachments: [] } }
  const whole = wrap('The request as it was done', 'haiccing/base-package-runtime/request', avro(request), done)
  t.alike(valid(attachment, whole), { valid: true }, 'a record as content: the same wrapper, valid by the attachment type alone')
  t.alike(plain(avro(request).decode(Buffer.from(whole.content, 'base64'))), done, 'read by the type it names: the value')
  const pointed = { name: 'The request log of local/host', type: 'haiccing/base-package-runtime/request', content: null, at: 'local/host/request/done' }
  t.alike(valid(attachment, pointed), { valid: true }, 'pointed to: no content, where its value is')
  t.alike(valid(attachment, { name: 'a', type: 'avro/string' }), { valid: true }, 'neither written: none, by default')
  t.absent(valid(attachment, { ...text, content: 'not base64!' }).valid, 'content that is no base64: not an attachment')
  t.absent(valid(attachment, { ...text, value: page }).valid, 'strict: no value beside it, no variant of it')
  const answered = { ...DONE, returned: { status: 'done', message: 'The page boot/deploy, attached.', attachments: [text, pointed] } }
  t.alike(valid(request, answered), { valid: true }, 'a request with its attachments, one carried, one pointed to: checked whole')
  t.alike(plain(readAs(request, request, answered)), answered, 'through AVRO and back, the same')
})

test('the flags: a field of the type each flag there is, by its declaration; one that stands alone a boolean, one that takes a value a text', (t) => {
  const fields = REQUEST.fields.find(f => f.name === 'form').type[1].fields.find(f => f.name === 'flags').type.fields
  t.alike(fields.map(f => f.name).sort(), Object.keys(FLAGS).sort(), 'every flag declared a field, every field a flag declared')
  for (const f of fields) t.alike([f.type, f.default], FLAGS[f.name].values === null ? ['boolean', false] : [['null', 'string'], null], `${f.name}: its type and what it is when not written`)
  t.alike(valid(request, { ...ARRIVED, form: { ...FORM, flags: { ...NONE, nope: true } } }), { valid: false, problems: [{ at: 'form/flags', expected: 'haiccing.basePackageRuntime.requestFlags' }] }, 'a flag there is none of: not a request')
  t.alike(valid(request, { ...ARRIVED, form: { ...FORM, flags: { ...NONE, physical: 'yes' } } }).valid, false, 'a value of another type: not a request')
  t.alike(valid(request, { ...ARRIVED, form: { ...FORM, flags: { ...NONE, help: true } } }).valid, true, 'the help flag a field of its own, a boolean')
  t.alike(valid(request, { ...ARRIVED, form: { ...FORM, flags: { ...NONE, feedback: 'too slow' } } }).valid, true, 'the feedback flag a field of its own, its text')
})

test('what the request module makes is the request: each step of its way compatible with the type, the same after AVRO and back', (t) => {
  const protocols = { crud: { default: 'read', actions: { read: { uris: ['**'] } } } }
  const a = asked('crud/read swarms --flags log=debug', { from: 'terminal', to: 'local/host', reply: '/haicc/terminal' })
  const u = understood(a, protocols, ['main'])
  const n = measured(noted(u, 'info', 'request.metrics', 'Done in 12 ms: 2 reads, 1 select.'), { ms: 12, reads: 2, selects: 1 })
  const d = returned(n, 'done', 'Two nodes at swarms.', [{ name: 'The request log of local/host', type: 'haiccing/base-package-runtime/request', at: 'local/host/request/done' }, { name: 'A text', type: 'avro/string', content: avro(primitiveOf('avro/string')).encode('said').toString('base64') }])
  const f = returned(n, 'failed', 'Refused here: crud has no action update.')
  const given = filled({ protocol: 'crud', action: 'read', uri: ['main', '.'], args: [1], flags: { physical: true } }, { from: 'local/host', parent: { mrepo: 'local/host', number: 3 } })
  for (const [what, r] of [['asked', a], ['understood', u], ['noted and measured', n], ['returned done, an attachment', d], ['returned failed', f], ['a form filled in', given]]) {
    t.alike(compatible(request, r), { valid: true }, `${what}: compatible with the request, read as it by AVRO's resolution`)
    t.alike(plain(readAs(request, request, r)), r, `${what}: through AVRO and back, the same`)
  }
  t.alike(compatible(request, unread({ reply: '/terminal' })), { valid: true }, 'what stands for something that is no request (unread): compatible with the request')
})

test('what the request module writes around a request and beside it, checked at build time by compatibility: every record names its value\'s type; the identity record; an attachment\'s wrapper the attachment', (t) => {
  const u = understood(asked('crud/read swarms', { from: 'terminal', to: 'local/host', reply: '/haicc/terminal' }), { crud: { actions: { read: { uris: ['**'] } } } }, ['main'])
  const r = returned(u, 'done', 'Read.')
  for (const [what, rec] of [['in the inbox', requestRecord('/haicc/inbox', asked('crud/read swarms', { from: 'terminal' }), 1795482773435)], ['in request/done, keyed', requestRecord('/request/done', r, 1795482773436, '1795482773400')]]) {
    const { value, ...envelope } = rec
    t.alike(compatible(record, envelope), { valid: true }, `${what}: its container compatible with the record`)
    t.is(rec.headers.valueType, 'haiccing/base-package-runtime/request', `${what}: its headers name its value's type, the request`)
    t.alike(compatible(carrying(RECORD, REQUEST.name), rec), { valid: true }, `${what}: with its value, compatible with request/record`)
    t.alike(compatible(carrying(STREAM, REQUEST.name), rec), { valid: true }, `${what}: and with request/stream/record, its topic's variant`)
  }
  const any = recordOf('/t', 'avro/long', 3)
  t.is(any.headers.valueType, 'avro/long', 'any record: its value\'s type named')
  const id = identityRecord('local/host', 1762732800000)
  t.alike([compatible(carrying(RECORD, IDENTITY.name), id), id.headers.valueType, IDENTITY_TYPE], [{ valid: true }, 'haiccing/base-package-runtime/identity', uriOf(IDENTITY.name)], 'the identity record: compatible with identity/record, its value\'s type the identity')
  const after = next('/runtime/identity', IDENTITY_TYPE, { uri: 'local/host' })
  t.alike(compatible(carrying(RECORD, IDENTITY.name), after), { valid: true }, 'the next of a topic: a record of its type')
  const types = { type: uri => primitiveOf(uri) }
  const wrappers = wrapped(types, [{ name: 'A text', type: 'avro/string', value: 'said' }, { name: 'The log', type: 'haiccing/base-package-runtime/request', at: 'local/host/request/done' }, { name: 'Built', type: 'avro/string', content: 'CHNhaWQ=' }])
  for (const w of wrappers) t.alike(compatible(attachment, w), { valid: true }, `an attachment's wrapper (${w.name}): compatible with the attachment`)
  t.alike(compatible(request, returned(u, 'done', 'Attached.', wrappers)), { valid: true }, 'a request with them: compatible whole')
})

test('the variants the package\'s structure lays into an mrepo\'s avro layer: three topics and the runtime layer\'s, no pending or execute, each compatible with the variant type; no types laid in', (t) => {
  const part = join(here, '..', '..', 'mrepo', 'avro')
  t.absent(existsSync(join(part, 'types')), 'no types laid in: nothing preloaded')
  const files = (function all (rel) { return readdirSync(join(part, 'variants', rel)).sort().flatMap(n => statSync(join(part, 'variants', rel, n)).isDirectory() ? all(rel ? `${rel}/${n}` : n) : [rel ? `${rel}/${n}` : n]) })('')
  const of = Object.fromEntries(files.map(f => [f, JSON.parse(readFileSync(join(part, 'variants', f), 'utf8'))]))
  t.alike(of, {
    'haicc/inbox.json': { type: 'haiccing/base-package-runtime/request/stream/record' },
    'haicc/outbox.json': { type: 'haiccing/base-package-runtime/request/stream/record' },
    'request/done.json': { type: 'haiccing/base-package-runtime/request/stream/record' },
    'runtime/hooks.json': { type: 'haiccing/base-package-runtime/hooks/record' },
    'runtime/identity.json': { type: 'haiccing/base-package-runtime/identity/record' },
    'runtime/service-state.json': { type: 'haiccing/base-package-service/service-state/record' },
    'protocols.json': { type: 'haiccing/base-package-protocol/active-protocols/record' },
    'packages/manifest.json': { type: 'haiccing/base-package-boot/package-manifest/record' },
    'links.json': { type: 'haiccing/base-package-runtime/link-index/record' },
    'avro/types.json': { type: 'haiccing/base-component-avro-registry/held-types/record' },
    'avro/registry/link.json': { type: 'haiccing/base-package-runtime/link/record' },
    'xpath/log.json': { type: 'haiccing/base-package-runtime/xpath-request/stream/record' }
  }, 'at their positions, as they are addressed: the three request topics, a stream\'s record carrying a request (request/stream/record); the runtime layer\'s identity, service state and hooks; the active protocols, the packages manifest, the links\' index, the types held, the registry link, the XPath log, each its records\' type, the type its content\'s package\'s; none for request/pending/default nor request/execute (folders)')
  for (const f of files) t.alike(compatible(variant, of[f]), { valid: true }, `${f}: compatible with the variant type`)
})

test('the laid first record of the service state, as the package carries it: a container, its value\'s type named, its offset null (given as it is laid); its value checked where the service package is installed with it (the deployed test)', (t) => {
  const first = JSON.parse(readFileSync(join(here, '..', '..', 'mrepo', 'runtime', 'service-state', 'first.json'), 'utf8'))
  const { value, ...container } = first
  t.alike(compatible(record, container), { valid: true }, 'a container: compatible with the record')
  t.alike([first.topic, first.offset, first.headers.valueType, typeof first.timestamp], ['/runtime/service-state', null, 'haiccing/base-package-service/service-state', 'string'], 'its topic, its offset none, its value\'s type the service package\'s, its timestamp when it was written')
})

test('the hooks: one record, the document by transition, each a hook; the request module\'s hooksRecord compatible with hooks/record', (t) => {
  const rec = hooksRecord({ boot: 'protocol/activate . info\n', commission: 'service/initialise\n' }, 1762732800000)
  t.alike(compatible(carrying(RECORD, HOOKS.name), rec), { valid: true }, 'compatible with hooks/record')
  t.alike(valid(hooks, rec.value), { valid: true }, 'its value: the hooks, strictly')
  t.is(HOOKS.fields[0].type.values, HOOK.name, 'each a hook (hook/script)')
  const laid = ['boot', 'commission', 'initialise'].filter(h => existsSync(join(here, '..', '..', 'mrepo', 'runtime', 'hooks', `${h}.haicc`)))
  t.alike(laid, ['boot', 'commission', 'initialise'], 'the hook files its structure lays, converted to one record as they are laid')
})

test('the links: the link and the links\' index; the index the package lays, its registry link; what relinked writes, each compatible; the shortcut', async (t) => {
  const laid = JSON.parse(readFileSync(join(here, '..', '..', 'mrepo', 'links', 'first.json'), 'utf8'))
  t.alike([laid.topic, laid.offset, laid.headers.valueType], ['/links', null, 'haiccing/base-package-runtime/link-index'], 'the index it lays: its topic, its offset none (given as it is laid), its value\'s type')
  t.alike(compatible(carrying(RECORD, LINK_INDEX.name), laid), { valid: true }, 'compatible with link-index/record')
  t.alike(laid.value.links, [{ mount: 'avro/registry/link', uri: 'local/avro-registry' }], 'its setup\'s links: the registry link, at its mount point')
  const deployed = { uri: 'local/host', at: 'host', how: 'deployed', folder: '../local/host', package: 'haiccing/base-component-haicc', packages: ['haiccing/base-package-runtime'], layers: { main: 'a1b2' }, scripts: [], runtime: { pid: 4242 }, commission: 'done', service: 'started' }
  const rec = relinked({ ...laid, offset: 1762732800000 }, [{ key: 'main/host', value: deployed }])
  t.alike(compatible(carrying(RECORD, LINK_INDEX.name), rec), { valid: true }, 'what a deploy writes by relinked: compatible with link-index/record')
  t.alike(valid(linkIndex, rec.value), { valid: true }, 'its value, strictly: every field of the link')
  const link = JSON.parse(readFileSync(join(here, '..', '..', 'mrepo', 'avro', 'registry', 'link', 'first.json'), 'utf8'))
  t.alike([link.topic, link.offset, link.headers.valueType, compatible(carrying(RECORD, LINK.name), link)], ['/avro/registry/link', null, 'haiccing/base-package-runtime/link', { valid: true }], 'the registry link it lays: a laid record of link, compatible with link/record')
  t.alike(valid(linkType, { uri: 'local/avro-registry' }), { valid: true }, 'a link: its URI alone, the rest from their defaults')
  t.alike(SHORTCUT.fields.map(f => f.name), ['mrepo'], 'the shortcut: the unique URI of the mrepo a position\'s data comes from')
  t.alike(valid(shortcut, { mrepo: 'local/host' }), { valid: true }, 'what the runtime\'s handler writes at a link\'s position (avro/shortcuts/main/host): valid, strictly')
})

test('the XPath log: an XPathRequest completed, its history; an example valid as the type; the record the execution writes compatible with xpath-request/record', (t) => {
  const history = { query: 'done/*', mode: 'logical', type: 'offset-files', layer: 'request', ascending: false, fixed: 1795400000003, queries: [{ physical: 'done/*[last()]/*[last()]/*[last()]', from: null, count: 1, ms: 2, fixes: true }, { physical: "done/17954/179540/*[name()<='1795400000003.json'][position()>last()-50]", from: null, count: 3, ms: 1, fixes: false }], read: 1, ended: 'left' }
  const asked = { mrepo: 'local/host', offset: '1795400000010', number: 7 }
  const value = { request: asked, command: 'crud/read done', ...history }
  t.alike(valid(xpathRequest, value), { valid: true }, 'an example: valid as the type')
  t.alike(valid(xpathRequest, { ...value, command: null, queries: [{ ...history.queries[0], ms: null, from: '{"folder":"17954"}' }], fixed: null }), { valid: true }, 'none measured, where the reading was said as text, a plain tree: valid too')
  const rec = xpathRecordOf(history, asked, 'crud/read done', 1795400000011)
  t.alike([rec.topic, rec.headers.valueType, XPATH_REQUEST_URI], ['/xpath/log', 'haiccing/base-package-runtime/xpath-request', uriOf(XPATH_REQUEST.name)], 'its topic, its value\'s type named')
  t.alike(compatible(carrying(RECORD, XPATH_REQUEST.name), rec), { valid: true }, 'the record the execution writes: compatible with xpath-request/record')
  t.alike(compatible(carrying(STREAM, XPATH_REQUEST.name), rec), { valid: true }, 'and with xpath-request/stream/record, its topic\'s variant')
  const flat = { ...value, query: 'service-state/*', type: 'topic-folder', layer: 'runtime', queries: [{ physical: "service-state/*[name()<='1795400000003.json'][position()>last()-50]", from: null, count: 3, ms: 1, fixes: false }] }
  t.alike(valid(xpathRequest, flat), { valid: true }, 'a flat topic\'s reading (topic-folder): valid too')
})
