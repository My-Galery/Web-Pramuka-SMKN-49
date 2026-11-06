import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import BeritaClient from "./BeritaClient";
import { getBerita } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const DESC = "Warta kegiatan ambalan: giat latihan, prestasi, bakti masyarakat, catatan ekspedisi alam, dan pengumuman resmi.";

export async function generateMetadata(): Promise<Metadata> {
  const empty = (await getBerita()).length === 0;
  const meta = buildMetadata({
    title: "Berita & Warta Kepramukaan", description: DESC, path: "/berita",
    keywords: ["berita pramuka", "warta kepramukaan", "ekspedisi alam", "bakti masyarakat", "prestasi pramuka"],
  });
  return empty ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function BeritaPage() {
  const items = await getBerita();
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: "Berita & Warta Kepramukaan", description: DESC,
        url: `${SITE.url}/berita`, inLanguage: "id-ID",
        hasPart: items.map((w) => ({ "@type": "Article", headline: w.title, datePublished: w.date, url: `${SITE.url}/berita/${w.slug}` })),
      }} />
      <PageHeader title="Berita dan warta" lead="Kabar terbaru dari lapangan, mulai dari latihan rutin sampai catatan ekspedisi." />
      <BeritaClient items={items} />
    </>
  );
}
