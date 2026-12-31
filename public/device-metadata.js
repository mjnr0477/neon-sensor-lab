(function (root) {
  "use strict";

  function getDeviceLabel(navigatorLike) {
    const nav = navigatorLike || {};
    const model = typeof nav.userAgentData?.model === "string"
      ? nav.userAgentData.model.trim()
      : "";
    if (model) return model.slice(0, 80);

    const platform = typeof nav.userAgentData?.platform === "string"
      ? nav.userAgentData.platform.trim()
      : typeof nav.platform === "string"
        ? nav.platform.trim()
        : "";

    return platform
      ? "Unspecified device (" + platform.slice(0, 32) + ")"
      : "Device model not exposed by browser";
  }

  root.NeonDeviceMetadata = Object.freeze({ getDeviceLabel });
})(typeof window !== "undefined" ? window : globalThis);
