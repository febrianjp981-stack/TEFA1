# Website Laporan Praktik Kerja Lapangan (PKL)

Website Laporan Praktik Kerja Lapangan (PKL) interaktif berorientasi industri modern, dirancang dengan gaya **Dark Tech Glassmorphism** yang terinspirasi langsung dari arsitektur desain **[tefa-k8.my.id](https://www.tefa-k8.my.id/)**.

---

## 📁 Struktur Dokumen Laporan PKL yang Dimuat

Situs ini memuat seluruh 6 bagian wajib laporan PKL yang telah distrukturkan secara terpadu:

1. **Bagian I - Pendahuluan (`#pendahuluan`)**:
   - Latar Belakang (Link & Match kurikulum vokasi dengan industri modern)
   - Maksud dan Tujuan pelaksanaan PKL
   - Manfaat PKL bagi Siswa, Sekolah, dan Mitra IDUKA
2. **Bagian II - Biodata Praktikan & Profil IDUKA (`#biodata-iduka`)**:
   - Biodata lengkap siswa praktikan (Nama, NISN, Sekolah, Jurusan, Periode Magang)
   - Profil Mitra Industri / IDUKA (Nama perusahaan, Bidang bisnis, Visi & Misi, Alamat, Website)
   - Badge Pembimbing Sekolah & Mentor Industri
3. **Bagian III - Inti Pelaksanaan PKL (`#inti`)**:
   - **Kompetensi Keahlian**: 6 aspek kompetensi teknis & non-teknis (Frontend, Backend, Database, Git, QA Testing, Kerja Tim Agile)
   - **Portofolio Proyek**: Kartu proyek dengan rincian fitur teknis & modal detail (Sistem Inventaris, Portal Klien, Service Notifikasi)
   - **Jurnal Kegiatan (Logbook)**: Timeline alur kerja per bulan dari orientasi hingga penutupan
4. **Bagian IV - Penutup (`#penutup`)**:
   - Kesimpulan hasil pelaksanaan praktik industri
   - Kesan praktikan selama masa bimbingan
   - Saran konstruktif untuk pihak Sekolah dan pihak IDUKA
5. **Bagian V - Lampiran Foto Kegiatan (`#lampiran`)**:
   - Galeri foto interaktif dengan filter kategori: *Semua*, *Aktivitas Kerja*, *Bimbingan & Review*, *Fasilitas IDUKA*
   - Lightbox modal untuk memperbesar dan membaca deskripsi foto
6. **Fitur Ekstra**:
   - **Tombol Cetak / PDF**: Optimasi `@media print` sehingga laporan dapat langsung diekspor rapi ke file PDF melalui browser (`Ctrl + P`).
   - **Counter Metrik Interaktif**: Animasi angka capaian jam kerja, modul selesai, dan presensi.
   - **Sticky Glass Navbar & Scroll Spy**: Indikator menu aktif yang berpindah otomatis saat halaman di-scroll.

---

## 🚀 Cara Menjalankan & Membuka Website

Karena dibangun menggunakan **Pure Semantic HTML5, Modern CSS3, dan Vanilla ES6+ JavaScript**, proyek ini **sangat ringan dan tidak membutuhkan instalasi dependensi (tanpa npm/Node.js build)**.

### Opsi 1: Buka Langsung di Browser
Cukup buka file `index.html` dengan cara:
- Klik dua kali file `index.html` pada Windows Explorer, ATAU
- Buka browser (Chrome, Edge, Firefox), lalu seret file `index.html` ke jendela browser.

### Opsi 2: Menggunakan Live Server (Visual Studio Code / Antigravity)
Jika Anda menggunakan ekstensi Live Server:
1. Klik kanan pada `index.html`
2. Pilih **"Open with Live Server"**

---

## ✏️ Panduan Kustomisasi Data Siswa & Foto

Untuk menyesuaikan dengan data asli Anda, silakan ubah bagian-bagian berikut di file `index.html`:

1. **Biodata Siswa**:
   - Cari baris `<h3 class="student-name">Febrian Jaya Putra</h3>`
   - Sesuaikan NISN, Sekolah Asal, Kompetensi Keahlian, dan Nama Pembimbing / Mentor.
2. **Profil Perusahaan (IDUKA)**:
   - Cari baris `<h3 class="company-name">PT Solusi Teknologi Nusantara</h3>`
   - Ganti nama perusahaan tempat Anda PKL, bidang industri, serta visi-misinya.
3. **Mengganti Placeholder Foto Dokumentasi**:
   - Masukkan foto-foto kegiatan Anda (format `.jpg` atau `.png`) ke dalam folder `assets/`.
   - Pada file `index.html` bagian `#lampiran`, ganti div `.gallery-thumb` dengan tag `<img>`:
     ```html
     <div class="gallery-thumb">
       <img src="assets/foto-kegiatan-1.jpg" alt="Dokumentasi Kerja" style="width:100%; height:100%; object-fit:cover;">
     </div>
     ```

---

## 🌐 Publikasi Online Gratis (Hosting)

Website ini siap di-upload ke:
- **GitHub Pages**: Buat repositori baru di GitHub, upload seluruh file folder ini, lalu aktifkan fitur *Pages* di menu Settings.
- **Vercel / Netlify**: Cukup *drag and drop* folder proyek ini ke dashboard Netlify Drop atau Vercel.
