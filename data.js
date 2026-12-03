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
    // TBD: isi nomor call center, mis. "tel:+62221234567". Kosong = tampil "TBD".
    callCenter: "",
    whatsapp: "https://wa.me/6281122301818",
    whatsappDisplay: "0811-2230-1818",
    // TBD: isi URL website resmi. Kosong = tampil "TBD".
    website: ""
  },

  /* Menu beranda (urutan = urutan grid 3 kolom). `new: true` = menu baru. */
  menu: [
    { id: "persyaratan", label: "Persyaratan", href: "persyaratan.html",
      desc: "Persyaratan untuk setiap layanan Samsat." },
    { id: "layanan", label: "Layanan Samsat Pajajaran", href: "layanan.html",
      desc: "Daftar layanan yang tersedia di Samsat Pajajaran." },
    { id: "bale-asri", label: "Samsat Bale Asri Pusdai", href: "samsat-bale-asri-pusdai.html", new: true },
    { id: "jadwal", label: "Jadwal Samsat Keliling", href: "jadwal-samsat-keliling.html",
      desc: "Jadwal dan lokasi layanan Samsat Keliling." },
    { id: "berita", label: "Berita & Informasi", href: "berita-informasi.html", new: true,
      desc: "Berita dan pengumuman terbaru dari Samsat Pajajaran." },
    { id: "pengaduan", label: "Pengaduan & Apresiasi", href: "pengaduan-apresiasi.html",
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
  }
};
