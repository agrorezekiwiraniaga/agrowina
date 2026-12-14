// Peta modul frontend dan status migrasinya.
export const MODULE_REGISTRY = Object.freeze([
  { id: "utils", file: "./utils.js", status: "es-module" },
  { id: "navigation", file: "./navigation.js", status: "es-module-service" },
  { id: "modal", file: "./modal.js", status: "es-module-service" },
  { id: "auth", file: "./auth.js", status: "es-module-service-adapter" },
  { id: "account", file: "./account.js", status: "es-module-service-adapter" },
  { id: "farms", file: "./farms.js", status: "es-module-domain-helper-and-adapter" },
  { id: "marketplace", file: "./marketplace.js", status: "es-module-service-adapter" },
  { id: "chat", file: "./chat.js", status: "es-module-service-adapter" },
  { id: "notifications", file: "./notifications.js", status: "es-module-service-adapter" },
  { id: "dashboard", file: "./dashboard.js", status: "es-module-analytics-and-service" },
  { id: "core", file: "./legacy/core.js", status: "compatibility-layer" },
  { id: "checkout-direct", file: "./legacy/checkout-direct.js", status: "compatibility-layer" },
  { id: "market-checkout", file: "./legacy/market-checkout.js", status: "compatibility-layer" }
]);
