import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sessionUserId } from "./auth";
import type { Content, Progress, QuizAttempt, Settings, User } from "./types";

const BASE = (process.env.DATA_API_URL || "").replace(/\/$/, "");
const TOKEN = process.env.DATA_TOKEN || "";

export class DataError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Semua data milik satu akun: id akun dari cookie sesi dikirim ke layanan data lewat header x-user. */
async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const id = await sessionUserId();
  if (!id) throw new DataError(401, "Sesi berakhir, silakan masuk lagi");
  return anon<T>(path, { ...init, headers: { "x-user": id } });
}

async function anon<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!BASE || !TOKEN) throw new DataError(500, "DATA_API_URL atau DATA_TOKEN belum diisi di environment");
  const res = await fetch(BASE + path, {
    ...init,
    cache: "no-store",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json", ...(init.headers || {}) },
  });
  if (!res.ok) {
    let message = `Layanan data menjawab ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {}
    throw new DataError(res.status, message);
  }
  return res.json() as Promise<T>;
}

// Rute akun: belum ada sesi, jadi tanpa header x-user.
export const login = (data: { email: string; password: string }) => anon<User>("/auth/login", { method: "POST", body: JSON.stringify(data) });
export const register = (data: { email: string; name: string; password: string; role: string }) =>
  anon<User>("/auth/register", { method: "POST", body: JSON.stringify(data) });

/** Halaman tanpa sesi yang sah diarahkan ke /login. Dedup per request (layout + page memanggil keduanya). */
const page = <T>(path: string) =>
  call<T>(path).catch((e) => {
    if (e instanceof DataError && e.status === 401) redirect("/login");
    throw e;
  });
export const getContent = cache(() => page<Content>("/content"));
export const getProgress = cache(() => page<Progress>("/progress"));

export const patchSettings = (patch: Partial<Settings>) => call<Settings>("/settings", { method: "PATCH", body: JSON.stringify(patch) });
export const resetProgress = () => call<{ ok: true }>("/progress/reset", { method: "POST" });

export const recordQuizAttempt = (data: { topic: string; answers: number[]; score: number; total: number; passed: boolean }) =>
  call<{ attempt: QuizAttempt; study_day: string }>("/quiz-attempts", { method: "POST", body: JSON.stringify(data) });

export const getPushPublicKey = () => call<{ key: string; enabled: boolean }>("/push/public-key");
export const addPushSubscription = (sub: { endpoint: string; keys: { p256dh: string; auth: string } }) =>
  call<{ ok: true; count: number }>("/push/subscriptions", { method: "POST", body: JSON.stringify(sub) });
export const removePushSubscription = (endpoint: string) =>
  call<{ ok: true; count: number }>("/push/subscriptions", { method: "DELETE", body: JSON.stringify({ endpoint }) });
export const chatViaHermes = (prompt: string) =>
  call<{ reply: string; via: string; model: string; ms: number }>("/chat", { method: "POST", body: JSON.stringify({ prompt }) });

export const sendTestPush = () => call<{ sent: number; failed: number; removed: number; detail?: string }>("/push/test", { method: "POST" });
