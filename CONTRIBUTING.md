<div align="center">

# Contributing to TeamX - AdBlock

[![Version](https://img.shields.io/badge/version-1.8.0-2563eb?style=for-the-badge&logo=semver)](CHANGELOG.md)
[![License](https://img.shields.io/badge/license-MIT-dc2626?style=for-the-badge)](LICENSE)
![Manifest](https://img.shields.io/badge/manifest-v3-16a34a?style=for-the-badge&logo=googlechrome)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Chromium-9333ea?style=for-the-badge&logo=googlechrome)

</div>

---

## Table of Contents

- [Contributing to TeamX - AdBlock](#contributing-to-teamx---adblock)
- [Day-to-Day Work](#day-to-day-work)
- [Release Process (maintainers)](#release-process-maintainers)
- [Verification Checklist](#verification-checklist)

---

Contributions to TeamX - AdBlock are welcome. Please note that this project is released with a [Contributor Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project you agree to abide by its terms.

<a id="day-to-day-work"></a>
## Day-to-Day Work

- **Branches:** `feature/`, `fix/`, `docs/`, `chore/` prefixes (e.g. `feature/block-new-redirect`), branched from `main`.
- **Commits:** `teamx-adblock | <type>: <description>` for work, `teamx-adblock | vX.Y.Z | <type>: <description>` when the change targets the current release line (both forms are used in history). Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
- **Style:** Pure, zero-dependency vanilla JavaScript. Every file header follows the TeamX - AdBlock style:

```javascript
// TeamX - AdBlock (MIT)
// https://github.com/shadow-x78/teamx-adblock
```

- **Pull requests:** from a fork, targeting `main`, with tests verified on `fareeqx.com`, a `CHANGELOG.md` entry, and clean commit logs.

<a id="release-process-maintainers"></a>
## Release Process (maintainers)

1. Bump version in `manifest.json` and `updates.xml`.
2. Update `CHANGELOG.md` with semantic version entry.
3. Pack the signed `.crx` bundle using the private signing key. The key lives **outside** the repository, is never committed, and CI reads it from the `CRX_PRIVATE_KEY` secret:
   ```bash
   google-chrome --pack-extension=. --pack-extension-key=<path-outside-repo>/TeamX-AdsBlock.pem
   ```
4. Commit as `teamx-adblock | vX.Y.Z | release: <summary>` and tag `vX.Y.Z`.
5. Create a GitHub Release with the tag and upload the built `TeamX-AdBlock.crx`, `TeamX-AdBlock.zip`, `TeamX-AdBlock.xpi`, and the matching `.sha256` files.

<a id="verification-checklist"></a>
## Verification Checklist

- [ ] `npm run lint` reports no errors.
- [ ] `node --test tests/*.test.js` passes (shared contract tests).
- [ ] Target domain scope strictly matches `fareeqx.com`.
- [ ] Injected at `document_start` in `MAIN` execution world.
- [ ] Known malicious ad popup domains (`goodpics.net`, `/go/3343952`) are fully suppressed.
- [ ] Safe `window.open` calls execute without side-effects.
- [ ] Icons and manifest syntax validate cleanly without browser console warnings.

---

<div align="center">

Built by <a href="https://github.com/shadow-x78">shadow-x78</a> ·
[Changelog](CHANGELOG.md) ·
[Security](SECURITY.md)

<sub>&copy; 2026 TeamX - AdBlock</sub>

</div>
