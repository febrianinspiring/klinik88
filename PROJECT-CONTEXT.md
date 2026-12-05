# Project Context — Landing Page Klinik Pratama 88

> **Catatan untuk AI / Percakapan Baru:** Baca file ini terlebih dahulu sebelum mengedit project. Semua keputusan desain, brand, struktur konten, dan stack teknis dari percakapan sebelumnya dirangkum di sini.

---

## 1. Profil Brand & Sumber Data
- **Nama Brand:** Klinik Pratama 88 (Klinik 88)
- **Tagline:** *Peduli Lebih, Sehat Bersama*
- **Lokasi:** Klinik Pratama 88 (Depan Ponpes Al-Husna), Jl. KH. Harun Nafsi No. 2 Rapak Dalam Samarinda Kalimantan Timur ([Google Maps](https://maps.app.goo.gl/mDTq79begxcjwo2r8))
- **WhatsApp Admin Resmi:** `0822-2525-2788` (`6282225252788`)
- **Instagram:** `@klinik_88` & `@klinik88_kecantikan`
- **Jam Operasional (Senin – Sabtu):**
  - Pelayanan Gigi, Umum dan Apotek: `09.00 - 21.00 WITA`
  - Pelayanan USG & Pemeriksaan Kehamilan: `09.00 - 16.00 WITA`
  - Pelayanan Kecantikan: `10.00 - 20.00 WITA`
- **Target Audiens:** Masyarakat Samarinda & Samarinda Seberang (usia 28–45 tahun)
- **Fokus Bisnis Owner:** Memperbanyak pasien di **Poli Gigi** dan **Poli Kecantikan**, dengan tetap menjaga tampilan kartu layanan seragam & adil untuk semua poli; **Poli Kehamilan & USG digabung ke Poli Umum**.
- **Tujuan Halaman:** To the point, fokus **kredibilitas & konversi daftar cepat** (bukan edukasi panjang).

## 2. Sistem Desain & Palet Warna
- **Primary Brand (Plum / Magenta):** `#9B3686` (gelap: `#7B2569`, deep: `#5B194E`, soft tint: `#FDF2F8`)
- **Kontras Form (Emerald Green dari kelopak logo):** `#146C38` (gelap `#0F542B`, input putih `#FFFFFF`, tombol submit putih berteks `#0F542B`)
- **Teks & Permukaan:** Ink `#1E1620`, Muted `#5B5360`, Surface `#FAF7FA`, Border `#EAE2E8`
- **Tipografi:** `Plus Jakarta Sans` (dipertahankan konsisten di seluruh halaman)

## 3. Struktur Halaman Terbaru (Revisi Mengikuti Referensi Klien)
Mengikuti pola layout dari `konsep desain dari klien.jpeg`:
1. **Header / Navbar (Sticky):** Logo `logo-klinik88.jpg` + `Klinik Pratama 88`, menu ringkas, CTA pill plum `Daftar Online` langsung mengarah ke `#daftar`.
2. **Hero Section (2 Kolom + Kurva Bawah Lembut):** Badge `Melayani Pasien Umum & BPJS Kesehatan`, headline fokus Gigi, Kecantikan & Keluarga, tombol CTA `Daftar & Buat Janji`, info Jam Operasional, dan visual asli `assets/img/poli-kecantikan.jpg` + floating `assets/img/poli-gigi.jpg`.
3. **Layanan (5 Kartu Ikon Seragam Sejajar):** Bentuk & ukuran seragam agar adil untuk semua poli, dengan Poli Gigi & Poli Kecantikan di posisi awal:
   - `Poli Gigi`
   - `Poli Kecantikan` (Halal & BPOM)
   - `Poli Umum & USG` (Kehamilan & USG digabung ke sini)
   - `Layanan Khitan`
   - `Apotek`
   *(Setiap kartu bisa diklik untuk langsung memilih poli di form pendaftaran).*
4. **Section Khusus Tim Dokter & Jadwal Praktik (8 Dokter Asli + Tab Filter Poli):**
   - **Default aktif: `Semua Dokter (8)`** (4 kolom di desktop, 3 kolom di tablet, **2 kolom di mobile** agar scroll lebih ringkas).
   - **Poli Gigi:**
     - `drg. Nasya Febrina Putri` — Senin s.d Sabtu | 09.00 – 15.00 WITA
     - `drg. Erianti Nurazizah` — Senin, Selasa, Jumat & Sabtu | 15.00 – 21.00 WITA
     - `drg. Jumiati` — Rabu s.d Kamis | 15.00 – 21.00 WITA
   - **Poli Kecantikan:**
     - `dr. Arina Dini` — Senin – Sabtu | 10.00 – 20.00 WITA
     - `dr. Mahasti Irsa Cahyandiar` — Senin – Sabtu | 10.00 – 20.00 WITA
   - **Poli Umum & USG:**
     - `dr. Rabhitha Kemala Sari S.` — Senin s.d Sabtu | 09.00 – 13.00 WITA
     - `dr. Benita Gianina Antonius` — Senin s.d Sabtu | 13.00 – 17.00 WITA
     - `dr. Desire Bibiana Palada` — Senin s.d Sabtu | 17.00 – 21.00 WITA
5. **About Us ("Mengapa Memilih Klinik Pratama 88?"):** Layout 2 kolom (5 poin checklist persis copy klien + bento kolase 3 foto poli asli) + **Trust Stats Bar 4 Kotak** (`1.000+ Pasien`, `10+ Tahun`, *"Peduli Lebih, Sehat Bersama"* — Tenaga medis profesional dan staf ramah siap membantu, serta kotak **BPJS Kesehatan** dengan logo BPJS).
6. **Form Pendaftaran Online (`#daftar`):** Latar Emerald Green `#146C38`, alur bertahap (`Pasien Baru` vs `Pasien Lama`), NIK & No. WA wajib untuk Pasien Baru dan opsional untuk Pasien Lama, submit diarahkan ke WhatsApp `6282225252788`.
7. **CTA Banner Plum (`Daftar Online Sekarang` -> `#daftar`) + Footer Ringkas.** Semua CTA utama diarahkan langsung ke form `#daftar` (tanpa tombol klik WA langsung / floating WA) karena form sudah otomatis mengarah ke WhatsApp Admin.
8. **Dihapus:** Section Edukasi/Blog dan FAQ panjang dihapus agar halaman ringkas & tidak membuat pasien bingung saat ingin daftar.

## 4. Daftar File & Aset di Folder Ini
- `index.html` — Landing page lengkap siap buka di browser / GitHub Pages
- `assets/img/` — Foto asli yang sudah dikonversi & dioptimasi untuk web (`poli-gigi.jpg`, `poli-kecantikan.jpg`, `poli-umum.jpg`, serta 8 foto dokter `drg-*.jpg` & `dr-*.jpg`)
- `logo-klinik88.jpg` — Logo resmi Klinik Pratama 88
- `klinik88-landing-page.json` — Template Elementor versi sebelumnya (perlu di-regenerate jika ingin sinkron dengan layout revisi terbaru)
- `cf7-form.txt`, `wpcode-style.css`, `wpcode-script.js` — Snippet WordPress (WA sudah diperbarui ke `6282225252788`)
- `PROJECT-CONTEXT.md` — File ringkasan konteks project ini

## 5. Deployment GitHub Pages
- **Repository:** `https://github.com/febrianinspiring/klinik88` (branch `main`)
- **Live Preview:** `https://febrianinspiring.github.io/klinik88/`
