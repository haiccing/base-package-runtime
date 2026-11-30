# types/

The core types the runtime package declares, an AVRO schema each.

## Links

- [hook](hook/)
- [value-type](value-type/)

## Types

| type | |
|---|---|
| `record.avsc` | `haiccing.basePackageRuntime.record`. A data container, not a data structure: where it is (`topic`, `offset`), when it was made (`timestamp`), its payload (`key`, `value`) described by its `headers`, a map of `json`. Its base holds no value. |
| `json.avsc` | `haiccing.basePackageRuntime.json`. Any JSON value, the base of JSON encapsulated types: physically JSON, its content typed by a declared subtype of it, `<variant>/json`. A logical type (`json`, `mycelium-avro`) on a named record of one string: in JSON and memory the value itself, in AVRO's binary its JSON text. |
| `value-type/json.avsc` | `haiccing.basePackageRuntime.valueType.json`, a declared subtype of `json` (`value-type/`): a declared type's internal URI, a JSON string (`"of": "avro/string"`). The header `valueType` is of it. |
| `request.avsc` | `haiccing.basePackageRuntime.request`. A request, self-contained: what was asked and by whom, as understood, its processing, what is returned. |
| `attachment.avsc` | `haiccing.basePackageRuntime.attachment`. Data that is an answer's product, a wrapper: what it is, its content's type by URI, its content as bytes, or where its value is. |
| `link.avsc` | `haiccing.basePackageRuntime.link`. A link, the base: the unique URI of the mrepo it points to. The link to the schema registry in an mrepo's `avro` layer (`avro/registry/link.json`) is one; the registry's own variant when it needs more than the base. |
| `variant.avsc` | `haiccing.basePackageRuntime.variant`. A variant names what is at its position, by its type's URI, registered in an mrepo's `avro` layer (`avro/variants/<position>`) for code that does not know it. This package's structure lays every mrepo's (`mrepo/`). |
| `identity.avsc` | `haiccing.basePackageRuntime.identity`. An mrepo's identity, `{ uri }`, its own unique URI: the value of its runtime layer's identity topic (`/runtime/identity`), written at deploy. |
| `script.avsc` | `haiccing.basePackageRuntime.script`. A script, `{ text }`: its text, a script file's bytes. |
| `hook/script.avsc` | `haiccing.basePackageRuntime.hook.script`, a declared variant of `script` (`hook/`): a hook, run by the runtime at a transition, each line its own request. |

Each is a type's schema, named by its URI in data names
(`<org>.<package>.<name>`; a declared variant below its base's folder,
`<org>.<package>.<variant>.<name>`), a `doc` on it and on every field. The same structure in AVRO, in
JS and in JSON: every field of a concrete type, no any
but `json`, an encapsulated type (`base-docs-avro`, "Data shapes").

## Design

- **The record, a data container naming its content's type** (the
  human, 2026-11-30: "So Kafka record is defined as a data container,
  not a data structure"): its base holds no value; a reader with the
  base reads the container (`topic`, `offset`, `timestamp`, `headers`,
  `valueType` among them), the value then by its type. A record with its
  value of a known type is a composition, named by the rule, not
  declared: `haiccing/base-package-runtime/request/record`, a record
  carrying a request (`base-docs-avro`, "Names"). One level of
  composition: variants within a structure by a union, later.
- **The headers, a map of `json`**: a header's value a JSON value, of
  the declared subtype of `json` its key names: the key the subtype's
  variant name (the part of its URI before its core name `json`) in
  data-name form, unique among the family's `json` subtypes. Today one,
  `valueType`, of `value-type/json`: the value's type, a declared type's
  internal URI (`"headers": { "valueType":
  "haiccing/base-package-runtime/request" }`). The uniqueness of a key is
  not checked (`base-docs-avro`, "Core types").
- **JSON encapsulated types** (`json`, `value-type/json`): `json` a base
  type, physically JSON, its content typed by a declared subtype, which
  says what its value is and is what its handler is mapped by. The
  record form keeps a subtype's name, so its fingerprint is its own; its
  `of` (`value-type/json`: `avro/string`) is outside the contract form,
  read by this package's `types` test, a `valueType` value read as
  `avro/string`.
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
- **Written with**: the request protocol's pass, the execute protocol
  and the runtime write them (JSON documents in the request layers, the
  inbox and the outbox, `haicc/inbox` and `haicc/outbox`), by code made
  for them, no schema held at runtime: nothing preloaded, nothing
  checked by them where it is read (internal is trusted). That what the
  code writes is their types' is checked at build time, in the
  package's `types` test, by compatibility (`base-docs-avro`, "Build
  time and runtime apart"). The package's `start` test is the proof: a
  request in, the same out.
- **The variant names what is at its position** (`base-docs-avro`,
  "Data shapes"): `{ "type": <URI> }`, no fingerprint; its file named by
  the position as it is addressed. Read by nothing at runtime: code that
  writes its own topics knows their types.
- **The identity and the hooks**: `identity`, the value of the runtime
  layer's identity topic; `script`, a script's text, and `hook/script`,
  its declared variant, the type of the hooks' folder (`runtime/hooks`,
  its variant): a hook's file read as it is, its type naming its
  handler, the runtime.
