"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CREW_ROLES } from "@/lib/roles";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const daftar = mode === "register";
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
    if (!res.ok) {
      const b = await res.json().catch(() => ({}));
      setBusy(false);
      setError(b.error || "Gagal, coba lagi");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="card grid gap-4">
      {daftar && (
        <div>
          <label className="label" htmlFor="name">Nama</label>
          <input id="name" className="input" value={form.name} onChange={set("name")} autoComplete="name" required maxLength={80} />
        </div>
      )}
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" type="email" className="input" value={form.email} onChange={set("email")} autoComplete="email" required />
      </div>
      <div>
        <label className="label" htmlFor="password">Kata sandi</label>
        <input id="password" type="password" className="input" value={form.password} onChange={set("password")} autoComplete={daftar ? "new-password" : "current-password"} required minLength={daftar ? 8 : undefined} />
        {daftar && <p className="mt-1 text-xs text-mute">Minimal 8 karakter.</p>}
      </div>
      {daftar && (
        <fieldset>
          <legend className="label">Posisi kamu di tim</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {CREW_ROLES.map((r) => (
              <label key={r.role} className={`cursor-pointer rounded-xl border p-3 transition-colors ${form.role === r.role ? "border-accent bg-accent/5" : "border-line bg-white hover:bg-cream-2"}`}>
                <input type="radio" name="role" value={r.role} checked={form.role === r.role} onChange={set("role")} className="sr-only" required />
                <span className="block text-sm font-bold text-navy">{r.label}</span>
                <span className="block text-xs text-mute">{r.hint}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-mute">Posisi menentukan modul yang kamu pelajari. Kalau salah pilih, minta superadmin mengubahnya.</p>
        </fieldset>
      )}
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      <button className="btn-accent" disabled={busy}>{busy ? "Memproses" : daftar ? "Daftar dan mulai belajar" : "Masuk"}</button>
      <p className="text-center text-sm text-mute">
        {daftar ? "Sudah punya akun? " : "Crew baru? "}
        <Link href={daftar ? "/login" : "/register"} className="font-bold text-accent hover:underline">{daftar ? "Masuk" : "Daftar di sini"}</Link>
      </p>
      {!daftar && <p className="text-center text-xs text-mute">Lupa kata sandi? Hubungi superadmin untuk mengatur ulang.</p>}
    </form>
  );
}
