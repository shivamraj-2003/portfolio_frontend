import { useEffect } from "react";
import { Link } from "react-scroll";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { trackVisit } from "../utils/analytics";
import photo from "../images/photo.jpeg";
import { profile, stats, experience } from "../data/portfolio";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Card, CardContent } from "@/Components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/Components/ui/tooltip";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: Mail,
};

export default function Home() {
  useEffect(() => {
    trackVisit("home");
  }, []);

  const current = experience[0];

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      {/* Architectural grid + soft radial highlight */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[44rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.45), transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 md:grid-cols-[1.35fr_0.95fr] md:items-center md:pb-20 md:pt-24">
        <div>
          <Badge variant="accent" className="gap-2 px-3 py-1 font-mono text-xs font-medium">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {current.role} at {current.company.replace(" (USA)", "")} · Since Aug 2026
          </Badge>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-6xl">
            Full-stack products that{" "}
            <span className="text-primary">run in production</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="/Shivamraj_cv.pdf" download>
                <Download className="h-4 w-4" />
                Download resume
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <Link to="project" smooth duration={400} offset={-68} className="cursor-pointer">
                See projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <div className="flex items-center gap-1.5 pl-1">
              {profile.socials.map((s) => {
                const Icon = socialIcons[s.label] || Mail;
                return (
                  <Tooltip key={s.label}>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" asChild className="h-10 w-10 text-muted-foreground hover:text-foreground">
                        <a
                          href={s.href}
                          target={s.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          aria-label={s.label}
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{s.label}</TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-xs md:mx-0 md:justify-self-end">
          <div className="absolute -inset-3 -z-10 rounded-2xl border border-primary/20 bg-accent/40" aria-hidden="true" />
          <Card className="overflow-hidden border-border/90 bg-card shadow-lg">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={photo}
                alt="Shivam Raj"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <CardContent className="flex items-center justify-between border-t border-border px-4 py-3">
              <div>
                <p className="text-sm font-medium text-foreground">{profile.name}</p>
                <p className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 text-primary" />
                  Remote · India
                </p>
              </div>
              <Badge variant="secondary" className="font-mono text-[11px]">
                B2B SaaS · AI
              </Badge>
            </CardContent>
          </Card>
        </figure>
      </div>

      <div className="border-t border-border bg-card/40">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <Card
              key={s.label}
              className="border-border/80 bg-card/90 transition-all hover:border-primary/35 hover:shadow-md"
            >
              <CardContent className="p-5">
                <dd className="font-mono text-3xl font-semibold tracking-tight text-foreground">{s.value}</dd>
                <dt className="mt-1.5 text-sm font-medium text-foreground">{s.label}</dt>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.note}</p>
              </CardContent>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  );
}
