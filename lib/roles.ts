import type { Role } from "./types";

export const ROLE_LABEL: Record<Role, string> = {
  owner: "Owner",
  superadmin: "Superadmin",
  lapangan: "Crew lapangan",
  teknis: "Stage dan teknis",
  kreatif: "Kreatif dan konten",
  marketing: "Marketing dan admin",
};

/** Role yang boleh dipilih saat mendaftar. Owner dan superadmin dibuat lewat CLI layanan data. */
export const CREW_ROLES: { role: Role; label: string; hint: string }[] = [
  { role: "lapangan", label: ROLE_LABEL.lapangan, hint: "Runner, liaison officer, registrasi, usher" },
  { role: "teknis", label: ROLE_LABEL.teknis, hint: "Stage manager, sound, lighting, multimedia" },
  { role: "kreatif", label: ROLE_LABEL.kreatif, hint: "Desain, dokumentasi foto dan video, media sosial" },
  { role: "marketing", label: ROLE_LABEL.marketing, hint: "Sales, klien dan sponsor, administrasi, keuangan event" },
];
