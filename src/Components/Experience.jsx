import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import { trackVisit } from "../utils/analytics";
import { experience } from "../data/portfolio";
import { Section } from "./ui";
import { Card, CardContent, CardHeader } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";

export default function Experience() {
  useEffect(() => {
    trackVisit("experience");
  }, []);

  return (
    <Section id="experience" kicker="04 / Experience" title="Where I have worked">
      <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:hidden before:w-px before:bg-border md:before:block">
        {experience.map((e, i) => (
          <div key={e.company + e.period} className="relative md:pl-12">
            {/* Timeline dot */}
            <span
              className={`absolute left-[9px] top-7 hidden h-3.5 w-3.5 rounded-full border-2 border-background md:block ${
                i === 0 ? "bg-primary ring-4 ring-primary/20" : "bg-muted-foreground/50"
              }`}
              aria-hidden="true"
            />

            <Card className="border-border/90 transition-colors hover:border-primary/35">
              <CardHeader className="pb-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-foreground">{e.role}</h3>
                      {i === 0 && (
                        <Badge variant="accent" className="font-mono text-[11px]">
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-primary">{e.company}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <Badge variant="outline" className="font-mono text-xs">
                      {e.period}
                    </Badge>
                    <Badge variant="secondary" className="text-xs font-normal">
                      {e.meta}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">
                {e.figures.length > 0 && (
                  <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                    {e.figures.map(([v, l]) => (
                      <div key={l} className="rounded-lg border border-border/70 bg-muted/40 px-3 py-2">
                        <dd className="font-mono text-base font-semibold text-foreground">{v}</dd>
                        <dt className="text-xs text-muted-foreground">{l}</dt>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="space-y-2.5 text-sm leading-relaxed text-soft">
                  {e.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {e.certificates && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {e.certificates.map((c) => (
                      <Button key={c.href} variant="outline" size="sm" asChild>
                        <a href={c.href} target="_blank" rel="noopener noreferrer">
                          <FileText className="h-3.5 w-3.5 text-primary" />
                          {c.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  );
}
