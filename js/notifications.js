// Notification service for Agrowina.
// Existing notification data/rendering remain in the legacy layer during migration.
const NOTIFICATION_HOOKS = Object.freeze([
  ["agroMarkRead", "notifications-mark-all-read"],
  ["toast", "notification-toast"]
]);

export function installNotificationService(target = window) {
  if (target.AgrowinaNotifications?.installed) return target.AgrowinaNotifications;

  const wrapped = [];
  const missing = [];
  for (const [apiName, action] of NOTIFICATION_HOOKS) {
    const original = target[apiName];
    if (typeof original !== "function") {
      missing.push(apiName);
      continue;
    }
    target[apiName] = function (...args) {
      const result = original.apply(this, args);
      if (typeof target.dispatchEvent === "function" && typeof target.CustomEvent === "function") {
        target.dispatchEvent(new target.CustomEvent("agrowina:notification-action", {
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
  target.AgrowinaNotifications = service;
  return service;
}
