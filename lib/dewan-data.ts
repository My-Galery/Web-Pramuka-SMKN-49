// Struktur Dewan Ambalan. Disalin dari gambar "Struktur_Dewan_Ambalan.png".
// Ubah nama atau jabatan di sini; tampilan bagan menyesuaikan sendiri.

export type Anggota = { jabatan: string; nama: string };

/** tengah = satu kotak di tengah; pasang = dua kotak (kiri-kanan); tiga = tiga kotak (kiri-tengah-kanan). */
export type GrupDewan = {
  tipe: "tengah" | "pasang" | "tiga";
  baris: Anggota[][];
  garis?: "bawah" | "penuh"; // khusus tengah: garis hanya ke bawah, atau menembus (atas dan bawah)
  bawah?: boolean;           // gambar garis datar penutup di bawah kelompok ini
  akhir?: boolean;           // kelompok terakhir: garis berhenti di tengah kotak
};

export const DEWAN_INFO = {
  judul: "Struktur Dewan Ambalan",
  ambalan: "Sultan Iskandar. M - Laksamana Malahayati",
  gugus: "Gugus Depan 04.417 - 04.418",
};

const a = (jabatan: string, nama: string): Anggota => ({ jabatan, nama });

export const DEWAN: GrupDewan[] = [
  { tipe: "tengah", garis: "bawah", baris: [[a("Kak Mabigus", "Rukiah, S.Pd., M.M")]] },
  { tipe: "pasang", bawah: true, baris: [[a("Pembina Putra", "Rahimuddin, S. Pd"), a("Pembina Putri", "Masitah, S. Pd")]] },
  { tipe: "tengah", garis: "penuh", baris: [[a("Pembina Lapangan", "Fadilah Zuhroh")]] },
  { tipe: "pasang", baris: [[a("Pemangku Adat Putra", "M. Ridwan"), a("Pemangku Adat Putri", "Afifah Tiara D.")]] },
  { tipe: "pasang", baris: [
    [a("Pradana Putra", "M. Imam Muslim"), a("Pradana Putri", "Az Zahra R.")],
    [a("Wakil Pradana Putra", "Nathan Mario N."), a("Wakil Pradana Putri", "Zaffa F.")],
  ] },
  { tipe: "pasang", baris: [
    [a("Kerani 1", "Indah Anindya P."), a("Kerani 2", "Ayu Ningrum.")],
    [a("Kerani 3", "Haya Inas Z."), a("Kerani 4", "Nazira Adelia")],
  ] },
  { tipe: "pasang", baris: [[a("Juru Uang 1", "Zahwa Tika P."), a("Juru Uang 2", "Intan Permata S.")]] },
  { tipe: "tiga", baris: [[a("HPD 1", "Ahmad Ridho A."), a("HPD 2", "Vania Salwa A."), a("HPD 3", "Asia Rahayu")]] },
  { tipe: "tiga", akhir: true, baris: [[a("Ketua Komisi A", "Aira Thallah K."), a("Ketua Komisi B", "Calinta Dian P."), a("Ketua Komisi C", "Putri Lediyani")]] },
];
