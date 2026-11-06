import "server-only";
import type { Block, Warta, WartaCategory } from "./berita-data";
import type { Hack, HackCategory } from "./hacks-data";
import { db, isDbConfigured } from "./supabase";

export async function getBerita(): Promise<Warta[]> {
  if (!isDbConfigured()) return [];
  const { data, error } = await db().from("berita").select("*");
  if (error) console.error("getBerita:", error.message);
  return (data ?? [])
    .map((r) => ({
      slug: r.slug, title: r.title, excerpt: r.excerpt, category: r.category as WartaCategory,
      date: r.date, author: r.author, tags: r.tags ?? [], content: r.content as Block[],
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getWartaBySlug(slug: string) {
  return (await getBerita()).find((w) => w.slug === slug);
}

export async function getHacks(): Promise<Hack[]> {
  if (!isDbConfigured()) return [];
  const { data, error } = await db().from("hacks").select("*").order("created_at", { ascending: false });
  if (error) console.error("getHacks:", error.message);
  return (data ?? []).map((r) => ({
    slug: r.slug, title: r.title, category: r.category as HackCategory, summary: r.summary,
    keywords: r.keywords ?? [], steps: r.steps ?? [], quick: r.quick,
  }));
}

export type GaleriItem = { id: string; title: string; type: "foto" | "video"; url: string };

export async function getGaleri(): Promise<GaleriItem[]> {
  if (!isDbConfigured()) return [];
  const { data, error } = await db().from("galeri").select("id,title,type,url").order("created_at", { ascending: false });
  if (error) console.error("getGaleri:", error.message);
  return (data ?? []) as GaleriItem[];
}
