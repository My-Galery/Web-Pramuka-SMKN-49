// Ganti seluruh nilai di bawah dengan data resmi ambalan Anda.
export const SITE = {
  name: "Laskarmala 49",
  fullName: "Ambalan Sultan Iskandar Muda - Laksamana Malahayati",
  tagline: "Media informasi dan belajar kepramukaan",
  description:
    "Website resmi Ambalan Sultan Iskandar Muda - Laksamana Malahayati. Pangkalan SMK Negeri 49 Jakarta. Dalam web ini berisi informasi kegiatan, catatan Prestasi, dan kumpulan hacks kepramukaan seperti sandi Morse, semaphore, tali temali, navigasi darat, dan P3K.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://web-laskarmala.vercel.app",
  email: "pramukainti49@gmail.com",
  address: "Jl. Sarang Bango No.1, RT.6/RW.4, Marunda, Kec. Cilincing, Jkt Utara, Daerah Khusus Ibukota Jakarta 14150",
  mapEmbed: "https://maps.app.goo.gl/ZPsDt8xAGUUrqyYdA", // ganti dengan embed lokasi sanggar
  social: {
    instagram: "https://www.instagram.com/pramuka_49/",
    youtube: "https://youtube.com/@ambalan-contoh",
    facebook: "https://facebook.com/ambalan.contoh",
  },
};

export const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/hacks", label: "Hacks Kepramukaan" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];
