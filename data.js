/* SADAYA – semua konten di satu tempat (NFR-4).
   Ubah teks / tambah menu di sini; tata letak ada di styles.css dan app.js. */
window.SADAYA = {
  brand: {
    name: "SADAYA",
    tagline: "Sarana Akses Digital Layanan",
    subTagline: "Samsat Pajajaran",
    title: "SAMSAT PAJAJARAN",
    subtitle: "Bale Asri Pusdai",
    // Foto gedung: isi dengan path foto, mis. "img/building.jpg". Kosong = ilustrasi placeholder.
    photo: "img/building.jpg",
    // Plakat logo utuh (gambar). Kosong = plakat dirakit dari `logos` di bawah.
    plaque: "img/logo-plaque.png",
    // Logo: isi `img` dengan path file logo bila sudah ada; kosong = placeholder.
    // `ph` = gaya placeholder: "flower" (emblem + teks), "shield" (lambang), "word" (teks).
    logos: [
      { label: "SAMSAT PAJAJARAN", img: "", ph: "flower" },
      { label: "Sekretariat Pembina Samsat", img: "img/logo-tps.svg", ph: "shield" },
      { label: "bank bjb", img: "img/logo-bjb.png", ph: "word" }
    ]
  },

  contacts: {
    // Nomor call center (format "tel:..."). Kosong = tampil "TBD".
    callCenter: "tel:150410",
    whatsapp: "https://wa.me/6281122301818",
    whatsappDisplay: "0811-2230-1818",
    // URL website resmi. Kosong = tampil "TBD".
    website: "https://bapenda.jabarprov.go.id/samsat/pajajaran"
  },

  /* Menu beranda (urutan = urutan grid 3 kolom). `new: true` = menu baru. */
  menu: [
    { id: "persyaratan", label: "Persyaratan", href: "persyaratan.html",
      desc: "Persyaratan untuk setiap layanan Samsat." },
    { id: "layanan", label: "Layanan Samsat Pajajaran",
      // Diarahkan ke halaman layanan resmi Bapenda Jabar (layanan.html tidak lagi dipakai dari beranda).
      href: "https://bapenda.jabarprov.go.id/samsat/pajajaran/layanan",
      desc: "Daftar layanan yang tersedia di Samsat Pajajaran." },
    // Diarahkan ke lokasi Samsat Bale Asri Pusdai di Google Maps.
    { id: "bale-asri", label: "Samsat Bale Asri Pusdai", href: "https://maps.app.goo.gl/d89FA4jQcv2YAGRi6" },
    { id: "jadwal", label: "Jadwal Samsat Keliling", href: "jadwal-samsat-keliling.html",
      desc: "Jadwal dan lokasi layanan Samsat Keliling." },
    // Membuka halaman Tanya Jawab (samsat-bale-asri-pusdai.html).
    { id: "berita", label: "Berita & Informasi", href: "samsat-bale-asri-pusdai.html",
      desc: "Berita dan pengumuman terbaru dari Samsat Pajajaran." },
    { id: "pengaduan", label: "Pengaduan & Apresiasi",
      // Diarahkan ke Curhat Samsat Jabar (Pandawa) untuk wilayah Samsat Pajajaran.
      href: "https://bapenda.jabarprov.go.id/pandawa/curhat-samsat-jabar?kd_wil=12000",
      desc: "Sampaikan pengaduan dan apresiasi Anda." }
  ],

  /* Virtual Tour 360° (virtual-tour.html). Tiap scene = satu foto 360.
     `image`  = foto panorama. Foto 360 penuh (rasio 2:1) cukup `vaov: 180`; foto yang tidak menangkap
                langit-langit / lantai penuh isi `vaov` = 360 × tinggi ÷ lebar (mis. 4096×1602 → 140.8).
     `yaw` / `pitch` = arah pandang awal (derajat; yaw 0 = tengah foto, + ke kanan; pitch + ke atas).
     `links` = tombol pintu: `to` = id scene tujuan, `yaw`/`pitch` = posisi tombol di foto,
               `arriveYaw` = arah pandang saat tiba di scene tujuan (opsional).
     `minPitch` / `maxPitch` = batas pandang bawah / atas (opsional; default = tepi foto).
     `demo: true` = scene contoh (foto asli menyusul), diberi label di layar. */
  tour: {
    heading: "Virtual Tour",
    sub: "Samsat Pajajaran 360°",
    desc: "Jelajahi ruangan Samsat Pajajaran dari ponsel Anda.",
    first: "ruang-aplikasi",
    scenes: [
      { id: "ruang-aplikasi", title: "Ruang Aplikasi", image: "img/tour/ruang-aplikasi.jpg", vaov: 140.8,
        yaw: 18, pitch: 0,
        links: [
          { to: "lobby", label: "Lobby", yaw: 34, pitch: -4, arriveYaw: -44 }
        ] },
      { id: "lobby", title: "Lobby", image: "img/tour/lobby.jpg", vaov: 143.6,
        maxPitch: 58, // bagian atas foto ada celah hitam hasil sambungan
        yaw: -44, pitch: 0,
        links: [
          { to: "ruang-aplikasi", label: "Ruang Aplikasi", yaw: 136, pitch: -5, arriveYaw: 18 }
        ] }
    ]
  },

  /* Halaman Tanya Jawab – dalam menu "Samsat Bale Asri Pusdai" (FR-3). Boleh pakai **tebal**. */
  faq: {
    heading: "TANYA JAWAB",
    sub: "Seputar Layanan",
    place: "Samsat Induk Kota Bandung I Pajajaran – Bale Asri Pusdai",
    items: [
      { q: "Apakah pelayanan Samsat Pajajaran di Bale Asri Pusdai bersifat permanen atau sementara?",
        a: "Pelayanan Samsat Induk Kota Bandung I (Samsat Pajajaran) di Gedung Bale Asri Pusdai bersifat **permanen**." },
      { q: "Apakah saat ini ada program pemutihan pajak kendaraan bermotor?",
        a: "Untuk saat ini, **belum terdapat rencana** pelaksanaan program pemutihan pajak kendaraan bermotor di Provinsi Jawa Barat. Untuk mendapatkan informasi dan perkembangan terbaru, Baraya dapat mengikuti media sosial resmi Samsat Pajajaran." },
      { q: "Apakah pembayaran pajak kendaraan 5 tahunan dapat dilakukan di Samsat Pajajaran untuk kendaraan yang terdaftar di Samsat Soekarno-Hatta atau Kawaluyaan?",
        a: "Untuk saat ini, pembayaran pajak kendaraan 5 tahunan masih harus dilakukan di Samsat Induk tempat kendaraan tersebut terdaftar." },
      { q: "Apakah Samsat Induk Kota Bandung I di Bale Asri Pusdai sudah melayani pembayaran pajak 5 tahunan untuk seluruh wilayah Samsat?",
        a: "Belum. Saat ini, pelayanan pajak kendaraan 5 tahunan di Samsat Induk Kota Bandung I, Gedung Bale Asri Pusdai, hanya melayani kendaraan yang terdaftar di wilayah Kota Bandung bagian barat." },
      { q: "Apakah Gedung Eks Samsat Pajajaran masih beroperasional?",
        a: "Ya, Gedung Eks Samsat Pajajaran masih beroperasional dan tetap melayani pembayaran pajak kendaraan tahunan." },
      { q: "Di mana masyarakat dapat mengetahui jadwal dan lokasi layanan Samsat Keliling?",
        a: "Untuk saat ini, jadwal terbaru layanan Samsat Keliling belum tersedia. Informasi jadwal dan lokasi pelayanan akan disampaikan melalui media sosial resmi Samsat Pajajaran setelah terdapat pembaruan." },
      { q: "Apakah Samsat Digital Terminal Leuwipanjang melayani pembayaran pajak kendaraan 5 tahunan?",
        a: "Ya. Kendaraan yang terdaftar di wilayah Samsat Kota Bandung I (Pajajaran) masih dapat melakukan pembayaran pajak 5 tahunan di Samsat Digital Terminal Leuwipanjang." }
    ]
  },

  /* Halaman Jadwal Samsat Keliling (sumber: banner Samsat Pajajaran, lihat docs/jadwal-samsat-keliling-v2.md).
     Tiap hari: `jam` = jam layanan hari itu; `stops` = lokasi layanan. `jam` di stop menimpa jam hari.
     `unit` = label layanan (default "Samling I" / "Samling II" sesuai urutan); `kind` = gaya label (nongki / minggu).
     `spot` = nama lokasi, `at` = jalan / kawasan (opsional). Pencarian Maps memakai spot + at + "Bandung". */
  jadwal: {
    heading: "SAMSAT KELILING",
    sub: "Jadwal Layanan",
    intro: "Pilih hari untuk melihat lokasi Samsat Keliling (Samling), Samsat Nongki, dan Samsat Minggu.",
    days: [
      { id: "senin", label: "Senin", short: "Sen", jam: "08.30 – 14.00",
        stops: [
          { spot: "Yogya Sumbersari", at: "Sumbersari Indah" },
          { spot: "Polsek Astana Anyar", at: "Jl. Astana Anyar" }
        ] },
      { id: "selasa", label: "Selasa", short: "Sel", jam: "08.30 – 14.00",
        stops: [
          { spot: "BPK RI Perwakilan Jabar", at: "Jl. Mohammad Toha" },
          { spot: "Honda IBRM Cicendo", at: "Jl. Cicendo" },
          { unit: "Samsat Nongki", kind: "nongki", spot: "Miko Mall Kopo", at: "Kopo", jam: "15.00 – 18.00" }
        ] },
      { id: "rabu", label: "Rabu", short: "Rab", jam: "08.30 – 14.00",
        stops: [
          { spot: "Masjid Besar Cipaganti", at: "Jl. Cipaganti" },
          { spot: "Pasar Baru Trade Center", at: "Jl. Oto Iskandar Dinata" }
        ] },
      { id: "kamis", label: "Kamis", short: "Kam", jam: "08.30 – 14.00",
        stops: [
          { spot: "Komplek Singgasana Pradana", at: "Cibaduyut" },
          { spot: "Yogya Sumbersari", at: "Sumbersari Indah" }
        ] },
      { id: "jumat", label: "Jumat", short: "Jum", jam: "08.30 – 14.00",
        stops: [
          { spot: "Polsek Astana Anyar", at: "Jl. Astana Anyar" },
          { spot: "Masjid Besar Cipaganti", at: "Jl. Cipaganti" },
          { unit: "Samsat Nongki", kind: "nongki", spot: "McDonald's Pasir Koja", at: "Pasirkoja", jam: "15.00 – 18.00" }
        ] },
      { id: "sabtu", label: "Sabtu", short: "Sab", jam: "08.30 – 11.00",
        stops: [
          { spot: "ITC Kebon Kalapa", at: "Kebon Kalapa" },
          { spot: "Perempatan Jamika", at: "Jamika" }
        ] },
      { id: "minggu", label: "Minggu", short: "Min", jam: "08.00 – 11.00",
        stops: [
          { unit: "Samsat Minggu", kind: "minggu", spot: "Outlet Pajajaran No. 88", at: "Jl. Pajajaran No. 88" },
          { unit: "Samsat Minggu", kind: "minggu", spot: "Kantor Kelurahan Isola", at: "Jl. Gegerkalong Girang No. 2" }
        ] }
    ],
    hours: [
      { d: "Samling · Senin – Jumat", t: "08.30 – 14.00 WIB" },
      { d: "Samling · Sabtu", t: "08.30 – 11.00 WIB" },
      { d: "Nongki · Selasa & Jumat", t: "15.00 – 18.00 WIB" },
      { d: "Samsat Minggu", t: "08.00 – 11.00 WIB" }
    ]
  },

  /* Halaman Persyaratan (sumber: banner P3DW Pajajaran, lihat docs/persyaratan-layanan.md).
     Item dokumen: "teks" atau ["teks", "catatan"]. Catatan diawali "Jika"/"Khusus" tampil sebagai label kondisi.
     `cek: true` = item cek fisik, ditautkan ke SOP Cek Fisik. */
  persyaratan: {
    heading: "PERSYARATAN",
    sub: "Layanan Samsat",
    intro: "Pilih jenis pemilik kendaraan, lalu buka layanan untuk melihat dokumen yang perlu dibawa.",
    owners: [
      { id: "perorangan", label: "Perorangan" },
      { id: "badan", label: "PT / Badan Hukum" }
    ],
    basis: "UU No. 22 Tahun 2009, Perpres No. 4 Tahun 2025, Perpol No. 7 Tahun 2021",
    services: [
      { id: "pajak-tahunan", icon: "tahunan", title: "Pajak Tahunan",
        desc: "Pembayaran pajak kendaraan setiap tahun.",
        perorangan: ["STNK asli", "KTP asli pemilik kendaraan"],
        badan: [
          "STNK asli",
          "KTP asli pemilik kendaraan",
          "Fotocopy KTP pimpinan / penanggung jawab",
          "Kop surat keterangan yang ditandatangani pimpinan perusahaan",
          "NPWP",
          "NIB + lampiran"
        ] },
      { id: "pajak-5-tahunan", icon: "lima", title: "Perpanjangan Pajak 5 Tahunan",
        desc: "Perpanjangan STNK dan penggantian pelat nomor.",
        perorangan: [
          "STNK asli",
          "KTP asli pemilik",
          ["BPKB asli + fotocopy legalisir BPKB", "Jika diagunkan: lampirkan surat keterangan dari bank atau leasing terkait, dengan kop surat dan tanda tangan basah"],
          ["Surat kuasa bermaterai + fotocopy KTP penerima kuasa", "Jika diwakilkan"],
          { t: "Cek fisik", n: "Kendaraan dihadirkan", cek: true },
          "Fotocopy 1 rangkap"
        ],
        badan: [
          "STNK asli",
          ["BPKB asli", "Tidak diagunkan"],
          "Fotocopy KTP pimpinan / penanggung jawab",
          "Kop surat keterangan yang ditandatangani pimpinan perusahaan",
          "NPWP",
          "NIB + lampiran",
          { t: "Cek fisik", n: "Kendaraan dihadirkan", cek: true },
          ["Surat kuasa bermaterai + fotocopy KTP penerima kuasa", "Jika diwakilkan"],
          "Fotocopy 1 rangkap"
        ] },
      { id: "bbn-2", icon: "bbn", title: "BBN II (Balik Nama)",
        desc: "Balik nama kendaraan ke pemilik baru.",
        perorangan: [
          "BPKB asli",
          "STNK asli",
          ["KTP asli pemilik baru", "Yang akan diatasnamakan"],
          "Kwitansi jual beli bermaterai / surat pelepasan kendaraan dari atas nama perusahaan",
          { t: "Cek fisik", n: "Kendaraan dihadirkan", cek: true },
          ["Surat kuasa bermaterai + fotocopy KTP penerima kuasa", "Jika diwakilkan"],
          "Arsip Polri",
          "Fotocopy 2 rangkap"
        ],
        badan: [
          "BPKB asli",
          "STNK asli",
          "Fotocopy KTP pimpinan / penanggung jawab",
          "Kwitansi jual beli bermaterai / surat pelepasan kendaraan dari atas nama perusahaan",
          ["Surat keterangan kepemilikan kendaraan", "Dengan kop surat, tanda tangan basah, dan stempel perusahaan"],
          ["Surat kuasa bermaterai + fotocopy KTP yang diberi kuasa", "Jika diwakilkan"],
          "NPWP",
          "Izin lokasi",
          "NIB + lampiran",
          "Fotocopy 2 rangkap",
          "Arsip Polri",
          { t: "Cek fisik", n: "Kendaraan dihadirkan", cek: true }
        ] },
      { id: "duplikat-stnk", icon: "duplikat", title: "Duplikat STNK",
        desc: "Penggantian STNK yang hilang.",
        // Satu daftar untuk semua pemilik
        all: [
          "BPKB asli",
          "Surat kehilangan asli",
          "KTP asli atas nama di STNK",
          ["Kop surat pengantar, fotocopy NPWP, dan NIB + lampiran", "Khusus kendaraan atas nama perusahaan / badan hukum"],
          ["Surat kuasa bermaterai cukup + fotocopy KTP yang diberi kuasa", "Jika diwakilkan"],
          { t: "Cek fisik", n: "Kendaraan dihadirkan", cek: true },
          "Arsip Polri"
        ] }
    ],
    cekFisik: {
      id: "cek-fisik", title: "SOP Cek Fisik",
      desc: "Proses identifikasi dan verifikasi kendaraan bermotor (ranmor).",
      steps: [
        { t: "Identifikasi kendaraan", d: "Memastikan data kendaraan sesuai dengan dokumen." },
        { t: "Verifikasi nomor rangka & nomor mesin", d: "Memeriksa nomor rangka dan nomor mesin pada kendaraan." },
        { t: "Pemeriksaan warna, bentuk, jenis & tipe", d: "Mencocokkan warna, bentuk, jenis, dan tipe dengan dokumen." },
        { t: "Verifikasi keselamatan & perlengkapan teknis", d: "Memastikan keselamatan dan kelengkapan teknis kendaraan." }
      ],
      checks: [
        "Fungsi rem", "Kondisi rem", "Fungsi lampu-lampu", "Kondisi gas buang", "Kondisi spion",
        "Kondisi ban", "Panel kontrol", "Speedometer", "Klakson", "Sabuk pengaman",
        "Fungsi wiper", "Dongkrak", "Segitiga pengaman", "Kondisi ban serep", "Lampu pemberi isyarat"
      ],
      basis: [
        "UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan",
        "Perpol No. 7 Tahun 2021",
        "Perkakor No. 1 Tahun 2022 tentang SOP Pemeriksaan Cek Fisik Kendaraan Bermotor"
      ]
    }
  }
};
