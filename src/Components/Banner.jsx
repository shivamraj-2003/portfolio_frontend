import React, { useEffect } from "react";
import { Link } from "react-scroll";
import { trackVisit } from "../utils/analytics";
import photo from "../images/photo.jpeg";
import { profile, stats, experience } from "../data/portfolio";
import { btnPrimary, btnSecondary } from "./ui";

export default function Home() {
  useEffect(() => {
    trackVisit("home");
  }, []);

  const current = experience[0];

  return (
    <section id="home" className="pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.3fr_1fr] md:items-center md:pt-24">
        <div>
          <p className="flex items-center gap-2 font-mono text-sm text-mute">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {current.role} at {current.company.replace(" (USA)", "")}, since Aug 2026
          </p>
          <h1 className="mt-6 text-4xl font-medium leading-tight text-ink md:text-6xl">
            Full-stack products that run in production
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/Shivamraj_cv.pdf" download className={btnPrimary}>
              Download resume
            </a>
            <Link to="project" smooth duration={400} offset={-64} className={`${btnSecondary} cursor-pointer`}>
              See projects
            </Link>
          </div>
        </div>

        <figure className="md:justify-self-end">
          <img src={photo} alt="Shivam Raj" className="aspect-[4/5] w-full max-w-xs rounded-xl border border-line object-cover" />
        </figure>
      </div>

      <div className="border-t border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-mono text-3xl font-medium text-ink">{s.value}</dd>
              <dt className="mt-1 text-sm text-ink">{s.label}</dt>
              <p className="text-sm text-mute">{s.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
