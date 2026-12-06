<div align="center">

# Auto-Updates - TeamX - AdBlock

[![Version](https://img.shields.io/badge/version-1.8.0-2563eb?style=for-the-badge&logo=semver)](../CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](../LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Chromium-9333ea?style=for-the-badge&logo=googlechrome)

</div>

---

## Language

<a href="AUTO_UPDATE.md">🇬🇧 English</a> · <a href="AUTO_UPDATE_AR.md">🇸🇦 العربية</a>

---

## Table of Contents

- [Overview](#overview)
- [How Auto-Updates Work](#how-auto-updates-work)
- [Extension ID & Key Consistency](#extension-id)
- [Configuration Files](#configuration-files)
- [Release Process](#release-process)

---

<a id="overview"></a>
## Overview

Chrome extensions distributed outside the Chrome Web Store can update automatically using Google's **Autoupdate Protocol** (Omaha update protocol).

---

<a id="how-auto-updates-work"></a>
## How Auto-Updates Work

```mermaid
sequenceDiagram
    participant UserChrome as User's Chrome Browser
    participant GitHubRaw as GitHub updates.xml
    participant GitHubRelease as GitHub Releases (.crx)

    Note over UserChrome: Background periodic check (every ~5 hours or on browser launch)
    UserChrome->>GitHubRaw: GET https://raw.githubusercontent.com/.../updates.xml
    GitHubRaw-->>UserChrome: 200 OK with latest version info
    alt If newer version available
        UserChrome->>GitHubRelease: GET https://github.com/.../TeamX-AdBlock.crx
        GitHubRelease-->>UserChrome: Downloads signed .crx
        Note over UserChrome: Silently validates signature & replaces extension in background
        UserChrome->>UserChrome: Extension updated automatically (Zero user action needed!)
    else If version is current
        Note over UserChrome: No action needed
    end
```

---

<a id="extension-id"></a>
## Extension ID & Key Consistency

In Chromium browsers, an extension's ID is deterministically computed from the public key matching its private key (`.pem`):

- **Private Key**: `TeamX-AdsBlock.pem` (kept securely by author, never committed to git)
- **Extension ID**: `cnefeiflkeegmadihlfffchlmnmfedmd`

> [!IMPORTANT]
> To allow automatic updates, every new version of `TeamX-AdBlock.crx` MUST be signed with the **same** private key (`TeamX-AdsBlock.pem`).

---

<a id="configuration-files"></a>
## Configuration Files

### In `manifest.json`:
```json
"update_url": "https://raw.githubusercontent.com/shadow-x78/teamx-adblock/main/updates.xml"
```
Chromium reads the root `update_url` key and expects the Omaha XML document in `updates.xml`.

Firefox does not consume the Omaha format. Its own update channel needs a JSON manifest served over HTTPS and a Mozilla-signed XPI. This repository publishes an unsigned XPI for manual loading, so no `browser_specific_settings.gecko.update_url` is declared; a self-distributed Firefox build cannot auto-update without AMO signing.

### In `updates.xml`:
```xml
<?xml version='1.0' encoding='UTF-8'?>
<gupdate xmlns='http://www.google.com/update2/response' protocol='2.0'>
  <app appid='cnefeiflkeegmadihlfffchlmnmfedmd'>
    <updatecheck codebase='https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx' version='1.8.0' />
  </app>
</gupdate>
```

Self-hosted updates are a Linux Chrome feature. A CRX dropped into Chrome on Windows or macOS is not auto-updated by the browser; those platforms require the Chrome Web Store or enterprise policy. On Linux, Chrome checks the manifest `update_url` every few hours, downloads the newer CRX, and verifies that it is signed with the same key.

---

<a id="release-process"></a>
## Release Process

When deploying an update to all users:

1. Increment the `"version"` field in `manifest.json` (e.g. from `"1.8.0"` to `"1.9.0"`).
2. Increment the `version` attribute in `updates.xml` to match (`version='1.9.0'`).
3. Commit and push your changes to GitHub:
   ```bash
   git commit -m "teamx-adblock | v1.9.0 | release: update ad filter rules"
   ```
4. Pack the new `.crx` file:
   ```bash
   google-chrome --pack-extension=. --pack-extension-key=<path-outside-repo>/TeamX-AdsBlock.pem
   ```
5. Create a new GitHub Release with the tag `v1.9.0` and upload the generated `TeamX-AdBlock.crx`.

Once published, Chrome installations that honor the manifest `update_url` pull the update within hours without manual clicks. Firefox users must reload the new XPI manually.

---

<div align="center">

Built by <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[Changelog](../CHANGELOG.md) ·
[Security](../SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
