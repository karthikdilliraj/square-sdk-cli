# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/) (pre-1.0: minor versions may break).

## [Unreleased]

## [0.4.0] - 2026-12-17

### Added

- `--csv` renders a list result as CSV: a header row plus one row per item,
  with RFC 4180-style quoting. It honors `--select` and `--output`, and rejects
  combinations with `--table`, `--stream`, `--raw-page`, `--json-output` and
  `--dry-run`.
- Field-aware `--help` for common Payments, Customers and Catalog methods
  (including `catalog object`): request fields with dotted paths, required
  markers, types, enum values and a copyable JSON example, generated from the
  installed SDK declarations by `bun run generate:metadata`. Other methods keep
  the generic structural help.

## [0.3.1] - 2026-11-25

### Fixed

- Errors no longer suggest a request id is always available: Square v2
  responses usually omit one. `--verbose` now prints the Cloudflare `cf-ray`
  trace id, which those responses do include.
- `config set <profile> --token <new>` no longer resets the profile's
  environment to `sandbox` when `--env` is omitted. Existing environments are
  preserved; new profiles still default to sandbox.
- `--env` now overrides the environment of the selected `--profile` (it used to
  be silently ignored). `SQUARE_ENVIRONMENT` still applies only when the token
  comes from `--token`/`SQUARE_ACCESS_TOKEN`, so an ambient variable cannot
  redirect a profile.
- `--dry-run` no longer shows an `idempotencyKey` that was never used, and an
  aborted production confirmation no longer mints one.
- A closed pipe (`square payments list --stream | head -5`) exits quietly with
  status 0 instead of printing an EPIPE stack trace.
- Config saves are atomic (temp file + rename), so an interrupted write can no
  longer truncate every saved profile.
- The config file is created `0600` inside a `0700` directory, and an existing
  file with looser permissions is tightened on read.
- Buffered stdout/stderr is flushed by letting the process exit naturally
  instead of calling `process.exit()`, which truncated piped output; an
  unref'd timer forces the exit if SDK handles keep the loop alive.
- A `--field` path that conflicts with the existing body reports which parent
  conflicts (`"a.b" is already a number`) instead of throwing a bare
  `TypeError`, and no longer silently loses writes into an array.
- Method and namespace help no longer print the internal arity number.

### Added

- `--` ends flag parsing, and `--field=value` is documented for values that
  start with `--` (e.g. `--note=--hello`).
- `--timeout <seconds>` and `--retry <n>` are forwarded to the SDK client
  (`timeoutInSeconds`, `maxRetries`); `--retry 0` disables retries.
- `square search <term>` lists namespaces and methods whose name matches, with
  no credentials required; multi-word terms match a path
  (`square search "terminal actions"`).
- `--select a,b.c` keeps only the listed fields (per item when the result is a
  list), `--table` renders a list as an aligned table, and `--output <file>`
  writes the result to a file instead of stdout.
- `--json-output` now renders errors as a single JSON object on stderr.
- `square completion bash|zsh|fish` prints a completion script generated from
  the installed SDK.
- `square doctor [--offline]` checks runtime, config permissions, credentials,
  keychain availability and API reachability; exits 1 when a check fails.
- `square config set <profile> --keychain` stores the token in the OS keychain
  (macOS `security`, Linux `secret-tool`); `config get/list/remove` are
  keychain-aware, and re-setting without `--keychain` moves it back to the file.

### Changed

- Unknown namespace and method errors now suggest the closest name
  (`Did you mean "payments"?`) instead of always dumping the full valid list.

### Internal

- Biome provides linting and formatting (`bun run lint`, `lint:fix`, `format`),
  enforced in CI and `prepublishOnly`.
- `bun test --coverage` enforces line/function thresholds (`bunfig.toml`).
- CI runs on macOS as well as Ubuntu; the node smoke test also covers
  `--version` and `search`.
- The weekly newest-SDK workflow now builds the bundle and smoke-tests it on
  node, so bundle-only breakage is caught too.
- Pushing a `v*` tag publishes to npm with provenance via npm Trusted
  Publishing (OIDC), so no `NPM_TOKEN` secret is needed; the tag must match
  `package.json`.
- `run()` takes one options object (`{ deps, stdout, stderr }`) instead of four
  positional parameters.
- API calls execute by walking straight to the namespace on the authenticated
  client, instead of rebuilding the whole SDK tree a second time.
- Config file IO uses `fs/promises`, matching the async API it already exposed.
- `prompt.ts` builds its prompter from injectable streams (`createPrompter`),
  so confirmations, hidden token entry and stdin reading are covered by tests.
- Added subprocess e2e tests for broken pipes (real EPIPE) and piped output
  larger than the pipe buffer, plus integration coverage for `--` and nested
  help output.
- Documented exit codes and CI usage, and added `CONTRIBUTING.md` with the
  module layout and conventions.

### Added

- `square --version` prints the CLI and Square SDK versions (with
  `--json-output`, as JSON).
- `--raw-page` returns a single page's raw API response envelope, cursor
  included, instead of flattening every page. Pair it with `--cursor <c>` to
  resume where the previous page stopped; it is rejected together with
  `--stream`.
- `--verbose` prints the call, environment, auth source and duration to stderr,
  and on failure the raw error body, cause and stack trace.
- Square API errors now print the API's `request id` when it is available.

## [0.2.0] - 2026-10-12

### ⚠️ Behavior changes (check scripts that use the CLI)

- **Write calls against production now need confirmation.** In a terminal you
  are asked `Continue? [y/N]`; without a terminal (scripts, CI) the call is
  refused unless you pass `--yes`. Reads (`get*`, `list*`, `search*`, …),
  `--dry-run` and sandbox calls are unaffected.
- **`--stream` prints NDJSON**: one compact JSON object per line, instead of
  pretty-printed multi-line objects.
- **Invalid environments are errors.** `--env`, `SQUARE_ENVIRONMENT` and
  `config set --env` accept only `sandbox` or `production`; a typo like `prod`
  used to fall back to sandbox silently.
- **Write calls get an automatic `idempotencyKey`** when none is given. The key
  is printed to stderr; pass it back with `--idempotencyKey` to retry safely.
- **Unknown namespaces and methods exit 1** (e.g. `square bogus` used to print
  help and exit 0).
- **`--json` must be a JSON object**; arrays and scalars are rejected.
- **The config file is validated on load**; a malformed profile now fails with
  a message naming the file and the problem.
- **Field paths containing `__proto__`, `constructor` or `prototype` are rejected.**

### Added

- `--dry-run`: print the environment, method and request without sending it.
- `--json @file.json` and `--json -` read the request body from a file or stdin.
- `--field:str value` keeps a value as a string instead of JSON-coercing it
  (e.g. `--address.postalCode:str 94103`).
- `--max-items <n>` and `--max-pages <n>` cap paging.
- `--yes` skips the production write confirmation.
- `config set` without `--token` prompts for the token with hidden input, and
  `--token -` reads it from stdin, keeping tokens out of shell history.
- `config remove <profile>`.
- `config list` marks the default profile and shows each profile's environment.
- `square whoami`: shows the merchant, environment and token source in use.
- Help for namespaces (including nested ones like `square terminal actions`)
  works without credentials.
- CI on GitHub Actions (typecheck, tests, build, node 18/20/22 smoke tests) and
  a weekly run against the latest `square` SDK release.
- `bun run typecheck` script; `prepublishOnly` now runs it.

### Fixed

- `--json-output` had no effect; it now prints compact JSON.
- `square <namespace>` without credentials failed with "No authentication found"
  instead of showing help.

### Changed

- `typescript` moved from `peerDependencies` to `devDependencies`, so installing
  the CLI no longer warns about a missing peer.
- `@types/bun` pinned to `^1.4.3` instead of `latest`.

## [0.1.2] - 2026-06-21

### Changed

- Square API errors are shown in readable form (HTTP status, detail, field and
  code) with actionable hints for common problems.

### Fixed

- README `list` examples now include the sort flags those endpoints require.

## [0.1.1] - 2026-06-19

### Added

- MIT `LICENSE` file.
- npm keywords for discoverability.

## [0.1.0] - 2026-06-19

### Added

- Initial release: every Square SDK namespace and method exposed by runtime
  introspection, profile-based config, `--json` and `--field.path` request
  building, automatic paging and `--stream`.

[0.4.0]: https://github.com/karthikdilliraj/square-sdk-cli/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/karthikdilliraj/square-sdk-cli/releases/tag/v0.3.1
[0.2.0]: https://github.com/karthikdilliraj/square-sdk-cli/compare/v0.1.2...v0.2.0
[0.1.2]: https://github.com/karthikdilliraj/square-sdk-cli/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/karthikdilliraj/square-sdk-cli/compare/45f2670...v0.1.1
[0.1.0]: https://github.com/karthikdilliraj/square-sdk-cli/tree/45f2670
