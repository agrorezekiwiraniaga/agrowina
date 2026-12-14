// Peta modul frontend. Implementasi fitur lama tetap dipertahankan selama migrasi.
export const MODULE_REGISTRY = Object.freeze([
  { id: "core", file: "./legacy/core.js", status: "compatibility-layer" },
  { id: "checkout-direct", file: "./legacy/checkout-direct.js", status: "compatibility-layer" },
  { id: "market-checkout", file: "./legacy/market-checkout.js", status: "compatibility-layer" }
]);
