// Primary navigation. Adding a new top-level section later is a one-line change here
// plus a new `src/app/<id>/page.jsx` route.
export const NAV = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "files", label: "Files", href: "/files" },
  { id: "newsletter", label: "Newsletter", href: "/newsletter" },
];

export const SCREEN_LABELS = {
  "/": "01 home",
  "/about": "02 about",
  "/projects": "03 projects",
  "/files": "04 files",
  "/newsletter": "05 newsletter",
};
