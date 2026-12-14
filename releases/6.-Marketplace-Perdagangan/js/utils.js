// Utilitas murni Agrowina — tidak bergantung pada DOM atau state aplikasi.
export function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

export function jsArg(value) {
  return escapeHTML(JSON.stringify(String(value ?? '')));
}

export function rupiah(value) {
  return 'Rp ' + Number(value).toLocaleString('id-ID');
}
