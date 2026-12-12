import { useEffect, useState } from "react";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { trackVisit } from "../utils/analytics";
import { projects } from "../data/portfolio";
import { Section } from "./ui";
import { Tabs, TabsList, TabsTrigger } from "@/Components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Separator } from "@/Components/ui/separator";

const kindLabel = {
  freelance: "Freelance",
  work: "Shipped work",
  product: "Own product",
  poc: "Proof of concept",
};

const filters = [
  ["all", "All"],
  ["freelance", "Freelance"],
  ["work", "Shipped work"],
  ["product", "Own products"],
  ["poc", "Proof of concept"],
];

function FiguresGrid({ items }) {
  if (!items.length) return null;
  return (
    <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {items.map(([v, l]) => (
        <div key={l} className="rounded-lg border border-border/70 bg-muted/40 px-3 py-2">
          <dd className="font-mono text-base font-semibold text-foreground">{v}</dd>
          <dt className="text-xs text-muted-foreground">{l}</dt>
        </div>
      ))}
    </dl>
  );
}

export default function ProjectSection() {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    trackVisit("projects");
  }, []);

  const countFor = (k) => (k === "all" ? projects.length : projects.filter((p) => p.kind === k).length);
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);
  const featured = shown.filter((p) => p.featured);
  const rest = shown.filter((p) => !p.featured);

  return (
    <Section
      id="project"
      kicker="02 / Projects"
      title={`${projects.length} projects, with the numbers behind them`}
      intro="Figures marked with ~ were counted from the source repositories and rounded: lines of code, API routes and test files. Client names are left out."
    >
      <Tabs value={filter} onValueChange={setFilter} className="w-full">
        <TabsList aria-label="Filter projects" className="mb-8">
          {filters.map(([k, label]) => (
            <TabsTrigger key={k} value={k}>
              <span>{label}</span>
              <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                {countFor(k)}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {featured.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <Card
                key={p.title}
                className="group flex flex-col border-border/90 transition-all duration-200 hover:border-primary/40 hover:shadow-md"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="font-mono text-[11px]">
                          {kindLabel[p.kind]}
                        </Badge>
                        {p.ai && (
                          <Badge variant="accent" className="font-mono text-[11px]">
                            <Sparkles className="h-3 w-3" />
                            LLM
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="pt-1 text-xl">{p.title}</CardTitle>
                      <CardDescription>{p.sub}</CardDescription>
                    </div>
                    {p.url && (
                      <Button variant="outline" size="sm" asChild className="shrink-0">
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          Visit
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-5">
                  <p className="text-sm leading-relaxed text-soft">{p.blurb}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {p.figures.length > 0 && (
                    <div className="mt-auto pt-2">
                      <FiguresGrid items={p.figures} />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div className={featured.length > 0 ? "mt-14" : ""}>
            <div className="mb-5 flex items-center gap-3">
              <Layers className="h-4 w-4 text-primary" />
              <h3 className="font-mono text-sm font-medium uppercase tracking-wider text-muted-foreground">
                More work ({rest.length})
              </h3>
              <Separator className="flex-1" />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <Card
                  key={p.title}
                  className="flex flex-col border-border/80 transition-all duration-200 hover:border-primary/35 hover:shadow-sm"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {kindLabel[p.kind]}
                      </Badge>
                      {p.url && (
                        <Button variant="ghost" size="icon" asChild className="h-7 w-7 text-muted-foreground hover:text-primary">
                          <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title}`}>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                    <CardTitle className="pt-1.5 text-base">{p.title}</CardTitle>
                    <CardDescription className="text-xs">{p.sub}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-4 pb-4">
                    <p className="text-sm leading-relaxed text-soft">{p.blurb}</p>

                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {p.stack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  {p.figures.length > 0 && (
                    <CardFooter className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border/70 bg-muted/25 px-6 py-3">
                      {p.figures.map(([v, l]) => (
                        <div key={l} className="font-mono text-xs">
                          <span className="font-semibold text-foreground">{v}</span>{" "}
                          <span className="text-muted-foreground">{l}</span>
                        </div>
                      ))}
                    </CardFooter>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </Tabs>
    </Section>
  );
}
