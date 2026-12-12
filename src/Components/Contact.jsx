import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useSnackbar } from "notistack";
import { profile } from "../data/portfolio";
import { Section } from "./ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Textarea } from "@/Components/ui/textarea";
import { Label } from "@/Components/ui/label";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
};

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);
  const { enqueueSnackbar } = useSnackbar();

  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const subject = encodeURIComponent(`Portfolio contact from ${d.get("from_name")}`);
    const body = encodeURIComponent(`From: ${d.get("from_name")} (${d.get("from_email")})\n\n${d.get("message")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      enqueueSnackbar(`${key} copied to clipboard`, { variant: "success" });
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      enqueueSnackbar("Could not copy automatically", { variant: "warning" });
    }
  };

  return (
    <Section
      id="contact"
      kicker="07 / Contact"
      title="Tell me what you are building"
      intro="Send a message and it opens in your mail app, or write to me directly."
    >
      <div className="grid gap-8 md:grid-cols-[1.25fr_1fr] md:items-start">
        <Card className="border-border/90">
          <CardHeader>
            <CardTitle className="text-lg">Send a message</CardTitle>
            <CardDescription>Share your project scope, timeline, or role details.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={send} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input id="contact-name" name="from_name" placeholder="Your name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input id="contact-email" type="email" name="from_email" placeholder="you@company.com" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about what we can build together..."
                  required
                  className="resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                <Send className="h-4 w-4" />
                Send message
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-border/90">
            <CardContent className="flex items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => copyValue("Email", profile.email)}
                aria-label="Copy email"
                className="h-8 w-8 shrink-0"
              >
                {copiedKey === "Email" ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/90">
            <CardContent className="flex items-center justify-between gap-3 p-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
                  <p className="font-mono text-sm font-medium text-foreground">{profile.phone}</p>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => copyValue("Phone", profile.phone)}
                aria-label="Copy phone number"
                className="h-8 w-8 shrink-0"
              >
                {copiedKey === "Phone" ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
              </Button>
            </CardContent>
          </Card>

          {profile.socials
            .filter((s) => s.label !== "Email")
            .map((s) => {
              const Icon = socialIcons[s.label] || ArrowUpRight;
              return (
                <Card key={s.label} className="border-border/90 transition-colors hover:border-primary/40">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-5"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                        <p className="truncate text-sm font-medium text-foreground">{s.href.replace("https://", "")}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </a>
                </Card>
              );
            })}
        </div>
      </div>
    </Section>
  );
}
