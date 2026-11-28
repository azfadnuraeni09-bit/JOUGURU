# JOUGURU

**Jaringan Online Urusan Guru dan Tata Usaha** · Cabang Dinas Pendidikan Kota Ternate · Dinas Pendidikan dan Kebudayaan Provinsi Maluku Utara.

Aplikasi pengusulan berkas guru dan tenaga kependidikan SMA, SMK, dan SLB se-Kota Ternate: KGB, Kenaikan Pangkat, Pensiun, Cuti, dan Mutasi, lengkap dengan unggah berkas persyaratan, verifikasi, dan unduh SK yang sudah terbit.

## Peran
- **Admin JOUGURU**: melihat semua sekolah, memverifikasi usulan, mengunggah SK, mengelola sekolah, akun sekolah, agenda, dan informasi.
- **Admin Sekolah** (satu akun per sekolah): masuk dengan NPSN + kata sandi, hanya melihat dan mengusulkan untuk sekolahnya sendiri, mengunduh SK sekolahnya.

## Teknis
- Halaman statis: `index.html`, `app.js`, `img/`. Library dari CDN (supabase-js 2.45.4, Chart.js 4.4.1).
- Database & berkas: Supabase (tabel `jg_*`, bucket privat `jouguru`). Skema di `supabase/schema.sql`, fungsi akun sekolah di `supabase/functions/jg-akun`.
- Akses per sekolah dijaga aturan database (RLS) dan aturan penyimpanan berkas, bukan hanya oleh tampilan.
- Mode demo: kata sandi `1234` (data contoh disimpan di perangkat).
