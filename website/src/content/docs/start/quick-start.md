---
title: Quick start
description: Get the code, run the app and build an installer.
---

## Get the code

```bash
git clone https://github.com/vanam-san/tauri-vue-starter.git
cd tauri-vue-starter
```

## Run it

### On your computer

This opens the app in its own window. Install these first:

- [Bun](https://bun.sh) 1.4.5 or newer. Node.js and npm are not used.
- Rust 1.92 or newer.
- The [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your system.

```bash
bun install
bun run tauri dev
```

To work in a browser instead, run `bun run dev` and open <http://localhost:1420>.

### In Docker

This needs only Docker. The app runs in your browser, where native features such as file dialogs
are not available.

```bash
docker compose build dev
docker compose run --rm dev bun install
docker compose run --rm --service-ports dev bun run dev
```

Then open <http://localhost:1420>.

## Build an installer

```bash
bun run tauri build
```

This builds for the system you are on. Android needs its own toolchain; see
[Android](../../reference/development/#android).

## Check your changes

```bash
bun run lint
bun run typecheck
bun run test
bun run build
```

If you changed Rust code, also run:

```bash
cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
cargo test --manifest-path src-tauri/Cargo.toml
```

With Docker, put `docker compose run --rm dev` in front of each command.

## Next steps

- [Make it your own](../make-it-your-own/): rename the app and add your first screen.
- [Development guide](../../reference/development/): every command, signing and releases.
