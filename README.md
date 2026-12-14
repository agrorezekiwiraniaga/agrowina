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

## Tahap 3 — Navigation & Modal services

Migrasi berikutnya menambahkan dua ES Module:

- `js/navigation.js`: membungkus API `go()` yang sudah ada, mempertahankan navigasi lama, dan menerbitkan event `agrowina:navigate`.
- `js/modal.js`: membungkus API `showModal()` / `closeModal()` yang sudah ada, mempertahankan rendering lama, dan menerbitkan event lifecycle modal.

Kedua service dipasang dari `js/app.js` setelah seluruh script klasik dimuat. Ini menjaga state halaman, inline handler, serta kompatibilitas script checkout yang masih menggunakan API global. Pemasangan bersifat idempoten.

### Pemeriksaan Tahap 3

- `node --check` untuk seluruh file JavaScript: lulus.
- Uji service dengan mock EventTarget: lulus (pemanggilan diteruskan, return value dipertahankan, event lifecycle terbit, pemasangan ulang aman).
- Urutan script legacy pada `index.html`: tetap dipertahankan.
- Uji interaksi browser nyata: belum dilakukan; jalankan aplikasi melalui server lokal/hosting sebelum menganggap seluruh alur UI terverifikasi.

## Tahap 4 — Auth & Account service adapters

Ditambahkan dua ES Module:

- `js/auth.js`: adapter lifecycle untuk `showView`, `replaySplashThenHome`, `enterApplication`, `googleLogin`, `confirmLogout`, dan `leaveApplication`.
- `js/account.js`: adapter lifecycle untuk profil pribadi, profil bisnis, pengaturan, profil publik bisnis, dan pengelolaan kebun.

Keduanya meneruskan pemanggilan ke fungsi legacy asli dan menerbitkan event `agrowina:auth-*` / `agrowina:account-*`. Validasi form, timer OTP, state akun, renderer, dan aksi tombol masih dikelola oleh kode legacy. Jadi ini pemisahan service/observability, belum pemindahan penuh logika autentikasi atau akun ke modul murni.

### Pemeriksaan Tahap 4

- `node --check` untuk seluruh file JavaScript: lulus.
- Uji adapter dengan mock `EventTarget`: 6 hook auth dan 7 hook akun terpasang.
- Return value dan argumen fungsi asli tetap diteruskan.
- Event lifecycle terbit dan pemasangan berulang aman.
- Uji browser nyata untuk alur daftar, login, lupa kata sandi, edit profil, dan logout: belum dilakukan.


## Tahap 5 — Modul kebun dan pertanian

- Menambahkan `js/farms.js` sebagai modul domain kebun.
- Memindahkan helper perhitungan usia tanaman (`ageText`) ke `formatPlantAge()` dan menyediakan bridge global agar pemanggil lama tetap kompatibel.
- Memasang adapter untuk API kartu/detail kebun, pantauan, minat hasil panen, formulir kebun, pembaruan kebun, dan pengelolaan kebun. Adapter meneruskan pemanggilan dan nilai balik fungsi lama, lalu menerbitkan event `agrowina:farm-action`.
- Alur bisnis dan state `awFarms`/`awFollowed` masih berada di `legacy/core.js`; migrasi penuh menunggu pemisahan state agar tidak merusak inline handler yang sudah ada.
- Validasi dilakukan melalui pemeriksaan sintaks dan uji unit helper/adapter. Belum dilakukan smoke test browser.


## Tahap 6 — Marketplace dan aktivitas perdagangan

- Menambahkan `js/marketplace.js` sebagai ES Module service adapter untuk katalog Pasar, detail produk, publikasi produk/penawaran/permintaan, pencarian, keranjang Agrowina Market, checkout, serta detail dan pembayaran pesanan.
- Adapter dipasang setelah tiga script klasik dimuat sehingga implementasi `confirmCheckout` dari `market-checkout.js` tetap menjadi versi aktif.
- Setiap aksi yang berhasil diteruskan menerbitkan event `agrowina:marketplace-action` beserta nama API dan argumen. Return value dan konteks `this` dari fungsi lama dipertahankan.
- Data `products`, `offers`, `requests`, `orders`, serta state keranjang dan alur checkout masih berada di runtime klasik. Checkout Pasar (pembayaran langsung ke penjual) dan Agrowina Market (checkout toko/kurir) tetap merupakan dua alur berbeda.

### Pemeriksaan Tahap 6

- `node --check` seluruh JavaScript: lulus.
- Uji service dengan mock `EventTarget`: penerusan argumen, konteks, nilai balik, event, dan pemasangan idempoten diperiksa.
- Pemeriksaan HTML memastikan ketiga script klasik tetap dimuat sebelum `app.js` sebagai ES Module.
- Uji interaksi browser nyata untuk publikasi, pencarian, keranjang, checkout, dan pembayaran belum dilakukan. Semua transaksi dan pembayaran tetap simulasi frontend.

## Tahap 7 — Chat dan komunikasi

- Menambahkan `js/chat.js` sebagai ES Module service adapter untuk daftar percakapan, pencarian chat, memulai/membuka ruang percakapan, pengiriman pesan, lampiran foto/video/audio, proposal negosiasi, dan chat dari profil bisnis.
- Adapter meneruskan argumen, konteks `this`, dan nilai balik fungsi legacy, lalu menerbitkan event `agrowina:chat-action`.
- State `conversations`, renderer HTML, penyimpanan pesan, pembacaan lampiran, dan pengiriman proposal masih dikelola oleh `legacy/core.js`. Belum ada backend atau sinkronisasi real-time; seluruh percakapan tetap simulasi lokal browser.

### Pemeriksaan Tahap 7

- `node --check` seluruh file JavaScript: lulus.
- Uji adapter dengan mock `EventTarget`: seluruh 10 hook terpasang, argumen/konteks/nilai balik diteruskan, event terbit, dan pemasangan ulang aman.
- Pemeriksaan HTML memastikan script legacy tetap dimuat sebelum entry point ES Module.
- Uji browser nyata untuk pencarian chat, pesan, lampiran, dan proposal belum dilakukan.

## Tahap 8 — Notifikasi dan pusat aktivitas

- Menambahkan `js/notifications.js` sebagai service adapter untuk aksi tandai semua notifikasi dibaca dan toast sistem.
- Adapter meneruskan argumen, konteks pemanggilan, dan nilai balik fungsi lama; lalu menerbitkan event `agrowina:notification-action`.
- `app.js` memasang service setelah seluruh script klasik, dan `module-registry.js` mencatat modul notifikasi.
- Data demo notifikasi, state baca/belum dibaca, serta rendering pusat notifikasi masih berada di `legacy/core.js`. Belum ada push notification atau sinkronisasi lintas perangkat.

## Tahap 9 — Dashboard dan analitik

- Menambahkan `js/dashboard.js` sebagai ES Module untuk perhitungan metrik dashboard dan adapter rendering ringkasan.
- Menambahkan snapshot eksplisit `getDashboardSnapshot()` pada compatibility layer agar modul dashboard dapat membaca ringkasan state tanpa mengambil alih kepemilikan data legacy.
- Dashboard kini menampilkan kebun dipantau, jumlah publikasi pasar, pesanan, minat hasil panen, serta breakdown status kebun dan pesanan.
- Menambahkan `css/dashboard.css` untuk komponen analitik responsif; stylesheet dimuat setelah override navigasi.
- `app.js` memasang dashboard service dan mencatat statusnya pada `AgrowinaRuntime`; `module-registry.js` mencatat modul dashboard.
- Nilai analitik hanya menghitung data yang tersedia di state prototype. Ini bukan laporan finansial, bukan data backend, dan tidak melakukan prediksi.

### Pemeriksaan Tahap 9

- 11 assertion unit untuk kalkulasi metrik, breakdown, escaping output, rendering, event, nilai balik, dan pemasangan idempoten: lulus.
- `node --check` seluruh file JavaScript/ESM: lulus.
- Pemeriksaan HTML memastikan aset lokal tersedia, stylesheet dashboard terhubung, dan script legacy tetap dimuat sebelum `app.js`: lulus.
- Uji browser nyata/responsivitas pada perangkat: belum dilakukan.

## Tahap 10 — Audit akhir dan perbaikan lapisan modal

- Audit menemukan aturan perbaikan modal yang sudah ada di bagian akhir `css/application.css`: `.modalback` memakai `z-index: 2147483647`, dialog dibatasi tinggi viewport, dan navigasi bawah disembunyikan saat `body.modal-open`. Aturan ini memang diperlukan karena sidebar desktop memakai `z-index: 20`. Tidak ditambahkan override baru agar tidak menurunkan prioritas aturan modal yang sudah benar.
- Pemeriksaan akhir mencakup sintaks seluruh JS/MJS, seluruh tes unit yang tersedia, referensi aset lokal di HTML, dan urutan pemuatan script legacy terhadap entry point ES Module.
- Batasan verifikasi: browser smoke test dan pengujian visual pada perangkat nyata belum dilakukan. Karena itu interaksi setiap tombol dan hasil visual akhir tetap perlu dikonfirmasi saat aplikasi dijalankan di browser.
