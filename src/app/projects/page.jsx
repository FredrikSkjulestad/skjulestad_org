"use client";

import { useEffect, useState } from "react";
import PageHead from "@/components/PageHead";
import { Icon } from "@/components/icons";
import { SITE } from "@/data/site";
import { LANG_COLORS, relDate } from "@/lib/format";

export default function ProjectsPage() {
  const username = (SITE.socials.github || "").split("/").pop();
  const [repos, setRepos] = useState([]);
  const [state, setState] = useState("loading"); // loading | ok | error
  const [lang, setLang] = useState("All");
  const [showForks, setShowForks] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`);
        if (!res.ok) throw new Error("http " + res.status);
        const list = await res.json();
        if (!cancelled) { setRepos(list); setState("ok"); }
      } catch {
        if (!cancelled) setState("error");
      }
    })();
    return () => { cancelled = true; };
  }, [username]);

  const visible = repos.filter((r) => showForks || !r.fork);
  const languages = ["All", ...Array.from(new Set(visible.map((r) => r.language).filter(Boolean)))];
  const filtered = lang === "All" ? visible : visible.filter((r) => r.language === lang);

  return (
    <div className="fade-in">
      <PageHead
        eyebrow="§ 03 — Projects"
        locale={state === "ok" ? `${visible.length} repos · live from GitHub` : state === "loading" ? "Fetching from GitHub…" : "Live feed unavailable"}
      />

      <h1 className="display" style={{ fontSize: "clamp(40px, 5.5vw, 64px)", marginBottom: 28 }}>
        A log of things<br />
        <em>built, broken, and shipped.</em>
      </h1>

      <p className="body-text" style={{ marginBottom: 40 }}>
        Pulled directly from <a className="link-sweep" href={SITE.socials.github} target="_blank" rel="noreferrer">github.com/{username}</a>.
        Newest at the top. The archive updates whenever I push.
      </p>

      {state === "ok" && languages.length > 1 && (
        <div className="project-filters" role="tablist">
          {languages.map((l) => (
            <button key={l} className={lang === l ? "active" : ""} onClick={() => setLang(l)}>
              {l}
              <span className="count">
                {l === "All" ? visible.length : visible.filter((r) => r.language === l).length}
              </span>
            </button>
          ))}
          <button className={showForks ? "active" : ""} onClick={() => setShowForks((v) => !v)}>
            {showForks ? "Hide forks" : "Show forks"}
          </button>
        </div>
      )}

      {state === "loading" && (
        <div className="small-mono" style={{ padding: "40px 0", color: "var(--muted)" }}>
          Loading repositories from GitHub…
        </div>
      )}

      {state === "error" && (
        <div style={{ padding: "32px 24px", border: "1px solid var(--hairline)", borderRadius: 10 }}>
          <div className="small-mono" style={{ marginBottom: 10, color: "var(--muted)" }}>COULDN&apos;T REACH GITHUB</div>
          <div className="body-text">
            The browser couldn&apos;t fetch <span className="mono">api.github.com/users/{username}/repos</span> — this
            is usually a temporary rate-limit or the handle isn&apos;t set yet.
          </div>
          <a className="link-sweep" href={SITE.socials.github} target="_blank" rel="noreferrer" style={{ marginTop: 16 }}>
            Open profile on GitHub <Icon.Arrow size={12} />
          </a>
        </div>
      )}

      {state === "ok" && filtered.length > 0 && (
        <div className="projects-list">
          {filtered.map((r, i) => (
            <a
              className="project-row"
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              <div className="p-idx">{String(i + 1).padStart(3, "0")}</div>
              <div className="p-title">
                {r.name}
                <span className="desc">{r.description || <em style={{ color: "var(--muted-2)" }}>No description.</em>}</span>
              </div>
              <div className="p-cat" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {r.language && (
                  <>
                    <span className="lang-dot" style={{ "--lang-color": LANG_COLORS[r.language] || "var(--muted)", width: 8, height: 8, borderRadius: "50%", background: LANG_COLORS[r.language] || "var(--muted)", display: "inline-block" }} />
                    {r.language}
                  </>
                )}
              </div>
              <div className="p-year">{new Date(r.pushed_at).getFullYear()}</div>
              <div className="p-status">
                <Icon.Star /> {r.stargazers_count}
                <span style={{ marginLeft: 8, color: "var(--muted-2)" }}>{relDate(r.pushed_at)}</span>
              </div>
              <div className="p-arrow"><Icon.Arrow size={12} /></div>
            </a>
          ))}
        </div>
      )}

      {state === "ok" && filtered.length === 0 && (
        <div className="body-text" style={{ padding: "32px 0", color: "var(--muted)" }}>
          No repositories match this filter yet.
        </div>
      )}

      <div style={{ marginTop: 40, display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 16 }}>
        <span className="small-mono">
          {state === "ok" ? `Showing ${filtered.length} of ${visible.length} repos` : "—"}
        </span>
        <a className="link-sweep" href={SITE.socials.github} target="_blank" rel="noreferrer">
          See all on GitHub <Icon.Arrow size={12} />
        </a>
      </div>
    </div>
  );
}
