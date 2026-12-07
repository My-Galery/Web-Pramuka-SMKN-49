import type { Metadata } from "next";
import { SITE } from "./site";

// Gambar yang muncul saat tautan dibagikan (WhatsApp, Facebook, Telegram, dll.). Berkasnya: public/og-share.jpg (1200 x 630).
// Setelah mengganti gambarnya, ubah angka "v" agar WhatsApp mengambil gambar yang baru, bukan yang tersimpan lama.
export const OG_IMAGE = "/og-share.jpg?v=1";

type Opts = {
  title: string; description: string; path: string; keywords?: string[];
  type?: "website" | "article"; publishedTime?: string;
};

export function buildMetadata({ title, description, path, keywords = [], type = "website", publishedTime }: Opts): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: SITE.name, locale: "id_ID", type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
