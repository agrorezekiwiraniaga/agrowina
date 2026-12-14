// Navigation service Agrowina.
// Membungkus API navigasi lama tanpa mengambil alih state `page` milik core.js.
export function installNavigationService(target = window) {
  const originalNavigate = target.go;
  if (typeof originalNavigate !== 'function') {
    return { installed: false, reason: 'API go belum tersedia' };
  }
  if (target.AgrowinaNavigation?.installed) return target.AgrowinaNavigation;

  const navigate = function (page, ...args) {
    const result = originalNavigate.call(this, page, ...args);
    target.dispatchEvent?.(new CustomEvent('agrowina:navigate', {
      detail: { page: String(page ?? '') }
    }));
    return result;
  };

  target.go = navigate;
  const service = Object.freeze({ installed: true, navigate });
  target.AgrowinaNavigation = service;
  return service;
}
