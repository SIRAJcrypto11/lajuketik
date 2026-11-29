# LajuKetik

LajuKetik adalah studio latihan mengetik yang cepat, fokus, dan berjalan sepenuhnya di browser. Identitas visual, copy, dan struktur pengalaman pengguna dibuat khusus untuk brand LajuKetik.

Mesin awalnya diadaptasi dari [TypeFlow](https://github.com/gitstq/TypeFlow), proyek open-source berlisensi MIT. Kode yang diadaptasi tetap membawa pemberitahuan lisensi dan atribusi sesuai ketentuan MIT.

## Fitur

- Mode latihan berdasarkan waktu (15/30/60/120 detik) atau jumlah kata.
- WPM, raw speed, akurasi, dan jumlah karakter secara real-time.
- Kumpulan teks English, 中文, Code, dan angka.
- Opsi tanda baca, angka, tema gelap/terang, serta enam warna aksen.
- Grafik tren WPM dan riwayat sesi.
- Data tersimpan lokal di browser; tidak perlu akun atau backend.
- Responsive untuk desktop dan mobile.
- Desk Expo 2–5 Desember: profil demo 60 detik, pencatatan lead berbasis persetujuan, slot tindak lanjut, dan ekspor CSV lokal.

## Operasi Expo dan kolaborasi

- [Panduan operasi Expo](docs/EXPO-2026-12.md) menjelaskan alur demo, jadwal petugas, ekspor, dan batasan privasi.
- [Handoff lintas agen dan PR](docs/AGENT-HANDOFF.md) menjadi aturan sumber kebenaran ketika pekerjaan dibagi lintas akun atau agen.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Karena aplikasi ini static, deployment dapat memakai GitHub Pages, Netlify, Vercel, Cloudflare Pages, atau hosting static lain tanpa konfigurasi backend.

## Lisensi

Kode proyek ini tersedia di bawah lisensi MIT. Berkas `LICENSE` dipertahankan sebagai pemberitahuan lisensi dan atribusi untuk fondasi open-source yang digunakan.
