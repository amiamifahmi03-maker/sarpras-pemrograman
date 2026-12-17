# PERANCANGAN.md — Sistem SARPRAS (Sistem Sarana Prasarana)

Dokumen ini berisi perencanaan tekstual dan visual untuk aplikasi manajemen sarana &
prasarana **SARPRAS**, sesuai kebutuhan Milestone 1 (Perencanaan Menu & UI Wireframing).

---

## 1. Hirarki Menu (Sidebar/Navbar)

Struktur menu diturunkan dari rancangan dashboard admin:

- **Dashboard**
- **Data Master**
  - Data Sarana
  - Data Prasarana
  - Data Kategori
  - Data Lokasi
- **Inventaris**
  - Data Inventaris
  - Kondisi Barang
  - Riwayat Inventaris
- **Pengajuan**
  - Pengajuan Sarana
  - Status Pengajuan
- **Pelaporan**
  - Laporan
- **Pengaturan**
  - Data Pengguna
  - Profil

---

## 2. Konsep ER-D (Mermaid)

```mermaid
erDiagram
    KATEGORI ||--o{ SARANA : mengelompokkan
    KATEGORI ||--o{ PRASARANA : mengelompokkan
    LOKASI ||--o{ SARANA : menempatkan
    LOKASI ||--o{ PRASARANA : menempatkan
    SARANA ||--o{ INVENTARIS : "tercatat sebagai"
    PRASARANA ||--o{ INVENTARIS : "tercatat sebagai"
    INVENTARIS ||--o{ KONDISI_BARANG : "memiliki riwayat kondisi"
    INVENTARIS ||--o{ RIWAYAT_INVENTARIS : "memiliki riwayat mutasi"
    PENGGUNA ||--o{ PENGAJUAN : mengajukan
    PENGAJUAN }o--|| SARANA : mereferensikan
    PENGAJUAN ||--|| STATUS_PENGAJUAN : "memiliki status"

    KATEGORI {
        int id_kategori PK
        string nama_kategori
        string jenis
    }
    LOKASI {
        int id_lokasi PK
        string nama_lokasi
        string gedung
    }
    SARANA {
        int id_sarana PK
        int id_kategori FK
        int id_lokasi FK
        string nama_sarana
        string kode_barcode
        int jumlah
    }
    PRASARANA {
        int id_prasarana PK
        int id_kategori FK
        int id_lokasi FK
        string nama_prasarana
        string kapasitas
    }
    INVENTARIS {
        int id_inventaris PK
        int id_sarana FK
        int id_prasarana FK
        string kode_aset
        date tanggal_perolehan
    }
    KONDISI_BARANG {
        int id_kondisi PK
        int id_inventaris FK
        string status_kondisi
        date tanggal_pemeriksaan
    }
    RIWAYAT_INVENTARIS {
        int id_riwayat PK
        int id_inventaris FK
        string aktivitas
        date tanggal
    }
    PENGGUNA {
        int id_pengguna PK
        string nama
        string role
    }
    PENGAJUAN {
        int id_pengajuan PK
        int id_pengguna FK
        int id_sarana FK
        string keterangan
        date tanggal_pengajuan
    }
    STATUS_PENGAJUAN {
        int id_status PK
        int id_pengajuan FK
        string status
        date tanggal_update
    }
```

---

## 3. Tautan Rancangan UI

- **Figma** (Design System & High-Fidelity Dashboard): `[https://www.figma.com/make/4mMAuVL5IDC81mUXZ1Her9/High-Fidelity-Asset-Management-App?t=sDibYHoSDDXAVyaO-1]`
- **Stitch** (Wireframe / Low-Fidelity): `[https://stitch.withgoogle.com/projects/12987567520259795393]`


---

## 4. Screenshot Hasil Rancangan

### Dashboard — Stitch (Light Mode)
![Dashboard Stitch](./images/dashboard-stitch.jpeg)

### Dashboard — Figma (Dark Mode)
![Dashboard Figma Dark Mode](./figma dashboard dark mode.jpeg)

