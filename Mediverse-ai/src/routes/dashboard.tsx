import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { doctors, bloodStock, events } from "@/data/mock";
import { Activity, Brain, Calendar, ChevronRight, Droplet, FileText, Heart, MapPin, Search, Sparkles, Star, Stethoscope, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Mediverse AI" }, { name: "description", content: "Your intelligent healthcare dashboard." }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppLayout>
      {/* Greeting */}
      <section className="mb-5">
        <p className="text-xs text-muted-foreground">Good morning ☀️</p>
        <h1 className="mt-0.5 font-display text-2xl font-bold tracking-tight">
          Hi, <span className="text-gradient">Aarav</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">How are you feeling today?</p>
      </section>

      {/* Search */}
      <Link to="/doctors" className="mb-5 flex items-center gap-3 rounded-2xl glass-strong px-4 py-3.5 shadow-card hover:bg-accent transition">
        <Search className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Search doctors, hospitals, symptoms…</span>
      </Link>

      {/* Quick actions */}
      <section className="mb-6 grid grid-cols-4 gap-3">
        {[
          { icon: Stethoscope, label: "Doctors", to: "/doctors", bg: "from-teal-400 to-cyan-500" },
          { icon: FileText, label: "Reports", to: "/reports", bg: "from-emerald-400 to-green-500" },
          { icon: Droplet, label: "Blood", to: "/blood-bank", bg: "from-rose-400 to-red-500" },
          { icon: Calendar, label: "Events", to: "/events", bg: "from-violet-400 to-purple-500" },
        ].map((a) => (
          <Link key={a.label} to={a.to} className="group flex flex-col items-center gap-1.5">
            <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${a.bg} shadow-soft group-hover:scale-105 transition`}>
              <a.icon className="h-6 w-6 text-white" />
            </div>
            <span className="text-[11px] font-medium">{a.label}</span>
          </Link>
        ))}
      </section>

      {/* Health stats */}
      <section className="mb-6 grid grid-cols-3 gap-3">
        <StatCard icon={Heart} label="Heart Rate" value="72" unit="bpm" tone="text-rose-500" />
        <StatCard icon={Activity} label="Steps" value="8.2k" unit="today" tone="text-emerald-500" />
        <StatCard icon={TrendingUp} label="Sleep" value="7.5" unit="hrs" tone="text-violet-500" />
      </section>

      {/* AI insight */}
      <section className="mb-6">
        <div className="relative overflow-hidden rounded-3xl gradient-hero p-5 text-primary-foreground shadow-glow">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
          <div className="relative flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/20">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-medium opacity-90">
                <Sparkles className="h-3 w-3" /> AI Health Insight
              </div>
              <h3 className="mt-1 font-display text-base font-semibold leading-snug">
                Your sugar trend is rising — schedule a checkup this week.
              </h3>
              <Link to="/doctors" className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium hover:bg-white/30 transition">
                Find a doctor <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming appointment */}
      <SectionTitle title="Upcoming Appointment" />
      <div className="mb-6 glass-strong rounded-3xl p-4 shadow-card">
        <div className="flex items-center gap-3">
          <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${doctors[0].color} text-white font-display font-bold`}>
            {doctors[0].initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate">{doctors[0].name}</div>
            <div className="text-xs text-muted-foreground">{doctors[0].specialization} • {doctors[0].hospital}</div>
          </div>
          <div className="rounded-2xl bg-primary/10 px-3 py-2 text-center">
            <div className="text-[10px] font-medium text-primary">TUE</div>
            <div className="text-sm font-bold text-primary">10:30</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-muted/60 px-3 py-2 text-xs">
          <span className="text-muted-foreground">Token <span className="font-bold text-foreground">#A14</span></span>
          <span className="text-muted-foreground">Avg wait <span className="font-bold text-foreground">~12 min</span></span>
          <Link to="/appointment" className="font-medium text-primary">View →</Link>
        </div>
      </div>

      {/* Top doctors */}
      <SectionTitle title="Top Doctors" linkTo="/doctors" />
      <div className="mb-6 -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-none">
        {doctors.slice(0, 4).map((d) => (
          <Link key={d.id} to="/doctors/$id" params={{ id: d.id }} className="w-44 shrink-0 glass-strong rounded-3xl p-3 shadow-card hover:scale-[1.02] transition">
            <div className={`mb-3 grid h-20 w-full place-items-center rounded-2xl bg-gradient-to-br ${d.color} text-white font-display text-2xl font-bold`}>
              {d.initials}
            </div>
            <div className="text-sm font-semibold truncate">{d.name}</div>
            <div className="text-[11px] text-muted-foreground truncate">{d.specialization}</div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1 text-amber-500"><Star className="h-3 w-3 fill-current" />{d.rating}</span>
              <span className={`flex items-center gap-1 ${d.available ? "text-emerald-600" : "text-rose-500"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${d.available ? "bg-emerald-500" : "bg-rose-500"}`} />
                {d.available ? "Available" : "Busy"}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Blood availability */}
      <SectionTitle title="Blood Availability" linkTo="/blood-bank" />
      <div className="mb-6 grid grid-cols-4 gap-2">
        {bloodStock.slice(0, 4).map((b) => (
          <div key={b.group} className="glass-strong rounded-2xl p-3 text-center shadow-card">
            <div className="font-display text-lg font-bold text-blood">{b.group}</div>
            <div className="text-[10px] text-muted-foreground truncate">{b.bank.split(" ")[0]}</div>
            <div className={`mt-1 inline-block rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
              b.status === "Available" ? "bg-emerald-100 text-emerald-700"
              : b.status === "Low Stock" ? "bg-amber-100 text-amber-700"
              : b.status === "Limited" ? "bg-orange-100 text-orange-700"
              : "bg-rose-100 text-rose-700"
            }`}>{b.status}</div>
          </div>
        ))}
      </div>

      {/* Events */}
      <SectionTitle title="Medical Events Near You" linkTo="/events" />
      <div className="space-y-3">
        {events.slice(0, 2).map((e) => (
          <Link key={e.id} to="/events" className="block glass-strong rounded-3xl p-4 shadow-card hover:bg-accent/40 transition">
            <div className="flex items-start gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-events text-white">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{e.title}</div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {e.location} • {e.date}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}

function SectionTitle({ title, linkTo }: { title: string; linkTo?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-display text-base font-bold">{title}</h2>
      {linkTo && <Link to={linkTo} className="text-xs font-medium text-primary">See all →</Link>}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, unit, tone }: any) {
  return (
    <div className="glass-strong rounded-2xl p-3 shadow-card">
      <Icon className={`h-4 w-4 ${tone}`} />
      <div className="mt-2 font-display text-lg font-bold">{value}<span className="ml-0.5 text-[10px] font-medium text-muted-foreground">{unit}</span></div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}
