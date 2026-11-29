# mrepo/

The runtime's part of every mrepo's structure, laid in when an mrepo is deployed: its layers.

- **The layers** every mrepo has: `main`, `runtime`, `packages`,
  `protocols`, the boxes (the `haicc` plane's, `haicc/inbox` and
  `haicc/outbox`), the request layers, `xpath/log` and `avro`.
- **The `protocols` layer**: the active protocols, one file each.
- **The `avro` layer**, the three essential types in it
  (`avro/types/haiccing/base-package-runtime/`): what a runtime checks
  a record at its inbox by, there from the deploy; copies of this
  package's `types/`, held equal by its `types` test.

## Deployed alone

Deployed as the target, the runtime package makes an mrepo with a runtime,
its info and its service, and no other protocol:

- **Its packages** (`packages/.layer.json`): the info protocol, the help
  protocol, the protocol protocol, the service protocol, and itself
  last.
- **Its runtime config**, laid in only when this package is the one
  deployed: its service state, `booted` (`runtime/service.json`); its
  hooks (`runtime/hooks/`): at `boot`, `help`, `info`, `runtime` and
  `service` activated; its `commission`, `service/initialise` then
  `service/start`; at `initialise`, its info extracted.

## Its registry link

`avro/registry/link.json`, of this package's type `link`: `{ "uri":
"local/avro-registry" }`, its setup's, laid in when this package is the
one deployed (as runtime config: from the last package of a list only).
