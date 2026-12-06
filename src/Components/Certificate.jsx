import React from "react";
import p1 from "../certificate/p1.pdf";
import p2 from "../certificate/p2.pdf";
import p3 from "../certificate/p3.pdf";
import p4 from "../certificate/p4.pdf";
import p5 from "../certificate/p5.pdf";
import p6 from "../certificate/p6.pdf";
import { certificates } from "../data/portfolio";
import { Section } from "./ui";

const files = { p1, p2, p3, p4, p5, p6 };

export default function Certificate() {
  return (
    <Section id="certificates" kicker="06 / Certificates" title="Courses and certifications">
      <ul className="divide-y divide-line border-y border-line">
        {certificates.map((c) => (
          <li key={c.title} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
            <div>
              <a href={files[c.file]} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                {c.title}
              </a>
              <span className="text-mute"> · {c.issuer}</span>
            </div>
            <span className="font-mono text-sm text-mute">{c.date}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
