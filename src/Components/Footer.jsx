import { Link } from "react-scroll";
import { ArrowUp, Mail, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/portfolio";
import { Button } from "@/Components/ui/button";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: Mail,
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/40 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-primary">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>
            <strong className="font-medium text-foreground">{profile.name}</strong> · {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {profile.socials.map((s) => {
            const Icon = socialIcons[s.label] || Mail;
            return (
              <Button key={s.label} variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {s.label}
                </a>
              </Button>
            );
          })}

          <Button variant="outline" size="icon" asChild className="ml-2 h-8 w-8">
            <Link to="home" smooth duration={400} className="cursor-pointer" aria-label="Back to top">
              <ArrowUp className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
