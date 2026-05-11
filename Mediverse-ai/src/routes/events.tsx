import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { events } from "@/data/mock";
import { Calendar, MapPin, Sparkles, Users } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Medical Events — Mediverse AI" }, { name: "description", content: "Health camps, vaccination drives and awareness events near you." }] }),
  component: EventsPage,
});

const cats = ["All", "Checkup", "Donation", "Vaccination", "Awareness"];

function EventsPage() {
  return (
    <AppLayout title="Events">
      <h1 className="mb-1 font-display text-2xl font-bold">Health Events <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-events)" }}>Near You</span></h1>
      <p className="mb-5 text-sm text-muted-foreground">Camps, drives & awareness programs</p>

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {cats.map((c, i) => (
          <button key={c} className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
            i === 0 ? "gradient-events text-white shadow-soft" : "glass text-muted-foreground hover:text-foreground"
          }`}>{c}</button>
        ))}
      </div>

      <div className="mb-5 rounded-3xl gradient-events p-5 text-white shadow-glow">
        <div className="flex items-center gap-2 text-xs font-semibold opacity-90">
          <Sparkles className="h-3 w-3" /> AI RECOMMENDED FOR YOU
        </div>
        <h3 className="mt-1 font-display text-lg font-bold leading-tight">{events[0].title}</h3>
        <div className="mt-1 flex items-center gap-2 text-xs opacity-90">
          <MapPin className="h-3 w-3" /> {events[0].location} • {events[0].date}
        </div>
        <button onClick={() => toast.success("You're registered. We'll send a reminder!")} className="mt-4 rounded-full bg-white/20 px-4 py-2 text-xs font-medium hover:bg-white/30 transition">
          Register Free
        </button>
      </div>

      <div className="space-y-3">
        {events.map((e) => (
          <div key={e.id} className="glass-strong rounded-3xl p-4 shadow-card">
            <div className="flex items-start gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl gradient-events text-white">
                <div className="text-center leading-none">
                  <Calendar className="mx-auto h-4 w-4" />
                  <div className="mt-1 text-[10px] font-semibold">{e.category}</div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold leading-tight">{e.title}</div>
                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {e.location}
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{e.date}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {e.attendees}</span>
                </div>
                <button onClick={() => toast.success("Registered for " + e.title)} className="mt-3 rounded-xl bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                  Register
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
