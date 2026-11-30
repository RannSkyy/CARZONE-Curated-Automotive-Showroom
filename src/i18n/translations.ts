import {
  CurrencyCode,
  FuelType,
  InquiryType,
  Locale,
  SortOption,
} from '../types';
import {
  ABOUT_PILLARS,
  AboutPillar,
  FAQ_ITEMS,
  SHOWROOM_METRICS,
  TESTIMONIALS,
} from '../data/content';

export interface LocalizedStrings {
  nav: {
    home: string;
    cars: string;
    about: string;
    faq: string;
    contact: string;
    toggleMenuAria: string;
    savedGarageAria: string;
    conciergeAria: string;
    languageAria: string;
    currencyAria: string;
    backToTop: string;
    backToTopAria: string;
    filterInventoryTitle: string;
    closeFiltersAria: string;
  };
  filters: {
    heading: string;
    showAll: string;
    searchPlaceholder: string;
    searchAria: string;
    fuelType: string;
    clear: string;
    price: string;
    minSliderAria: string;
    maxSliderAria: string;
    minInputAria: string;
    maxInputAria: string;
    brands: string;
    allBrands: string;
  };
  grid: {
    inStock: string;
    filtersBtn: string;
    sortAria: string;
    viewModeAria: string;
    gridViewAria: string;
    listViewAria: string;
    savedBadge: string;
    viewDetailsPrefix: string;
    maxTorque: string;
    acceleration: string;
    topSpeed: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyReset: string;
  };
  modal: {
    closeAria: string;
    directPrice: string;
    drivetrain: string;
    transmission: string;
    mileage: string;
    inspection: string;
    inspectionValue: string;
    financeEstimator: string;
    perMonth: string;
    downPayment: string;
    termLength: string;
    monthsShort: string;
    saveToGarage: string;
    savedInGarage: string;
    bookTestDrive: string;
  };
  garage: {
    title: string;
    shortlistedSingular: string;
    shortlistedPlural: string;
    closeAria: string;
    emptyTitle: string;
    emptyDesc: string;
    removeAriaPrefix: string;
    combinedValue: string;
    estFinancing: string;
    perMonth: string;
    scheduleBtn: string;
  };
  account: {
    title: string;
    subtitle: string;
    closeAria: string;
    emptyTitle: string;
    emptyDesc: string;
    clearHistory: string;
    newInquiry: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    metrics: { value: string; label: string }[];
    pillars: AboutPillar[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    showAllPrefix: string;
    horizontalScroll: string;
    prevAria: string;
    nextAria: string;
    outOf5Suffix: string;
    challengeLabel: string;
    outcomeLabel: string;
    scrollHintPrefix: string;
    items: typeof TESTIMONIALS;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: typeof FAQ_ITEMS;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    studioTitle: string;
    studioAddress: string;
    hoursTitle: string;
    hoursValue: string;
    directTitle: string;
    directValue: string;
    fullName: string;
    email: string;
    phone: string;
    preferredDate: string;
    vehicleOfInterest: string;
    requestType: string;
    notes: string;
    notesPlaceholder: string;
    guaranteeNote: string;
    sendRequest: string;
    confirmedBadge: string;
    thankYouPrefix: string;
    confirmedLine1: string;
    confirmedLine2: string;
    confirmedLine3: string;
    confirmedLine4: string;
    referenceLabel: string;
    phoneLabel: string;
    submitAnother: string;
    prefillTestDrive: (model: string, year: number) => string;
    prefillQuote: (names: string) => string;
    showroomInquiryFallback: string;
  };
  footer: {
    copyright: string;
  };
  fuelLabels: Record<FuelType, string>;
  sortLabels: Record<SortOption, string>;
  inquiryTypeLabels: Record<InquiryType, string>;
  carDescriptions: Record<string, string>;
  currencyPrefix: Record<CurrencyCode, string>;
}

const EN_STRINGS: LocalizedStrings = {
  nav: {
    home: 'Home',
    cars: 'Cars',
    about: 'About Us',
    faq: 'FAQ',
    contact: 'Contact',
    toggleMenuAria: 'Toggle navigation menu',
    savedGarageAria: 'Open saved garage',
    conciergeAria: 'Open customer concierge inquiries',
    languageAria: 'Select language',
    currencyAria: 'Select currency',
    backToTop: 'Top',
    backToTopAria: 'Back to top',
    filterInventoryTitle: 'Filter Inventory',
    closeFiltersAria: 'Close filters',
  },
  filters: {
    heading: 'Filters',
    showAll: 'Show all',
    searchPlaceholder: 'Search...',
    searchAria: 'Search cars by model, brand, or color',
    fuelType: 'Fuel Type',
    clear: 'Clear',
    price: 'Price',
    minSliderAria: 'Minimum price slider',
    maxSliderAria: 'Maximum price slider',
    minInputAria: 'Minimum price',
    maxInputAria: 'Maximum price',
    brands: 'Brands',
    allBrands: 'All brands',
  },
  grid: {
    inStock: 'In Stock',
    filtersBtn: 'Filters',
    sortAria: 'Sort vehicles',
    viewModeAria: 'Layout view mode',
    gridViewAria: 'Grid view',
    listViewAria: 'List view',
    savedBadge: 'Saved',
    viewDetailsPrefix: 'View details for',
    maxTorque: 'Max Torque',
    acceleration: '0–100 km/h',
    topSpeed: 'Top Speed',
    emptyTitle: 'No vehicles match these filters',
    emptyDesc:
      'Try widening your price range or clearing brand and fuel type selections to inspect the full showroom inventory.',
    emptyReset: 'Show all vehicles',
  },
  modal: {
    closeAria: 'Close vehicle details',
    directPrice: 'Direct Showroom Price',
    drivetrain: 'Drivetrain',
    transmission: 'Transmission',
    mileage: 'Mileage',
    inspection: 'Inspection',
    inspectionValue: '180-Point Verified',
    financeEstimator: 'Finance Estimator (4.9% APR)',
    perMonth: '/ mo',
    downPayment: 'Down Payment',
    termLength: 'Term Length',
    monthsShort: 'mo',
    saveToGarage: 'Save to Garage',
    savedInGarage: 'Saved in Garage',
    bookTestDrive: 'Book Test Drive',
  },
  garage: {
    title: 'Saved Garage',
    shortlistedSingular: 'shortlisted vehicle',
    shortlistedPlural: 'shortlisted vehicles',
    closeAria: 'Close saved garage',
    emptyTitle: 'Your saved garage is empty',
    emptyDesc:
      'Click any vehicle card in the showroom to inspect specifications and save favorites for comparison.',
    removeAriaPrefix: 'from saved garage',
    combinedValue: 'Combined Portfolio Value',
    estFinancing: 'Est. 48-mo Financing (20% down)',
    perMonth: '/ mo',
    scheduleBtn: 'Schedule Test Drive for Selection',
  },
  account: {
    title: 'Concierge & Inquiries',
    subtitle: 'Your recent test drive & financing requests',
    closeAria: 'Close concierge portal',
    emptyTitle: 'No submitted inquiries yet',
    emptyDesc:
      'Book a test drive or request a financing quote in the Contact section to track your concierge requests here.',
    clearHistory: 'Clear history',
    newInquiry: 'New Inquiry',
  },
  about: {
    eyebrow: 'About CARZONE',
    heading: 'Engineered clarity from first inspection to doorstep handover',
    subtitle:
      'Every vehicle in our studio is vetted by master diagnostic technicians, priced transparently without showroom markups, and ready for immediate test drives or enclosed nationwide delivery.',
    metrics: [...SHOWROOM_METRICS],
    pillars: ABOUT_PILLARS,
  },
  testimonials: {
    eyebrow: 'Client Stories',
    heading: 'Verified experiences from recent CARZONE drivers',
    showAllPrefix: 'Show all',
    horizontalScroll: 'Horizontal scroll',
    prevAria: 'Scroll testimonials left',
    nextAria: 'Scroll testimonials right',
    outOf5Suffix: 'out of 5 stars',
    challengeLabel: 'Challenge:',
    outcomeLabel: 'Outcome:',
    scrollHintPrefix: 'Scroll or use arrows to view all',
    items: TESTIMONIALS,
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Frequently asked showroom questions',
    subtitle:
      'Clear answers on vehicle inspections, 14-day exchanges, EV battery certification, and test drive reservations.',
    items: FAQ_ITEMS,
  },
  contact: {
    eyebrow: 'Concierge & Test Drives',
    heading: 'Reserve your studio test drive or financing brief',
    subtitle:
      'Select any in-stock vehicle and send your preferred appointment window. Our showroom specialists respond within 30 minutes during studio hours.',
    studioTitle: 'CARZONE Flagship Studio',
    studioAddress: '480 Maximilianstraße, Munich · Private Visitor Parking',
    hoursTitle: 'Showroom Hours',
    hoursValue: 'Mon – Sat: 09:00 – 19:30 · Sun: Private Appointment',
    directTitle: 'Direct Concierge',
    directValue: '+49 89 4120 9800 · concierge@carzone.studio',
    fullName: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    preferredDate: 'Preferred Appointment Date',
    vehicleOfInterest: 'Vehicle of Interest',
    requestType: 'Request Type',
    notes: 'Notes or Questions',
    notesPlaceholder:
      'Share your preferred test drive time, trade-in vehicle details, or financing preferences...',
    guaranteeNote: 'Protected by CARZONE 14-day exchange guarantee.',
    sendRequest: 'Send Request',
    confirmedBadge: 'Request Confirmed',
    thankYouPrefix: 'Thank you,',
    confirmedLine1: 'Your',
    confirmedLine2: 'request for the',
    confirmedLine3: 'has been logged for',
    confirmedLine4: 'A specialist will contact',
    referenceLabel: 'Reference:',
    phoneLabel: 'Phone:',
    submitAnother: 'Submit Another Request',
    prefillTestDrive: (model, year) =>
      `I would like to schedule a studio test drive for the ${model} (${year}).`,
    prefillQuote: (names) =>
      `Requesting a financing and test-drive schedule for my saved shortlist: ${names}.`,
    showroomInquiryFallback: 'Showroom Inquiry',
  },
  footer: {
    copyright: '© 2026 CARZONE Studio. All rights reserved.',
  },
  fuelLabels: {
    Gasoline: 'Gasoline',
    Diesel: 'Diesel',
    'Plug-in Hybrid': 'Plug-in Hybrid',
    Hybrid: 'Hybrid',
    LPG: 'LPG',
    Electric: 'Electric',
    Hydrogen: 'Hydrogen',
  },
  sortLabels: {
    popular: 'Popular',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    'acceleration-asc': 'Fastest 0–100',
    'speed-desc': 'Highest Top Speed',
  },
  inquiryTypeLabels: {
    'Test Drive': 'Test Drive',
    'Financing Quote': 'Financing Quote',
    'Trade-In Appraisal': 'Trade-In Appraisal',
    'General Question': 'General Question',
  },
  carDescriptions: {},
  currencyPrefix: {
    USD: '$',
    IDR: 'Rp',
  },
};

const ID_STRINGS: LocalizedStrings = {
  nav: {
    home: 'Beranda',
    cars: 'Mobil',
    about: 'Tentang Kami',
    faq: 'FAQ',
    contact: 'Kontak',
    toggleMenuAria: 'Buka menu navigasi',
    savedGarageAria: 'Buka garasi tersimpan',
    conciergeAria: 'Buka portal permintaan pelanggan',
    languageAria: 'Pilih bahasa',
    currencyAria: 'Pilih mata uang',
    backToTop: 'Atas',
    backToTopAria: 'Kembali ke atas',
    filterInventoryTitle: 'Filter Inventaris',
    closeFiltersAria: 'Tutup filter',
  },
  filters: {
    heading: 'Filter',
    showAll: 'Tampilkan semua',
    searchPlaceholder: 'Cari mobil...',
    searchAria: 'Cari mobil berdasarkan model, merek, atau warna',
    fuelType: 'Bahan Bakar',
    clear: 'Hapus',
    price: 'Harga',
    minSliderAria: 'Penggeser harga minimum',
    maxSliderAria: 'Penggeser harga maksimum',
    minInputAria: 'Harga minimum',
    maxInputAria: 'Harga maksimum',
    brands: 'Merek',
    allBrands: 'Semua merek',
  },
  grid: {
    inStock: 'Tersedia',
    filtersBtn: 'Filter',
    sortAria: 'Urutkan kendaraan',
    viewModeAria: 'Mode tampilan daftar',
    gridViewAria: 'Tampilan grid',
    listViewAria: 'Tampilan daftar',
    savedBadge: 'Tersimpan',
    viewDetailsPrefix: 'Lihat detail untuk',
    maxTorque: 'Torsi Maks',
    acceleration: '0–100 km/jam',
    topSpeed: 'Kecepatan Maks',
    emptyTitle: 'Tidak ada kendaraan yang sesuai filter',
    emptyDesc:
      'Coba perluas rentang harga atau hapus pilihan merek dan bahan bakar untuk melihat seluruh stok showroom.',
    emptyReset: 'Tampilkan semua mobil',
  },
  modal: {
    closeAria: 'Tutup detail kendaraan',
    directPrice: 'Harga Showroom Langsung',
    drivetrain: 'Penggerak',
    transmission: 'Transmisi',
    mileage: 'Jarak Tempuh',
    inspection: 'Inspeksi',
    inspectionValue: 'Terverifikasi 180 Titik',
    financeEstimator: 'Simulasi Cicilan (Bunga 4,9%/thn)',
    perMonth: '/ bln',
    downPayment: 'Uang Muka',
    termLength: 'Tenor',
    monthsShort: 'bln',
    saveToGarage: 'Simpan ke Garasi',
    savedInGarage: 'Tersimpan di Garasi',
    bookTestDrive: 'Jadwalkan Test Drive',
  },
  garage: {
    title: 'Garasi Tersimpan',
    shortlistedSingular: 'mobil dipilih',
    shortlistedPlural: 'mobil dipilih',
    closeAria: 'Tutup garasi tersimpan',
    emptyTitle: 'Garasi tersimpan Anda masih kosong',
    emptyDesc:
      'Klik kartu kendaraan mana saja di showroom untuk melihat spesifikasi lengkap dan menyimpannya sebagai favorit.',
    removeAriaPrefix: 'dari garasi tersimpan',
    combinedValue: 'Total Nilai Pilihan',
    estFinancing: 'Est. Cicilan 48 bln (DP 20%)',
    perMonth: '/ bln',
    scheduleBtn: 'Jadwalkan Test Drive Pilihan',
  },
  account: {
    title: 'Concierge & Permintaan',
    subtitle: 'Riwayat permintaan test drive & pembiayaan Anda',
    closeAria: 'Tutup portal concierge',
    emptyTitle: 'Belum ada permintaan terkirim',
    emptyDesc:
      'Jadwalkan test drive atau minta simulasi pembiayaan di bagian Kontak untuk melacak permintaan Anda di sini.',
    clearHistory: 'Hapus riwayat',
    newInquiry: 'Buat Permintaan Baru',
  },
  about: {
    eyebrow: 'Tentang CARZONE',
    heading: 'Kejelasan teknis dari inspeksi awal hingga serah terima',
    subtitle:
      'Setiap kendaraan di studio kami diperiksa teknisi diagnostik bersertifikat, diberi harga transparan tanpa biaya tersembunyi, dan siap test drive maupun pengiriman tertutup.',
    metrics: [
      { value: '180 Titik', label: 'Inspeksi Diagnostik & Ketebalan Cat' },
      { value: '48 Jam', label: 'Pengiriman Tertutup Langsung ke Rumah' },
      { value: '14 Hari', label: 'Garansi Tukar & Pengembalian' },
      { value: '4.9 / 5.0', label: 'Skor Kepuasan Pembeli Terverifikasi' },
    ],
    pillars: [
      {
        index: '01.',
        title: 'Riwayat Servis Terverifikasi Telemetri',
        metric: '100% Riwayat Servis Lengkap',
        description:
          'Setiap kendaraan menjalani pemetaan ketebalan cat ultrasonik, sertifikasi kesehatan baterai (SOH), dan uji telemetri sasis sebelum masuk daftar stok.',
      },
      {
        index: '02.',
        title: 'Harga Transparan Tanpa Biaya Tambahan',
        metric: 'Tanpa Markup Showroom',
        description:
          'Harga tertera sudah mencakup persiapan pra-kirim, garansi powertrain menyeluruh 12 bulan, serta pengurusan dokumen digital instan.',
      },
      {
        index: '03.',
        title: 'Test Drive Studio atau di Rumah',
        metric: 'Janji Temu Fleksibel',
        description:
          'Pesan mobil yang tersedia secara daring untuk rute privat 45 menit dari showroom kami atau minta spesialis membawanya langsung ke rumah Anda.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Kisah Pelanggan',
    heading: 'Pengalaman terverifikasi dari pengemudi CARZONE terbaru',
    showAllPrefix: 'Tampilkan semua',
    horizontalScroll: 'Scroll horizontal',
    prevAria: 'Geser testimoni ke kiri',
    nextAria: 'Geser testimoni ke kanan',
    outOf5Suffix: 'dari 5 bintang',
    challengeLabel: 'Tantangan:',
    outcomeLabel: 'Hasil:',
    scrollHintPrefix: 'Gulir atau gunakan panah untuk melihat semua',
    items: [
      {
        id: 'test-1',
        name: 'Henrik Lindqvist',
        role: 'Arsitek Utama',
        city: 'Zurich',
        vehicle: 'BMW X5 M Competition',
        rating: 5,
        before: 'Menghabiskan tiga minggu membandingkan spesifikasi dealer yang berbeda-beda.',
        outcome: 'Menyelesaikan pembiayaan dan menerima unit dalam 36 jam.',
        quote:
          'CARZONE mencantumkan kurva torsi, ketebalan cat, dan harga transparan sejak awal. BMW X5 M Competition saya tiba sempurna dengan pengangkut tertutup dua hari kemudian.',
      },
      {
        id: 'test-2',
        name: 'Clara Vermeulen',
        role: 'Direktur Produk',
        city: 'Amsterdam',
        vehicle: 'BMW M235i xDrive Gran Coupé',
        rating: 5,
        before: 'Ragu beralih dari mesin diesel ke Gran Coupé penggerak semua roda.',
        outcome: 'Menjadwalkan test drive beruntun dan tukar tambah tanpa hambatan.',
        quote:
          'Membandingkan X2 dan M235i Gran Coupé berdampingan di garasi tersimpan membuat keputusan sangat mudah. Penilaian tukar tambah sesuai dengan penawaran daring.',
      },
      {
        id: 'test-3',
        name: 'Mateo Alvarez',
        role: 'Insinyur Dirgantara',
        city: 'Munich',
        vehicle: 'Mercedes-AMG GT 43 4-Door',
        rating: 5,
        before: 'Membutuhkan catatan telemetri cold-start dan suspensi yang terdokumentasi.',
        outcome: 'Menerima laporan inspeksi 180 titik lengkap sebelum berkunjung.',
        quote:
          'Tanpa tekanan penjualan atau biaya admin tersembunyi—hanya data teknis lengkap dan grand tourer mulus yang siap diuji tepat pukul 09.00 pagi.',
      },
      {
        id: 'test-4',
        name: 'Nadia Kusuma',
        role: 'Produser Kreatif',
        city: 'Singapura',
        vehicle: 'Hyundai IONIQ 5 AWD',
        rating: 5,
        before: 'Khawatir mengenai penurunan kapasitas baterai mobil listrik.',
        outcome: 'Mendapat sertifikat SOH 98,4% dan instalasi wallbox di rumah.',
        quote:
          'Laporan kesehatan baterai memberi saya ketenangan penuh. Filter histogram harga membantu menemukan varian yang tepat sesuai anggaran bulanan saya.',
      },
      {
        id: 'test-5',
        name: 'Daniel Vance',
        role: 'Mitra Ventura',
        city: 'London',
        vehicle: 'Range Rover Velar D300',
        rating: 5,
        before: 'Sebelumnya menunggu berbulan-bulan antrean alokasi showroom konvensional.',
        outcome: 'Langsung membawa pulang Velar British Racing Green di minggu yang sama.',
        quote:
          'Setiap mobil bertanda Tersedia benar-benar siap di studio mereka. Tim concierge mengurus asuransi, pelat nomor, dan serah terima kurang dari 40 menit.',
      },
      {
        id: 'test-6',
        name: 'Sora Takahashi',
        role: 'Desainer Industri',
        city: 'Tokyo',
        vehicle: 'BMW M2 Competition',
        rating: 5,
        before: 'Mencari M2 Hockenheim Grey dengan riwayat bebas penggunaan sirkuit.',
        outcome: 'Mendapat unit kilometer rendah bersertifikat dengan garansi 24 bulan.',
        quote:
          'Rincian spesifikasi daring dan kalkulator cicilan bulanan sesuai hingga angka terakhir pada kontrak final. Pengalaman membeli mobil yang sangat menyenangkan.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Pertanyaan yang sering diajukan di showroom',
    subtitle:
      'Jawaban jelas seputar inspeksi kendaraan, garansi tukar 14 hari, sertifikasi baterai EV, dan reservasi test drive.',
    items: [
      {
        id: 'faq-1',
        question: 'Apakah seluruh mobil pada daftar "Tersedia" siap langsung dikirim atau diuji?',
        answer:
          'Ya. Setiap kendaraan di katalog kami telah lulus inspeksi teknis 180 titik dan terparkir di studio berpendingin udara kami, siap untuk test drive hari yang sama atau pengiriman tertutup dalam 48 jam.',
      },
      {
        id: 'faq-2',
        question: 'Bagaimana ketentuan garansi dan jaminan tukar 14 hari?',
        answer:
          'Setiap pembelian di CARZONE mencakup garansi powertrain dan kelistrikan 12 bulan serta jaminan pengembalian dana atau penukaran unit 14 hari / 500 km apabila tidak sesuai kebutuhan Anda.',
      },
      {
        id: 'faq-3',
        question: 'Apakah saya bisa menjadwalkan test drive atau memesan mobil secara daring?',
        answer:
          'Klik kartu mobil mana saja atau tombol panahnya untuk melihat spesifikasi lengkap, menghitung simulasi cicilan Rupiah/Dolar, menyimpannya ke Garasi, atau langsung mengisi formulir pemesanan test drive di bawah.',
      },
      {
        id: 'faq-4',
        question: 'Apakah tersedia layanan tukar tambah dan simulasi kredit?',
        answer:
          'Ya. Kami menyediakan taksiran tukar tambah instan sebagai uang muka serta paket pembiayaan fleksibel 24 hingga 72 bulan mulai bunga 4,9% per tahun.',
      },
      {
        id: 'faq-5',
        question: 'Laporan inspeksi apa saja yang disertakan untuk model Hybrid dan Listrik?',
        answer:
          'Kendaraan elektrifikasi dilengkapi sertifikat Battery State-of-Health (SOH), pengecekan inverter tegangan tinggi, serta pengujian kurva pengisian cepat DC di samping inspeksi bodi dan ketebalan cat.',
      },
    ],
  },
  contact: {
    eyebrow: 'Concierge & Test Drive',
    heading: 'Jadwalkan test drive studio atau konsultasi pembiayaan',
    subtitle:
      'Pilih kendaraan yang tersedia dan kirimkan jadwal kunjungan pilihan Anda. Spesialis showroom kami akan merespons dalam 30 menit selama jam operasional.',
    studioTitle: 'CARZONE Flagship Studio',
    studioAddress: '480 Maximilianstraße, Munich · Parkir Privat Pengunjung',
    hoursTitle: 'Jam Operasional Showroom',
    hoursValue: 'Sen – Sab: 09:00 – 19:30 · Min: Dengan Perjanjian',
    directTitle: 'Layanan Concierge Langsung',
    directValue: '+49 89 4120 9800 · concierge@carzone.studio',
    fullName: 'Nama Lengkap',
    email: 'Alamat Email',
    phone: 'Nomor Telepon',
    preferredDate: 'Tanggal Kunjungan Pilihan',
    vehicleOfInterest: 'Kendaraan yang Diminati',
    requestType: 'Jenis Permintaan',
    notes: 'Catatan atau Pertanyaan',
    notesPlaceholder:
      'Tuliskan jam test drive pilihan Anda, detail kendaraan tukar tambah, atau preferensi pembiayaan...',
    guaranteeNote: 'Dilindungi garansi tukar 14 hari CARZONE.',
    sendRequest: 'Kirim Permintaan',
    confirmedBadge: 'Permintaan Diterima',
    thankYouPrefix: 'Terima kasih,',
    confirmedLine1: 'Permintaan',
    confirmedLine2: 'Anda untuk unit',
    confirmedLine3: 'telah tercatat untuk tanggal',
    confirmedLine4: 'Spesialis kami akan segera menghubungi',
    referenceLabel: 'Nomor Referensi:',
    phoneLabel: 'Telepon:',
    submitAnother: 'Kirim Permintaan Lain',
    prefillTestDrive: (model, year) =>
      `Saya ingin menjadwalkan test drive di studio untuk unit ${model} (${year}).`,
    prefillQuote: (names) =>
      `Saya ingin meminta simulasi pembiayaan dan jadwal test drive untuk daftar garasi saya: ${names}.`,
    showroomInquiryFallback: 'Pertanyaan Showroom',
  },
  footer: {
    copyright: '© 2026 CARZONE Studio. Seluruh hak cipta dilindungi.',
  },
  fuelLabels: {
    Gasoline: 'Bensin',
    Diesel: 'Diesel',
    'Plug-in Hybrid': 'Plug-in Hybrid',
    Hybrid: 'Hybrid',
    LPG: 'LPG',
    Electric: 'Listrik',
    Hydrogen: 'Hidrogen',
  },
  sortLabels: {
    popular: 'Populer',
    'price-asc': 'Harga: Terendah',
    'price-desc': 'Harga: Tertinggi',
    'acceleration-asc': '0–100 Tercepat',
    'speed-desc': 'Kecepatan Tertinggi',
  },
  inquiryTypeLabels: {
    'Test Drive': 'Test Drive',
    'Financing Quote': 'Simulasi Pembiayaan',
    'Trade-In Appraisal': 'Taksiran Tukar Tambah',
    'General Question': 'Pertanyaan Umum',
  },
  carDescriptions: {
    'bmw-x5-m':
      'SAV flagship bermesin V8 4.4L TwinPower Turbo berkelir Isle of Man Green dengan suspensi M adaptif, kabin kulit Merino, dan rem M Compound.',
    'bmw-x2-sdrive20i':
      'Coupe-crossover perkotaan berdesain dinamis dengan pengendalian responsif, paket eksterior M Sport, dan atap kaca panoramik.',
    'bmw-m2-competition':
      'Coupe performa dua pintu bermesin enam silinder segaris twin-turbo dengan velg forged M, splitter karbon depan, dan keseimbangan penggerak belakang.',
    'bmw-m235i-gran-coupe':
      'Gran Coupé empat pintu tanpa bingkai jendela dengan diferensial mekanis Torsen, rem M Sport, dan sistem audio Harman Kardon.',
    'bmw-x5-xdrive40d':
      'SUV diesel mild-hybrid 48V enam silinder segaris bertorsi 700 Nm untuk perjalanan jauh yang senyap dengan suspensi udara dua poros.',
    'bmw-220d-gran-coupe':
      'Gran Coupé empat pintu hemat bahan bakar (4,5 L/100 km) yang dilengkapi jok M Sport dan kokpit digital BMW Live Cockpit Professional.',
    'bmw-x2-xdrive25e':
      'SAC kompak plug-in hybrid yang memadukan mobilitas listrik senyap di dalam kota dengan traksi penggerak empat roda.',
    'bmw-x5-xdrive45e':
      'SAV plug-in hybrid enam silinder segaris dengan jangkauan listrik murni hingga 86 km, kaca akustik, serta pengatur suhu 4 zona.',
    'mercedes-amg-gt43':
      'Coupe 4-pintu AMG GT dengan gril Panamericana, mesin enam silinder segaris EQ Boost, spoiler belakang aktif, dan audio Burmester 3D.',
    'vw-golf-r':
      'Hot hatch berpenggerak semua roda 320 PS dengan diferensial belakang torque-vectoring, mode Drift, serta velg Estoril 19 inci.',
    'hyundai-ioniq5-awd':
      'Mobil listrik pengisian ultra-cepat 800 volt dengan lampu pixel parametrik, pengisian 10–80% dalam 18 menit, dan kursi rebah ekstra nyaman.',
    'toyota-rav4-phev':
      'SUV hybrid motor ganda bertenaga 306 hp yang memadukan jangkauan listrik harian 75 km dengan keandalan khas Toyota dan atap panoramik.',
    'mazda-cx60-phev':
      'SUV mewah Jepang dengan kulit Nappa Takumi, aksen kayu maple, serta teknologi stabilitas Kinematic Posture Control.',
    'land-rover-velar-d300':
      'Minimalisme arsitektural Inggris dengan suspensi udara elektronik, gagang pintu rata bodi, sistem audio Meridian 3D, dan torsi 650 Nm.',
  },
  currencyPrefix: {
    USD: '$',
    IDR: 'Rp',
  },
};

export function getStrings(locale: Locale): LocalizedStrings {
  return locale === 'id' ? ID_STRINGS : EN_STRINGS;
}
