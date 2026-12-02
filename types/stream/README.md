# stream/

The record's declared variants by storage.

| type | |
|---|---|
| `record.avsc` | `haiccing.basePackageRuntime.stream.record`, a declared variant of `record`: a record of a stream, its topic stored in folders by its offset's digits (5, then 6), read in batches of 50 from the latest back. A bucketed topic's variant names its content composed into it: `request/stream/record`, `xpath-request/stream/record`. |
