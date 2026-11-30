# types/hook/

The runtime package's declared variants of its types for hooks.

| type | |
|---|---|
| `script.avsc` | `haiccing.basePackageRuntime.hook.script`, a declared variant of `script` (`../script.avsc`): a hook, a script the runtime runs at a transition of its mrepo (`/runtime/hooks/<transition>.haicc`), each line its own request. The type the hooks' folder holds, named by its variant (`mrepo/avro/variants/runtime/hooks.json`). |

A declared variant: its own name, `<base's namespace>.<variant>.<core
name>`, so its own fingerprint; its schema its base's. Declared where it
has a meaning of its own (a hook, not any script), gathered by the
schema registry at its URI, `haiccing/base-package-runtime/hook/script`.
