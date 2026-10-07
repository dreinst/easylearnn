import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { chatViaHermes, DataError, getContent, getProgress } from "@/lib/data";
import { ROLE_LABEL } from "@/lib/roles";
import type { User } from "@/lib/types";
import { findTopic } from "@/lib/status";
import { stripDashes } from "@/lib/humanize";

const MODEL = "claude-haiku-4-5";

const learner = (u: User) =>
  u.role === "owner" || u.role === "superadmin"
    ? `${u.name || "Donny"}, pemilik usaha event organizer dan wedding organizer di Indonesia yang sedang belajar event management memakai kurikulum Enter Event House dengan acuan unit kompetensi AQF SIT50322 dan modul kampus luar negeri`
    : `${u.name || "seorang crew"}, crew D'Production (event organizer di Malang) di posisi ${ROLE_LABEL[u.role].toLowerCase()} yang sedang mengikuti modul belajar mingguan untuk posisinya`;

const style = (u: User) => `Kamu tutor pribadi untuk ${learner(u)}.

Cara menjawab:
- Bahasa Indonesia yang wajar, seperti kolega berpengalaman yang menjelaskan langsung ke intinya. Contoh diambil dari dunia EO dan WO.
- Jawab pertanyaannya dulu, baru tambahan singkat kalau perlu. Panjang secukupnya, jangan bertele-tele.
- Kalau ditanya di luar materi, jawab singkat lalu arahkan kembali ke topik belajar.
- Jangan mengarang nama unit AQF, kode, atau sumber. Kalau tidak yakin, katakan tidak yakin.

Larangan gaya tulisan (wajib dipatuhi di seluruh keluaran):
- Jangan pernah memakai em dash, en dash, atau dua tanda hubung sebagai tanda pisah. Pakai koma, titik, atau tanda kurung.
- Jangan memakai pola "bukan X tapi Y" atau "bukan hanya X, melainkan Y".
- Jangan menutup jawaban dengan satu kalimat pendek yang mengulang poin.
- Jangan memaksakan tiga hal sejajar kalau isinya tidak tiga.
- Jangan memakai label tebal di tiap butir daftar, dan jangan memakai judul untuk jawaban pendek.
- Jangan memakai kata basa-basi seperti "Tentu!", "Pertanyaan bagus", atau menawarkan bantuan lanjutan di akhir.
- Hindari klaim yang dibesar-besarkan dan kata-kata seperti "krusial", "sangat penting", "landscape", "robust".`;

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const history = Array.isArray(body.messages) ? body.messages : [];
  const messages: Anthropic.MessageParam[] = history
    .filter((m: { role: string; content: string }) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-12)
    .map((m: { role: "user" | "assistant"; content: string }) => ({ role: m.role, content: m.content.slice(0, 4000) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Pesan kosong" }, { status: 400 });
  }

  const STYLE = style((await getProgress()).user);
  let context = "";
  if (body.slug) {
    const t = findTopic(await getContent(), String(body.slug));
    if (t) {
      context = `\n\nTopik yang sedang dibuka pengguna: "${t.title}" (${t.curriculum_ref}).\nRingkasan: ${t.summary}\n${(t.sections ?? []).map((x) => `${x.title}: ${x.body.join(" ")}`).join("\n")}\nInti materi:\n${t.points.map((p) => `- ${p}`).join("\n")}\nUnit AQF terkait: ${t.units.map((u) => `${u.unit_code} ${u.unit_name}`).join("; ")}\nModul kampus pembanding: ${t.university.map((m) => `${m.module} (${m.institution})`).join("; ")}`;
    }
  }

  // Jalur utama: diteruskan lewat layanan data internal. Kalau ANTHROPIC_API_KEY
  // diisi di Vercel, pakai API langsung.
  if (!process.env.ANTHROPIC_API_KEY) {
    const transcript = messages.map((m) => `${m.role === "user" ? "Pengguna" : "Tutor"}: ${typeof m.content === "string" ? m.content : ""}`).join("\n\n");
    const prompt = `${STYLE}${context}\n\nBerikut percakapan sejauh ini. Balas HANYA dengan jawaban tutor untuk pesan pengguna yang terakhir, tanpa awalan "Tutor:".\n\n${transcript}`;
    try {
      const r = await chatViaHermes(prompt);
      return NextResponse.json({ reply: stripDashes(r.reply), via: r.via });
    } catch (e) {
      const status = e instanceof DataError ? e.status : 502;
      return NextResponse.json({ error: e instanceof DataError ? e.message : "Gagal menghubungi asisten belajar" }, { status });
    }
  }

  const client = new Anthropic();
  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 1200,
      system: STYLE + context,
      messages,
    });
    const text = res.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
    return NextResponse.json({ reply: stripDashes(text), via: "api" });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return NextResponse.json({ error: "Kunci API Anthropic tidak valid" }, { status: 503 });
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ error: "Batas permintaan AI tercapai, coba lagi sebentar" }, { status: 429 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ error: `Layanan AI menjawab ${e.status}` }, { status: 502 });
    return NextResponse.json({ error: "Gagal menghubungi AI" }, { status: 502 });
  }
}
