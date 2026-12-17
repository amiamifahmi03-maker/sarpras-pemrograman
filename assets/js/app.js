/**
 * SARPRAS Asset Management - Core Client-Side Logic & State Store
 * Handles: Theme Toggle, Sidebar Responsive, Toast Notifications, Native Dialogs,
 * Mock Data Store (LocalStorage), Spotlight Search, and Active Routing.
 */

// --- 1. Initial Mock Data Seed ---
const INITIAL_SARANA_DATA = [
  {
    id: "SRN-001",
    kode: "SRN-001",
    nama: "Laptop Lenovo ThinkPad E14",
    kategori: "Elektronik",
    lokasi: "Lab Komputer",
    jumlah: 24,
    kondisi: "Baik",
    harga: 14500000,
    sumberDana: "BOS 2024",
    tanggal: "2024-03-15",
    spesifikasi: "Intel Core i5-1335U, RAM 16GB DDR4, SSD 512GB NVMe, Display 14 FHD IPS",
    foto: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "SRN-002",
    kode: "SRN-002",
    nama: "Proyektor Epson EB-X500",
    kategori: "Elektronik",
    lokasi: "Ruang Rapat",
    jumlah: 6,
    kondisi: "Baik",
    harga: 7800000,
    sumberDana: "Yayasan",
    tanggal: "2024-02-10",
    spesifikasi: "3600 Lumens, XGA resolution, HDMI/VGA Input, Lamp Life 12000 hours",
    foto: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "SRN-003",
    kode: "SRN-003",
    nama: "Meja Kerja Ergonomis",
    kategori: "Furnitur",
    lokasi: "Ruang Tata Usaha",
    jumlah: 18,
    kondisi: "Baik",
    harga: 1850000,
    sumberDana: "APBD",
    tanggal: "2024-01-20",
    spesifikasi: "Material Kayu Solid Mahoni & Rangka Baja Powder Coated, Dimensi 140x70x75cm",
    foto: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "SRN-004",
    kode: "SRN-004",
    nama: "Kursi Siswa Futura",
    kategori: "Furnitur",
    lokasi: "Kelas XI-A",
    jumlah: 36,
    kondisi: "Rusak Ringan",
    harga: 450000,
    sumberDana: "BOS 2023",
    tanggal: "2023-08-14",
    spesifikasi: "Pipa Baja Chrome Nickel, Bantalan Busa Rebonded dilapisi Fabric Biru",
    foto: "https://images.unsplash.com/photo-1580481077195-c3f25c777416?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "SRN-005",
    kode: "SRN-005",
    nama: "Printer LaserJet Pro MFP",
    kategori: "Elektronik",
    lokasi: "Ruang Administrasi",
    jumlah: 4,
    kondisi: "Rusak Berat",
    harga: 5600000,
    sumberDana: "Yayasan",
    tanggal: "2023-05-12",
    spesifikasi: "Monochrome Multifunction Print/Scan/Copy, Auto Duplex, Ethernet LAN & Wi-Fi",
    foto: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=300&auto=format&fit=crop&q=60"
  },
  {
    id: "SRN-006",
    kode: "SRN-006",
    nama: "Mikroskop Binokuler Olympus CX23",
    kategori: "Fasilitas Laboratorium",
    lokasi: "Lab Biologi",
    jumlah: 15,
    kondisi: "Baik",
    harga: 8900000,
    sumberDana: "Hibah Dikti",
    tanggal: "2024-04-18",
    spesifikasi: "Lensa Okuler 10x, Lensa Objektif 4x, 10x, 40x, 100x Oil, LED illumination system",
    foto: ""
  },
  {
    id: "SRN-007",
    kode: "SRN-007",
    nama: "Server Rack Dell PowerEdge R450",
    kategori: "Infrastruktur IT",
    lokasi: "Ruang Server",
    jumlah: 2,
    kondisi: "Baik",
    harga: 48000000,
    sumberDana: "Yayasan",
    tanggal: "2024-01-05",
    spesifikasi: "Dual Intel Xeon Silver 4314, 64GB DDR4 ECC, 4x 1.2TB SAS 10K RAID-5",
    foto: ""
  },
  {
    id: "SRN-008",
    kode: "SRN-008",
    nama: "AC Split Daikin Inverter 2 PK",
    kategori: "Elektronik",
    lokasi: "Ruang Rapat A",
    jumlah: 8,
    kondisi: "Baik",
    harga: 9800000,
    sumberDana: "APBD",
    tanggal: "2023-11-20",
    spesifikasi: "Freon R32 Ramah Lingkungan, Kapasitas Pendinginan 18000 BTU/h, Low Watt",
    foto: ""
  }
];

const INITIAL_PRASARANA_DATA = [
  {
    id: "PRS-001",
    kode: "PRS-001",
    nama: "Gedung Utama Rektorat",
    jenis: "Gedung Kantor & Administrasi",
    lokasi: "Kawasan Pusat Kampus",
    luas: 2400,
    kapasitas: 350,
    kondisi: "Baik",
    penanggungJawab: "Dr. Ir. Hendra Gunawan",
    deskripsi: "Gedung administrasi utama 4 lantai dengan fasilitas lift dan aula pertemuan"
  },
  {
    id: "PRS-002",
    kode: "PRS-002",
    nama: "Laboratorium Komputer & Software",
    jenis: "Ruang Laboratorium",
    lokasi: "Gedung B (Teknologi), Lantai 2",
    luas: 120,
    kapasitas: 40,
    kondisi: "Baik",
    penanggungJawab: "Fajar Prasetyo, M.Kom",
    deskripsi: "Laboratorium terpadu dengan 40 workstation dan switch fiber optik"
  },
  {
    id: "PRS-003",
    kode: "PRS-003",
    nama: "Ruang Server & Pusat Data (Data Center)",
    jenis: "Ruang Khusus Infrastruktur",
    lokasi: "Gedung B (Teknologi), Lantai 1",
    luas: 48,
    kapasitas: 6,
    kondisi: "Baik",
    penanggungJawab: "Rizky Ramadhan, S.T",
    deskripsi: "Fasilitas server berpendingin presisi, fire suppression FM200, dan UPS redundan"
  },
  {
    id: "PRS-004",
    kode: "PRS-004",
    nama: "Aula Serbaguna Graha Widya",
    jenis: "Aula / Gedung Pertemuan",
    lokasi: "Gedung C (Sains Terapan)",
    luas: 850,
    kapasitas: 600,
    kondisi: "Baik",
    penanggungJawab: "Drs. Bambang Sudiro",
    deskripsi: "Aula besar untuk wisuda, seminar nasional, pameran inovasi, dan kegiatan mahasiswa"
  },
  {
    id: "PRS-005",
    kode: "PRS-005",
    nama: "Lapangan Olahraga Terbuka (Futsal & Basket)",
    jenis: "Fasilitas Olahraga",
    lokasi: "Area Timur Kampus",
    luas: 920,
    kapasitas: 150,
    kondisi: "Rusak Ringan",
    penanggungJawab: "Andi Saputra, S.Pd",
    deskripsi: "Permukaan vinyl membutuhkan pelapisan ulang pada area garis three-point"
  },
  {
    id: "PRS-006",
    kode: "PRS-006",
    nama: "Ruang Rapat Senat Eksekutif",
    jenis: "Ruang Rapat",
    lokasi: "Gedung Utama Rektorat, Lantai 3",
    luas: 75,
    kapasitas: 25,
    kondisi: "Baik",
    penanggungJawab: "Sekretariat Rektorat",
    deskripsi: "Ruang rapat kedap suara dilengkapi smart interactive TV 85 inch dan mic wireless"
  }
];

const INITIAL_KATEGORI_DATA = [
  {
    id: "KAT-001",
    kode: "KAT-001",
    nama: "Elektronik & Perangkat Digital",
    tipeAset: "Sarana",
    deskripsi: "Komputer, laptop, monitor, proyektor, printer, audio system, dan peralatan listrik",
    totalItem: 42,
    status: "Aktif"
  },
  {
    id: "KAT-002",
    kode: "KAT-002",
    nama: "Furnitur & Perabotan Kantor",
    tipeAset: "Sarana",
    deskripsi: "Meja kerja, kursi ergonomis, lemari berkas, whiteboard, dan partisi ruangan",
    totalItem: 64,
    status: "Aktif"
  },
  {
    id: "KAT-003",
    kode: "KAT-003",
    nama: "Fasilitas Laboratorium",
    tipeAset: "Sarana",
    deskripsi: "Alat praktikum, mikroskop, osiloskop, glassware, dan reagen ilmiah",
    totalItem: 28,
    status: "Aktif"
  },
  {
    id: "KAT-004",
    kode: "KAT-004",
    nama: "Infrastruktur IT & Jaringan",
    tipeAset: "Sarana & Prasarana",
    deskripsi: "Server rack, switch CISCO, access point Wi-Fi 6, router fiber optik, dan rak kabel",
    totalItem: 16,
    status: "Aktif"
  },
  {
    id: "KAT-005",
    kode: "KAT-005",
    nama: "Gedung & Bangunan Fisik",
    tipeAset: "Prasarana",
    deskripsi: "Struktur gedung administrasi, gedung perkuliahan, auditorium, dan perpustakaan",
    totalItem: 6,
    status: "Aktif"
  },
  {
    id: "KAT-006",
    kode: "KAT-006",
    nama: "Fasilitas Publik & Olahraga",
    tipeAset: "Prasarana",
    deskripsi: "Lapangan futsal/basket, area parkir, kantin pusat, dan gazebo taman kampus",
    totalItem: 8,
    status: "Aktif"
  }
];

const INITIAL_LOKASI_DATA = [
  {
    id: "LOK-001",
    kode: "LOK-001",
    nama: "Lab Komputer & Multimedia",
    gedung: "Gedung B (Teknologi)",
    lantai: "Lantai 2",
    penanggungJawab: "Fajar Prasetyo, M.Kom",
    totalAset: 36,
    status: "Aktif"
  },
  {
    id: "LOK-002",
    kode: "LOK-002",
    nama: "Ruang Server Utama",
    gedung: "Gedung B (Teknologi)",
    lantai: "Lantai 1",
    penanggungJawab: "Rizky Ramadhan, S.T",
    totalAset: 12,
    status: "Aktif"
  },
  {
    id: "LOK-003",
    kode: "LOK-003",
    nama: "Ruang Rapat Utama (Executive)",
    gedung: "Gedung Utama Rektorat",
    lantai: "Lantai 3",
    penanggungJawab: "Sekretariat Rektorat",
    totalAset: 18,
    status: "Aktif"
  },
  {
    id: "LOK-004",
    kode: "LOK-004",
    nama: "Ruang Tata Usaha & Administrasi",
    gedung: "Gedung Utama Rektorat",
    lantai: "Lantai 1",
    penanggungJawab: "Siti Rahmawati, S.E",
    totalAset: 26,
    status: "Aktif"
  },
  {
    id: "LOK-005",
    kode: "LOK-005",
    nama: "Lab Biologi & Sains Terapan",
    gedung: "Gedung C (Sains Terapan)",
    lantai: "Lantai 2",
    penanggungJawab: "Dr. Nurul Hidayati",
    totalAset: 24,
    status: "Aktif"
  },
  {
    id: "LOK-006",
    kode: "LOK-006",
    nama: "Ruang Kelas XI-A",
    gedung: "Gedung Perkuliahan A",
    lantai: "Lantai 2",
    penanggungJawab: "Wali Kelas XI-A",
    totalAset: 42,
    status: "Aktif"
  }
];

const INITIAL_PENGAJUAN_DATA = [
  {
    id: "PGJ-0248",
    namaBarang: "Laptop untuk Lab Multimedia",
    pemohon: "Ahmad Fauzi",
    status: "Menunggu",
    tanggal: "23 November 2024",
    estimasi: "Rp 45.000.000"
  },
  {
    id: "PGJ-0249",
    namaBarang: "Kursi Kerja Ergonomis (10 Unit)",
    pemohon: "Siti Rahma",
    status: "Disetujui",
    tanggal: "22 November 2024",
    estimasi: "Rp 18.500.000"
  },
  {
    id: "PGJ-0250",
    namaBarang: "Pergantian Kompresor AC Lab Komputer",
    pemohon: "Budi Santoso",
    status: "Ditolak",
    tanggal: "19 November 2024",
    estimasi: "Rp 3.200.000"
  }
];

// --- 2. LocalStorage Data Store Manager ---
const STORAGE_KEY = "SARPRAS_DATA_STORE_V2";

function getStoreData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const defaultData = {
      sarana: INITIAL_SARANA_DATA,
      prasarana: INITIAL_PRASARANA_DATA,
      kategori: INITIAL_KATEGORI_DATA,
      lokasi: INITIAL_LOKASI_DATA,
      pengajuan: INITIAL_PENGAJUAN_DATA,
      version: 2
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return defaultData;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.prasarana || parsed.prasarana.length === 0) parsed.prasarana = INITIAL_PRASARANA_DATA;
    if (!parsed.kategori || parsed.kategori.length === 0) parsed.kategori = INITIAL_KATEGORI_DATA;
    if (!parsed.lokasi || parsed.lokasi.length === 0) parsed.lokasi = INITIAL_LOKASI_DATA;
    return parsed;
  } catch (e) {
    console.error("Error parsing store data, resetting to default", e);
    localStorage.removeItem(STORAGE_KEY);
    return getStoreData();
  }
}

function saveStoreData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Sarana Helper Functions
function getAllSarana() {
  return getStoreData().sarana || [];
}

function getSaranaById(id) {
  const list = getAllSarana();
  return list.find(item => item.id === id || item.kode === id);
}

function addSarana(item) {
  const store = getStoreData();
  if (!item.id) {
    item.id = item.kode || `SRN-00${store.sarana.length + 1}`;
  }
  store.sarana.unshift(item);
  saveStoreData(store);
  return item;
}

function updateSarana(id, updatedFields) {
  const store = getStoreData();
  const index = store.sarana.findIndex(item => item.id === id || item.kode === id);
  if (index !== -1) {
    store.sarana[index] = { ...store.sarana[index], ...updatedFields };
    saveStoreData(store);
    return store.sarana[index];
  }
  return null;
}

function deleteSarana(id) {
  const store = getStoreData();
  const initialLen = store.sarana.length;
  store.sarana = store.sarana.filter(item => item.id !== id && item.kode !== id);
  if (store.sarana.length !== initialLen) {
    saveStoreData(store);
    return true;
  }
  return false;
}

// Prasarana Helper Functions
function getAllPrasarana() {
  return getStoreData().prasarana || [];
}

function getPrasaranaById(id) {
  const list = getAllPrasarana();
  return list.find(item => item.id === id || item.kode === id);
}

function addPrasarana(item) {
  const store = getStoreData();
  if (!item.id) item.id = item.kode || `PRS-00${store.prasarana.length + 1}`;
  store.prasarana.unshift(item);
  saveStoreData(store);
  return item;
}

function updatePrasarana(id, updatedFields) {
  const store = getStoreData();
  const index = store.prasarana.findIndex(item => item.id === id || item.kode === id);
  if (index !== -1) {
    store.prasarana[index] = { ...store.prasarana[index], ...updatedFields };
    saveStoreData(store);
    return store.prasarana[index];
  }
  return null;
}

function deletePrasarana(id) {
  const store = getStoreData();
  const initialLen = store.prasarana.length;
  store.prasarana = store.prasarana.filter(item => item.id !== id && item.kode !== id);
  if (store.prasarana.length !== initialLen) {
    saveStoreData(store);
    return true;
  }
  return false;
}

// Kategori Helper Functions
function getAllKategori() {
  return getStoreData().kategori || [];
}

function getKategoriById(id) {
  const list = getAllKategori();
  return list.find(item => item.id === id || item.kode === id);
}

function addKategori(item) {
  const store = getStoreData();
  if (!item.id) item.id = item.kode || `KAT-00${store.kategori.length + 1}`;
  store.kategori.unshift(item);
  saveStoreData(store);
  return item;
}

function deleteKategori(id) {
  const store = getStoreData();
  const initialLen = store.kategori.length;
  store.kategori = store.kategori.filter(item => item.id !== id && item.kode !== id);
  if (store.kategori.length !== initialLen) {
    saveStoreData(store);
    return true;
  }
  return false;
}

// Lokasi Helper Functions
function getAllLokasi() {
  return getStoreData().lokasi || [];
}

function getLokasiById(id) {
  const list = getAllLokasi();
  return list.find(item => item.id === id || item.kode === id);
}

function addLokasi(item) {
  const store = getStoreData();
  if (!item.id) item.id = item.kode || `LOK-00${store.lokasi.length + 1}`;
  store.lokasi.unshift(item);
  saveStoreData(store);
  return item;
}

function deleteLokasi(id) {
  const store = getStoreData();
  const initialLen = store.lokasi.length;
  store.lokasi = store.lokasi.filter(item => item.id !== id && item.kode !== id);
  if (store.lokasi.length !== initialLen) {
    saveStoreData(store);
    return true;
  }
  return false;
}

function resetToDefault() {
  localStorage.removeItem(STORAGE_KEY);
  getStoreData();
}


// --- 3. Theme Toggle (Light / Dark Mode) ---
function initTheme() {
  const savedTheme = localStorage.getItem("sarpras_theme") || "light";
  applyTheme(savedTheme);

  document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTheme = btn.getAttribute("data-theme-toggle");
      applyTheme(targetTheme);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("sarpras_theme", theme);

  // Update button active state
  document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    if (btn.getAttribute("data-theme-toggle") === theme) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Notify any chart component that theme changed
  window.dispatchEvent(new CustomEvent("sarpras-theme-changed", { detail: { theme } }));
}

// --- 4. Sidebar Responsive Toggle ---
function initSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const toggleBtn = document.querySelector(".btn-toggle-sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sidebar.classList.toggle("open");
    });

    // Close when clicking outside on mobile
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 768 && sidebar.classList.contains("open")) {
        if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
          sidebar.classList.remove("open");
        }
      }
    });
  }

  // Active navigation link highlighting
  const currentPath = window.location.pathname.split("/").pop() || "dashboard.html";
  const urlParams = new URLSearchParams(window.location.search);
  const currentTab = urlParams.get("tab") || "sarana";

  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href") || "";
    const cleanHref = href.split("?")[0].split("/").pop();

    if (currentPath === "data-master.html" && cleanHref === "data-master.html") {
      const linkTab = link.getAttribute("data-master-nav") || (href.includes("tab=") ? href.split("tab=")[1].split("&")[0] : "sarana");
      if (linkTab === currentTab) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    } else if (cleanHref === currentPath) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// --- 5. Date Pill Updater ---
function updateDatePill() {
  const dateEl = document.querySelector("#headerCurrentDate");
  if (dateEl) {
    const options = { day: "numeric", month: "long", year: "numeric" };
    const today = new Date().toLocaleDateString("id-ID", options);
    dateEl.textContent = `Hari ini: ${today}`;
  }
}

// --- 6. Toast Notification System ---
function showToast(message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  let iconSvg = "";
  if (type === "success") {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === "error") {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `${iconSvg} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- 7. Spotlight Search Modal (Ctrl+K) ---
function initSpotlightSearch() {
  const searchInputTrigger = document.querySelector(".header-search .search-input-wrap");
  const modal = document.querySelector("#searchModal");
  const searchBox = document.querySelector("#spotlightInput");
  const resultsContainer = document.querySelector("#spotlightResults");

  if (!modal) return;

  function openSearch() {
    modal.showModal();
    if (searchBox) {
      searchBox.value = "";
      searchBox.focus();
      renderSpotlightResults("");
    }
  }

  function closeSearch() {
    modal.close();
  }

  if (searchInputTrigger) {
    searchInputTrigger.addEventListener("click", openSearch);
  }

  // Keyboard shortcut Ctrl+K or Cmd+K
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.open) {
        closeSearch();
      } else {
        openSearch();
      }
    }
    if (e.key === "Escape" && modal.open) {
      closeSearch();
    }
  });

  // Modal close buttons
  modal.querySelectorAll(".modal-close-btn, [data-modal-close]").forEach(btn => {
    btn.addEventListener("click", closeSearch);
  });

  // Light dismiss on backdrop click
  modal.addEventListener("click", (e) => {
    const rect = modal.getBoundingClientRect();
    const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height
      && rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
    if (!isInDialog) {
      modal.close();
    }
  });

  // Real-time search filter
  if (searchBox && resultsContainer) {
    searchBox.addEventListener("input", (e) => {
      renderSpotlightResults(e.target.value.trim().toLowerCase());
    });
  }

  function renderSpotlightResults(query) {
    const items = getAllSarana();
    const filtered = query
      ? items.filter(i => i.nama.toLowerCase().includes(query) || i.kode.toLowerCase().includes(query) || i.kategori.toLowerCase().includes(query) || i.lokasi.toLowerCase().includes(query))
      : items.slice(0, 5);

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--text-muted);">Tidak ada hasil untuk "<strong>${query}</strong>"</div>`;
      return;
    }

    resultsContainer.innerHTML = filtered.map(item => `
      <div class="spotlight-item" onclick="handleSpotlightSelect('${item.id}')">
        <div>
          <div style="font-weight: 600; color: var(--text-main); font-size: 0.9rem;">${item.nama}</div>
          <div style="font-size: 0.76rem; color: var(--text-muted);">${item.kode} • ${item.kategori} • ${item.lokasi}</div>
        </div>
        <span class="badge ${item.kondisi === 'Baik' ? 'badge-good' : (item.kondisi === 'Rusak Ringan' ? 'badge-warning' : 'badge-danger')}">${item.kondisi}</span>
      </div>
    `).join("");
  }
}

function handleSpotlightSelect(id) {
  const modal = document.querySelector("#searchModal");
  if (modal) modal.close();
  // If we are on data-master, highlight or view. Otherwise go to data-master
  if (window.location.pathname.includes("data-master.html")) {
    viewAssetDetail(id);
  } else {
    window.location.href = `data-master.html?view=${id}`;
  }
}

// Global modal helper
function openModal(modalId) {
  const m = document.getElementById(modalId);
  if (m && typeof m.showModal === "function") {
    m.showModal();
  }
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m && typeof m.close === "function") {
    m.close();
  }
}

// User profile session helper
function initUserProfile() {
  const storedUser = localStorage.getItem("SARPRAS_CURRENT_USER");
  if (!storedUser) return;
  try {
    const user = JSON.parse(storedUser);
    const chip = document.querySelector(".user-profile-chip");
    if (chip && user) {
      const avatarEl = chip.querySelector(".profile-avatar");
      const nameEl = chip.querySelector(".profile-name");
      const roleEl = chip.querySelector(".profile-role");
      if (avatarEl && user.avatar) avatarEl.textContent = user.avatar;
      if (nameEl && user.nama) nameEl.textContent = user.nama;
      if (roleEl && user.role) roleEl.textContent = user.role;
      chip.onclick = () => showToast(`Login sebagai: ${user.nama} (${user.role})`, "info");
    }
  } catch (e) {
    console.error("Error parsing user session:", e);
  }
}

// --- Init on DOMContentLoaded ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initSidebar();
  updateDatePill();
  initSpotlightSearch();
  initUserProfile();

  // Attach backdrop dismiss to all dialogs
  document.querySelectorAll("dialog.custom-modal").forEach(dialog => {
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height
        && rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        dialog.close();
      }
    });

    dialog.querySelectorAll(".modal-close-btn, [data-modal-close]").forEach(btn => {
      btn.addEventListener("click", () => dialog.close());
    });
  });

  // Handle logout
  document.querySelectorAll(".btn-logout").forEach(btn => {
    btn.addEventListener("click", () => {
      localStorage.removeItem("SARPRAS_CURRENT_USER");
    });
  });
});

