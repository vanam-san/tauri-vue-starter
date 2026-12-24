# Troubleshooting

Common problems when you run, build or release the template. Commands are in the
[development guide](development.md).

## In the app

### Data looks reset, or a save failed

Open Settings → Database. It shows whether SQLite or the local storage fallback is in use, and any
storage error.

### "Something went wrong"

The full error is in the log. In the app, open the log viewer in Settings → Developer. In a browser,
open the developer console.

### "This section failed to load"

The page failed while rendering; the rest of the app keeps working. "Try again" reloads the page.
Check the log for the cause.

### The app reloaded by itself

A file was missing, usually because an update left stale files. The app reloads at most once per
version and shows an error if that doesn't help.

### No tray icon on Linux

Your desktop may not support tray icons (StatusNotifier or AppIndicator). The app still runs; use the
window controls.

## Development

### The dev server doesn't reload in Docker

Start it with `-Ports`. File polling is turned on by `VITE_USE_POLLING`, which `compose.yaml` sets.

### TypeScript 7 appears after `bun update`

Keep `typescript` on `~6.0`. vue-tsc and typescript-eslint don't support the version 7 compiler.

### `a11y:check` fails after a design change

The output names the rule and the element; details are in `test-results/a11y-report.json`. For
colours, the unit test "colour tokens meet WCAG AA" shows which pair fails.

### `version:patch` refuses to run

Read the `FAIL` line. Usually `[Unreleased]` in `CHANGELOG.md` is empty, or the version files disagree
(`bun run release:check` shows which).

## Android

### A debug APK won't install: "signatures do not match"

The installed copy was signed with another debug key. Remove it first:

```bash
adb uninstall dev.uitemplate.tauri.debug
```

- **APKs from CI** get a new key on every run unless the `ANDROID_DEBUG_KEYSTORE_BASE64` secret is set
  (see [Releases](development.md#releases)).
- **Local APKs** use the key in the `android-home` Docker volume, so deleting the volume changes it.

### "Received status code 429: Too Many Requests"

Maven Central limited the runner, and Gradle's retries weren't enough. Re-run the failed job. Runs on
`master` save a cache, so later runs download far less.

### The Gradle wrapper fails with "Connect timed out"

Java tries only the first address it finds, which some networks can't reach. Download
`gradle-<version>-bin.zip` with curl, check it against the published `.sha256`, and put it in
`/root/.gradle/wrapper/dists/…/<hash>/` in the `gradle-cache` volume.

### The emulator stays "offline" in Docker

If its log says `Unable to connect character device modem`, the container has no IPv6. Start it with
`--sysctl net.ipv6.conf.all.disable_ipv6=0 --sysctl net.ipv6.conf.lo.disable_ipv6=0`. The first boot
takes several minutes.

### Which JDK to use

Temurin JDK 25, the current LTS. Tauri CLI 2.13.1 warns that Java 27 is too new. To change it, update
the `JDK_*` values in `docker/android.Dockerfile` and `JAVA_VERSION` in `android-build.yml` together; a
test checks that they match.
