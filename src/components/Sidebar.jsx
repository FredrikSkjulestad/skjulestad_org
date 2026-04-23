"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/data/nav";
import { SITE } from "@/data/site";
import { Icon } from "@/components/icons";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <span className="dot" />
          <span>Skjulestad</span>
        </div>
        <div className="brand-meta">skjulestad.org · est. 2025</div>
      </div>

      <div>
        <div className="nav-section-label">Navigation</div>
        <nav className="nav">
          {NAV.map((n, i) => (
            <Link
              key={n.id}
              className={`nav-item ${isActive(n.href) ? "active" : ""}`}
              href={n.href}
            >
              <span className="idx">0{i + 1}</span>
              <span>{n.label}</span>
              <span className="arrow"><Icon.ArrowRight size={12} /></span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="sidebar-foot">
        <div className="socials" aria-label="Social profiles">
          <a href={SITE.socials.github} target="_blank" rel="noreferrer" title="GitHub"><Icon.GitHub size={14} /></a>
          <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><Icon.LinkedIn size={14} /></a>
          <a href={SITE.socials.instagram} target="_blank" rel="noreferrer" title="Instagram"><Icon.Instagram size={14} /></a>
          <a href={SITE.socials.facebook} target="_blank" rel="noreferrer" title="Facebook"><Icon.Facebook size={14} /></a>
          <a href={`mailto:${SITE.email}`} title="Email"><Icon.Mail size={14} /></a>
        </div>
        <div className="status-line">
          <span className="pulse" />
          <span>{SITE.availability}</span>
        </div>
      </div>
    </aside>
  );
}
