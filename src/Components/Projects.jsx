import React, { useEffect, useState } from "react";
import { trackVisit } from "../utils/analytics";
import { projects } from "../data/portfolio";
import { Section } from "./ui";

const kindLabel = { freelance: "Freelance", work: "Shipped work", product: "Own product", poc: "Proof of concept" };

function Link({ url, children }) {
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent underline-offset-4 hover:underline">
      {children}
    </a>
  ) : null;
}

function Figures({ items }) {
  if (!items.length) return null;
  return (
    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-4">
      {items.map(([v, l]) => (
        <div key={l}>
          <dd className="font-mono text-lg font-medium text-ink">{v}</dd>
          <dt className="text-sm text-mute">{l}</dt>
        </div>
      ))}
    </dl>
  );
}

export default function ProjectSection() {
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    trackVisit("projects");
  }, []);

  const shown = projects.filter((p) => filter === "all" || p.kind === filter);
  const featured = shown.filter((p) => p.featured);
  const rest = shown.filter((p) => !p.featured);

  return (
    <Section
      id="project"
      kicker="02 / Projects"
      title={`${projects.length} projects, with the numbers behind them`}
      intro="Figures marked with ~ were counted from the source repositories and rounded: lines of code, API routes and test files. Client names are left out."
    >
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {[["all", "All"], ["freelance", "Freelance"], ["work", "Shipped work"], ["product", "Own products"], ["poc", "Proof of concept"]].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            aria-pressed={filter === k}
            className={`h-9 rounded-lg border px-3 text-sm transition-colors ${
              filter === k ? "border-ink bg-ink text-bg" : "border-line text-soft hover:bg-surface"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p) => (
            <article key={p.title} className="flex flex-col rounded-xl border border-line bg-surface p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium text-ink">{p.title}</h3>
                  <p className="text-sm text-mute">{p.sub}</p>
                </div>
                {p.ai && <span className="rounded border border-line px-2 py-0.5 font-mono text-xs text-soft">LLM</span>}
              </div>
              <p className="mt-4 text-soft">{p.blurb}</p>
              <p className="mt-4 font-mono text-sm text-mute">{p.stack.join(" · ")}</p>
              <div className="mt-auto">
                <Figures items={p.figures} />
                {p.url && (
                  <div className="mt-4">
                    <Link url={p.url}>Visit site</Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <div className="mt-12">
          <h3 className="font-mono text-sm text-mute">More work</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {rest.map((p) => (
              <li key={p.title} className="grid gap-3 py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-start md:gap-8">
                <div>
                  <h4 className="font-medium text-ink">{p.title}</h4>
                  <p className="text-sm text-mute">
                    {p.sub} · {kindLabel[p.kind]}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-soft">{p.blurb}</p>
                  <p className="mt-2 font-mono text-xs text-mute">{p.stack.join(" · ")}</p>
                </div>
                <div className="font-mono text-sm text-soft md:text-right">
                  {p.figures.map(([v, l]) => (
                    <div key={l}>
                      {v} <span className="text-mute">{l}</span>
                    </div>
                  ))}
                  <Link url={p.url}>Visit site</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
