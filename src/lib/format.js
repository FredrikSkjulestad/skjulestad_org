export function relTime(iso) {
  const t = new Date(iso).getTime();
  const d = Math.floor((Date.now() - t) / 1000);
  if (d < 60) return "Updated just now";
  if (d < 3600) return `Updated ${Math.floor(d / 60)} min ago`;
  if (d < 86400) return `Updated ${Math.floor(d / 3600)}h ago`;
  if (d < 86400 * 30) return `Updated ${Math.floor(d / 86400)} days ago`;
  if (d < 86400 * 365) return `Updated ${Math.floor(d / 86400 / 30)} mo ago`;
  return `Updated ${Math.floor(d / 86400 / 365)} yr ago`;
}

export function relDate(iso) {
  const t = new Date(iso).getTime();
  const d = Math.floor((Date.now() - t) / 1000);
  if (d < 86400) return "today";
  if (d < 86400 * 30) return `${Math.floor(d / 86400)}d ago`;
  if (d < 86400 * 365) return `${Math.floor(d / 86400 / 30)}mo ago`;
  return `${Math.floor(d / 86400 / 365)}y ago`;
}

export const LANG_COLORS = {
  TypeScript: "oklch(0.7 0.13 230)",
  JavaScript: "oklch(0.85 0.13 95)",
  Python: "oklch(0.72 0.11 220)",
  Rust: "oklch(0.7 0.13 40)",
  Go: "oklch(0.75 0.12 200)",
  Java: "oklch(0.7 0.13 40)",
  C: "oklch(0.6 0.05 260)",
  "C++": "oklch(0.6 0.08 20)",
  HTML: "oklch(0.7 0.15 30)",
  CSS: "oklch(0.7 0.13 260)",
  Shell: "oklch(0.75 0.1 140)",
  Swift: "oklch(0.7 0.14 30)",
  Kotlin: "oklch(0.7 0.13 290)",
};

export function langColor(lang) {
  return LANG_COLORS[lang] || "oklch(0.6 0.005 80)";
}
