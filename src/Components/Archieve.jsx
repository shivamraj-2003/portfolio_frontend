import { Award, Cloud, Code2, GitPullRequest } from "lucide-react";
import { achievements } from "../data/portfolio";
import { Section } from "./ui";
import { Card, CardContent } from "@/Components/ui/card";

const icons = [Code2, GitPullRequest, Award, Cloud];

export default function Achievements() {
  return (
    <Section id="achievements" kicker="05 / Achievements" title="Competitive coding and open source">
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((a, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <Card
              key={a.text}
              className="border-border/90 transition-all duration-200 hover:border-primary/40 hover:shadow-sm"
            >
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-2xl font-semibold tracking-tight text-foreground">{a.value}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-soft">{a.text}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
