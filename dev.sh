#!/bin/sh
# Dev-server launcher.
#
# Node lives in ~/.local/node/bin (a userland install, no sudo required).
# Turbopack spawns helper `node` processes at build time, so `node` must be on
# PATH in the server's own environment, not just in an interactive shell.
# Launching through this wrapper guarantees that.

# Absolute, not $HOME-relative: the launcher's environment does not reliably
# set HOME, which silently produced "/.local/node/bin" and a Turbopack panic.
NODE_BIN="/Users/ryanhollingsworth/.local/node/bin"
export PATH="$NODE_BIN:$PATH"

cd "$(dirname "$0")" || exit 1
exec "$NODE_BIN/node" node_modules/next/dist/bin/next dev "$@"
