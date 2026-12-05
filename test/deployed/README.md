# test/deployed/

The package's own test of what it brings to an mrepo, deployed: an install of the test's own, floating.

A work folder in the temporary folder; the boot run from the sources;
this package deployed as a child by a request. What a deploy lays in
from the package's structure is checked where it landed, and its
runtime asked for real. Its runtimes stopped and the folder removed.

## What it checks

- **Deployed as a child**, by a request, as the `haicc` command would.
- **Its `avro` layer**, read in the child's repository: no types laid
  in (nothing preloaded); its variants at their positions, each what is
  there by its type's URI: the three request topics
  (`avro/variants/haicc/inbox.json`, `haicc/outbox`, `request/done`),
  `haiccing/base-package-runtime/request/stream/record`; the runtime layer's
  `runtime/identity` (`.../identity/record`), `runtime/service-state`
  (`haiccing/base-package-service/service-state/record`) and
  `runtime/hooks` (`.../hooks/record`); `protocols`, `packages/manifest`,
  `links`, `avro/types`, `avro/registry/link`, each its records' type;
  none for `request/pending/default` nor `request/execute`; the bytes of the package's
  `mrepo/avro/variants/`; its config, `non-atomic`; no folder of it on
  disk.
- **Its service state, a topic**: the laid first record, stamped as it
  was laid (under its offset, its timestamp the package's), then a record
  each move its commission made (`booted`, `initialised`, `started`),
  each compatible with `service-state/record`, composed from this
  package's `record` and the service package's `service-state` read from
  that package's bundle installed with it (its list carries it).
- **The link to the schema registry**, its topic's latest record
  (`avro/registry/link`): the child's and the boot mrepo's, `{ "uri":
  "local/avro-registry" }`, from the package that defines each; the
  registry none.
- **The new topics, by their latest records**: the child's hooks (its
  `boot`, `commission` and `initialise`), its packages manifest (its
  list, in deploy order), its active protocols (those its boot hook
  activated, and the protocol protocol); the links' index, the child's
  (its registry link), the boot mrepo's (its registry link and each
  link it deployed, at its mount point), the registry's (empty); the
  variant at the deploy's mount point in the boot mrepo, naming
  `link`, and its shortcut beside it, in the `avro` layer; in `main` its
  folder alone, kept by an empty `.keep`.
- **Every mrepo this package is in**: the boot mrepo and the schema
  registry, no types and the same variants.
- **Its actions' reads, through `exec.xpath`** (`base-docs-xpath`,
  "Where it holds"): the deploy's in the boot mrepo's XPath log (what is
  at the position, the links' index); each an `XPathRequest` in the
  child's XPath log, by
  its layer and query: the active protocols (its boot hook's
  activations), its hooks and its service state (its commission's
  transitions), its packages manifest (the info extract).
- **A request through its runtime**: taken in, done; one with a field
  its type does not name taken in all the same, done: no type checked
  at the inbox (internal is trusted).
- **A protocol deactivated and activated again** (`protocol/deactivate`,
  `protocol/activate`, by requests): each done, the active protocols
  changed.
- **Help on a command** (`--flags help`): explained in words where it
  would run, not run: where it stands (the child's unique URI, its
  service started, the root of `main`) and what is offered there; the
  service state read through `exec.xpath`, in its XPath log.
  `help/annotate .` with no command: the position described, an action
  offered a line.
- **Feedback on a command** (`--flags feedback`): recorded, answered in
  words with its request's id, not run; read back with `haici/read`.
- **Its validation tests**, run in it (`validate-in-situ`): passed.
- **Torn down**, nothing left running.

## Sources

`SOURCES`: the sources folder, with the boot component's bundle and the
packages' (after `tools/release.js`; the pre-release sets it). Skipped
without them.

## Not here

The runtime alone, with no boot and no other package: the `start` test.

## The real registry

A second install of the test's own, the boot given a second sources
folder with a fixture package (`haiccing/test-fixture`, its type only,
never placed), so the registry holds its type. The child deployed, its
runtime stopped, its repository opened by the test and its type
requested as its runtime requests one (`requestTypes`), against the
registry running, its answer attached by the registry's type
(`haiccing/base-component-avro-registry/schema`) and read by the
runtime's fixed reader, nothing preloaded, the end-to-end proof of the
pair: kept in its `avro` layer, a record of its types held, the request in the
registry's `request/done`; its runtime started again, the type held
after; asked again, nothing requested. It proves the request against
the real registry and the type kept across a restart, not a live
runtime's pass (the runtime module's test, `request-type.test.js`,
covers that).
