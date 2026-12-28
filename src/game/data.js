// Single source of truth for the playable pixel game modals (World 1-1 to 1-6)
export const PROFILE_DATA = {
  name: 'Muhammad Thezar Abdullah',
  subtitle: 'Data Analyst · Web Developer · ERP & Sistem Informasi · Finance',
  location: 'Bogor, Jawa Barat, Indonesia',
  gpa: '3,88 / 4,00',
  org: 'KSPM FEB-Unpak',
  bio: 'Mahasiswa S1 Bisnis Digital Universitas Pakuan (Semester 5, IPK 3,88/4,00) dan anggota aktif KSPM FEB-Unpak dengan profil hybrid antara analisis bisnis dan eksekusi teknis. Berpengalaman mengolah dataset berskala besar dan merancang database relasional (R, SQL, IBM SPSS, Power BI, Looker Studio), mengembangkan situs web dan otomasi (HTML5, Tailwind CSS, JavaScript, PHP, WordPress, n8n), memodelkan proses bisnis/ERP serta menjalankan QA testing, hingga menyusun laporan keuangan berstandar SAK.',
  education: [
    {
      period: '2024 – Sekarang · IPK 3,88 / 4,00',
      title: 'Universitas Pakuan — S1 Bisnis Digital',
      desc: 'Fakultas Ekonomi & Bisnis, Bogor (Sem 5). Anggota aktif KSPM FEB-Unpak. Fokus: R, SQL, IBM SPSS, Power BI, Looker Studio, ERP & Akuntansi Digital.',
    },
    {
      period: 'Jun 2024 – Jun 2027 · Nasional',
      title: 'BNSP KKNI Level II Akuntansi & Keuangan Lembaga',
      desc: 'LSP SMKN 2 Ogan Komering Ulu. Sertifikasi kompetensi nasional.',
    },
  ],
  highlights: [
    { val: '3,88', label: 'IPK Semester 5' },
    { val: '5', label: 'Pengalaman Kerja' },
    { val: '19', label: 'Proyek & Karya' },
    { val: '2', label: 'Penghargaan Intl' },
  ],
};

export const ROLES_DATA = [
  {
    id: 'role-qa',
    short: 'QA',
    tag: 'Quality Assurance · Aktif',
    title: 'Software Tester',
    org: 'Data Media Informatika',
    period: 'Nov 2026 – Sekarang',
    badgeClass: 'badge',
    points: [
      'Melaksanakan pengujian fungsional aplikasi web pada 4 user role berbeda dengan simulasi 20+ akun pengguna untuk memverifikasi fitur, hak akses, dan alur sistem sebelum rilis.',
      'Menyusun dokumentasi penggunaan (manual book) terstruktur untuk seluruh 4 role sebagai panduan operasional pengguna dan tim.',
    ],
    metrics: ['4 user role', '20+ akun simulasi', '4 manual book'],
  },
  {
    id: 'role-asdos',
    short: 'ASDOS',
    tag: 'Data & Statistik',
    title: 'Asisten Dosen (Statistics for Business)',
    org: 'Universitas Pakuan',
    period: 'Okt 2026 – Des 2026',
    badgeClass: 'badge',
    points: [
      'Membimbing 50+ mahasiswa S1 Bisnis Digital dalam praktikum pengolahan data dan analisis statistik bisnis menggunakan IBM SPSS serta mengevaluasi ketepatan laporan output praktikum.',
    ],
    metrics: ['50+ mahasiswa', 'IBM SPSS', 'Evaluasi praktikum'],
  },
  {
    id: 'role-web',
    short: 'WEB',
    tag: 'Web, Database & SEO',
    title: 'Web Development',
    org: 'AZ Law Office',
    period: 'Okt 2026 – Des 2026',
    badgeClass: 'badge',
    points: [
      'Mengelola 3+ website perusahaan, merancang ulang situs dari WordPress ke PHP kustom, memperbaiki bug/error, serta memulihkan situs dari peretasan injeksi spam ilegal melalui pembersihan database.',
      'Mengelola basis data 650+ peserta pelatihan mediator serta memublikasikan 20+ artikel dan pustaka untuk optimasi on-page SEO.',
    ],
    metrics: ['3+ website', 'WP → PHP kustom', '650+ data peserta', '20+ artikel SEO'],
  },
  {
    id: 'role-bd',
    short: 'BIZDEV',
    tag: 'Kemitraan & Event',
    title: 'Business Development',
    org: 'Sejenak Space by MOVA by Sparta Experience',
    period: 'Okt 2026 – Des 2026',
    badgeClass: 'badge badge-terra',
    points: [
      'Mengelola outreach kemitraan merek dan mengamankan 5+ sponsor (product sampling, goodie bag, booth, dan doorprize) senilai ±Rp3,5 juta untuk rangkaian event yoga & wellness di 4+ lokasi wilayah Sentul dan Jakarta.',
    ],
    metrics: ['5+ sponsor', '±Rp3,5 juta', '4+ lokasi Sentul–Jakarta'],
  },
  {
    id: 'role-acc',
    short: 'ACCT',
    tag: 'Akuntansi & Pelaporan',
    title: 'Accounting Staff',
    org: 'Puraka (Pusat Hukum & Resolusi Konflik)',
    period: '2024 – 2025',
    badgeClass: 'badge badge-sage',
    points: [
      'Merancang struktur 50+ akun keuangan (Chart of Accounts) sesuai standar SAK serta membangun buku pembantu piutang dan utang organisasi.',
      'Mengonversi data mentah mutasi bank dan catatan utang menjadi rangkaian laporan keuangan bulanan dan tahunan utuh untuk periode 3 tahun guna mendukung evaluasi kesehatan finansial manajemen.',
    ],
    metrics: ['50+ COA · Standar SAK', 'Laporan 3 tahun'],
  },
];

export const PROJECT_CATS = [
  {
    key: 'data',
    short: 'DATA (4)',
    title: 'Data Analyst & Database',
    subtitle: '4 Proyek · SQL, R, Colab, Visualisasi Data & Text Analytics',
    badgeClass: 'badge',
    items: [
      {
        title: 'Perancangan Database Relasional (db_toko_haji_isam)',
        date: 'Des 2026',
        desc: 'Skema relasional 8 tabel InnoDB (kategori, supplier, pegawai, pelanggan, produk, transaksi, detail_transaksi, log_stok) dengan PK/FK, ON DELETE CASCADE, trigger audit stok otomatis, dan subquery selisih pembayaran.',
        tools: ['MySQL/MariaDB', 'SQL', 'InnoDB'],
        links: [
          ['Dokumentasi (PDF)', 'https://drive.google.com/file/d/1Xv9umnI3xADPFebbBTYav8bfEkb5lbsK/view?usp=drivesdk'],
          ['Video Demo SQL', 'https://drive.google.com/file/d/1d4YhCmu0sCZHPAMNIDvdfdsMcTWIuYPg/view?usp=drivesdk'],
        ],
      },
      {
        title: 'Analisis Risiko Kredit (k-Nearest Neighbors)',
        date: 'Nov 2026',
        desc: 'Mengolah credit_risk_dataset.csv (32.581 baris, 12 variabel): train-test split 80:20, missing values, Z-score scaling, evaluasi k = 1–21 (optimal k = 9), dan simulasi klasifikasi pemohon.',
        tools: ['R', 'Google Colab', 'caret', 'class'],
        links: [
          ['Notebook Colab', 'https://colab.research.google.com/drive/1fv8DZJ0zRGsB131llYH8bAneBpoh5jEW?ouid=112359576402096300114'],
        ],
      },
      {
        title: 'Kelas E Bisnis Digital — Wrapped 2024–2026',
        date: 'Des 2026',
        desc: 'Menganalisis 13.343 pesan dan 109.936 kata dari 5 semester menjadi web interaktif 100 slide bergaya Spotify Wrapped lengkap dengan grafik aktivitas & segmentasi topik.',
        tools: ['Data Storytelling', 'Text Analysis', 'HTML/JS'],
        links: [],
      },
      {
        title: 'Business Data Visualization (BDV) & Spatial Graph',
        date: '2026',
        desc: 'Laporan praktikum visualisasi data bisnis dan pemetaan grafik spasial.',
        tools: ['Data Visualization', 'Spatial Analysis'],
        links: [
          ['Praktikum 1 BDV (PDF)', 'https://drive.google.com/file/d/1LeVKiyv1MLtMtRp1RomfNqzbZ3B3lBXT/view?usp=drivesdk'],
          ['Praktikum 2 Spatial Graph', 'https://drive.google.com/file/d/17otyGOANf24jv7_QI3u2-dwkWZN4E390/view?usp=drivesdk'],
        ],
      },
    ],
  },
  {
    key: 'web',
    short: 'WEB (7)',
    title: 'Web Development, UI/UX & Otomasi',
    subtitle: '7 Proyek · Live Web Apps, AI OCR Bot, Figma & Frontend',
    badgeClass: 'badge',
    items: [
      {
        title: 'Website Resmi Sejenak Space',
        date: 'Des 2026',
        img: 'assets/site-sejenak.jpg',
        desc: 'Portal web resmi untuk rangkaian acara yoga & wellness Sejenak Space by MOVA by Sparta Experience.',
        tools: ['Tailwind CSS', 'JavaScript', 'Vercel'],
        links: [['Live Demo', 'https://sejenak-space-web.vercel.app/']],
      },
      {
        title: 'Web App Online Photobooth',
        date: 'Des 2026',
        img: 'assets/site-photobooth.jpg',
        desc: 'Aplikasi web photobooth berbasis browser yang responsif untuk pengambilan foto dan photo strip otomatis.',
        tools: ['HTML5 WebCam API', 'Tailwind CSS', 'JS', 'Vercel'],
        links: [['Live Demo', 'https://photobooth-alpha-two.vercel.app/']],
      },
      {
        title: 'E&F Class App (UI/UX Competition FEB UNJ 2026)',
        date: 'Jun 2026',
        desc: 'Purwarupa aplikasi manajemen kelas mobile-first; divalidasi survei UX terhadap 33 mahasiswa dengan kepuasan >80%.',
        tools: ['UI/UX Research', 'Mobile-First'],
        links: [['Dokumen & Riset UX', 'https://drive.google.com/open?id=1-1TShE-ITGmBxJJvweWg2VDQhsiXT6hVeYyROK1taXM']],
      },
      {
        title: 'Website B2B Company Profile — UD NIMARS',
        date: 'Apr – Jun 2026',
        desc: 'Situs profil perusahaan multi-halaman responsif untuk pemasok hasil bumi B2B beserta dokumen PRD teknis.',
        tools: ['HTML5', 'Tailwind CSS', 'Alpine.js', 'PRD'],
        links: [['Dokumen & PRD', 'https://drive.google.com/open?id=10sB6TjIXhtC9iTHCt0_QVs5i3Gl-JM54StkVEB9jkak']],
      },
      {
        title: 'Cent AI — Otomasi Kas Kecil Berbasis OCR',
        date: 'Des 2025 – Jan 2026',
        desc: 'Asisten AI pencatatan kas kecil harian pembaca struk otomatis via OCR & Gemini API langsung ke Google Sheets.',
        tools: ['n8n', 'OCR', 'Gemini API', 'WA/TG Bot', 'Sheets'],
        links: [['Laporan Proyek Cent AI', 'https://drive.google.com/open?id=1vGgtNL0erS7Lyi0piXUMyexZj1FS13ghZiO7H0b4e04']],
      },
      {
        title: 'MagerFit — UI/UX Design System & Prototype',
        date: 'Jun 2026',
        desc: 'Design system, wireframe, dan prototipe hi-fi interaktif 12 layar untuk aplikasi health, fitness & meal planning.',
        tools: ['Figma', 'Design System', 'Hi-Fi Prototype'],
        links: [['Video Demo Prototipe', 'https://drive.google.com/open?id=1zdSMo6ZHI1TX8oGWvZFYPZyHD67Uyn0M']],
      },
      {
        title: 'Blockchain Voting Web App Prototype',
        date: 'Apr 2026',
        desc: 'Purwarupa e-voting web dengan simulasi verifikasi identitas, enkripsi pemilih, dan grafik hasil real-time.',
        tools: ['HTML5', 'JS', 'Chart.js', 'GitHub Pages'],
        links: [],
      },
    ],
  },
  {
    key: 'erp',
    short: 'ERP (5)',
    title: 'ERP & Sistem Informasi',
    subtitle: '5 Proyek · Data Modeling, Simulasi ERP, Audit TI & SDLC',
    badgeClass: 'badge',
    items: [
      {
        title: 'Supply Operations ERP Data Model — Modernisasi BTS',
        date: 'Jun 2026',
        desc: 'Skema data operasional end-to-end proyek BTS (Telkomsel & XL Axiata) pada 12 entitas terelasi dari Projects hingga Shipment (AWB/BL).',
        tools: ['ERP Data Modeling', 'Google Sheets', '12 entitas'],
        links: [['Spreadsheet ERP', 'https://drive.google.com/open?id=1pMlEo-n2Wj8KrVr3hcPqNPfkeVHQN7ygsmVxGHR4DY4']],
      },
      {
        title: 'Simulasi ERP Interaktif — Aerostreet',
        date: 'Apr 2026',
        desc: 'Aplikasi web simulasi ERP single-page dilengkapi time-engine, BOM produksi, pengendalian persediaan, 3-way matching, dan RBAC.',
        tools: ['HTML5', 'CSS3', 'Alpine.js'],
        links: [],
      },
      {
        title: 'Perancangan Sistem ERP Perkebunan Kelapa Sawit (72 Frames)',
        date: 'Apr 2026',
        desc: 'Alur kerja dan purwarupa antarmuka ERP skala enterprise sebanyak 72 frame (tim 8 orang) dari kebun hingga pabrik.',
        tools: ['Figma', 'Proses Bisnis', '72 Frames'],
        links: [],
      },
      {
        title: 'Audit Keamanan Informasi & Hukum TI — Studi Kasus PayPal',
        date: 'Jan 2026',
        desc: 'Laporan audit 10 bab + video edukasi: celah keamanan, kepatuhan regulasi, dan usulan Zero Trust API Gateway (OAuth 2.1 & mTLS).',
        tools: ['GAP Analysis', 'CIA Triad', 'UU ITE & PDP'],
        links: [['Dokumen Audit PayPal', 'https://drive.google.com/open?id=10OV61bLjCYnpG7F-8XAaZohhUIUcst3bONL1PuyO_Ns']],
      },
      {
        title: 'Perancangan Sistem Informasi Absensi Online Mobile berbasis SDLC',
        date: 'Jul 2025',
        desc: 'Laporan tugas akhir mencakup seluruh 7 tahapan SDLC dari Planning hingga Maintenance.',
        tools: ['SDLC (7 Tahap)', 'Analisis Sistem'],
        links: [['Laporan SDLC', 'https://drive.google.com/open?id=15krRlWzGi3LsrIyUG0KZvb3ogGTD1-kwHpV8T3avdk4']],
      },
    ],
  },
  {
    key: 'finance',
    short: 'FIN (2)',
    title: 'Finance & Dampak Bisnis',
    subtitle: '2 Proyek · Financial Modeling (NPV/IRR/BEP) & UMKM',
    badgeClass: 'badge badge-sage',
    items: [
      {
        title: 'Social Enterprise EXPECT — BPC TSF 2025 & Genera-Z Berbakti BCA',
        date: 'Okt 2025 – Apr 2026',
        desc: 'Model bisnis volunteering edutrip Digital Bridge untuk UMKM Desa Wisata dengan proyeksi NPV Rp213,1 juta, IRR 244,26%, Payback Period 3,75 bulan, RAB Rp43 juta.',
        tools: ['NPV/IRR/BEP', 'PESTEL', 'SWOT/TOWS', 'TAM-SAM-SOM'],
        links: [
          ['Proposal BCA (PDF)', 'https://drive.google.com/open?id=1ZZq6foEJgt4aQPdLbg03Jtz-IRRzgWEZ'],
          ['Business Plan TSF (DOCX)', 'https://drive.google.com/open?id=17gyuT7-bI0hk6qgL7voWEHkePeaJxbRI'],
        ],
      },
      {
        title: 'Pendampingan Digital Marketing UMKM — Makaroni Si Ndut',
        date: 'Jan 2026',
        desc: 'Capaian 1 bulan pendampingan: account reach +215,9%, 10.600+ impresi, dan 56,6% penetrasi non-followers.',
        tools: ['Digital Branding', 'SWOT/STP', 'Social Analytics'],
        links: [['Laporan UMKM', 'https://drive.google.com/open?id=1OfP0oDdupWQNBovCgdC3rvzgahn3vTZLO0qQ_5CJ1gY']],
      },
    ],
  },
  {
    key: 'video',
    short: 'VIDEO (1)',
    title: 'Produksi Video Pendek & Animasi (@n0name1p)',
    subtitle: '1 Seri Aktif · AI Reels · 66,6K Views (30 hari)',
    badgeClass: 'badge badge-terra',
    isVideo: true,
    img: 'assets/ig-n0name1p.jpg',
    items: [
      {
        title: 'Produksi Video Pendek & Animasi Cerita (@n0name1p)',
        date: '2026 · Aktif',
        img: 'assets/ig-n0name1p.jpg',
        desc: 'Seri Instagram Reels bertema storytelling misteri & animasi berbasis AI pada akun @n0name1p (no name): penulisan naskah, visual prompting, editing, ritme narasi, dan thumbnail — termasuk episode "5 Orang, Grupnya Cuma 4", "Siluet Kedua Jam 03:00?!", dan "Sandal Hilang Pulang Wangi?!".',
        tools: ['66,6K views (30 hari)', '6 Reels', '168 followers', 'AI Video', 'Editing'],
        links: [
          ['Buka Instagram @n0name1p', 'https://www.instagram.com/n0name1p/'],
          ['Screenshot Bukti Penuh', 'assets/ig-n0name1p.jpg'],
        ],
      },
    ],
  },
];

export const AWARDS_DATA = [
  {
    short: 'MMU I',
    badge: 'Internasional',
    badgeClass: 'badge',
    year: '2025',
    title: 'Silver Medal – Business Analytics Assignment Presentation 2025',
    org: 'MMU Malaysia × Universitas Pakuan',
  },
  {
    short: 'MMU II',
    badge: 'Internasional',
    badgeClass: 'badge',
    year: '2025',
    title: 'Innovation Award – International Business Idea Challenge 2025',
    org: 'MMU Selangor × Universitas Pakuan',
  },
  {
    short: 'VIDEO',
    badge: 'Kampus · FEB Unpak',
    badgeClass: 'badge badge-terra',
    year: '2025',
    title: 'Juara 2 – Video Competition',
    org: 'Prodi Manajemen FEB Universitas Pakuan',
  },
  {
    short: 'BNSP',
    badge: 'Sertifikasi Nasional',
    badgeClass: 'badge badge-sage',
    year: 'Jun 2024 – Jun 2027',
    title: 'Sertifikat Kompetensi BNSP – KKNI Level II Akuntansi & Keuangan Lembaga',
    org: 'LSP SMKN 2 Ogan Komering Ulu',
  },
];

export const SKILLS_DATA = [
  {
    short: 'DATA',
    name: 'Analisis Data & Statistik',
    tools: ['R (RStudio, Google Colab)', 'SQL (MySQL/MariaDB)', 'IBM SPSS', 'Power BI', 'Looker Studio', 'Excel / Google Sheets'],
    vals: [94, 76, 84, 82],
  },
  {
    short: 'WEB',
    name: 'Pengembangan Web & Desain',
    tools: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (Alpine.js, Chart.js)', 'PHP', 'WordPress (Elementor)', 'Figma', 'cPanel', 'AWS Ubuntu VPS', 'SEO'],
    vals: [76, 94, 82, 76],
  },
  {
    short: 'ERP/QA',
    name: 'Sistem, ERP & Otomasi',
    tools: ['ERP Process & Data Modeling', 'Desain ERD & Database Relasional', 'MYOB', 'Software Testing (QA)', 'n8n', 'AI Automation', 'PRD & Wireframing'],
    vals: [84, 80, 95, 78],
  },
  {
    short: 'FIN',
    name: 'Finance, Bisnis & Operasional',
    tools: ['Akuntansi Berstandar SAK', 'Financial Feasibility (NPV/IRR/BEP)', 'Analisis Pasar Modal (IDX)', 'Sponsorship Outreach', 'Negosiasi', 'Koordinasi Event'],
    vals: [80, 72, 78, 93],
  },
];

export const CONTACT_DATA = [
  { label: 'Email', value: 'thezarabdullah06@gmail.com', href: 'mailto:thezarabdullah06@gmail.com', ext: false },
  { label: 'WhatsApp', value: '+62 823-7120-2688', href: 'https://wa.me/6282371202688', ext: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/muhammad-thezar-abdullah-7a5ba1321', href: 'https://www.linkedin.com/in/muhammad-thezar-abdullah-7a5ba1321', ext: true },
  { label: 'GitHub', value: 'github.com/thezarabdullah06', href: 'https://github.com/thezarabdullah06', ext: true },
  { label: 'Bukti Drive', value: 'Folder Bukti Portofolio (Google Drive)', href: 'https://drive.google.com/drive/folders/1Dnn3oF7HXYk2mG9Klox1RHp9dJ35E3g_', ext: true },
  { label: 'CV ATS (Drive)', value: 'Unduh / Lihat CV ATS terbaru', href: 'https://drive.google.com/file/d/1CXL6Ht4QXyv3_Bh0-qklSkl1I0cnSz8S/view?usp=drivesdk', ext: true },
  { label: 'CV PDF Lokal', value: 'CV_Muhammad_Thezar_Abdullah.pdf (2 hal)', href: 'cv.pdf', download: 'CV_Muhammad_Thezar_Abdullah.pdf', ext: false },
];
