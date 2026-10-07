import { describe, expect, it } from "vitest";
import content from "../content/topics.json";
import type { Content } from "../lib/types";

const all = content as unknown as Content;
// Jalur owner: topik dan fase tanpa kolom role.
const c: Content = { ...all, phases: all.phases.filter((p) => !p.role), topics: all.topics.filter((t) => !t.role) };

describe("seed content", () => {
  it("23 topik, 69 soal, 6 fase + fase 0", () => {
    expect(c.topics).toHaveLength(23);
    expect(c.topics.reduce((n, t) => n + t.questions.length, 0)).toBe(69);
    expect(c.phases.map((p) => p.id).sort()).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it("slug unik dan tiap soal punya 4 pilihan dengan kunci valid", () => {
    const slugs = new Set(c.topics.map((t) => t.slug));
    expect(slugs.size).toBe(23);
    for (const t of c.topics) {
      expect(t.questions).toHaveLength(3);
      for (const q of t.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.correct_index).toBeGreaterThanOrEqual(0);
        expect(q.correct_index).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(10);
      }
      expect(t.points.length).toBeGreaterThanOrEqual(5);
      expect(t.units.length).toBeGreaterThanOrEqual(1);
      expect(t.university.length).toBeGreaterThanOrEqual(1);
      expect(t.sources.length).toBeGreaterThanOrEqual(2);
      expect(t.evidence_brief.length).toBeGreaterThan(40);
    }
  });

  it("20 topik mingguan menutup minggu 1 sampai 24 tanpa celah, 3 topik paralel", () => {
    const weekly = c.topics.filter((t) => t.week_from != null);
    const ongoing = c.topics.filter((t) => t.week_from == null);
    expect(weekly).toHaveLength(20);
    expect(ongoing).toHaveLength(3);
    for (let w = 1; w <= 24; w++) {
      const hits = weekly.filter((t) => t.week_from! <= w && w <= t.week_to!);
      expect(hits, `minggu ${w}`).toHaveLength(1);
    }
    for (const t of weekly) {
      const phase = c.phases.find((p) => p.id === t.phase_id)!;
      expect(t.week_from!).toBeGreaterThanOrEqual(phase.week_from!);
      expect(t.week_to!).toBeLessThanOrEqual(phase.week_to!);
    }
    for (const t of ongoing) expect(t.phase_id).toBe(0);
  });

  it("setiap sumber punya penerbit, tahun, dan kategori akreditasi; kategori hanya dari lembaga yang diakui", () => {
    const allowed = new Set(["universitas terakreditasi", "badan pemerintah", "badan standar", "asosiasi industri"]);
    for (const t of all.topics) for (const s of t.sources) {
      expect(s.publisher, `${t.slug} ${s.title}`).toBeTruthy();
      expect(s.year, `${t.slug} ${s.title}`).toBeTruthy();
      expect(allowed.has(s.accreditation), `${t.slug} ${s.title}: ${s.accreditation}`).toBe(true);
    }
    for (const t of c.topics) for (const m of t.university) expect(m.catalogue, `${t.slug} ${m.module}`).toBeTruthy();
  });

  it("sumber belajar bertahun 2020 sampai 2026, kecuali standar yang masih berlaku", () => {
    for (const t of all.topics) for (const s of t.sources) {
      if (s.kind === "aqf_unit" || s.kind === "university") continue; // unit AQF rilis 2022; katalog kampus 2025 sampai 2027
      const m = s.year.match(/\d{4}/);
      expect(m, `${t.slug} ${s.title}: tahun tidak ada`).toBeTruthy();
      const y = Number(m![0]);
      const exempt = s.kind === "standard" && Boolean(s.exempt);
      expect(exempt || (y >= 2020 && y <= 2026), `${t.slug} ${s.title}: ${s.year}`).toBe(true);
    }
  });

  it("tidak ada tanda pisah panjang di teks", () => {
    const text = JSON.stringify(all);
    expect(text).not.toMatch(/[—–]/);
    expect(text).not.toMatch(/\s--\s/);
  });

  it("slug unik di semua jalur", () => {
    expect(new Set(all.topics.map((t) => t.slug)).size).toBe(all.topics.length);
  });

  it.each(["lapangan", "teknis", "kreatif", "marketing"])("jalur %s: 12 modul versi panjang, satu per minggu, 5 soal per modul", (role) => {
    const topics = all.topics.filter((t) => t.role === role);
    const phases = all.phases.filter((p) => p.role === role);
    expect(all.role_weeks![role]).toBe(12);
    expect(topics).toHaveLength(12);
    for (let w = 1; w <= 12; w++) {
      expect(topics.filter((t) => t.week_from === w && t.week_to === w), `minggu ${w}`).toHaveLength(1);
      expect(phases.filter((p) => p.week_from! <= w && w <= p.week_to!), `fase minggu ${w}`).toHaveLength(1);
    }
    for (const t of topics) {
      expect(phases.some((p) => p.id === t.phase_id && p.week_from! <= t.week_from! && t.week_to! <= p.week_to!), t.slug).toBe(true);
      const words = t.sections!.flatMap((s) => s.body).join(" ").split(/\s+/).length;
      expect(t.sections!.length, t.slug).toBeGreaterThanOrEqual(5);
      expect(words, `${t.slug}: ${words} kata`).toBeGreaterThanOrEqual(800);
      expect(t.points.length).toBeGreaterThanOrEqual(5);
      expect(t.units.length).toBeGreaterThanOrEqual(1);
      expect(t.sources.length).toBeGreaterThanOrEqual(2);
      expect(t.questions).toHaveLength(5);
      for (const q of t.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.correct_index).toBeGreaterThanOrEqual(0);
        expect(q.correct_index).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(10);
      }
    }
  });
});
