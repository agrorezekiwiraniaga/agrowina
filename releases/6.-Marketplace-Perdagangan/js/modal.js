// Modal service Agrowina.
// Rendering modal tetap dilakukan core.js; modul ini menambahkan lifecycle event.
export function installModalService(target = window) {
  const originalShow = target.showModal;
  const originalClose = target.closeModal;
  if (typeof originalShow !== 'function' || typeof originalClose !== 'function') {
    return { installed: false, reason: 'API modal belum tersedia' };
  }
  if (target.AgrowinaModal?.installed) return target.AgrowinaModal;

  const show = function (title, body, ...args) {
    const result = originalShow.call(this, title, body, ...args);
    target.dispatchEvent?.(new CustomEvent('agrowina:modal-open', {
      detail: { title: String(title ?? '') }
    }));
    return result;
  };
  const close = function (...args) {
    const result = originalClose.apply(this, args);
    target.dispatchEvent?.(new CustomEvent('agrowina:modal-close'));
    return result;
  };

  target.showModal = show;
  target.closeModal = close;
  const service = Object.freeze({ installed: true, show, close });
  target.AgrowinaModal = service;
  return service;
}
