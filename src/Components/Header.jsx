import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { profile } from "../data/portfolio";

const links = [
  ["about", "About"],
  ["project", "Projects"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["certificates", "Certificates"],
  ["contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");
  const linkCls = "cursor-pointer text-sm text-soft transition-colors hover:text-ink";

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="home" smooth duration={400} className="cursor-pointer font-medium text-ink">
          {profile.name}
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Sections">
          {links.map(([id, label]) => (
            <Link key={id} to={id} smooth duration={400} offset={-64} className={linkCls}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={toggle} className={`${linkCls} h-9 rounded-lg border border-line px-3`} aria-label="Toggle color theme">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <a href="/Shivamraj_cv.pdf" download className="hidden h-9 items-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 md:inline-flex">
            Resume
          </a>
          <button onClick={() => setOpen(!open)} className="h-9 rounded-lg border border-line px-3 text-sm text-ink md:hidden" aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-bg px-6 py-4 md:hidden" aria-label="Sections">
          <ul className="flex flex-col gap-1">
            {links.map(([id, label]) => (
              <li key={id}>
                <Link to={id} smooth duration={400} offset={-64} onClick={() => setOpen(false)} className="block cursor-pointer py-2 text-ink">
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a href="/Shivamraj_cv.pdf" download className="inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-ink">
                Resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
