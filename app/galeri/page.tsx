import type { Metadata } from "next";
import { Play } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { getGaleri } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const empty = (await getGaleri()).length === 0;
  const meta = buildMetadata({
    title: "Galeri Dokumentasi", path: "/galeri",
    description: "Foto dan video dokumentasi perkemahan, latihan, dan kegiatan lapangan ambalan.",
    keywords: ["galeri pramuka", "dokumentasi perkemahan", "foto kegiatan pramuka"],
  });
  return empty ? { ...meta, robots: { index: false, follow: true } } : meta;
}

const SPANS = ["md:col-span-2 md:row-span-2", "", "", "", "md:col-span-2", ""];

export default async function Galeri() {
  const items = await getGaleri();
  return (
    <>
      <PageHeader title="Galeri dokumentasi" lead="Potret perkemahan dan kegiatan lapangan dari tahun ke tahun." />
      {items.length === 0 ? (
        <div className="container-page mt-10">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-surface p-12 text-center">
            <p className="text-lg font-bold">Belum ada dokumentasi.</p>
            <p className="mx-auto mt-2 max-w-md text-ink-soft">Foto dan video kegiatan akan tampil di sini setelah ditambahkan oleh admin ambalan.</p>
          </div>
        </div>
      ) : (
        <div className="container-page mt-10 grid auto-rows-[200px] gap-4 md:grid-cols-4">
          {items.map((it, i) => {
            const body = (
              <>
                {it.type === "foto" && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.url} alt={it.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                )}
                {it.type === "video" && (
                  <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink">
                    <Play size={22} aria-hidden />
                  </span>
                )}
                <figcaption className="absolute inset-x-0 bottom-0 bg-white/85 px-4 py-3 text-sm font-semibold">{it.title}</figcaption>
              </>
            );
            return (
              <figure key={it.id} className={`relative overflow-hidden rounded-2xl bg-brand-tint ${SPANS[i % SPANS.length]}`}>
                {it.type === "video"
                  ? <a href={it.url} target="_blank" rel="noopener noreferrer" aria-label={`Tonton: ${it.title}`} className="block h-full">{body}</a>
                  : body}
              </figure>
            );
          })}
        </div>
      )}
    </>
  );
}
