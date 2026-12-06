import React from "react";
import { achievements } from "../data/portfolio";
import { Section } from "./ui";

export default function Achievements() {
  return (
    <Section id="achievements" kicker="05 / Achievements" title="Competitive coding and open source">
      <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {achievements.map((a) => (
          <li key={a.text} className="bg-bg p-6">
            <div className="font-mono text-2xl font-medium text-ink">{a.value}</div>
            <p className="mt-2 text-soft">{a.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
