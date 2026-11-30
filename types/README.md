# types/

The core types the runtime package declares, an AVRO schema each.

| type | |
|---|---|
| `record.avsc` | `haiccing.basePackageRuntime.record`. The transport envelope, as Kafka's: where a record is and when; nothing of what its value means. |
| `request.avsc` | `haiccing.basePackageRuntime.request`. A request, self-contained: what was asked and by whom, as understood, its processing, what is returned. |
| `attachment.avsc` | `haiccing.basePackageRuntime.attachment`. Data that is an answer's product, a wrapper: what it is, its content's type by URI, its content as bytes, or where its value is. |
| `link.avsc` | `haiccing.basePackageRuntime.link`. A link, the base: the unique URI of the mrepo it points to. The link to the schema registry in an mrepo's `avro` layer (`avro/registry/link.json`) is one; the registry's own variant when variants are built. |

Each is the type's base schema, named `<org>.<package>.<name>` in data
names, a `doc` on it and on every field. The same structure in AVRO, in
JS and in JSON: every field of a concrete type, no any
(`base-docs-avro`, "Data shapes").

## Design

- **The record, a carrier whose base holds no value**: a stream's
  record with its value is a variant of the base, its value the stream's
  type (set by where it is). The base travels: the transport reads a
  record and skips its value.
- **The attachment, a wrapper, one fixed type** (the human, 2026-11-27:
  "a wrapper that gives the schema and the attachment itself as bytes,
  then no variant is necessary"): its content is AVRO's binary of the
  value by the type its `type` names, a URI; base64 text in JSON and in
  memory (a logical type of the engine's). A request with its
  attachments is checked whole; what passes one on needs nothing of its
  content's type. Within an install a type's URI names one schema, so
  the wrapper carries no fingerprint. Pointed to (`at`) when its value
  is not carried.
- **Inside `request`**: `requestParent`, `requestSent`, `requestForm`,
  `requestFlags`, `requestProcessing`, `logEntry`, `requestMetrics`,
  `requestChange`, `requestWaiting`, `requestContinuation`,
  `requestReturned`, each named here.
- **A request's name, its number, its parent**: its name is the offset
  its plane's inbox gave it (`{ mrepo, layer, offset }`, on the record
  around it, not repeated in the request). Its `number` is given as it
  is admitted into the queue: it names its execution branch and is the
  parent id a subrequest carries; none until then, none when refused.
  A subrequest's `parent` (`requestParent`) is `{ mrepo, number }`.
- **What a request sent and how it waits** (the human: "why not
  request.sent.offset, isn't that clearer?"): `sent` (`requestSent`),
  where its subrequest went, `{ at, mrepo, folder, offset }`: the linked
  mrepo's `folder`, its outbox where the answer is, and the
  confirmation, `offset`, it is found by there; none for a job's.
  `processing.waiting` (`requestWaiting`) is `{ resume }` alone: how its
  action continues when the answer comes back (false: returned with
  it; true: executed again with it).
- **A form's `uri` is a chain, not one string** (the human, 2026-11-26:
  "to avoid having to parse repeatedly. On our platform URIs cross many
  boundaries and the current root moves a lot. Because we do forward
  visibility only the current root of a URI is important"): a list of
  URIs, each read at the root the ones before it reach. A request
  submitted to an mrepo forgets its path outside it ("it always starts
  with the mrepo layer to begin with. That is then follow by URI local
  root positions, ending in a relative end URI"): the first part the
  layer, read by its place; the last what is asked; between them the
  local root positions, often ending at a link to another mrepo. One
  type throughout: every part a relative URI. Functionality is registered at a root; a part
  carries no field of its own until something acts on one.
- **The record's `headers`**: a map of texts today; to become a tree
  with metadata at its leaves, a record's journey among them
  (`base-docs-vision`, "Type system").
- **Written with**: the request protocol's pass, the execute protocol
  and the runtime write them (JSON documents in the request layers, the
  inbox and the outbox, `haicc/inbox` and `haicc/outbox`); the inbox checks a record and its request by
  them, in the mrepo's own `avro` layer, strict. The package's `start` test
  is the proof: a request in, the same out.
