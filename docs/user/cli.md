# CLI reference (`t3`)

The `collabcore-engine` command runs and manages CollabCore servers, background services, remote access, threads, workflows, and diagnostics. Run `collabcore-engine --help` or `collabcore-engine <command> --help` for full flags.

See [Install CollabCore](./install.md#command-line) for installation.

## Running and connecting

| Command                                                | Description                                                                                                                              |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `collabcore-engine [path]` / `collabcore-engine start` | Start a foreground server and open the web app (optionally in a project directory).                                                      |
| `collabcore-engine serve`                              | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                             |
| `collabcore-engine app [path]`                         | Open a directory as a project/thread in the running desktop app.                                                                         |
| `collabcore-engine up`                                 | Interactive setup for remote access (CollabCore Connect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `collabcore-engine connect`                            | Manage CollabCore Connect (`collabcore-engine connect`, `--for <email>`, `request`, `status`, `login`, `logout`, `link`, `unlink`).      |
| `collabcore-engine status`                             | Show how other devices can reach this host (`--json`).                                                                                   |
| `collabcore-engine pair`                               | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                            |

## Background service and updates

| Command                              | Description                                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `collabcore-engine service`          | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `collabcore-engine update [version]` | Update `t3` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                                    |
| `collabcore-engine install`          | Install this version as the `t3` command. To install the background service, run `collabcore-engine service install`.                               |
| `collabcore-engine uninstall`        | Remove the launcher, background service, and downloaded versions (keeps `~/.t3/userdata` and `service.env`).                                        |

## Threads, projects, and workflows

| Command                      | Description                                                                                                                                                                                                                |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `collabcore-engine thread`   | Script threads on the host (`start`, `send`, `show`, `configure`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `collabcore-engine project`  | Manage projects on the host (e.g. `collabcore-engine project add <path> --track <folder>`).                                                                                                                                |
| `collabcore-engine workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                                     |

## Environments, auth, themes, and policy

| Command                         | Description                                                                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `collabcore-engine environment` | Name this environment on every device (`collabcore-engine environment name "Big Box"`, `--reset`), or link peer environments (`link <addr> --pairing-code <code> --access <mode>`, `--from <file>`). |
| `collabcore-engine auth`        | Manage pairing codes, sessions, and CollabCore Connect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`).                                       |
| `collabcore-engine theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                                                                  |
| `collabcore-engine policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).                                                            |

## Diagnostics and maintenance

| Command                           | Description                                                                                                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `collabcore-engine doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`); names a settings file it cannot read. |
| `collabcore-engine browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `collabcore-engine browser open`  | Open a URL in the thread's built-in browser or the default browser; Linux terminals use it as `BROWSER`.   |
| `collabcore-engine trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `collabcore-engine triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the CollabCore triage playbook.            |
| `collabcore-engine feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
