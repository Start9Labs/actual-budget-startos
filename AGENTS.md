# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Edit the root `sync-server.Dockerfile`, never `actual/sync-server.Dockerfile`** — the manifest builds from the root copy, and its fixes are lost if it is replaced with upstream's. Re-check it against upstream's on every submodule bump.
