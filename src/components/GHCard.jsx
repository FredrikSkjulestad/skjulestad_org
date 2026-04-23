"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { relTime, langColor } from "@/lib/format";

export default function GHCard({ fallback, username }) {
  const cardRef = useRef(null);
  const [repo, setRepo] = useState(null);
  const [state, setState] = useState("loading"); // loading | ok | error

  const onMove = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    cardRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  useEffect(() => {
    let cancelled = false;
    if (!username) { setState("error"); return; }
    (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`);
        if (!res.ok) throw new Error("http " + res.status);
        const repos = (await res.json()).filter((r) => !r.fork);
        if (!repos.length) throw new Error("no repos");
        const r = repos[0];

        // Approximate weekly commit activity from the last 20 commits' timestamps.
        let activity = [1, 2, 1, 2, 3, 2, 3, 4, 3, 2, 4, 3, 5, 4, 6, 5, 4, 6, 7, 5];
        try {
          const cres = await fetch(`https://api.github.com/repos/${r.full_name}/commits?per_page=100`);
          if (cres.ok) {
            const commits = await cres.json();
            const now = Date.now();
            const weeks = new Array(20).fill(0);
            for (const c of commits) {
              const t = new Date(c.commit.author.date).getTime();
              const wk = Math.floor((now - t) / (7 * 24 * 3600 * 1000));
              if (wk >= 0 && wk < 20) weeks[19 - wk] += 1;
            }
            if (weeks.some((w) => w > 0)) activity = weeks.map((w) => w || 0.3);
          }
        } catch {}

        if (cancelled) return;
        setRepo({
          owner: r.owner.login,
          name: r.name,
          full: r.full_name,
          visibility: r.private ? "private" : "public",
          desc: r.description || "No description.",
          language: r.language || "—",
          langColor: langColor(r.language),
          stars: r.stargazers_count,
          forks: r.forks_count,
          updated: relTime(r.pushed_at),
          branch: r.default_branch,
          url: r.html_url,
          activity,
        });
        setState("ok");
      } catch (e) {
        if (!cancelled) setState("error");
      }
    })();
    return () => { cancelled = true; };
  }, [username]);

  const data = state === "ok" ? repo : fallback;
  const max = Math.max(...data.activity, 1);

  return (
    <a
      className="gh-card"
      ref={cardRef}
      onMouseMove={onMove}
      href={state === "ok" ? data.url : `https://github.com/${username || data.owner}`}
      target="_blank"
      rel="noreferrer"
    >
      <div className="gh-top">
        <div className="left">
          <Icon.GitHub size={13} />
          <span>{data.owner} / <span style={{ color: "var(--fg)" }}>{data.name}</span></span>
          <span className="chip">{data.visibility}</span>
        </div>
        <span>
          {state === "loading" && "Loading…"}
          {state === "ok" && data.updated}
          {state === "error" && "Live feed unavailable"}
        </span>
      </div>

      <div>
        <h3>
          Latest — <span style={{ fontStyle: "italic" }}>{data.name}</span>
        </h3>
        <p className="desc">{data.desc}</p>
      </div>

      <div className="spark" aria-hidden="true">
        {data.activity.map((v, i) => (
          <div
            key={i}
            className={`bar ${i >= data.activity.length - 6 ? "recent" : ""}`}
            style={{ height: `${Math.max(4, (v / max) * 100)}%` }}
          />
        ))}
      </div>

      <div className="gh-stats">
        <div className="stat"><span className="lang-dot" style={{ "--lang-color": data.langColor }} /> <b>{data.language}</b></div>
        <div className="stat"><Icon.Star /> <b>{data.stars}</b> stars</div>
        <div className="stat"><Icon.Fork /> <b>{data.forks}</b> forks</div>
        <div className="stat"><Icon.Commit /> <span style={{ color: "var(--fg-soft)" }}>{data.branch}</span></div>
      </div>
    </a>
  );
}
