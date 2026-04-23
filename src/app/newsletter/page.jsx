"use client";

import { useState } from "react";
import PageHead from "@/components/PageHead";
import { ISSUES } from "@/data/site";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubmitted(true);
  };

  return (
    <div className="fade-in">
      <PageHead eyebrow="§ 05 — Newsletter" locale="Monthly · no tracking" />

      <div className="newsletter-wrap">
        <div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 5.5vw, 64px)", marginBottom: 24 }}>
            A short letter,<br />
            <em>once a month or so.</em>
          </h1>

          <p className="body-text" style={{ marginBottom: 32 }}>
            Now and then I send a short letter about studies at NTNU, music, projects I&apos;m
            working on, and notes from the farm at Berger Gård. No tracking, easy to leave.
          </p>

          <form className={`sub-form ${submitted ? "submitted" : ""}`} onSubmit={onSubmit}>
            <input
              type="email"
              placeholder={submitted ? "Subscribed — see you soon." : "your@email"}
              value={submitted ? "" : email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitted}
            />
            <button type="submit">{submitted ? "Thanks" : "Subscribe"}</button>
          </form>
          <div className="small-mono" style={{ marginTop: 12 }}>
            unsubscribe anytime · irregular schedule
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <div className="small-mono" style={{ marginBottom: 14, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Recent issues
          </div>
          <div className="issue-list">
            {ISSUES.map((i) => (
              <div className="issue-row" key={i.no}>
                <div className="no">{i.no}</div>
                <div className="t">
                  {i.title}
                  <span className="sub">{i.sub}</span>
                </div>
                <div className="date">{i.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
