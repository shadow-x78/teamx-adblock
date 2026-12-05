<div align="center">

# Installation Guide - TeamX - AdBlock

[![Version](https://img.shields.io/badge/version-1.7.1-2563eb?style=for-the-badge&logo=semver)](../CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](../LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Firefox%20%7C%20Brave%20%7C%20Edge%20%7C%20Titanium%20%7C%20Orion-9333ea?style=for-the-badge&logo=googlechrome)

</div>

---

## Language

<a href="INSTALLATION.md">🇬🇧 English</a> · <a href="INSTALLATION_AR.md">🇸🇦 العربية</a>

---

## Table of Contents

- [Overview](#overview)
- [Chromium Browsers (Chrome, Brave, Edge, Opera)](#chromium-browsers)
- [Android Devices (Titanium Browser)](#android-titanium)
- [iPhone and iPad (Orion by Kagi)](#ios-orion)
- [Mozilla Firefox](#mozilla-firefox)
- [Load Unpacked Source](#load-unpacked)
- [Browser Compatibility Matrix](#browser-compatibility)

---

<a id="overview"></a>
## Overview

You can install **TeamX - AdBlock** across all modern Chromium and Gecko (Firefox) browsers using pre-packaged extension binaries or from source.

---

<a id="chromium-browsers"></a>
## Chromium Browsers (Chrome, Brave, Edge, Opera)

1. Download [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) from [Releases](https://github.com/shadow-x78/teamx-adblock/releases).
2. Open `chrome://extensions/` (or `edge://extensions/`, `brave://extensions/`).
3. Enable **Developer mode** toggle in the top-right corner.
4. Drag and drop `TeamX-AdBlock.crx` into the extensions page.
5. Confirm installation.

> [!NOTE]
> CRX installations receive automatic silent background updates directly from GitHub.

---

<a id="android-titanium"></a>
## Android Devices (Titanium Browser)

Stock Chrome on Android cannot load extensions. **Titanium Browser** is an open-source Chromium build on the current engine that installs local `.crx` files and unpacked extensions:

1. Install **Titanium Browser** from the [Google Play Store](https://play.google.com/store/apps/details?id=io.github.jqssun.helium) or sideload the APK from [GitHub Releases](https://github.com/jqssun/android-titanium-browser/releases/latest).
2. Download [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) to your device.
3. Open the **⋮** menu → **Extensions** → **Titanium** → **Options** → **Extension marketplaces** → **Install from file**.
4. Select `TeamX-AdBlock.crx` from your Downloads folder and confirm.
5. Open `fareeqx.com` and verify the extension is enabled under **Manage extensions**.

If the file install is unavailable in your build, extract the `.crx` to a folder, open `chrome://extensions`, enable **Developer mode**, tap **Load unpacked**, and select the extracted folder.

> [!NOTE]
> Google Play and GitHub builds update seamlessly between each other. The Play listing still uses the old `io.github.jqssun.helium` package ID.

---

<a id="ios-orion"></a>
## iPhone and iPad (Orion by Kagi)

iOS and iPadOS cannot run Chromium extensions. **Orion by Kagi** implements the WebExtensions API on WebKit, so the extension installs from a packaged `.zip` file:

1. Install **Orion Browser** from the [App Store](https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200).
2. Download [`TeamX-AdBlock.zip`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.zip) on the device.
3. In Orion, tap **•••** → **Settings** → **Extensions** and enable **Chrome extensions**.
4. Tap **•••** → **Extensions** → **+** and install the extension from the downloaded `.zip` file.
5. Open `fareeqx.com` and confirm the extension is enabled.

> [!NOTE]
> Orion's extension support is in beta. Apple does not expose Chromium's extension engine to third-party browsers, so APIs outside the WebExtensions subset may be unavailable.

---

<a id="mozilla-firefox"></a>
## Mozilla Firefox

### Option A: Temporary Add-on (Standard Firefox)
1. Download [`TeamX-AdBlock.xpi`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.xpi) or clone the repository.
2. In Firefox address bar, navigate to:
   ```text
   about:debugging#/runtime/this-firefox
   ```
3. Click **Load Temporary Add-on...**.
4. Select `manifest.json` from the repository folder (or the downloaded `.xpi` file).
5. The extension activates immediately.

### Option B: Permanent Installation (Firefox Developer Edition / Nightly)
1. Open `about:config` and set `xpinstall.signatures.required` to `false`.
2. Drag and drop `TeamX-AdBlock.xpi` into any Firefox tab and click **Add**.

---

<a id="load-unpacked"></a>
## Load Unpacked Source (For Developers)

```bash
git clone https://github.com/shadow-x78/teamx-adblock.git
```
- **Chrome / Brave / Edge:** In `chrome://extensions/`, click **Load unpacked** and select `teamx-adblock`.
- **Firefox:** In `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and select `teamx-adblock/manifest.json`.

---

<a id="browser-compatibility"></a>
## Browser Compatibility Matrix

| Browser | Supported Engine | Auto-Updates | Package Format |
| :--- | :---: | :---: | :---: |
| **Google Chrome** | Chromium 111+ | ✅ Omaha Protocol | `.crx` |
| **Brave Browser** | Chromium 111+ | ✅ Supported | `.crx` |
| **Microsoft Edge** | Chromium 111+ | ✅ Supported | `.crx` |
| **Mozilla Firefox** | Gecko 140+ | ✅ WebExtensions | `.xpi` |
| **Opera / Vivaldi** | Chromium 111+ | ✅ Supported | `.crx` |
| **Titanium Browser (Android)** | Chromium (current) | ✅ Supported | `.crx` / `.zip` |
| **Orion by Kagi (iOS/iPadOS)** | WebKit / WebExtensions | ⚠️ Manual (beta) | `.zip` |

---

<div align="center">

Built by <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[Changelog](../CHANGELOG.md) ·
[Security](../SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
