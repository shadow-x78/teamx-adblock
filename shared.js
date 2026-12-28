// TeamX - AdBlock (MIT)
// https://github.com/shadow-x78/teamx-adblock

const TeamXContract = (() => {
  "use strict";

  const attrs = Object.freeze({
    enabled: "data-teamx-enabled",
    blocked: "data-teamx-blocked",
    contract: "data-teamx-contract"
  });

  const stateValues = Object.freeze({ on: "1", off: "0" });

  const messages = Object.freeze({
    count: "teamx:count",
    learn: "teamx:learn"
  });

  const storage = Object.freeze({
    keys: Object.freeze({
      enabled: "enabled",
      lang: "lang",
      filters: "remoteFilters",
      learned: "learnedDomains"
    }),
    defaults: Object.freeze({
      enabled: true,
      lang: "ar"
    })
  });

  const noticeMarkers = Object.freeze([
    "يبدو أنك تستخدم مانع الإعلانات",
    "لقد فهمت، لقد عطلت مانع الإعلانات",
    "blockadblock"
  ]);

  const probe = Object.freeze({
    width: 468,
    height: 60,
    styleNeedles: Object.freeze(["468px", "60px"])
  });

  const overlay = Object.freeze({
    idPattern: /babasbmsgx/i,
    minZIndex: 1000,
    minWidthRatio: 0.5,
    minHeightRatio: 0.3,
    contentSelector:
      "img[src*='uploads'], .manga-chapter-img, .image_list, .reading-content"
  });

  const timing = Object.freeze({
    stateDeadlineMs: 150,
    fakeImageDelayMs: 10
  });

  const adSelectors = Object.freeze([
    "#fixedban",
    "div[id*='fixedban']",
    "a[onclick*='fixedban']",
    ".body-top-ads",
    ".body-bottom-ads",
    ".c-ads",
    "div[class*='body-top-ads']",
    "div[class*='body-bottom-ads']",
    "iframe[src*='acscdn']",
    "iframe[src*='teethesmitsvah']",
    "iframe[src*='goodpics']",
    "iframe[src*='blockadsnot']",
    "iframe[src*='cnejpkmvsjvft']",
    "iframe[src*='odpktokz']",
    "script[src*='acscdn']",
    "script[src*='teethesmitsvah']",
    "script[src*='hdbtop']",
    "script[src*='uuidksinc']",
    "iframe[src*='hdbtop']",
    "iframe[src*='uuidksinc']",
    "script[id='aclib']",
    ".ofryqs457658",
    "[class*='ofryqs']"
  ]);

  const probeHostPattern =
    /doubleclick|googlesyndication|pagead2|google_ad|ads\.twitter|advertising\.yahoo|ads\.yahoo|adn\.ebay|ad\.mail\.ru|juicyads|adcash|propeller|monetag|adsterra|popads|goodpics|acscdn|hdbtop|uuidksinc/i;

  const listenerPattern =
    /goodpics\.net|\/go\/3343952|lastOpened|intervalSeconds|teethesmitsvah|uuidksinc/i;

  const siteHost = "fareeqx.com";

  const coerceEnabled = (value) => value !== false;

  const hostPattern = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

  const sanitizeDomains = (value, limit = 200) => {
    const out = [];
    const seen = new Set();
    if (!Array.isArray(value)) return out;
    for (const item of value) {
      if (typeof item !== "string") continue;
      const host = item.trim().toLowerCase().replace(/^\*\./, "").replace(/^\./, "");
      if (!hostPattern.test(host)) continue;
      if (host === siteHost || host.endsWith("." + siteHost)) continue;
      if (seen.has(host)) continue;
      seen.add(host);
      out.push(host);
      if (out.length >= limit) break;
    }
    return out;
  };

  const sanitizeSelectors = (value, limit = 120) => {
    const out = [];
    const seen = new Set();
    if (!Array.isArray(value)) return out;
    for (const item of value) {
      if (typeof item !== "string") continue;
      const selector = item.trim();
      if (!selector || selector.length > 200 || /[\r\n]/.test(selector)) continue;
      if (seen.has(selector)) continue;
      seen.add(selector);
      out.push(selector);
      if (out.length >= limit) break;
    }
    return out;
  };

  const sanitizeRegexSource = (value) => {
    if (typeof value !== "string") return "";
    const source = value.trim();
    if (!source || source.length > 300) return "";
    try {
      new RegExp(source, "i");
    } catch (_) {
      return "";
    }
    return source;
  };

  const normalizeRemote = (raw) => {
    const source = raw && typeof raw === "object" ? raw : {};
    return Object.freeze({
      version: typeof source.version === "string" ? source.version.slice(0, 40) : "",
      blockedDomains: Object.freeze(sanitizeDomains(source.blockedDomains)),
      adSelectors: Object.freeze(sanitizeSelectors(source.adSelectors)),
      noticeMarkers: Object.freeze(
        Array.isArray(source.noticeMarkers)
          ? source.noticeMarkers.filter((m) => typeof m === "string" && m.length > 1 && m.length < 200).slice(0, 40)
          : []
      ),
      probeHostPattern: sanitizeRegexSource(source.probeHostPattern),
      listenerPattern: sanitizeRegexSource(source.listenerPattern)
    });
  };

  const appendPattern = (base, extra) => (extra ? `${base}|(?:${extra})` : base);

  const mergedHandoff = (base, remote) => {
    const extra = normalizeRemote(remote);
    return {
      ...base,
      adSelectors: [
        ...base.adSelectors,
        ...extra.adSelectors.filter((selector) => !base.adSelectors.includes(selector))
      ],
      noticeMarkers: [
        ...base.noticeMarkers,
        ...extra.noticeMarkers.filter((marker) => !base.noticeMarkers.includes(marker))
      ],
      probeHostPattern: appendPattern(base.probeHostPattern, extra.probeHostPattern),
      listenerPattern: appendPattern(base.listenerPattern, extra.listenerPattern)
    };
  };

  const handoff = () =>
    Object.freeze({
      attrs,
      stateValues,
      messages,
      noticeMarkers,
      probe,
      overlay: {
        idPattern: overlay.idPattern.source,
        minZIndex: overlay.minZIndex,
        minWidthRatio: overlay.minWidthRatio,
        minHeightRatio: overlay.minHeightRatio,
        contentSelector: overlay.contentSelector
      },
      timing,
      adSelectors,
      probeHostPattern: probeHostPattern.source,
      listenerPattern: listenerPattern.source,
      trustedHosts: Object.freeze([siteHost])
    });

  return Object.freeze({
    attrs,
    stateValues,
    messages,
    storage,
    timing,
    siteHost,
    coerceEnabled,
    sanitizeDomains,
    normalizeRemote,
    mergedHandoff,
    handoff
  });
})();
