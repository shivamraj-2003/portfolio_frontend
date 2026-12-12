import { Badge } from "@/Components/ui/badge";

export function Section({ id, kicker, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`border-t border-border py-20 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start">
          <Badge variant="accent" className="font-mono text-xs tracking-wide">
            {kicker}
          </Badge>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-soft">{intro}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Figure({ value, label, size = "md" }) {
  return (
    <div>
      <div className={`font-mono font-semibold text-foreground ${size === "lg" ? "text-4xl" : "text-xl"}`}>
        {value}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
