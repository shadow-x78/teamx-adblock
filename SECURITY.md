<div align="center">

# Security Policy - TeamX - AdBlock

[![Version](https://img.shields.io/badge/version-1.8.0-2563eb?style=for-the-badge&logo=semver)](CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Chromium-9333ea?style=for-the-badge&logo=googlechrome)

</div>

---

## Table of Contents

- [Supported Versions](#supported-versions)
- [Reporting a Vulnerability](#reporting)
- [Disclosure Policy](#disclosure)
- [Trust Boundaries](#trust-boundaries)

---

<a id="supported-versions"></a>
## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.8.x   | :white_check_mark: |
| 1.7.x   | :white_check_mark: |
| < 1.7.0 | :x: |

---

<a id="reporting"></a>
## Reporting a Vulnerability

If you discover a security vulnerability or ad popup interception bypass in **TeamX - AdBlock**, please report it responsibly:

- Open a private security advisory through GitHub: [Security Advisories](https://github.com/shadow-x78/teamx-adblock/security/advisories)
- Or contact the maintainer directly through GitHub.

Please include:
1. Steps to reproduce the bypass on `fareeqx.com`.
2. Browser version and environment details.
3. Any scripts or network payloads triggering the popup.

---

<a id="disclosure"></a>
## Disclosure Policy

- Security reports receive an initial response within 48 hours.
- A fix will be developed in a private branch, verified, and distributed via an automated patch release.
- Public disclosure occurs only after an update has been released to all users.

---

<a id="trust-boundaries"></a>
## Trust Boundaries

- **Execution Context:** The extension runs in `MAIN` world at `document_start` to intercept `window.open`. It does not store user data, transmit network telemetry, or inspect credentials.
- **Signing Key:** the CRX private key is never committed. It is ignored by name (`TeamX-AdsBlock.pem`) and by extension (`.pem`, `.key`, `.p12`, `.pfx`), CI reads it from the `CRX_PRIVATE_KEY` secret, and the release workflow fails if a key file becomes tracked. A local copy inside the working tree is ignored by git and must never be pushed.

- **Auto-Updates:** Chromium verifies every `.crx` update against the extension's public key; the extension ID `cnefeiflkeegmadihlfffchlmnmfedmd` is derived from that key, so a package signed with a different key is rejected. Self-hosted auto-updates apply to Linux Chrome installations that honor `update_url`. Firefox does not consume the Omaha manifest; the distributed XPI is unsigned, must be loaded manually, and has no `gecko.update_url` until an AMO-signed build exists.

---

<div align="center">

Built by <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[Changelog](CHANGELOG.md) ·
[Security](SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
