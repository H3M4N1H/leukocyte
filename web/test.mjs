// Plays the built module without a browser: node web/test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const mod = new WebAssembly.Module(readFileSync(new URL('leukocyte.wasm', import.meta.url)));
assert.deepEqual(WebAssembly.Module.imports(mod), []);
const e = new WebAssembly.Instance(mod, {}).exports;
e.__wasm_call_ctors?.();
const W = 150, H = 84, N = W * H * 4;
const buf = e.blood_alloc(N, 16) >>> 0;
const text = (f, ...a) => new TextDecoder().decode(new Uint8Array(e.memory.buffer, buf, f(...a, buf, N)));
const save = new TextEncoder().encode('best 42\nstars 3 1 0 0 0 0 0 0\nlook 1 2 1 0\n');
new Uint8Array(e.memory.buffer, buf, save.length).set(save);
const g = e.leuk_new(W, H, 9n, buf, save.length);
assert(g !== 0n);
const state = () => JSON.parse(text(e.leuk_state, g));
assert.equal(JSON.parse(text(e.leuk_catalog)).levels.length, 8);
assert.equal(state().best, 42);
e.leuk_tap(g, 0, 0); assert.equal(state().page, 1);
e.leuk_tap(g, 8, 2); assert.equal(state().cursor, 2); assert.equal(state().spots.length, 16);
e.leuk_tap(g, 0, 5); assert.equal(state().page, 1, 'locked level stays shut');
e.leuk_tap(g, 0, 2); assert.equal(state().page, 3); assert.equal(state().level, 2);
const y0 = e.leuk_where(g) & 65535;
e.leuk_key(g, 1, 1); e.leuk_frame(g, W, H, 10, buf, N); e.leuk_key(g, 1, 3);
assert((e.leuk_where(g) & 65535) < y0, 'up moves up');
e.leuk_tap(g, 7, 0); assert.equal(state().phase, 2); e.leuk_tap(g, 4, 0);
const t = performance.now(); let n = 0;
while (state().phase === 1) { e.leuk_aim(g, 20, 42 + 30 * Math.sin(n++ / 20)); e.leuk_frame(g, W, H, 1, buf, N); assert(n < 20000); }
console.log(`ok: ${n} frames, ${((performance.now() - t) / n).toFixed(2)} ms each, ended`, state().phase === 3 ? 'won' : 'lost', text(e.leuk_save, g).replaceAll('\n', ' | '));
