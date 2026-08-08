// JSONPlaceholder's /posts endpoint only returns { id, userId, title, body } —
// no category, cover image, date, or author name. This adapter maps that raw
// shape into the view-model our components expect. When there's a real backend,
// only this function needs to change — every component stays the same.

export const ACCENT_KEYS = ["circuit", "desk", "desk2", "gradient", "gradient2", "paper"];

export const ACCENT_BG = {
  circuit: "bg-[linear-gradient(135deg,#2b2470,#4f3ff0_60%,#8f7dff)]",
  desk: "bg-[linear-gradient(135deg,#cbb994,#e8dcc3_55%,#fff6e6)]",
  desk2: "bg-[linear-gradient(135deg,#7d8c74,#b7c4a4_55%,#eef2e4)]",
  gradient: "bg-[linear-gradient(120deg,#ff6b4a,#ff9d6c_35%,#4f3ff0_75%,#7a6bff)]",
  gradient2: "bg-[linear-gradient(120deg,#4f3ff0,#ff6b4a_70%)]",
  paper: "bg-[linear-gradient(135deg,#efe9ff,#d9d0ff_55%,#fbfaff)]",
};

const CATEGORY_POOL = ["Technology", "Productivity", "Design", "Writing"];

export function mapPost(raw) {
  const title = raw.title ? raw.title.charAt(0).toUpperCase() + raw.title.slice(1) : "Untitled";
  const paragraphs = raw.body ? raw.body.split(/\n+/).filter(Boolean) : [];

  return {
    id: raw.id,
    slug: String(raw.id),
    title,
    excerpt: paragraphs[0] ? paragraphs[0].slice(0, 120) + (paragraphs[0].length > 120 ? "…" : "") : "",
    body: paragraphs.length ? paragraphs : ["Bu post uchun matn hali yo'q."],
    category: CATEGORY_POOL[raw.id % CATEGORY_POOL.length],
    accent: ACCENT_KEYS[raw.id % ACCENT_KEYS.length],
    date: fakeDate(raw.id),
    author: `Foydalanuvchi #${raw.userId ?? "?"}`,
    readTime: `${Math.max(2, Math.round((raw.body || "").length / 120))} min read`,
  };
}

function fakeDate(id) {
  const base = new Date(2025, 10, 20); // Nov 20, 2025
  base.setDate(base.getDate() - id * 2);
  return base.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
