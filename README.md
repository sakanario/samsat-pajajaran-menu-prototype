# SADAYA – prototipe Fase 1

Situs statis (HTML/CSS/JS biasa, tanpa build). Bisa di-host di mana saja; buka `index.html` lewat web server (bukan `file://`).

## Struktur
- `index.html` beranda; `samsat-bale-asri-pusdai.html` Tanya Jawab (7 FAQ); `persyaratan.html` Persyaratan (4 layanan + SOP Cek Fisik, data di `data.js` → `persyaratan`); `layanan.html`, `jadwal-samsat-keliling.html`, `berita-informasi.html`, `pengaduan-apresiasi.html` placeholder "Segera hadir".
- `data.js` **semua konten** (menu, FAQ, kontak, logo). `app.js` merender halaman, `styles.css` tampilan.

## Yang masih TBD (isi di `data.js`)
- `contacts.callCenter` (mis. `tel:+62...`) dan `contacts.website`; selama kosong tombol menampilkan label TBD.
- `brand.logos[].img` untuk logo (selama kosong tampil placeholder); `brand.photo` untuk foto gedung, mis. `img/building.jpg` (selama kosong tampil ilustrasi SVG).

## Menjalankan lokal
```
python -m http.server 5173
```
lalu buka http://localhost:5173

## Membuat ulang QR
Ubah `PAGE_URL` di `qr/make_qr.py` (atau beri URL sebagai argumen), lalu:
```
pip install segno
python qr/make_qr.py https://alamat-final.example/
```
Hasil: `qr/sadaya-qr.png` dan `qr/sadaya-qr.svg`. Gunakan URL yang tetap supaya QR cetak tidak perlu diganti.
