import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { HeartPulse, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mediverse AI — Intelligent Unified Healthcare Ecosystem" },
      { name: "description", content: "One Patient. One App. One Intelligent Healthcare Experience. Book doctors, manage AI medical reports, find blood, and join health events." },
      { property: "og:title", content: "Mediverse AI — Intelligent Healthcare" },
      { property: "og:description", content: "Your unified AI-powered healthcare ecosystem." },
    ],
  }),
  component: Splash,
});

function Splash() {
  const nav = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => nav({ to: "/dashboard" }), 2400);
    return () => clearTimeout(t);
  }, [nav]);

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-8 grid h-28 w-28 place-items-center rounded-[2rem] gradient-hero shadow-glow animate-float">
          <HeartPulse className="h-14 w-14 text-primary-foreground" strokeWidth={2.4} />
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight">
          Mediverse <span className="text-gradient">AI</span>
        </h1>
        <p className="mt-3 max-w-xs text-sm text-muted-foreground">
          One Patient. One App. One Intelligent Healthcare Experience.
        </p>

        <div className="mt-10 flex items-center gap-2 text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span>Initializing your intelligent ecosystem…</span>
        </div>

        <div className="mt-10 flex gap-3">
          <Link to="/login" className="rounded-2xl glass-strong px-5 py-2.5 text-sm font-medium hover:bg-accent transition">
            Login
          </Link>
          <Link to="/dashboard" className="rounded-2xl gradient-hero px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow">
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  );
}
