"use client";
import { useState } from "react";
import { DEWAN, DEWAN_INFO, type Anggota } from "@/lib/dewan-data";
import "@/app/dewan.css";

/** Satu kotak: depan = jabatan, belakang = nama. Desktop: terbalik saat kursor di atasnya. Layar sentuh: terbalik saat diketuk. */
function Kartu({ a }: { a: Anggota }) {
  const [buka, setBuka] = useState(false);
  // Pada perangkat dengan mouse, pembalikan diurus CSS (hover). Klik hanya berlaku di layar sentuh.
  const ketuk = () => { if (window.matchMedia("(hover: none)").matches) setBuka((b) => !b); };
  return (
    <button type="button" className={`dw-kartu ${buka ? "terbuka" : ""}`} onClick={ketuk} aria-pressed={buka} aria-label={`${a.jabatan}: ${a.nama}`}>
      <span className="dw-dalam" aria-hidden>
        <span className="dw-muka dw-depan">{a.jabatan}</span>
        <span className="dw-muka dw-belakang">{a.nama}</span>
      </span>
    </button>
  );
}

export default function DewanAmbalan() {
  return (
    <section aria-labelledby="dewan">
      <h2 id="dewan" className="text-2xl font-bold">Dewan Ambalan</h2>
      <p className="mt-2 font-semibold">{DEWAN_INFO.ambalan}</p>
      <p className="text-ink-soft">{DEWAN_INFO.gugus}</p>
      <p className="mt-3 text-sm text-ink-soft">
        <span className="dw-petunjuk-desktop">Arahkan kursor ke sebuah kotak untuk melihat nama.</span>
        <span className="dw-petunjuk-sentuh">Ketuk sebuah kotak untuk melihat nama.</span>
      </p>

      <div className="dw" role="group" aria-label={`${DEWAN_INFO.judul} ${DEWAN_INFO.ambalan}, ${DEWAN_INFO.gugus}`}>
        {DEWAN.map((g, gi) => {
          const kelas = [
            "dw-grup", `dw-${g.tipe}`,
            g.tipe === "tengah" ? `dw-tengah-${g.garis ?? "bawah"}` : "",
            g.bawah ? "dw-bawah" : "", g.akhir ? "dw-akhir" : "",
          ].join(" ");
          return (
            <div key={gi} className={kelas}>
              {g.baris.map((baris, bi) => (
                <div key={bi} className="dw-baris">
                  {baris.map((a) => <Kartu key={a.jabatan} a={a} />)}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
