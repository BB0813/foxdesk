# Changelog

## 1.6.5 — 2026-12-31 — native macOS release + cross-platform hardening

- macOS support hardening:
 native Apple Silicon (`arm64`) and Intel (`x86_64`)
  app bundles are built separately, signed ad-hoc, and smoke-tested by launching
  the frozen bundle in `--serve` mode. The release archive now contains
  `FoxDesk.app` at its root instead of falling back to a nested onedir folder.
- Added `tools/install-macos.sh`, which detects the Mac architecture, downloads
  the matching release, verifies SHA256, and installs to `~/Applications`.
  Added `Start-FoxDesk.command` for source checkouts and a generated macOS app
  icon via `make_icns.py`.
- macOS data now follows Apple conventions at
  `~/Library/Application Support/FoxDesk`; data from older `~/.config/FoxDesk`
  builds is migrated automatically. Xray tunnel lookup now uses the same data
  root, and the docs distinguish arm64 vs Intel downloads.

## 1.6.4 — 2026-12-16 — self-check & repair + GeoIP fix (issue #10)

- New **Self-check & Repair** (System page →「自检修复」/ "Self-check & Repair"):
  one click checks *data dir / Camoufox package / GeoIP extra / fingerprint
  datapoints / Camoufox browser / GeoIP database* and auto-repairs what it
  can — source mode `pip install` of missing packages, in-process Camoufox
  browser + addons download (mirror fallback), and atomic GeoLite2-City.mmdb
  download. Frozen builds never try to pip-install at runtime: missing
  bundled pieces are reported with an update/reinstall hint. Results panel +
  live logs via `GET /api/system/selfcheck/status` and
  `POST /api/system/selfcheck/run`; `/api/system` now also exposes
  `selfcheck` and `geoip` status; System Info shows GeoIP support state.
- First-run guided setup now also probes the GeoIP extra (`geoip2`) and
  triggers the source-mode `pip install camoufox[geoip]` repair when missing;
  frozen package probe mentions GeoIP components too.
- Fixed issue #10 (GeoIP on Windows installer): `requirements.txt` now installs
  `camoufox[geoip]` (geoip2 + maxminddb) and `foxdesk.spec` bundles both, so
  the GeoIP toggle no longer fails with "Please install the geoip extra". The
  GeoLite2-City.mmdb database now lives under the user data dir (`geoip/`)
  instead of the app's `_internal` package dir, is downloaded atomically with
  ghproxy fallbacks during setup, and is lazily ensured before a geoip launch.
- Fixed Windows Chinese-locale worker crash (`'gbk' codec can't encode
  character ...` in `emit()`): workers reconfigure stdout/stderr to UTF-8 and
  the parent spawns workers with UTF-8 decoding (+ `PYTHONIOENCODING`/
  `PYTHONUTF8`), so non-GBK characters (e.g. Korean font names) no longer kill
  launches before the browser starts; emit also falls back to ASCII-escaped
  JSON if a stream still refuses non-ASCII.
- Source-mode workers add the repo root to `sys.path`, fixing `backend.*`
  imports that were silently skipped when launched as scripts (proxy password
  unsealing, font presets, GeoIP).

## 1.6.3 — 2026-11-14 — settings language selector + plugin id hardening

- Settings (System) page: explicit Interface-language selector, synced with
  the sidebar 中/EN toggle (same store, persisted)
- Plugins: manifest `id` validated against `^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$`
  before use — ids become path segments and dict keys, so a crafted manifest
  with `../` could point plugin_dir outside the plugins root. Invalid ids
  are skipped with a warning (defense-in-depth; user-dir plugins are local
  trusted code by design)
- Security sweep: no other findings (no eval/exec/pickle, list-argv
  subprocess only, auth surface unchanged, frontend interpolations escaped)

## 1.6.2 — 2026-11-10 — internationalization (issue #9)

- English README (`README.en.md`) and English docs site (`docs/en/`),
  linked from the Chinese docs
- UI language now follows the system/browser locale on first launch
  (Chinese → 中文, otherwise English) instead of always starting Chinese;
  the 中/EN sidebar toggle persists explicit choices and gained tooltips
- `locale` field semantics documented (BCP-47, browser-level
  navigator.language/Intl/Accept-Language; UI language is independent)

## 1.6.1 — 2026-11-01 — launch & UI stability

- Fixed: Camoufox failed to launch on any recent Playwright — the Firefox
  driver sent `Browser.setDefaultViewport` with an `isMobile` field that
  Camoufox v135+'s Juggler scheme rejects. Fix passes `no_viewport=True`
  (Camoufox sizes the window from its own fingerprint); all three launch
  paths adapted; cookies import on the non-persistent path fixed too
- Fixed: content below the fold was unscrollable (`html,body height:100%`
  pinned the document to one viewport) — app-shell scroll model, nav rail
  permanently pinned; removed a duplicated nested workspace container
- Fingerprint check result rendered as a log-style mono block (same
  treatment as session logs — cannot overflow)
- Control polish: drawn checkboxes, visible input tri-state, custom select
  chevrons, solid accent primary buttons (dark + light themes)
- Static assets versioned (`?v=`) so browsers stop serving stale scripts
- CI: macOS artifact name fixed (was `FoxDesk-macos-.zip`)

## 1.6.0 — 2026-11-01 — multi-platform (linux/macos)

Multi-platform: Linux / macOS portable builds ship with every release
(experimental); three-platform CI runs tests + serve smoke on each;
POSIX fixes (token file permissions, XDG data dir, xray lookup); proxy
pool quality/geo labels + one-click quality check. Detail sections below.

### Detail — fingerprint check UI redesign

The fingerprint check result was a wall of unstyled text. Rewritten:

- **Score bar**: gradient fill bar + large color-coded number
- **Risk items**: severity-coded cards (high=red / medium=yellow / low=blue)
  with left accent bars, level badges, and 一键修复 buttons for actionable
  codes (chromium_bundled_build, timezone_geo_mismatch)
- **Checks grid**: clean dl-grid with consistent alignment
- **udd_warning**: network-path errors rendered as visible error banners
- CSS: `.fp-result`, `.fp-risk-item`, `.fp-checks-grid`, `.fp-section-title`

### Detail — fingerprint check UI polish + user_data_dir local migration
- fp-checks-grid: proper 4-column table with borders and zebra rows
  (was: broken auto-fill grid with misaligned dt/dd pairs)
- User profiles with UNC-path user_data_dir migrated to local
  %APPDATA%/FoxDesk/profiles/ — browser profile small-file I/O on SMB is
  extremely slow and causes transient WinError 53 crashes
- network_user_data_dir risk upgraded medium → high

Tests: 160 passed, 1 skipped.


### Detail — network path resilience (NAS/SMB disconnection)

User-reported: FoxDesk running from a network mapped drive with
user_data_dir on a NAS UNC path — SMB disconnections crash fingerprint
checks and session launches with cryptic WinError 53.

- **Retry helper** `_retry_path_op()`: filesystem ops on network paths
  retry up to 2 times with 1.5s delay on transient SMB errors (WinError
  53/64/121/1231)
- **Humanized network errors**: `_humanize_network_error()` replaces
  cryptic WinError codes with actionable Chinese messages
- **Soft risk entry**: `network_user_data_dir` (medium) flags UNC-path
  user_data_dir in environment_risks
- **Fingerprint check** returns `udd_warning` when user_data_dir is
  unreachable; UI renders it as a visible error banner

Tests: 160 passed, 1 skipped.


### Detail — macOS tray crash fix

Mac user crash log (.ips) analyzed: pystray's NSStatusItem setup ran on a
daemon thread, violating the AppKit main-thread assertion
(EXC_BREAKPOINT in assertBarrierOnQueue). On macOS the tray now uses
pystray's documented `run_detached()` mode — the icon hooks into the shared
main runloop that webview's Cocoa backend drives. Windows/Linux unchanged.

Also: macOS builds now emit a proper FoxDesk.app BUNDLE with
CFBundleShortVersionString (crash reports previously showed an empty
version string).


### Docs mobile adaptation
- Docs page gains a mobile top bar (brand + hamburger) with a collapsible
  nav; content reflows at 800px/460px breakpoints; hero/type scale shrinks;
  tables scroll horizontally on narrow screens

### Multi-platform (developer-requested)
- **Linux x64** and **macOS x64** CI builds now ship with every release:
  portable tar.gz / zip built on native runners, tests + serve-mode security
  smoke (loopback ping, rebinding guard, docs-off) executed on each platform
- Code portability fixes: token file chmod 0600 on POSIX; FoxDesk data-dir
  candidates for XDG/Library paths (chromium browser cache + xray lookup);
  dotnet staging guarded win32-only; requirements platform markers
  (pythonnet/pywin32 win-only — mac/linux use Cocoa/GTK pywebview backends)
- xray-bridge plugin: platform asset mapping (win/linux/mac, x64/arm64) so
  core auto-download works on every platform
- Release page now lists Windows + Linux + macOS artifacts; README gains a
  platform support table (Linux GUI needs libwebkit2gtk/GTK3; macOS unsigned)

## 1.5.1 — 2026-11-01 — plugins panel

- New 插件 page in the sidebar: plugin cards (name/version/description/
  protocols), core state (ready/binary path/running bridges), and a
  一键下载内核 button for plugins that support it
- Xray Bridge card gains an xray path input + 保存路径 (persists via
  /api/settings, whitelisted in SettingsUpdateRequest + settings_store)
- i18n complete (zh/en); 160 tests pass
## 1.5.0 — 2026-11-01 — plugin system + tunnel nodes + subscriptions

Minor bump: new extensibility architecture.

### Plugin system
- Lightweight manager: built-in plugins ship in `<app>/plugins/`, user
  plugins in `%APPDATA%/FoxDesk/plugins/`; manifests declare id/version/
  entry/protocols; user dir overrides same-id built-ins
- Extension point: tunnel protocol handlers (`ensure_bridge` / `stop_bridge`
  / `status` / `shutdown`); `spawn_and_wait_port` shared helper
- `/api/plugins` list + `/api/plugins/{id}/core` (kernel download/verify)

### Xray Bridge plugin (first plugin — moved out of the core)
- vless:// share-link parser (reality / tls / ws / grpc) — moved from the
  core with tests
- Bridge lifecycle per node: generated xray config (local SOCKS inbound +
  vless outbound), port-wait, tracked per node id
- **Core auto-download**: official Xray-core release with SHA2-256 digest
  verification (.dgst parsed), extracted to the plugin bin dir; manual
  xray_path setting still takes precedence
- Pool integration: import_lines accepts vless:// lines; profile launch and
  test/quality-check bridge automatically; `/api/proxies/{id}/bridge`
  start/stop; graceful "core missing" error
- Honest limits: no tunnel effectiveness claims; binary provided/verified
  via the official release only

### Subscriptions
- `POST /api/proxies/import-subscription`: https-only with per-hop SSRF
  guard (public-address resolution), 2 MB cap, base64-wrapped lists
  decoded; imports vless:// lines into the pool
- UI: subscription URL input + 导入订阅 on the proxies page

### Fixes
- Health sweep skips tunnel nodes (direct vless dialing is meaningless —
  verification goes through the bridge)
- Activity log timeline, profile-card width and ghost delete polish carried
  from the UI redesign

Tests: 160 passed, 1 skipped.
## 1.4.9 — 2026-11-01 — tunnel nodes: vless:// import + xray bridge

New feature modeled on proxy gateways like Resin: vless share links are
imported as tunnel nodes and bridged to a local SOCKS5 listener through a
user-provided xray-core binary.

- **vless:// parser** (uuid/address/port/security tls|reality|none/sni/fp/
  pbk/sid/flow/network ws|tcp|grpc/ws host+path/name) with tests against
  real-world reality + ws links
- **TunnelBridgeManager**: per-node xray process, generated config
  (SOCKS inbound on 127.0.0.1:<free-port> + vless outbound with tls/
  reality/ws stream settings), port-wait, per-pid lifecycle, stop-all on
  shutdown; xray path from settings or auto-detect (PATH / %APPDATA%/FoxDesk/bin)
- **Pool integration**: import_lines accepts vless:// lines (stored as
  kind=tunnel items with tags=["vless"]); profile launch resolves tunnel
  nodes through the bridge automatically; test/quality-check endpoints
  bridge first; bridge start/stop endpoint (`/api/proxies/{id}/bridge`)
  with graceful "xray core not found" error
- **UI**: rows show VLESS type tag + bridge status (未桥接 / SOCKS :port)
  and 启动/停止桥接 controls; profile-card layout fills the sidebar width
  (user-reported left-leaning fixed)
- Honest limits: no bridge effectiveness claims; nodes require a working
  xray binary the user provides

Tests: 160 passed, 1 skipped.
## 1.4.8 — 2026-11-01 — proxy workflow completion (batch quality + assign-and-match)

The proxy quality/geo chain is now a complete workflow: import → 检测全部质量
→ 分配并匹配.

- **批量质量检测**: header button runs quality-check for every pool proxy
  sequentially with live progress in the status line, then toasts the
  residential/datacenter tally
- **分配并匹配** per-proxy button: assigns the proxy to the selected
  profiles, then applies the timezone_geo_mismatch suggestion to each —
  timezone/locale auto-align with the exit geo in one action; per-profile
  failures (no geo record) counted separately
- Verified end-to-end: seed proxy with geo + mismatched profile → assign →
  apply → timezone/locale set, risk cleared; quality-check degrades
  gracefully against unreachable proxies

Tests: 155 passed, 1 skipped.
### One-click env fix + probe export

- **timezone_geo_mismatch is now one-click fixable**: the D-B5
  apply-suggestion endpoint gained a `timezone_geo_mismatch` applier that
  reads the proxy pool's persisted exit-geo and sets timezone + locale
  (country→locale map moved to shared `proxy_quality.locale_for_country`);
  engine gating is now per-code (the chromium-only gate no longer blocks
  camoufox profiles from timezone fixes)
- Fingerprint-check risk rows render a 一键修复 button for actionable codes
  (chromium_bundled_build, timezone_geo_mismatch) — the apply-suggestion
  endpoint previously had no UI caller at all
- Probe compare gains 导出对比 JSON (both full reports + metadata as a
  downloadable file)
- E2E verified: mismatch flagged high → apply → tz/locale set → risk cleared

### Security sweep (fourth pass — code added since the third)
- **classify_exit_ip**: exit-IP string (attacker-controllable via a malicious
  proxy response) was embedded raw into ipwho.is/ipinfo.io URLs — now
  validated with `ipaddress.ip_address()`, junk short-circuits to "unknown"
  with no fetch
- **geo timezone sanitization**: timezone from the info-service response is
  validated (`is_valid_timezone`) before persisting to the pool; junk → null
- **apply-suggestion timezone validation**: the timezone applier rejects
  invalid persisted timezones (409) instead of writing them to the profile;
  BatchUpdateRequest now shares the same `is_valid_timezone` helper

### Dependency audit (pip-audit)
- Full-environment scan: 7 packages with advisories; triaged by **shipped
  surface** — `urllib3` 2.7.0 (requests chain, ships in the bundle) had
  known CVEs → upgraded to 2.8.0 and pinned `urllib3>=2.8` in requirements
  so CI builds always get the patched line; `tornado`/`werkzeug` hits come
  from host-only tools (mitmproxy/flask, not in requirements) — they only
  appeared in a stale local dist, which a fresh CI build never includes;
  `virtualenv`/`transformers`/`sanic`/`aeon` are host/dev leftovers
- requirements.txt re-audited clean after the pin

Tests: 155 passed, 1 skipped.
### Proxy pool quality/geo UI (D-B6 closeout)

Feature completion for the D-B6 chain: the backend already classified exit
IPs and persisted `quality` / `last_geo` per pool item, but the UI never
showed them.

- Proxy pool rows now render an exit-geo tag (country · timezone, from
  `last_geo`) and a quality tag (住宅 IP = green, 机房 IP = red, mobile =
  green) with per-type icons
- New 「检测质量」 button per proxy → `POST /api/proxies/{id}/quality-check`
  (test + classify + persist), toast reports the classified quality
- Proxy delete buttons demoted to the same ghost style as profile rows
- Verified live with seeded residential/datacenter fixtures, then removed

Tests: 151 passed, 1 skipped.
### Bug sweep + incremental security review (pre-release)

Third targeted pass: closed the remaining known low-severity items from the
earlier audits plus hardened the newly added endpoints.

### Backend
- **Job handle leak fixed**: handles now tracked per-pid and closed via
  `release_job_handle()` from registry.stop / timeout kill (was: one leaked
  kernel handle per launch, forever)
- **stop-all parallelized** (ThreadPool, 8 workers) — a full stop no longer
  serializes to minutes; desktop tray timeout raised 8s → 20s to match
- **Incremental result-file reads** in session_control (per-file offsets) —
  long automation sessions were re-scanning the whole sidecar every poll
- **Frozen `--camoufox-cli` now handled** by desktop.py (routed to
  `camoufox.__main__:cli`); frozen /api/tasks version/path/test work again
- `--serve` / `--worker` with a missing argument exit 64 with usage text
  instead of silently falling into the GUI branch
- Tray Quit flag (`_quit_requested`) wired into window close so the window
  does not resurrect after quitting from the tray
- Monitor/stop log appends now take the registry lock (race with capture
  thread list-slicing)

### Security
- **batch-update input validation**: timezone validated against
  `zoneinfo.ZoneInfo`, locale against a BCP-47 pattern — a free-form string
  reached the worker launch config before

### Frontend
- Table view shows running badges (was card-only) and the view-toggle icon
  now matches the stored mode on startup
- NaN/Invalid Date guards for sessions with missing pid/started_at
- Dead sort-arrow CSS removed

- Profile-card delete affordance demoted to a ghost icon: invisible until
  row hover, muted grey, red only on direct hover (was a loud bordered
  button popping in — user-flagged); keyboard focus still reveals it

- Profile-card delete button no longer pushed past the card border by long
  URLs — title/meta block now shrinks (`min-width: 0`) so the URL ellipsizes;
  geometry verified in-browser (button right edge 29px inside the card)

- Activity log redesigned as a timeline: humanized action labels (20
  mappings, zh/en), per-type tone icons, relative timestamps, key=value
  details rendered as chips (UUIDs shortened), consecutive repeats collapsed
  with a ×N badge, contained scroll area; asset cache versions normalized
  (app.js ref had been stuck at v2, serving stale JS)

Tests: 151 passed, 1 skipped.
### UI redesign — Fluent 2 / Windows 11 design language

First redesign attempt (generic glass/gradient) rejected after live review;
replaced with a disciplined **Fluent 2 / WinUI implementation in CSS** —
researched Windows component libraries and chose tokens over a web-components
migration (`@fluentui/web-components` would require migrating every
`form.elements`/`FormData`/innerHTML hook in 3.6k lines of JS; WinUI/XAML means
abandoning pywebview; shadcn needs a build chain).

- **Segoe UI Variable** type stack with the Fluent type ramp (Caption 12 /
  Body 14 / Subtitle 20), 4px control radii, 1px low-alpha strokes
- **Mica-layered surfaces**: #1f1f1f base / #2b2b2b layers (dark), #f3f3f3 /
  #ffffff (light); accent = system accent blue (#4cc2ff dark / #005fb8 light)
- NavigationView-style sidebar with accent-pill selection; info-bar styled
  update banner; WinUI-style buttons (standard/accent-text/quiet-danger),
  bottom-accent focus underline on inputs; fluent data rows & meta grids
- Static assets `?v=` cache-busting; mem float formatting fixed; toggle and
  editor-grid layout fixes carried over
- Page-by-page live-browser verification in both themes (profiles, sessions,
  proxies, system); light-theme `--layer-alt` gap found and fixed

### Polish pass (same release line)
- Brand area shows the running app version; Win11 double-ring `:focus-visible`
  rings; subtle Fluent-curve page entrance; alternating system-grid rows;
  empty states gained hint copy (sessions/proxies); larger checkboxes,
  nav icon slide, stable scrollbar gutters.

Tests: 148 passed, 1 skipped.

## 1.4.6 — 2026-10-30 — UA refresh to Chrome 157, probe compare, stack follow-up verification

### D-B7 drift alarm + follow-up
- Chrome stable reached 157 while embedded UA pools sat at 153/152 (monthly drift-check CI correctly flagged). UA pools (Windows/macOS/Linux), the bstatic probe UA and the UA-CH fallback major refreshed to 157/156; the drift test assertion made structural (`max >= 157`) so future refreshes don't touch tests.
- Local automation stack upgraded playwright 1.61.0→1.64.1 / patchright 1.61.2→1.64.3 with matching browser builds; both gates re-verified on the new stack: `bstatic_probe --backend patchright --require-webdriver-false` ok (webdriver=false) and `smoke_phase_c_headed` ok (real driver UA Chrome/156). Recorded in `patch-stack-eval.md` §5.

### Features
- Session detail: **cross-engine probe compare** — pick another session's fingerprint report to render a flattened field-by-field diff table (Camoufox vs Chromium, differences highlighted). Reports harvested in-app (last 24).

### Docs
- README gains a research-status table (D-B1..B7 done, D-B8 gated); backlog D-B7 note updated to the 157 / 1.64.x verification.

## 1.4.5 — 2026-09-13 — post-v1.4.4 review fixes

Second full audit round over the modularized backend (routes/*, engine_tools,
proxy_quality, local_auth). Priority-ordered fixes, all with regression tests:

- **last_geo persistence (functional bug)**: `ProxyPoolStore.update()` silently
  dropped unknown keys, so `/api/proxy/geo` never recorded exit-region data and
  the timezone-mismatch risk never fired. New `mark_geo()` method; env matching
  now actually works end to end.
- **Stale geo in the UI**: matched geo was kept after switching profiles or
  editing proxy fields — "Match environment" could write the previous proxy's
  timezone/locale into the current profile. Invalidated on field input, pool
  selection and profile load.
- **Batch concurrency gate** followed a hardcoded 5 instead of
  `max_concurrent_sessions`; batch launch also lacked the single-launch
  treatments (atomic runtime write, auto fingerprint-probe tag, runtime
  cleanup) — aligned.
- **Idle auto-stop now graceful**: monitor uses registry.stop (worker stop
  command) instead of hard kill, protecting persistent profiles; server-mode
  sessions are exempt (their stdout is silent while ws clients are active).
- **Capture thread hardened**: a throw inside the stdout loop would silently
  kill it and wedge the worker on a full PIPE; loop body is now guarded.
- **profiles.json proxy password now DPAPI-sealed at rest** (runtime JSON and
  pool were already sealed); backup crypto min password length unified at 8.
- **Proxy userinfo stripped from session logs** (users embedding user:pass@
  leaked it into downloadable logs).
- Frontend: remaining unescaped interpolations escaped; release_url routed
  through safeUrl; batch env no-ops guarded + editor refreshed after batch;
  ghost profile ids pruned from batch bar; log download gains timeout + 401
  reload; i18n duplicate keys removed (zh/en dicts now literal-dup-free);
  icon-scan skip actually effective (`i[data-lucide]`).
- Hygiene: ThirdPartyNotices + cryptography; build-release-notes 1.4.2–1.4.4
  records; README features; dead CI regex removed; robot-review leftover
  untracked; stale feature branch deleted.

Tests: 148 passed, 1 skipped.

## 1.4.4 — 2026-09-13 — proxy geo matching, batch env apply, backup v2 (on modular backend)

### Features
- **Proxy exit geo**: `POST /api/proxy/geo` resolves exit IP via ipwho.is (https, THROUGH the proxy; http/https/socks5/socks4) — country/timezone/org + quality via `proxy_quality.classify_org`. Pool items persist `last_geo`.
- **One-click environment matching**: 检测出口归属 → 匹配环境 sets timezone/locale from exit region (45-locale country map).
- **Timezone mismatch risk**: `timezone_geo_mismatch` (high) when profile timezone ≠ proxy exit region timezone.
- **Batch env apply**: `POST /api/profiles/batch-update` (timezone/locale/font_pack) + batch-bar inputs.
- **channel=chrome one-click** in profile form when Chrome detected.

### Engineering
- **Backup v2 (AES-256-GCM)** with format-bound AAD; v1 read-compat tested; password minimum 4→8.
- **Job Object (Windows)**: workers bound to KILL_ON_JOB_CLOSE — crashed manager cannot orphan browsers.
- **Camoufox probe parity**: engine/webdriver/vendor/maxTouchPoints/uaCh/hasChrome/mediaDevices/fontsCheck aligned with chromium probe.
- Polling: log scroll preservation, no-op icon scans skipped (visibility guard already present).


## 1.4.3 — 2026-08-28 (Phase D backlog closeout: D-B3/B4/B5/B6/B7)

### Phase D backlog closeout (D-B3/B4/B5/B6/B7)
- **D-B6 (P1)** proxy quality productization: `backend/proxy_quality.py` classifies exit IPs (residential/datacenter/mobile/unknown) via https free IP-info services; `POST /api/proxies/{id}/quality-check` stores quality on pool items; `environment_risks_for_profile` gains `datacenter_proxy` (medium) / `residential_proxy` (low) hints
- **D-B5** one-click suggestions: risk entries carry `suggestion` field; `POST /api/profiles/{id}/apply-suggestion` applies whitelisted codes (`chromium_bundled_build` → `chromium_channel=chrome`, gated on local Chrome detection)
- **D-B3** permission-surface consistency in the Chromium init script: aligns `permissions.query(notifications)` with a denied `Notification.permission` (classic headless mismatch) — never claims granted
- **D-B4** TLS/HTTP2 research + `tools/tls_probe.py` (manual JA3/JA4/Akamai echo comparison; automation stacks don't alter TLS — version skew is the risk)
- **D-B7** version-drift watch: `tools/chrome_drift_check.py` compares embedded UA majors vs Chrome stable via versionhistory API (threshold 2 majors), monthly `drift-check.yml` workflow; UA pools refreshed on first run — real stable was Chrome **153** vs embedded 131 (7 majors stale!), now Chrome 153/152, Firefox 154, Safari 19.2
- New tests: `tests/test_db_extras.py` (11 cases)

## 1.4.2 — 2026-08-28 (backend modularization, D-B1/D-B2 research, performance & UX)

### Backend modularization (no behavior change)
- `backend/app.py` (3869 lines, 67 routes) split into domain modules:
  - `backend/models.py` — Pydantic models
  - `backend/core.py` — paths, legacy migration, `ProfileStore`, `ManagedProcess`/`ProcessRegistry`, `ChannelStore`, `ActivityLog`, store singletons
  - `backend/local_auth.py` — per-process `X-FoxDesk-Token` + loopback/origin middleware
  - `backend/engine_meta.py` — pure engine/backend naming + error humanization
  - `backend/engine_tools.py` — availability probes, worker commands, process lifecycle
  - `backend/profile_logic.py` — launch validation, environment risks, proxy-pool assignment
  - `backend/proxy_test.py` — HTTP/SOCKS4/SOCKS5 proxy testing
  - `backend/cookie_io.py` — cookie SQLite/Netscape helpers
  - `backend/backup_util.py` — backup collection + restore-target sanitization
  - `backend/wiring.py` — update/setup/proxy-health singletons
  - `backend/routes/{pages,system,profiles,sessions,proxies,backups}.py` — one `APIRouter` per domain
- `backend.app` still re-exports all previously public names (tests/tooling/frozen entry unchanged)
- **`profiles.json` schema versioning**: files now persist as `{"schema_version": 2, "profiles": [...]}`; legacy bare-list files are read transparently and upgraded on the next write
- New tests: `tests/test_profile_schema.py` (seed/legacy-read/upgrade/roundtrip)

### Phase D research (D-B1 / D-B2, no behavior promises changed)
- New doc `docs/research/d-b1-d-b2-notes.md`: CDP `Runtime.enable` leak mechanism + ecosystem mitigation comparison (conclusion: keep patchright as primary path); srcdoc-iframe / Web-Worker navigator-consistency mechanisms + mitigation trade-offs
- `tools/bstatic_probe.py` new `probe_deep()`: `cdp_console_tostring` (Runtime.enable leak), `iframe_srcdoc_consistent`, `worker_consistent` — scored as medium, **not** gating
- `environment_risks_for_profile` gains `worker_exposed_override` (low): chromium + JS-layer hardware_concurrency/device_memory overrides are visible through Web Workers
- Backlog D-B1/D-B2 marked research-done; gap-matrix rows can now be filled locally

### Performance / hardening
- `ProxyHealthScheduler.run_once` now probes **in parallel** (bounded, 8 workers); results flush via new `ProxyPoolStore.mark_test_results` batch read-modify-write (per-item RMW would race under concurrency); sequential path kept for 0/1 targets; fallback to per-item apply if batch flush fails
- New tests: `tests/test_proxy_health_parallel.py` (batching, speedup, exception mapping, single-item path, flush-failure fallback)
- API-token file ACL documented: `%TEMP%` inherits the user-profile DACL (owner + SYSTEM + Administrators only) — no cross-user exposure; no code change needed
- Frontend polling is now lazy: tasks poll only while the system page is active; all polling pauses when the window is hidden (tray mode); sessions keep polling for the top-bar badge

## 1.4.1 — 2026-08-22 (security & stability hardening, post-1.4.0 audit)

Full-project audit findings fixed in priority order. No behavior promises changed: still local-only, no cloud control, no anti-detect/payment/signup SLA.

### Second wave (remaining medium/low findings)
- `/api/tasks` args now token-whitelisted (URL / `--index-url` / `-e` style injection rejected)
- Proxy test target switched to **https** `api.ipify.org` (was plaintext httpbin; TLS for raw SOCKS via ssl-wrapped socket)
- Runtime worker JSON seals proxy password with DPAPI (`_wrap_runtime_proxy_secret`); workers unseal on read
- `extra_args`/`addons` surfaces a medium environment-risk hint (args reach the browser verbatim)
- `--worker` with unreadable runtime JSON now fails fast (exit 65) instead of silently launching camoufox
- Chromium persistent context subscribes to `close` — user-closed window ends the worker instead of zombie "running"
- Server subprocess logs to `%TEMP%\FoxDesk\server.{out,err}.log` (was DEVNULL)
- `proxy_health` scheduler starts on FastAPI startup, not import (no more test-time proxy probes)
- **Netscape cookie import bug**: `#HttpOnly_` rows were dropped by the comment filter — fixed + tested
- Frontend: hardcoded `✓ N updated` / task colon / placeholders via i18n; duplicate zh/en dict keys removed (dict-verified 323 keys, 0 missing, 0 dups); running-state checks unified on `startsWith("running")`; update-wait loop aborts when the dialog closes; channel buttons fall back to real names; system grid output trimmed
- `build.bat` **root-caused**: unquoted `(...)` in `echo` text inside skipped `if` blocks corrupts cmd block parsing → silent jump past the Inno step (and the mojibake summary). Fixed; full pipeline now runs `[1/6]…[6/6]` incl. ISCC compile
- CI: portable zip is now extracted + worker quick-fail verified; new non-blocking `bstatic-gate` job (playwright/patchright browsers + `--require-webdriver-false`, artifact uploaded); dev deps via `requirements-dev.txt`
- `pytest.ini` (`-p no:sanic`) unifies local/CI gates; research probe JSONs untracked + gitignored
- `smoke_phase_c_headed --require-webdriver-false` is now opt-in (was impossible-to-disable)
- ThirdPartyNotices: full component/license table (Camoufox MIT, BrowserForge/Apify datapoints Apache-2.0, pywebview BSD-3, pythonnet MIT …)
- Tests: `tests/test_unit_modules.py` (+27: parse_worker_event, netscape, DPAPI round-trip, version_is_newer, proxy parsing, task-arg validation)

Full-project audit findings fixed in priority order. No behavior promises changed: still local-only, no cloud control, no anti-detect/payment/signup SLA.

### Security (P0/P1)
- **Backup restore path traversal** (`profiles/C:/x`, `profiles//x`, UNC) — `_safe_restore_target` now rejects drive/root/UNC arcnames and verifies final containment (was: arbitrary file write)
- **DNS-rebinding guard**: middleware requires loopback `Host` (421 otherwise) and rejects foreign `Origin` (403); token-in-index exposure contained
- **Update chain**: `require_checksum=True` — installer never executes without verified SHA256; custom mirror/channel prefixes must be https, credential-free (validated at API and setup-manager consumption)
- **`/docs`, `/redoc`, `/openapi.json` disabled**
- Screenshot `image_base64` no longer echoed into the in-memory log ring (multi-MB lines); per-line 8 KiB cap added
- Token mirrored to `<tmp>/FoxDesk/api-token` so desktop tray stop-all authenticates; removed on shutdown/atexit

### Process lifecycle (P0)
- Windows `stop_popen` now kills the whole tree (`taskkill /T`, graceful → force) instead of single-process `TerminateProcess` — no more orphaned browsers/node drivers
- `registry.stop` sends the worker `stop` command (graceful context close) before hard kill
- FastAPI shutdown hook stops all workers/sessions; tray Quit no longer `os._exit(0)` — routes through normal cleanup (fallback path stops server directly)
- WebView fallback: no duplicate tray icons, `webbrowser.open` guarded, `on_show` works in browser-fallback mode
- `cleanup_runtime_files` now also sweeps `.cmd.jsonl`/`.result.jsonl`/`.ws`/`cookies-export-*.sqlite` (protecting live sidecars)

### Frontend (P0/P2/P3)
- **Context menu fixed** — all six actions were dead (id nulled before lookup)
- Attribute/href XSS hardening (`escapeAttr` on all id sinks, `safeUrl` scheme check), api() gains 401 reload + 30s timeout + per-method Content-Type
- Session detail panes stay expanded across 4s polling re-render
- Destructive actions (stop-all / batch-stop / runtime cleanup) require confirm; launch preflight uses structured hint codes instead of translated-text matching
- `deleteProfile` cleans `selectedProfiles` and reports errors; dead `cm-view-mode` key removed; new i18n keys (continueLaunch, confirms, sessionExpired, …)

### Frozen GUI native window (post-audit follow-up)
- **Fixed**: native WebView2 window now works from non-ASCII and network-mapped install paths, not just ASCII local disks
- Root causes were twofold: clr_loader's netfx host mangles non-ASCII assembly paths (ANSI decode of utf-8 bytes), and network drives (IP UNC → Internet zone) trip .NET CAS on `Assembly.LoadFrom`
- `desktop._prepare_frozen_dotnet()` stages pythonnet runtime + `webview/lib` to `%TEMP%\FoxDesk\` (ASCII, local) and reroutes `pythonnet.__file__` / `webview.util.interop_dll_path`; same-drive ASCII installs bypass staging entirely
- Verified: `MainWindowTitle=FoxDesk 1.4.0` with 5 WebView2 child processes from both `Z:\指纹浏览器` (Chinese + mapped network drive) and `C:\temp` (ASCII local); graceful system-browser fallback retained for anything unexpected

### Worker parity / misc
- Camoufox errors no longer get chromium-specific install hints (humanizer gated on backend tag)
- CI: `--serve` smoke added (ping + index + foreign-Host 421 assertion); release body now describes dual-engine + browser install steps + no-guarantee note
- `build.bat` syncs VERSION into `installer.iss` (same as CI); residual `1.4.0-dev` strings cleaned
- New tests: `tests/test_security_hardening.py` (31 cases: traversal matrix, loopback Host, token enforcement, mirror validation, checksum refusal)

## 1.4.0 — 2026-07-15

Stable dual-engine release (Camoufox + Chromium/Patchright). Still **no cloud control**. Chromium is a local automation stack — **not** commercial anti-detect; **no** payment/signup/subscribe guarantee.

### Packaging / UX (this tag)
- Humanized Chromium install/launch errors; launch preflight; system install hints
- `foxdesk.spec` excludes host ML/IDE stacks (torch/jedi/…); collect pythonnet/clr_loader for WebView
- Desktop falls back to system browser + tray when frozen WebView/pythonnet fails
- Build notes: `docs/research/build-release-notes.md`; third-party: `docs/ThirdPartyNotices.md`
- Local portable ~394 MB; Setup ~70 MB (browser caches not bundled)

### Dual-engine base (Phase A)
- Profile field `engine`: `camoufox` | `chromium` (default camoufox)
- Optional `chromium_channel`: empty (bundled) | `chrome` | `msedge`
- `backend/chromium_worker.py` — Playwright persistent context, shared `.cmd.jsonl` / `.result.jsonl` control channel
- Single launch + **batch launch** route by per-profile engine
- Frozen `--worker` dispatches engine from runtime JSON (`desktop.py`)
- Chromium **rejects server mode** in Phase A; user_data path isolation warnings
- Soft `environment_risks` flag `engine_chromium_phase_a`
- UI: engine + channel selects; tags show engine; payment templates include Camoufox + experimental Chromium
- Headed smoke tool: `tools/smoke_phase_a_headed.py`

### Phase C (MVP closed on 1.4.0 — patch stack)
- `chromium_backend`: `auto` | `playwright` | `patchright` (auto prefers Patchright)
- Chromium worker resolves Patchright/Playwright at launch; batch/single write resolved backend
- UI: Chromium backend select; Checkout Chromium template uses `auto`
- B-static probe: `--backend` + `--require-webdriver-false` (Phase C gate)
- Deps: `playwright>=1.49`, `patchright>=1.49` in requirements; hiddenimports in foxdesk.spec
- Local A/B: patchright headed `webdriver=false`, stock playwright `webdriver=true` (not a payment guarantee)
- Headed worker smoke: `tools/smoke_phase_c_headed.py` → `_smoke_phase_c_summary.json`
- Packaging notes: `docs/research/phase-c-packaging.md` (Patchright Apache-2.0 metadata)
- Status: `docs/research/phase-c-status.md` (**MVP closed**)

### Phase D (started on 1.4.0 — R4 pre-research D0)
- Status board: `docs/research/phase-d-status.md`
- Gap matrix skeleton: `docs/research/phase-d-gap-matrix.md`
- Engineering backlog (no commercial install required): `docs/research/phase-d-engineering-backlog.md`
- Commercial references locked: **Multilogin** (primary), **GoLogin** (secondary) — direction only unless user runs compare
- Target scenario: normal **ChatGPT / Claude / Gemini** signup & subscription (own accounts)
- KPI: B-ai-signup / B-ai-subscribe in `docs/research/l3-kpi.md`
- No kernel coding yet; Internal KPI only — **no** signup/subscribe/payment or anti-detect SLA

### UX polish B → packaging A (1.4.0)
- Humanized Chromium install/launch errors (`humanize_chromium_launch_error`, worker hints)
- Launch preflight in UI: missing patchright/playwright, chrome channel mismatch, AI proxy soft hint
- System grid shows Chromium install command hint; channel option marks Chrome detected
- Session logs: backend/channel/AI notes; error-hint lines on worker failure
- validate_profile: chrome channel without Chrome is a hard error
- Packaging notes: `docs/research/build-release-notes.md`

### Productization (1.4.0 — stages 1–4 without Multilogin lab)
- Template **AI Workstation** (`ai-workstation`): Chromium + auto/patchright, fonts/media, warm-up checklist in notes
- Template create isolates `user_data` with engine suffix (`-chromium-` / `-camoufox-`)
- `/api/system` + diagnostics: playwright/patchright/chrome detection; profile engine summary in diagnostics
- Environment risks: AI-tag hints, chrome channel missing, honest no-guarantee copy (signup/subscribe)
- Chromium init: stronger UA-CH + mediaDevices hooks (config layer)
- UI system grid shows Chromium stack status; risk note covers signup/subscribe
- Docs: `docs/index.html` 1.4.0 install notes


### Phase B (1.4.0 — L2 config / commercial-style consistency)
- `consistency_policy`: `normal` | `strict` (strict promotes high `environment_risks` to launch errors)
- Chromium fingerprint fields: `user_agent`, `hardware_concurrency`, `device_memory`, `ua_ch_*`
- **Fonts**: `font_pack` (`auto`/`windows`/`macos`/`linux`) + `backend/fingerprint_presets.py`
- **Media**: `media_devices` empty/random applied on Chromium via `enumerateDevices` hook
- Chromium WebRTC disable flags (best-effort); `window.chrome` ensure; init-script WebGL/UA-CH
- Soft AutomationControlled flag (**`webdriver` may still be true** → Phase C)
- B-static matrix + probe: `docs/research/b-static-matrix.md`, `tools/bstatic_probe.py`
- UI: font pack + extended fingerprint form; Checkout Chromium template includes font/media
- Status: `docs/research/phase-b-status.md`


## 1.3.2 — 2026-07-14

Ops polish on 1.3.1 (still **no cloud control**).

### Fixes
- Session log download accepts **GET and POST** (UI was GET; older POST clients still work)
- Log download request now sends `X-FoxDesk-Token`

### UI wiring
- **Batch stop** selected running sessions (`POST /api/sessions/batch-stop`)
- Proxy **health-status** hint (last run, interval, auto-check on/off)

### Session control
- Browser-mode **screenshot** (PNG base64, size-capped) + **evaluate** (bounded expression)
- Worker rejects host-escape-ish evaluate tokens; expression max 1500 chars

### Environment / payment readiness
- Launch + fingerprint-check return soft **environment_risks** (proxy/geoip/WebRTC/headless, etc.)
- New **Checkout / Payment** profile template (visible, persistent, geoip, WebRTC off; no pass guarantee)
- UI shows risks on fingerprint check and high-risk toast snippet on launch

### Docs
- `docs/index.html` brought in line with 1.3.x (launcher, data dir, API surface)
- CHANGELOG 1.1.0 known-limitations note corrected for later DPAPI / FoxDesk data dir


## 1.3.1 — 2026-07-14

Follow-up polish on 1.3.0 (still **no cloud control**).

### Backup
- Password-encrypted `.fdk` backups (PBKDF2 + encrypt-then-MAC, stdlib-only)
- **Restore** API + UI (with pre-restore snapshot; legacy 1.3.0 zip still readable)
- Backup list under System panel

### Server mode
- Stronger `ws_endpoint` scraping (labels, bare host:port fallback, incomplete buffer scan)
- Sidecar `.ws` file + session **refresh endpoint** API/button
- Server-mode worker commands: `ping` / `endpoint` / `stop`

### Ops / docs
- CI runs `pytest` (plugin autoload disabled for clean env)
- Release notes data dir text: `%APPDATA%\FoxDesk` (+ legacy migrate)
- Docs alignment for launcher / data dir naming


## 1.3.0 — 2026-07-14

Local-only control plane improvements (still **no cloud control**).

### Session control
- Live **navigate** + **fingerprint probe** for browser-mode sessions via worker command channel (`.cmd.jsonl` / `.result.jsonl`)
- Server mode stdout tee to capture **ws_endpoint** when Camoufox prints it
- **Max concurrent sessions** (default 8) and **idle auto-stop** (minutes, 0=off)
- Session resource hint API (`/api/system/resources`)

### Proxy pool
- Background **proxy health scheduler** (interval + enable in settings)
- Assign modes: **sticky** | **round_robin** | **random_healthy**
- One-click “check now” in UI

### Data & ops
- Local **backup zip** under `data_dir/backups` (password integrity stamp; not strong encryption)
- Activity log atomic writes
- Extra profile templates (social / research / mobile window)
- Launcher rename: `Start-FoxDesk.bat` / `.ps1` (legacy names forward)
- Unit tests for settings, session control, SHA256SUMS, navigate URL validation

### UI
- Settings: sessions / idle / proxy mode & interval
- Sessions: navigate, probe, idle display, fingerprint report
- Proxies: health-now button

## 1.2.0 — 2026-07-14

Local-only quality release (no cloud control).

### Updates
- Default update mirror: **ghproxy** (with multi-prefix failover + official fallback)
- Optional **GitHub Token** via UI / `FOXDESK_GITHUB_TOKEN` / `GITHUB_TOKEN` (never committed)
- Token is stored encrypted at rest (Windows DPAPI)

### Security & data
- Proxy passwords encrypted at rest (DPAPI on Windows)
- Atomic JSON writes for profiles / proxies / settings / channels
- Data directory prefers `%APPDATA%\FoxDesk` with auto-migration from `CamoufoxManager`

### Ops
- System → update settings panel
- One-click **diagnostics export** (redacted) under `data_dir/logs`


## 1.1.1 — 2026-07-14

Hotfix: GitHub update check no longer fails hard on API rate limit (HTTP 403).

- Fall back to github.com web JSON + releases.atom when `api.github.com` is rate-limited
- Short in-process check cache + quieter auto-check interval
- Clearer Chinese error when the API quota is exhausted


## 1.1.0 — 2026-07-14 (Stable)

First stable release after the 1.1.0-beta series.

### Highlights
- Guided first-run setup (auto install/fetch Camoufox in frozen builds)
- In-app update check + one-click Windows installer update with **SHA256** verification when `SHA256SUMS` is present
- Proxy pool, templates, system tray, session error UX
- Local API protection via per-process `X-FoxDesk-Token` (injected into the UI shell)
- Default install path: `%LOCALAPPDATA%\Programs\FoxDesk` (no admin required for uninstall)

### Security / packaging
- Bundle `camoufox` + `apify_fingerprint_datapoints` data files in PyInstaller build
- CI smoke checks for bundled packages and datapoint zips
- Uninstaller can optionally remove `%APPDATA%\CamoufoxManager`

### Known limitations (historical at 1.1.0; superseded later)
- Local API has no multi-user auth model (token only protects casual local abuse) — **still true**
- ~~Proxy credentials stored in local JSON in clear text~~ → **1.2+**: sealed with Windows DPAPI / local obfuscation
- Server mode may not surface a real `ws_endpoint` for all Camoufox versions — **still true** (1.3.1+ refresh endpoint helps)
- ~~Data directory still uses historical name `CamoufoxManager`~~ → **1.2+**: `%APPDATA%\FoxDesk` with auto-migration

## 1.1.0-beta.6
- Fix missing fingerprint datapoints in frozen bundle
- Cleaner uninstall + admin purge helpers

## 1.1.0-beta.5
- In-process Camoufox path/fetch for frozen setup
- Localized setup step status

## 1.1.0-beta.4
- In-app update manager (check/download/install)

## 1.1.0-beta.3
- Guided first-run wizard auto setup

## 1.1.0-beta.2
- Proxy pool, tray, templates, session UX, health/cleanup

## 1.1.0-beta.1
- Fingerprint/worker fixes, frozen worker, CI installer pipeline
