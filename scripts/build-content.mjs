// Menyusun content/topics.json dari content/src/*. Jalankan: npm run build:content
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { PHASES } from "../content/src/phases.mjs";
import { TOPICS_A } from "../content/src/topics-a.mjs";
import { TOPICS_B } from "../content/src/topics-b.mjs";
import { TOPICS_C } from "../content/src/topics-c.mjs";
import { unitSource } from "../content/src/units.mjs";
import { RESOURCES } from "../content/src/resources.mjs";
import * as lapangan from "../content/src/role-lapangan.mjs";
import * as teknis from "../content/src/role-teknis.mjs";
import * as kreatif from "../content/src/role-kreatif.mjs";
import * as marketing from "../content/src/role-marketing.mjs";

// Jalur per role crew. Topik dan fase tanpa kolom `role` adalah milik owner.
const TRACKS = [lapangan, teknis, kreatif, marketing];

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..", "content", "topics.json");

const withRole = (track, list) => list.map((x) => ({ ...x, role: track.ROLE }));
const topics = [...TOPICS_A, ...TOPICS_B, ...TOPICS_C, ...TRACKS.flatMap((k) => withRole(k, k.TOPICS))].map((t) => {
  const seen = new Set();
  const sources = [];
  const push = (s) => {
    if (seen.has(s.url)) return;
    seen.add(s.url);
    sources.push({ id: `${t.slug}-s${sources.length + 1}`, description: "", publisher: "", year: "", accreditation: "", embeddable: null, ...s });
  };
  for (const u of t.units) push(unitSource(u.unit_code));
  for (const m of t.university) push({ title: `${m.institution}: ${m.programme}`, description: `Modul acuan: ${m.module}.`, url: m.url, kind: "university", publisher: m.institution, year: m.catalogue, accreditation: "universitas terakreditasi" });
  for (const s of RESOURCES[t.slug] || []) push(s);
  for (const s of t.sources || []) push(s);
  const questions = t.questions.map((q, i) => ({ id: `${t.slug}-q${i + 1}`, ...q }));
  return { ...t, sources, questions };
});

const content = {
  version: 2,
  program_weeks: 24,
  role_weeks: Object.fromEntries(TRACKS.map((k) => [k.ROLE, k.WEEKS])),
  phases: [...PHASES, ...TRACKS.flatMap((k) => withRole(k, k.PHASES))],
  topics,
};
writeFileSync(out, JSON.stringify(content, null, 2) + "\n");
const nq = topics.reduce((n, t) => n + t.questions.length, 0);
const ns = topics.reduce((n, t) => n + t.sources.length, 0);
console.log(`content/topics.json: ${topics.length} topik, ${nq} soal, ${ns} sumber`);
