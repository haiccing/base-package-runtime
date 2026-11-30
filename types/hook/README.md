# types/hook/

The runtime package's declared variants of its types for hooks.

| type | |
|---|---|
| `script.avsc` | `haiccing.basePackageRuntime.hook.script`, a declared variant of `script` (`../script.avsc`): a hook, a script the runtime runs at a transition of its mrepo, each line its own request: a value of the `hooks` document (`../hooks.avsc`), by its transition, in one record of the runtime layer's topic `/runtime/hooks`, made from the package's `mrepo/runtime/hooks/<transition>.haicc` as it is laid. The topic named by its variant, `haiccing/base-package-runtime/hooks/record` (`mrepo/avro/variants/runtime/hooks.json`). |

A declared variant: its own name, `<base's namespace>.<variant>.<core
name>`, so its own fingerprint; its schema its base's. Declared where it
has a meaning of its own (a hook, not any script), gathered by the
schema registry at its URI, `haiccing/base-package-runtime/hook/script`.
