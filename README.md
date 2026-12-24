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
Disimpan di Firebase Firestore. Isi `src/firebaseConfig.js`, lalu tempel `firestore.rules` di Firebase Console (ganti email di Console, jangan di repo publik).

## Aturan hitung
- Pengeluaran kategori = nilai terbesar antara anggaran dan total rincian.
- Sisa bulan = pemasukan - pengeluaran.
- Tabungan = jumlah sisa semua bulan - pemakaian tabungan.
