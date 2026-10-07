// Layanan data Production Book: menyimpan progres belajar dan jurnal (bukti kerja)
// sebagai berkas biasa di satu folder, plus pengingat Web Push harian.
// Tanpa database. Semua endpoint (kecuali /health) butuh header Authorization: Bearer <DATA_TOKEN>.

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFile } = require("node:child_process");
const webpush = require("web-push");

const PORT = Number(process.env.PORT || 3210);
const DATA_DIR = process.env.DATA_DIR || "/data";
const SEED_FILE = process.env.SEED_FILE || "/seed/topics.json";
const TOKEN = process.env.DATA_TOKEN || "";
const APP_URL = (process.env.APP_URL || "").replace(/\/$/, "");
const VAPID_PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY || "";
const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY || "";
const VAPID_SUBJECT = process.env.VAPID_SUBJECT || "mailto:admin@example.com";
const MAX_BODY = 6 * 1024 * 1024; // 6 MB (lampiran base64 maksimal sekitar 4 MB)
// Chatbot lewat Hermes CLI (memakai kredensial Anthropic yang sudah ada di ~/.hermes)
const HERMES_BIN = process.env.HERMES_BIN || "/usr/local/bin/hermes";
const HERMES_MODEL = process.env.HERMES_MODEL || "claude-haiku-4-5";
const HERMES_PROVIDER = process.env.HERMES_PROVIDER || "anthropic";
const HERMES_PROFILE = process.env.HERMES_PROFILE || ""; // kosong = profile default Hermes
const HERMES_TOOLSET = process.env.HERMES_TOOLSET || "clarify"; // toolset paling tidak berbahaya; tanpa terminal, memory, web
const HERMES_TIMEOUT_MS = Number(process.env.HERMES_TIMEOUT_MS || 120000);
const CHAT_MAX_PER_10MIN = Number(process.env.CHAT_MAX_PER_10MIN || 40);
const PROGRAM_WEEKS = 24;

if (!TOKEN) {
  console.error("DATA_TOKEN belum diisi. Berhenti.");
  process.exit(1);
}

const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json"); // progres owner (sudah ada sebelum ada akun)
const PROGRESS_DIR = path.join(DATA_DIR, "progress"); // progres akun lain: progress/<id>.json
const USERS_FILE = path.join(DATA_DIR, "users.json");
const OWNER_ID = "owner";
// Role yang boleh dipilih saat mendaftar sendiri. Owner dan superadmin hanya dibuat lewat CLI di bawah.
const CREW_ROLES = ["lapangan", "teknis", "kreatif", "marketing"];
const ROLES = ["owner", "superadmin", ...CREW_ROLES];
const JOURNAL_DIR = path.join(DATA_DIR, "jurnal");
const ATTACH_DIR = path.join(JOURNAL_DIR, "lampiran");

const pushEnabled = Boolean(VAPID_PUBLIC_KEY && VAPID_PRIVATE_KEY);
if (pushEnabled) webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

// ---------- berkas ----------

function ensureDirs() {
  fs.mkdirSync(ATTACH_DIR, { recursive: true });
  fs.mkdirSync(PROGRESS_DIR, { recursive: true });
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, value) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  fs.renameSync(tmp, file);
}

function defaultProgress() {
  return {
    settings: {
      display_name: "",
      timezone: "Asia/Jakarta",
      program_start: null,
      remind_time: "20:00",
      remind_push: true,
    },
    quiz_attempts: [],
    evidence: [],
    study_days: [],
    push_subscriptions: [],
    reminder_log: [],
  };
}

function progressFile(id) {
  return id === OWNER_ID ? PROGRESS_FILE : path.join(PROGRESS_DIR, `${id}.json`);
}

function loadProgress(id = OWNER_ID) {
  const p = readJson(progressFile(id), null);
  if (!p) {
    const fresh = defaultProgress();
    writeJson(progressFile(id), fresh);
    return fresh;
  }
  return { ...defaultProgress(), ...p, settings: { ...defaultProgress().settings, ...(p.settings || {}) } };
}

// ---------- akun ----------

const loadUsers = () => readJson(USERS_FILE, []);
const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role });
const hashPassword = (password, salt) => crypto.scryptSync(password, salt, 32).toString("hex");

function checkUserInput({ email, name, password, role }, roles) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) throw httpError(400, "Email tidak valid");
  if (!name || name.length > 80) throw httpError(400, "Nama wajib diisi");
  if (password.length < 8 || password.length > 200) throw httpError(400, "Kata sandi minimal 8 karakter");
  if (!roles.includes(role)) throw httpError(400, "Role tidak dikenal");
}

function createUser(input, roles) {
  const u = { email: String(input.email || "").trim().toLowerCase(), name: String(input.name || "").trim(), password: String(input.password || ""), role: String(input.role || "") };
  checkUserInput(u, roles);
  const users = loadUsers();
  if (users.some((x) => x.email === u.email)) throw httpError(409, "Email sudah terdaftar");
  // Progres yang sudah ada sebelum ada akun adalah milik owner, jadi owner pertama memakai berkas itu.
  const id = u.role === "owner" && !users.some((x) => x.id === OWNER_ID) ? OWNER_ID : crypto.randomUUID();
  const salt = crypto.randomBytes(16).toString("hex");
  const user = { id, email: u.email, name: u.name, role: u.role, salt, hash: hashPassword(u.password, salt), created_at: new Date().toISOString() };
  writeJson(USERS_FILE, [...users, user]);
  const progress = loadProgress(id);
  if (!progress.settings.display_name) {
    progress.settings.display_name = u.name;
    writeJson(progressFile(id), progress);
  }
  return user;
}

// Jalur konten per role: superadmin melihat modul owner.
const trackOf = (role) => (CREW_ROLES.includes(role) ? role : "owner");

function contentFor(role) {
  const c = loadContent();
  const track = trackOf(role);
  const mine = (x) => (x.role || "owner") === track;
  return { ...c, program_weeks: (c.role_weeks || {})[track] || c.program_weeks, phases: (c.phases || []).filter(mine), topics: (c.topics || []).filter(mine) };
}

const authStamps = [];
function authAllowed() {
  const now = Date.now();
  while (authStamps.length && now - authStamps[0] > 10 * 60 * 1000) authStamps.shift();
  if (authStamps.length >= 60) return false;
  authStamps.push(now);
  return true;
}

function loadContent() {
  const c = readJson(CONTENT_FILE, null);
  if (c) return c;
  const seed = readJson(SEED_FILE, null);
  if (seed) {
    writeJson(CONTENT_FILE, seed);
    console.log("content.json dibuat dari seed");
    return seed;
  }
  return { version: 0, program_weeks: PROGRAM_WEEKS, phases: [], topics: [] };
}

function resetContentFromSeed() {
  const seed = readJson(SEED_FILE, null);
  if (!seed) throw httpError(500, "Seed tidak ditemukan di " + SEED_FILE);
  // pertahankan hasil pengecekan embeddable yang sudah ada
  const old = readJson(CONTENT_FILE, null);
  if (old) {
    const known = new Map();
    for (const t of old.topics || []) for (const s of t.sources || []) known.set(s.url, s);
    for (const t of seed.topics || []) for (const s of t.sources || []) {
      const k = known.get(s.url);
      if (k && k.embeddable !== undefined) {
        s.embeddable = k.embeddable;
        s.embeddable_checked_at = k.embeddable_checked_at;
      }
    }
  }
  writeJson(CONTENT_FILE, seed);
  return seed;
}

// ---------- tanggal (zona waktu profil) ----------

function todayInTz(tz, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function timeInTz(tz, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value ?? "00";
  return `${get("hour")}:${get("minute")}`;
}

function addDays(ymd, n) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + n * 86400000).toISOString().slice(0, 10);
}

function diffDays(a, b) {
  const p = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((p(b) - p(a)) / 86400000);
}

function weekOf(programStart, today, weeks) {
  const days = diffDays(programStart, today);
  if (days < 0) return 0;
  const w = Math.floor(days / 7) + 1;
  return w > weeks ? weeks + 1 : w;
}

function streakCount(studyDays, today) {
  const set = new Set(studyDays.map((d) => d.day));
  let cursor = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(cursor)) { n++; cursor = addDays(cursor, -1); }
  return n;
}

function recordStudyDay(progress, trigger) {
  const day = todayInTz(progress.settings.timezone || "Asia/Jakarta");
  if (!progress.study_days.some((d) => d.day === day)) {
    progress.study_days.push({ day, trigger });
    progress.study_days.sort((a, b) => (a.day < b.day ? -1 : 1));
  }
  return day;
}

// ---------- util http ----------

function httpError(status, message) {
  const e = new Error(message);
  e.status = status;
  return e;
}

function send(res, status, body, headers = {}) {
  const data = typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, { "content-type": Buffer.isBuffer(body) ? "application/octet-stream" : "application/json; charset=utf-8", ...headers });
  res.end(data);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(httpError(413, "Berkas terlalu besar (maksimal sekitar 4 MB)")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
      catch { reject(httpError(400, "Body bukan JSON")); }
    });
    req.on("error", reject);
  });
}

function safeName(name) {
  return String(name || "berkas").replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 80);
}

function frontmatter(obj) {
  return "---\n" + Object.entries(obj).filter(([, v]) => v != null && v !== "").map(([k, v]) => `${k}: ${String(v).replace(/\n/g, " ")}`).join("\n") + "\n---\n";
}

// ---------- handler ----------

async function handle(req, res) {
  const url = new URL(req.url, "http://x");
  const p = url.pathname;
  const m = req.method;

  if (p === "/health") return send(res, 200, { ok: true, push: pushEnabled, data_dir: DATA_DIR });

  const auth = req.headers.authorization || "";
  const given = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const ok = given.length === TOKEN.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(TOKEN));
  if (!ok) return send(res, 401, { error: "Token tidak valid" });

  // --- akun ---
  if ((p === "/auth/register" || p === "/auth/login") && m === "POST") {
    if (!authAllowed()) throw httpError(429, "Terlalu banyak percobaan, coba lagi beberapa menit lagi");
    const body = await readBody(req);
    if (p === "/auth/register") return send(res, 200, publicUser(createUser(body, CREW_ROLES)));
    const email = String(body.email || "").trim().toLowerCase();
    const u = loadUsers().find((x) => x.email === email);
    const given = u ? hashPassword(String(body.password || ""), u.salt) : "";
    if (!u || !crypto.timingSafeEqual(Buffer.from(given), Buffer.from(u.hash))) throw httpError(401, "Email atau kata sandi salah");
    return send(res, 200, publicUser(u));
  }

  // Semua rute di bawah ini milik satu akun. Aplikasi mengirim id akun dari sesi lewat header x-user.
  // Tanpa header (versi aplikasi sebelum ada login) permintaan dianggap dari owner.
  const uid = String(req.headers["x-user"] || OWNER_ID);
  const user = loadUsers().find((x) => x.id === uid) || (req.headers["x-user"] ? null : { id: OWNER_ID, email: "", name: "", role: "owner" });
  if (!user) throw httpError(401, "Akun tidak ditemukan, silakan masuk lagi");
  const FILE = progressFile(user.id);

  // --- konten ---
  if (p === "/content" && m === "GET") return send(res, 200, contentFor(user.role));
  if (p === "/content" && m === "PUT") {
    const body = await readBody(req);
    if (!Array.isArray(body.topics) || !Array.isArray(body.phases)) throw httpError(400, "Konten tidak lengkap");
    writeJson(CONTENT_FILE, body);
    return send(res, 200, { ok: true });
  }
  if (p === "/content/reset" && m === "POST") return send(res, 200, resetContentFromSeed());

  // --- progres ---
  if (p === "/progress" && m === "GET") return send(res, 200, { ...loadProgress(user.id), user: publicUser(user) });
  if (p === "/settings" && m === "PATCH") {
    const body = await readBody(req);
    const progress = loadProgress(user.id);
    const s = progress.settings;
    if ("display_name" in body) s.display_name = String(body.display_name || "").slice(0, 80);
    if ("timezone" in body) {
      try { Intl.DateTimeFormat("en", { timeZone: body.timezone }); s.timezone = body.timezone; }
      catch { throw httpError(400, "Zona waktu tidak dikenal"); }
    }
    if ("program_start" in body) {
      if (body.program_start === null) s.program_start = null;
      else if (/^\d{4}-\d{2}-\d{2}$/.test(body.program_start)) s.program_start = body.program_start;
      else throw httpError(400, "Tanggal mulai harus YYYY-MM-DD");
    }
    if ("remind_time" in body) {
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(body.remind_time)) throw httpError(400, "Jam pengingat harus HH:MM");
      s.remind_time = body.remind_time;
    }
    if ("remind_push" in body) s.remind_push = Boolean(body.remind_push);
    writeJson(FILE, progress);
    return send(res, 200, s);
  }
  if (p === "/progress/reset" && m === "POST") {
    const progress = loadProgress(user.id);
    for (const e of progress.evidence) removeEvidenceFiles(e);
    const fresh = defaultProgress();
    fresh.settings = { ...progress.settings, program_start: null };
    fresh.push_subscriptions = progress.push_subscriptions;
    writeJson(FILE, fresh);
    return send(res, 200, { ok: true });
  }

  // --- kuis ---
  if (p === "/quiz-attempts" && m === "POST") {
    const body = await readBody(req);
    if (typeof body.topic !== "string" || !Array.isArray(body.answers)) throw httpError(400, "Data kuis tidak lengkap");
    const progress = loadProgress(user.id);
    const attempt = {
      id: crypto.randomUUID(),
      topic: body.topic,
      answers: body.answers.map(Number),
      score: Number(body.score),
      total: Number(body.total),
      passed: Boolean(body.passed),
      attempted_at: new Date().toISOString(),
    };
    progress.quiz_attempts.push(attempt);
    const day = recordStudyDay(progress, "quiz");
    writeJson(FILE, progress);
    return send(res, 200, { attempt, study_day: day });
  }

  // --- bukti kerja / jurnal ---
  if (p === "/evidence" && m === "POST") {
    const body = await readBody(req);
    if (typeof body.topic !== "string" || !body.topic) throw httpError(400, "Topik wajib");
    const note = String(body.note || "").trim();
    const link = body.link ? String(body.link).trim() : null;
    if (!note && !link && !body.file_base64) throw httpError(400, "Isi catatan, tautan, atau lampiran");
    const progress = loadProgress(user.id);
    const id = crypto.randomUUID().slice(0, 8);
    const tz = progress.settings.timezone || "Asia/Jakarta";
    const day = todayInTz(tz);
    let file = null;
    if (body.file_base64) {
      const name = `${id}-${safeName(body.file_name)}`;
      fs.writeFileSync(path.join(ATTACH_DIR, name), Buffer.from(String(body.file_base64), "base64"));
      file = name;
    }
    const title = String(body.title || "").trim() || `Bukti kerja ${body.topic}`;
    const journalFile = `${day}-${safeName(body.topic)}-${id}.md`;
    const md = frontmatter({ id, topic: body.topic, title, date: new Date().toISOString(), link, file: file ? `lampiran/${file}` : null }) + "\n" + (note || "(tanpa catatan)") + "\n";
    fs.writeFileSync(path.join(JOURNAL_DIR, journalFile), md);
    const entry = { id, topic: body.topic, title, note, link, file, journal_file: journalFile, submitted_at: new Date().toISOString() };
    progress.evidence.push(entry);
    recordStudyDay(progress, "evidence");
    writeJson(FILE, progress);
    return send(res, 200, entry);
  }
  const evMatch = p.match(/^\/evidence\/([A-Za-z0-9-]+)$/);
  if (evMatch && m === "DELETE") {
    const progress = loadProgress(user.id);
    const idx = progress.evidence.findIndex((e) => e.id === evMatch[1]);
    if (idx < 0) throw httpError(404, "Bukti kerja tidak ditemukan");
    removeEvidenceFiles(progress.evidence[idx]);
    progress.evidence.splice(idx, 1);
    writeJson(FILE, progress);
    return send(res, 200, { ok: true });
  }
  const fileMatch = p.match(/^\/files\/([A-Za-z0-9._-]+)$/);
  if (fileMatch && m === "GET") {
    const file = path.join(ATTACH_DIR, fileMatch[1]);
    if (!fs.existsSync(file)) throw httpError(404, "Berkas tidak ada");
    return send(res, 200, fs.readFileSync(file));
  }
  if (p === "/journal" && m === "GET") {
    const files = fs.readdirSync(JOURNAL_DIR).filter((f) => f.endsWith(".md")).sort().reverse();
    return send(res, 200, files.map((f) => ({ file: f, content: fs.readFileSync(path.join(JOURNAL_DIR, f), "utf8") })));
  }

  // --- push ---
  if (p === "/push/public-key" && m === "GET") return send(res, 200, { key: VAPID_PUBLIC_KEY, enabled: pushEnabled });
  if (p === "/push/subscriptions" && m === "POST") {
    const body = await readBody(req);
    if (!body.endpoint || !body.keys?.p256dh || !body.keys?.auth) throw httpError(400, "Subscription tidak lengkap");
    const progress = loadProgress(user.id);
    progress.push_subscriptions = progress.push_subscriptions.filter((s) => s.endpoint !== body.endpoint);
    progress.push_subscriptions.push({ endpoint: body.endpoint, keys: { p256dh: body.keys.p256dh, auth: body.keys.auth }, created_at: new Date().toISOString() });
    writeJson(FILE, progress);
    return send(res, 200, { ok: true, count: progress.push_subscriptions.length });
  }
  if (p === "/push/subscriptions" && m === "DELETE") {
    const body = await readBody(req);
    const progress = loadProgress(user.id);
    progress.push_subscriptions = progress.push_subscriptions.filter((s) => s.endpoint !== body.endpoint);
    writeJson(FILE, progress);
    return send(res, 200, { ok: true, count: progress.push_subscriptions.length });
  }
  if (p === "/push/test" && m === "POST") {
    const progress = loadProgress(user.id);
    const result = await sendPushToAll(progress, { title: "Production Book", body: "Notifikasi uji berhasil masuk.", url: APP_URL + "/" });
    writeJson(FILE, progress);
    return send(res, 200, result);
  }

  // --- chat lewat Hermes ---
  if (p === "/chat" && m === "POST") {
    const body = await readBody(req);
    const prompt = String(body.prompt || "").trim();
    if (!prompt) throw httpError(400, "Prompt kosong");
    if (prompt.length > 40000) throw httpError(413, "Prompt terlalu panjang");
    if (!fs.existsSync(HERMES_BIN)) throw httpError(503, "Hermes tidak ditemukan di " + HERMES_BIN);
    if (!chatAllowed()) throw httpError(429, "Terlalu banyak pertanyaan dalam 10 menit, coba lagi nanti");
    const started = Date.now();
    const reply = await runHermes(prompt);
    return send(res, 200, { reply, via: "hermes", model: HERMES_MODEL, ms: Date.now() - started });
  }

  throw httpError(404, "Rute tidak ada");
}

const chatStamps = [];
function chatAllowed() {
  const now = Date.now();
  while (chatStamps.length && now - chatStamps[0] > 10 * 60 * 1000) chatStamps.shift();
  if (chatStamps.length >= CHAT_MAX_PER_10MIN) return false;
  chatStamps.push(now);
  return true;
}

function runHermes(prompt) {
  return new Promise((resolve, reject) => {
    const args = ["-z", prompt, "-t", HERMES_TOOLSET, "--safe-mode", "--ignore-rules", "-m", HERMES_MODEL, "--provider", HERMES_PROVIDER];
    if (HERMES_PROFILE) args.push("-p", HERMES_PROFILE);
    execFile(HERMES_BIN, args, { timeout: HERMES_TIMEOUT_MS, maxBuffer: 4 * 1024 * 1024, env: { ...process.env, HOME: process.env.HOME || "/root", TERM: "dumb", NO_COLOR: "1" } }, (err, stdout, stderr) => {
      const out = String(stdout || "").replace(/\x1b\[[0-9;]*m/g, "").trim();
      if (err && !out) {
        const detail = String(stderr || err.message || "").trim().split("\n").slice(-3).join(" ");
        console.error("hermes gagal:", detail);
        return reject(httpError(502, err.killed ? "Hermes tidak menjawab dalam batas waktu" : "Hermes gagal menjawab: " + detail.slice(0, 200)));
      }
      resolve(out);
    });
  });
}

function removeEvidenceFiles(e) {
  for (const f of [e.journal_file && path.join(JOURNAL_DIR, e.journal_file), e.file && path.join(ATTACH_DIR, e.file)]) {
    if (f && fs.existsSync(f)) fs.unlinkSync(f);
  }
}

async function sendPushToAll(progress, payload) {
  if (!pushEnabled) return { sent: 0, failed: 0, removed: 0, detail: "VAPID belum diisi" };
  let sent = 0, failed = 0, removed = 0;
  const keep = [];
  for (const sub of progress.push_subscriptions) {
    try {
      await webpush.sendNotification({ endpoint: sub.endpoint, keys: sub.keys }, JSON.stringify(payload), { TTL: 3600 });
      sent++;
      keep.push(sub);
    } catch (err) {
      if (err.statusCode === 404 || err.statusCode === 410) { removed++; }
      else { failed++; keep.push(sub); console.error("push gagal", err.statusCode, err.body || err.message); }
    }
  }
  progress.push_subscriptions = keep;
  return { sent, failed, removed };
}

// ---------- penjadwal: pengingat harian + pengecek embeddable ----------

async function reminderTick() {
  // Akun yang ada, ditambah owner bila belum punya akun (progres lama tetap diingatkan).
  const users = loadUsers();
  if (!users.some((u) => u.id === OWNER_ID)) users.push({ id: OWNER_ID, role: "owner" });
  for (const u of users) await remindUser(u).catch((e) => console.error("reminder", u.id, e));
}

async function remindUser(user) {
  const FILE = progressFile(user.id);
  const progress = loadProgress(user.id);
  const s = progress.settings;
  if (!s.program_start || !s.remind_push || !progress.push_subscriptions.length) return;
  const tz = s.timezone || "Asia/Jakarta";
  const now = new Date();
  if (timeInTz(tz, now) !== s.remind_time) return;
  const today = todayInTz(tz, now);
  if (progress.reminder_log.some((l) => l.day === today && l.channel === "push" && l.status === "sent")) return;
  if (progress.study_days.some((d) => d.day === today)) {
    progress.reminder_log.push({ day: today, channel: "push", status: "skipped_studied", detail: "", sent_at: now.toISOString() });
    writeJson(FILE, progress);
    return;
  }
  const content = contentFor(user.role);
  const week = weekOf(s.program_start, today, content.program_weeks);
  const topics = (content.topics || []).filter((t) => t.week_from != null && t.week_from <= week && week <= t.week_to);
  const topic = topics[0];
  const streak = streakCount(progress.study_days, today);
  const title = week === 0 ? "Program belum mulai" : week > content.program_weeks ? "Program selesai" : `Minggu ${week}: ${topic ? topic.title : "tanpa topik"}`;
  const body = `Streak ${streak} hari, belum tercatat hari ini. Kerjakan kuis modul minggu ini.`;
  const url = APP_URL + (topic ? `/topic/${topic.slug}` : "/");
  const r = await sendPushToAll(progress, { title, body, url });
  progress.reminder_log.push({ day: today, channel: "push", status: r.sent > 0 ? "sent" : "failed", detail: JSON.stringify(r), sent_at: now.toISOString() });
  if (progress.reminder_log.length > 400) progress.reminder_log = progress.reminder_log.slice(-400);
  writeJson(FILE, progress);
  console.log("pengingat", user.id, today, r);
}

async function checkEmbeddable(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 10000);
  try {
    let r = await fetch(url, { method: "HEAD", redirect: "follow", signal: ctrl.signal, headers: { "user-agent": "Mozilla/5.0 (ProductionBook embed check)" } });
    if (r.status === 405 || r.status === 403) r = await fetch(url, { method: "GET", redirect: "follow", signal: ctrl.signal, headers: { "user-agent": "Mozilla/5.0 (ProductionBook embed check)" } });
    if (!r.ok) return false;
    const xfo = (r.headers.get("x-frame-options") || "").toLowerCase();
    if (xfo.includes("deny") || xfo.includes("sameorigin")) return false;
    const csp = (r.headers.get("content-security-policy") || "").toLowerCase();
    if (/frame-ancestors\s+([^;]*)/.test(csp)) {
      const val = csp.match(/frame-ancestors\s+([^;]*)/)[1];
      if (!val.includes("*")) return false;
    }
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

let embedRunning = false;
async function embeddableTick() {
  if (embedRunning) return;
  const content = loadContent();
  const tz = loadProgress().settings.timezone || "Asia/Jakarta";
  const today = todayInTz(tz);
  const due = [];
  for (const t of content.topics || []) for (const s of t.sources || []) {
    const checked = s.embeddable_checked_at ? s.embeddable_checked_at.slice(0, 10) : null;
    if (s.embeddable == null || !checked || diffDays(checked, today) >= 7) due.push(s);
  }
  if (!due.length) return;
  embedRunning = true;
  try {
    for (const s of due) {
      s.embeddable = await checkEmbeddable(s.url);
      s.embeddable_checked_at = new Date().toISOString();
    }
    writeJson(CONTENT_FILE, content);
    console.log(`embeddable dicek: ${due.length} sumber`);
  } finally {
    embedRunning = false;
  }
}

// ---------- CLI akun ----------
// Membuat akun (termasuk owner dan superadmin) atau mengganti kata sandi dan role akun yang sudah ada:
//   node server.js user <email> <kata sandi> [role] [nama]
// Dijalankan di VPS dengan environment yang sama dengan service (DATA_DIR, DATA_TOKEN).
if (process.argv[2] === "user") {
  const [email, password, role, ...name] = process.argv.slice(3);
  ensureDirs();
  const users = loadUsers();
  const old = users.find((x) => x.email === String(email || "").trim().toLowerCase());
  try {
    if (old) {
      const next = { ...old, role: role || old.role, name: name.join(" ") || old.name };
      checkUserInput({ ...next, password: String(password || "") }, ROLES);
      next.hash = hashPassword(password, old.salt);
      writeJson(USERS_FILE, users.map((x) => (x === old ? next : x)));
      console.log("Akun diperbarui:", publicUser(next));
    } else {
      console.log("Akun dibuat:", publicUser(createUser({ email, password, role, name: name.join(" ") }, ROLES)));
    }
    process.exit(0);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}

// ---------- mulai ----------

ensureDirs();
if (fs.existsSync(SEED_FILE)) {
  resetContentFromSeed();
  console.log("content.json disegarkan dari seed");
} else {
  loadContent();
}
loadProgress();

const server = http.createServer((req, res) => {
  handle(req, res).catch((err) => {
    const status = err.status || 500;
    if (status >= 500) console.error(err);
    send(res, status, { error: err.message || "Kesalahan server" });
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`easylearn-data siap di :${PORT}, data di ${DATA_DIR}, push ${pushEnabled ? "aktif" : "nonaktif"}`);
});

setInterval(() => reminderTick().catch((e) => console.error("reminder", e)), 60 * 1000);
setTimeout(() => embeddableTick().catch((e) => console.error("embeddable", e)), 15 * 1000);
setInterval(() => embeddableTick().catch((e) => console.error("embeddable", e)), 6 * 60 * 60 * 1000);
