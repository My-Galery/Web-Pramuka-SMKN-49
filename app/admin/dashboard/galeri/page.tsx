import Link from "next/link";
import { Pencil, Play } from "lucide-react";
import { db } from "@/lib/supabase";
import { DeleteButton } from "@/components/admin/Lists";
import { Banner, PageHead } from "@/components/admin/ui";

type G = { id: string; title: string; type: string; url: string };

export default async function GaleriAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const sp = await searchParams;
  const { data } = await db().from("galeri").select("id,title,type,url").order("created_at", { ascending: false });
  const items = (data ?? []) as G[];
  return (
    <>
      <PageHead title="Dokumentasi" desc="Foto dan video kegiatan di halaman Galeri." action={{ href: "/admin/dashboard/galeri/baru", label: "Tambah dokumentasi" }} />
      {sp.saved && <Banner>Perubahan disimpan.</Banner>}
      {items.length === 0 ? (
        <p className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-ink-soft">Belum ada dokumentasi.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((g) => (
            <div key={g.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative h-40 bg-gradient-to-br from-brand-soft to-brand-tint">
                {g.type === "foto"
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={g.url} alt={g.title} loading="lazy" className="h-full w-full object-cover" />
                  : <span className="absolute inset-0 grid place-items-center"><Play aria-hidden /></span>}
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <p className="min-w-0 truncate text-sm font-semibold">{g.title}</p>
                <div className="flex shrink-0">
                  <Link href={`/admin/dashboard/galeri/${g.id}`} aria-label="Edit" title="Edit" className="grid h-9 w-9 place-items-center rounded-lg text-ink-soft hover:bg-brand-tint hover:text-brand-deep"><Pencil size={16} /></Link>
                  <DeleteButton table="galeri" id={g.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
