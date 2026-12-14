// Account service Agrowina.
// Profil pribadi/bisnis dan pengaturan masih memakai state serta renderer legacy.
// Adapter ini memberi lifecycle event tanpa memindahkan state global secara berisiko.
const ACCOUNT_HOOKS = Object.freeze([
  'openPersonalProfile',
  'savePersonalProfile',
  'openBusiness',
  'saveBusiness',
  'openSettings',
  'publicBusinessProfile',
  'manageFarms'
]);

export function installAccountService(target = window) {
  if (target.AgrowinaAccount?.installed) return target.AgrowinaAccount;

  const installed = [];
  const missing = [];

  for (const name of ACCOUNT_HOOKS) {
    const original = target[name];
    if (typeof original !== 'function') {
      missing.push(name);
      continue;
    }

    target[name] = function (...args) {
      const result = original.apply(this, args);
      target.dispatchEvent?.(new CustomEvent(`agrowina:account-${name}`, {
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
  target.AgrowinaAccount = service;
  return service;
}
