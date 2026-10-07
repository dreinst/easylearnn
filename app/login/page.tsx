import AuthForm from "@/components/AuthForm";
import { Aura, Footer } from "@/components/AppShell";

export const metadata = { title: "Masuk" };

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <Aura />
      <main className="relative z-10 mx-auto max-w-md px-4 pb-10 pt-16">
        <div className="mb-6 flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- vector logo, tanpa optimasi */}
          <img src="/logo-mark.svg" alt="" className="h-10 w-10" />
          <span className="font-display text-2xl font-bold tracking-tight text-navy">EasyLearnn</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-navy">Masuk ke EasyLearnn</h1>
        <p className="mb-5 mt-1 text-sm text-mute">Lanjutkan modul belajar sesuai posisimu di tim.</p>
        <AuthForm mode="login" />
      </main>
      <Footer />
    </div>
  );
}
