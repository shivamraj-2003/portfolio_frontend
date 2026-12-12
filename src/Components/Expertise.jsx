import { Cloud, Database, Layout, Server, Sparkles } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import { Section } from "./ui";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";

const groupIcons = {
  Frontend: Layout,
  Backend: Server,
  Data: Database,
  "Cloud and tools": Cloud,
  "AI and automation": Sparkles,
};

export default function Expertise() {
  return (
    <Section id="skills" kicker="03 / Skills" title="The tools I reach for">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, idx) => {
          const Icon = groupIcons[g.label] || Layout;
          const isWide = idx === skillGroups.length - 1 && skillGroups.length % 3 === 2;
          return (
            <Card
              key={g.label}
              className={`border-border/90 transition-all duration-200 hover:border-primary/35 hover:shadow-sm ${
                isWide ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <CardTitle className="text-base">{g.label}</CardTitle>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{g.items.length} tools</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <Badge key={item} variant="secondary" className="px-2.5 py-1 font-mono text-xs font-normal">
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
