import Link from "next/link";
import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { Contours } from "@/components/home/Map";
import { getBerita, getHacks } from "@/lib/content";
import { HACK_CATEGORIES } from "@/lib/hacks-data";
import { FOTO_ANGGOTA, FOTO_ANGGOTA_ALT, FOTO_ANGGOTA_KETERANGAN, FOTO_LATAR, TIMELINE } from "@/lib/home-data";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { SITE } from "@/lib/site";
import s from "./home.module.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["normal", "italic"] });
const SERIF = "font-[family-name:var(--font-serif)]";
const LINK = "underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-deep";
const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export const revalidate = 3600; // "Catatan hari ini" berganti tiap hari

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: `${SITE.name} | ${SITE.tagline}`, description: SITE.description, path: "/",
    keywords: ["ambalan pramuka", "hacks kepramukaan", "warta pramuka", "sandi morse"],
  });
}

const ISI = [
  { no: "01", title: "Sandi & Isyarat", note: "Morse, semaphore, dan trik menghafalnya.", href: "/hacks" },
  { no: "02", title: "Tali Temali", note: "Simpul dan rumus dasar pionering.", href: "/hacks" },
  { no: "03", title: "Navigasi Darat", note: "Azimuth, kompas, dan mengukur dengan bayangan.", href: "/hacks" },
  { no: "04", title: "P3K & Survival", note: "Urutan DRSABC dan simulasi tersesat.", href: "/hacks" },
];

export default async function Home() {
  const [berita, hacks] = await Promise.all([getBerita(), getHacks()]);
  const [utama, ...lain] = berita.slice(0, 4);
  const hari = Math.floor(Date.now() / 86_400_000);
  const catatan = hacks.length ? hacks[hari % hacks.length] : null;

  return (
    <div className={serif.variable}>
      {/* Hero */}
      <section className={`${s.hero} border-b border-[#1F6F96]/15`}>
        <div className={s.heroPhoto} style={{ backgroundImage: `url(${FOTO_LATAR})` }} aria-hidden />
        <div className={s.heroTint} aria-hidden />
        <div className={s.heroGrid} aria-hidden />

        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div>
            <h1 className={`${SERIF} text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl`}>{SITE.name}</h1>
            <p className={`${SERIF} mt-3 text-2xl italic text-ink-soft`}>{SITE.tagline}</p>
            <p className="mt-6 max-w-lg text-lg leading-8 text-ink-soft">
              Warta kegiatan dan catatan belajar dari {SITE.fullName}: sandi, tali temali, navigasi darat, dan P3K, disusun agar mudah dibawa ke lapangan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href="/hacks" className="btn btn-primary">Buka buku saku</Link>
              <Link href="/berita" className={`inline-flex items-center gap-1.5 font-semibold ${LINK}`}>
                Baca warta terbaru <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>

          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-ink/20 bg-[#BFE2F2]">
              <Contours tone="blue" className="absolute inset-0 h-full w-full" /> {/* tampil hanya jika foto belum ada */}
              <div role="img" aria-label={FOTO_ANGGOTA_ALT} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${FOTO_ANGGOTA})` }} />
            </div>
            <figcaption className="mt-3 text-sm text-ink-soft">{FOTO_ANGGOTA_KETERANGAN}</figcaption>
          </figure>
        </div>
      </section>

      {/* Daftar isi */}
      <section className="container-page grid gap-10 py-20 lg:grid-cols-[1fr_2fr]" aria-labelledby="h-isi">
        <div>
          <h2 id="h-isi" className={`${SERIF} text-3xl font-medium tracking-tight sm:text-4xl`}>Isi buku saku</h2>
          <p className="mt-3 max-w-xs leading-7 text-ink-soft">Empat bab yang paling sering dipakai saat latihan dan ujian, bisa dicari, disalin, dan dicetak.</p>
        </div>
        <ol className="border-b border-ink/20">
          {ISI.map((i) => (
            <li key={i.no}>
              <Link href={i.href} className="group grid grid-cols-[2.6rem_1fr_auto] items-baseline gap-4 border-t border-ink/20 px-2 py-5 transition-colors hover:bg-brand-tint/70">
                <span className={`${SERIF} text-2xl text-[#A44A24]`}>{i.no}</span>
                <span><span className="block text-lg font-bold">{i.title}</span><span className="text-sm text-ink-soft">{i.note}</span></span>
                <ArrowRight size={18} className="self-center transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Catatan hari ini */}
      {catatan && (
        <section className="bg-brand" aria-labelledby="h-catatan">
          <div className="container-page grid items-start gap-10 py-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 id="h-catatan" className={`${SERIF} text-3xl font-medium tracking-tight sm:text-4xl`}>Catatan hari ini</h2>
              <p className="mt-3 max-w-xs leading-7 text-ink/80">Satu trik dari buku saku. Berganti setiap hari, jadi tidak ada salahnya menengok lagi besok.</p>
              <Link href={`/hacks#${catatan.slug}`} className="mt-6 inline-flex items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4">
                Buka di halaman Hacks <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <article className={`${s.ruled} rounded-sm border border-ink/10 pb-4 pl-8 pr-6 pt-[18px]`}>
              <p className="text-sm font-semibold leading-9 text-brand-deep">{HACK_CATEGORIES.find((c) => c.id === catatan.category)?.label ?? catatan.category}</p>
              <h3 className={`${SERIF} text-2xl font-medium leading-9`}>{catatan.title}</h3>
              <ol className="list-decimal pl-5 leading-9">
                {catatan.steps.map((st, i) => <li key={i}>{st}</li>)}
              </ol>
              <p className="font-semibold leading-9">Ringkas: <span className="font-normal">{catatan.quick}</span></p>
            </article>
          </div>
        </section>
      )}

      {/* Warta */}
      {utama && (
        <section className="container-page py-20" aria-labelledby="h-warta">
          <div className="flex items-end justify-between gap-4">
            <h2 id="h-warta" className={`${SERIF} text-3xl font-medium tracking-tight sm:text-4xl`}>Warta terbaru</h2>
            <Link href="/berita" className={`inline-flex items-center gap-1.5 text-sm font-semibold ${LINK}`}>Semua warta <ArrowRight size={14} aria-hidden /></Link>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <article className="group relative">
              <div className="relative h-60 overflow-hidden rounded-sm border border-ink/20 bg-[#BFE2F2] sm:h-72">
                <Contours tone="blue" className="absolute inset-0 h-full w-full" />
                <span className="absolute bottom-4 left-4 rounded-sm bg-white/90 px-3 py-1 text-xs font-semibold">{utama.category}</span>
              </div>
              <p className="mt-5 text-sm text-ink-soft">{formatDate(utama.date)}</p>
              <h3 className={`${SERIF} mt-2 text-3xl font-medium leading-tight`}>
                <Link href={`/berita/${utama.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-deep">{utama.title}</Link>
              </h3>
              <p className="mt-3 max-w-xl leading-7 text-ink-soft">{utama.excerpt}</p>
            </article>
            {lain.length > 0 && (
              <ul className="self-start border-b border-ink/20">
                {lain.map((w) => (
                  <li key={w.slug}>
                    <Link href={`/berita/${w.slug}`} className="grid grid-cols-[3.6rem_1fr] gap-4 border-t border-ink/20 py-5 transition-colors hover:bg-brand-tint/70">
                      <span className="text-center leading-none">
                        <span className={`${SERIF} block text-4xl`}>{Number(w.date.slice(8, 10))}</span>
                        <span className="mt-1 block text-xs text-ink-soft">{BULAN[Number(w.date.slice(5, 7)) - 1]}</span>
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-brand-deep">{w.category}</span>
                        <span className={`${SERIF} mt-0.5 block text-xl leading-snug`}>{w.title}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Kalender kegiatan */}
      <section className="border-t border-ink/15 bg-surface" aria-labelledby="h-kalender">
        <div className="container-page py-16">
          <h2 id="h-kalender" className={`${SERIF} text-3xl font-medium tracking-tight sm:text-4xl`}>Kalender kegiatan</h2>
          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <li key={`${i}-${t.when}`} className="relative border-t-2 border-ink pb-8 pt-6">
                <span aria-hidden className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-[#A44A24] ring-4 ring-surface" />
                <p className={`${SERIF} text-xl font-medium`}>{t.when}</p>
                <p className="mt-1.5 leading-7 text-ink-soft">{t.what}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-soft">
            Ada koreksi materi atau usulan topik? Sampaikan lewat <Link href="/kontak" className={`font-semibold ${LINK}`}>halaman kontak</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
