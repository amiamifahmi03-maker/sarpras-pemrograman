# SARPRAS — Sistem Manajemen Sarana dan Prasarana (Asset Management)

Aplikasi web Client-Side modern untuk pengelolaan inventaris sarana dan prasarana kampus/sekolah secara terpusat, responsif, dan interaktif. Dibangun berdasarkan perancangan UI/UX Figma dan Stitch.

---

## 📌 Ringkasan Capaian Milestone

### Milestone 1: Perencanaan & Wireframing (Pekan ke-3)
- Dokumen perancangan menu, hierarki navigasi, dan ERD Mermaid: [`docs/perancangan.md`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/docs/perancangan.md)
- Wireframing Stitch (Low-Fidelity) dan High-Fidelity Design System Figma (Light & Dark Mode).

### Milestone 2: Slicing & Layouting (Pekan ke-5)
- **Figma-to-Code**: Menerjemahkan visual Figma (palet warna HEX, tipografi Google Fonts *Plus Jakarta Sans*, spasi grid/flexbox, status badge) ke dalam HTML5 & CSS3 murni tanpa framework pihak ketiga.
- **Admin Panel Responsive Layout**: Struktur master responsif dengan Sidebar (menu hierarki 01 s/d 05, storage widget, logout), Sticky Top Header (pencarian, switch tema, tanggal dinamis, notifikasi, profil admin), Content Area, dan Footer.
- **Output Milestone 2**: [`pages/layout.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/pages/layout.html)

### Milestone 3: Implementasi Komponen & Interaktivitas UI (Pekan ke-7)
1. **Halaman Dashboard** ([`pages/dashboard.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/pages/dashboard.html)):
   - 4 Kartu ringkasan metrik (Total Sarana, Total Prasarana, Total Inventaris, Aset Rusak) dengan tren persentase dan sparkline.
   - Grafik Line/Area Chart interaktif (Statistik Kondisi Aset 12 Bulan) menggunakan **Chart.js**.
   - Grafik Doughnut Chart interaktif (Distribusi Kondisi Aset: Baik, Rusak Ringan, Rusak Berat) dengan center text total unit.
   - Daftar pembaruan Pengajuan Terbaru dan Aset Terbaru.
2. **Halaman Data Master (Tabel)** ([`pages/data-master.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/pages/data-master.html)):
   - Tabel data sarana dinamis dengan badge status warna.
   - Live real-time search (pencarian instan berdasarkan kode, nama, lokasi, kategori).
   - Multi-kriteria filter (Filter Kategori & Filter Kondisi fisik).
   - Modal Dialog detail aset (spesifikasi teknis, barcode visual, sumber dana, taksiran nilai).
   - Modal Dialog konfirmasi hapus permanen dengan transisi halus.
   - Ekspor data tabel ke format CSV.
   - Paginasi data dinamis dan opsi Reset Mock Data bawaan.
3. **Halaman Form Input & Edit** ([`pages/form.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/pages/form.html)):
   - Mode ganda: Tambah Baru & Edit Data (mendeteksi parameter `?id=...`).
   - Validasi formulir interaktif di sisi klien (feedback garis merah, pesan error, animasi simpan).
   - Stepper penambahan kuantitas unit (`+` / `-`).
   - Dropzone unggah foto aset interaktif.
   - Sinkronisasi instan ke LocalStorage.
4. **Halaman Laporan & Audit Detail** ([`pages/laporan.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/pages/laporan.html)):
   - Rangkuman nilai buku aset dan persentase kelaikan operasi.
   - Tata letak Berita Acara resmi dengan Kop Surat instansi dan lembar tanda tangan pengesahan.
   - Dukungan cetak langsung (`window.print()`) dengan `@media print` rapi tanpa navbar/sidebar.
   - Tombol Ekspor Rekapitulasi CSV.
5. **Halaman Utama / Login Admin** ([`index.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/index.html)):
   - Desain Glassmorphic dengan toggle Light & Dark mode.
   - Akun demo terisi otomatis (`admin@sarpras.ac.id` / `admin123`).
   - Tombol "Akses Cepat Langsung ke Dashboard" untuk demonstrasi instan.
6. **Interaktivitas Global (`app.js`)**:
   - Quick Search Spotlight Dialog (`Ctrl+K` / `⌘K`) untuk pencarian cepat lintas sistem.
   - Theme Engine (Light / Dark mode tersimpan di `localStorage`).
   - Sistem notifikasi Toast mengambang (Sukses, Info, Error).

---

## 📂 Struktur Direktori Proyek

```
├── docs/
│   ├── perancangan.md       <-- Dokumen Tugas Milestone 1
│   └── images/              <-- Screenshot rancangan Figma & Stitch
├── assets/
│   ├── css/
│   │   └── style.css        <-- Design System & Stylesheet (Light/Dark + Print)
│   ├── js/
│   │   ├── app.js           <-- Mock Store, State Management, Dialog, Theme
│   │   └── charts.js        <-- Konfigurasi Chart.js adaptif tema
│   └── img/                 <-- Aset gambar pendukung
├── pages/
│   ├── layout.html          <-- Output Milestone 2 (Master Template dasar)
│   ├── dashboard.html       <-- Milestone 3 (Cards, Chart.js, Recent Activities)
│   ├── data-master.html     <-- Milestone 3 (Data Table, Filter, Search, Modal)
│   ├── form.html            <-- Milestone 3 (Form Input/Edit dengan Validasi JS)
│   └── laporan.html         <-- Milestone 3 (Laporan Resmi, Audit Log, Siap Cetak)
├── index.html               <-- Halaman Utama / Login Admin Terintegrasi
└── README.md                <-- Dokumentasi Proyek
```

---

## 🚀 Panduan Menjalankan Aplikasi

Aplikasi ini sepenuhnya *Client-Side* (HTML5, CSS3, JavaScript murni) tanpa memerlukan kompilasi rumit.

### Opsi 1: Menjalankan dengan Local Web Server (Direkomendasikan)
Buka terminal pada folder proyek, lalu jalankan:

```bash
# Menggunakan Python:
python -m http.server 3000

# Atau menggunakan Node.js / npx:
npx serve .
```
Lalu buka peramban di `http://localhost:3000`.

### Opsi 2: Buka Langsung di Browser
Cukup klik dua kali berkas [`index.html`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/index.html) atau berkas manapun di dalam folder [`pages/`](file:///c:/Users/FAHMI%20FAHROZI/Sistem%20Manajemen%20Sarana%20dan%20Prasarana%20%28Asset%20Management%29/pages/) pada file explorer Anda.

---

## 🌐 Panduan Deployment ke GitHub Pages / Vercel

1. **GitHub Pages**:
   - Push commit ke repositori GitHub:
     ```bash
     git add .
     git commit -m "feat: complete Milestone 2 and Milestone 3 SARPRAS application"
     git push origin main
     ```
   - Di repositori GitHub: Buka **Settings** > **Pages** > Pada **Source**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
2. **Vercel**:
   - Hubungkan akun GitHub Anda ke [vercel.com](https://vercel.com).
   - Impor repositori ini, biarkan build setting default (Static Site), lalu klik **Deploy**.
