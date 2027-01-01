#!/bin/sh
# Builds web/index.html: one file with the game inside, ready for any web host.
set -eu
cd "$(dirname "$0")/.."
blood build leukocyte --emit cdylib --target wasm32-unknown-unknown -o web/leukocyte.wasm
node web/test.mjs
node -e '
const fs = require("fs");
const wasm = fs.readFileSync("web/leukocyte.wasm").toString("base64");
fs.writeFileSync("web/index.html", fs.readFileSync("web/index.src.html", "utf8").replace("__WASM__", () => wasm));'
ls -l web/index.html
