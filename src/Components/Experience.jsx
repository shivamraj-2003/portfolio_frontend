import React, { useEffect } from "react";
import { trackVisit } from "../utils/analytics";
import { experience } from "../data/portfolio";
import { Section } from "./ui";

export default function Experience() {
  useEffect(() => {
    trackVisit("experience");
  }, []);

  return (
    <Section id="experience" kicker="04 / Experience" title="Where I have worked">
      <ol className="divide-y divide-line border-y border-line">
        {experience.map((e, i) => (
          <li key={e.company + e.period} className="grid gap-6 py-10 md:grid-cols-[220px_1fr] md:gap-12">
            <div>
              <p className="flex items-center gap-2 font-mono text-sm text-soft">
                {i === 0 && <span className="h-2 w-2 rounded-full bg-accent" aria-label="Current role" />}
                {e.period}
              </p>
              <h3 className="mt-2 font-medium text-ink">{e.role}</h3>
              <p className="text-ink">{e.company}</p>
              <p className="text-sm text-mute">{e.meta}</p>
            </div>
            <div>
              {e.figures.length > 0 && (
                <dl className="mb-6 grid grid-cols-3 gap-x-6 gap-y-4 sm:grid-cols-6">
                  {e.figures.map(([v, l]) => (
                    <div key={l}>
                      <dd className="font-mono text-lg font-medium text-ink">{v}</dd>
                      <dt className="text-xs text-mute">{l}</dt>
                    </div>
                  ))}
                </dl>
              )}
              <ul className="space-y-3 text-soft">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-mute" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {e.certificates && (
                <p className="mt-5 text-sm">
                  {e.certificates.map((c) => (
                    <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="mr-4 text-accent underline-offset-4 hover:underline">
                      {c.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
