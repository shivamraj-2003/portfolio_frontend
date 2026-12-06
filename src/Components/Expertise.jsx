import React from "react";
import { skillGroups } from "../data/portfolio";
import { Section } from "./ui";

export default function Expertise() {
  return (
    <Section id="skills" kicker="03 / Skills" title="The tools I reach for">
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((g) => (
          <div key={g.label} className="grid gap-2 py-5 md:grid-cols-[200px_1fr] md:gap-12">
            <dt className="text-ink">{g.label}</dt>
            <dd className="font-mono text-sm leading-relaxed text-soft">{g.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
