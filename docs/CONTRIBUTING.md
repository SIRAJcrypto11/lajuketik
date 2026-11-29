# Panduan kontribusi LajuKetik

Terima kasih sudah membantu membuat latihan mengetik terasa lebih fokus dan menyenangkan.

## Pengembangan lokal

```bash
npm install
npm run dev
```

Jalankan test sebelum membuat perubahan:

```bash
npm test
npm run build
```

LajuKetik adalah aplikasi static tanpa backend dan tanpa dependency runtime tambahan.

## Commit dan pull request

Gunakan commit yang jelas, misalnya:

- `feat:` fitur baru
- `fix:` perbaikan bug
- `docs:` dokumentasi
- `test:` perubahan test
- `chore:` tooling atau konfigurasi

Jelaskan perilaku sebelum dan sesudah perubahan. Untuk perubahan visual, sertakan screenshot atau rekaman singkat jika tersedia.

Untuk pekerjaan lintas akun atau agen, ikuti [handoff lintas agen dan PR](AGENT-HANDOFF.md). PR harus menjadi sumber kebenaran untuk ruang lingkup, pemeriksaan, risiko, dan pekerjaan lanjutan.

## Lisensi dan atribusi

LajuKetik dirilis di bawah MIT. Sebagian fondasi teknis diadaptasi dari proyek open-source TypeFlow; jangan menghapus berkas `LICENSE` atau atribusi yang diwajibkan.
