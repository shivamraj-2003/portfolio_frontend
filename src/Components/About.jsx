import { useEffect, useState } from "react";
import { Briefcase, Check, Copy, GraduationCap, Mail } from "lucide-react";
import { trackVisit } from "../utils/analytics";
import { education, profile } from "../data/portfolio";
import { Section } from "./ui";
import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";

export default function About() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    trackVisit("about");
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <Section id="about" kicker="01 / About" title="Engineer for the whole stack, from the data grid to the database">
      <div className="grid gap-10 md:grid-cols-[1.35fr_1fr] md:items-start">
        <div className="space-y-5 text-base leading-relaxed text-soft md:text-lg">
          <p>
            I work across the full stack: Next.js and React on the front end, FastAPI and PostgreSQL behind it, and AWS Cognito,
            Lambda and S3 for auth and background work. I care about the parts users feel, like server-side filtering on large
            tables, real-time updates and permissions that do what they say.
          </p>
          <p>
            I have also freelanced since 2022, building retail and hotel platforms, an HRMS with face-match attendance and offline
            desktop ERPs for clients. I am now moving into agentic AI workflows with LLM APIs.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {["Next.js & React", "TypeScript", "FastAPI & Python", "PostgreSQL", "AWS Cognito & Lambda", "Agentic AI"].map(
              (tag) => (
                <Badge key={tag} variant="secondary" className="font-mono text-xs">
                  {tag}
                </Badge>
              )
            )}
          </div>
        </div>

        <div className="space-y-4">
          <Card className="border-border/90">
            <CardContent className="flex items-start gap-3.5 p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="text-sm">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Education</p>
                <p className="mt-1 font-medium text-foreground">{education.school}</p>
                <p className="text-soft">{education.degree}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {education.years} · {education.score}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/90">
            <CardContent className="flex items-start gap-3.5 p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="text-sm">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Open to</p>
                <p className="mt-1 font-medium text-foreground">Full-time roles, contracts and freelance builds</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Available for remote collaborations worldwide</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/90">
            <CardContent className="flex items-start justify-between gap-3 p-5">
              <div className="flex items-start gap-3.5 text-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Contact</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block truncate font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {profile.email}
                  </a>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">{profile.phone}</p>
                </div>
              </div>
              <Button variant="outline" size="icon" onClick={copyEmail} aria-label="Copy email address" className="h-8 w-8 shrink-0">
                {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}
