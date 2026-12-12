import { useState, useEffect } from "react";
import { UserCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/Components/ui/dialog";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Button } from "@/Components/ui/button";

const VisitorPrompt = () => {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("visitor_name");
    if (!savedName) {
      const timer = setTimeout(() => {
        setShow(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("visitor_name", name.trim());
      setShow(false);
      window.location.reload();
    }
  };

  const handleSkip = () => {
    localStorage.setItem("visitor_name", "Anonymous");
    setShow(false);
  };

  return (
    <Dialog open={show} onOpenChange={(open) => !open && handleSkip()}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary">
            <UserCheck className="h-4 w-4" />
          </div>
          <DialogTitle>Who is visiting?</DialogTitle>
          <DialogDescription>
            Your name helps me see which visits come from people I know. Completely optional.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="visitor-name">Your name</Label>
            <Input
              id="visitor-name"
              type="text"
              placeholder="e.g. Alex from Revomo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={handleSkip}>
              Skip
            </Button>
            <Button type="submit">Continue</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VisitorPrompt;
