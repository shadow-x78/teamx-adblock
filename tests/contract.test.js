"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "shared.js"), "utf8");
const context = vm.createContext({});
vm.runInContext(`${source}\nglobalThis.TeamXContract = TeamXContract;`, context, {
  filename: "shared.js"
});
const contract = context.TeamXContract;

test("targets fareeqx.com and its subdomains only", () => {
  assert.equal(contract.siteHost, "fareeqx.com");
  assert.deepEqual([...contract.handoff().trustedHosts], ["fareeqx.com"]);
});

test("handoff survives the JSON attribute round-trip", () => {
  const wire = JSON.parse(JSON.stringify(contract.handoff()));
  assert.equal(wire.attrs.contract, "data-teamx-contract");
  assert.equal(wire.attrs.enabled, "data-teamx-enabled");
  assert.ok(Array.isArray(wire.adSelectors));
  assert.ok(wire.adSelectors.includes("#fixedban"));
  assert.equal(wire.overlay.idPattern, "babasbmsgx");
});

test("contract regex sources compile and match the tracked ad networks", () => {
  const wire = contract.handoff();
  const probe = new RegExp(wire.probeHostPattern, "i");
  const listener = new RegExp(wire.listenerPattern, "i");

  assert.ok(probe.test("https://goodpics.net/ad.js"));
  assert.ok(probe.test("https://acscdn.com/slot"));
  assert.ok(listener.test("goodpics.net/redirect"));
  assert.ok(listener.test("teethesmitsvah.com"));
  assert.equal(probe.test("https://fareeqx.com/chapter/1"), false);
});

test("coerceEnabled disables only on an explicit false", () => {
  assert.equal(contract.coerceEnabled(false), false);
  assert.equal(contract.coerceEnabled(true), true);
  assert.equal(contract.coerceEnabled(undefined), true);
  assert.equal(contract.coerceEnabled(null), true);
});

test("storage defaults keep protection on and Arabic first", () => {
  assert.equal(contract.storage.defaults.enabled, true);
  assert.equal(contract.storage.defaults.lang, "ar");
  assert.equal(contract.storage.keys.enabled, "enabled");
  assert.equal(contract.storage.keys.lang, "lang");
});

test("remote rules merge into the handoff with host and regex sanitisation", () => {
  const base = contract.handoff();
  const merged = contract.mergedHandoff(base, {
    version: "2026-12-28.1",
    blockedDomains: ["hdbtop.com", "*.uuidksinc.net", "not a host", "fareeqx.com", "x.fareeqx.com"],
    adSelectors: [".ofryqs457658", 42, "", "a\nb"],
    noticeMarkers: ["new marker"],
    probeHostPattern: "hdbtop",
    listenerPattern: "("
  });

  assert.ok(merged.adSelectors.includes(".ofryqs457658"));
  assert.equal(merged.adSelectors.includes(42), false);
  assert.ok(merged.noticeMarkers.includes("new marker"));
  assert.ok(new RegExp(merged.probeHostPattern, "i").test("https://hdbtop.com/code/ofryqs457658"));
  assert.equal(merged.listenerPattern, base.listenerPattern);

  const normalized = contract.normalizeRemote({
    version: "2026-12-28.1",
    blockedDomains: ["hdbtop.com", "*.uuidksinc.net", "bad host", "fareeqx.com", "a.fareeqx.com"]
  });
  assert.deepEqual([...normalized.blockedDomains], ["hdbtop.com", "uuidksinc.net"]);
  assert.equal(contract.sanitizeDomains("nope").length, 0);
});
