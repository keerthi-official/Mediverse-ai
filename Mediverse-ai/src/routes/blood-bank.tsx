import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { bloodStock } from "@/data/mock";
import { Droplet, MapPin, Phone, Search, Sparkles, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/blood-bank")({
  head: () => ({ meta: [{ title: "Blood Bank — Mediverse AI" }, { name: "description", content: "Real-time blood availability with AI urgency scoring." }] }),
  component: BloodBank,
});

const groups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function BloodBank() {
  const [g, setG] = useState("All");
  const list = g === "All" ? bloodStock : bloodStock.filter((b) => b.group === g);

  return (
    <AppLayout title="Blood Bank">
      <h1 className="mb-1 font-display text-2xl font-bold">AI Blood <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-blood)" }}>Network</span></h1>
      <p className="mb-5 text-sm text-muted-foreground">Live availability across nearby banks</p>

      <div className="mb-4 flex items-center gap-3 rounded-2xl glass-strong px-4 py-3 shadow-card">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input placeholder="Search blood banks…" className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
      </div>

      <div className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {groups.map((x) => (
          <button
            key={x}
            onClick={() => setG(x)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              g === x ? "gradient-blood text-white shadow-soft" : "glass text-muted-foreground hover:text-foreground"
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="mb-5 rounded-3xl gradient-blood p-4 text-white shadow-glow">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <div className="flex-1">
            <div className="text-xs font-semibold opacity-90">URGENT NEED</div>
            <div className="font-display text-base font-bold">AB- needed at City Blood Hub</div>
            <div className="text-xs opacity-90">2 units left • AI urgency score 9.4/10</div>
          </div>
          <button className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium hover:bg-white/30 transition">Donate</button>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((b) => (
          <div key={b.bank} className="glass-strong rounded-3xl p-4 shadow-card">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl gradient-blood text-white shadow-soft">
                <div className="text-center leading-none">
                  <Droplet className="mx-auto h-4 w-4" />
                  <div className="mt-1 font-display text-lg font-bold">{b.group}</div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-semibold truncate">{b.bank}</div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    b.status === "Available" ? "bg-emerald-100 text-emerald-700"
                    : b.status === "Low Stock" ? "bg-amber-100 text-amber-700"
                    : b.status === "Limited" ? "bg-orange-100 text-orange-700"
                    : "bg-rose-100 text-rose-700"
                  }`}>{b.status}</span>
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{b.distance}</span>
                  <span className="font-semibold text-foreground">{b.units} units</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <button className="flex-1 rounded-xl bg-primary/10 py-2 text-xs font-medium text-primary">Request</button>
                  <button className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Phone className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 glass-strong rounded-3xl p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> AI Donor Match</div>
        <p className="mt-1 text-xs text-muted-foreground">Become a verified donor and we'll alert you when your blood type is critically needed nearby.</p>
        <button className="mt-3 w-full rounded-2xl gradient-hero py-2.5 text-sm font-medium text-primary-foreground shadow-glow">Become a Donor</button>
      </div>
    </AppLayout>
  );
}
