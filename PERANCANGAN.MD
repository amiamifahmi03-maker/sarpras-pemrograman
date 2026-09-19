# PERANCANGAN SISTEM MANAJEMEN SARANA DAN PRASARANA
## 1. Hirarki Menu

### Sidebar

- Dashboard
- Master Data
  - Data Aset
  - Kategori Aset
  - Lokasi
- Transaksi
  - Peminjaman Aset
  - Pengembalian Aset
- Pemeliharaan
  - Data Pemeliharaan
- Laporan
  - Laporan Aset
  - Laporan Peminjaman
  - Laporan Pemeliharaan
- Pengaturan
  - Profil

## 2. ER-D Sederhana
# PERANCANGAN SISTEM MANAJEMEN SARANA DAN PRASARANA

## 1. Hirarki Menu

### Sidebar

- Dashboard
- Master Data
  - Data Aset
  - Kategori Aset
  - Lokasi
- Transaksi
  - Peminjaman Aset
  - Pengembalian Aset
- Pemeliharaan
  - Data Pemeliharaan
- Laporan
  - Laporan Aset
  - Laporan Peminjaman
  - Laporan Pemeliharaan
- Pengaturan
  - Profil

## 2. ER-D Sederhana
```mermaid
erDiagram

    USER ||--o{ PEMINJAMAN : melakukan
    PEMINJAMAN ||--o{ DETAIL_PEMINJAMAN : memiliki
    ASET ||--o{ DETAIL_PEMINJAMAN : dipinjam
    KATEGORI ||--o{ ASET : memiliki
    LOKASI ||--o{ ASET : menempatkan
    ASET ||--o{ PEMELIHARAAN : memiliki

    USER {
        int id_user PK
        string nama
        string email
        string role
    }

    KATEGORI {
        int id_kategori PK
        string nama_kategori
        string deskripsi
    }

    LOKASI {
        int id_lokasi PK
        string nama_lokasi
        string keterangan
    }

    ASET {
        int id_aset PK
        string kode_aset
        string nama_aset
        int id_kategori FK
        int id_lokasi FK
        string kondisi
        date tanggal_perolehan
    }

    PEMINJAMAN {
        int id_peminjaman PK
        int id_user FK
        date tanggal_pinjam
        date tanggal_kembali
        string status
    }

    DETAIL_PEMINJAMAN {
        int id_detail PK
        int id_peminjaman FK
        int id_aset FK
    }

    PEMELIHARAAN {
        int id_pemeliharaan PK
        int id_aset FK
        date tanggal
        string jenis_pemeliharaan
        string keterangan
        decimal biaya
        string status
    }
```
### Penjelasan ER-D

ER-D pada sistem ini menggambarkan hubungan antara pengguna,
aset, kategori, lokasi, peminjaman, dan pemeliharaan.

- User dapat melakukan peminjaman aset.
- Satu peminjaman dapat memiliki beberapa detail peminjaman.
- Aset dapat digunakan dalam transaksi peminjaman.
- Satu kategori dapat memiliki banyak aset.
- Satu lokasi dapat menempatkan banyak aset.
- Satu aset dapat memiliki beberapa riwayat pemeliharaan.

## 3. UI Design

### 3.1 Rancangan Dashboard Menggunakan Stitch

Rancangan awal antarmuka Sistem Manajemen Sarana dan Prasarana
dibuat menggunakan Google Stitch dengan pendekatan desain
Neumorphism.

![Dashboard Asset Management](stithc-dashboard.jpeg)
## 4. Figma Design

### 4.1 Design System

Design System dibuat menggunakan Figma yang mencakup:
- Color Palette
- Typography
- Button
- Form Input
- Card
- Table
- Badge

### 4.2 High-Fidelity UI Design

Perancangan antarmuka high-fidelity dibuat untuk halaman:
- Dashboard
- Data Master

### 4.3 Link Project Figma

[Klik di sini untuk melihat Project Figma](https://www.figma.com/design/nkjPfFopdBChNeGkPHNtUi/Sistem-Informasi-Sarana-dan-Prasarana?t=4Pu0bEvEdgoRhsxz-1)
## 5. Screenshot Hasil Figma

### 5.1 Dashboard

![Figma Dashboard](ssfigma-dashboard.jpeg)

### 5.2 Data Master

![Figma Data Master](ssfigma-datamaster.jpeg)


