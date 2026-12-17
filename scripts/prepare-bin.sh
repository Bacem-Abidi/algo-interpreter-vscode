#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../atsharp" && pwd)"
EXT="$(cd "$(dirname "$0")/.." && pwd)"
echo "$ROOT"
echo "→ Building atsharp + atsharp-lsp (release)"
(cd "$ROOT" && cargo build --release --bins)

echo "→ Copying binaries into extension"
mkdir -p "$EXT/bin"
cp "$ROOT/target/release/atsharp" "$EXT/bin/"
cp "$ROOT/target/release/atsharp-lsp" "$EXT/bin/"
if [ -f "$ROOT/target/release/atsharp-dap" ]; then
  cp "$ROOT/target/release/atsharp-dap" "$EXT/bin/"
fi

echo "→ Done. Run: npm run compile && npx vsce package"
