import React from "react";

// Shared section frame: mono kicker, one heading, content. Keeps every section on the same rhythm.
export function Section({ id, kicker, title, intro, children }) {
  return (
    <section id={id} className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-sm text-mute">{kicker}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-medium text-ink md:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-soft">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

// Figure: mono number over a quiet label, the one repeated motif of the site.
export function Figure({ value, label, size = "md" }) {
  return (
    <div>
      <div className={`font-mono font-medium text-ink ${size === "lg" ? "text-4xl" : "text-xl"}`}>{value}</div>
      <div className="mt-1 text-sm text-mute">{label}</div>
    </div>
  );
}

export const btnPrimary =
  "inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 active:scale-[0.98]";
export const btnSecondary =
  "inline-flex h-11 items-center rounded-lg border border-line px-5 text-sm font-medium text-ink transition-colors hover:bg-surface active:scale-[0.98]";
