import "server-only";

export async function sendWhatsApp(target: string, message: string): Promise<void> {
  const token = process.env.FONNTE_TOKEN;
  if (!token) {
    if (process.env.NODE_ENV === "production") throw new Error("FONNTE_TOKEN belum diatur");
    console.log(`\n[DEV] WhatsApp ke ${target}:\n${message}\n`); // mode simulasi
    return;
  }
  const res = await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: { Authorization: token },
    body: new URLSearchParams({ target, message, countryCode: "62" }),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.status === false) throw new Error("Gagal mengirim WhatsApp");
}
