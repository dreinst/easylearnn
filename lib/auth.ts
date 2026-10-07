import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "el_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 hari

// Cookie sesi: "<id akun>.<kedaluwarsa>.<tanda tangan>". Kunci tanda tangan memakai DATA_TOKEN,
// rahasia yang sudah ada di server, supaya tidak perlu variabel environment baru.
const sign = (value: string) => createHmac("sha256", process.env.DATA_TOKEN || "").update(`session:${value}`).digest("hex");

export async function startSession(userId: string) {
  const value = `${userId}.${Date.now() + MAX_AGE * 1000}`;
  (await cookies()).set(COOKIE, `${value}.${sign(value)}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: MAX_AGE, path: "/" });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** Id akun dari cookie sesi, atau null kalau belum masuk, tanda tangan salah, atau sudah kedaluwarsa. */
export async function sessionUserId(): Promise<string | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !process.env.DATA_TOKEN) return null;
  const cut = raw.lastIndexOf(".");
  const value = raw.slice(0, cut);
  const mac = raw.slice(cut + 1);
  const good = sign(value);
  if (mac.length !== good.length || !timingSafeEqual(Buffer.from(mac), Buffer.from(good))) return null;
  const [id, exp] = value.split(".");
  return Number(exp) > Date.now() ? id : null;
}
