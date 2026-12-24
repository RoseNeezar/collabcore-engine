<p align="center">
  <img src="./assets/collabcore/web-icon-192x192.png" width="80" height="80" alt="CollabCore icon" />
</p>

<h1 align="center">CollabCore engine</h1>

The coding engine inside the CollabCore app for Mac. It is a local server with a web interface. It runs the coding agents that you are already signed in to, such as Claude Code and Codex.

**An unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc.** The original project is at [github.com/pingdotgg/t3code](https://github.com/pingdotgg/t3code).

## What is different

- The CollabCore name, icon and dark theme.
- No analytics, no cloud relay, no sign-in and no update checks. The server listens on this Mac only, unless you pass `--host`.
- The server starts without waiting for your login shell.
- Claude starts with `--chrome` by default. You can change this in Settings, Providers.
- Only the server and web interface are built and tested here. The upstream desktop, mobile, marketing and documentation apps are not in this repository.

## Run

Download the archive for your version from [Releases](https://github.com/RoseNeezar/collabcore-engine/releases), then:

```bash
tar -xzf collabcore-engine-*-darwin-arm64.tar.gz
cd collabcore-engine-*-darwin-arm64
./collabcore-engine serve --port 5780 --base-dir ~/my-engine-data
```

Without `--base-dir`, the data goes in `~/.collabcore-engine`.

## Build

You need an Apple silicon Mac, Rust, and the Node and pnpm versions in `package.json`.

```bash
pnpm install --frozen-lockfile
scripts/build-release.sh
```

The archive is written to `release/`. A tag such as `v0.1.17-cc.1` makes GitHub build and publish the same archive.

## Merge a new upstream version

```bash
git fetch upstream --tags
git merge <tag>
node scripts/rebrand.ts
pnpm install --lockfile-only
```

`scripts/rebrand.ts` deletes the upstream apps and logos that this repository does not ship. A merge brings them back, and shows a conflict for each one that upstream changed. It also replaces the upstream product name in text that people and agents read. Upstream branding rules are in [TRADEMARK.md](./TRADEMARK.md).

## License

MIT. See [LICENSE](./LICENSE), which keeps the original copyright notice. Third-party licenses are in [third-party-licenses](./third-party-licenses) and in Settings, Open source licenses.
