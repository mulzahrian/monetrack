# Monetrack
Pencatat keuangan bulanan (React + Tailwind, atomic design).

## Jalankan
    npm install
    npm run dev

## Deploy ke GitHub Pages
1. Buat repo, push semua isi folder ini ke branch `main`.
2. Di repo: Settings > Pages > Source: **GitHub Actions**.
3. Tunggu tab Actions selesai, lalu buka URL Pages.

## Data
Disimpan sebagai JSON di localStorage tiap browser, tidak otomatis sinkron antar HP.
Gunakan Ekspor/Impor JSON. Impor **mengganti** data, bukan menggabungkan.
Jangan commit file data ke repo publik.

## Aturan hitung
- Pengeluaran kategori = nilai terbesar antara anggaran dan total rincian.
- Sisa bulan = pemasukan - pengeluaran.
- Tabungan = jumlah sisa semua bulan - pemakaian tabungan.
