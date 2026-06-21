# MARROW — Seni Menata Penampilan Pria

Landing page untuk **MARROW**, sebuah studio grooming pria premium di Pontianak. Dibangun dengan fokus pada pengalaman yang elegan, modern, dan terasa hidup — lengkap dengan animasi halus dan smooth scrolling.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

---

## ✨ Fitur

- **Hero editorial** — komposisi sinematik dengan reveal teks bertopeng (masked reveal) dan efek parallax saat scroll.
- **Smooth scrolling** — pergerakan halaman yang halus dan elegan menggunakan [Lenis](https://github.com/darkroomengineering/lenis).
- **Animasi yang dipikirkan matang** — transisi masuk/keluar yang lembut di setiap seksi, ditenagai [Framer Motion](https://www.framer.com/motion/).
- **Navigasi mobile yang elegan** — menu layar penuh dengan curtain reveal dan animasi yang tidak terburu-buru.
- **Fully responsive** — tampil rapi dari layar ponsel hingga desktop lebar.
- **Konten lokal** — copywriting berbahasa Indonesia, harga dalam Rupiah, dan detail khas Kota Pontianak.

## 🧱 Tech Stack

| Kategori        | Teknologi                              |
| --------------- | -------------------------------------- |
| Framework       | [Next.js 16](https://nextjs.org) (App Router) |
| UI Library      | [React 19](https://react.dev)          |
| Bahasa          | [TypeScript](https://www.typescriptlang.org) |
| Styling         | [Tailwind CSS 4](https://tailwindcss.com) |
| Animasi         | [Framer Motion](https://www.framer.com/motion/) |
| Smooth Scroll   | [Lenis](https://github.com/darkroomengineering/lenis) |
| Komponen UI     | [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com) |

## 🚀 Memulai

Pastikan [Node.js](https://nodejs.org) (versi 18 ke atas) sudah terpasang.

```bash
# 1. Clone repositori
git clone https://github.com/FM-Florka/Marrow.git
cd Marrow

# 2. Pasang dependensi
npm install

# 3. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya.

## 📜 Skrip yang Tersedia

| Perintah        | Keterangan                              |
| --------------- | --------------------------------------- |
| `npm run dev`   | Menjalankan development server          |
| `npm run build` | Membuat build produksi                  |
| `npm run start` | Menjalankan server dari hasil build     |
| `npm run lint`  | Menjalankan ESLint                      |

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── globals.css        # Token desain & style global
│   ├── layout.tsx         # Root layout + metadata + SmoothScroll
│   └── page.tsx           # Penyusunan seksi halaman
└── components/
    ├── SmoothScroll.tsx   # Provider Lenis + helper scrollToSection
    ├── barber/            # Seksi-seksi landing page
    │   ├── Navigation.tsx
    │   ├── Hero.tsx
    │   ├── Philosophy.tsx
    │   ├── Services.tsx
    │   ├── Gallery.tsx
    │   ├── Team.tsx
    │   ├── Testimonials.tsx
    │   ├── Booking.tsx
    │   └── Footer.tsx
    └── ui/                # Komponen UI (shadcn/ui)
```

## 🎨 Sistem Desain

Palet warna didefinisikan sebagai CSS custom properties di `src/app/globals.css`:

| Token       | Nilai      | Penggunaan              |
| ----------- | ---------- | ----------------------- |
| `marrow`    | `#0A0A0A`  | Latar utama (gelap)     |
| `cream`     | `#F5F0EB`  | Teks utama (terang)     |
| `gold`      | `#C9A96E`  | Aksen & sorotan         |

---

<p align="center">Dikerjakan dengan presisi — MARROW Studio, Pontianak.</p>
