# ✦ Damarwulan & Dewi Anjasmara — Royal Majapahit Heritage

> **Mobile-First Interactive Javanese Heritage Wedding E-Invitation**  
> Built with **Next.js (App Router)**, **Three.js / WebGL**, and **GSAP ScrollTrigger** — menghadirkan pengalaman pementasan wayang digital (*digital kelir*), gerbang 3D *Pendopo Agung*, *shader* cahaya *blencong*, serta iringan *Gending Kebo Giro*.

---

## 1. Product Overview

**Damarwulan & Dewi Anjasmara** bukan sekadar halaman undangan digital statis, melainkan sebuah *interactive digital experience* yang mengangkat keluhuran budaya **Kerajaan Majapahit** (*Bumi Wilwatikta*) ke dalam antarmuka web modern.

Dirancang dengan pendekatan **Mobile-First UX** (optimal di layar *smartphone* `360px–430px` dan responsif hingga *desktop*), proyek ini memadukan estetika sakral adat Jawa dengan interaksi web kelas produksi: mulai dari pembukaan pintu kayu *Gebyok* 3D, *scrollytelling* kisah cinta, galeri fotografi editorial, hingga **Royal Guest Pass (QR Check-in)** dan generator kartu **Instagram Story 9:16**.

### Fitur Utama
- **00. Theatrical Opening Gate (3D Pendopo Door & Gunungan):** Membaca nama tamu secara dinamis melalui parameter URL (`?to=Nama+Tamu`). Saat tombol **"Buka Undangan"** ditekan, ornamen *Gunungan Wayang* memudar dalam cahaya emas sementara dua daun pintu *Pendopo Agung* terbuka dalam perspektif 3D, sekaligus memicu *fade-in* audio *Gending Kebo Giro*.
- **01. Hero & Live Countdown:** Potret kebesaran mempelai dengan hitung mundur waktu nyata (*Hari, Jam, Menit, Detik*) menuju hari bahagia (*Minggu, 14 Februari 2027 · Trowulan, Mojokerto*).
- **02. Ayat & Pengantar:** Kutipan *QS. Adz-Dzariyat: 49* dalam tipografi Arab (*Amiri*) dan terjemahan bahasa Indonesia berbingkai ornamen *Surya Majapahit*.
- **03. Profil Mempelai:** Profil **Raden Damarwulan, S.Ars.** & **Dewi Anjasmara, M.Sn.** lengkap dengan nama orang tua dan tautan media sosial, menampilkan representasi pengantin wanita adat Jawa **berhijab tertutup dan sopan** (*kebaya beludru sulam emas, cunduk mentul, dan ronce melati*).
- **04. Rangkaian Acara (Akad & Resepsi):** Detail jadwal, lokasi (*Pendopo Agung Kraton Majapahit* & *Sasana Budaya Surya Majapahit*), panduan busana, tombol **Navigasi Map** (Google Maps), serta integrasi **Simpan Tanggal** (`.ICS` & Google Calendar).
- **05. Live Streaming:** Akses siaran langsung via **YouTube Live** dan **Instagram Live** bagi tamu yang berhalangan hadir.
- **06. Kisah Cinta (*Efek Kelir Scrollytelling*):** 3 babak perjalanan (*Titik Temu*, *Ikatan Janji*, *Menuju Pelaminan*) yang digerakkan dengan *scroll-linked* GSAP dan pendaran cahaya *blencong*.
- **07. Galeri Majapahit:** Koleksi foto prosesi adat (*Akad Nikah, Panggih Balangan Gantal, Sungkeman*) dan potret *Pendopo* dengan filter kategori (*Semua, Prosesi Adat, Potret & Pendopo*) serta *full-screen Lightbox*.
- **08. RSVP & Royal Guest Pass (QR Check-in):** Formulir konfirmasi kehadiran & jumlah tamu yang langsung menghasilkan **QR Code** unik untuk *check-in* cepat di meja penerima tamu.
- **09. Amplop Digital & Tanda Kasih:** Rekening bank (BCA & BRI) dengan **1-Click Copy**, dukungan **QRIS Nasional**, serta modal **Daftar Kado** & salin alamat pengiriman.
- **10. Buku Tamu & Doa Restu:** Formulir pengiriman ucapan dan daftar doa tamu secara *real-time*.
- **11. Template Instagram Story (9:16):** Fitur pratinjau dan unduh kartu eksklusif format **PNG 9:16** bertema *Royal Majapahit* (`#DamarwulanAnjasmara2027`).
- **Global Persistent UI:** *Floating Bottom Pill Navigation* (*Home, Mempelai, Acara, Galeri, Ucapan*), kontrol audio *loop* (*Gending Kebo Giro*) di pojok kanan atas, dan tombol akses cepat QR Code.

---

## 2. Design Concept: "Majapahit Obsidian & Gold"

Sistem desain dibangun dengan prinsip **De-Boxification (Anti-AI-Slop)**—menghilangkan kotak-kotak CSS generik ala *dashboard* SaaS agar konten mengalir organik langsung di atas latar *Pendopo Agung* yang atmosferik.

### Color Palette
| Token | Hex / Value | Penggunaan |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#0F0D0B` | Kanvas latar belakang utama (*deep obsidian*) |
| `--bg-velvet` | `#181410` | Permukaan *glassmorphism* gelap, form, & modal |
| `--bg-sogan` | `#3D2616` | Aksen gradien batik *Sogan* & pendaran hangat |
| `--gold-primary` | `#D4AF37` | Judul utama, ikon aktif, & ornamen emas |
| `--gold-champagne` | `#E8D08C` | Aksen sekunder, *hover state*, & gradasi tombol |
| `--gold-muted` | `rgba(212, 175, 55, 0.25)` | Garis pemisah tipis (*hairline dividers*) |
| `--text-ivory` | `#F5EFE6` | Teks utama (hangat dan nyaman dibaca di layar gelap) |
| `--text-sand` | `#B8ACA0` | Teks sekunder, label, & *timestamp* |

### Typography
- **Display / Nama Mempelai:** `Cinzel Decorative` — nuansa agung menyerupai ukiran prasasti kerajaan.
- **Heading & Kutipan Puitis:** `Playfair Display` — elegan dan editorial.
- **Body & UI Controls:** `Plus Jakarta Sans` — bersih dan optimal dibaca di layar *mobile*.
- **Teks Arab:** `Amiri` — proporsional dengan *line-height* lega.

### Motion & Visual Philosophy
- **Signature Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (*easeOutQuint*) — setiap transisi mengalir tenang (*gliding*) layaknya pergerakan wayang di tangan dalang, tanpa efek memantul (*bounce*) yang berlebihan.
- **WebGL Blencong Shader & Particles:** *Custom GLSL shader* mensimulasikan cahaya hangat lampu minyak (*blencong*) yang berpendar halus mengikuti *scroll*, dipadukan dengan `InstancedMesh` partikel serbuk emas yang dibatasi ringan agar tetap stabil di **60 FPS** pada perangkat *mobile*.
- **Transparent Gold Ornaments:** Ornamen *Mega Mendung*, *Kembangan (Lung-lungan)*, dan *Gunungan* diproses dengan ekstraksi *alpha* transparan bersih dan diletakkan di *safe zone* tepi agar tidak pernah menumpuk di atas teks bacaan.

---

## 3. Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **3D & WebGL:** [Three.js](https://threejs.org/), `@react-three/fiber`, `@react-three/drei`, Custom GLSL Shaders
- **Animation:** [GSAP](https://gsap.com/) (`ScrollTrigger`) & [Framer Motion](https://www.framer.com/motion/)
- **Icons & QR:** `lucide-react`, `qrcode.react`
- **Audio:** HTML5 Audio API / Custom `useAudioPlayer` hook (*seamless loop* + *volume fade-in* 0% → 45%)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 4. Project Structure

```text
majapahit-royal-wedding-inv/
├── public/
│   ├── audio/
│   │   └── kebo-giro.mp3          # Backsound Gending Kebo Giro (< 1MB, loop)
│   └── images/
│       ├── hero-couple.webp       # Visual utama pasangan mempelai
│       ├── groom-damarwulan.webp  # Potret mempelai pria
│       ├── bride-anjasmara.webp   # Potret mempelai wanita (hijab adat Jawa)
│       ├── bg-gebyok.webp         # Latar Pendopo Agung / Gebyok
│       ├── ornament-gunungan.webp # Ornamen Gunungan & Surya Majapahit
│       ├── ornaments/             # Mega Mendung, Kembangan, Way
