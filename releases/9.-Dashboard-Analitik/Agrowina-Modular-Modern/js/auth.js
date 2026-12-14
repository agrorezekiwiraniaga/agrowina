// Auth service Agrowina.
// Tahap ini memasang lifecycle adapter di atas alur autentikasi prototype yang sudah ada.
// Validasi, timer, dan UI lama tetap dipertahankan agar perilakunya tidak berubah.
const AUTH_HOOKS = Object.freeze([
  'showView',
  'replaySplashThenHome',
  'enterApplication',
  'googleLogin',
  'confirmLogout',
  'leaveApplication'
]);

export function installAuthService(target = window) {
  if (target.AgrowinaAuth?.installed) return target.AgrowinaAuth;

  const installed = [];
  const missing = [];

  for (const name of AUTH_HOOKS) {
    const original = target[name];
    if (typeof original !== 'function') {
      missing.push(name);
      continue;
    }

    target[name] = function (...args) {
      const result = original.apply(this, args);
      target.dispatchEvent?.(new CustomEvent(`agrowina:auth-${name}`, {
        detail: { args }
      }));
      return result;
    };
    installed.push(name);
  }

  const service = Object.freeze({
    installed: missing.length === 0,
    hooks: Object.freeze(installed),
    missing: Object.freeze(missing)
  });
  target.AgrowinaAuth = service;
  return service;
}
