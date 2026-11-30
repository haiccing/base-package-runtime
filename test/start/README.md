# start/

The runtime as an mrepo's process, end to end, in a temporary folder removed after.

Entry: `run.js`; the test: `start.test.js`.

## Steps

- An mrepo written from the runtime package's part of the structure
  alone: its layers on the filesystem storage, no package linked, no
  boot hook (the package's own activates packages not linked here). Its `avro` layer as the package's structure gives it: its
  config and its variants, no types (nothing preloaded). A hook, where a
  test needs one, its hooks record.
- The runtime started (`bare run.js --work=<folder>`; `RUNTIME`: a bundle
  to test instead, the release check): running, its status over its local
  connection.
- Its own request as it started (the protocol protocol activated): with
  no package linked it is not there, and it says so: nothing recorded
  active.
- The proof of the request structure: a request dropped in its inbox
  folder, its line as typed, for a protocol that is loaded (its own,
  `runtime`): nothing gates on activation, so it runs, and fails as it
  runs (no such package here): the same request back in its outbox, a
  record around it, its headers naming its value's type (`valueType`,
  the request), returned `failed`, why said in words, what stopped it in
  its log; the same in `request/done`. For a protocol it does not have
  (said with those loaded), a flag there is none of: each refused,
  said. A field its type does not have: taken in all the same, no type
  checked at the inbox (internal is trusted), checked against its API
  alone, run.
- Asked to stop: its process ends.
- **A boot hook that fails**: an mrepo with a hook whose first line
  cannot run: the runtime bails out, its process ended by itself, exit
  1; why in `runtime.failed` beside its repository, the line that failed
  and what it said; the hook's next line not run; `booted()` says
  failed, with why.
- **No types needed**: an mrepo with no `avro` layer: its runtime
  runs, and a request into its inbox is taken in all the same, checked
  against its API alone, run: the record and the request are read and
  written by code made for them, nothing preloaded.

Leaves nothing running.
