import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { Download, Menu, Moon, Sun, Terminal } from "lucide-react";
import { profile } from "../data/portfolio";
import { Button } from "@/Components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/Components/ui/sheet";
import { Separator } from "@/Components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/Components/ui/tooltip";

const links = [
  ["about", "About"],
  ["project", "Projects"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["certificates", "Certificates"],
  ["contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="home"
          smooth
          duration={400}
          onSetActive={() => setActive("home")}
          className="group flex cursor-pointer items-center gap-2.5 font-semibold tracking-tight text-foreground"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/25 bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Terminal className="h-4 w-4" />
          </span>
          <span>{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
          {links.map(([id, label]) => (
            <Link
              key={id}
              to={id}
              spy
              smooth
              duration={400}
              offset={-68}
              onSetActive={() => setActive(id)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                active === id
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={toggle}
                aria-label="Toggle color theme"
                className="h-9 w-9"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>Switch to {theme === "dark" ? "light" : "dark"} mode</TooltipContent>
          </Tooltip>

          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href="/Shivamraj_cv.pdf" download>
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9 md:hidden" aria-label="Open navigation menu">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" />
                  {profile.name}
                </SheetTitle>
              </SheetHeader>
              <Separator className="my-2" />
              <nav className="flex flex-col gap-1" aria-label="Mobile sections">
                {links.map(([id, label]) => (
                  <Link
                    key={id}
                    to={id}
                    smooth
                    duration={400}
                    offset={-68}
                    onClick={() => setOpen(false)}
                    className="cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-4">
                <Button asChild className="w-full">
                  <a href="/Shivamraj_cv.pdf" download onClick={() => setOpen(false)}>
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
