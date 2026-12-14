// Marketplace service Agrowina.
// Adapter dipasang setelah core, direct-checkout, dan market-checkout dimuat.
// State katalog, publikasi, keranjang, dan pesanan tetap kompatibel dengan runtime legacy.
const MARKETPLACE_HOOKS = Object.freeze([
  ["market", "catalog-render"],
  ["detailProduct", "product-detail"],
  ["createOrder", "direct-order-create"],
  ["openCreate", "listing-form-open"],
  ["saveListing", "listing-publish"],
  ["searchAll", "global-search"],
  ["agAdd", "cart-add"],
  ["agDec", "cart-decrement"],
  ["agDetail", "store-product-detail"],
  ["agCheckout", "store-checkout-open"],
  ["createMarketOrder", "store-order-create"],
  ["agLiveSearch", "store-search"],
  ["agOpenFilter", "store-filter-open"],
  ["confirmCheckout", "direct-checkout-confirm"],
  ["orderDetail", "order-detail-open"],
  ["openDirectPayment", "direct-payment-open"],
  ["markDirectPayment", "direct-payment-mark"]
]);

export function installMarketplaceService(target = window) {
  if (target.AgrowinaMarketplace) return target.AgrowinaMarketplace;

  const wrapped = [];
  const missing = [];
  for (const [apiName, action] of MARKETPLACE_HOOKS) {
    const original = target[apiName];
    if (typeof original !== "function") {
      missing.push(apiName);
      continue;
    }
    target[apiName] = function (...args) {
      const result = original.apply(this, args);
      if (typeof target.dispatchEvent === "function" && typeof target.CustomEvent === "function") {
        target.dispatchEvent(new target.CustomEvent("agrowina:marketplace-action", {
          detail: { action, api: apiName, args }
        }));
      }
      return result;
    };
    wrapped.push(apiName);
  }

  const service = Object.freeze({
    installed: missing.length === 0,
    wrapped: Object.freeze(wrapped),
    missing: Object.freeze(missing)
  });
  target.AgrowinaMarketplace = service;
  return service;
}
