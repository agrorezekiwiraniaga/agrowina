// Domain helpers and compatibility service for the farm-management feature.
// Business workflows remain in the classic layer until their shared state is migrated.
export function formatPlantAge(date, now = new Date()) {
  if (!date) return "-";
  const plantedAt = new Date(`${date}T00:00:00`);
  if (Number.isNaN(plantedAt.getTime())) return "-";
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.max(0, Math.floor((today - plantedAt) / 86400000));
  const months = Math.floor(days / 30);
  const weeks = Math.floor((days % 30) / 7);
  const remainingDays = days % 7;
  return months
    ? `${months} bulan ${weeks} minggu`
    : `${weeks ? `${weeks} minggu ` : ""}${remainingDays} hari`;
}

const FARM_ACTIONS = [
  ["farmDetail", "detail-open"],
  ["toggleFollow", "follow-toggle"],
  ["expressInterest", "interest-submit"],
  ["openFarmForm", "form-open"],
  ["saveFarm", "form-submit-requested"],
  ["addFarmUpdate", "update-form-open"],
  ["saveFarmUpdate", "update-submit-requested"],
];

export function installFarmService(target = window) {
  if (target.AgrowinaFarms?.installed) return target.AgrowinaFarms;
  const missing = [];
  const wrapped = [];

  for (const [apiName, action] of FARM_ACTIONS) {
    const original = target[apiName];
    if (typeof original !== "function") {
      missing.push(apiName);
      continue;
    }
    target[apiName] = function (...args) {
      const result = original.apply(this, args);
      target.dispatchEvent(new CustomEvent("agrowina:farm-action", {
        detail: { action, id: args.length ? args[0] : null }
      }));
      return result;
    };
    wrapped.push(apiName);
  }

  const service = Object.freeze({
    installed: missing.length === 0,
    wrapped: Object.freeze(wrapped),
    missing: Object.freeze(missing)
  });
  target.AgrowinaFarms = service;
  return service;
}
