import type { Metadata } from "next";
import { SITE } from "./site";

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
      images: [{ url: "/og-default.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-default.png"] },
  };
}
