# Personal Developer Portfolio

Website portfolio statis untuk siswa SMK jurusan PPLG. Dibuat sebagai titik awal yang bisa diedit—identitas, pendidikan, pengalaman, dan tautan proyek yang belum diketahui sengaja ditandai sebagai placeholder. Kartu proyek merupakan konsep demonstrasi, bukan klaim proyek atau pengalaman nyata.

## Fitur

- Tema gelap dan terang, dengan preferensi tersimpan di browser.
- Bahasa Indonesia dan Inggris.
- Hero, tentang, keahlian, proyek, detail proyek, perjalanan, sertifikat, kontak, dan footer.
- Pencarian proyek dan filter Web, Mobile, Game, serta UI/UX.
- CV PDF yang dibuat dan diunduh langsung di browser.
- Form kontak yang menyiapkan email di aplikasi email pengguna; tidak memerlukan backend.
- Statistik animasi, scroll reveal, navigasi responsif, tombol kembali ke atas, dan animasi ringan.
- Layout responsif, aksesibilitas keyboard dasar, dan dukungan reduced motion.

## Teknologi

HTML5, CSS3, JavaScript vanilla, Google Fonts (Manrope dan DM Mono), dan Lucide Icons. Google Fonts dan Lucide dimuat dari CDN; tidak ada framework, API berbayar, atau backend.

## Menjalankan secara lokal

Buka `index.html` di browser modern. Situs ini juga dapat dijalankan melalui ekstensi Live Server jika tersedia. Tidak ada proses build atau instalasi dependency.

## Personalisasi

1. Edit objek `portfolioConfig` di `js/script.js`: nama, email, kota, sekolah, periode pendidikan, profil sosial, dan URL demo/source setiap proyek.
2. Ganti ilustrasi profil placeholder `assets/images/avatar.svg` dengan foto milik Anda dan perbarui `src` serta teks `alt` gambar di `index.html`.
3. Edit konten placeholder dan data skill di `index.html`; persentase skill ditandai langsung pada atribut `style` tiap indikator.
4. Ganti placeholder proyek dan detailnya di `index.html` serta `projectDetails` di `js/script.js` dengan proyek yang benar-benar pernah dibuat.
5. Untuk sertifikat, ganti nama, penerbit, dan tahun pada kartu di `index.html`, lalu simpan gambar milik Anda di `assets/images/certificates/` dan perbarui `src` serta `href` gambar. Gambar bawaan adalah placeholder, bukan sertifikat asli.
6. Untuk CV, tombol menghasilkan PDF satu halaman dari data konfigurasi dan konten portfolio; periksa hasilnya setelah memperbarui placeholder.

Email form memakai `mailto:` dan membuka aplikasi email pengguna. Untuk menerima pesan tanpa aplikasi email diperlukan layanan form terpisah; tidak ada data yang dikirim ke server oleh halaman ini.

## Deploy ke GitHub Pages

1. Unggah file dan folder `index.html`, `css/`, `js/`, serta `README.md` ke repository GitHub.
2. Pastikan seluruh referensi aset tetap relatif (CSS dan JavaScript memakai path relatif).
3. Buka **Settings → Pages**, pilih branch dan folder root (`/`), lalu simpan.
4. Buka URL GitHub Pages yang diberikan. Tidak diperlukan backend atau konfigurasi server.
