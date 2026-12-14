# Release specification

## 8. Platform Support

The project must target:

### Windows

Generate:

- MSI installer.
- NSIS EXE installer.

### macOS

Generate:

- DMG.
- APP bundle where appropriate.

Support both Apple Silicon and Intel builds where the CI environment permits.

### Linux

Generate:

- AppImage.
- DEB.
- RPM.

### Android

Generate:

- APK.
- AAB.

Support Android arm64 as a primary target.

Configure Android icons, application identifiers, permissions, and signing.

Provide a debug APK for development and a signed release APK for distribution.

Keep signing secrets outside source control.

## 9. CRITICAL: VERSIONED RELEASE INSTALLERS

This requirement is mandatory.

Every distributed installer and package must include the application version in its filename.

Never publish generic filenames such as:

- setup.exe
- installer.exe
- application.apk
- release.dmg
- app.AppImage

Use a single source of truth for the application version.

Maintain version information in a root VERSION file or an equivalent centralized version configuration.

Synchronize it with:

- package.json
- src-tauri/tauri.conf.json
- Cargo.toml
- Android versionCode and versionName
- macOS bundle version
- Linux package version

Example initial version:

1.0.0

Example versioned release artifacts:

Windows:

- Tauri-Vue-UI-Lab_1.0.0_x64-setup.exe
- Tauri-Vue-UI-Lab_1.0.0_x64.msi

macOS:

- Tauri-Vue-UI-Lab_1.0.0_aarch64.dmg
- Tauri-Vue-UI-Lab_1.0.0_x64.dmg

Linux:

- Tauri-Vue-UI-Lab_1.0.0_amd64.AppImage
- Tauri-Vue-UI-Lab_1.0.0_amd64.deb
- Tauri-Vue-UI-Lab_1.0.0_x86_64.rpm

Android:

- Tauri-Vue-UI-Lab_1.0.0_arm64-v8a.apk
- Tauri-Vue-UI-Lab_1.0.0_universal.apk
- Tauri-Vue-UI-Lab_1.0.0.aab

The filenames are examples. Ensure they accurately reflect the actual architecture and package contents.

### Version management

Implement a version management script.

Commands should include:

- bun run version:show
- bun run version:patch
- bun run version:minor
- bun run version:major

The scripts must:

1. Read the current version.
2. Increment the correct semantic version component.
3. Synchronize all version files.
4. Update Android versionCode appropriately.
5. Update the changelog when practical.
6. Ensure future installers use the updated version.
7. Never silently overwrite an existing release.

Use semantic versioning.

Examples:

1.0.0 -> 1.0.1 (patch) 1.0.0 -> 1.1.0 (minor) 1.0.0 -> 2.0.0 (major)

Android versionCode must always increase with each Android release.

## 10. GitHub Actions Release Automation

Create CI workflows.

### Continuous integration

On pull requests and pushes:

- Install dependencies.
- Run TypeScript checks.
- Run ESLint.
- Run tests.
- Build Vue frontend.
- Check Rust formatting.
- Run Clippy.
- Build Tauri where the runner supports it.

### Release workflow

When a version tag is pushed:

Example:

v1.0.0

Automatically:

1. Validate the tag against the project version.
2. Build Windows installers.
3. Build macOS packages.
4. Build Linux packages.
5. Build Android APK and AAB.
6. Rename outputs using the versioned naming convention.
7. Generate SHA256 checksums.
8. Generate a release manifest.
9. Upload all artifacts.
10. Create a GitHub Release.
11. Attach every generated installer.
12. Include the changelog.

Use a versioned Git tag.

Do not upload an artifact under a misleading platform or architecture name.

If a target fails, report the failure rather than publishing a fake or empty artifact.

Use GitHub Actions secrets for signing credentials.

### Release manifest

Include a JSON manifest similar to:

{ "application": "Tauri Vue UI Lab", "version": "1.0.0", "releaseDate": "ISO-8601", "artifacts": [ { "platform": "windows", "architecture": "x64", "format": "exe", "filename": "Tauri-Vue-UI-Lab_1.0.0_x64-setup.exe", "sha256": "..." } ] }

Populate this manifest from actual generated artifacts.

Do not invent checksums.


## Release gates

Use Bun for all project JavaScript commands and frozen dependency installation. Validate tag, VERSION, package.json, Tauri and Cargo versions before building. Check Android versionCode against prior releases. Collect only real outputs; verify package metadata and signatures where applicable. Fail the public release gate if a required target fails. Keep debug artifacts clearly distinguished from signed distribution builds. Do not overwrite an existing release. Publish only after owner authorization.
