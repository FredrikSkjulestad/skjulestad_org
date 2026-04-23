function PageHead({ eyebrow, locale }) {
  return (
    <div className="page-head">
      <div className="eyebrow">{eyebrow}</div>
      <div className="locale">{locale}</div>
    </div>
  );
}

function GHCard({ fallback, username }) {
  const cardRef = React.useRef(null);
  const [repo, setRepo] = React.useState(null);
  const [state, setState] = React.useState('loading'); // loading | ok | error

  const onMove = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    cardRef.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  React.useEffect(() => {
    let cancelled = false;
    if (!username) { setState('error'); return; }
    (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=6`);
        if (!res.ok) throw new Error('http ' + res.status);
        const repos = (await res.json()).filter(r => !r.fork);
        if (!repos.length) throw new Error('no repos');
        const r = repos[0];

        // Approximate weekly commit activity from the last 20 commits' timestamps.
        let activity = [1,2,1,2,3,2,3,4,3,2,4,3,5,4,6,5,4,6,7,5];
        try {
          const cres = await fetch(`https://api.github.com/repos/${r.full_name}/commits?per_page=100`);
          if (cres.ok) {
            const commits = await cres.json();
            const now = Date.now();
            const weeks = new Array(20).fill(0);
            for (const c of commits) {
              const t = new Date(c.commit.author.date).getTime();
              const wk = Math.floor((now - t) / (7*24*3600*1000));
              if (wk >= 0 && wk < 20) weeks[19 - wk] += 1;
            }
            if (weeks.some(w => w > 0)) activity = weeks.map(w => w || 0.3);
          }
        } catch {}

        if (cancelled) return;
        setRepo({
          owner: r.owner.login,
          name: r.name,
          full: r.full_name,
          visibility: r.private ? 'private' : 'public',
          desc: r.description || 'No description.',
          language: r.language || '—',
          langColor: langColor(r.language),
          stars: r.stargazers_count,
          forks: r.forks_count,
          updated: relTime(r.pushed_at),
          branch: r.default_branch,
          url: r.html_url,
          activity,
        });
        setState('ok');
      } catch (e) {
        if (!cancelled) setState('error');
      }
    })();
    return () => { cancelled = true; };
  }, [username]);

  const data = state === 'ok' ? repo : fallback;
  const max = Math.max(...data.activity, 1);

  return (
    <a
      className="gh-card"
      ref={cardRef}
      onMouseMove={onMove}
      href={state === 'ok' ? data.url : `https://github.com/${username || data.owner}`}
      target="_blank"
      rel="noreferrer"
    >
      <div className="gh-top">
        <div className="left">
          <Icon.GitHub size={13} />
          <span>{data.owner} / <span style={{color:'var(--fg)'}}>{data.name}</span></span>
          <span className="chip">{data.visibility}</span>
        </div>
        <span>
          {state === 'loading' && 'Loading…'}
          {state === 'ok' && data.updated}
          {state === 'error' && 'Live feed unavailable'}
        </span>
      </div>

      <div>
        <h3>
          Latest — <span style={{fontStyle:'italic'}}>{data.name}</span>
        </h3>
        <p className="desc">{data.desc}</p>
      </div>

      <div className="spark" aria-hidden="true">
        {data.activity.map((v, i) => (
          <div
            key={i}
            className={`bar ${i >= data.activity.length - 6 ? "recent" : ""}`}
            style={{ height: `${Math.max(4, (v/max)*100)}%` }}
          />
        ))}
      </div>

      <div className="gh-stats">
        <div className="stat"><span className="lang-dot" style={{'--lang-color': data.langColor}} /> <b>{data.language}</b></div>
        <div className="stat"><Icon.Star /> <b>{data.stars}</b> stars</div>
        <div className="stat"><Icon.Fork /> <b>{data.forks}</b> forks</div>
        <div className="stat"><Icon.Commit /> <span style={{color:'var(--fg-soft)'}}>{data.branch}</span></div>
      </div>
    </a>
  );
}

function relTime(iso) {
  const t = new Date(iso).getTime();
  const d = Math.floor((Date.now() - t) / 1000);
  if (d < 60) return 'Updated just now';
  if (d < 3600) return `Updated ${Math.floor(d/60)} min ago`;
  if (d < 86400) return `Updated ${Math.floor(d/3600)}h ago`;
  if (d < 86400*30) return `Updated ${Math.floor(d/86400)} days ago`;
  if (d < 86400*365) return `Updated ${Math.floor(d/86400/30)} mo ago`;
  return `Updated ${Math.floor(d/86400/365)} yr ago`;
}
function langColor(lang) {
  const map = {
    TypeScript: 'oklch(0.7 0.13 230)',
    JavaScript: 'oklch(0.85 0.13 95)',
    Python: 'oklch(0.72 0.11 220)',
    Rust: 'oklch(0.7 0.13 40)',
    Go: 'oklch(0.75 0.12 200)',
    Java: 'oklch(0.7 0.13 40)',
    C: 'oklch(0.6 0.05 260)',
    'C++': 'oklch(0.6 0.08 20)',
    HTML: 'oklch(0.7 0.15 30)',
    CSS: 'oklch(0.7 0.13 260)',
    Shell: 'oklch(0.75 0.1 140)',
    Swift: 'oklch(0.7 0.14 30)',
    Kotlin: 'oklch(0.7 0.13 290)',
  };
  return map[lang] || 'oklch(0.6 0.005 80)';
}

function Home({ setRoute }) {
  return (
    <div className="fade-in">
      <PageHead eyebrow="§ 01 — Home" locale="Trondheim" />

      <section className="hero stagger">
        <div className="crest">
          <span className="rule" />
          <span>PERSONAL SITE · 2026</span>
        </div>

        <h1 className="display">
          Hi, I'm Fredrik.<br/>
          I study <em>engineering,</em><br/>
          and play drums.
        </h1>

        <p className="lede" style={{width: 900, maxWidth: '100%'}}>
          Hi, welcome to my page. I’m Fredrik, an Industrial Economics and Technology
          Management student at NTNU, as well as a part-time musician. I’m known as a
          cheerful, curious, and social person who likes to take responsibility. What
          motivates me most is learning, contributing, and collaborating with people on
          meaningful projects.
        </p>

        <div style={{display:'flex', gap:20, flexWrap:'wrap', marginTop: 8}}>
          <a className="link-sweep" onClick={(e)=>{e.preventDefault(); setRoute('projects');}} href="#projects">
            See projects <Icon.Arrow size={12} />
          </a>
          <a className="link-sweep" onClick={(e)=>{e.preventDefault(); setRoute('about');}} href="#about">
            Read about me <Icon.Arrow size={12} />
          </a>
          <a className="link-sweep" href={`mailto:${SITE.email}`}>
            Write to me <Icon.Arrow size={12} />
          </a>
        </div>

        <div className="meta-grid">
          <div>
            <div className="k">Based in</div>
            <div className="v">{SITE.location}</div>
          </div>
          <div>
            <div className="k">Studying</div>
            <div className="v">IndEcon · NTNU</div>
          </div>
          <div>
            <div className="k">Status</div>
            <div className="v">Open to opportunities</div>
          </div>
        </div>
      </section>

      <section className="latest-block fade-in" style={{animationDelay:'420ms'}}>
        <div className="label">
          Currently building
          <span className="submark">Latest from GitHub</span>
        </div>
        <GHCard fallback={LATEST_REPO} username={SITE.socials.github.split('/').pop()} />
      </section>
    </div>
  );
}

window.Home = Home;
window.PageHead = PageHead;
