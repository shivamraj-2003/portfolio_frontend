import React, { useState, useEffect } from "react";

const VisitorPrompt = () => {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("visitor_name");
    if (!savedName) {
      const timer = setTimeout(() => {
        setShow(true);
      }, 2000); // Show after 2 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("visitor_name", name.trim());
      setShow(false);
      // Reload to trigger initial tracking with the name
      window.location.reload();
    }
  };

  const handleSkip = () => {
    localStorage.setItem("visitor_name", "Anonymous");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="visitor-title">
      <div className="w-full max-w-sm rounded-xl border border-line bg-bg p-6">
        <h2 id="visitor-title" className="text-lg font-medium text-ink">Who is visiting?</h2>
        <p className="mt-1 text-sm text-mute">Your name helps me see which visits come from people I know. Optional.</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input
            type="text"
            placeholder="Name"
            aria-label="Your name"
            className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink placeholder:text-mute"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={handleSkip} className="h-10 rounded-lg px-4 text-sm text-soft transition-colors hover:bg-surface">
              Skip
            </button>
            <button type="submit" className="h-10 rounded-lg bg-accent px-4 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90">
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VisitorPrompt;
