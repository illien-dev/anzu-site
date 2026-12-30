# Anzu site

The product page of [Anzu](https://github.com/illien-dev/anzu): Astro, Tailwind and
TypeScript, built with Bun. English at `/`, Spanish at `/es/`. The theme follows the
system.

The window at the top of the page is the app itself: the real interface of Anzu,
compiled to WebAssembly from `crates/anzu-web` and played by a script
(`crates/anzu/src/ui/demo.rs`) with sample books. Only the Windows caption and the two
folders beside it are HTML.

## Work on it

This repository is a submodule of the app repository, at `site/`. Work from there, so
the demo can be rebuilt from the app's sources.

```sh
bun install
bun run dev          # http://localhost:4321
bun run check        # types
bun run build        # static site in dist/
```

## Update the demo

After a change to the app's interface:

```sh
bun run demo:build
```

It builds `crates/anzu-web` for `wasm32-unknown-unknown` with the `web` profile, runs
`wasm-bindgen` and `wasm-opt`, and writes `public/demo/` (with `version.json`). Commit
that folder: Cloudflare builds the site without Rust.

Needs, once:

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked   # the version in crates/anzu-web/Cargo.toml
```

To see the same demo in a native window, for comparison: `cargo run -p anzu -- --demo`
(debug builds only).

## Cloudflare Pages

- Framework preset: Astro
- Build command: `bun run build`
- Output directory: `dist`
- Environment variable: `BUN_VERSION` = `1.4.0`

`public/_headers` sends the security headers, serves the WebAssembly with its type and
caches the fonts and the demo.

## Fonts

`public/fonts` holds cuts of the fonts, so that they arrive with the first paint: Latin-1
and common punctuation for Inter and Space Grotesk, ASCII for JetBrains Mono, which only
sets a file path. A character outside them needs a new cut, made with `pyftsubset`
(fonttools) from the original font:

```sh
pyftsubset Inter-Regular.otf --flavor=woff2 --output-file=public/fonts/Inter-Regular.woff2 \
  --layout-features=kern,calt,liga,ccmp,locl,mark,mkmk,tnum \
  --unicodes=U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2010-2015,U+2018-201E,U+2020-2022,U+2026,U+2030,U+2039-203A,U+20AC,U+2122,U+2190-2193,U+2212
```

## License

GPL-3.0-or-later, like the app. JetBrains Mono (`public/fonts`) is under the SIL Open
Font License, `public/fonts/OFL.txt`.
