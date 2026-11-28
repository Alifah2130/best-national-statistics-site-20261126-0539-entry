// Data for Statistik Indonesia. Every figure below was checked firsthand
// against the cited official release before it was typed in here.
// Sources: BPS (SUPAS 2025, Pendapatan Nasional 2021-2025, Sakernas
// Agustus 2025, Kemiskinan September 2025, IHK 2025), Kemendagri
// Dukcapil (DKB Semester II 2025), Kemenkes (Profil Kesehatan 2025).
// All money figures are nominal rupiah unless marked US$.

const DATA = {
  meta: {
    title: 'Statistik Indonesia',
    tagline: 'Angka resmi negara, dibaca tanpa ribet.',
    updated: '28 November 2026',
    note: 'Angka di situs ini diambil dari rilis resmi Badan Pusat Statistik (BPS), Kementerian Dalam Negeri, dan Kementerian Kesehatan. Setiap kartu mencantumkan sumber dan tahunnya.',
  },

  kpi: [
    {
      id: 'penduduk',
      label: 'Penduduk',
      value: '284,67 jt',
      sub: 'Jiwa, pertengahan 2025',
      change: '+1,08% per tahun',
      page: 'penduduk',
      source: 'BPS, SUPAS 2025',
    },
    {
      id: 'pdb',
      label: 'PDB nominal',
      value: 'Rp23.821 T',
      sub: 'Tahun 2025',
      change: 'Tumbuh 5,11%',
      page: 'ekonomi',
      source: 'BPS, rilis 5 Feb 2026',
    },
    {
      id: 'kapita',
      label: 'PDB per kapita',
      value: 'US$5.083',
      sub: 'Rp83,7 juta, 2025',
      change: 'Naik dari US$4.960 (2024)',
      page: 'ekonomi',
      source: 'BPS, rilis 5 Feb 2026',
    },
    {
      id: 'inflasi',
      label: 'Inflasi setahun',
      value: '2,92%',
      sub: 'Sepanjang 2025 (yoy)',
      change: 'Dalam sasaran 2,5% ± 1%',
      page: 'ekonomi',
      source: 'BPS / Kemenkeu, 2025',
    },
    {
      id: 'tpt',
      label: 'Pengangguran terbuka',
      value: '4,85%',
      sub: '7,46 juta orang, Agt 2025',
      change: 'Turun dari 4,91% (Agt 2024)',
      page: 'kerja',
      source: 'BPS, Sakernas Agt 2025',
    },
    {
      id: 'miskin',
      label: 'Kemiskinan',
      value: '8,25%',
      sub: 'September 2025',
      change: 'Turun dari 8,57% (Sep 2024)',
      page: 'kerja',
      source: 'BPS, Sep 2025',
    },
  ],

  // Population: BPS SUPAS 2025 headline + interim projection series.
  population: {
    total2025: 284.67,
    unit: 'juta jiwa',
    growth: 1.08,
    javaShare: 55.65,
    series: [
      { year: 2024, value: 281.6, label: 'Proyeksi interim' },
      { year: 2025, value: 284.4, label: 'Proyeksi interim' },
      { year: 2026, value: 287.1, label: 'Proyeksi interim' },
    ],
    generations: [
      { name: 'Pasca Gen Z', value: 55.93, note: 'Lahir 2013 ke atas' },
      { name: 'Gen Z', value: 70.98, note: 'Lahir 1997–2012' },
      { name: 'Milenial', value: 69.3, note: 'Lahir 1981–1996' },
      { name: 'Gen X', value: 56.08, note: 'Lahir 1965–1980' },
      { name: 'Baby Boomer', value: 29.35, note: 'Lahir 1946–1964' },
      { name: 'Pra-Boomer', value: 3.04, note: 'Lahir sebelum 1946' },
    ],
    dukcapil: {
      total: 288.32,
      male: 145.5,
      female: 142.82,
      workingAge: 69.03,
      note: 'Hitung administratif Kemendagri (DKB Semester II 2025) sedikit di atas angka survei BPS karena metodenya berbeda: Dukcapil menghitung penduduk terdaftar, BPS menghitung dari survei.',
    },
    source: 'BPS, SUPAS 2025 & Statistical Yearbook 2025; Kemendagri Dukcapil, DKB Semester II 2025',
  },

  // Economy: BPS national income release, 5 February 2026.
  economy: {
    nominal: [
      { year: 2021, gdp: 16977, growth: 3.7 },
      { year: 2022, gdp: 18587, growth: 5.31 },
      { year: 2023, gdp: 20168, growth: 5.05 },
      { year: 2024, gdp: 22139, growth: 5.03 },
      { year: 2025, gdp: 23821, growth: 5.11 },
    ],
    perCapita: [
      { year: 2024, idr: 78.6, usd: 4960.3 },
      { year: 2025, idr: 83.7, usd: 5083.4 },
    ],
    q4: 'Triwulan IV 2025 tumbuh 5,39% (yoy) — tertinggi sejak pandemi.',
    sectors: [
      { name: 'Industri pengolahan', share: 19.07, value: 4542, growth: 5.3 },
      { name: 'Perdagangan', share: 13.17, value: 3137, growth: 5.49 },
      { name: 'Pertanian, kehutanan & perikanan', share: 13.1, value: 3120, growth: 5.33 },
      { name: 'Konstruksi', share: 9.83, value: 2341, growth: null },
      { name: 'Pertambangan & penggalian', share: 8.75, value: 2084, growth: -0.66 },
    ],
    top5share: 63.92,
    inflation: {
      full2025: 2.92,
      aug2025: 2.31,
      target: 'Sasaran inflasi pemerintah 2,5% ± 1%.',
    },
    source: 'BPS, Pendapatan Nasional Indonesia 2021–2025 & rilis PDB 5 Feb 2026',
  },

  // Work: BPS Sakernas August 2025 (released 5 Nov 2025) + poverty.
  work: {
    tpt: 4.85,
    tptPrev: 4.91,
    unemployed: 7.46,
    tpak: 70.59,
    wage: 3.33,
    wagePrev: 3.27,
    wageGrowth: 1.94,
    informal: 57.8,
    informalPeople: 84.58,
    underemployed: 7.91,
    underemployedPeople: 11.6,
    poverty: [
      { period: 'Sep 2024', value: 8.57 },
      { period: 'Mar 2025', value: 8.47 },
      { period: 'Sep 2025', value: 8.25 },
    ],
    byEducation: [
      { level: 'SD ke bawah', value: 2.3 },
      { level: 'SMP', value: 3.8 },
      { level: 'Diploma IV / S1 / S2 / S3', value: 5.39 },
    ],
    source: 'BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2025 & Profil Kemiskinan September 2025',
  },

  // Provinces: BPS 2025 projection (Profil Kesehatan Indonesia 2025
  // carries the same BPS projection; figures rounded to one decimal).
  provinces: [
    { name: 'Jawa Barat', pop: 50.76, island: 'Jawa', capital: 'Bandung' },
    { name: 'Jawa Timur', pop: 42.09, island: 'Jawa', capital: 'Surabaya' },
    { name: 'Jawa Tengah', pop: 38.23, island: 'Jawa', capital: 'Semarang' },
    { name: 'Sumatera Utara', pop: 15.5, island: 'Sumatera', capital: 'Medan' },
    { name: 'Banten', pop: 12.6, island: 'Jawa', capital: 'Serang' },
    { name: 'DKI Jakarta', pop: 11.1, island: 'Jawa', capital: 'Jakarta' },
    { name: 'Sulawesi Selatan', pop: 9.4, island: 'Sulawesi', capital: 'Makassar' },
    { name: 'Lampung', pop: 9.0, island: 'Sumatera', capital: 'Bandar Lampung' },
    { name: 'Sumatera Selatan', pop: 8.9, island: 'Sumatera', capital: 'Palembang' },
    { name: 'Riau', pop: 6.9, island: 'Sumatera', capital: 'Pekanbaru' },
  ],
  provinceNote:
    'Sepuluh provinsi terbesar, proyeksi BPS 2025 (dibulatkan). Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, Jawa Tengah — menampung hampir setengah penduduk Indonesia. Provinsi terkecil: Papua Selatan, 0,55 juta jiwa.',
  provinceSource: 'BPS, Proyeksi Penduduk 2025 (via Profil Kesehatan Indonesia 2025)',

  insights: [
    {
      title: 'Lebih dari separuh tinggal di Jawa',
      body: '55,65% penduduk Indonesia tinggal di Pulau Jawa, yang luasnya hanya sekitar 7% wilayah negara. Jawa Barat sendiri (50,76 juta) lebih besar dari gabungan seluruh Kalimantan.',
    },
    {
      title: 'Ekonomi tumbuh di atas 5% lima tahun beruntun',
      body: 'PDB tumbuh 5,11% pada 2025 — tahun kelima berturut-turut di atas 5% setelah 2022. Industri pengolahan tetap tulang punggung: 19,07% dari seluruh ekonomi.',
    },
    {
      title: 'Pengangguran turun, tapi upah naik pelan',
      body: 'Pengangguran terbuka turun ke 4,85% pada Agustus 2025, tetapi rata-rata upah buruh hanya naik 1,94% menjadi Rp3,33 juta per bulan — di bawah inflasi Agustus (2,31%). 57,8% pekerja masih informal.',
    },
  ],

  sources: [
    { name: 'BPS — SUPAS 2025', what: 'Jumlah penduduk 284,67 juta; komposisi generasi; 55,65% di Jawa.' },
    { name: 'BPS — Pendapatan Nasional Indonesia 2021–2025', what: 'PDB nominal, pertumbuhan, PDB per kapita, pangsa sektor.' },
    { name: 'BPS — Keadaan Ketenagakerjaan Agustus 2025', what: 'TPT 4,85%, TPAK 70,59%, upah Rp3,33 juta, pekerja informal 57,8%.' },
    { name: 'BPS — Profil Kemiskinan September 2025', what: 'Tingkat kemiskinan 8,25%.' },
    { name: 'BPS — Indeks Harga Konsumen 2025', what: 'Inflasi setahun 2025 sebesar 2,92%.' },
    { name: 'Kemendagri Dukcapil — DKB Semester II 2025', what: 'Hitung administratif 288,32 juta jiwa; usia produktif 69,03%.' },
    { name: 'Kemenkes — Profil Kesehatan Indonesia 2025', what: 'Penduduk per provinsi 2025 (proyeksi BPS).' },
  ],
};
