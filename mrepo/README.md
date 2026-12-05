# mrepo/

The runtime's part of every mrepo's structure, laid in when an mrepo is deployed: its layers.

- **The layers** every mrepo has: `main`, `runtime`, `packages`,
  `protocols`, `links`, the boxes (the `haicc` plane's, `haicc/inbox`
  and `haicc/outbox`), the request layers, `xpath/log` and `avro`.
- **The `protocols` layer**: the active protocols, one topic.
- **The `links` layer** (moved here from the boot package: links are in
  every mrepo): one topic, the index, every link with its mount point;
  its index laid by the package that defines the mrepo.
- **The `avro` layer**, its variants in it, no types (nothing
  preloaded): below, "Its variants".

## Deployed alone

Deployed as the target, the runtime package makes an mrepo with a runtime,
its info, its help, its haici, its protocol protocol and its service,
and no other protocol:

- **Its packages** (`packages/.layer.json`): the info protocol, the
  help protocol, the haici protocol, the protocol protocol, the service
  protocol, and itself last.
- **Its runtime config**, laid in only when this package is the one
  deployed: its service state's first record, `booted`
  (`runtime/service-state/first.json`: a laid record, its `offset` null,
  given as it is laid, its value of the service package's type
  `service-state`, named in its headers); its
  hooks (`runtime/hooks/`, one record as they are laid): at `boot`,
  `haici`, `help`, `info`, `runtime` and `service` activated; its `commission`,
  `service/initialise` then `service/start`; at `initialise`, its info
  extracted; its links' index (`links/first.json`, a laid record of a
  `link-index`, its registry link in it).

## Its variants

What is at each position its structure lays, named by its type's URI,
each of this package's type `variant`, registered for code that does
not know it; read at runtime by XPath (a topic recognised by its
variant), so by every action that reads a topic, never by the runtime's
own code, which knows its own. One level of composition, a
contract one data structure with its metadata:

- **The three request topics**, `avro/variants/haicc/inbox.json`,
  `haicc/outbox.json`, `request/done.json`: `{ "type":
  "haiccing/base-package-runtime/request/stream/record" }`, a stream's
  record carrying a request (`stream/record` a declared variant of the
  record by its storage, the composition by the rule): XPath reads them
  as topics stored in folders by their offset's digits.
- **The runtime layer's**: `runtime/identity.json`, `{ "type":
  "haiccing/base-package-runtime/identity/record" }`;
  `runtime/service-state.json`, `{ "type":
  "haiccing/base-package-service/service-state/record" }` (the service
  package's type: this package's list carries the service package);
  `runtime/hooks.json`, `{ "type":
  "haiccing/base-package-runtime/hooks/record" }`, the hooks' topic, its
  document by transition.
- **The XPath log**, `xpath/log.json`: `{ "type":
  "haiccing/base-package-runtime/xpath-request/stream/record" }`, a
  stream's record carrying an `XPathRequest` completed.
- **The other layers' topics**: `protocols.json`,
  `haiccing/base-package-protocol/active-protocols/record`;
  `packages/manifest.json`,
  `haiccing/base-package-boot/package-manifest/record`; `links.json`,
  `.../link-index/record`; `avro/types.json`,
  `haiccing/base-component-avro-registry/held-types/record`;
  `avro/registry/link.json`, `.../link/record`: each its records' type,
  the type its content's package's (`base-docs-avro`, "A type is the
  package's whose concern its content is").
- **None for `request/pending/default` nor `request/execute`**: folders,
  no declared constraints.

Laid in as any structure is, in every mrepo this package is in (the
service state's in those with no service too: a known issue); this
package declares their types, so its own list carries it. Checked by
its `types` test against `variant`, by compatibility. No types laid in
(`base-docs-avro`, "Build time and runtime apart").

## Its registry link

`avro/registry/link/first.json`, a laid record of this package's type
`link`: `{ "uri": "local/avro-registry" }`, its setup's, laid in when
this package is the one deployed (as runtime config: from the last
package of a list only), stamped as it is laid; in its links' index
too, at its mount point (`avro/registry/link`).
