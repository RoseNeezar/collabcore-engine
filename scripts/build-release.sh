#!/bin/bash
# Builds release/collabcore-engine-<version>-darwin-arm64.tar.gz. Needs an Apple silicon Mac,
# the Node and pnpm versions in package.json, and Rust.
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$PWD/node_modules/.bin:$PATH"
APP_VERSION="$(node -p 'require("./apps/server/package.json").version')"
export APP_VERSION

vp run --filter @t3tools/web build
node apps/server/scripts/cli.ts build
cargo build --locked --release --manifest-path native/resource-monitor/Cargo.toml
mkdir -p apps/server/dist/resource-monitor/darwin-arm64
cp native/resource-monitor/target/release/t3-resource-monitor apps/server/dist/resource-monitor/darwin-arm64/
node apps/server/scripts/cli.ts build-exe
node scripts/build-cli-archive.ts --platform mac --arch arm64 --version "$APP_VERSION" --output-dir release
