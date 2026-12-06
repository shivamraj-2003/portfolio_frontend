import React, { useEffect } from "react";
import { trackVisit } from "../utils/analytics";
import { education, profile } from "../data/portfolio";
import { Section } from "./ui";

export default function About() {
  useEffect(() => {
    trackVisit("about");
  }, []);

  return (
    <Section id="about" kicker="01 / About" title="Engineer for the whole stack, from the data grid to the database">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-lg leading-relaxed text-soft">
          <p>
            I work across the full stack: Next.js and React on the front end, FastAPI and PostgreSQL behind it, and AWS Cognito,
            Lambda and S3 for auth and background work. I care about the parts users feel, like server-side filtering on large
            tables, real-time updates and permissions that do what they say.
          </p>
          <p>
            I have also freelanced since 2024, building retail and hotel platforms, an HRMS with face-match attendance and offline
            desktop ERPs for clients. I am now moving into agentic AI workflows with LLM APIs.
          </p>
        </div>

        <dl className="space-y-6 text-sm">
          <div>
            <dt className="font-mono text-mute">Education</dt>
            <dd className="mt-1 text-ink">{education.school}</dd>
            <dd className="text-soft">{education.degree}</dd>
            <dd className="font-mono text-soft">
              {education.years} · {education.score}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-mute">Open to</dt>
            <dd className="mt-1 text-ink">Full-time roles, contracts and freelance builds</dd>
          </div>
          <div>
            <dt className="font-mono text-mute">Contact</dt>
            <dd className="mt-1">
              <a href={`mailto:${profile.email}`} className="text-accent underline-offset-4 hover:underline">
                {profile.email}
              </a>
            </dd>
            <dd className="font-mono text-soft">{profile.phone}</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
