import React from "react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-mute">
        <p>
          {profile.name} · {new Date().getFullYear()}
        </p>
        <p className="flex gap-5">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="transition-colors hover:text-ink">
              {s.label}
            </a>
          ))}
        </p>
      </div>
    </footer>
  );
}
