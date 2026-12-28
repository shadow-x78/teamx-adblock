// TeamX - AdBlock (MIT)
// https://github.com/shadow-x78/teamx-adblock

if (typeof importScripts === "function" && typeof TeamXContract === "undefined") {
  importScripts("shared.js");
}

const {
  siteHost,
  messages,
  storage,
  normalizeRemote,
  sanitizeDomains
} = TeamXContract;
const { keys } = storage;

const REMOTE_FILTERS_URL =
  "https://raw.githubusercontent.com/shadow-x78/teamx-adblock/main/remote-rules.json";
const SYNC_ALARM = "teamx:sync-filters";
const SYNC_PERIOD_MINUTES = 360;
const DYNAMIC_RULE_BASE = 1000;
const DYNAMIC_RULE_LIMIT = 400;
const DYNAMIC_RESOURCE_TYPES = ["script", "image", "xmlhttprequest", "sub_frame"];
let syncing = false;

const isSite = (url) => {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host === siteHost || host.endsWith("." + siteHost);
  } catch (_) {
    return false;
  }
};

const applyDynamicRules = async (domains) => {
  try {
    const current = await chrome.declarativeNetRequest.getDynamicRules();
    const removeRuleIds = current
      .filter((rule) => rule.id >= DYNAMIC_RULE_BASE)
      .map((rule) => rule.id);
    const addRules = sanitizeDomains(domains, DYNAMIC_RULE_LIMIT).map((host, index) => ({
      id: DYNAMIC_RULE_BASE + index,
      priority: 1,
      action: { type: "block" },
      condition: { urlFilter: "||" + host + "^", resourceTypes: DYNAMIC_RESOURCE_TYPES }
    }));
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds, addRules });
  } catch (_) {}
};

const applyStoredFilters = async () => {
  try {
    const state = await chrome.storage.local.get({
      [keys.filters]: null,
      [keys.learned]: []
    });
    const remote = normalizeRemote(state[keys.filters]);
    const learned = sanitizeDomains(state[keys.learned]);
    await applyDynamicRules([...remote.blockedDomains, ...learned]);
  } catch (_) {}
};

const syncFilters = async () => {
  if (syncing) return;
  syncing = true;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(REMOTE_FILTERS_URL, {
      cache: "no-store",
      signal: controller.signal
    });
    if (!response.ok) return;
    const payload = normalizeRemote(await response.json());
    if (!payload.version) return;
    await chrome.storage.local.set({ [keys.filters]: payload, filtersSyncedAt: Date.now() });
    await applyStoredFilters();
  } catch (_) {
  } finally {
    clearTimeout(timer);
    syncing = false;
  }
};

const maybeSyncFilters = async () => {
  try {
    const state = await chrome.storage.local.get({ filtersSyncedAt: 0 });
    const age = Date.now() - (Number(state.filtersSyncedAt) || 0);
    if (age > SYNC_PERIOD_MINUTES * 60000) await syncFilters();
  } catch (_) {
    await syncFilters();
  }
};

const ensureSyncAlarm = () => {
  try {
    chrome.alarms.create(SYNC_ALARM, { periodInMinutes: SYNC_PERIOD_MINUTES });
  } catch (_) {}
};

const syncTab = async (tabId, url) => {
  try {
    if (isSite(url)) {
      await chrome.action.enable(tabId);
    } else {
      await chrome.action.disable(tabId);
    }
  } catch (_) {}
};

const syncAll = async () => {
  let tabs = [];
  try {
    tabs = await chrome.tabs.query({});
  } catch (_) {
    return;
  }
  for (const tab of tabs) {
    if (tab.id !== undefined) await syncTab(tab.id, tab.url);
  }
};

chrome.tabs.onActivated.addListener((info) => {
  chrome.tabs.get(info.tabId).then((tab) => syncTab(info.tabId, tab.url)).catch(() => {});
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url || changeInfo.status === "complete") syncTab(tabId, tab.url);
});

chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) return;
  chrome.tabs
    .query({ active: true, windowId })
    .then((tabs) => {
      if (tabs[0] && tabs[0].id !== undefined) syncTab(tabs[0].id, tabs[0].url);
    })
    .catch(() => {});
});

try {
  chrome.runtime.onMessage.addListener((message, sender, _sendResponse) => {
    if (!message || message.type !== messages.learn) return false;
    const sourceUrl = sender && sender.tab ? sender.tab.url : sender && sender.url;
    if (!isSite(sourceUrl)) return false;
    const incoming = sanitizeDomains(message.domains, 50);
    if (!incoming.length) return false;
    chrome.storage.local
      .get({ [keys.learned]: [] })
      .then(async (state) => {
        const merged = sanitizeDomains(
          [...sanitizeDomains(state[keys.learned]), ...incoming]
        );
        await chrome.storage.local.set({ [keys.learned]: merged });
        await applyStoredFilters();
      })
      .catch(() => {});
    return false;
  });
} catch (_) {}

try {
  chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm && alarm.name === SYNC_ALARM) syncFilters();
  });
} catch (_) {}

const start = (forceSync) => {
  ensureSyncAlarm();
  applyStoredFilters();
  if (forceSync) syncFilters();
  else maybeSyncFilters();
  syncAll();
};

chrome.runtime.onInstalled.addListener(() => start(true));
chrome.runtime.onStartup.addListener(() => start(true));

start(false);
