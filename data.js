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
    { id: "bale-asri", label: "Samsat Bale Asri Pusdai", href: "https://maps.app.goo.gl/d89FA4jQcv2YAGRi6", new: true },
    { id: "jadwal", label: "Jadwal Samsat Keliling", href: "jadwal-samsat-keliling.html",
      desc: "Jadwal dan lokasi layanan Samsat Keliling." },
    // Membuka halaman Tanya Jawab (samsat-bale-asri-pusdai.html).
    { id: "berita", label: "Berita & Informasi", href: "samsat-bale-asri-pusdai.html", new: true,
      desc: "Berita dan pengumuman terbaru dari Samsat Pajajaran." },
    { id: "pengaduan", label: "Pengaduan & Apresiasi",
      // Diarahkan ke Curhat Samsat Jabar (Pandawa) untuk wilayah Samsat Pajajaran.
      href: "https://bapenda.jabarprov.go.id/pandawa/curhat-samsat-jabar?kd_wil=12000",
      desc: "Sampaikan pengaduan dan apresiasi Anda." }
  ],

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

  /* Halaman Jadwal Samsat Keliling (sumber: banner Samsat Pajajaran, lihat docs/jadwal-samsat-keliling.md).
     Tiap hari: `jam` = jam layanan hari itu; `stops` = lokasi per unit (Samkel). `jam` di stop menimpa jam hari.
     `at` = nama jalan / kawasan, `spot` = patokan lokasi. `maps` = teks pencarian Google Maps. */
  jadwal: {
    heading: "SAMSAT KELILING",
    sub: "Jadwal Layanan",
    intro: "Pilih hari untuk melihat lokasi dua unit Samsat Keliling (Samkel).",
    closed: "Hari Minggu tidak ada layanan Samsat Keliling.",
    days: [
      { id: "senin", label: "Senin", short: "Sen", jam: "09.00 – 12.30",
        stops: [
          { at: "Sumbersari Indah", spot: "Belakang Yogya Sumbersari Junction" },
          { at: "Jl. Astana Anyar", spot: "Depan Polsek Astana Anyar" }
        ] },
      { id: "selasa", label: "Selasa", short: "Sel", jam: "09.00 – 12.30",
        stops: [
          { at: "Jl. Mohammad Toha", spot: "Depan Kantor Perwakilan BPK RI Jawa Barat" },
          { at: "Jl. Cicendo", spot: "Depan Honda IBRM" }
        ] },
      { id: "rabu", label: "Rabu", short: "Rab", jam: "09.00 – 12.30",
        stops: [
          { at: "Jl. Cipaganti", spot: "Depan Masjid Besar Cipaganti" },
          { at: "Jl. Oto Iskandar Dinata", spot: "Depan Pasar Baru Bandung" }
        ] },
      { id: "kamis", label: "Kamis", short: "Kam", jam: "09.00 – 12.30",
        stops: [
          { at: "Cibaduyut Bandung", spot: "Komplek Singgasana Pradana" },
          { at: "Sumbersari Indah", spot: "Belakang Yogya Sumbersari Junction" }
        ] },
      { id: "jumat", label: "Jumat", short: "Jum", jam: "09.00 – 12.30",
        stops: [
          { at: "Jl. Astana Anyar", spot: "Depan Polsek Astana Anyar", jam: "09.00 – 11.30" },
          { at: "Jl. Cipaganti", spot: "Depan Masjid Besar Cipaganti" }
        ] },
      { id: "sabtu", label: "Sabtu", short: "Sab", jam: "08.30 – 11.00",
        stops: [
          { at: "Kebon Kalapa Bandung", spot: "ITC Kebon Kalapa" },
          { at: "Jl. Cicendo", spot: "Depan Honda IBRM" }
        ] }
    ],
    hours: [
      { d: "Senin – Kamis", t: "09.00 – 12.30 WIB" },
      { d: "Jumat · Samkel 1", t: "09.00 – 11.30 WIB" },
      { d: "Jumat · Samkel 2", t: "09.00 – 12.30 WIB" },
      { d: "Sabtu", t: "08.30 – 11.00 WIB" }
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
