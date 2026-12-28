"use strict";

const browserGlobals = {
  chrome: "readonly",
  TeamXContract: "readonly",
  window: "readonly",
  document: "readonly",
  MutationObserver: "readonly",
  Element: "readonly",
  Node: "readonly",
  EventTarget: "readonly",
  HTMLImageElement: "readonly",
  Image: "readonly",
  URL: "readonly",
  AbortController: "readonly",
  location: "readonly",
  Proxy: "readonly",
  WeakMap: "readonly",
  Intl: "readonly",
  Event: "readonly",
  performance: "readonly",
  requestAnimationFrame: "readonly",
  setTimeout: "readonly",
  clearTimeout: "readonly",
  setInterval: "readonly",
  clearInterval: "readonly",
  console: "readonly",
  fetch: "readonly",
  importScripts: "readonly"
};

const nodeGlobals = {
  require: "readonly",
  module: "writable",
  exports: "writable",
  __dirname: "readonly",
  process: "readonly"
};

const sharedRules = {
  "no-undef": "error",
  "no-redeclare": "error",
  "no-unused-vars": ["error", { argsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }],
  "no-var": "error",
  "prefer-const": "error",
  eqeqeq: ["error", "smart"]
};

module.exports = [
  {
    ignores: ["node_modules/**"]
  },
  {
    files: ["shared.js", "bridge.js", "content.js", "background.js", "popup.js"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "script",
      globals: browserGlobals
    },
    rules: { ...sharedRules, "no-shadow": "error" }
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "commonjs",
      globals: nodeGlobals
    },
    rules: sharedRules
  },
  {
    files: ["shared.js"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "script",
      globals: { ...browserGlobals, TeamXContract: "off" }
    },
    rules: {
      ...sharedRules,
      "no-shadow": "error",
      "no-unused-vars": ["error", { vars: "local", argsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" }]
    }
  }
];
