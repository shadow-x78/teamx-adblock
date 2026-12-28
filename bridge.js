// TeamX - AdBlock (MIT)
// https://github.com/shadow-x78/teamx-adblock

(() => {
  "use strict";

  const { attrs, stateValues, messages, storage, coerceEnabled, handoff, mergedHandoff } =
    TeamXContract;
  const { keys, defaults } = storage;

  const root = document.documentElement;
  if (!root) return;

  const baseContract = handoff();

  const publishContract = (remote) => {
    try {
      root.setAttribute(attrs.contract, JSON.stringify(mergedHandoff(baseContract, remote)));
    } catch (_) {}
  };

  publishContract(null);

  const publish = (enabled) => {
    try {
      root.setAttribute(attrs.enabled, enabled ? stateValues.on : stateValues.off);
    } catch (_) {}
  };

  const readState = () => {
    try {
      chrome.storage.local.get(
        { [keys.enabled]: defaults.enabled, [keys.filters]: null },
        (state) => {
          if (chrome.runtime.lastError || !state) {
            publish(defaults.enabled);
            return;
          }
          publish(coerceEnabled(state[keys.enabled]));
          publishContract(state[keys.filters]);
        }
      );
    } catch (_) {
      publish(defaults.enabled);
    }
  };

  readState();

  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;
      if (changes[keys.enabled]) {
        publish(coerceEnabled(changes[keys.enabled].newValue));
      }
      if (changes[keys.filters]) {
        publishContract(changes[keys.filters].newValue);
      }
    });
  } catch (_) {}

  try {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!message || message.type !== messages.count) return false;
      const value = parseInt(root.getAttribute(attrs.blocked) || "0", 10) || 0;
      sendResponse({ count: value });
      return false;
    });
  } catch (_) {}

  try {
    const learnObserver = new MutationObserver(() => {
      const raw = root.getAttribute("data-teamx-learn");
      if (!raw) return;
      root.removeAttribute("data-teamx-learn");
      let domains;
      try {
        domains = JSON.parse(raw);
      } catch (_) {
        return;
      }
      try {
        chrome.runtime.sendMessage({ type: messages.learn, domains });
      } catch (_) {}
    });
    learnObserver.observe(root, {
      attributes: true,
      attributeFilter: ["data-teamx-learn"]
    });
  } catch (_) {}
})();
