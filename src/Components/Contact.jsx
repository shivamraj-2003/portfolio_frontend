import React from "react";
import { profile } from "../data/portfolio";
import { Section } from "./ui";

const field = "mt-1 w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink placeholder:text-mute";

export default function Contact() {
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const subject = encodeURIComponent(`Portfolio contact from ${d.get("from_name")}`);
    const body = encodeURIComponent(`From: ${d.get("from_name")} (${d.get("from_email")})\n\n${d.get("message")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Section id="contact" kicker="07 / Contact" title="Tell me what you are building" intro="Send a message and it opens in your mail app, or write to me directly.">
      <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
        <form onSubmit={send} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm text-soft">
              Name
              <input name="from_name" required className={field} />
            </label>
            <label className="block text-sm text-soft">
              Email
              <input type="email" name="from_email" required className={field} />
            </label>
          </div>
          <label className="block text-sm text-soft">
            Message
            <textarea name="message" rows="5" required className={`${field} resize-none`} />
          </label>
          <button type="submit" className="h-11 rounded-lg bg-accent px-5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 active:scale-[0.98]">
            Send message
          </button>
        </form>

        <dl className="space-y-6 text-sm">
          <div>
            <dt className="font-mono text-mute">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${profile.email}`} className="text-accent underline-offset-4 hover:underline">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-mute">Phone</dt>
            <dd className="mt-1 font-mono text-ink">{profile.phone}</dd>
          </div>
          {profile.socials
            .filter((s) => s.label !== "Email")
            .map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-mute">{s.label}</dt>
                <dd className="mt-1">
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
                    {s.href.replace("https://", "")}
                  </a>
                </dd>
              </div>
            ))}
        </dl>
      </div>
    </Section>
  );
}
