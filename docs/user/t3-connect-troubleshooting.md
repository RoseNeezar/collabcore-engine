# CollabCore Connect troubleshooting

A CollabCore Connect connection passes through four stages:

1. **This device** reaches CollabCore Connect over the internet.
2. **CollabCore Connect** verifies your sign-in and host link.
3. **The host's tunnel** (`cloudflared`) forwards the request to the host.
4. **CollabCore on the host** answers.

When a connection fails, open **Settings → Environments**, select the environment, and choose **Details**—the first failed stage identifies the cause below. On the host itself, run `collabcore-engine connect status` or check **Settings → Sharing & access**.

## The host's tunnel is offline

CollabCore Connect could not reach the host's tunnel (host is asleep/offline, CollabCore isn't running, or outbound port 7844 is blocked).

1. Confirm the host is awake and running CollabCore.
2. Run `collabcore-engine connect status` on the host.
3. If the host was offline for 7+ days on an older version, start and update CollabCore on the host to recreate its tunnel.

## Port 7844 is blocked on the host

`cloudflared` connects outbound to Cloudflare on **TCP and UDP port 7844** (normal web traffic still works when 7844 is blocked).

- **Tailscale exit node**: Run `tailscale set --exit-node=` on the host or allow outbound 7844 on the exit node.
- **Work VPN / firewall**: Allow outbound TCP/UDP 7844, or bypass CollabCore Connect by adding a direct Tailscale route ([Reach one machine several ways](./remote-access.md#reach-one-machine-several-ways)).

<a id="the-tunnel-works-but-t3-code-does-not-answer"></a>

## The tunnel works, but CollabCore does not answer

The tunnel is up, but CollabCore didn't respond on `127.0.0.1` (crashed, starting up, port changed, or `T3CODE_HOST` bound only a non-loopback IP).

Restart CollabCore on the host (`collabcore-engine service restart` for a background service) and run `collabcore-engine connect status`.

<a id="the-t3-connect-address-does-not-resolve-or-answer"></a>

## The CollabCore Connect address does not resolve or answer

The host's CollabCore Connect address failed DNS, TLS, connection, or timed out.

1. Confirm the host is online and run `collabcore-engine connect status`.
2. If only the host fails, check DNS/VPN/proxy (stale DNS caches clear in ~30 minutes).
3. If the address no longer points to this host, re-link it: toggle **CollabCore Connect** off and on in **Settings → Sharing & access**, or run `collabcore-engine connect link` and restart the server.

<a id="this-device-cant-reach-t3-connect"></a>

## This device can't reach CollabCore Connect

The issue is on the client device's network:

1. Check for captive portals or dead Wi-Fi.
2. Temporarily disable VPNs, firewalls, ad blockers, or DNS filters (on iPhone, test turning off Wi-Fi **Connectivity Assist**).
3. Try another network or add a direct Tailscale route ([Reach one machine several ways](./remote-access.md#reach-one-machine-several-ways)).

## Sign-in, account, or link problems

- **Different account**: Sign in to the same CollabCore Connect account on both sides (on host: `collabcore-engine connect logout && collabcore-engine connect`).
- **CollabCore Connect disabled on host**: Turn on **Settings → Sharing & access → CollabCore Connect** or run `collabcore-engine connect`.
- **Link not yet applied**: Restart CollabCore on the host (`collabcore-engine service restart` or restart desktop app).
- **Expired session**: Sign out of CollabCore Connect and sign back in.
- **Waiting for device approval**: Approve the displayed code from an existing device or run `collabcore-engine auth connect-device approve <code>` on the host ([Approve new devices](./remote-access.md#approve-new-devices)).
- **Machine limit reached**: Deregister an unused host or [link a paid Rose account](./remote-access.md#more-machines-with-t3-chat), then restart the host.

## The clock is off

CollabCore Connect uses short-lived signed proofs. Enable automatic date and time on both the host and client device, then retry.

<a id="the-host-runs-an-older-t3-code"></a>

## The host runs an older CollabCore

Update CollabCore on the host machine ([Updating CollabCore](./updating.md)).

<a id="t3-connect-returned-an-error"></a>

## CollabCore Connect returned an error

| Error                                            | Fix                                                                                                                                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `environment_link_limit_exceeded` / tunnel limit | Deregister an unused host or link a paid Rose account, then restart the host.                                                        |
| `auth_invalid` / `invalid_bearer`                | Run `collabcore-engine connect login` (or `collabcore-engine connect logout && collabcore-engine connect`), then restart the server. |
| Expired or invalid link proof                    | Sync system clock, update CollabCore, and restart.                                                                                   |
| HTTP 403 (unrecognized)                          | If device approval is on, update the client and approve it; otherwise check proxies/firewalls and save any Cloudflare Ray ID.        |
| HTTP 408, 429, or 5xx                            | Temporary—wait a few minutes for automatic retry.                                                                                    |

After fixing a permanent error, restart the host (`collabcore-engine service restart` or restart `collabcore-engine serve`). If CollabCore stops when SSH disconnects, see [background-service troubleshooting](./background-service.md#troubleshooting).

## Report a problem

Open an issue on [GitHub](https://github.com/RoseNeezar/collabcore-engine/issues) with:

- **Copy diagnostics** from the environment's **Details**
- Output of `collabcore-engine connect status` on the host
- Trace ID (if shown)
- `~/.t3/userdata/logs/relay-client.ndjson` (tunnel tokens are already stripped)
