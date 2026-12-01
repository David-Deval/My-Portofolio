# David — Personal Portfolio

Website portofolio pribadi menggunakan **React + Vite + Tailwind CSS** dengan palet biru corporate.

## Menjalankan di laptop

Pastikan Node.js versi 20 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

Untuk mengecek hasil build:

```bash
npm run build
npm run preview
```

## Deploy ke GitHub Pages

Workflow GitHub Actions sudah disiapkan di `.github/workflows/deploy.yml`.

1. Buat repository baru di GitHub, misalnya `david-portfolio`.
2. Upload/push semua isi folder proyek ini ke branch `main`.
3. Buka repository di GitHub → **Settings** → **Pages**.
4. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
5. Buka tab **Actions**, tunggu workflow `Deploy portfolio to GitHub Pages` selesai.
6. Setelah berhasil, website akan tersedia di `https://USERNAME.github.io/NAMA-REPOSITORY/`.

Konfigurasi Vite menggunakan `base: './'`, jadi asset tetap bisa dimuat di GitHub Pages project repository.

## Bagian yang perlu kamu personalisasi

Edit `src/App.jsx`:

- **Hero / Home:** kalimat perkenalan di bagian atas.
- **About:** cerita singkat tentang dirimu, minat, pendidikan, atau tujuan.
- **Skills:** sesuaikan daftar skill dengan kemampuan sebenarnya.
- **Projects:** ubah `projects` di bagian atas file. Ganti judul, deskripsi, kategori, tag, dan tambahkan tautan/gambar proyek.
- **Contact:** ganti `emailkamu@example.com`, URL GitHub, dan LinkedIn.

## Proyek apa yang layak dimasukkan?

Prioritaskan 2–4 proyek yang paling menunjukkan kemampuanmu. Proyek boleh berasal dari:
- tugas kuliah atau tugas sekolah yang kamu kembangkan dengan serius;
- aplikasi/website pribadi atau proyek latihan yang sudah bisa dicoba;
- proyek kelompok, dengan menjelaskan bagian yang kamu kerjakan;
- desain UI/UX, poster, branding, atau karya kreatif;
- kegiatan organisasi/event jika ada kontribusi dan hasil yang jelas.

Tidak harus proyek besar atau proyek komersial. Jelaskan peranmu dengan jujur dan spesifik.
