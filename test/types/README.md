# test/types/

The package's core types checked with the engine, and examples of a request against them.

The types are in [types/](../../types/): the record, `json` and its
subtype `value-type/json`, the request, the attachment, the link and
the links' index, the variant, the identity, the script and its declared
variant `hook/script`, the hooks. No runtime is started here: the
modules' functions checked against the types at build time, by
compatibility (`base-docs-avro`, "Build time and runtime apart").

## What it checks

- **The types**: its fixed list, at any depth below `types/`; each a
  valid schema, named by its package, its name its URI, a `doc` on it
  and on every field all the way down; `json` nowhere but in the
  record's headers, every other field of a concrete type; `hook/script`
  a `script`, its own fingerprint.
- **`json` and `value-type/json`**: the record form, a logical type,
  named; two subtypes, distinct fingerprints; a `valueType` value read
  as its `of` says (`avro/string`), in AVRO's binary a string's bytes.
- **The variants its structure lays**: `mrepo/avro/variants/`, the
  three request topics (`haicc/inbox`, `haicc/outbox`, `request/done`),
  `haiccing/base-package-runtime/request/stream/record`; the runtime layer's
  identity, service state and hooks; the active protocols, the packages
  manifest, the links' index, the types held, the registry link, the
  XPath log; none
  for `request/pending/default` nor `request/execute`; each compatible
  with the variant type; no `mrepo/avro/types/`, nothing preloaded.
- **The hooks**: the request module's `hooksRecord` compatible with
  `hooks/record`, its value the hooks; the hook files its structure
  lays.
- **The links**: the index it lays (`mrepo/links/first.json`, its
  registry link) and what a deploy writes by `relinked`
  (`mrepo-base-xpath`), each compatible with `link-index/record`, its
  value valid strictly; the registry link it lays
  (`mrepo/avro/registry/link/first.json`) a laid record of `link`; a
  link of its URI alone valid; each of the link's fields its reader
  named; the shortcut, `{ mrepo }`, what the runtime's handler writes,
  valid strictly.
- **The laid first record** (`mrepo/runtime/service-state/first.json`):
  as a container only, compatible with the record, its offset null, its
  value's type the service package's; its value against that type where
  the service package is installed with it (the `deployed` test).
- **A request on its way**, as plain JSON: as it arrives (the line as
  typed, who asked), done, failed: valid as the request; through AVRO
  and back, the same structure; what is left out, from its default; a
  returned without a status, an argument that is no text, a log entry
  of today's shape: not valid. Waiting: for a command sent on, the
  folder it waits on; for a job, no folder (none, from its default).
- **What the request module makes**: a request asked, understood,
  noted and measured, returned done or failed, a form filled in, what
  stands for something that is no request (`mrepo-base-request`,
  `lib/request.js`): each compatible with the type, the same after AVRO
  and back. The type is the package's; its check of the module's code
  is here.
- **What the request module writes around it and beside it**: every
  record (`lib/record.js`) naming its value's type in its headers, its
  container compatible with the record, with its value the composed
  record (`request/record`, and `request/stream/record`, its topics'
  variant; `identity/record`): around a request, the
  identity record, the next of a topic; an attachment's wrapper
  (`lib/attachment.js`), a value wrapped, a pointer, a wrapper built,
  each compatible with the attachment; a request with them, whole.
- **Strict, for the examples**: a field a type does not name is refused
  by `valid`, at any depth: a request of today's shape, its `output`
  beside its form, is not one. The module's code is checked by
  compatibility (`compatible`), not strictness.
- **The record, a data container**: its headers a map of `json`, a
  header any JSON value, `valueType` naming the value's type; a record
  carrying a request a composition, named from the type it carries, the
  core name last (`haiccing/base-package-runtime/request/record`;
  `base-docs-avro`, "Names"), its value `["null", T]`: a tombstone
  valid; the base reads it, its headers with it, its value skipped; the
  request out of it whole.
- **An attachment**, the wrapper: a text by one of AVRO's own types and
  a record by a package's type, each its content as bytes by the type it
  names, valid as the one attachment type and read back as the value;
  pointed to, no content; content that is no base64, or a value beside
  it, refused; a request with its attachments checked whole, the same
  after AVRO and back.

- **The XPath log** (`xpath-request`): an example valid as the type;
  the record the execution writes (`mrepo-base-execute`'s
  `xpathRecordOf`) compatible with `xpath-request/record` and with
  `xpath-request/stream/record`, its topic's variant; a flat topic's
  reading (`topic-folder`) valid too.

## In situ

In the `validate-in-situ` set too: run where the package is deployed
(`runtime/run . packages/haiccing/base-package-runtime/test/validate-in-situ`),
it checks the types the running mrepo's own copy of the package
carries. It writes nothing in the mrepo (a repository in the temporary
folder, removed after).

## Not here

A runtime started and a request through it: the `start` test. An mrepo
deployed, its `avro` layer as the deploy laid it in: the `deployed`
test.
