# Handoff lintas agen dan pull request

Dokumen ini membuat pekerjaan tetap dapat ditinjau ketika dikerjakan dari akun atau agen yang berbeda.

## Satu perubahan, satu pemilik, satu PR

- Buat branch dari `main` dengan nama yang menjelaskan ruang lingkup, misalnya `feat/expo-lead-desk`.
- Jangan mencampur perbaikan latihan inti, perubahan konten, dan perubahan deployment dalam satu PR.
- Sebelum mulai, baca PR terbuka dan perubahan lokal agar tidak menimpa pekerjaan lain.
- Setelah perubahan selesai, push branch dan buka PR. PR adalah sumber kebenaran lintas akun; chat hanya pelengkap.

## Isi wajib PR

1. Tujuan pengguna dan ruang lingkup yang disengaja.
2. Berkas/modul yang disentuh dan alasan batasnya.
3. Risiko data, privasi, atau kompatibilitas serta cara rollback.
4. Perintah pemeriksaan yang dijalankan dan hasilnya.
5. Bukti visual untuk perubahan antarmuka.
6. Pekerjaan lanjutan yang sengaja belum dilakukan.

## Aturan review

- Reviewer mengecek perilaku, penyimpanan lokal, aksesibilitas, dan dampak terhadap demo Expo sebelum gaya kode.
- Perubahan pada `lajuketik:stats` atau `lajuketik:prefs` wajib mendapat perhatian khusus; modul Expo memakai namespace sendiri agar tidak mengganggu keduanya.
- Jangan merge bila test, pemeriksaan sintaks, atau bukti visual yang relevan belum ada.

