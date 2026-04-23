import PageHead from "@/components/PageHead";
import { Icon } from "@/components/icons";
import { SITE, FILES } from "@/data/site";

export default function FilesPage() {
  return (
    <div className="fade-in">
      <PageHead eyebrow="§ 04 — Files" locale={`${FILES.length} items · public shelf`} />

      <h1 className="display" style={{ fontSize: "clamp(40px, 5.5vw, 64px)", marginBottom: 28 }}>
        A shelf of things<br />
        <em>worth keeping.</em>
      </h1>

      <p className="body-text" style={{ marginBottom: 48 }}>
        Documents, talks, and bits of writing I&apos;ve chosen to keep public. Everything here is
        free to download and quote — if you use it somewhere, I&apos;d love a note.
      </p>

      <div className="files-head">
        <span>#</span>
        <span>Name</span>
        <span>Kind</span>
        <span>Size</span>
        <span>Updated</span>
        <span></span>
      </div>

      <div>
        {FILES.map((f) => (
          <a className="file-row" key={f.name} href={f.href} download target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="f-icon">{f.kind.slice(0, 3)}</div>
            <div className="f-name">
              {f.name}
              <span className="sub">{f.sub}</span>
            </div>
            <div className="f-meta f-kind">{f.kind}</div>
            <div className="f-meta size">{f.size}</div>
            <div className="f-meta">{f.date}</div>
            <div className="f-download"><Icon.Download size={14} /></div>
          </a>
        ))}
      </div>

      <p className="small-mono" style={{ marginTop: 32 }}>
        Looking for something that isn&apos;t here? Write to <span style={{ color: "var(--fg-soft)" }}>{SITE.email}</span>.
      </p>
    </div>
  );
}
