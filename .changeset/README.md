# Change intents

Each `*.md` file here, except this one, is a change intent. It names the
packages that a change affects, the version bump, and the changelog entry.

Add one with `pnpm change`. See the result with `pnpm change status`.

`pnpm version -r` applies the intents in CI and records them in `ledger.yaml`.
Do not edit package versions or `ledger.yaml` by hand.
