# Agrowina — Modular Modern (Tahap 2)

## Yang sudah dipisahkan
- `index.html`: struktur halaman dan markup asli.
- `css/application.css`: CSS utama dari style block pertama.
- `css/navigation-overrides.css`: CSS override navigasi dari style block kedua.
- `js/legacy/core.js`: JavaScript utama asli.
- `js/legacy/checkout-direct.js`: logika checkout/direct payment asli.
- `js/legacy/market-checkout.js`: logika Pasar C2C dan Agrowina Market B2C asli.
- `js/utils.js`: utilitas murni (`escapeHTML`, `jsArg`, `rupiah`) yang sudah menjadi ES Module.
- `js/config.js`, `js/module-registry.js`, `js/app.js`: fondasi dan bootstrap ES Modules.

## Keputusan kompatibilitas
Fitur lama masih memakai global function, shared state, dan inline `onclick`.
Karena itu tiga file runtime lama masih dimuat sebagai classic scripts dan urutannya
sengaja dipertahankan. Entry point ES Module berjalan setelahnya. Ini mencegah
pemindahan fungsi secara agresif yang berisiko merusak fitur.

## Cara menjalankan
Jalankan dari folder ini melalui server HTTP lokal (jangan buka `index.html`
langsung dengan `file://`, karena browser membatasi ES Modules pada file lokal).

Contoh:
```bash
python -m http.server 8000
```
Lalu buka `http://localhost:8000`.

## Status migrasi
Utilitas murni sudah dipindahkan ke ES Module dan diekspos kembali melalui jembatan global agar kode klasik serta inline handler tetap kompatibel. Fungsi yang bergantung pada DOM/state masih berada di compatibility layer.

## Tahap berikutnya
Migrasikan satu domain fitur setiap kali ke ES Modules (`export`/`import`), berikutnya navigasi dan modal, lalu akun, kebun, chat, dan modul transaksi.
Setelah setiap pemindahan, uji semua alur terkait sebelum menghapus compatibility layer.

## Catatan
- Markup, data URL gambar, CSS, dan isi JavaScript sumber dipertahankan.
- Tidak ada framework atau dependensi eksternal baru.
- Prototype tetap frontend-only seperti sumber aslinya.
