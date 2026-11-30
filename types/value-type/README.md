# types/value-type/

The runtime package's declared subtype of `json` for a value's type.

| type | |
|---|---|
| `json.avsc` | `haiccing.basePackageRuntime.valueType.json`, a declared subtype of `json` (`../json.avsc`): a declared type's internal URI, a JSON string (`"of": "avro/string"`). The header `valueType` of a record is of it, its key the subtype's variant name in data-name form. |

A JSON encapsulated type: physically JSON, its content typed by this
subtype; in JSON and in memory the value itself, in AVRO's binary its
JSON text. Its name tells it apart from the base `json` and from any
other subtype, its fingerprint its own.
