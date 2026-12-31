const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = { window: {}, globalThis: {} };
context.globalThis = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync("public/device-metadata.js", "utf8"), context);

const getDeviceLabel = context.window.NeonDeviceMetadata.getDeviceLabel;
assert.equal(getDeviceLabel({ userAgentData: { model: "Pixel 8", platform: "Android" } }), "Pixel 8");
assert.equal(getDeviceLabel({ platform: "Android" }), "Unspecified device (Android)");
assert.equal(getDeviceLabel({}), "Device model not exposed by browser");
assert.equal(getDeviceLabel({ userAgentData: { model: "x".repeat(120) } }).length, 80);

console.log("Device metadata tests passed.");
