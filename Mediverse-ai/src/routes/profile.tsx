import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { ChevronRight, FileText, HeartPulse, LogOut, Moon, Settings, Shield, Globe, Sparkles, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Mediverse AI" }, { name: "description", content: "Your Mediverse AI profile and settings." }] }),
  component: Profile,
});

function Profile() {
  return (
    <AppLayout title="Profile">
      <div className="mb-6 glass-strong rounded-3xl p-5 shadow-card">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl gradient-hero text-2xl font-display font-bold text-primary-foreground shadow-glow">
            A
          </div>
          <div className="flex-1">
            <div className="font-display text-lg font-bold">Aarav Krishnan</div>
            <div className="text-xs text-muted-foreground">aarav@mediverse.ai</div>
            <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
              <Sparkles className="h-3 w-3" /> Premium Patient
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/40 pt-4">
          <Stat label="Visits" value="12" />
          <Stat label="Reports" value="8" />
          <Stat label="Blood Group" value="O+" />
        </div>
      </div>

      <Group title="Health">
        <Row icon={HeartPulse} label="Health Profile" sub="Medical history & allergies" />
        <Row icon={Stethoscope} label="My Doctors" sub="Saved & followed" />
        <Row icon={FileText} label="My Reports" sub="View all uploaded reports" to="/reports" />
      </Group>

      <Group title="Preferences">
        <Row icon={Globe} label="Language" sub="English / தமிழ்" trailing={<Toggle />} />
        <Row icon={Moon} label="Dark Mode" sub="Easy on the eyes" trailing={<Toggle />} />
        <Row icon={Shield} label="Privacy & Security" sub="2FA, sessions" />
        <Row icon={Settings} label="App Settings" sub="Notifications, units" />
      </Group>

      <Link to="/login" className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-50 py-3 text-sm font-medium text-rose-600 hover:bg-rose-100 transition">
        <LogOut className="h-4 w-4" /> Log out
      </Link>

      <p className="mt-6 text-center text-[10px] text-muted-foreground">Mediverse AI v1.0 • Built with care 💚</p>
    </AppLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-base font-bold">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}

function Group({ title, children }: any) {
  return (
    <section className="mt-5">
      <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</h2>
      <div className="glass-strong rounded-3xl shadow-card divide-y divide-border/40 overflow-hidden">
        {children}
      </div>
    </section>
  );
}

function Row({ icon: Icon, label, sub, to, trailing }: any) {
  const inner = (
    <div className="flex items-center gap-3 px-4 py-3.5 hover:bg-accent/40 transition">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{label}</div>
        {sub && <div className="text-[11px] text-muted-foreground truncate">{sub}</div>}
      </div>
      {trailing ?? <ChevronRight className="h-4 w-4 text-muted-foreground" />}
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : <button className="w-full text-left">{inner}</button>;
}

function Toggle() {
  return (
    <div className="relative h-6 w-10 rounded-full bg-primary/20">
      <div className="absolute top-0.5 right-0.5 h-5 w-5 rounded-full gradient-hero shadow-soft" />
    </div>
  );
}
