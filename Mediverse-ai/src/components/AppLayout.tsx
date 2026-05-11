import { Link, useLocation } from "@tanstack/react-router";
import { Home, Stethoscope, FileText, Droplet, User, Bell, Search, Phone } from "lucide-react";
import { Toaster } from "sonner";
import type { ReactNode } from "react";

const navItems = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/doctors", label: "Doctors", icon: Stethoscope },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/blood-bank", label: "Blood", icon: Droplet },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function AppLayout({ children, title, hideHeader }: { children: ReactNode; title?: string; hideHeader?: boolean }) {
  const loc = useLocation();
  return (
    <div className="min-h-screen pb-28">
      {!hideHeader && (
        <header className="sticky top-0 z-30 glass-strong border-b border-border/40">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3.5">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl gradient-hero text-primary-foreground shadow-glow">
                <span className="font-display text-base font-bold">M</span>
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-bold tracking-tight">Mediverse AI</div>
                {title && <div className="text-[11px] text-muted-foreground">{title}</div>}
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Link to="/doctors" className="grid h-9 w-9 place-items-center rounded-xl glass hover:bg-accent transition" aria-label="Search">
                <Search className="h-4 w-4" />
              </Link>
              <Link to="/notifications" className="relative grid h-9 w-9 place-items-center rounded-xl glass hover:bg-accent transition" aria-label="Notifications">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
              </Link>
            </div>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-3xl px-5 py-5">{children}</main>

      <button
        aria-label="Emergency SOS"
        onClick={() => alert("Emergency SOS dispatched. Nearest hospital and emergency contacts notified.")}
        className="fixed bottom-28 right-5 z-40 grid h-14 w-14 place-items-center rounded-full gradient-blood text-white shadow-glow animate-pulse-ring"
      >
        <Phone className="h-5 w-5" />
        <span className="sr-only">SOS</span>
      </button>

      <nav className="fixed inset-x-0 bottom-4 z-40 mx-auto w-[min(92%,28rem)]">
        <div className="glass-strong shadow-glow flex items-center justify-between rounded-3xl px-2 py-2">
          {navItems.map((item) => {
            const active = loc.pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-1 flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-[10px] font-medium transition ${
                  active ? "gradient-hero text-primary-foreground shadow-soft" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <Toaster position="top-center" richColors />
    </div>
  );
}
