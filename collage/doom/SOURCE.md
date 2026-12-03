# Freedoom on the TV: source and licenses

The TV at the bottom of the collage page runs two separate things:

- **The game data:** `freedoom2.wad.gz` is Freedoom: Phase 2, version 0.13.0, gzip-compressed and unmodified. Freedoom is released under the BSD 3-clause license; see `FREEDOOM-COPYING.txt`. Project home: https://freedoom.github.io/
- **The engine:** `doom.js` and `doom.wasm` are a WebAssembly build of Chocolate Doom, from Cloudflare's doom-wasm port. It is distributed under the GNU General Public License, version 2; see `GPL-COPYING.md`.

## Corresponding source for doom.wasm / doom.js

- Upstream: https://github.com/cloudflare/doom-wasm at commit `65e0d3ae2ffa604155eebd96ed40da6567bd08f4`
- Changes made for this site: `doom-wasm.patch` in this folder. In summary:
  1. **Build flags** updated for current Emscripten, with memory growth on and debug checks off.
  2. **OPL music:** the music chip probe is skipped in the browser, because it blocked startup.
  3. **`boolean` type:** given one size everywhere. Mixed sizes corrupted memory and started games in deathmatch mode.
  4. **Sprite `rotate` field:** made an `int`, because it uses -1 as "not set yet".

## Building it yourself

```
git clone https://github.com/cloudflare/doom-wasm.git
cd doom-wasm
git checkout 65e0d3ae2ffa604155eebd96ed40da6567bd08f4
git apply /path/to/doom-wasm.patch
emconfigure autoreconf -fiv
ac_cv_exeext=".html" emconfigure ./configure --host=none-none-none
emmake make
```

These steps were tested with Emscripten 7.0.1. Then copy `src/websockets-doom.js` to `doom.js`, and copy `src/websockets-doom.wasm` to `doom.wasm`. Stripping debug info with `llvm-strip --strip-debug` is optional.
