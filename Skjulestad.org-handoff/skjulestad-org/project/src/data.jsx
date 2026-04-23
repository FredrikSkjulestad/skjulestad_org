// Content data — sourced from Fredrik's CV.

const SITE = {
  name: "Fredrik Gunder Skjulestad",
  first: "Fredrik",
  tagline: "Industrial Economics & Technology Management student at NTNU. Drummer.",
  domain: "skjulestad.org",
  location: "Trondheim, NO",
  timezone: "CET",
  availability: "Open to collaboration & opportunities",
  email: "fredrikskjulestad@gmail.com",
  phone: "+47 919 93 229",
  address: "Valøyvegen 5, 7031 Trondheim",
  socials: {
    github: "https://github.com/fredrikskjulestad",
    linkedin: "https://www.linkedin.com/in/fredrik-skjulestad-45a1992a8/",
    instagram: "https://instagram.com/fredrikskjulestad",
    facebook: "https://facebook.com/fredrikskjulestad",
    farm: "https://www.bergergard.no",
  },
};

const LATEST_REPO = {
  owner: "skjulestad",
  name: "berger-gard",
  visibility: "public",
  desc: "A quiet public site for the family farm at Berger Gård — organic milk, grain, vegetables, summer camp for kids.",
  language: "TypeScript",
  langColor: "oklch(0.7 0.13 230)",
  stars: 12,
  forks: 1,
  commits: 48,
  updated: "Updated 2 days ago",
  branch: "main",
  activity: [1,2,1,2,3,2,3,4,3,2,4,3,5,4,6,5,4,6,7,5],
};

const PROJECTS = [
  { idx: "001", title: "Skjulestad.org", desc: "This site — a personal CV, project archive, and a home for future experiments.", cat: "Web", year: 2026, status: "In flight", statusColor: "oklch(0.78 0.13 70)" },
  { idx: "002", title: "Berger Gård", desc: "Quiet public site and small tools for the family farm in Asker — organic milk, grain, vegetables.", cat: "Farm", year: 2026, status: "In flight", statusColor: "oklch(0.78 0.13 70)" },
  { idx: "003", title: "Skjulestad Musikk", desc: "Private drum lessons and ensemble work — coordinated over several semesters.", cat: "Music", year: 2025, status: "Ongoing", statusColor: "oklch(0.72 0.14 145)" },
  { idx: "004", title: "Nordkirken Salem — music direction", desc: "Organising and coordinating music events and concerts in Trondheim.", cat: "Music", year: 2026, status: "Ongoing", statusColor: "oklch(0.72 0.14 145)" },
  { idx: "005", title: "Øya VGS — tutoring & support", desc: "One-on-one tutoring and support contact work with upper-secondary students.", cat: "Teaching", year: 2024, status: "Completed", statusColor: "oklch(0.55 0.005 80)" },
  { idx: "006", title: "Holmen KFUK/KFUM Scouts", desc: "Patrol leader and rover — outdoor leadership since 2016.", cat: "Outdoors", year: 2024, status: "Ongoing", statusColor: "oklch(0.72 0.14 145)" },
];

const CV = [
  { years: "2025 — now", role: "M.Sc. Industrial Economics & Technology Management", org: "NTNU · specialising in Mechanical & Energy Technology", place: "Trondheim, NO" },
  { years: "2024 — now", role: "Music Director", org: "Nordkirken Salem", place: "Trondheim, NO" },
  { years: "2024", role: "Flight Cadet, Selection", org: "Flyskolen", place: "Bardufoss, NO" },
  { years: "2024", role: "Bible School — Old Testament", org: "Gå ut senteret", place: "Trondheim, NO" },
  { years: "2023 — 2025", role: "Drum Teacher", org: "Skjulestad Musikk · private lessons", place: "Trondheim, NO" },
  { years: "2023 — 2024", role: "Support Contact & Environmental Worker", org: "Øya VGS · one-on-one tutoring", place: "Melhus, NO" },
  { years: "2023", role: "M.Sc. Cybernetics & Robotics (prior programme)", org: "NTNU", place: "Trondheim, NO" },
  { years: "2023", role: "Discipleship Training School (DTS)", org: "Marine Reach · practical teaching", place: "Tauranga, NZ" },
  { years: "2019 — 2021", role: "Project Seller", org: "Maxbo · timber dept., sales & cashier", place: "Asker, NO" },
  { years: "2021", role: "General Studies — Science focus", org: "Asker videregående skole", place: "Asker, NO" },
  { years: "2016 — now", role: "Patrol Leader & Rover", org: "Holmen KFUK/KFUM · scouts", place: "Asker, NO" },
  { years: "2015 — now", role: "Family farm work", org: "Berger Gård · organic milk, grain, vegetables", place: "Asker, NO" },
];

const SKILLS = {
  "Studies": ["Industrial economics", "Mechanical & energy technology", "Mathematics", "Systems thinking"],
  "Craft": ["Music (drums)", "Leadership", "Teaching & tutoring", "Event coordination"],
  "Outdoors": ["Scouting", "Outdoor recreation", "Strength training", "Farm work"],
  "Languages": ["Norwegian (native)", "English (fluent)", "French (basic)"],
};

const FILES = [
  { name: "English - Resume", sub: "Full résumé in English (PDF).", kind: "PDF", size: "341 KB", date: "Apr 2026", href: "files/CV-Fredrik-Gunder-Skjulestad.pdf" },
];

const ISSUES = [
  { no: "№ 003", title: "A first term at IndEcon", sub: "Notes from starting on the Industrial Economics programme at NTNU.", date: "Apr 2026" },
  { no: "№ 002", title: "Drums, teaching, and listening harder", sub: "What I've learned from teaching drums one-on-one for two years.", date: "Feb 2026" },
  { no: "№ 001", title: "Welcome", sub: "A short note on why this site exists and what I plan to write here.", date: "Jan 2026" },
];

window.SITE = SITE;
window.LATEST_REPO = LATEST_REPO;
window.PROJECTS = PROJECTS;
window.CV = CV;
window.SKILLS = SKILLS;
window.FILES = FILES;
window.ISSUES = ISSUES;
