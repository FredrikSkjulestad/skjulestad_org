import PageHead from "@/components/PageHead";
import { SITE, CV, SKILLS } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="fade-in">
      <PageHead eyebrow="§ 02 — About" locale="Bio · CV · Focus" />

      <div className="stagger">
        <h1 className="display" style={{ fontSize: "clamp(40px, 5.5vw, 64px)" }}>
          A short biography,<br />
          in <em>plain language.</em>
        </h1>

        <div className="body-text" style={{ marginTop: 32 }}>
          <p>
            I&apos;m Fredrik, studying Industrial Economics and Technology Management at NTNU in
            Trondheim, with a specialisation in Mechanical and Energy Technology. I grew up on
            the family farm at Berger Gård in Asker, and I&apos;ve been a drummer and teacher for
            most of my life.
          </p>
          <p>
            People know me as cheerful, curious, and social — someone who likes to take
            responsibility. What motivates me most is learning, contributing, and collaborating
            with people on meaningful projects.
          </p>
          <p>
            Outside of studies I direct music at Nordkirken Salem, lead a scout patrol, teach
            drums privately, and spend as much time as possible outdoors or back home on the farm.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div className="num">03 / 09</div>
          <div className="title">Work & education</div>
        </div>
        <div>
          {CV.map((r, i) => (
            <div className="cv-row" key={i}>
              <div className="years">{r.years}</div>
              <div className="role">
                {r.role}
                <span className="org">{r.org}</span>
              </div>
              <div className="place">{r.place}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="num">04 / 09</div>
          <div className="title">Areas of focus</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 40 }}>
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat}>
              <div className="small-mono" style={{ marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                {cat}
              </div>
              <div className="chips">
                {items.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="num">05 / 09</div>
          <div className="title">Quick facts</div>
        </div>
        <dl className="kv-grid">
          <dt>Based in</dt><dd>{SITE.location}</dd>
          <dt>Timezone</dt><dd>{SITE.timezone} (GMT+1)</dd>
          <dt>Languages</dt><dd>Norwegian (native), English (fluent), French (basic)</dd>
          <dt>Studying</dt><dd>M.Sc. Industrial Economics & Technology Management, NTNU</dd>
          <dt>Home farm</dt><dd>Berger Gård — organic milk, grain, vegetables</dd>
          <dt>Elsewhere</dt><dd>LinkedIn · GitHub · bergergard.no</dd>
        </dl>
      </section>
    </div>
  );
}
