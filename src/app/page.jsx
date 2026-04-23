import Link from "next/link";
import PageHead from "@/components/PageHead";
import GHCard from "@/components/GHCard";
import { Icon } from "@/components/icons";
import { SITE, LATEST_REPO } from "@/data/site";

export default function HomePage() {
  return (
    <div className="fade-in">
      <PageHead eyebrow="§ 01 — Home" locale="Trondheim" />

      <section className="hero stagger">
        <div className="crest">
          <span className="rule" />
          <span>PERSONAL SITE · 2026</span>
        </div>

        <h1 className="display">
          Hi, I&apos;m Fredrik.<br />
          I study <em>engineering,</em><br />
          and play drums.
        </h1>

        <p className="lede" style={{ width: 900, maxWidth: "100%" }}>
          Hi, welcome to my page. I’m Fredrik, an Industrial Economics and Technology
          Management student at NTNU, as well as a part-time musician. I’m known as a
          cheerful, curious, and social person who likes to take responsibility. What
          motivates me most is learning, contributing, and collaborating with people on
          meaningful projects.
        </p>

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 8 }}>
          <Link className="link-sweep" href="/projects">
            See projects <Icon.Arrow size={12} />
          </Link>
          <Link className="link-sweep" href="/about">
            Read about me <Icon.Arrow size={12} />
          </Link>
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

      <section className="latest-block fade-in" style={{ animationDelay: "420ms" }}>
        <div className="label">
          Currently building
          <span className="submark">Latest from GitHub</span>
        </div>
        <GHCard fallback={LATEST_REPO} username={SITE.socials.github.split("/").pop()} />
      </section>
    </div>
  );
}
