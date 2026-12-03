"""Buat QR code SADAYA (PNG + SVG).

Pakai:  python qr/make_qr.py https://alamat-final.example/   (atau ubah PAGE_URL di bawah)
Butuh:  pip install segno
"""
import os
import sys

# >>> UBAH DI SINI saat URL final sudah ada (URL harus tetap sama selamanya) <<<
PAGE_URL = "https://example.com/sadaya/"

import segno

url = sys.argv[1] if len(sys.argv) > 1 else PAGE_URL
out = os.path.dirname(os.path.abspath(__file__))
# error correction H = tetap terbaca walau logo ditempel di tengah / cetakan kotor
qr = segno.make(url, error="h")
qr.save(os.path.join(out, "sadaya-qr.svg"), scale=10, border=4, dark="#0f3d8f")
qr.save(os.path.join(out, "sadaya-qr.png"), scale=40, border=4, dark="#000000")  # ~1600 px, kontras tinggi untuk cetak
print("QR dibuat untuk:", url)
