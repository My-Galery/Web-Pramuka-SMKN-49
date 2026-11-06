"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { SCENES } from "./intro/Scenes";

/* =====================================================================
   PENGATUR INTRO SINEMATIK
   - Memutar adegan satu per satu sesuai durasi di components/intro/Scenes.tsx (daftar SCENES).
   - Tombol "Lewati" baru muncul saat adegan ke-LEWATI_MUNCUL_DI_ADEGAN dimulai
     (tombol Esc/Enter juga baru aktif pada saat itu).
   - Hanya tampil sekali per sesi tab; keputusannya dibuat oleh skrip kecil di app/layout.tsx.
   - Jika pengguna memilih "kurangi gerakan" di perangkatnya, yang tampil hanya adegan penutup singkat
     (tombol Lewati langsung tersedia). Tambahkan ?intro=penuh di alamat untuk memaksa versi lengkap.
   ===================================================================== */
const LEWATI_MUNCUL_DI_ADEGAN = 4; // angka 1 sampai 8. Kecilkan agar tombol muncul lebih awal.
const DURASI_RINGKAS = 3.5;        // detik, untuk mode "kurangi gerakan"
const pad = (n: number) => String(n).padStart(2, "0");

export default function IntroSinematik() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fase, setFase] = useState<"main" | "tutup" | "selesai">("main");
  const [mode, setMode] = useState<"penuh" | "ringkas">("penuh");
  const tombol = useRef<HTMLButtonElement>(null);

  const daftar = mode === "penuh" ? SCENES : SCENES.slice(-1);
  const durOf = (idx: number) => (mode === "ringkas" ? DURASI_RINGKAS : daftar[idx].dur);
  const total = daftar.reduce((a, _, idx) => a + durOf(idx), 0);
  const selesai = fase === "selesai";
  const bisaLewati = mode === "ringkas" || i + 1 >= LEWATI_MUNCUL_DI_ADEGAN;
  const bisaRef = useRef(false);
  bisaRef.current = bisaLewati;

  const tutup = useCallback(() => setFase((f) => (f === "main" ? "tutup" : f)), []);

  // Sudah pernah tampil di sesi ini? Maka tidak diputar sama sekali.
  useEffect(() => {
    if (document.documentElement.dataset.intro === "skip") { setFase("selesai"); return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce && !/[?&]intro=penuh/.test(window.location.search)) setMode("ringkas");
  }, []);

  // Selama intro: kunci gulir, nonaktifkan isi situs di belakangnya, dukung tombol keyboard
  useEffect(() => {
    if (selesai) return;
    const bagian = Array.from(document.querySelectorAll("header, main, footer"));
    bagian.forEach((e) => e.setAttribute("inert", ""));
    const lama = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (bisaRef.current && (e.key === "Escape" || e.key === "Enter")) tutup(); };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      bagian.forEach((e) => e.removeAttribute("inert"));
      document.body.style.overflow = lama;
    };
  }, [selesai, tutup]);

  // Saat tombol Lewati muncul, pindahkan fokus keyboard ke sana
  useEffect(() => { if (bisaLewati && fase === "main") tombol.current?.focus({ preventScroll: true }); }, [bisaLewati, fase]);

  // Berpindah adegan sesuai durasi
  useEffect(() => {
    if (fase !== "main") return;
    const t = setTimeout(() => {
      if (i >= daftar.length - 1) tutup();
      else { setPrev(i); setI(i + 1); }
    }, durOf(i) * 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, fase, mode]);

  useEffect(() => { // adegan lama dibuang setelah selesai memudar
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 800);
    return () => clearTimeout(t);
  }, [prev]);

  useEffect(() => { // pengaman jika animasi penutup tidak sempat berjalan
    if (fase !== "tutup") return;
    const t = setTimeout(() => setFase("selesai"), 1200);
    return () => clearTimeout(t);
  }, [fase]);

  if (selesai) return null;
  const Isi = daftar[i].Isi;
  const Lama = prev !== null ? daftar[prev]?.Isi : null;

  return (
    <div className="cine" data-fase={fase} data-mode={mode} role="dialog" aria-modal="true" aria-label="Pengantar situs"
      style={{ "--total": `${total}s` } as CSSProperties}
      onAnimationEnd={(e) => { if (e.target === e.currentTarget && e.animationName === "cineLensa") setFase("selesai"); }}>
      <p className="sr-only">Animasi pembuka berdurasi sekitar {Math.round(total)} detik. Tombol Lewati akan muncul beberapa detik lagi; setelah itu Anda juga bisa menekan Escape.</p>
      <div className="cine-top">
        <p className="cine-hitung" aria-hidden><b>{pad(i + 1)}</b> / {pad(daftar.length)}<span>{daftar[i].nama}</span></p>
        {bisaLewati && <button ref={tombol} type="button" className="cine-lewati" onClick={tutup}>Lewati <span aria-hidden>»</span></button>}
      </div>
      {Lama && <div key={`lama-${prev}`} className="scene keluar" data-id={daftar[prev!].id} aria-hidden><Lama /></div>}
      <div key={i} className="scene" data-id={daftar[i].id} aria-hidden><Isi /></div>
      <div className="cine-progres" aria-hidden><i /></div>
    </div>
  );
}
