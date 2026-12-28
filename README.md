<div align="center">

<a href="https://github.com/shadow-x78/teamx-adblock">
  <img src="https://raw.githubusercontent.com/shadow-x78/teamx-adblock/main/assets/logo/teamx-adblock-banner.png" alt="TeamX - AdBlock banner" width="100%" />
</a>

# TeamX - AdBlock

Precision ad popup blocker engineered exclusively for FareeqX (`fareeqx.com`).

[![Version](https://img.shields.io/badge/version-1.9.0-2563eb?style=for-the-badge&logo=semver)](CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
[![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Firefox%20%7C%20Brave%20%7C%20Edge%20%7C%20Titanium%20%7C%20Orion-9333ea?style=for-the-badge&logo=googlechrome)](https://github.com/shadow-x78/teamx-adblock)
[![Auto--Update](https://img.shields.io/badge/auto--update-enabled-059669?style=for-the-badge&logo=githubactions)](docs/AUTO_UPDATE.md)

</div>

---

## Language

<a href="README.md">🇬🇧 English</a> · <a href="README_AR.md">🇸🇦 العربية</a>

---

## Table of Contents

- [Overview](#overview)
- [Comparison](#comparison)
- [Target Scope](#target-scope)
- [Features](#features)
- [Versions & Downloads](#versions)
- [Installation](#installation)
- [Automatic Background Updates](#automatic-background-updates)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

---

<a id="overview"></a>
## Overview

**TeamX - AdBlock** is an ultra-fast, zero-overhead browser extension (Manifest V3) purpose-built to eliminate all advertisements, banners, popunders, and redirect popups on `fareeqx.com`.

Unlike generic ad blockers that inject heavy DOM filter lists and trigger anti-adblock detection, **TeamX - AdBlock** combines declarative network-level request blocking, surgical DOM cosmetic elimination, and deep engine-level hooks in the page's original execution environment (`world: "MAIN"`) at `document_start`. It neutralizes ad runners like `aclib`, removes sticky `#fixedban` banners, blocks popunder scripts, and bypasses anti-adblock detection scripts with zero layout shifts.

---

<a id="comparison"></a>
## Comparison

| Capability | Generic Ad-blockers | Script Managers | **TeamX - AdBlock** |
| :--- | :---: | :---: | :---: |
| Execution context | ⚠️ Isolated world | ⚠️ Late userscript | ✅ **MAIN World** (`document_start`) |
| Intercept inline scripts & banners | ❌ Misses fast triggers | ⚠️ Timing dependent | ✅ **100% Guaranteed hook & proxy** |
| Anti-adblock evasion | ❌ Triggers warning modal | ⚠️ Breaks reader DOM | ✅ **Silent automated probe bypass** |
| Memory overhead | ~100-250 MB | ~30-60 MB | ✅ **< 1 MB (Zero overhead)** |
| Site responsiveness | Slows reader/DOM | Moderate impact | ✅ **Native instantaneous speed** |
| Browser support | Varies | Varies | ✅ **Chrome, Firefox & Android Universal** |
| Scoped strictly to site | ❌ Global rules | ⚠️ User-configured | ✅ **Domain-exclusive** |
| Automatic background updates | ⚠️ Extension store | ⚠️ Manual scripts | ✅ **Native Omaha protocol** |

---

<a id="target-scope"></a>
## Target Scope

The extension strictly activates on:
- `https://fareeqx.com/*`
- `https://*.fareeqx.com/*`

It actively terminates and neutralizes:
- **Popups & Redirects:** Intercepts `window.open` calls and click-hijacking listeners (`goodpics.net`, `/go/3343952`, ad campaigns).
- **Popunder Networks:** Disables Monetag / PropellerAds (`au.teethesmitsvah.com`, `blockadsnot.com`, `cnejpkmvsjvft.com`, `odpktokz.com`).
- **In-Page Banners:** Pre-emptively stubs `window.aclib` (`runBanner`, `runPop`, `runPush`), preventing ad scripts from spawning iframe slots.
- **Sticky Overlays:** Strips floating `#fixedban` containers and chapter banners (`.body-top-ads`, `.body-bottom-ads`, `.c-ads`).
- **Anti-AdBlock Detection:** Defuses BlockAdBlock probes and inline eval modal triggers seamlessly.

---

<a id="features"></a>
## Features

- ⚡ **Instant Execution:** Injected at `document_start` before page scripts initialize.
- 🛡️ **Multi-Layered Protection:** Combines Declarative Net Request rules (`rules.json`), cosmetic CSS (`rules.css`), and JavaScript hooks (`content.js`).
- 🛑 **Complete Ad Annihilation:** Zero in-page banners, zero floating bars, zero popunders, and zero click popups.
- 🦊 **Universal Compatibility:** Full native support for Chromium (Chrome, Brave, Edge, Titanium Browser), Gecko (Mozilla Firefox 140+), and iPhone/iPad through Orion by Kagi.
- 🔄 **Automated Updates on Linux:** Built-in Omaha protocol support lets Linux Chrome installations poll the manifest and install signed updates from GitHub without manual steps.
- 🧲 **Self-Updating Filters:** `remote-rules.json` is fetched every six hours and applied as dynamic DNR rules plus live selectors. External ad-script hosts found inside removed ad slots are captured automatically and blocked on the next pass.
- 🎨 **Authentic Brand Iconography:** Custom vector-crafted brand shield designed around the official FareeqX TeamX identity.
- 🪶 **Zero Dependencies:** Pure, clean, lightweight vanilla JavaScript without third-party libraries.

---

<a id="versions"></a>
## Versions & Downloads

| Platform | Browser | Package | Download |
| :--- | :--- | :---: | :--- |
| Windows / macOS / Linux | Chrome, Brave, Edge, Opera, Vivaldi | `.crx` | [TeamX-AdBlock.crx](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) |
| Windows / macOS / Linux | Mozilla Firefox | `.xpi` | [TeamX-AdBlock.xpi](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.xpi) |
| Android | Titanium Browser | `.crx` | [Titanium Browser](https://play.google.com/store/apps/details?id=io.github.jqssun.helium) · [Titanium APK](https://github.com/jqssun/android-titanium-browser/releases/latest) |
| iPhone / iPad | Orion by Kagi | `.zip` | [Orion on the App Store](https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200) · [TeamX-AdBlock.zip](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.zip) |

> [!NOTE]
> On Android, extensions are not supported by stock Chrome. **Titanium Browser** is an actively maintained, open-source Chromium build that installs local `.crx` files and loads unpacked extensions. iOS and iPadOS cannot run Chromium extensions, so iPhone support runs through **Orion by Kagi**, which loads WebExtensions on WebKit.

---

<a id="installation"></a>
## Installation

### For Google Chrome, Brave, and Edge
1. Download [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx) from Releases.
2. Open `chrome://extensions/` and enable **Developer mode**.
3. Drag and drop the `.crx` file onto the page to install.

### For Android (Titanium Browser)
1. Install **Titanium Browser** from the [Google Play Store](https://play.google.com/store/apps/details?id=io.github.jqssun.helium) or sideload the APK from [GitHub Releases](https://github.com/jqssun/android-titanium-browser/releases/latest).
2. Download [`TeamX-AdBlock.crx`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.crx).
3. Open the **⋮** menu → **Extensions** → **Titanium** → **Options** → **Extension marketplaces** → **Install from file**.
4. Select the downloaded `TeamX-AdBlock.crx` file and confirm.
5. Open `fareeqx.com` and verify the extension is enabled under **Manage extensions**.

### For iPhone and iPad (Orion by Kagi)
1. Install **Orion Browser** from the [App Store](https://apps.apple.com/us/app/orion-browser-by-kagi/id1484498200).
2. Download [`TeamX-AdBlock.zip`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.zip) on the device.
3. In Orion, tap **•••** → **Settings** → **Extensions** and enable **Chrome extensions**.
4. Tap **•••** → **Extensions** → **+** and install the extension from the downloaded `.zip` file.
5. Open `fareeqx.com` and confirm the extension is enabled.

> [!NOTE]
> Safari and Chrome on iOS cannot load extensions. Orion implements the WebExtensions API on WebKit, so support is beta and some desktop APIs may be unavailable.

### For Mozilla Firefox
1. Download [`TeamX-AdBlock.xpi`](https://github.com/shadow-x78/teamx-adblock/releases/latest/download/TeamX-AdBlock.xpi) from Releases.
2. Navigate to `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...** and select the `.xpi` file (or `manifest.json`).

Read detailed steps in the [Installation Guide](docs/INSTALLATION.md).

---

<a id="automatic-background-updates"></a>
## Automatic Background Updates

This extension integrates Google's official **Autoupdate Protocol**:

- **Manifest Declaration:** Points to the repository's [`updates.xml`](updates.xml).
- **Silent Background Checks:** Chrome on Linux, where self-hosted extensions are supported, polls the manifest every few hours.
- **Signed Upgrades:** Chrome downloads the newer signed `.crx`, verifies its signature against the installed key, and installs it without user interaction. Windows and macOS do not auto-update a manually installed CRX.

For architectural and release details, read the [Auto-Update Documentation](docs/AUTO_UPDATE.md).

---

<a id="architecture"></a>
## Architecture

```mermaid
flowchart TD
    A[Browser navigates to fareeqx.com] --> B[Chrome loads content.js at document_start]
    B --> C[Execution World: MAIN]
    C --> D[Wrap window.open in Proxy / Hook]
    D --> E{Script calls window.open}
    E -->|URL contains goodpics.net or /go/3343952| F[Suppress popup & return null]
    E -->|Normal URL / Safe navigation| G[Pass to original window.open]
```

Read full technical breakdown in [ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

<a id="project-structure"></a>
## Project Structure

```text
teamx-adblock/
├── .github/
│   └── workflows/
│       └── release.yml          # Automated CI/CD release & CRX builder
├── assets/
│   ├── logo/
│   │   ├── teamx-adblock-banner.png     # English banner asset
│   │   ├── teamx-adblock-banner-ar.png  # Arabic banner asset
│   │   └── teamx-adblock-logo.png       # Master brand logo
├── docs/
│   ├── ARCHITECTURE.md          # Technical design & hook lifecycle
│   ├── ARCHITECTURE_AR.md       # Arabic technical design
│   ├── AUTO_UPDATE.md           # Omaha protocol & auto-update pipeline
│   ├── AUTO_UPDATE_AR.md        # Arabic auto-update guide
│   ├── INSTALLATION.md          # Step-by-step installation instructions
│   └── INSTALLATION_AR.md       # Arabic installation instructions
├── icons/
│   ├── icon16.png               # Browser toolbar & favicon size
│   ├── icon32.png               # Retina resolution display
│   ├── icon48.png               # Extension manager view
│   ├── icon128.png              # High-res store & install display
│   └── icon512.png              # Master high-resolution asset
├── shared.js                    # Shared contract: attributes, storage keys, patterns
├── bridge.js                    # Isolated-world bridge: state sync & blocked counter
├── content.js                   # Interception logic (MAIN execution world)
├── background.js                # Service worker: enables the action on the site only
├── popup.html                   # Toolbar panel markup
├── popup.css                    # Toolbar panel styling
├── popup.js                     # Toolbar panel logic: switch, counter, language
├── rules.css                    # Cosmetic ad hiding & layout collapse
├── rules.json                   # Declarative Net Request blocking rules
├── remote-rules.json            # Auto-synced filter feed (domains, selectors, patterns)
├── tests/
│   └── contract.test.js         # Zero-dependency contract tests (node:test)
├── manifest.json                # Manifest V3 extension configuration
├── updates.xml                  # Chrome Autoupdate protocol manifest
├── CHANGELOG.md                 # Semantic versioning release log
├── CODE_OF_CONDUCT.md           # Contributor Covenant code of conduct
├── CONTRIBUTING.md              # Guidelines for contributors
├── LICENSE                      # MIT License
├── README.md                    # English documentation
├── README_AR.md                 # Arabic documentation
└── SECURITY.md                  # Security and vulnerability reporting
```

---

<a id="documentation"></a>
## Documentation

| Document | Description |
| :--- | :--- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) ([العربية](docs/ARCHITECTURE_AR.md)) | Technical execution flow, MAIN world mechanics, and popup interception |
| [AUTO_UPDATE.md](docs/AUTO_UPDATE.md) ([العربية](docs/AUTO_UPDATE_AR.md)) | Google Omaha autoupdate protocol, cryptographic signing, and release workflow |
| [INSTALLATION.md](docs/INSTALLATION.md) ([العربية](docs/INSTALLATION_AR.md)) | Multi-browser installation steps and verification procedures |

---

<a id="contributing"></a>
## Contributing

1. Fork the repository and create your branch (`feature/xyz`, `fix/xyz`).
2. Maintain strict zero-dependency vanilla JavaScript standards.
3. Commit as `teamx-adblock | <type>: <description>` (e.g. `teamx-adblock | feat: add rule`).
4. Test compatibility directly against `fareeqx.com`.
5. Submit a Pull Request.

Please review our [Contributing Guidelines](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md).

---

<a id="license"></a>
## License

Distributed under the [MIT License](LICENSE).

---

<div align="center">

Built by <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[Changelog](CHANGELOG.md) ·
[Security](SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
