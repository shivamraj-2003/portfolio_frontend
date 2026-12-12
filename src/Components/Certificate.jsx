import { useState } from "react";
import { ArrowUpRight, Award, Eye } from "lucide-react";
import p1 from "../certificate/p1.pdf";
import p2 from "../certificate/p2.pdf";
import p3 from "../certificate/p3.pdf";
import p4 from "../certificate/p4.pdf";
import p5 from "../certificate/p5.pdf";
import p6 from "../certificate/p6.pdf";
import { certificates } from "../data/portfolio";
import { Section } from "./ui";
import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/Components/ui/dialog";

const files = { p1, p2, p3, p4, p5, p6 };

export default function Certificate() {
  const [selected, setSelected] = useState(null);

  return (
    <Section id="certificates" kicker="06 / Certificates" title="Courses and certifications">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => {
          const fileUrl = files[c.file];
          return (
            <Card
              key={c.title}
              className="group flex flex-col justify-between border-border/90 transition-all duration-200 hover:border-primary/40 hover:shadow-sm"
            >
              <CardContent className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Award className="h-4 w-4" />
                  </span>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {c.date}
                  </Badge>
                </div>

                <div>
                  <h3 className="font-medium leading-snug text-foreground">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                </div>

                <div className="mt-auto flex items-center gap-2 pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => setSelected({ ...c, fileUrl })}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={fileUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${c.title}`}>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>
              {selected?.issuer} · {selected?.date}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="h-[65vh] w-full overflow-hidden rounded-lg border border-border bg-muted/30">
                <iframe title={selected.title} src={selected.fileUrl} className="h-full w-full" />
              </div>
              <div className="flex justify-end">
                <Button asChild size="sm">
                  <a href={selected.fileUrl} target="_blank" rel="noopener noreferrer">
                    Open in new tab
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
